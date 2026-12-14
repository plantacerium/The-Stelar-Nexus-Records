import * as THREE from 'three';
import { GALACTIC_ARMS, apply5DFold } from '../data/repos.js';
import {
    createGalaxyStarMaterial,
    createAccretionDiskMaterial,
    createMeditatorMaterial,
    createPolarJetMaterial,
    createSpacetimeGridMaterial,
    createWarpStreakMaterial,
    createGravityStarCoronaMaterial,
    createCounterVortexDiskMaterial,
    createVortexParticlesMaterial
} from '../shaders/cosmicShaders.js';

/**
 * Generates all 32 vertices and 80 edges of a 5-dimensional hypercube (Penteract).
 */
function buildPenteractTopology() {
    const vertices5D = [];
    for (let i = 0; i < 32; i++) {
        vertices5D.push([
            (i & 1) ? 1 : -1,
            (i & 2) ? 1 : -1,
            (i & 4) ? 1 : -1,
            (i & 8) ? 1 : -1,
            (i & 16) ? 1 : -1
        ]);
    }
    const edges = [];
    for (let i = 0; i < 32; i++) {
        for (let b = 0; b < 5; b++) {
            const j = i ^ (1 << b);
            if (j > i) edges.push([i, j]);
        }
    }
    return { vertices5D, edges };
}

function rotate5DPlane(v, a, b, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const va = v[a];
    const vb = v[b];
    v[a] = va * c - vb * s;
    v[b] = va * s + vb * c;
}

