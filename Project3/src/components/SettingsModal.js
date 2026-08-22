// NEUROTRACK - Settings Modal Component

export function renderSettingsModal(isOpen = false) {
  if (!isOpen) return '';

  return `
    <div id="settings-modal-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-modal max-w-md w-full p-6 border border-borderSubtle relative animate-soft-pulse">
        
        <!-- Header -->
        <div class="flex items-center justify-between pb-4 border-b border-borderSubtle">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
              <i data-lucide="settings" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-bold text-base text-txtPrimary">Workstation Settings</h3>
              <p class="text-xs text-txtSecondary">Clinician & AI Threshold Preferences</p>
            </div>
          </div>

          <button id="btn-close-settings-modal" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Body -->
        <div class="mt-5 space-y-4 text-xs">
          
          <div>
            <label class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              AI Volumetric Sensitivity Threshold:
            </label>
            <select class="w-full px-3 py-2 rounded-lg border border-borderSubtle bg-white text-txtPrimary text-xs font-semibold focus:ring-1 focus:ring-brand-500">
              <option selected>RANO Standard (± 5% Volume Threshold)</option>
              <option>Strict High-Sensitivity (± 2% Volume Threshold)</option>
              <option>Clinical Broad Surveillance (± 10% Volume Threshold)</option>
            </select>
          </div>

          <div>
            <label class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              Default MRI Colormap / Sequence:
            </label>
            <select class="w-full px-3 py-2 rounded-lg border border-borderSubtle bg-white text-txtPrimary text-xs font-semibold focus:ring-1 focus:ring-brand-500">
              <option selected>3D T1-Gd Contrast-Enhanced</option>
              <option>T2-FLAIR Edema-Weighted</option>
              <option>Multi-Class Tumor Heatmap</option>
            </select>
          </div>

          <div class="space-y-2 pt-2 border-t border-borderSubtle">
            <label class="flex items-center justify-between cursor-pointer">
              <span class="font-medium text-txtPrimary">Auto-detect Report Discrepancies</span>
              <input type="checkbox" checked class="h-4 w-4 text-brand-600 focus:ring-brand-500 rounded" />
            </label>
            <label class="flex items-center justify-between cursor-pointer">
              <span class="font-medium text-txtPrimary">Highlight AI Uncertainty Zones</span>
              <input type="checkbox" checked class="h-4 w-4 text-brand-600 focus:ring-brand-500 rounded" />
            </label>
            <label class="flex items-center justify-between cursor-pointer">
              <span class="font-medium text-txtPrimary">Enforce Checklist Before Sign-off</span>
              <input type="checkbox" checked class="h-4 w-4 text-brand-600 focus:ring-brand-500 rounded" />
            </label>
          </div>

        </div>

        <!-- Footer -->
        <div class="pt-4 mt-6 border-t border-borderSubtle flex justify-end">
          <button id="btn-save-settings" class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all">
            Save Preferences
          </button>
        </div>

      </div>
    </div>
  `;
}
