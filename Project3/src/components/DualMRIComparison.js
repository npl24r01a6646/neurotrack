// NEUROTRACK - Dual Side-by-Side MRI Comparison & Interactive Viewer Centerpiece
import { formatVolume, formatDiameter, formatPercentDelta, getDeltaBadgeClass } from '../utils/formatters.js';

export function renderDualMRIComparison(viewerState, patient) {
  const p = patient || {};
  const m = p.metrics || {
    previousVolume: 23.7,
    currentVolume: 17.4,
    volumeChangePercent: -26.6,
    previousDiameter: 4.8,
    currentDiameter: 4.3,
    diameterChangePercent: -11.2,
    aiConfidence: 91,
    doctorVerified: false
  };

  const deltaClass = getDeltaBadgeClass(m.volumeChangePercent);

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8">
      
      <!-- Top Title & Quantitative Comparison Banner -->
      <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-borderSubtle">
        
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              02
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">Current vs Previous MRI Comparison</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              Visual Centerpiece
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Synchronized longitudinal multi-planar view with 3D U-Net automated tumor segmentation overlay.
          </p>
        </div>

        <!-- AI-Assisted Quantitative Comparison Pill -->
        <div class="flex flex-wrap items-center gap-3">
          
          <div class="bg-brand-50/80 px-4 py-2 rounded-xl border border-brand-200 flex items-center gap-3">
            <div>
              <span class="text-[10px] uppercase font-bold text-brand-700 block">AI-Assisted Quantitative Comparison</span>
              <div class="flex items-center gap-2 font-mono text-sm font-bold text-txtPrimary">
                <span>${m.previousVolume}</span>
                <span class="text-txtSecondary">→</span>
                <span class="text-brand-600">${m.currentVolume} cm³</span>
                <span class="px-2 py-0.5 rounded-full text-xs font-extrabold ${deltaClass}">
                  ${formatPercentDelta(m.volumeChangePercent)}
                </span>
              </div>
            </div>
          </div>

          <!-- Doctor Verification Seal -->
          <div id="segmentation-verification-status">
            ${m.doctorVerified ? `
              <div class="px-3 py-2 rounded-xl bg-success-50 border border-success-200 text-success-700 flex items-center gap-2 text-xs font-bold shadow-sm">
                <i data-lucide="check-check" class="w-4 h-4 text-success-600"></i>
                <span>Doctor Verified Segmentation</span>
              </div>
            ` : `
              <div class="px-3 py-2 rounded-xl bg-warning-50 border border-warning-200 text-warning-700 flex items-center gap-2 text-xs font-medium">
                <i data-lucide="clock" class="w-4 h-4 text-warning-600"></i>
                <span>Doctor Verification Required</span>
              </div>
            `}
          </div>

        </div>

      </div>

      <!-- Master Viewer Controls Toolbar -->
      <div class="mt-4 p-3 bg-surfaceBg/80 rounded-xl border border-borderSubtle flex flex-wrap items-center justify-between gap-3 text-xs">
        
        <!-- Left: Orientation Planes -->
        <div class="flex items-center gap-1.5">
          <span class="text-txtSecondary font-semibold mr-1">Plane:</span>
          ${['axial', 'coronal', 'sagittal', '3d'].map(plane => `
            <button 
              data-plane="${plane}"
              class="btn-plane-toggle px-3 py-1 rounded-lg font-bold uppercase text-[11px] transition-all ${
                viewerState.plane === plane 
                  ? 'bg-brand-600 text-white shadow-sm' 
                  : 'bg-white text-txtSecondary hover:text-txtPrimary border border-borderSubtle'
              }"
            >
              ${plane}
            </button>
          `).join('')}
        </div>

        <!-- Center: Slice Scrubber & Sequences -->
        <div class="flex items-center gap-4 flex-grow max-w-md">
          <div class="flex items-center gap-2 flex-grow">
            <span class="text-txtSecondary font-mono text-[11px] whitespace-nowrap">
              Slice: <strong>${viewerState.sliceIndex}</strong>/32
            </span>
            <input 
              type="range" 
              id="slice-scrubber-input" 
              min="1" 
              max="32" 
              value="${viewerState.sliceIndex}" 
              class="w-full h-1.5 bg-borderSubtle rounded-lg cursor-pointer accent-brand-600"
            />
          </div>

          <div class="flex items-center gap-1">
            <span class="text-txtSecondary text-[11px]">Seq:</span>
            <select id="select-sequence-input" class="bg-white border border-borderSubtle rounded-md px-2 py-1 text-xs font-medium text-txtPrimary focus:ring-1 focus:ring-brand-500">
              <option value="t1_gd" ${viewerState.sequence === 't1_gd' ? 'selected' : ''}>T1-Gd (Contrast)</option>
              <option value="flair" ${viewerState.sequence === 'flair' ? 'selected' : ''}>T2-FLAIR</option>
              <option value="t2" ${viewerState.sequence === 't2' ? 'selected' : ''}>T2 TSE</option>
              <option value="color" ${viewerState.sequence === 'color' ? 'selected' : ''}>Multi-Class Mask</option>
            </select>
          </div>
        </div>

        <!-- Right: Mask Toggle, Opacity & Zoom Tools -->
        <div class="flex items-center gap-3">
          
          <!-- Mask On/Off -->
          <button 
            id="btn-toggle-mask"
            class="px-2.5 py-1 rounded-lg font-semibold text-[11px] flex items-center gap-1.5 transition-colors ${
              viewerState.showMask 
                ? 'bg-brand-50 text-brand-700 border border-brand-200' 
                : 'bg-white text-txtSecondary border border-borderSubtle'
            }"
          >
            <i data-lucide="${viewerState.showMask ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i>
            <span>Mask: ${viewerState.showMask ? 'ON' : 'OFF'}</span>
          </button>

          <!-- Opacity Slider -->
          <div class="flex items-center gap-1.5">
            <span class="text-txtSecondary text-[11px]">Opacity:</span>
            <input 
              type="range" 
              id="mask-opacity-input" 
              min="0" 
              max="100" 
              value="${Math.round(viewerState.maskOpacity * 100)}" 
              class="w-16 h-1.5 bg-borderSubtle rounded-lg cursor-pointer accent-brand-600"
            />
            <span class="font-mono text-[10px] text-txtSecondary w-6">${Math.round(viewerState.maskOpacity * 100)}%</span>
          </div>

          <!-- Zoom In / Out / Reset -->
          <div class="flex items-center border border-borderSubtle rounded-lg bg-white overflow-hidden">
            <button id="btn-zoom-out" class="p-1 hover:bg-surfaceBg text-txtSecondary" title="Zoom Out">
              <i data-lucide="minus" class="w-3.5 h-3.5"></i>
            </button>
            <span class="px-2 font-mono text-[10px] text-txtPrimary font-semibold">
              ${(viewerState.zoom * 100).toFixed(0)}%
            </span>
            <button id="btn-zoom-in" class="p-1 hover:bg-surfaceBg text-txtSecondary" title="Zoom In">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            </button>
            <button id="btn-zoom-reset" class="px-1.5 py-1 border-l border-borderSubtle hover:bg-surfaceBg text-[10px] font-semibold text-txtSecondary" title="Reset Zoom">
              Reset
            </button>
          </div>

          <!-- Fullscreen Toggle -->
          <button id="btn-toggle-fullscreen" class="p-1.5 rounded-lg bg-white border border-borderSubtle text-txtSecondary hover:text-txtPrimary" title="Toggle Fullscreen">
            <i data-lucide="maximize" class="w-3.5 h-3.5"></i>
          </button>

        </div>

      </div>

      <!-- Side-by-Side Dual Viewers Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        
        <!-- LEFT VIEWER: PREVIOUS MRI (20 May 2026) -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-4 relative">
          
          <!-- Header Bar -->
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
              <span class="font-bold text-sm text-txtPrimary">PREVIOUS MRI</span>
              <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                ${p.previousMriDate || '20 May 2026'}
              </span>
            </div>
            <div class="text-[11px] font-mono text-txtSecondary">
              3.0T Siemens Prisma • 1.0mm
            </div>
          </div>

          <!-- Canvas Container -->
          <div class="mri-canvas-container aspect-square w-full relative flex items-center justify-center">
            <canvas id="canvas-previous-mri" width="560" height="560" class="w-full h-full object-contain cursor-crosshair"></canvas>
            <div class="scanning-line"></div>
          </div>

          <!-- Previous Study Quantitative Metrics Bar -->
          <div class="grid grid-cols-3 gap-2 mt-3 text-xs bg-white p-3 rounded-lg border border-borderSubtle">
            <div>
              <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Tumor Volume</span>
              <span class="font-mono font-bold text-txtPrimary text-sm">${m.previousVolume} cm³</span>
            </div>
            <div>
              <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Max 2D Diameter</span>
              <span class="font-mono font-bold text-txtPrimary text-sm">${m.previousDiameter} cm</span>
            </div>
            <div>
              <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Surrounding Edema</span>
              <span class="font-semibold text-warning-600">${m.previousEdema || 'Moderate'}</span>
            </div>
          </div>

        </div>

        <!-- RIGHT VIEWER: CURRENT MRI (22 Aug 2026) -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-4 relative">
          
          <!-- Header Bar -->
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-500"></span>
              <span class="font-bold text-sm text-txtPrimary">CURRENT MRI</span>
              <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200">
                ${p.latestMriDate || '22 Aug 2026'}
              </span>
            </div>
            <div class="text-[11px] font-mono text-txtSecondary">
              3.0T Siemens Prisma • 1.0mm
            </div>
          </div>

          <!-- Canvas Container -->
          <div class="mri-canvas-container aspect-square w-full relative flex items-center justify-center">
            <canvas id="canvas-current-mri" width="560" height="560" class="w-full h-full object-contain cursor-crosshair"></canvas>
            <div class="scanning-line"></div>
          </div>

          <!-- Current Study Quantitative Metrics Bar -->
          <div class="grid grid-cols-3 gap-2 mt-3 text-xs bg-white p-3 rounded-lg border border-borderSubtle">
            <div>
              <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Tumor Volume</span>
              <div class="flex items-center gap-1.5">
                <span class="font-mono font-bold text-brand-600 text-sm">${m.currentVolume} cm³</span>
                <span class="text-[11px] font-mono font-bold ${deltaClass}">${formatPercentDelta(m.volumeChangePercent)}</span>
              </div>
            </div>
            <div>
              <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Max 2D Diameter</span>
              <div class="flex items-center gap-1.5">
                <span class="font-mono font-bold text-txtPrimary text-sm">${m.currentDiameter} cm</span>
                <span class="text-[11px] font-mono font-bold ${deltaClass}">${formatPercentDelta(m.diameterChangePercent)}</span>
              </div>
            </div>
            <div>
              <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Surrounding Edema</span>
              <span class="font-semibold text-success-600">${m.currentEdema || 'Mild (Decreased)'}</span>
            </div>
          </div>

        </div>

      </div>

      <!-- Segmentation Legend & Verification Toolbar -->
      <div class="mt-5 p-4 rounded-xl bg-surfaceBg/90 border border-borderSubtle flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <!-- Legend & AI Confidence Indicator -->
        <div class="flex flex-wrap items-center gap-4 text-xs">
          
          <div class="flex items-center gap-3">
            <span class="text-txtSecondary font-semibold">Mask Legend:</span>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 rounded-full bg-[#F04438]"></span>
              <span class="text-txtPrimary font-medium">Active Enhancing Core</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 rounded-full bg-[#F79009]"></span>
              <span class="text-txtPrimary font-medium">Necrotic Core</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 rounded-full bg-[#0E9384]"></span>
              <span class="text-txtPrimary font-medium">Peritumoral Edema</span>
            </div>
          </div>

          <!-- AI Confidence Metric & Uncertainty Action -->
          <div class="flex items-center gap-2 pl-4 border-l border-borderSubtle">
            <div class="flex items-center gap-1 text-xs">
              <span class="text-txtSecondary">AI Confidence:</span>
              <span class="font-mono font-bold text-brand-600">${m.aiConfidence || 91}%</span>
            </div>

            <button 
              id="btn-review-uncertainty"
              class="px-2.5 py-1 rounded-md text-[11px] font-semibold text-warning-700 bg-warning-50 hover:bg-warning-100 border border-warning-200 transition-colors flex items-center gap-1"
            >
              <i data-lucide="help-circle" class="w-3 h-3 text-warning-600"></i>
              <span>Review Uncertain Region</span>
            </button>
          </div>

        </div>

        <!-- Doctor Segmentation Review Action Buttons -->
        <div class="flex items-center gap-2">
          <button 
            id="btn-accept-segmentation"
            class="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-success-600 hover:bg-success-700 shadow-sm transition-all flex items-center gap-1.5"
          >
            <i data-lucide="check" class="w-3.5 h-3.5"></i>
            <span>Accept Segmentation</span>
          </button>

          <button 
            id="btn-edit-segmentation"
            class="px-3 py-2 rounded-xl text-xs font-semibold text-txtSecondary hover:text-txtPrimary bg-white hover:bg-surfaceBg border border-borderSubtle transition-colors flex items-center gap-1"
          >
            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
            <span>Edit Contour</span>
          </button>

          <button 
            id="btn-reject-segmentation"
            class="px-3 py-2 rounded-xl text-xs font-semibold text-critical-600 hover:bg-critical-50 bg-white border border-critical-200 transition-colors"
          >
            Reject
          </button>
        </div>

      </div>

    </div>
  `;
}
