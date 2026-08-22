// NEUROTRACK - Edit AI Summary Modal Component

export function renderEditSummaryModal(isOpen = false, summaryText = '') {
  if (!isOpen) return '';

  return `
    <div id="edit-summary-modal-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-modal max-w-lg w-full p-6 border border-borderSubtle relative animate-soft-pulse">
        
        <!-- Modal Header -->
        <div class="flex items-center justify-between pb-4 border-b border-borderSubtle">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
              <i data-lucide="edit-3" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-bold text-base text-txtPrimary">Edit Longitudinal Clinical Summary</h3>
              <p class="text-xs text-txtSecondary">Clinician Note Customization</p>
            </div>
          </div>

          <button id="btn-close-edit-summary-modal" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Form -->
        <form id="form-edit-summary" class="mt-5 space-y-4 text-xs">
          <div>
            <label for="input-edit-summary-text" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              Clinical Narrative Text:
            </label>
            <textarea 
              id="input-edit-summary-text" 
              rows="6"
              class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-medium leading-relaxed"
            >${summaryText}</textarea>
          </div>

          <div class="p-2.5 rounded-lg bg-surfaceBg border border-borderSubtle text-[11px] text-txtSecondary flex items-start gap-2">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5"></i>
            <span>Edited text will be saved to the case record and used in exported clinical review reports.</span>
          </div>

          <!-- Actions -->
          <div class="pt-3 border-t border-borderSubtle flex items-center justify-end gap-3">
            <button 
              type="button" 
              id="btn-cancel-edit-summary"
              class="px-4 py-2 rounded-xl text-xs font-semibold text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              id="btn-save-summary-submit"
              class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all flex items-center gap-1.5"
            >
              <i data-lucide="save" class="w-4 h-4"></i>
              <span>SAVE SUMMARY NOTE</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  `;
}
