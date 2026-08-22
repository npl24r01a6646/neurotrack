// NEUROTRACK - Add New Prescription Modal Component

export function renderAddPrescriptionModal(isOpen = false) {
  if (!isOpen) return '';

  return `
    <div id="prescription-modal-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-modal max-w-lg w-full p-6 border border-borderSubtle relative animate-soft-pulse">
        
        <!-- Modal Header -->
        <div class="flex items-center justify-between pb-4 border-b border-borderSubtle">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-tealAccent-100 text-tealAccent-700 flex items-center justify-center">
              <i data-lucide="pill" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-bold text-base text-txtPrimary">Add New Clinical Prescription</h3>
              <p class="text-xs text-txtSecondary">Doctor Entry • Instant Longitudinal Sync</p>
            </div>
          </div>

          <button id="btn-close-rx-modal" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Form -->
        <form id="form-add-prescription" class="mt-5 space-y-4 text-xs">
          
          <!-- Medicine Name -->
          <div>
            <label for="rx-med-name" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              Medicine Name *
            </label>
            <input 
              type="text" 
              id="rx-med-name" 
              required 
              placeholder="e.g. Temozolomide, Dexamethasone, Levetiracetam, Bevacizumab..."
              class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-medium"
            />
          </div>

          <!-- Dosage & Frequency in 2 cols -->
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="rx-dosage" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
                Dosage *
              </label>
              <input 
                type="text" 
                id="rx-dosage" 
                required 
                placeholder="e.g. 280 mg, 0.5 mg, 10 mg/kg"
                class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-medium"
              />
            </div>

            <div>
              <label for="rx-frequency" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
                Frequency *
              </label>
              <input 
                type="text" 
                id="rx-frequency" 
                required 
                placeholder="e.g. Once daily, Twice daily, Days 1-5"
                class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-medium"
              />
            </div>
          </div>

          <!-- Duration -->
          <div>
            <label for="rx-duration" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              Duration / Course *
            </label>
            <input 
              type="text" 
              id="rx-duration" 
              required 
              placeholder="e.g. 1 cycle (28 days), 14-day taper, Ongoing"
              class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-medium"
            />
          </div>

          <!-- Clinical Indication / Doctor Notes -->
          <div>
            <label for="rx-notes" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              Clinical Indication / Doctor Instructions
            </label>
            <textarea 
              id="rx-notes" 
              rows="2"
              placeholder="e.g. Adjuvant cycle 5 dosing. Take on empty stomach at bedtime with anti-emetic."
              class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-medium"
            ></textarea>
          </div>

          <!-- Disclaimer -->
          <div class="p-2.5 rounded-lg bg-surfaceBg border border-borderSubtle text-[11px] text-txtSecondary flex items-start gap-2">
            <i data-lucide="shield-alert" class="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5"></i>
            <span>Physician verification required. AI does not autonomously prescribe or select medications.</span>
          </div>

          <!-- Actions -->
          <div class="pt-3 border-t border-borderSubtle flex items-center justify-end gap-3">
            <button 
              type="button" 
              id="btn-cancel-rx"
              class="px-4 py-2 rounded-xl text-xs font-semibold text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              id="btn-save-rx-submit"
              class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-tealAccent-600 hover:bg-tealAccent-700 shadow-sm transition-all flex items-center gap-1.5"
            >
              <i data-lucide="check" class="w-4 h-4"></i>
              <span>SAVE PRESCRIPTION</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  `;
}
