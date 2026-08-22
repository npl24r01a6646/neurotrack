// NEUROTRACK - Signature Feature: "WHAT CHANGED SINCE PREVIOUS VISIT?"
import { formatPercentDelta, getDeltaBadgeClass } from '../utils/formatters.js';

export function renderWhatChanged(patient) {
  const p = patient || {};
  const m = p.metrics || {};
  const isMeera = p.id === 'BT-1031';

  const changesList = [
    {
      id: 'metric-volume',
      title: 'Tumor Volume',
      previous: `${m.previousVolume || 23.7} cm³`,
      current: `${m.currentVolume || 17.4} cm³`,
      delta: formatPercentDelta(m.volumeChangePercent || -26.6),
      deltaNum: m.volumeChangePercent || -26.6,
      status: (m.volumeChangePercent || -26.6) < 0 ? 'Decreased (Response)' : 'Increased',
      icon: 'box',
      evidenceKey: 'volume',
      color: (m.volumeChangePercent || -26.6) < 0 ? 'success' : 'critical'
    },
    {
      id: 'metric-diameter',
      title: 'Max 2D Diameter',
      previous: `${m.previousDiameter || 4.8} cm`,
      current: `${m.currentDiameter || 4.3} cm`,
      delta: formatPercentDelta(m.diameterChangePercent || -11.2),
      deltaNum: m.diameterChangePercent || -11.2,
      status: (m.diameterChangePercent || -11.2) < 0 ? 'Decreased' : 'Increased',
      icon: 'maximize-2',
      evidenceKey: 'diameter',
      color: (m.diameterChangePercent || -11.2) < 0 ? 'success' : 'critical'
    },
    {
      id: 'metric-edema',
      title: 'Surrounding Edema',
      previous: m.previousEdema || 'Moderate',
      current: m.currentEdema || 'Mild',
      delta: m.edemaStatus || 'Decreased',
      status: m.edemaStatus || 'Decreased',
      icon: 'droplets',
      evidenceKey: 'edema',
      color: 'teal'
    },
    {
      id: 'metric-new-lesions',
      title: 'New Lesions / Satellites',
      previous: 'None',
      current: m.newLesions || 'Not detected',
      delta: 'Stable (0 New)',
      status: 'No New Foci',
      icon: 'shield-check',
      evidenceKey: 'lesions',
      color: 'blue'
    },
    {
      id: 'metric-location',
      title: 'Tumor Location & Shift',
      previous: 'Right Frontotemporal (3.2mm shift)',
      current: 'Right Frontotemporal (Shift resolved)',
      delta: 'Decompressed',
      status: 'Stable Cavity',
      icon: 'compass',
      evidenceKey: 'location',
      color: 'blue'
    },
    {
      id: 'metric-treatment',
      title: 'Active Treatment Protocol',
      previous: 'IMRT Radiotherapy + Concurrent TMZ',
      current: 'Adjuvant Temozolomide (Cycle 4/6)',
      delta: 'Cycle 4 Completed',
      status: 'Continued Regimen',
      icon: 'zap',
      evidenceKey: 'treatment',
      color: 'purple'
    },
    {
      id: 'metric-prescription',
      title: 'Active Prescription Regimen',
      previous: 'Dexamethasone 1.0mg + Keppra 500mg',
      current: 'Dexamethasone 0.5mg Taper + Keppra',
      delta: 'Steroid Tapered',
      status: 'Dose Adjusted',
      icon: 'pill',
      evidenceKey: 'prescription',
      color: 'teal'
    }
  ];

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8 relative overflow-hidden">
      
      <!-- Ambient decorative gradient bar -->
      <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-600 via-tealAccent-500 to-purple-600"></div>

      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              03
            </div>
            <h2 class="text-xl font-extrabold text-txtPrimary tracking-tight">
              WHAT CHANGED SINCE PREVIOUS VISIT?
            </h2>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-tealAccent-50 text-tealAccent-700 border border-tealAccent-200">
              Signature Intelligence
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Automated interval delta synthesis across imaging, volumetric segmentation, reports, and medication regimens.
          </p>
        </div>

        <div class="text-xs text-txtSecondary flex items-center gap-1.5 bg-surfaceBg px-3 py-1.5 rounded-lg border border-borderSubtle">
          <i data-lucide="mouse-pointer-click" class="w-3.5 h-3.5 text-brand-600"></i>
          <span>Click any card below to open <strong>Source Evidence</strong></span>
        </div>
      </div>

      <!-- Change Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
        ${changesList.map((item, idx) => {
          let badgeClass = 'bg-brand-50 text-brand-700 border-brand-200';
          if (item.color === 'success') badgeClass = 'bg-success-50 text-success-700 border-success-200';
          if (item.color === 'critical') badgeClass = 'bg-critical-50 text-critical-700 border-critical-200';
          if (item.color === 'teal') badgeClass = 'bg-tealAccent-50 text-tealAccent-700 border-tealAccent-200';
          if (item.color === 'purple') badgeClass = 'bg-purple-50 text-purple-700 border-purple-200';

          return `
            <div 
              data-evidence-trigger="${item.evidenceKey}"
              class="btn-evidence-card p-4 rounded-xl border border-borderSubtle bg-white hover:border-brand-300 hover:shadow-cardHover transition-all cursor-pointer group relative flex flex-col justify-between"
            >
              <div>
                
                <!-- Card Top: Title & Icon -->
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-xs font-semibold text-txtSecondary">${item.title}</span>
                  <div class="w-7 h-7 rounded-lg bg-surfaceBg text-txtSecondary group-hover:text-brand-600 group-hover:bg-brand-50 transition-colors flex items-center justify-center">
                    <i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>
                  </div>
                </div>

                <!-- Previous to Current Transition -->
                <div class="mt-1 flex items-baseline gap-2 font-mono">
                  <span class="text-xs text-txtSecondary line-through">${item.previous}</span>
                  <span class="text-xs text-txtSecondary">→</span>
                  <span class="text-sm font-bold text-txtPrimary group-hover:text-brand-600 transition-colors">${item.current}</span>
                </div>

                <!-- Delta Badge -->
                <div class="mt-2.5 flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-bold border ${badgeClass}">
                    ${item.delta}
                  </span>
                  <span class="text-[11px] text-txtSecondary font-medium">${item.status}</span>
                </div>

              </div>

              <!-- View Evidence Link Footer -->
              <div class="mt-4 pt-2.5 border-t border-borderSubtle/60 flex items-center justify-between text-[11px] font-semibold text-brand-600 group-hover:text-brand-700">
                <span>View Evidence</span>
                <i data-lucide="arrow-up-right" class="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
              </div>

            </div>
          `;
        }).join('')}
      </div>

    </div>
  `;
}
