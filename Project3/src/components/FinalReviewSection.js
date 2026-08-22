// NEUROTRACK - Final Clinical Review & Doctor Sign-Off Component

export function renderFinalReviewSection(checklistState, isCompleted = false) {
  const items = [
    { id: "mri_reviewed", label: "MRI Volumetric & 2D Caliper Comparison Reviewed", checked: checklistState.mri_reviewed },
    { id: "report_reviewed", label: "Previous and Current Radiology Reports Verified", checked: checklistState.report_reviewed },
    { id: "treatment_reviewed", label: "Treatment History & Chemotherapy Cycles Checked", checked: checklistState.treatment_reviewed },
    { id: "prescription_reviewed", label: "Prescription Regimen & Steroid Taper Confirmed", checked: checklistState.prescription_reviewed },
    { id: "uncertainty_reviewed", label: "AI Segmentation Uncertainty Boundaries Inspected", checked: checklistState.uncertainty_reviewed },
    { id: "discrepancy_reviewed", label: "Cross-Modal Discrepancies & Data Flags Cleared", checked: checklistState.discrepancy_reviewed }
  ];

  const allChecked = items.every(i => i.checked);

  return `
    <div class="bg-white rounded-2xl border ${isCompleted ? 'border-success-300 ring-2 ring-success-100' : 'border-borderSubtle'} shadow-card p-6 mb-12" id="final-review-section">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg ${isCompleted ? 'bg-success-50 text-success-600' : 'bg-brand-50 text-brand-600'} flex items-center justify-center font-bold text-xs">
              11
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">FINAL CLINICAL REVIEW & SIGN-OFF</h2>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
              isCompleted 
                ? 'bg-success-50 text-success-700 border border-success-200' 
                : 'bg-warning-50 text-warning-700 border border-warning-200'
            }">
              ${isCompleted ? 'REVIEW COMPLETED ✓' : 'VERIFICATION PENDING'}
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Complete the clinical verification checklist to sign off on the longitudinal review and lock findings.
          </p>
        </div>

        <div class="text-xs text-txtSecondary font-medium">
          Responsible Clinician: <strong>Dr. Sarah Lin, MD (Neuro-Oncology)</strong>
        </div>
      </div>

      <!-- Checklist Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
        ${items.map(item => `
          <label class="flex items-start gap-3 p-3.5 rounded-xl border ${item.checked ? 'border-success-200 bg-success-50/20' : 'border-borderSubtle bg-surfaceBg/40'} hover:bg-surfaceBg/80 transition-colors cursor-pointer group">
            <input 
              type="checkbox" 
              data-checklist-id="${item.id}"
              ${item.checked ? 'checked' : ''}
              class="review-checkbox mt-0.5 h-4 w-4 text-brand-600 focus:ring-brand-500 border-borderSubtle rounded cursor-pointer"
            />
            <div class="text-xs font-semibold ${item.checked ? 'text-txtPrimary' : 'text-txtSecondary'} group-hover:text-txtPrimary transition-colors">
              ${item.label}
            </div>
          </label>
        `).join('')}
      </div>

      <!-- Action Bottom Bar -->
      <div class="mt-6 pt-5 border-t border-borderSubtle flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div class="text-xs text-txtSecondary flex items-center gap-2">
          <i data-lucide="shield-check" class="w-4 h-4 text-brand-600"></i>
          <span>Medical decision recorded under institutional digital signature protocol.</span>
        </div>

        <div class="flex items-center gap-3 w-full sm:w-auto">
          ${isCompleted ? `
            <button 
              id="btn-print-summary"
              class="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold text-txtPrimary bg-white hover:bg-surfaceBg border border-borderSubtle shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <i data-lucide="printer" class="w-4 h-4 text-txtSecondary"></i>
              <span>Export & Print Review Summary</span>
            </button>
          ` : ''}

          <button 
            id="btn-finalize-clinical-review"
            ${isCompleted ? 'disabled' : ''}
            class="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-extrabold text-white ${
              isCompleted 
                ? 'bg-success-600 cursor-default opacity-90' 
                : 'bg-brand-600 hover:bg-brand-700 shadow-md hover:shadow-lg hover:scale-105'
            } transition-all flex items-center justify-center gap-2"
          >
            <i data-lucide="${isCompleted ? 'check-check' : 'check'}" class="w-4 h-4"></i>
            <span>${isCompleted ? 'CLINICAL REVIEW COMPLETED' : 'FINALIZE CLINICAL REVIEW'}</span>
          </button>
        </div>

      </div>

    </div>
  `;
}
