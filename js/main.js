import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
    GALACTIC_ARMS,
    DNA_ZONES,
    REPO_DATA,
    REPO_BY_ID,
    apply5DFold
} from './data/repos.js';
import { buildGalacticScene } from './scene/galaxyBuilder.js';
import { buildRepoConstellation } from './scene/dna12Builder.js';
import { buildSynapticWeb } from './scene/synapticWeb.js';
import { CosmicAudioEngine } from './audio/cosmicAudio.js';
import { HudController } from './ui/hudController.js';

// ============================================================================
// 1. Renderer, Scene, Camera & Post-Processing Composer
// ============================================================================
const container = document.getElementById('canvas-container');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x010207);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.25, 60000);
camera.position.set(0, 520, 1280);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    logarithmicDepthBuffer: true,
    powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.22;
controls.minDistance = 12;
controls.maxDistance = 4200;
controls.mouseButtons = {
    LEFT: THREE.MOUSE.ROTATE,
    MIDDLE: THREE.MOUSE.DOLLY,
    RIGHT: null // Preserve native browser context menu
};

// Post-Processing: RenderPass -> UnrealBloomPass -> OutputPass
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.52, // strength
    0.42, // radius
    0.58  // threshold
);
composer.addPass(bloomPass);

const outputPass = new OutputPass();
composer.addPass(outputPass);

// Lighting (enhances 3D specular/fresnel response)
scene.add(new THREE.AmbientLight(0x304568, 2.0));
const coreLight = new THREE.PointLight(0x00f5ff, 4.5, 900, 1.2);
scene.add(coreLight);

// ============================================================================
// 2. Build Galactic Scene, 12-Strand DNA Constellation, Synaptic Web & Audio
// ============================================================================
const loadingManager = new THREE.LoadingManager();
loadingManager.onError = (url) => console.warn('Asset load warning:', url);
const textureLoader = new THREE.TextureLoader(loadingManager);

const galaxy = buildGalacticScene(scene, textureLoader);
const constellation = buildRepoConstellation(scene);
const synapticWeb = buildSynapticWeb(scene, constellation.getNodeById);
const audio = new CosmicAudioEngine();

// ============================================================================
// 3. Engine State & Smooth Warp Jump Controller
// ============================================================================
const state = {
    phaseW: 0.0,
    fold5D: 0.0,
    targetFold5D: 0.0,
    driftW: false,
    opticalMode: false,
    synapticVisible: true,
    warpFactor: 0.0,
    tourActive: false,
    meditatorMode: 'male',
    targetMeditatorMorph: 0.0,
    meditatorMorph: 0.0,
    meditatorMorphFlash: 0.0
};

let activeRepoId = null;
let activeZoneIndex = 1;
let isCoreFocused = false;
let tourTimer = 0;
let tourStepIndex = 0;

const TOUR_STOPS = [
    { type: 'core' },
    { type: 'repo', id: 'Metamorphic-Resonance-Human-Language-Gamers', zone: 1 },
    { type: 'repo', id: 'Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine', zone: 0 },
    { type: 'repo', id: 'ChronosAeternumTUI', zone: 2 },
    { type: 'repo', id: 'GoLuminamics', zone: 1 },
    { type: 'repo', id: 'The-Stelar-Nexus-Records', zone: 3 }
];

const warpAnim = {
    active: false,
    progress: 0,
    duration: 1.55,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
    trackRepoId: null,
    targetYOffset: 0
};

function startWarp(endPos, endTarget, { duration = 1.5, trackRepoId = null, targetYOffset = 0, playAudio = true } = {}) {
    warpAnim.active = true;
    warpAnim.progress = 0;
    warpAnim.duration = duration;
    warpAnim.startPos.copy(camera.position);
    warpAnim.endPos.copy(endPos);
    warpAnim.startTarget.copy(controls.target);
    warpAnim.endTarget.copy(endTarget);
    warpAnim.trackRepoId = trackRepoId;
    warpAnim.targetYOffset = targetYOffset;

    if (playAudio) audio.playWarpSound();
}

