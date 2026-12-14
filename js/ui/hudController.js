import * as THREE from 'three';
import {
    GALACTIC_ARMS,
    DNA_ZONES,
    CENTRAL_CORE_DATA,
    REPO_DATA,
    REPO_BY_ID,
    apply5DFold
} from '../data/repos.js';

export class HudController {
    constructor(callbacks) {
        this.cb = callbacks;
        this.activeRepo = null;
        this.isCoreSelected = false;
        this.activeZoneIndex = 1; // Default Z2 · Capacidades Activas
        this.archiveOpen = false;
        this.deckCollapsed = false;
        this.armFilter = -1;
        this.searchQuery = '';

        this.el = {
            scaleBadge: document.getElementById('hud-scale-badge'),
            distReadout: document.getElementById('hud-dist-ly'),
            raDecReadout: document.getElementById('hud-radec'),
            btnOptical: document.getElementById('btn-optical'),
            btnFold5D: document.getElementById('btn-fold5d'),
            btnSynaptic: document.getElementById('btn-synaptic'),
            btnCore: document.getElementById('btn-core'),
            btnMeditatorToggle: document.getElementById('btn-meditator-toggle'),
            btnTour: document.getElementById('btn-tour'),
            btnAudio: document.getElementById('btn-audio'),
            btnArchive: document.getElementById('btn-archive'),

            // 5D Deck
            deckPanel: document.getElementById('deck-5d'),
            btnToggleDeck: document.getElementById('btn-toggle-deck'),
            deckBody: document.getElementById('deck-5d-body'),
            sliderPhaseW: document.getElementById('slider-phase-w'),
            valPhaseW: document.getElementById('val-phase-w'),
            sliderFold5D: document.getElementById('slider-fold-5d'),
            valFold5D: document.getElementById('val-fold-5d'),
            btnDriftW: document.getElementById('btn-drift-w'),
            btnGalacticReset: document.getElementById('btn-galactic-reset'),
            armJumpButtons: document.querySelectorAll('[data-arm-jump]'),

            // Left Inspector
            inspector: document.getElementById('info-panel'),
            btnCloseInspector: document.getElementById('btn-close-inspector'),
            nodeArmBadge: document.getElementById('node-arm-badge'),
            nodeClassBadge: document.getElementById('node-class-badge'),
            nodeTitle: document.getElementById('node-title'),
            nodeSubtitle: document.getElementById('node-subtitle'),
            zoneTabs: document.getElementById('dna-zone-tabs'),
            zoneViewport: document.getElementById('dna-zone-viewport'),
            nodeLink: document.getElementById('node-link'),

            // Right Archive Drawer
            archiveDrawer: document.getElementById('archive-drawer'),
            btnCloseArchive: document.getElementById('btn-close-archive'),
            archiveSearch: document.getElementById('archive-search'),
            archiveFilters: document.getElementById('archive-filters'),
            archiveList: document.getElementById('archive-list'),
            archiveCount: document.getElementById('archive-count'),

            // 3D Projected Callouts
            calloutLayer: document.getElementById('callout-layer')
        };

        this.armCalloutEls = [];
        this.zoneCalloutEls = [];
        this.hubCalloutEls = new Map();
        this.tmpVec = new THREE.Vector3();

        this.bindEvents();
        this.buildZoneTabs();
        this.buildArchiveFilters();
        this.renderArchiveList();
        this.initCallouts();
    }

