// NEUROTRACK - Radiology Report Document Upload Modal Component

export function renderReportUploadModal(isOpen = false) {
  if (!isOpen) return '';

  return `
    <div id="report-upload-modal-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-modal max-w-lg w-full p-6 border border-borderSubtle relative animate-soft-pulse">
        
        <!-- Modal Header -->
        <div class="flex items-center justify-between pb-4 border-b border-borderSubtle">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
              <i data-lucide="file-up" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-bold text-base text-txtPrimary">Upload Radiology Report Document</h3>
              <p class="text-xs text-txtSecondary">Supported: PDF, DOC, DOCX, TXT, Image</p>
            </div>
          </div>

          <button id="btn-close-report-modal" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Form -->
        <form id="form-upload-report" class="mt-5 space-y-4 text-xs">
          
          <!-- Target Selection: Current vs Previous Report -->
          <div>
            <label class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1.5">
              Select Target Examination Report:
            </label>
            <div class="grid grid-cols-2 gap-3">
              <label class="flex items-center gap-2 p-3 rounded-lg border border-borderSubtle bg-surfaceBg/40 cursor-pointer hover:border-brand-300">
                <input type="radio" name="reportTarget" value="current" checked class="text-brand-600 focus:ring-brand-500" />
                <span class="font-semibold text-txtPrimary">Current Report (22 Aug 2026)</span>
              </label>
              <label class="flex items-center gap-2 p-3 rounded-lg border border-borderSubtle bg-surfaceBg/40 cursor-pointer hover:border-brand-300">
                <input type="radio" name="reportTarget" value="previous" class="text-brand-600 focus:ring-brand-500" />
                <span class="font-semibold text-txtPrimary">Previous Report (20 May 2026)</span>
              </label>
            </div>
          </div>

          <!-- File Dropzone -->
          <div class="border-2 border-dashed border-borderSubtle hover:border-brand-300 rounded-xl p-6 text-center bg-surfaceBg/30 hover:bg-surfaceBg/70 transition-colors cursor-pointer" id="dropzone-report-file">
            <input type="file" id="input-report-file" accept=".pdf,.doc,.docx,.txt,image/*" class="hidden" />
            <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 mx-auto flex items-center justify-center mb-2">
              <i data-lucide="upload-cloud" class="w-5 h-5"></i>
            </div>
            <div class="font-bold text-txtPrimary text-xs" id="report-file-name-label">
              Click to select report or drag and drop file here
            </div>
            <p class="text-[11px] text-txtSecondary mt-1">PDF, Microsoft Word, or Text formats</p>
          </div>

          <!-- Report Text Content / Key Findings Preview -->
          <div>
            <label for="report-text-content" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
              Extracted Report Findings (Editable):
            </label>
            <textarea 
              id="report-text-content" 
              rows="4"
              class="w-full px-3.5 py-2.5 rounded-lg border border-borderSubtle bg-surfaceBg/50 text-txtPrimary text-xs font-mono focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              placeholder="Report text will appear here automatically after selection, or paste findings manually..."
            >Interval decrease in right frontotemporal enhancing mass (4.3 x 3.6 cm). Mild surrounding vasogenic edema with resolution of midline shift. No new enhancing lesion detected.</textarea>
          </div>

          <!-- Actions -->
          <div class="pt-3 border-t border-borderSubtle flex items-center justify-end gap-3">
            <button 
              type="button" 
              id="btn-cancel-report-upload"
              class="px-4 py-2 rounded-xl text-xs font-semibold text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              id="btn-save-report-submit"
              class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all flex items-center gap-1.5"
            >
              <i data-lucide="check" class="w-4 h-4"></i>
              <span>PROCESS & ATTACH REPORT</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  `;
}
