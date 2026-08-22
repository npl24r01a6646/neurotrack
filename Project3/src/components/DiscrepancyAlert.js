// NEUROTRACK - MRI vs Radiology Report Discrepancy Alert Component

export function renderDiscrepancyAlert(discrepancyData, onReviewMri, onOpenReport) {
  if (!discrepancyData || !discrepancyData.flagged) return '';

  return `
    <div class="mb-8 p-5 rounded-2xl bg-critical-50/70 border border-critical-200 shadow-sm relative overflow-hidden">
      
      <div class="flex items-start gap-4">
        
        <div class="w-10 h-10 rounded-xl bg-critical-100 text-critical-600 flex items-center justify-center flex-shrink-0 border border-critical-200">
          <i data-lucide="alert-triangle" class="w-5 h-5"></i>
        </div>

        <div class="flex-grow">
          
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <h3 class="text-sm font-bold text-critical-900 tracking-tight">
                ${discrepancyData.title || 'Potential Clinical Discrepancy Detected'}
              </h3>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-critical-100 text-critical-700 uppercase">
                AI Cross-Verification Warning
              </span>
            </div>

            <button id="btn-dismiss-discrepancy" class="text-txtSecondary hover:text-txtPrimary text-xs font-semibold p-1">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 bg-white p-3.5 rounded-xl border border-critical-200/80 text-xs">
            <div>
              <span class="text-[11px] uppercase font-bold text-txtSecondary block">Radiology Report Text:</span>
              <p class="text-txtPrimary font-medium mt-0.5">"${discrepancyData.reportStatement}"</p>
            </div>
            <div>
              <span class="text-[11px] uppercase font-bold text-txtSecondary block">Automated MRI Volumetry:</span>
              <p class="text-critical-700 font-bold font-mono mt-0.5">"${discrepancyData.mriMetricStatement}"</p>
            </div>
          </div>

          <p class="text-xs text-critical-800 mt-2.5 leading-relaxed">
            ${discrepancyData.recommendation}
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-3 mt-4">
            <button 
              id="btn-discrepancy-review-mri"
              class="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-critical-600 hover:bg-critical-700 shadow-sm transition-colors flex items-center gap-1.5"
            >
              <i data-lucide="scan" class="w-3.5 h-3.5"></i>
              <span>Review MRI Slices</span>
            </button>

            <button 
              id="btn-discrepancy-open-report"
              class="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-critical-700 bg-white hover:bg-critical-50 border border-critical-200 transition-colors flex items-center gap-1.5"
            >
              <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
              <span>Compare Full Reports</span>
            </button>

            <button 
              id="btn-discrepancy-dismiss"
              class="px-3 py-1.5 rounded-lg text-xs font-medium text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors"
            >
              Acknowledge & Dismiss
            </button>
          </div>

        </div>

      </div>

    </div>
  `;
}