function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function selectRepo(repoId, zoneIdx = 1) {
    const node = constellation.getNodeById(repoId);
    if (!node) return;

    activeRepoId = repoId;
    isCoreFocused = false;
    activeZoneIndex = zoneIdx;
    constellation.setActiveRepo(repoId, zoneIdx);
    hud.showRepo(node.repo, zoneIdx);
    audio.playZoneActivation(node.repo.frequencyHz, zoneIdx);

    // Compute scenic approach camera position slightly offset so DNA sits cleanly beside left HUD
    const pos = node.worldPos.clone();
    const radialOut = new THREE.Vector3(pos.x, 0, pos.z);
    if (radialOut.lengthSq() < 1) radialOut.set(0, 0, 1);
    radialOut.normalize();

    const side = new THREE.Vector3(-radialOut.z, 0, radialOut.x);
    const camPos = pos.clone()
        .addScaledVector(radialOut, 30)
        .addScaledVector(side, 12);
    camPos.y += 7;

    const target = pos.clone();
    target.y += DNA_ZONES[zoneIdx].y * 0.45;

    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    startWarp(camPos, target, {
        duration: 1.55,
        trackRepoId: repoId,
        targetYOffset: DNA_ZONES[zoneIdx].y * 0.45
    });
}

function selectZone(zoneIdx) {
    if (!activeRepoId) return;
    activeZoneIndex = zoneIdx;
    constellation.setActiveZone(zoneIdx);
    hud.renderZoneDetails(zoneIdx);

    const node = constellation.getNodeById(activeRepoId);
    if (node) {
        audio.playZoneActivation(node.repo.frequencyHz, zoneIdx);
        const yOff = DNA_ZONES[zoneIdx].y * 0.52;
        const newTarget = node.worldPos.clone();
        newTarget.y += yOff;

        // Gentle camera altitude glide without full hyperspace jump
        const deltaY = newTarget.y - controls.target.y;
        const nextCam = camera.position.clone();
        nextCam.y += deltaY * 0.7;

        startWarp(nextCam, newTarget, {
            duration: 0.65,
            trackRepoId: activeRepoId,
            targetYOffset: yOff,
            playAudio: false
        });
    }
}

function focusCentralCore() {
    activeRepoId = null;
    isCoreFocused = true;
    constellation.setActiveRepo(null);
    hud.showCentralCore(state.meditatorMode);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.28;
    startWarp(new THREE.Vector3(0, 26, 118), new THREE.Vector3(0, 2, 0), { duration: 1.45 });
}

function setMeditatorMode(mode, warpIfOutside = false) {
    if (mode !== 'male' && mode !== 'female') return;
    state.meditatorMode = mode;
    state.targetMeditatorMorph = mode === 'female' ? 1.0 : 0.0;
    state.meditatorMorphFlash = 1.0;
    hud.syncMeditatorMode(mode);
    audio.playZoneActivation(mode === 'female' ? 528 : 432, mode === 'female' ? 3 : 1);

    if (warpIfOutside && !isCoreFocused) {
        focusCentralCore();
    }
}

function resetGalacticView() {
    activeRepoId = null;
    isCoreFocused = false;
    constellation.setActiveRepo(null);
    hud.hideInspector();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.22;
    startWarp(new THREE.Vector3(0, 520, 1280), new THREE.Vector3(0, 0, 0), { duration: 1.5 });
}

function jumpToArm(armIndex) {
    activeRepoId = null;
    isCoreFocused = false;
    constellation.setActiveRepo(null);
    hud.hideInspector();

    const arm = GALACTIC_ARMS[armIndex];
    const r = 520;
    const theta = arm.angleOffset + Math.log(r / 95) * 1.48;
    const base = { x: Math.cos(theta) * r, y: 12, z: Math.sin(theta) * r };
    const folded = apply5DFold(base, state.phaseW, state.fold5D, clock.getElapsedTime(), new THREE.Vector3());

    const camOffset = folded.clone().normalize().multiplyScalar(280);
    camOffset.y += 180;
    startWarp(folded.clone().add(camOffset), folded, { duration: 1.4 });
}

