// NEUROTRACK - Clinical Change Matrix Component
import { formatPercentDelta, getDeltaBadgeClass } from '../utils/formatters.js';

export function renderChangeMatrix(patient) {
  const p = patient || {};
  const m = p.metrics || {};
  const isMeera = p.id === 'BT-1031';

  const rows = isMeera ? [
    { param: "Tumor Volume", prev: "19.1 cm³", curr: "20.7 cm³", change: "↑ +8.4%", badge: "bg-critical-50 text-critical-700 border-critical-200", note: "Potential interval expansion vs 1.5T-3.0T scanner shift", evidence: "volume" },
    { param: "Max 2D Diameter", prev: "3.9 cm", curr: "4.2 cm", change: "↑ +7.7%", badge: "bg-critical-50 text-critical-700 border-critical-200", note: "Posterior margin axial expansion", evidence: "diameter" },
    { param: "Peritumoral Edema", prev: "Mild", curr: "Mild-to-Moderate", change: "↑ Increased", badge: "bg-warning-50 text-warning-700 border-warning-200", note: "Slight flare hyperintensity spread", evidence: "edema" },
    { param: "New Satellite Lesions", prev: "None", curr: "Questionable punctate focus", change: "Attention", badge: "bg-warning-50 text-warning-700 border-warning-200", note: "Left posterior cortex review recommended", evidence: "lesions" },
    { param: "Treatment Protocol", prev: "Adjuvant TMZ (Cycle 1-3)", curr: "Adjuvant TMZ (Cycle 6 Completed)", change: "Completed", badge: "bg-purple-50 text-purple-700 border-purple-200", note: "Completed planned 6 cycles", evidence: "treatment" },
    { param: "Active Medication", prev: "Keppra 750mg BID", curr: "Keppra 750mg + Dex 1.0mg", change: "Added Dex", badge: "bg-tealAccent-50 text-tealAccent-700 border-tealAccent-200", note: "Dexamethasone re-started for headache", evidence: "prescription" }
  ] : [
    { param: "Tumor Volume (3D)", prev: `${m.previousVolume || 23.7} cm³`, curr: `${m.currentVolume || 17.4} cm³`, change: formatPercentDelta(m.volumeChangePercent || -26.6), badge: "bg-success-50 text-success-700 border-success-200", note: "Favorable volumetric treatment response", evidence: "volume" },
    { param: "Max 2D Axial Diameter", prev: `${m.previousDiameter || 4.8} cm`, curr: `${m.currentDiameter || 4.3} cm`, change: formatPercentDelta(m.diameterChangePercent || -11.2), badge: "bg-success-50 text-success-700 border-success-200", note: "Max orthogonal axis regression", evidence: "diameter" },
    { param: "Peritumoral Vasogenic Edema", prev: "Moderate FLAIR", curr: "Mild residual halo", change: "↓ Decreased", badge: "bg-success-50 text-success-700 border-success-200", note: "T2/FLAIR hyperintensity regression", evidence: "edema" },
    { param: "Active Enhancing Rim", prev: "Thick nodular rim", curr: "Thinning peripheral rim", change: "↓ Reduced", badge: "bg-success-50 text-success-700 border-success-200", note: "Decreased viable tumor margin", evidence: "volume" },
    { param: "Necrotic Core Volume", prev: "11.2 cm³", curr: "7.8 cm³", change: "↓ 30.3%", badge: "bg-success-50 text-success-700 border-success-200", note: "Decompression of central necrotic space", evidence: "volume" },
    { param: "Subfalcine Midline Shift", prev: "3.2 mm to left", curr: "< 1.0 mm (Resolved)", change: "Resolved", badge: "bg-success-50 text-success-700 border-success-200", note: "Restoration of right frontal horn", evidence: "location" },
    { param: "New Satellite Lesions", prev: "None", curr: "Not detected (0)", change: "— Stable", badge: "bg-surfaceBg text-txtSecondary border-borderSubtle", note: "No distant or leptomeningeal spread", evidence: "lesions" },
    { param: "Treatment Protocol", prev: "IMRT RT 60 Gy + TMZ", curr: "Adjuvant TMZ (Cycle 4/6)", change: "Transitioned", badge: "bg-purple-50 text-purple-700 border-purple-200", note: "Radiation completed; on adjuvant phase", evidence: "treatment" },
    { param: "Active Medication Regimen", prev: "Keppra + Dex 1.0mg", curr: "Keppra + Dex 0.5mg", change: "Tapered", badge: "bg-tealAccent-50 text-tealAccent-700 border-tealAccent-200", note: "Steroid taper enabled by reduced edema", evidence: "prescription" }
  ];

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              04
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">Clinical Change Matrix</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              Cross-Modal Delta View
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Structured longitudinal parameter comparison between baseline and follow-up examinations.
          </p>
        </div>

        <div class="text-xs text-txtSecondary">
          Reference Studies: <span class="font-mono text-txtPrimary font-medium">${p.previousMriDate || '20 May 2026'}</span> vs <span class="font-mono text-brand-600 font-bold">${p.latestMriDate || '22 Aug 2026'}</span>
        </div>
      </div>

      <!-- Matrix Table -->
      <div class="mt-4 overflow-x-auto">
        <table class="min-w-full divide-y divide-borderSubtle text-left text-xs">
          <thead class="bg-surfaceBg/60 text-txtSecondary font-semibold uppercase tracking-wider">
            <tr>
              <th scope="col" class="py-3 pl-4 pr-3">Parameter</th>
              <th scope="col" class="px-3 py-3">Previous Study (${p.previousMriDate || '20 May 2026'})</th>
              <th scope="col" class="px-3 py-3">Current Study (${p.latestMriDate || '22 Aug 2026'})</th>
              <th scope="col" class="px-3 py-3">Longitudinal Delta</th>
              <th scope="col" class="px-3 py-3">Clinical Significance / Note</th>
              <th scope="col" class="py-3 pl-3 pr-4 text-right">Evidence</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-borderSubtle bg-white">
            ${rows.map(row => `
              <tr class="hover:bg-surfaceBg/50 transition-colors">
                
                <!-- Parameter -->
                <td class="py-3 pl-4 pr-3 font-bold text-txtPrimary whitespace-nowrap">
                  ${row.param}
                </td>

                <!-- Previous -->
                <td class="px-3 py-3 whitespace-nowrap font-mono text-txtSecondary">
                  ${row.prev}
                </td>

                <!-- Current -->
                <td class="px-3 py-3 whitespace-nowrap font-mono font-semibold text-txtPrimary">
                  ${row.curr}
                </td>

                <!-- Delta -->
                <td class="px-3 py-3 whitespace-nowrap">
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${row.badge}">
                    ${row.change}
                  </span>
                </td>

                <!-- Note -->
                <td class="px-3 py-3 text-txtSecondary text-xs">
                  ${row.note}
                </td>

                <!-- Action -->
                <td class="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                  <button 
                    data-evidence-trigger="${row.evidence}"
                    class="btn-evidence-link text-brand-600 hover:text-brand-700 font-semibold text-[11px] inline-flex items-center gap-1 hover:underline"
                  >
                    <span>View Proof</span>
                    <i data-lucide="external-link" class="w-3 h-3"></i>
                  </button>
                </td>

              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

    </div>
  `;
}