    bindEvents() {
        this.el.btnOptical.addEventListener('click', () => {
            const on = this.cb.onToggleOptical();
            this.setPillActive(this.el.btnOptical, on);
        });

        this.el.btnFold5D.addEventListener('click', () => {
            const fold = this.cb.onToggleFold5D();
            this.syncFoldUI(fold);
        });

        this.el.btnSynaptic.addEventListener('click', () => {
            const on = this.cb.onToggleSynaptic();
            this.setPillActive(this.el.btnSynaptic, on);
        });

        this.el.btnCore.addEventListener('click', () => this.cb.onFocusCore());
        this.el.btnMeditatorToggle.addEventListener('click', () => this.cb.onToggleMeditator());

        this.el.btnTour.addEventListener('click', () => {
            const on = this.cb.onToggleTour();
            this.setTourState(on);
        });

        this.el.btnAudio.addEventListener('click', async () => {
            const on = await this.cb.onToggleAudio();
            this.setPillActive(this.el.btnAudio, on);
            this.el.btnAudio.textContent = on ? 'AUDIO: LIVE' : 'AUDIO: OFF';
        });

        this.el.btnArchive.addEventListener('click', () => this.toggleArchive());
        this.el.btnCloseArchive.addEventListener('click', () => this.toggleArchive(false));
        this.el.btnCloseInspector.addEventListener('click', () => this.cb.onClearSelection());
        this.el.btnGalacticReset.addEventListener('click', () => this.cb.onResetGalaxy());

        this.el.btnToggleDeck.addEventListener('click', () => {
            this.deckCollapsed = !this.deckCollapsed;
            this.el.deckBody.classList.toggle('hidden', this.deckCollapsed);
            this.el.btnToggleDeck.textContent = this.deckCollapsed ? '+' : '−';
        });

        this.el.sliderPhaseW.addEventListener('input', (e) => {
            const v = parseFloat(e.target.value);
            this.el.valPhaseW.textContent = v.toFixed(2);
            this.cb.onSetPhaseW(v);
        });

        this.el.sliderFold5D.addEventListener('input', (e) => {
            const v = parseFloat(e.target.value) / 100;
            this.syncFoldUI(v);
            this.cb.onSetFold5D(v);
        });

        this.el.btnDriftW.addEventListener('click', () => {
            const on = this.cb.onToggleDriftW();
            this.el.btnDriftW.classList.toggle('text-cyan-300', on);
            this.el.btnDriftW.classList.toggle('border-cyan-400/60', on);
            this.el.btnDriftW.textContent = on ? 'AUTO-DRIFT: ON' : 'AUTO-DRIFT: OFF';
        });

        this.el.armJumpButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const armIdx = parseInt(btn.dataset.armJump, 10);
                this.cb.onJumpArm(armIdx);
            });
        });

        this.el.archiveSearch.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.trim().toLowerCase();
            this.renderArchiveList();
        });
    }

    setPillActive(el, active) {
        el.dataset.active = active ? 'true' : 'false';
    }

    setTourState(active) {
        this.setPillActive(this.el.btnTour, active);
        this.el.btnTour.textContent = active ? 'TOUR: ACTIVE' : 'TOUR';
    }

    syncFoldUI(foldVal) {
        const pct = Math.round(foldVal * 100);
        this.el.sliderFold5D.value = String(pct);
        this.el.valFold5D.textContent = `${pct}%`;
        this.setPillActive(this.el.btnFold5D, foldVal > 0.05);
    }

    syncPhaseWUI(phaseW) {
        const wrapped = ((phaseW % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        this.el.sliderPhaseW.value = wrapped.toFixed(2);
        this.el.valPhaseW.textContent = wrapped.toFixed(2);
    }

    toggleArchive(forceState) {
        this.archiveOpen = typeof forceState === 'boolean' ? forceState : !this.archiveOpen;
        this.el.archiveDrawer.classList.toggle('translate-x-full', !this.archiveOpen);
        this.el.archiveDrawer.classList.toggle('opacity-0', !this.archiveOpen);
        this.el.archiveDrawer.classList.toggle('pointer-events-none', !this.archiveOpen);
        this.el.archiveDrawer.classList.toggle('pointer-events-auto', this.archiveOpen);
        this.setPillActive(this.el.btnArchive, this.archiveOpen);
    }

    buildZoneTabs() {
        this.el.zoneTabs.innerHTML = '';
        DNA_ZONES.forEach((z, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'zone-tab-btn px-2 py-1.5 text-[10px] font-orbitron tracking-wider border transition-all text-left rounded-sm';
            btn.dataset.zoneIdx = String(idx);
            btn.innerHTML = `<span class="block font-bold" style="color:${z.colorHex}">${z.code}</span><span class="block text-[8px] text-slate-300 truncate">${z.shortLabel}</span>`;
            btn.addEventListener('click', () => {
                this.cb.onSelectZone(idx);
            });
            this.el.zoneTabs.appendChild(btn);
        });
    }

    buildArchiveFilters() {
        this.el.archiveFilters.innerHTML = '';
        const items = [{ id: -1, shortName: 'ALL 47', colorHex: '#00f5ff' }, ...GALACTIC_ARMS];
        items.forEach(item => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'px-2.5 py-1 text-[9px] font-orbitron tracking-widest border rounded-sm transition-all';
            btn.dataset.armId = String(item.id);
            btn.textContent = item.shortName;
            btn.addEventListener('click', () => {
                this.armFilter = item.id;
                this.updateFilterStyles();
                this.renderArchiveList();
            });
            this.el.archiveFilters.appendChild(btn);
        });
        this.updateFilterStyles();
    }

    updateFilterStyles() {
        this.el.archiveFilters.querySelectorAll('button').forEach(btn => {
            const id = parseInt(btn.dataset.armId, 10);
            const active = id === this.armFilter;
            btn.style.borderColor = active ? 'rgba(0,245,255,0.8)' : 'rgba(255,255,255,0.12)';
            btn.style.backgroundColor = active ? 'rgba(0,245,255,0.16)' : 'rgba(255,255,255,0.03)';
            btn.style.color = active ? '#ffffff' : '#94a3b8';
        });
    }

    renderArchiveList() {
        const filtered = REPO_DATA.filter(r => {
            if (this.armFilter !== -1 && r.arm !== this.armFilter) return false;
            if (!this.searchQuery) return true;
            const hay = `${r.title} ${r.repoName} ${r.domain} ${r.language} ${r.topics.join(' ')} ${r.description}`.toLowerCase();
            return hay.includes(this.searchQuery);
        });

        this.el.archiveCount.textContent = `${filtered.length} / ${REPO_DATA.length} SISTEMAS`;
        this.el.archiveList.innerHTML = '';

        filtered.forEach(repo => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'w-full text-left p-2.5 rounded border border-white/10 bg-slate-950/60 hover:bg-cyan-950/35 hover:border-cyan-400/50 transition-all group';
            card.innerHTML = `
                <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-[9px] font-orbitron tracking-widest uppercase" style="color:${repo.armColorHex}">${repo.armShortName}${repo.isHub ? ' · HUB' : ''}</span>
                    <span class="text-[9px] font-mono text-slate-400">★ ${repo.stars} · ${repo.language}</span>
                </div>
                <div class="text-xs font-orbitron font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">${repo.title}</div>
                <div class="text-[11px] text-slate-400 truncate mt-0.5">${repo.domain}</div>
            `;
            card.addEventListener('click', () => {
                this.cb.onSelectRepo(repo.id);
            });
            this.el.archiveList.appendChild(card);
        });
    }

    syncMeditatorMode(mode) {
        const isFemale = mode === 'female';
        this.el.btnMeditatorToggle.textContent = isFemale ? '♀ MEDITADORA' : '♂ MEDITADOR';
        this.setPillActive(this.el.btnMeditatorToggle, isFemale);
        if (this.isCoreSelected) {
            this.showCentralCore(mode);
        }
    }

    showCentralCore(mode = 'male') {
        const s = CENTRAL_CORE_DATA.states[mode] || CENTRAL_CORE_DATA.states.male;
        const isFemale = mode === 'female';

        this.activeRepo = null;
        this.isCoreSelected = true;
        this.el.inspector.classList.remove('opacity-0', '-translate-x-10', 'pointer-events-none');
        this.el.inspector.classList.add('opacity-100', 'translate-x-0', 'pointer-events-auto');

        this.el.nodeArmBadge.textContent = CENTRAL_CORE_DATA.domain;
        this.el.nodeArmBadge.style.borderColor = isFemale ? 'rgba(165, 180, 252, 0.65)' : 'rgba(0, 245, 255, 0.5)';
        this.el.nodeArmBadge.style.color = isFemale ? '#bae6fd' : '#00f5ff';
        this.el.nodeClassBadge.textContent = 'PENTERACT 5D · 32V / 80E';
        this.el.nodeTitle.textContent = s.title;
        this.el.nodeSubtitle.textContent = s.subtitle;
        this.el.zoneTabs.classList.add('hidden');

        this.el.zoneViewport.innerHTML = `
            <div class="grid grid-cols-2 gap-1.5 mb-3">
                <button type="button" data-meditator-mode="male"
                    class="px-2 py-1.5 text-[9px] font-orbitron tracking-wider border rounded-sm transition-all ${!isFemale ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-[0_0_12px_rgba(0,245,255,0.3)]' : 'border-white/15 bg-slate-950/60 text-slate-400 hover:text-white'}">
                    ♂ MEDITADOR ESTELAR
                </button>
                <button type="button" data-meditator-mode="female"
                    class="px-2 py-1.5 text-[9px] font-orbitron tracking-wider border rounded-sm transition-all ${isFemale ? 'border-sky-300 bg-sky-400/20 text-white shadow-[0_0_12px_rgba(125,211,252,0.35)]' : 'border-white/15 bg-slate-950/60 text-slate-400 hover:text-white'}">
                    ♀ MEDITADORA GUERRERA
                </button>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed border-l-2 border-cyan-400/50 pl-3 mb-3">${s.description}</p>
            <div class="space-y-1.5 mb-3">
                ${s.capabilities.map(c => `
                    <div class="text-[11px] text-cyan-100/90 bg-cyan-950/30 border border-cyan-500/20 px-2.5 py-1.5 rounded-sm">
                        <span class="text-cyan-400 mr-1.5">◈</span>${c}
                    </div>
                `).join('')}
            </div>
            <div class="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                    <div class="text-slate-400 text-[8px]">RESONANCIA</div>
                    <div class="text-cyan-300 font-bold">${s.frequencyHz} Hz</div>
                </div>
                <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                    <div class="text-slate-400 text-[8px]">BRAZOS</div>
                    <div class="text-amber-300 font-bold">${CENTRAL_CORE_DATA.armsActive} ESPIRALES</div>
                </div>
                <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                    <div class="text-slate-400 text-[8px]">SISTEMAS</div>
                    <div class="text-emerald-300 font-bold">${CENTRAL_CORE_DATA.totalSystems} ADN-12</div>
                </div>
            </div>
        `;

        this.el.zoneViewport.querySelectorAll('[data-meditator-mode]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.cb.onSetMeditatorMode(btn.dataset.meditatorMode);
            });
        });

        this.el.nodeLink.href = 'https://github.com/plantacerium';
        this.el.nodeLink.querySelector('span').textContent = 'EXPLORAR ECOSISTEMA PLANTACERIUM';
    }

    showRepo(repo, zoneIndex = 1) {
        this.isCoreSelected = false;
        this.activeRepo = repo;
        this.activeZoneIndex = zoneIndex;

        this.el.inspector.classList.remove('opacity-0', '-translate-x-10', 'pointer-events-none');
        this.el.inspector.classList.add('opacity-100', 'translate-x-0', 'pointer-events-auto');
        this.el.zoneTabs.classList.remove('hidden');

        this.el.nodeArmBadge.textContent = repo.armName;
        this.el.nodeArmBadge.style.borderColor = `${repo.armColorHex}66`;
        this.el.nodeArmBadge.style.color = repo.armColorHex;
        this.el.nodeClassBadge.textContent = `${repo.isHub ? 'NEXO ESTELAR HUB' : 'SISTEMA ADN-12'} · ${repo.distanceLY.toLocaleString()} LY`;
        this.el.nodeTitle.textContent = repo.title;
        this.el.nodeSubtitle.textContent = `${repo.domain} · ${repo.language} · ★ ${repo.stars}`;

        const label = repo.url.includes('.io') ? 'LAUNCH COMMAND HUB' : 'OPEN REPOSITORY';
        this.el.nodeLink.href = repo.url;
        this.el.nodeLink.querySelector('span').textContent = label;

        this.renderZoneDetails(zoneIndex);
    }

    renderZoneDetails(zoneIndex) {
        if (!this.activeRepo) return;
        this.activeZoneIndex = zoneIndex;
        const repo = this.activeRepo;
        const z = DNA_ZONES[zoneIndex];

        // Update tab states
        this.el.zoneTabs.querySelectorAll('.zone-tab-btn').forEach((btn, idx) => {
            const active = idx === zoneIndex;
            btn.style.borderColor = active ? z.colorHex : 'rgba(255,255,255,0.1)';
            btn.style.backgroundColor = active ? 'rgba(0, 245, 255, 0.14)' : 'rgba(2, 6, 23, 0.55)';
            btn.style.boxShadow = active ? `0 0 14px ${z.colorHex}33` : 'none';
        });

        let bodyHtml = '';
        if (zoneIndex === 0) {
            bodyHtml = `
                <div class="text-[10px] font-orbitron tracking-widest mb-1.5" style="color:${z.colorHex}">${z.code} · ${z.title}</div>
                <p class="text-xs text-slate-200 leading-relaxed border-l-2 pl-3 mb-3" style="border-color:${z.colorHex}">${repo.description}</p>
                <div class="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                        <div class="text-slate-400 text-[8px]">ARQUITECTURA</div>
                        <div class="text-white font-semibold">${repo.language}</div>
                    </div>
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                        <div class="text-slate-400 text-[8px]">CLASE ESTELAR</div>
                        <div class="text-cyan-300 font-semibold">${repo.isHub ? 'Nexo Central' : 'Estrella Orbital'}</div>
                    </div>
                </div>
            `;
        } else if (zoneIndex === 1) {
            bodyHtml = `
                <div class="text-[10px] font-orbitron tracking-widest mb-2" style="color:${z.colorHex}">${z.code} · ${z.title} (PULSA ÁREAS DEL ADN)</div>
                <div class="space-y-1.5">
                    ${repo.capabilities.map((cap, i) => `
                        <div class="text-[11px] text-slate-100 bg-slate-900/80 border border-cyan-500/25 px-2.5 py-1.5 rounded-sm flex items-start gap-2">
                            <span class="font-orbitron text-[9px] text-cyan-400 mt-0.5">0${i + 1}</span>
                            <span>${cap}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (zoneIndex === 2) {
            bodyHtml = `
                <div class="text-[10px] font-orbitron tracking-widest mb-2" style="color:${z.colorHex}">${z.code} · ${z.title}</div>
                <p class="text-[11px] text-slate-300 mb-3">${z.description}</p>
                <div class="space-y-2 text-[10px] font-mono">
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm flex justify-between">
                        <span class="text-slate-400">FRECUENCIA SOLFEGGIO</span>
                        <span class="text-purple-300 font-bold">${repo.frequencyHz} Hz</span>
                    </div>
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm flex justify-between">
                        <span class="text-slate-400">CAPAS HELICOIDALES</span>
                        <span class="text-cyan-300 font-bold">2 Núcleo · 4 Media · 6 Externa (12)</span>
                    </div>
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm flex justify-between">
                        <span class="text-slate-400">SECTOR ESPIRAL</span>
                        <span style="color:${repo.armColorHex}" class="font-bold">${repo.armShortName}</span>
                    </div>
                </div>
            `;
        } else if (zoneIndex === 3) {
            const connButtons = (repo.connections || []).map(id => {
                const target = REPO_BY_ID[id];
                if (!target) return '';
                return `
                    <button type="button" data-warp-target="${target.id}"
                        class="w-full text-left px-2.5 py-1.5 rounded-sm border border-amber-400/30 bg-amber-950/20 hover:bg-amber-900/40 hover:border-amber-300 transition-all flex items-center justify-between gap-2">
                        <span class="text-[11px] font-orbitron text-amber-100 truncate">${target.title}</span>
                        <span class="text-[9px] font-mono text-amber-300 shrink-0">WARP →</span>
                    </button>
                `;
            }).join('');

            const topicBadges = (repo.topics || []).slice(0, 8).map(t =>
                `<span class="px-1.5 py-0.5 text-[9px] font-mono bg-white/5 border border-white/10 text-slate-300 rounded-sm">#${t}</span>`
            ).join('');

            bodyHtml = `
                <div class="text-[10px] font-orbitron tracking-widest mb-2" style="color:${z.colorHex}">${z.code} · ${z.title}</div>
                <div class="space-y-1.5 mb-2.5">${connButtons || '<div class="text-xs text-slate-400">Sin puentes sinápticos registrados.</div>'}</div>
                ${topicBadges ? `<div class="flex flex-wrap gap-1 pt-1 border-t border-white/10">${topicBadges}</div>` : ''}
            `;
        } else {
            bodyHtml = `
                <div class="text-[10px] font-orbitron tracking-widest mb-2" style="color:${z.colorHex}">${z.code} · ${z.title}</div>
                <div class="grid grid-cols-2 gap-2 text-[10px] font-mono mb-2">
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                        <div class="text-slate-400 text-[8px]">LICENCIA</div>
                        <div class="text-emerald-300 font-bold">${repo.license}</div>
                    </div>
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                        <div class="text-slate-400 text-[8px]">ESTRELLAS</div>
                        <div class="text-amber-300 font-bold">★ ${repo.stars}</div>
                    </div>
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                        <div class="text-slate-400 text-[8px]">CREACIÓN</div>
                        <div class="text-white">${repo.createdAt}</div>
                    </div>
                    <div class="bg-white/5 border border-white/10 p-2 rounded-sm">
                        <div class="text-slate-400 text-[8px]">ÚLTIMO PULSO</div>
                        <div class="text-cyan-300">${repo.pushedAt}</div>
                    </div>
                </div>
                <div class="text-[10px] font-mono text-slate-400 truncate bg-black/40 border border-white/10 px-2 py-1.5 rounded-sm">
                    github.com/plantacerium/${repo.repoName}
                </div>
            `;
        }

        this.el.zoneViewport.innerHTML = bodyHtml;

        // Bind Warp Links inside Z4
        this.el.zoneViewport.querySelectorAll('[data-warp-target]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.cb.onSelectRepo(btn.dataset.warpTarget);
            });
        });
    }

    hideInspector() {
        this.activeRepo = null;
        this.isCoreSelected = false;
        this.el.inspector.classList.add('opacity-0', '-translate-x-10', 'pointer-events-none');
        this.el.inspector.classList.remove('opacity-100', 'translate-x-0', 'pointer-events-auto');
    }

    initCallouts() {
        // 4 Galactic Arm Callouts
        GALACTIC_ARMS.forEach((arm, idx) => {
            const div = document.createElement('button');
            div.type = 'button';
            div.className = 'callout-arm pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-sm border backdrop-blur-md transition-opacity duration-300';
            div.style.borderColor = `${arm.colorHex}55`;
            div.style.backgroundColor = 'rgba(2, 6, 18, 0.72)';
            div.innerHTML = `<span class="text-[9px] font-orbitron tracking-[0.22em] font-bold" style="color:${arm.colorHex}">${arm.name}</span>`;
            div.addEventListener('click', () => this.cb.onJumpArm(idx));
            this.el.calloutLayer.appendChild(div);
            this.armCalloutEls.push({ div, arm });
        });

        // 5 DNA Activation Zone Callouts (shown when inspecting a 12-strand DNA)
        DNA_ZONES.forEach((z, idx) => {
            const div = document.createElement('button');
            div.type = 'button';
            div.className = 'callout-zone pointer-events-auto absolute -translate-y-1/2 px-2 py-0.5 rounded-sm border backdrop-blur-md transition-all duration-200 hidden hover:scale-105';
            div.style.borderColor = `${z.colorHex}88`;
            div.style.backgroundColor = 'rgba(2, 6, 18, 0.82)';
            div.innerHTML = `<span class="text-[9px] font-orbitron tracking-wider font-bold" style="color:${z.colorHex}">${z.code}</span> <span class="text-[9px] font-inter text-slate-200">${z.shortLabel}</span>`;
            div.addEventListener('click', (e) => {
                e.stopPropagation();
                this.cb.onSelectZone(idx);
            });
            this.el.calloutLayer.appendChild(div);
            this.zoneCalloutEls.push({ div, z, idx });
        });

        // Hub System Callouts (shown at Sector scale)
        REPO_DATA.filter(r => r.isHub).forEach(repo => {
            const div = document.createElement('button');
            div.type = 'button';
            div.className = 'callout-hub pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-sm border border-white/15 bg-slate-950/75 backdrop-blur-sm hover:border-cyan-400/70 transition-opacity duration-200 hidden';
            div.innerHTML = `<span class="text-[9px] font-orbitron tracking-wider text-white">${repo.title}</span>`;
            div.addEventListener('click', (e) => {
                e.stopPropagation();
                this.cb.onSelectRepo(repo.id);
            });
            this.el.calloutLayer.appendChild(div);
            this.hubCalloutEls.set(repo.id, { div, repo });
        });
    }

    projectToScreen(worldPos, camera, width, height) {
        this.tmpVec.copy(worldPos).project(camera);
        if (this.tmpVec.z > 1 || this.tmpVec.z < -1) return null;
        return {
            x: (this.tmpVec.x * 0.5 + 0.5) * width,
            y: (-this.tmpVec.y * 0.5 + 0.5) * height
        };
    }

    updateTelemetryAndCallouts(camera, controls, constellation, state, elapsed) {
        const camDistCore = camera.position.length();
        const camDistTarget = camera.position.distanceTo(controls.target);

        let scaleLabel = 'GALACTIC';
        let badgeColor = '#00f5ff';
        if (this.activeRepo && camDistTarget < 65) {
            scaleLabel = '12-STRAND DNA';
            badgeColor = this.activeRepo.armColorHex;
        } else if (camDistTarget < 190) {
            scaleLabel = 'SYSTEM';
            badgeColor = '#c084fc';
        } else if (camDistTarget < 620) {
            scaleLabel = 'SECTOR';
            badgeColor = '#f59e0b';
        }

        this.el.scaleBadge.textContent = scaleLabel;
        this.el.scaleBadge.style.color = badgeColor;
        this.el.scaleBadge.style.borderColor = `${badgeColor}66`;

        const ly = Math.round(camDistCore * 32.5);
        this.el.distReadout.textContent = `${ly.toLocaleString()} LY`;

        const ra = (((Math.atan2(camera.position.z, camera.position.x) * 180) / Math.PI) + 360) % 360;
        const dec = (Math.asin(THREE.MathUtils.clamp(camera.position.y / Math.max(camDistCore, 1), -1, 1)) * 180) / Math.PI;
        this.el.raDecReadout.textContent = `RA ${ra.toFixed(1)}° · DEC ${dec >= 0 ? '+' : ''}${dec.toFixed(1)}°`;

        const w = window.innerWidth;
        const h = window.innerHeight;

        // 1. Arm Callouts (Galactic View)
        const showArms = !this.activeRepo && camDistTarget > 480;
        this.armCalloutEls.forEach(({ div, arm }, idx) => {
            if (!showArms) {
                div.classList.add('hidden');
                return;
            }
            const r = 560;
            const theta = arm.angleOffset + Math.log(r / 95) * 1.48;
            const base = { x: Math.cos(theta) * r, y: 26, z: Math.sin(theta) * r };
            apply5DFold(base, state.phaseW, state.fold5D, elapsed, this.tmpVec);
            const pt = this.projectToScreen(this.tmpVec, camera, w, h);
            if (!pt || pt.x < 80 || pt.x > w - 80 || pt.y < 80 || pt.y > h - 80) {
                div.classList.add('hidden');
            } else {
                div.classList.remove('hidden');
                div.style.left = `${pt.x}px`;
                div.style.top = `${pt.y}px`;
            }
        });

        // 2. Hub System Callouts (Sector View)
        const showHubs = !this.activeRepo && camDistTarget > 140 && camDistTarget <= 950;
        this.hubCalloutEls.forEach(({ div, repo }) => {
            if (!showHubs) {
                div.classList.add('hidden');
                return;
            }
            const node = constellation.getNodeById(repo.id);
            if (!node) return;
            const pos = node.worldPos.clone();
            pos.y += 14;
            const pt = this.projectToScreen(pos, camera, w, h);
            if (!pt || pt.x < 100 || pt.x > w - 100 || pt.y < 90 || pt.y > h - 90) {
                div.classList.add('hidden');
            } else {
                div.classList.remove('hidden');
                div.style.left = `${pt.x}px`;
                div.style.top = `${pt.y}px`;
            }
        });

        // 3. 5 DNA Activation Zone Callouts (when inspecting a 12-strand DNA)
        const showZones = Boolean(this.activeRepo) && camDistTarget < 110;
        const activeNode = this.activeRepo ? constellation.getNodeById(this.activeRepo.id) : null;
        const rightDir = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
        const scaleMult = this.activeRepo?.isHub ? 1.18 : 1.0;

        this.zoneCalloutEls.forEach(({ div, z, idx }) => {
            if (!showZones || !activeNode) {
                div.classList.add('hidden');
                return;
            }
            const zonePos = activeNode.worldPos.clone();
            zonePos.y += z.y * scaleMult;
            zonePos.addScaledVector(rightDir, 4.8 * scaleMult);
            const pt = this.projectToScreen(zonePos, camera, w, h);
            if (!pt || pt.x < 40 || pt.x > w - 40 || pt.y < 60 || pt.y > h - 60) {
                div.classList.add('hidden');
            } else {
                div.classList.remove('hidden');
                div.style.left = `${pt.x}px`;
                div.style.top = `${pt.y}px`;
                const isActive = idx === this.activeZoneIndex;
                div.style.opacity = isActive ? '1' : '0.68';
                div.style.boxShadow = isActive ? `0 0 12px ${z.colorHex}66` : 'none';
            }
        });
    }
}