// ============================================================================
// 4. HUD Controller Wiring
// ============================================================================
const hud = new HudController({
    onToggleOptical: () => {
        state.opticalMode = !state.opticalMode;
        bloomPass.strength = state.opticalMode ? 0.72 : 0.52;
        bloomPass.threshold = state.opticalMode ? 0.48 : 0.58;
        renderer.toneMappingExposure = state.opticalMode ? 1.18 : 1.04;
        return state.opticalMode;
    },
    onToggleFold5D: () => {
        state.targetFold5D = state.targetFold5D > 0.5 ? 0.0 : 1.0;
        return state.targetFold5D;
    },
    onSetFold5D: (val) => {
        state.targetFold5D = val;
        state.fold5D = val;
    },
    onSetPhaseW: (val) => {
        state.phaseW = val;
    },
    onToggleDriftW: () => {
        state.driftW = !state.driftW;
        return state.driftW;
    },
    onToggleSynaptic: () => {
        state.synapticVisible = !state.synapticVisible;
        return state.synapticVisible;
    },
    onFocusCore: () => {
        state.tourActive = false;
        hud.setTourState(false);
        focusCentralCore();
    },
    onToggleMeditator: () => {
        state.tourActive = false;
        hud.setTourState(false);
        const nextMode = state.meditatorMode === 'male' ? 'female' : 'male';
        setMeditatorMode(nextMode, true);
    },
    onSetMeditatorMode: (mode) => {
        setMeditatorMode(mode, false);
    },
    onToggleTour: () => {
        state.tourActive = !state.tourActive;
        tourTimer = 0;
        if (state.tourActive) runTourStop(0);
        return state.tourActive;
    },
    onToggleAudio: async () => await audio.toggle(),
    onJumpArm: (armIdx) => {
        state.tourActive = false;
        hud.setTourState(false);
        jumpToArm(armIdx);
    },
    onResetGalaxy: () => {
        state.tourActive = false;
        hud.setTourState(false);
        resetGalacticView();
    },
    onClearSelection: () => {
        state.tourActive = false;
        hud.setTourState(false);
        resetGalacticView();
    },
    onSelectRepo: (repoId) => {
        state.tourActive = false;
        hud.setTourState(false);
        selectRepo(repoId, 1);
    },
    onSelectZone: (zoneIdx) => selectZone(zoneIdx)
});

function runTourStop(idx) {
    tourStepIndex = idx % TOUR_STOPS.length;
    const stop = TOUR_STOPS[tourStepIndex];
    if (stop.type === 'core') {
        focusCentralCore();
    } else {
        selectRepo(stop.id, stop.zone);
    }
}

// ============================================================================
// 5. Drag-Safe Raycasting & Keyboard Controls
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downX = 0;
let downY = 0;

renderer.domElement.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
    if (state.tourActive) {
        state.tourActive = false;
        hud.setTourState(false);
    }
});

renderer.domElement.addEventListener('pointerup', (e) => {
    if (e.button !== 0) return;
    const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (moveDist > 6) return; // Ignore orbit drags

    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    // Priority 1: 5 Activation Zones on currently active 12-strand DNA
    if (activeRepoId && constellation.activationRig.rigGroup.visible) {
        const zoneHits = raycaster.intersectObjects(constellation.activationRig.hitMeshes, false);
        if (zoneHits.length > 0) {
            const zIdx = zoneHits[0].object.userData.zoneIndex;
            selectZone(zIdx);
            return;
        }
    }

    // Priority 2: 47 Repository Stars / 12-Strand Helices
    const repoHits = raycaster.intersectObjects(constellation.hitTargets, false);
    if (repoHits.length > 0) {
        const repoId = repoHits[0].object.userData.repoId;
        selectRepo(repoId, 1);
        return;
    }

    // Priority 3: Central Meditator Singularity
    const coreHits = raycaster.intersectObject(galaxy.coreHitMesh, false);
    if (coreHits.length > 0) {
        focusCentralCore();
    }
});

renderer.domElement.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    if (activeRepoId && constellation.activationRig.rigGroup.visible) {
        const zoneHits = raycaster.intersectObjects(constellation.activationRig.hitMeshes, false);
        if (zoneHits.length > 0) {
            const zIdx = zoneHits[0].object.userData.zoneIndex;
            constellation.activationRig.setHoveredZone(zIdx);
            constellation.setHoveredRepo(null);
            renderer.domElement.style.cursor = 'pointer';
            return;
        }
        constellation.activationRig.setHoveredZone(-1);
    }

    const repoHits = raycaster.intersectObjects(constellation.hitTargets, false);
    if (repoHits.length > 0) {
        constellation.setHoveredRepo(repoHits[0].object.userData.repoId);
        renderer.domElement.style.cursor = 'pointer';
        return;
    }

    constellation.setHoveredRepo(null);
    const coreHits = raycaster.intersectObject(galaxy.coreHitMesh, false);
    renderer.domElement.style.cursor = coreHits.length > 0 ? 'pointer' : 'grab';
});

