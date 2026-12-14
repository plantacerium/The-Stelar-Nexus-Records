import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { REPO_DATA, DNA_ZONES, apply5DFold } from '../data/repos.js';
import { createDnaStrandMaterial } from '../shaders/cosmicShaders.js';

/**
 * Generates a high-resolution JWST-style 6-point hexagonal diffraction star flare texture.
 */
function createJwstStarTexture() {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const c = size / 2;

    // Radial halo
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.09, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.24, 'rgba(180, 240, 255, 0.28)');
    grad.addColorStop(0.55, 'rgba(100, 210, 255, 0.06)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // 6-point JWST diffraction spikes
    ctx.save();
    ctx.translate(c, c);
    for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        const spikeGrad = ctx.createLinearGradient(-c * 0.92, 0, c * 0.92, 0);
        spikeGrad.addColorStop(0.0, 'rgba(255,255,255,0)');
        spikeGrad.addColorStop(0.46, 'rgba(220,250,255,0.45)');
        spikeGrad.addColorStop(0.5, 'rgba(255,255,255,0.95)');
        spikeGrad.addColorStop(0.54, 'rgba(220,250,255,0.45)');
        spikeGrad.addColorStop(1.0, 'rgba(255,255,255,0)');
        ctx.fillStyle = spikeGrad;
        ctx.fillRect(-c * 0.92, -1.35, c * 1.84, 2.7);
        ctx.restore();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
}

/**
 * Builds one shared, merged BufferGeometry representing a complete 12-strand DNA monument:
 *  - Inner Core: 2 strands (radius 0.85, 2.5 turns)
 *  - Harmonic Mid-Shell: 4 strands (radius 1.75, 2.0 turns)
 *  - Outer Crystalline Sheath: 6 strands (radius 2.75, 1.5 turns)
 *  - 15 vertical tiers of resonance rungs & luminous base-pair nodes
 */
function createShared12StrandGeometry() {
    const parts = [];
    const height = 24.0;
    const halfH = height * 0.5;

    function addStrandShellAttr(geo, shellVal) {
        const nonIndexed = geo.index ? geo.toNonIndexed() : geo;
        const count = nonIndexed.attributes.position.count;
        const attr = new Float32Array(count).fill(shellVal);
        nonIndexed.setAttribute('aStrandShell', new THREE.BufferAttribute(attr, 1));
        return nonIndexed;
    }

    function makeHelixTube(radius, turns, phaseOffset, tubeRadius, shellVal) {
        const pts = [];
        const steps = 42;
        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const y = (t - 0.5) * height;
            const angle = t * Math.PI * 2 * turns + phaseOffset;
            pts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const tube = new THREE.TubeGeometry(curve, 38, tubeRadius, 6, false);
        return addStrandShellAttr(tube, shellVal);
    }

    // 1. Inner Core: 2 golden-white strands
    for (let k = 0; k < 2; k++) {
        parts.push(makeHelixTube(0.84, 2.5, k * Math.PI, 0.13, 0.0));
    }

    // 2. Harmonic Mid-Shell: 4 spectral strands
    for (let k = 0; k < 4; k++) {
        parts.push(makeHelixTube(1.72, 2.0, (k * Math.PI) / 2 + 0.35, 0.098, 0.5));
    }

    // 3. Outer Crystalline Sheath: 6 ethereal strands
    for (let k = 0; k < 6; k++) {
        parts.push(makeHelixTube(2.68, 1.5, (k * Math.PI) / 3 + 0.72, 0.072, 1.0));
    }

    // 4. Base-pair resonance rungs & nodes across 15 harmonic tiers
    const nodeGeoBase = new THREE.SphereGeometry(0.21, 7, 7);
    const up = new THREE.Vector3(0, 1, 0);
    const tiers = 15;

    for (let j = 0; j < tiers; j++) {
        const t = (j + 0.5) / tiers;
        const y = (t - 0.5) * (height - 2.0);

        // Inner pair bridge
        const aIn = t * Math.PI * 2 * 2.5;
        const pIn1 = new THREE.Vector3(Math.cos(aIn) * 0.82, y, Math.sin(aIn) * 0.82);
        const pIn2 = new THREE.Vector3(Math.cos(aIn + Math.PI) * 0.82, y, Math.sin(aIn + Math.PI) * 0.82);

        const innerRung = new THREE.CylinderGeometry(0.055, 0.055, pIn1.distanceTo(pIn2), 5);
        const dirIn = new THREE.Vector3().subVectors(pIn2, pIn1).normalize();
        innerRung.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dirIn));
        innerRung.translate(0, y, 0);
        parts.push(addStrandShellAttr(innerRung, 0.25));

        // Mid-to-outer radial harmonic couplers (2 opposing couplers per tier)
        for (let k = 0; k < 2; k++) {
            const aMid = t * Math.PI * 2 * 2.0 + k * Math.PI + 0.35;
            const aOut = t * Math.PI * 2 * 1.5 + k * Math.PI + 0.72;
            const pMid = new THREE.Vector3(Math.cos(aMid) * 1.68, y, Math.sin(aMid) * 1.68);
            const pOut = new THREE.Vector3(Math.cos(aOut) * 2.62, y, Math.sin(aOut) * 2.62);

            const len = pMid.distanceTo(pOut);
            const bridge = new THREE.CylinderGeometry(0.042, 0.042, len, 5);
            const dir = new THREE.Vector3().subVectors(pOut, pMid).normalize();
            bridge.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dir));
            const midPt = new THREE.Vector3().addVectors(pMid, pOut).multiplyScalar(0.5);
            bridge.translate(midPt.x, midPt.y, midPt.z);
            parts.push(addStrandShellAttr(bridge, 0.75));

            const nMid = nodeGeoBase.clone();
            nMid.translate(pMid.x, pMid.y, pMid.z);
            parts.push(addStrandShellAttr(nMid, 0.5));

            const nOut = nodeGeoBase.clone();
            nOut.translate(pOut.x, pOut.y, pOut.z);
            parts.push(addStrandShellAttr(nOut, 1.0));
        }
    }

    const merged = mergeGeometries(parts, false);
    parts.forEach(g => g.dispose());
    nodeGeoBase.dispose();
    merged.computeBoundingSphere();
    return merged;
}

