// NEUROTRACK - AI-Generated Longitudinal Clinical Summary Component

export function renderAISummaryCard(patient) {
  const p = patient || {};
  const summaryText = p.aiSummary || "Compared with the previous MRI, automated volumetric segmentation demonstrates an interval decrease in total tumor volume from 23.7 cm³ to 17.4 cm³ (↓ 26.6%). Max 2D axial diameter decreased from 4.8 cm to 4.3 cm (↓ 11.2%). Peritumoral FLAIR hyperintensity (vasogenic edema) has regressed from moderate to mild. Pre-existing 3.2 mm midline shift has resolved. No new satellite or distant enhancing lesions are identified. Longitudinal treatment history confirms completion of 4 cycles of adjuvant temozolomide.";

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8 relative overflow-hidden">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              07
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">AI-GENERATED CLINICAL SUMMARY</h2>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-50 text-brand-700 border border-brand-200">
              Natural Language Synthesis
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Automated multi-modal clinical intelligence draft summarizing interval imaging deltas and treatment trajectory.
          </p>
        </div>

        <!-- Verification Required Tag -->
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-warning-50 text-warning-700 border border-warning-200 flex items-center gap-1.5">
            <i data-lucide="alert-circle" class="w-3.5 h-3.5 text-warning-600"></i>
            <span>Doctor Verification Required</span>
          </span>
        </div>
      </div>

      <!-- Summary Narrative Card -->
      <div class="mt-5 p-5 rounded-xl bg-gradient-to-br from-brand-50/40 via-surfaceBg to-tealAccent-50/20 border border-brand-100">
        
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
            <i data-lucide="bot" class="w-4 h-4"></i>
          </div>

          <div class="flex-grow">
            <p id="ai-summary-text-content" class="text-sm text-txtPrimary leading-relaxed font-medium">
              ${summaryText}
            </p>

            <!-- Evidence Anchors Strip -->
            <div class="mt-4 pt-3 border-t border-borderSubtle/60 flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-semibold text-txtSecondary">Traceable Evidence:</span>
              
              <button data-evidence-trigger="volume" class="btn-evidence-chip text-xs px-2.5 py-1 rounded-md bg-white border border-borderSubtle hover:border-brand-300 text-brand-600 font-semibold shadow-2xs hover:bg-brand-50 transition-colors inline-flex items-center gap-1">
                <i data-lucide="check-circle" class="w-3 h-3 text-success-500"></i>
                <span>-26.6% Volumetric Decrease</span>
              </button>

              <button data-evidence-trigger="edema" class="btn-evidence-chip text-xs px-2.5 py-1 rounded-md bg-white border border-borderSubtle hover:border-brand-300 text-brand-600 font-semibold shadow-2xs hover:bg-brand-50 transition-colors inline-flex items-center gap-1">
                <i data-lucide="check-circle" class="w-3 h-3 text-tealAccent-500"></i>
                <span>Edema Regression (Moderate → Mild)</span>
              </button>

              <button data-evidence-trigger="lesions" class="btn-evidence-chip text-xs px-2.5 py-1 rounded-md bg-white border border-borderSubtle hover:border-brand-300 text-brand-600 font-semibold shadow-2xs hover:bg-brand-50 transition-colors inline-flex items-center gap-1">
                <i data-lucide="check-circle" class="w-3 h-3 text-brand-500"></i>
                <span>0 New Satellite Lesions</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- Action Footer -->
      <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-borderSubtle text-xs">
        <div class="text-txtSecondary text-[11px]">
          Algorithm: BioBERT + NeuroU-Net Multimodal Fusion • Accuracy: 91%
        </div>

        <div class="flex items-center gap-2">
          <button 
            id="btn-open-evidence-from-summary"
            class="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors flex items-center gap-1.5"
          >
            <i data-lucide="file-search" class="w-3.5 h-3.5"></i>
            <span>View Full Evidence Breakdown</span>
          </button>

          <button 
            id="btn-edit-summary"
            class="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-txtSecondary hover:text-txtPrimary bg-white hover:bg-surfaceBg border border-borderSubtle transition-colors flex items-center gap-1.5"
          >
            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
            <span>Edit Summary Note</span>
          </button>
        </div>
      </div>

    </div>
  `;
}
