import * as THREE from 'three';
import { REPO_DATA } from '../data/repos.js';
import { createSynapticMaterial } from '../shaders/cosmicShaders.js';

export function buildSynapticWeb(scene, nodeById) {
    const edges = [];
    const seenPairs = new Set();

    REPO_DATA.forEach(repo => {
        (repo.connections || []).forEach(targetId => {
            if (!nodeById(targetId)) return;
            const key = repo.id < targetId ? `${repo.id}::${targetId}` : `${targetId}::${repo.id}`;
            if (!seenPairs.has(key)) {
                seenPairs.add(key);
                edges.push({ aId: repo.id, bId: targetId });
            }
        });
    });

    const SEGMENTS = 20;
    const totalVertices = edges.length * SEGMENTS * 2;
    const positions = new Float32Array(totalVertices * 3);
    const colors = new Float32Array(totalVertices * 3);
    const aProgress = new Float32Array(totalVertices);
    const aHighlight = new Float32Array(totalVertices);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aProgress', new THREE.BufferAttribute(aProgress, 1));
    geo.setAttribute('aHighlight', new THREE.BufferAttribute(aHighlight, 1));

    const mat = createSynapticMaterial();
    const lines = new THREE.LineSegments(geo, mat);
    lines.frustumCulled = false;
    scene.add(lines);

    const mid = new THREE.Vector3();
    const ctrl = new THREE.Vector3();
    const p0 = new THREE.Vector3();
    const p1 = new THREE.Vector3();
    const cMix = new THREE.Color();

    function evaluateQuadratic(a, b, c, t, out) {
        const inv = 1 - t;
        out.x = inv * inv * a.x + 2 * inv * t * c.x + t * t * b.x;
        out.y = inv * inv * a.y + 2 * inv * t * c.y + t * t * b.y;
        out.z = inv * inv * a.z + 2 * inv * t * c.z + t * t * b.z;
    }

    function update(elapsed, state, activeRepoId) {
        const { fold5D, synapticVisible, phaseW } = state;

        lines.visible = synapticVisible || fold5D > 0.05 || Boolean(activeRepoId);
        if (!lines.visible) return;

        mat.uniforms.uTime.value = elapsed;
        mat.uniforms.uFold5D.value = fold5D;
        mat.uniforms.uSynapticBoost.value = synapticVisible ? 0.85 : 0.16;

        let vIdx = 0;

        for (let e = 0; e < edges.length; e++) {
            const edge = edges[e];
            const nodeA = nodeById(edge.aId);
            const nodeB = nodeById(edge.bId);
            const posA = nodeA.worldPos;
            const posB = nodeB.worldPos;

            const isConnectedToActive = activeRepoId && (edge.aId === activeRepoId || edge.bId === activeRepoId);
            const highlightVal = isConnectedToActive ? 1.0 : 0.0;

            mid.addVectors(posA, posB).multiplyScalar(0.5);
            const span = posA.distanceTo(posB);
            // Higher-dimensional wormhole arch lifts cleanly above/below galactic plane
            const archSign = (e % 2 === 0 ? 1 : -1);
            const archHeight = (28 + span * 0.22) * (0.45 + fold5D * 1.45) * archSign;
            ctrl.copy(mid);
            ctrl.y += archHeight;
            ctrl.x += Math.sin(phaseW + e) * fold5D * 45;
            ctrl.z += Math.cos(phaseW + e) * fold5D * 45;

            for (let s = 0; s < SEGMENTS; s++) {
                const t0 = s / SEGMENTS;
                const t1 = (s + 1) / SEGMENTS;

                evaluateQuadratic(posA, posB, ctrl, t0, p0);
                evaluateQuadratic(posA, posB, ctrl, t1, p1);

                const i0 = vIdx;
                const i1 = vIdx + 1;

                positions[i0 * 3] = p0.x;
                positions[i0 * 3 + 1] = p0.y;
                positions[i0 * 3 + 2] = p0.z;
                positions[i1 * 3] = p1.x;
                positions[i1 * 3 + 1] = p1.y;
                positions[i1 * 3 + 2] = p1.z;

                cMix.copy(nodeA.blendedColor).lerp(nodeB.blendedColor, t0);
                colors[i0 * 3] = cMix.r;
                colors[i0 * 3 + 1] = cMix.g;
                colors[i0 * 3 + 2] = cMix.b;

                cMix.copy(nodeA.blendedColor).lerp(nodeB.blendedColor, t1);
                colors[i1 * 3] = cMix.r;
                colors[i1 * 3 + 1] = cMix.g;
                colors[i1 * 3 + 2] = cMix.b;

                aProgress[i0] = t0;
                aProgress[i1] = t1;
                aHighlight[i0] = highlightVal;
                aHighlight[i1] = highlightVal;

                vIdx += 2;
            }
        }

        geo.attributes.position.needsUpdate = true;
        geo.attributes.color.needsUpdate = true;
        geo.attributes.aProgress.needsUpdate = true;
        geo.attributes.aHighlight.needsUpdate = true;
    }

    return {
        edgeCount: edges.length,
        update
    };
}