export function buildGalacticScene(scene, textureLoader) {
    const updatables = [];

    // ------------------------------------------------------------------------
    // 1. JWST Deep-Field Equirectangular Sky Dome
    // ------------------------------------------------------------------------
    const skyTexture = textureLoader.load('assets/sky_jwst_deep_field.png');
    skyTexture.colorSpace = THREE.SRGBColorSpace;
    skyTexture.wrapS = THREE.RepeatWrapping;
    skyTexture.wrapT = THREE.ClampToEdgeWrapping;

    const skyDomeGeo = new THREE.SphereGeometry(28000, 64, 32);
    const skyDomeMat = new THREE.MeshBasicMaterial({
        map: skyTexture,
        color: 0xaab8d6, // Keeps deep obsidian contrast so foreground 120k stars pop
        side: THREE.BackSide,
        depthWrite: false,
        fog: false
    });
    const skyDome = new THREE.Mesh(skyDomeGeo, skyDomeMat);
    scene.add(skyDome);

    // ------------------------------------------------------------------------
    // 2. 10,000 Distant Deep-Field Halo Stars (outer universe parallax)
    // ------------------------------------------------------------------------
    const haloCount = 10000;
    const haloGeo = new THREE.BufferGeometry();
    const haloPos = new Float32Array(haloCount * 3);
    const haloCol = new Float32Array(haloCount * 3);
    const spectralPalette = [
        new THREE.Color(0x9bbcff), // O/B blue-white
        new THREE.Color(0xcad8ff), // A white-blue
        new THREE.Color(0xfff4ea), // F pure warm white
        new THREE.Color(0xffe2a8), // G solar gold
        new THREE.Color(0xffb878)  // K/M amber
    ];

    for (let i = 0; i < haloCount; i++) {
        const i3 = i * 3;
        const r = 2800 + Math.random() * 18500;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        haloPos[i3] = r * Math.sin(phi) * Math.cos(theta);
        haloPos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        haloPos[i3 + 2] = r * Math.cos(phi);

        const c = spectralPalette[Math.floor(Math.random() * spectralPalette.length)];
        const dim = 0.45 + Math.random() * 0.55;
        haloCol[i3] = c.r * dim;
        haloCol[i3 + 1] = c.g * dim;
        haloCol[i3 + 2] = c.b * dim;
    }
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    haloGeo.setAttribute('color', new THREE.BufferAttribute(haloCol, 3));
    const haloMat = new THREE.PointsMaterial({
        size: 16,
        transparent: true,
        opacity: 0.72,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
    });
    const distantHalo = new THREE.Points(haloGeo, haloMat);
    scene.add(distantHalo);

    // ------------------------------------------------------------------------
    // 3. 120,000-Star GPU Logarithmic Spiral Galaxy (4 Arms + Galactic Bulge)
    // ------------------------------------------------------------------------
    const starCount = 120000;
    const gGeo = new THREE.BufferGeometry();
    const gPos = new Float32Array(starCount * 3);
    const gCol = new Float32Array(starCount * 3);
    const gSize = new Float32Array(starCount);
    const gPhase = new Float32Array(starCount);
    const gRadius = new Float32Array(starCount);
    const gBright = new Float32Array(starCount);

    const armColors = GALACTIC_ARMS.map(a => new THREE.Color(a.colorHex));
    const coreWarm = new THREE.Color(0xffdfa8);
    const coreCyan = new THREE.Color(0x9beeff);
    const tmpCol = new THREE.Color();

    for (let i = 0; i < starCount; i++) {
        const i3 = i * 3;
        const isBulge = i < starCount * 0.16;
        let x, y, z, r;

        if (isBulge) {
            // Central galactic bulge ellipsoid with clear inner sanctuary around Meditator
            const u = Math.random();
            r = 72 + Math.pow(u, 1.4) * 195;
            const a = Math.random() * Math.PI * 2;
            const hScale = 44 * Math.exp(-r / 150) + 8;
            const gaussY = (Math.random() + Math.random() + Math.random() - 1.5) * hScale;
            x = Math.cos(a) * r;
            z = Math.sin(a) * r;
            y = gaussY;

            tmpCol.copy(coreWarm).lerp(coreCyan, Math.random() * 0.45);
        } else {
            // 4 logarithmic spiral arms + diffuse disk
            const armIndex = i % 4;
            const armOffset = GALACTIC_ARMS[armIndex].angleOffset;
            const t = Math.pow(Math.random(), 0.78);
            r = 75 + t * 980;
            const spiralAngle = Math.log(r / 95) * 1.48;

            // Gaussian-like spread around arm ridge, wider at outer rim
            const spread = (Math.random() + Math.random() + Math.random() - 1.5) * (0.17 + t * 0.34);
            const theta = armOffset + spiralAngle + spread;

            x = Math.cos(theta) * r;
            z = Math.sin(theta) * r;

            const thickness = 14 + (1 - t) * 24;
            y = (Math.random() + Math.random() + Math.random() - 1.5) * thickness;

            // Blend arm spectral tint with natural stellar white-blue-gold
            const natCol = spectralPalette[Math.floor(Math.random() * spectralPalette.length)];
            tmpCol.copy(armColors[armIndex]).lerp(natCol, 0.35 + Math.random() * 0.45);
        }

        gPos[i3] = x;
        gPos[i3 + 1] = y;
        gPos[i3 + 2] = z;

        const brightSeed = Math.random();
        const lum = 0.55 + brightSeed * 0.55;
        gCol[i3] = tmpCol.r * lum;
        gCol[i3 + 1] = tmpCol.g * lum;
        gCol[i3 + 2] = tmpCol.b * lum;

        gRadius[i] = r;
        gPhase[i] = Math.random();
        gBright[i] = brightSeed > 0.985 ? 0.8 + Math.random() * 0.2 : brightSeed * 0.55;
        gSize[i] = brightSeed > 0.985 ? 6.0 + Math.random() * 4.5 : 1.45 + Math.pow(brightSeed, 2.0) * 3.4;
    }

    gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
    gGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3));
    gGeo.setAttribute('aSize', new THREE.BufferAttribute(gSize, 1));
    gGeo.setAttribute('aPhase', new THREE.BufferAttribute(gPhase, 1));
    gGeo.setAttribute('aRadius', new THREE.BufferAttribute(gRadius, 1));
    gGeo.setAttribute('aBright', new THREE.BufferAttribute(gBright, 1));

    const galaxyStarMat = createGalaxyStarMaterial();
    const galaxyStars = new THREE.Points(gGeo, galaxyStarMat);
    galaxyStars.frustumCulled = false;
    scene.add(galaxyStars);

    // ------------------------------------------------------------------------
    // 4. Multi-Layer Volumetric Parallax Nebulae (22 Cloud Sprites along Arms)
    // ------------------------------------------------------------------------
    const nebulaTex5D = textureLoader.load('assets/nebula_5d_clouds.png');
    nebulaTex5D.colorSpace = THREE.SRGBColorSpace;
    const nebulaTexLegacy = textureLoader.load('assets/nebula.png');
    nebulaTexLegacy.colorSpace = THREE.SRGBColorSpace;

    const nebulaNodes = [];
    const nebulaGroup = new THREE.Group();
    scene.add(nebulaGroup);

    const tmpFold = new THREE.Vector3();
    for (let i = 0; i < 22; i++) {
        const armIndex = i % 4;
        const arm = GALACTIC_ARMS[armIndex];
        const frac = (Math.floor(i / 4) + 0.3) / 6;
        const r = 140 + frac * 760;
        const theta = arm.angleOffset + Math.log(r / 95) * 1.48 + (Math.sin(i * 7.1) * 0.22);

        const baseVec = new THREE.Vector3(
            Math.cos(theta) * r,
            Math.sin(i * 3.1) * 28,
            Math.sin(theta) * r
        );

        const mat = new THREE.SpriteMaterial({
            map: i % 3 === 0 ? nebulaTexLegacy : nebulaTex5D,
            color: new THREE.Color(arm.colorHex).lerp(new THREE.Color(0xffffff), 0.35),
            transparent: true,
            opacity: i % 3 === 0 ? 0.08 : 0.16,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const sprite = new THREE.Sprite(mat);
        const scale = 230 + (i % 5) * 65;
        sprite.scale.set(scale, scale, 1);
        sprite.position.copy(baseVec);
        nebulaGroup.add(sprite);
        nebulaNodes.push({ sprite, baseVec, rotOffset: i * 0.4 });
    }

    // ------------------------------------------------------------------------
    // 5. 5D Spacetime Curvature Metric Grid (Gravitational Well beneath Core)
    // ------------------------------------------------------------------------
    const gridGeo = new THREE.PlaneGeometry(2400, 2400, 120, 120);
    gridGeo.rotateX(-Math.PI / 2);
    const spacetimeGridMat = createSpacetimeGridMaterial();
    const spacetimeGrid = new THREE.Mesh(gridGeo, spacetimeGridMat);
    spacetimeGrid.position.y = -58;
    scene.add(spacetimeGrid);

    // ------------------------------------------------------------------------
    // 6. Upgraded Dual-Polarity Meditator Gravity Star + Counter-Vortices + 5D Penteract
    // ------------------------------------------------------------------------
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const meditatorMaleTex = textureLoader.load(
        'assets/meditator_male_5d.png',
        undefined,
        undefined,
        () => textureLoader.load('assets/human.png')
    );
    meditatorMaleTex.colorSpace = THREE.SRGBColorSpace;

    const meditatorFemaleTex = textureLoader.load(
        'assets/meditator_female_5d.png',
        undefined,
        undefined,
        () => textureLoader.load('assets/human.png')
    );
    meditatorFemaleTex.colorSpace = THREE.SRGBColorSpace;

    // Massive Gravity Star Corona behind the Meditator
    const coronaMat = createGravityStarCoronaMaterial();
    const coronaPlane = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), coronaMat);
    coreGroup.add(coronaPlane);

    const meditatorMat = createMeditatorMaterial(meditatorMaleTex, meditatorFemaleTex);
    const meditatorPlane = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), meditatorMat);
    coreGroup.add(meditatorPlane);

    // Clickable hit sphere for the Central Meditator Singularity
    const coreHitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(25, 16, 16),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    coreHitMesh.userData = { isCentralCore: true };
    coreGroup.add(coreHitMesh);

    // Primary Relativistic Accretion Disk (Clockwise)
    const accretionMat = createAccretionDiskMaterial();
    const accretionDisk = new THREE.Mesh(new THREE.RingGeometry(24, 114, 128, 8), accretionMat);
    accretionDisk.rotation.x = -Math.PI * 0.44;
    accretionDisk.rotation.z = 0.14;
    coreGroup.add(accretionDisk);

    // Counter-Rotating Spiral Vortex Disk (Opposing Inclination & Spin)
    const counterVortexMat = createCounterVortexDiskMaterial();
    const counterVortexDisk = new THREE.Mesh(new THREE.RingGeometry(22, 126, 128, 8), counterVortexMat);
    counterVortexDisk.rotation.x = -Math.PI * 0.57;
    counterVortexDisk.rotation.z = -0.24;
    coreGroup.add(counterVortexDisk);

    // Dual Counter-Rotating Einstein Gravitational Lensing Rings
    const einsteinRing = new THREE.Mesh(
        new THREE.TorusGeometry(31, 0.34, 16, 128),
        new THREE.MeshBasicMaterial({
            color: 0xbef8ff,
            transparent: true,
            opacity: 0.5,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );
    coreGroup.add(einsteinRing);

    const einsteinRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(34.5, 0.18, 12, 128),
        new THREE.MeshBasicMaterial({
            color: 0x7dd3fc,
            transparent: true,
            opacity: 0.34,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );
    coreGroup.add(einsteinRing2);

    // 3 Counter-Rotating Triaxial Gyroscopic Gravity Rings
    const gyroRings = [];
    const gyroSpecs = [
        { r: 37, col: 0x00f5ff, tiltX: 0.72, tiltZ: 0.35, speed: 0.48 },
        { r: 44, col: 0xe0f2fe, tiltX: -0.84, tiltZ: -0.45, speed: -0.38 },
        { r: 51, col: 0x818cf8, tiltX: 0.32, tiltZ: 1.05, speed: 0.29 }
    ];
    gyroSpecs.forEach(spec => {
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(spec.r, 0.12, 10, 112),
            new THREE.MeshBasicMaterial({
                color: spec.col,
                transparent: true,
                opacity: 0.36,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        ring.rotation.x = spec.tiltX;
        ring.rotation.z = spec.tiltZ;
        coreGroup.add(ring);
        gyroRings.push({ mesh: ring, speed: spec.speed });
    });

    // 2 Sets of 3D Helical Vortex Ribbons (Clockwise Inner & Counter-Clockwise Outer)
    const innerVortexGroup = new THREE.Group();
    const outerVortexGroup = new THREE.Group();
    coreGroup.add(innerVortexGroup);
    coreGroup.add(outerVortexGroup);

    const innerRibbonMat = new THREE.MeshBasicMaterial({
        color: 0x99f6ff,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const outerRibbonMat = new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    function buildVortexHelixStreams(targetGroup, mat, count, rMin, rMax, heightSpan, turns, twistDir, tubeR) {
        for (let k = 0; k < count; k++) {
            const pts = [];
            const phase = (k / count) * Math.PI * 2;
            const steps = 48;
            for (let s = 0; s <= steps; s++) {
                const t = s / steps; // 0..1
                const y = (t - 0.5) * heightSpan;
                // Hyperbolic funnel profile: narrower near core, flaring outward at poles
                const flare = Math.pow(Math.abs(t - 0.5) * 2.0, 1.4);
                const r = rMin + (rMax - rMin) * flare;
                const angle = phase + twistDir * t * Math.PI * 2 * turns;
                pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
            }
            const curve = new THREE.CatmullRomCurve3(pts);
            const geo = new THREE.TubeGeometry(curve, 44, tubeR, 5, false);
            targetGroup.add(new THREE.Mesh(geo, mat));
        }
    }

    buildVortexHelixStreams(innerVortexGroup, innerRibbonMat, 6, 17, 46, 56, 2.2, 1, 0.14);
    buildVortexHelixStreams(outerVortexGroup, outerRibbonMat, 6, 25, 68, 76, 1.8, -1, 0.16);

    // 2,400 GPU Counter-Rotating Vortex Particles around the Gravity Star
    const vCount = 2400;
    const vGeo = new THREE.BufferGeometry();
    const vPos = new Float32Array(vCount * 3);
    const vCol = new Float32Array(vCount * 3);
    const vRad = new Float32Array(vCount);
    const vAng = new Float32Array(vCount);
    const vHgt = new Float32Array(vCount);
    const vDir = new Float32Array(vCount);
    const vSz = new Float32Array(vCount);

    const vPal = [
        new THREE.Color(0xffffff),
        new THREE.Color(0x99f6ff),
        new THREE.Color(0x38bdf8),
        new THREE.Color(0x818cf8)
    ];

    for (let i = 0; i < vCount; i++) {
        const isInner = i < vCount * 0.5;
        const dir = isInner ? 1.0 : -1.0;
        const r = isInner ? (19 + Math.random() * 44) : (32 + Math.random() * 82);
        const a = Math.random() * Math.PI * 2;
        const funnelEnvelope = (r - 16) * 0.36;
        const y = (Math.random() - 0.5) * funnelEnvelope;

        vPos[i * 3] = Math.cos(a) * r;
        vPos[i * 3 + 1] = y;
        vPos[i * 3 + 2] = Math.sin(a) * r;

        const c = vPal[i % vPal.length];
        vCol[i * 3] = c.r;
        vCol[i * 3 + 1] = c.g;
        vCol[i * 3 + 2] = c.b;

        vRad[i] = r;
        vAng[i] = a;
        vHgt[i] = y;
        vDir[i] = dir;
        vSz[i] = 1.6 + Math.random() * 2.4;
    }

    vGeo.setAttribute('position', new THREE.BufferAttribute(vPos, 3));
    vGeo.setAttribute('color', new THREE.BufferAttribute(vCol, 3));
    vGeo.setAttribute('aRadius', new THREE.BufferAttribute(vRad, 1));
    vGeo.setAttribute('aAngle', new THREE.BufferAttribute(vAng, 1));
    vGeo.setAttribute('aHeight', new THREE.BufferAttribute(vHgt, 1));
    vGeo.setAttribute('aShellDir', new THREE.BufferAttribute(vDir, 1));
    vGeo.setAttribute('aSize', new THREE.BufferAttribute(vSz, 1));

    const vortexParticlesMat = createVortexParticlesMaterial();
    const vortexParticles = new THREE.Points(vGeo, vortexParticlesMat);
    vortexParticles.frustumCulled = false;
    coreGroup.add(vortexParticles);

    // 7 Chakra Sacred Geometry Resonance Rings along vertical spine axis
    const chakraRings = [];
    const chakraColors = [0xff4d6d, 0xf97316, 0xfacc15, 0x10b981, 0x00f5ff, 0x6366f1, 0xe879f9];
    for (let c = 0; c < 7; c++) {
        const yPos = -14 + c * 4.7;
        const radius = 6.5 + Math.sin((c / 6) * Math.PI) * 5.5;
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.09, 8, 64),
            new THREE.MeshBasicMaterial({
                color: chakraColors[c],
                transparent: true,
                opacity: 0.45,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        ring.position.y = yPos;
        ring.rotation.x = Math.PI / 2;
        coreGroup.add(ring);
        chakraRings.push(ring);
    }

    // Twin Polar Quasar Jets (±Y)
    const polarJetMat = createPolarJetMaterial();
    const jetGroup = new THREE.Group();
    const jetPlaneGeo = new THREE.PlaneGeometry(18, 290);
    // Shift geometry up so UV.y = 0 is near core and UV.y = 1 is at tip
    jetPlaneGeo.translate(0, 145 + 16, 0);

    for (const sign of [1, -1]) {
        for (const rotY of [0, Math.PI / 2]) {
            const jet = new THREE.Mesh(jetPlaneGeo, polarJetMat);
            jet.rotation.y = rotY;
            if (sign === -1) jet.rotation.z = Math.PI;
            jetGroup.add(jet);
        }
    }
    coreGroup.add(jetGroup);

    // True 5D Penteract Hyper-Polytope (32 vertices, 80 edges)
    const { vertices5D, edges } = buildPenteractTopology();
    const penteractPositions = new Float32Array(edges.length * 2 * 3);
    const penteractColors = new Float32Array(edges.length * 2 * 3);
    const penteractGeo = new THREE.BufferGeometry();
    penteractGeo.setAttribute('position', new THREE.BufferAttribute(penteractPositions, 3));
    penteractGeo.setAttribute('color', new THREE.BufferAttribute(penteractColors, 3));

    const penteractMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const penteractLines = new THREE.LineSegments(penteractGeo, penteractMat);
    coreGroup.add(penteractLines);

    const penteractVertexPos = new Float32Array(32 * 3);
    const penteractPtsGeo = new THREE.BufferGeometry();
    penteractPtsGeo.setAttribute('position', new THREE.BufferAttribute(penteractVertexPos, 3));
    const penteractPts = new THREE.Points(
        penteractPtsGeo,
        new THREE.PointsMaterial({
            color: 0x99f6ff,
            size: 2.2,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            sizeAttenuation: true
        })
    );
    coreGroup.add(penteractPts);

    const projected3D = new Array(32).fill(0).map(() => [0, 0, 0]);
    const cCyan = new THREE.Color(0x00f5ff);
    const cGold = new THREE.Color(0xfbbf24);
    const cViolet = new THREE.Color(0xc084fc);
    const tmpEdgeCol = new THREE.Color();

    function updatePenteract(time, phaseW, fold5D) {
        const scale = 38 + fold5D * 18;
        const aXW = time * 0.28 + phaseW;
        const aYW = time * 0.19 + phaseW * 0.7;
        const aZW = time * 0.13;
        const aXV = time * 0.23 + fold5D * 1.4;
        const aYV = time * 0.17 - phaseW * 0.5;
        const aWV = time * 0.31 + phaseW * 0.9;

        for (let i = 0; i < 32; i++) {
            const v = [...vertices5D[i]];
            rotate5DPlane(v, 0, 3, aXW);
            rotate5DPlane(v, 1, 3, aYW);
            rotate5DPlane(v, 2, 3, aZW);
            rotate5DPlane(v, 0, 4, aXV);
            rotate5DPlane(v, 1, 4, aYV);
            rotate5DPlane(v, 3, 4, aWV);

            // R5 -> R4 stereographic projection
            const w5 = 2.8 / (2.8 - v[4]);
            const x4 = v[0] * w5;
            const y4 = v[1] * w5;
            const z4 = v[2] * w5;
            const w4 = v[3] * w5;

            // R4 -> R3 stereographic projection
            const wProj = 2.9 / (2.9 - w4 * 0.65);
            const px = x4 * wProj * scale;
            const py = y4 * wProj * scale;
            const pz = z4 * wProj * scale;

            projected3D[i][0] = px;
            projected3D[i][1] = py;
            projected3D[i][2] = pz;

            penteractVertexPos[i * 3] = px;
            penteractVertexPos[i * 3 + 1] = py;
            penteractVertexPos[i * 3 + 2] = pz;
        }

        for (let e = 0; e < edges.length; e++) {
            const [iA, iB] = edges[e];
            const pA = projected3D[iA];
            const pB = projected3D[iB];
            const idx = e * 6;

            penteractPositions[idx] = pA[0];
            penteractPositions[idx + 1] = pA[1];
            penteractPositions[idx + 2] = pA[2];
            penteractPositions[idx + 3] = pB[0];
            penteractPositions[idx + 4] = pB[1];
            penteractPositions[idx + 5] = pB[2];

            // Color edges dynamically by 5D depth/parity
            const tCol = 0.5 + 0.5 * Math.sin(e * 0.4 + time * 0.8 + phaseW);
            tmpEdgeCol.copy(cCyan).lerp(e % 5 === 0 ? cGold : cViolet, tCol * (0.45 + fold5D * 0.55));
            penteractColors[idx] = tmpEdgeCol.r;
            penteractColors[idx + 1] = tmpEdgeCol.g;
            penteractColors[idx + 2] = tmpEdgeCol.b;
            penteractColors[idx + 3] = tmpEdgeCol.r;
            penteractColors[idx + 4] = tmpEdgeCol.g;
            penteractColors[idx + 5] = tmpEdgeCol.b;
        }

        penteractGeo.attributes.position.needsUpdate = true;
        penteractGeo.attributes.color.needsUpdate = true;
        penteractPtsGeo.attributes.position.needsUpdate = true;
        penteractMat.opacity = 0.38 + fold5D * 0.55;
    }

    // ------------------------------------------------------------------------
    // 7. Hyperspace Warp Streaks attached to Camera Space
    // ------------------------------------------------------------------------
    const streakCount = 420;
    const streakGeo = new THREE.BufferGeometry();
    const streakPos = new Float32Array(streakCount * 2 * 3);
    const streakEnd = new Float32Array(streakCount * 2);
    const streakCol = new Float32Array(streakCount * 2 * 3);

    for (let i = 0; i < streakCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = 6 + Math.random() * 48;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        const z = -15 - Math.random() * 140;

        const idx6 = i * 6;
        streakPos[idx6] = x;
        streakPos[idx6 + 1] = y;
        streakPos[idx6 + 2] = z;
        streakPos[idx6 + 3] = x;
        streakPos[idx6 + 4] = y;
        streakPos[idx6 + 5] = z;

        streakEnd[i * 2] = 0;
        streakEnd[i * 2 + 1] = 1;

        const col = i % 3 === 0 ? cGold : cCyan;
        streakCol[idx6] = col.r;
        streakCol[idx6 + 1] = col.g;
        streakCol[idx6 + 2] = col.b;
        streakCol[idx6 + 3] = col.r;
        streakCol[idx6 + 4] = col.g;
        streakCol[idx6 + 5] = col.b;
    }
    streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
    streakGeo.setAttribute('aEnd', new THREE.BufferAttribute(streakEnd, 1));
    streakGeo.setAttribute('color', new THREE.BufferAttribute(streakCol, 3));
    const warpStreakMat = createWarpStreakMaterial();
    const warpStreaks = new THREE.LineSegments(streakGeo, warpStreakMat);
    warpStreaks.frustumCulled = false;
    scene.add(warpStreaks);

    const camForward = new THREE.Vector3();

    // ------------------------------------------------------------------------
    // Per-frame Update Function
    // ------------------------------------------------------------------------
    function update(time, camera, state) {
        const {
            phaseW,
            fold5D,
            warpFactor,
            opticalMode,
            meditatorMorph = 0,
            meditatorMorphFlash = 0
        } = state;

        const dirSign = meditatorMorph > 0.5 ? 1.0 : -1.0;

        galaxyStarMat.uniforms.uTime.value = time;
        galaxyStarMat.uniforms.uPhaseW.value = phaseW;
        galaxyStarMat.uniforms.uFold5D.value = fold5D;
        galaxyStarMat.uniforms.uGalaxyOpacity.value = opticalMode ? 1.15 : 0.92;

        accretionMat.uniforms.uTime.value = time;
        accretionMat.uniforms.uPhaseW.value = phaseW;
        accretionMat.uniforms.uFold5D.value = fold5D;

        coronaMat.uniforms.uTime.value = time;
        coronaMat.uniforms.uPhaseW.value = phaseW;
        coronaMat.uniforms.uFold5D.value = fold5D;
        coronaMat.uniforms.uMorph.value = meditatorMorph;

        counterVortexMat.uniforms.uTime.value = time;
        counterVortexMat.uniforms.uPhaseW.value = phaseW;
        counterVortexMat.uniforms.uFold5D.value = fold5D;
        counterVortexMat.uniforms.uDirection.value = dirSign;
        counterVortexMat.uniforms.uMorph.value = meditatorMorph;

        vortexParticlesMat.uniforms.uTime.value = time;
        vortexParticlesMat.uniforms.uPhaseW.value = phaseW;
        vortexParticlesMat.uniforms.uFold5D.value = fold5D;
        vortexParticlesMat.uniforms.uMorph.value = meditatorMorph;

        meditatorMat.uniforms.uTime.value = time;
        meditatorMat.uniforms.uPhaseW.value = phaseW;
        meditatorMat.uniforms.uFold5D.value = fold5D;
        meditatorMat.uniforms.uMorph.value = meditatorMorph;
        meditatorMat.uniforms.uMorphFlash.value = meditatorMorphFlash;

        polarJetMat.uniforms.uTime.value = time;
        polarJetMat.uniforms.uFold5D.value = fold5D;

        spacetimeGridMat.uniforms.uTime.value = time;
        spacetimeGridMat.uniforms.uPhaseW.value = phaseW;
        spacetimeGridMat.uniforms.uFold5D.value = fold5D;

        warpStreakMat.uniforms.uTime.value = time;
        warpStreakMat.uniforms.uWarpFactor.value = warpFactor;

        // Keep Meditator, Corona & Einstein lensing facing camera; Corona sits slightly behind
        camera.getWorldDirection(camForward);
        const bobY = Math.sin(time * 1.1) * 1.1;

        meditatorPlane.quaternion.copy(camera.quaternion);
        meditatorPlane.position.set(0, bobY, 0);

        coronaPlane.quaternion.copy(camera.quaternion);
        coronaPlane.position.copy(camForward).multiplyScalar(2.4);
        coronaPlane.position.y += bobY;
        coronaPlane.scale.setScalar(1 + 0.05 * Math.sin(time * 1.8) + meditatorMorphFlash * 0.22);

        einsteinRing.quaternion.copy(camera.quaternion);
        einsteinRing.scale.setScalar(1 + 0.04 * Math.sin(time * 2.1));

        einsteinRing2.quaternion.copy(camera.quaternion);
        einsteinRing2.rotateZ(time * -0.45);
        einsteinRing2.scale.setScalar(1 - 0.03 * Math.sin(time * 2.1));

        // Counter-rotating spiral disks, vortex helix ribbons & gyroscopic rings
        accretionDisk.rotation.z = 0.14 + time * 0.18;
        counterVortexDisk.rotation.z = -0.24 - time * 0.24;

        innerVortexGroup.rotation.y = time * 0.52 * -dirSign;
        outerVortexGroup.rotation.y = -time * 0.36 * -dirSign;
        outerVortexGroup.rotation.z = Math.sin(time * 0.25) * 0.14;

        gyroRings.forEach((g, idx) => {
            g.mesh.rotation.y = time * g.speed * (idx % 2 === 0 ? 1 : -1);
            g.mesh.rotation.z += 0.0025 * (idx % 2 === 0 ? -1 : 1);
        });

        // Subtle chakra spin along spine
        chakraRings.forEach((ring, idx) => {
            ring.rotation.z = time * (0.4 + idx * 0.08) * (idx % 2 === 0 ? 1 : -1);
            ring.position.y = (-14 + idx * 4.7) + bobY;
            ring.scale.setScalar(1 + fold5D * 0.18 * Math.sin(time * 2.0 + idx));
        });

        // Update 5D Penteract
        updatePenteract(time, phaseW, fold5D);

        // Update Nebulae with 5D fold & optical intensity
        for (const n of nebulaNodes) {
            apply5DFold(n.baseVec, phaseW, fold5D, time, tmpFold);
            n.sprite.position.copy(tmpFold);
            n.sprite.material.rotation = time * 0.02 + n.rotOffset;
            n.sprite.material.opacity = (opticalMode ? 0.20 : 0.12) * (1 + fold5D * 0.35);
        }

        // Subtle slow sky dome drift
        skyDome.rotation.y = time * 0.0025;

        // Keep warp streaks locked in camera space
        warpStreaks.position.copy(camera.position);
        warpStreaks.quaternion.copy(camera.quaternion);
    }

    return {
        coreGroup,
        coreHitMesh,
        skyDome,
        galaxyStars,
        update
    };
}
