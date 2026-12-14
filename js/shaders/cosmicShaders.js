import * as THREE from 'three';

// Shared 5D Calabi-Yau / Hyper-Toroidal folding function in GLSL
// Mirrors apply5DFold() in js/data/repos.js so 120,000 stars and 47 DNA nodes fold identically.
const GLSL_5D_FOLD = /* glsl */ `
vec3 apply5DFoldGLSL(vec3 basePos, float phaseW, float fold5D, float time) {
    if (fold5D <= 0.0001) return basePos;

    float r = sqrt(basePos.x * basePos.x + basePos.z * basePos.z) + 0.0001;
    float theta = atan(basePos.z, basePos.x);
    float normR = min(r / 900.0, 1.25);

    float wCoord = sin(theta * 2.0 + normR * 4.5 + phaseW);
    float vCoord = cos(theta * 3.0 - normR * 3.5 + phaseW * 1.618 + time * 0.25);

    float torusR = 260.0 + 180.0 * cos(phaseW + normR * 3.14159);
    float foldedR = r * (1.0 - fold5D * 0.38) + fold5D * torusR * (0.45 + 0.22 * wCoord);
    float twistTheta = theta + fold5D * (0.65 * wCoord + 0.35 * sin(phaseW));

    float fx = cos(twistTheta) * foldedR;
    float fz = sin(twistTheta) * foldedR;
    float fy = basePos.y * (1.0 + fold5D * 0.9) + fold5D * (125.0 * vCoord + 55.0 * sin(normR * 6.283 + phaseW));

    return vec3(fx, fy, fz);
}
`;