window.addEventListener('keydown', (e) => {
    if (document.activeElement?.tagName === 'INPUT') return;
    if (e.key === 'Escape') {
        state.tourActive = false;
        hud.setTourState(false);
        resetGalacticView();
    } else if (e.key === ' ') {
        e.preventDefault();
        state.tourActive = !state.tourActive;
        hud.setTourState(state.tourActive);
        tourTimer = 0;
        if (state.tourActive) runTourStop(0);
    } else if (activeRepoId && ['1', '2', '3', '4', '5'].includes(e.key)) {
        selectZone(parseInt(e.key, 10) - 1);
    }
});

// ============================================================================
// 6. Main Animation Loop
// ============================================================================
const clock = new THREE.Clock();
let prevTime = 0;

function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    const dt = Math.min(elapsed - prevTime, 0.05);
    prevTime = elapsed;

    // Smooth 5D Fold, Polarity Morph & optional 4D Phase W Drift
    state.fold5D += (state.targetFold5D - state.fold5D) * Math.min(1, dt * 4.5);
    state.meditatorMorph += (state.targetMeditatorMorph - state.meditatorMorph) * Math.min(1, dt * 4.2);
    state.meditatorMorphFlash = Math.max(0, state.meditatorMorphFlash - dt * 2.4);
    if (state.driftW) {
        state.phaseW = (state.phaseW + dt * 0.35) % (Math.PI * 2);
        hud.syncPhaseWUI(state.phaseW);
    }

    // Guided Cosmic Tour timer
    if (state.tourActive) {
        tourTimer += dt;
        if (tourTimer > 8.5) {
            tourTimer = 0;
            runTourStop(tourStepIndex + 1);
        }
    }

    // Update 47-Repo Constellation first so worldPos is fresh for tracking/synapses
    constellation.update(dt, elapsed, camera, state);
    synapticWeb.update(elapsed, state, activeRepoId);

    // Handle Hyperspace Warp Jump interpolation
    if (warpAnim.active) {
        warpAnim.progress += dt / warpAnim.duration;
        const t = Math.min(1, warpAnim.progress);
        const eased = easeInOutQuart(t);

        if (warpAnim.trackRepoId) {
            const node = constellation.getNodeById(warpAnim.trackRepoId);
            if (node) {
                warpAnim.endTarget.copy(node.worldPos);
                warpAnim.endTarget.y += warpAnim.targetYOffset;
            }
        }

        camera.position.lerpVectors(warpAnim.startPos, warpAnim.endPos, eased);
        controls.target.lerpVectors(warpAnim.startTarget, warpAnim.endTarget, eased);

        // Hyperspace FOV kick & streak flare on long warps
        const travelDist = warpAnim.startPos.distanceTo(warpAnim.endPos);
        if (travelDist > 85) {
            const bell = Math.sin(t * Math.PI);
            state.warpFactor = bell;
            camera.fov = 50 + bell * 20;
            camera.updateProjectionMatrix();
        } else {
            state.warpFactor = 0;
        }

        if (t >= 1) {
            warpAnim.active = false;
            state.warpFactor = 0;
            if (camera.fov !== 50) {
                camera.fov = 50;
                camera.updateProjectionMatrix();
            }
        }
    } else if (activeRepoId) {
        // Keep OrbitControls gently centered on moving 5D repo position
        const node = constellation.getNodeById(activeRepoId);
        if (node) {
            const desiredTarget = node.worldPos.clone();
            desiredTarget.y += DNA_ZONES[activeZoneIndex].y * 0.45;
            const delta = desiredTarget.sub(controls.target);
            controls.target.addScaledVector(delta, 0.08);
            camera.position.addScaledVector(delta, 0.08);
        }
    }

    controls.update();
    galaxy.update(elapsed, camera, state);
    audio.updateTelemetry(camera.position.length(), state.fold5D, state.phaseW);
    hud.updateTelemetryAndCallouts(camera, controls, constellation, state, elapsed);

    composer.render();
}

window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
});

animate();