/**
 * Builds the 5-Zone Interactive Activation Rig attached to the currently inspected 12-strand DNA.
 */
function createActivationRig() {
    const rigGroup = new THREE.Group();
    rigGroup.visible = false;

    const zones = [];
    const microGeo = new THREE.SphereGeometry(0.14, 8, 8);

    DNA_ZONES.forEach((zData, zIdx) => {
        const zGroup = new THREE.Group();
        zGroup.position.y = zData.y;

        const zCol = new THREE.Color(zData.colorHex);

        // Primary luminous ring
        const outerRingMat = new THREE.MeshBasicMaterial({
            color: zCol,
            transparent: true,
            opacity: 0.48,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const outerRing = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.075, 10, 64), outerRingMat);
        outerRing.rotation.x = Math.PI / 2;
        zGroup.add(outerRing);

        // Secondary inner calibration ring
        const innerRingMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.25,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const innerRing = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.028, 8, 48), innerRingMat);
        innerRing.rotation.x = Math.PI / 2;
        zGroup.add(innerRing);

        // 6 orbiting harmonic micro-nodes
        const orbitNodes = new THREE.Group();
        const microMat = new THREE.MeshBasicMaterial({
            color: zCol,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        for (let m = 0; m < 6; m++) {
            const angle = (m / 6) * Math.PI * 2;
            const sphere = new THREE.Mesh(microGeo, microMat);
            sphere.position.set(Math.cos(angle) * 3.85, 0, Math.sin(angle) * 3.85);
            orbitNodes.add(sphere);
        }
        zGroup.add(orbitNodes);

        // Dedicated clickable hit cylinder for effortless 3D zone picking
        const hitMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(4.5, 4.5, 3.8, 12),
            new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        hitMesh.userData = { isActivationZone: true, zoneIndex: zIdx };
        zGroup.add(hitMesh);

        rigGroup.add(zGroup);
        zones.push({
            zIdx,
            zData,
            zGroup,
            outerRing,
            outerRingMat,
            innerRingMat,
            orbitNodes,
            microMat,
            hitMesh
        });
    });

    // Expanding shockwave ring fired when activating a zone
    const shockMat = new THREE.MeshBasicMaterial({
        color: 0x00f5ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    const shockwave = new THREE.Mesh(new THREE.RingGeometry(3.4, 4.2, 64), shockMat);
    shockwave.rotation.x = Math.PI / 2;
    rigGroup.add(shockwave);

    let shockAge = 99;
    let activeZoneIndex = 0;
    let hoveredZoneIndex = -1;

    function triggerShockwave(zoneIndex) {
        activeZoneIndex = zoneIndex;
        const z = DNA_ZONES[zoneIndex];
        shockwave.position.y = z.y;
        shockMat.color.set(z.colorHex);
        shockAge = 0;
    }

    function setHoveredZone(zoneIndex) {
        hoveredZoneIndex = zoneIndex;
    }

    function update(dt, elapsed) {
        if (!rigGroup.visible) return;

        zones.forEach((z, idx) => {
            const isActive = idx === activeZoneIndex;
            const isHover = idx === hoveredZoneIndex;

            z.orbitNodes.rotation.y = elapsed * (isActive ? 1.45 : 0.45) * (idx % 2 === 0 ? 1 : -1);
            const targetScale = isActive ? 1.12 + 0.04 * Math.sin(elapsed * 4.0) : (isHover ? 1.07 : 0.96);
            z.zGroup.scale.lerp(new THREE.Vector3(targetScale, 1, targetScale), 0.14);

            z.outerRingMat.opacity = isActive ? 0.95 : (isHover ? 0.72 : 0.32);
            z.innerRingMat.opacity = isActive ? 0.7 : (isHover ? 0.45 : 0.14);
            z.microMat.opacity = isActive ? 1.0 : (isHover ? 0.85 : 0.45);
        });

        if (shockAge < 1.0) {
            shockAge += dt * 1.45;
            const s = 1.0 + shockAge * 3.8;
            shockwave.scale.set(s, s, 1);
            shockMat.opacity = Math.max(0, (1.0 - shockAge) * 0.85);
        } else {
            shockMat.opacity = 0;
        }
    }

    return {
        rigGroup,
        zones,
        hitMeshes: zones.map(z => z.hitMesh),
        triggerShockwave,
        setHoveredZone,
        getActiveZoneIndex: () => activeZoneIndex,
        update
    };
}

export function buildRepoConstellation(scene) {
    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    const shared12StrandGeo = createShared12StrandGeometry();
    const starFlareTex = createJwstStarTexture();
    const starCoreGeo = new THREE.SphereGeometry(1.45, 16, 16);
    const orbitRingGeo = new THREE.TorusGeometry(4.2, 0.055, 8, 48);
    const hitCylinderGeo = new THREE.CylinderGeometry(3.8, 3.8, 25, 10);
    const hitSphereGeo = new THREE.SphereGeometry(8.5, 10, 10); // Easy clicking at Galactic scale

    const nodes = [];
    const hitTargets = [];
    const tmpPos = new THREE.Vector3();

    REPO_DATA.forEach((repo, i) => {
        const nodeGroup = new THREE.Group();
        nodeGroup.position.set(repo.basePos.x, repo.basePos.y, repo.basePos.z);

        const spectralColor = new THREE.Color().setHSL(repo.hue, 0.92, 0.62);
        const armColor = new THREE.Color(repo.armColorHex);
        const blendedColor = spectralColor.clone().lerp(armColor, 0.35);

        // 1. 12-Strand Interactive DNA Mesh
        const dnaMat = createDnaStrandMaterial(blendedColor);
        const dnaMesh = new THREE.Mesh(shared12StrandGeo, dnaMat);
        const scaleFactor = repo.isHub ? 1.18 : 1.0;
        dnaMesh.scale.setScalar(scaleFactor);
        nodeGroup.add(dnaMesh);

        // 2. Galactic JWST Star Beacon (always visible as a crisp star from across the galaxy)
        const beaconMat = new THREE.SpriteMaterial({
            map: starFlareTex,
            color: blendedColor.clone().lerp(new THREE.Color(0xffffff), 0.42),
            transparent: true,
            opacity: 0.92,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const beaconSprite = new THREE.Sprite(beaconMat);
        const baseBeaconSize = repo.isHub ? 28 : 19;
        beaconSprite.scale.set(baseBeaconSize, baseBeaconSize, 1);
        nodeGroup.add(beaconSprite);

        // Star inner glowing core
        const starCoreMat = new THREE.MeshBasicMaterial({
            color: blendedColor.clone().lerp(new THREE.Color(0xffffff), 0.55),
            transparent: true,
            opacity: 0.9
        });
        const starCore = new THREE.Mesh(starCoreGeo, starCoreMat);
        starCore.scale.setScalar(repo.isHub ? 1.35 : 0.9);
        nodeGroup.add(starCore);

        // Subtle inclined orbital ring around hub/selected systems
        const ringMat = new THREE.MeshBasicMaterial({
            color: armColor,
            transparent: true,
            opacity: repo.isHub ? 0.35 : 0.16,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const orbitRing = new THREE.Mesh(orbitRingGeo, ringMat);
        orbitRing.rotation.x = Math.PI * 0.38;
        orbitRing.rotation.y = i * 0.7;
        orbitRing.scale.setScalar(repo.isHub ? 1.35 : 0.95);
        nodeGroup.add(orbitRing);

        // 3. Dual Hit Volumes (Helix Cylinder + Galactic Beacon Sphere)
        const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
        const hitCylinder = new THREE.Mesh(hitCylinderGeo, hitMat);
        hitCylinder.userData = { isRepoNode: true, repoIndex: i, repoId: repo.id };
        nodeGroup.add(hitCylinder);

        const hitSphere = new THREE.Mesh(hitSphereGeo, hitMat);
        hitSphere.userData = { isRepoNode: true, repoIndex: i, repoId: repo.id };
        nodeGroup.add(hitSphere);

        hitTargets.push(hitCylinder, hitSphere);
        constellationGroup.add(nodeGroup);

        nodes.push({
            repo,
            nodeGroup,
            dnaMesh,
            dnaMat,
            beaconSprite,
            beaconMat,
            baseBeaconSize,
            starCore,
            orbitRing,
            ringMat,
            blendedColor,
            worldPos: new THREE.Vector3(repo.basePos.x, repo.basePos.y, repo.basePos.z)
        });
    });

    const activationRig = createActivationRig();
    scene.add(activationRig.rigGroup);

    let activeNode = null;
    let hoveredNode = null;

    function setActiveRepo(repoId, zoneIndex = 1) {
        activeNode = nodes.find(n => n.repo.id === repoId) || null;
        if (activeNode) {
            activationRig.rigGroup.visible = true;
            activationRig.rigGroup.position.copy(activeNode.worldPos);
            activationRig.rigGroup.scale.setScalar(activeNode.repo.isHub ? 1.18 : 1.0);
            activationRig.triggerShockwave(zoneIndex);
        } else {
            activationRig.rigGroup.visible = false;
        }
    }

    function setActiveZone(zoneIndex) {
        if (!activeNode) return;
        activationRig.triggerShockwave(zoneIndex);
    }

    function setHoveredRepo(repoId) {
        hoveredNode = repoId ? nodes.find(n => n.repo.id === repoId) || null : null;
    }

    function update(dt, elapsed, camera, state) {
        const { phaseW, fold5D } = state;

        nodes.forEach((n, idx) => {
            const isSelected = n === activeNode;
            const isHovered = n === hoveredNode;

            // Update 5D folded position
            apply5DFold(n.repo.basePos, phaseW, fold5D, elapsed, tmpPos);
            // Gentle harmonic bobbing
            tmpPos.y += Math.sin(elapsed * 0.9 + idx * 0.65) * 1.4;
            n.nodeGroup.position.copy(tmpPos);
            n.worldPos.copy(tmpPos);

            // Spin 12-strand DNA slowly (faster when selected)
            n.dnaMesh.rotation.y += dt * (isSelected ? 0.55 : 0.18);
            n.orbitRing.rotation.z += dt * 0.35;

            const camDist = camera.position.distanceTo(tmpPos);

            // LOD transition:
            // - DNA 12-strand materializes smoothly under dist 420 (or always if selected)
            const lodDna = isSelected ? 1.0 : THREE.MathUtils.smoothstep(430 - camDist, 0, 220);
            n.dnaMesh.visible = lodDna > 0.02;

            // - Star beacon shines bright at galactic distances, softens when right inside the DNA
            const beaconScaleBoost = isSelected ? 0.45 : (isHovered ? 1.45 : 1.0);
            const distScale = THREE.MathUtils.clamp(camDist / 380, 0.65, 2.2);
            const pulse = 1.0 + 0.08 * Math.sin(elapsed * 2.4 + idx);
            const sSize = n.baseBeaconSize * beaconScaleBoost * distScale * pulse;
            n.beaconSprite.scale.set(sSize, sSize, 1);
            n.beaconMat.opacity = isSelected ? 0.35 : THREE.MathUtils.clamp(camDist / 160, 0.35, 0.95);
            n.starCore.visible = !isSelected || camDist > 60;

            n.dnaMat.uniforms.uTime.value = elapsed;
            n.dnaMat.uniforms.uSelected.value = isSelected ? 1.0 : (isHovered ? 0.55 : 0.0);
            n.dnaMat.uniforms.uLodFade.value = lodDna;

            if (isSelected) {
                const zIdx = activationRig.getActiveZoneIndex();
                n.dnaMat.uniforms.uActiveZoneY.value = DNA_ZONES[zIdx].y;
                n.dnaMat.uniforms.uZoneIntensity.value = 1.0;
                activationRig.rigGroup.position.copy(tmpPos);
            } else {
                n.dnaMat.uniforms.uZoneIntensity.value = 0.0;
            }

            n.ringMat.opacity = isSelected ? 0.72 : (isHovered ? 0.55 : (n.repo.isHub ? 0.32 : 0.14));
        });

        activationRig.update(dt, elapsed);
    }

    return {
        nodes,
        hitTargets,
        activationRig,
        setActiveRepo,
        setActiveZone,
        setHoveredRepo,
        getNodeById: (id) => nodes.find(n => n.repo.id === id) || null,
        update
    };
}