// 1. Spiral Galaxy Starfield Material (Keplerian Differential Rotation + JWST Diffraction Spikes)
export function createGalaxyStarMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 },
            uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
            uGalaxyOpacity: { value: 1.0 }
        },
        vertexShader: /* glsl */ `
            attribute float aSize;
            attribute float aPhase;
            attribute float aRadius;
            attribute float aBright;

            varying vec3 vColor;
            varying float vAlpha;
            varying float vBright;

            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            uniform float uPixelRatio;

            #include <common>
            #include <logdepthbuf_pars_vertex>

            ${GLSL_5D_FOLD}

            void main() {
                vColor = color;
                vBright = aBright;

                // Differential Keplerian orbital rotation (inner core spins faster than outer arms)
                float orbitalSpeed = 0.045 / pow(max(aRadius, 35.0) * 0.015, 0.58);
                float rotAngle = uTime * orbitalSpeed;
                float c = cos(rotAngle);
                float s = sin(rotAngle);

                vec3 spunPos = vec3(
                    position.x * c - position.z * s,
                    position.y,
                    position.x * s + position.z * c
                );

                vec3 finalPos = apply5DFoldGLSL(spunPos, uPhaseW, uFold5D, uTime);

                vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
                gl_Position = projectionMatrix * mvPosition;

                float dist = max(-mvPosition.z, 1.0);
                float pointSize = aSize * uPixelRatio * (460.0 / dist);
                float maxPt = vBright > 0.7 ? 20.0 : 10.5;
                gl_PointSize = clamp(pointSize, 1.5, maxPt);

                // Smoothly attenuate stars immediately adjacent to the camera lens so close-ups stay crisp
                float nearFade = smoothstep(22.0, 110.0, dist);
                vAlpha = twinkle * (0.18 + 0.82 * nearFade);

                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec3 vColor;
            varying float vAlpha;
            varying float vBright;

            uniform float uGalaxyOpacity;

            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                vec2 uv = gl_PointCoord - vec2(0.5);
                float d = length(uv);
                if (d > 0.5) discard;

                // Intense pinpoint stellar core + soft atmospheric halo
                float core = exp(-d * d * 42.0);
                float halo = exp(-d * 7.5) * 0.45;
                float intensity = core + halo;

                // JWST-style 6-point hexagonal diffraction spikes on brightest stars
                if (vBright > 0.65) {
                    float a = atan(uv.y, uv.x);
                    float spike = pow(max(abs(cos(a * 3.0)), 0.0001), 32.0) * exp(-d * 5.2);
                    intensity += spike * (vBright - 0.65) * 2.6;
                }

                vec3 finalCol = mix(vColor, vec3(1.0), core * 0.45);
                float alpha = intensity * vAlpha * uGalaxyOpacity * 0.62;
                gl_FragColor = vec4(finalCol * alpha, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });
}

// 2. Relativistic Accretion Disk Shader around the Central Meditator
export function createAccretionDiskMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 }
        },
        vertexShader: /* glsl */ `
            varying vec2 vUv;
            varying vec3 vLocalPos;
            #include <common>
            #include <logdepthbuf_pars_vertex>
            void main() {
                vUv = uv;
                vLocalPos = position;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec2 vUv;
            varying vec3 vLocalPos;

            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;

            #include <logdepthbuf_pars_fragment>

            float hash(vec2 p) {
                return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
            }

            float noise(vec2 p) {
                vec2 i = floor(p);
                vec2 f = fract(p);
                f = f * f * (3.0 - 2.0 * f);
                float a = hash(i);
                float b = hash(i + vec2(1.0, 0.0));
                float c = hash(i + vec2(0.0, 1.0));
                float d = hash(i + vec2(1.0, 1.0));
                return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
            }

            float fbm(vec2 p) {
                float v = 0.0;
                float amp = 0.5;
                for (int i = 0; i < 4; i++) {
                    v += amp * noise(p);
                    p *= 2.05;
                    amp *= 0.5;
                }
                return v;
            }

            void main() {
                #include <logdepthbuf_fragment>

                float r = length(vLocalPos.xy);
                float normR = clamp((r - 24.0) / 86.0, 0.0, 1.0);
                float angle = atan(vLocalPos.y, vLocalPos.x);

                // Swirling differential spiral plasma
                float swirl = angle + (1.0 - normR) * 7.5 - uTime * (0.45 + (1.0 - normR) * 1.1);
                float n1 = fbm(vec2(cos(swirl) * 2.5 + normR * 4.0, sin(swirl) * 2.5 - uTime * 0.25));
                float n2 = fbm(vec2(normR * 9.0 - uTime * 0.4, swirl * 1.5 + uPhaseW));

                float rings = 0.55 + 0.45 * sin(normR * 28.0 - uTime * 2.0 + n1 * 4.0);
                float fadeInner = smoothstep(0.0, 0.08, normR);
                float fadeOuter = 1.0 - smoothstep(0.55, 1.0, normR);
                float plasma = fadeInner * fadeOuter * (0.35 + 0.65 * n1 * n2) * rings;

                // Spectral shift: hot cyan-white inner -> golden plasma -> violet outer
                vec3 innerCol = vec3(0.45, 0.98, 1.0);
                vec3 midCol = vec3(0.98, 0.72, 0.25);
                vec3 outerCol = vec3(0.58, 0.24, 0.96);

                vec3 col = mix(innerCol, midCol, smoothstep(0.05, 0.48, normR));
                col = mix(col, outerCol, smoothstep(0.45, 0.95, normR));
                col += vec3(0.3, 0.8, 1.0) * uFold5D * 0.35 * sin(swirl * 3.0 + uPhaseW);

                float alpha = clamp(plasma * 0.85, 0.0, 0.68);
                gl_FragColor = vec4(col * (0.9 + (1.0 - normR) * 0.45), alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
}

// 3. Central Meditator 5D Dual-Polarity Morph Shader (Male Titan <-> Female Warrior)
export function createMeditatorMaterial(texMale, texFemale) {
    return new THREE.ShaderMaterial({
        uniforms: {
            uMapMale: { value: texMale },
            uMapFemale: { value: texFemale },
            uMorph: { value: 0.0 },
            uMorphFlash: { value: 0.0 },
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 }
        },
        vertexShader: /* glsl */ `
            varying vec2 vUv;
            #include <common>
            #include <logdepthbuf_pars_vertex>
            void main() {
                vUv = uv;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec2 vUv;
            uniform sampler2D uMapMale;
            uniform sampler2D uMapFemale;
            uniform float uMorph;
            uniform float uMorphFlash;
            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                vec4 texM = texture2D(uMapMale, vUv);
                vec4 texF = texture2D(uMapFemale, vUv);
                vec3 texCol = mix(texM.rgb, texF.rgb, clamp(uMorph, 0.0, 1.0));

                float dist = length(vUv - vec2(0.5));
                float radialMask = 1.0 - smoothstep(0.36, 0.495, dist);

                float breath = 0.94 + 0.10 * sin(uTime * 1.4);
                float harmonic = 1.0 + 0.22 * uFold5D * (0.5 + 0.5 * sin(vUv.y * 14.0 - uTime * 2.5 + uPhaseW));

                // Subtle radial plasma ring wave during polarity transition
                float ringDist = abs(dist - (1.0 - uMorphFlash) * 0.45);
                float transitionWave = exp(-(ringDist * ringDist) / 0.0025) * uMorphFlash * 0.85;

                // Subtle icy cyan-white tint for Titan vs silver-sapphire astral sheen for Warrior
                vec3 polarityTint = mix(vec3(0.96, 1.0, 1.04), vec3(0.98, 0.99, 1.06), uMorph);
                vec3 col = (texCol * polarityTint * breath * harmonic + vec3(0.55, 0.95, 1.0) * transitionWave) * radialMask;

                float luma = dot(texCol, vec3(0.299, 0.587, 0.114));
                float alpha = clamp((smoothstep(0.02, 0.30, luma) + transitionWave * 0.55) * radialMask, 0.0, 0.96);
                if (alpha < 0.008) discard;

                gl_FragColor = vec4(col * 1.02, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending
    });
}

// 4. Twin Polar Quasar Jets emerging from the Meditator Singularity
export function createPolarJetMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uFold5D: { value: 0 }
        },
        vertexShader: /* glsl */ `
            varying vec2 vUv;
            #include <common>
            #include <logdepthbuf_pars_vertex>
            void main() {
                vUv = uv;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec2 vUv;
            uniform float uTime;
            uniform float uFold5D;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                // vUv.y goes 0 (base near core) -> 1 (outer deep space tip)
                float distFromCenter = abs(vUv.x - 0.5) * 2.0;
                float coreBeam = exp(-distFromCenter * distFromCenter * 10.0);
                float verticalFade = pow(max(1.0 - vUv.y, 0.0001), 1.65) * smoothstep(0.0, 0.08, vUv.y);
                float pulse = 0.65 + 0.35 * sin(vUv.y * 24.0 - uTime * 4.5);

                vec3 col = mix(vec3(0.0, 0.96, 1.0), vec3(0.66, 0.33, 0.97), vUv.y * 0.75 + uFold5D * 0.25);
                float alpha = coreBeam * verticalFade * pulse * (0.28 + 0.25 * uFold5D);
                gl_FragColor = vec4(col * 0.95, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
}

// 5. 5D Spacetime Curvature Metric Grid (Gravitational Well + Harmonic Ripples)
export function createSpacetimeGridMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 }
        },
        vertexShader: /* glsl */ `
            varying vec3 vWorldXZ;
            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            #include <common>
            #include <logdepthbuf_pars_vertex>

            void main() {
                vec3 p = position;
                float r = length(p.xz);
                // Smooth relativistic gravity well dipping underneath (0,0,0)
                float well = -145.0 * exp(-(r * r) / (2.0 * 210.0 * 210.0));
                float wave = sin(r * 0.035 - uTime * 1.2 + uPhaseW) * (3.5 + 14.0 * uFold5D);
                p.y += well + wave;

                vWorldXZ = p;
                vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec3 vWorldXZ;
            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                float r = length(vWorldXZ.xz);
                float angle = atan(vWorldXZ.z, vWorldXZ.x);

                // Polar concentric circles + 24 radial meridians
                float ringGrid = abs(fract(r / 65.0) - 0.5);
                float ringLine = 1.0 - smoothstep(0.0, 0.035, ringGrid);

                float radGrid = abs(fract((angle / 6.283185) * 24.0) - 0.5);
                float radLine = 1.0 - smoothstep(0.0, 0.035, radGrid);

                float grid = max(ringLine, radLine * 0.75);
                float radialMask = smoothstep(35.0, 120.0, r) * (1.0 - smoothstep(750.0, 1180.0, r));

                float ripple = 0.5 + 0.5 * sin(r * 0.035 - uTime * 1.4 + uPhaseW);
                vec3 baseCol = mix(vec3(0.0, 0.75, 0.95), vec3(0.65, 0.35, 0.98), uFold5D * 0.7 + ripple * 0.25);

                float alpha = grid * radialMask * (0.14 + 0.16 * uFold5D + 0.06 * ripple);
                if (alpha < 0.005) discard;
                gl_FragColor = vec4(baseCol, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
}

// 6. 12-Strand DNA Bioluminescent Plasma Shader with Interactive Activation Zone Glow
export function createDnaStrandMaterial(baseColorHex) {
    const col = new THREE.Color(baseColorHex);
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uColor: { value: col },
            uAccentColor: { value: new THREE.Color(0xffffff) },
            uSelected: { value: 0.0 },
            uActiveZoneY: { value: 0.0 },
            uZoneIntensity: { value: 0.0 },
            uLodFade: { value: 1.0 }
        },
        vertexShader: /* glsl */ `
            attribute float aStrandShell; // 0.0 inner, 0.5 mid, 1.0 outer
            varying float vLocalY;
            varying float vShell;
            varying vec3 vNormalView;
            varying vec3 vViewDir;

            #include <common>
            #include <logdepthbuf_pars_vertex>

            void main() {
                vLocalY = position.y;
                vShell = aStrandShell;

                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                vNormalView = normalize(normalMatrix * normal);
                vViewDir = normalize(-mvPosition.xyz);

                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying float vLocalY;
            varying float vShell;
            varying vec3 vNormalView;
            varying vec3 vViewDir;

            uniform float uTime;
            uniform vec3 uColor;
            uniform vec3 uAccentColor;
            uniform float uSelected;
            uniform float uActiveZoneY;
            uniform float uZoneIntensity;
            uniform float uLodFade;

            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                if (uLodFade <= 0.01) discard;

                // Fresnel edge glow for crystalline glass-plasma look
                float ndotv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
                float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.2);

                // Bioluminescent energy packets flowing upward along the 12 strands
                float flow = 0.5 + 0.5 * sin(vLocalY * 0.85 - uTime * (2.6 + vShell * 1.4) + vShell * 4.0);
                float pulse = pow(max(flow, 0.0001), 3.0);

                // Vertical Activation Area highlight band around uActiveZoneY (Z1..Z5)
                float distToZone = abs(vLocalY - uActiveZoneY);
                float zoneBand = exp(-(distToZone * distToZone) / 6.5) * uZoneIntensity;

                vec3 shellCol = mix(vec3(1.0, 0.86, 0.48), uColor, smoothstep(0.0, 0.55, vShell));
                vec3 finalCol = shellCol * (0.82 + 0.35 * uSelected)
                              + uColor * pulse * (0.55 + 0.38 * uSelected)
                              + mix(uAccentColor, vec3(0.0, 0.98, 1.0), 0.35) * (fresnel * 0.6 + zoneBand * 1.15);

                float alpha = clamp((0.88 + 0.12 * uSelected + 0.2 * zoneBand) * uLodFade, 0.0, 1.0);
                gl_FragColor = vec4(finalCol, alpha);
            }
        `,
        transparent: true,
        depthWrite: true,
        blending: THREE.NormalBlending
    });
}

// 7. Synaptic Wormhole Filament Shader (47-Repo Relational Bridges)
export function createSynapticMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uSynapticBoost: { value: 0.35 },
            uFold5D: { value: 0.0 }
        },
        vertexShader: /* glsl */ `
            attribute float aProgress;
            attribute float aHighlight;
            varying vec3 vColor;
            varying float vProgress;
            varying float vHighlight;

            #include <common>
            #include <logdepthbuf_pars_vertex>

            void main() {
                vColor = color;
                vProgress = aProgress;
                vHighlight = aHighlight;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec3 vColor;
            varying float vProgress;
            varying float vHighlight;

            uniform float uTime;
            uniform float uSynapticBoost;
            uniform float uFold5D;

            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                float packet = pow(max(0.5 + 0.5 * sin(vProgress * 18.0 - uTime * (3.2 + vHighlight * 3.0)), 0.0001), 6.0);
                float baseAlpha = uSynapticBoost * 0.22 + uFold5D * 0.22 + vHighlight * 0.55;
                float alpha = clamp(baseAlpha + packet * (0.28 + vHighlight * 0.65), 0.0, 0.95);
                if (alpha < 0.015) discard;

                vec3 col = mix(vColor, vec3(0.85, 0.98, 1.0), packet * 0.6 + vHighlight * 0.35);
                gl_FragColor = vec4(col * (1.0 + vHighlight * 0.8 + packet * 0.7), alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });
}

// 8. Hyperspace Warp Star-Streaks Shader around camera during Warp Jumps
export function createWarpStreakMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uWarpFactor: { value: 0.0 },
            uTime: { value: 0.0 }
        },
        vertexShader: /* glsl */ `
            attribute float aEnd;
            varying float vEnd;
            varying vec3 vCol;
            uniform float uWarpFactor;
            uniform float uTime;
            #include <common>
            #include <logdepthbuf_pars_vertex>

            void main() {
                vEnd = aEnd;
                vCol = color;
                vec3 p = position;
                // Stretch streaks backward along camera Z during warp
                p.z += aEnd * (18.0 + uWarpFactor * 160.0);
                vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying float vEnd;
            varying vec3 vCol;
            uniform float uWarpFactor;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>
                if (uWarpFactor <= 0.01) discard;
                float grad = smoothstep(0.0, 0.75, 1.0 - vEnd);
                float alpha = uWarpFactor * grad * 0.85;
                gl_FragColor = vec4(mix(vCol, vec3(0.5, 0.96, 1.0), 0.6), alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });
}

// 9. Massive Gravity Star Corona & Counter-Rotating Gravitational Lensing Rays
export function createGravityStarCoronaMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 },
            uMorph: { value: 0 }
        },
        vertexShader: /* glsl */ `
            varying vec2 vUv;
            #include <common>
            #include <logdepthbuf_pars_vertex>
            void main() {
                vUv = uv;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec2 vUv;
            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            uniform float uMorph;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                vec2 p = (vUv - vec2(0.5)) * 2.0;
                float r = length(p);
                if (r > 1.0) discard;

                float a = atan(p.y, p.x);

                // Rotating & counter-rotating gravity-star flare rays
                float cwRays = pow(max(0.5 + 0.5 * sin(a * 8.0 - uTime * 0.75 + r * 4.5), 0.0001), 4.0);
                float ccwRays = pow(max(0.5 + 0.5 * cos(a * 12.0 + uTime * 1.1 - r * 5.0 + uPhaseW), 0.0001), 5.0);

                // Concentric Einstein lensing ripple rings
                float lensRings = pow(max(0.5 + 0.5 * sin(r * 26.0 - uTime * 2.2), 0.0001), 6.0) * smoothstep(0.18, 0.45, r);

                float coreGlow = exp(-r * r * 14.0) * 0.22;
                float outerCorona = exp(-r * 3.8) * smoothstep(0.12, 0.34, r) * (0.28 + 0.38 * cwRays + 0.34 * ccwRays + 0.25 * lensRings);
                float edgeFade = 1.0 - smoothstep(0.65, 1.0, r);

                vec3 iceWhite = vec3(0.88, 0.96, 1.0);
                vec3 cyanPlasma = vec3(0.15, 0.88, 1.0);
                vec3 sapphireAura = mix(vec3(0.32, 0.62, 1.0), vec3(0.55, 0.42, 1.0), uMorph);

                vec3 col = mix(iceWhite, cyanPlasma, smoothstep(0.08, 0.45, r));
                col = mix(col, sapphireAura, smoothstep(0.4, 0.9, r));
                col += vec3(0.2, 0.7, 1.0) * uFold5D * 0.25;

                float alpha = (coreGlow + outerCorona) * edgeFade * 0.68;
                if (alpha < 0.005) discard;
                gl_FragColor = vec4(col * 0.95, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
}

// 10. Counter-Rotating Spiral Vortex Disk Shader
export function createCounterVortexDiskMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 },
            uDirection: { value: -1.0 },
            uMorph: { value: 0.0 }
        },
        vertexShader: /* glsl */ `
            varying vec3 vLocalPos;
            #include <common>
            #include <logdepthbuf_pars_vertex>
            void main() {
                vLocalPos = position;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec3 vLocalPos;
            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            uniform float uDirection;
            uniform float uMorph;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                float r = length(vLocalPos.xy);
                float normR = clamp((r - 22.0) / 102.0, 0.0, 1.0);
                float angle = atan(vLocalPos.y, vLocalPos.x);

                // Sharp logarithmic vortex spirals spinning in uDirection
                float logR = log(max(normR * 12.0 + 1.0, 0.01));
                float spiralA = sin(angle * 4.0 + uDirection * (logR * 10.0 - uTime * 2.4) + uPhaseW);
                float spiralB = cos(angle * 6.0 - uDirection * (logR * 8.0 + uTime * 1.7));

                float filaments = pow(max(0.5 + 0.5 * spiralA, 0.0001), 4.0) * 0.72
                                + pow(max(0.5 + 0.5 * spiralB, 0.0001), 5.0) * 0.45;

                float fadeInner = smoothstep(0.0, 0.14, normR);
                float fadeOuter = 1.0 - smoothstep(0.45, 1.0, normR);

                vec3 c1 = vec3(0.85, 0.96, 1.0);
                vec3 c2 = mix(vec3(0.05, 0.86, 1.0), vec3(0.45, 0.72, 1.0), uMorph);
                vec3 c3 = vec3(0.52, 0.35, 0.98);

                vec3 col = mix(c1, c2, smoothstep(0.0, 0.45, normR));
                col = mix(col, c3, smoothstep(0.45, 0.95, normR));

                float alpha = fadeInner * fadeOuter * (0.12 + filaments * 0.78) * (0.72 + 0.25 * uFold5D);
                if (alpha < 0.006) discard;
                gl_FragColor = vec4(col * 0.88, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
}

// 11. GPU Counter-Rotating Gravity-Well Vortex Particles Shader
export function createVortexParticlesMaterial() {
    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uPhaseW: { value: 0 },
            uFold5D: { value: 0 },
            uMorph: { value: 0 },
            uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
        },
        vertexShader: /* glsl */ `
            attribute float aRadius;
            attribute float aAngle;
            attribute float aHeight;
            attribute float aShellDir;
            attribute float aSize;

            varying vec3 vColor;
            varying float vAlpha;

            uniform float uTime;
            uniform float uPhaseW;
            uniform float uFold5D;
            uniform float uMorph;
            uniform float uPixelRatio;

            #include <common>
            #include <logdepthbuf_pars_vertex>

            void main() {
                vColor = color;

                float speed = (0.45 + 32.0 / max(aRadius, 18.0)) * aShellDir;
                float theta = aAngle + uTime * speed + uPhaseW * 0.5 * aShellDir;

                // Funnel swirl oscillation vertically
                float funnelY = aHeight + sin(uTime * 1.4 + aAngle * 3.0) * (3.5 + 8.0 * uFold5D);
                float radialPulse = aRadius * (1.0 + 0.06 * sin(uTime * 2.0 + aRadius * 0.15));

                vec3 pos = vec3(
                    cos(theta) * radialPulse,
                    funnelY,
                    sin(theta) * radialPulse
                );

                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                gl_Position = projectionMatrix * mvPosition;

                float dist = max(-mvPosition.z, 1.0);
                float nearFade = smoothstep(14.0, 62.0, dist);
                vAlpha = (0.45 + 0.45 * sin(uTime * 2.5 + aAngle * 5.0)) * (0.28 + 0.72 * nearFade);

                float pt = aSize * uPixelRatio * (310.0 / dist);
                gl_PointSize = clamp(pt, 1.4, 7.5);

                #include <logdepthbuf_vertex>
            }
        `,
        fragmentShader: /* glsl */ `
            varying vec3 vColor;
            varying float vAlpha;
            uniform float uMorph;
            #include <logdepthbuf_pars_fragment>

            void main() {
                #include <logdepthbuf_fragment>

                vec2 uv = gl_PointCoord - vec2(0.5);
                float d = length(uv);
                if (d > 0.5) discard;

                float glow = exp(-d * d * 24.0);
                vec3 shiftCol = mix(vColor, vec3(0.75, 0.92, 1.0), 0.35 + 0.15 * uMorph);
                float alpha = glow * vAlpha * 0.75;
                gl_FragColor = vec4(shiftCol * alpha, alpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });
}
