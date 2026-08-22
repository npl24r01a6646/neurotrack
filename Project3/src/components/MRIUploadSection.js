// NEUROTRACK - MRI Upload & Processing Component

export function renderMRIUploadSection(uploadedScans, isAnalyzing = false) {
  const currentScan = uploadedScans.current;
  const previousScan = uploadedScans.previous;
  const hasBoth = currentScan && previousScan;
  const isAnalyzed = uploadedScans.analyzed;

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8">
      
      <!-- Section Title & Badge -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              01
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">MRI Volumetric Scans Upload</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              Input-Driven Longitudinal Engine
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Upload current and prior multi-parametric MRI sequences (DICOM / NIfTI / JPG / PNG) to trigger automated volumetric change intelligence.
          </p>
        </div>

        <!-- Quick Preload Demo Button for Convenience -->
        <button 
          id="btn-preload-demo-scans" 
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-tealAccent-700 bg-tealAccent-50 hover:bg-tealAccent-100 border border-tealAccent-200 transition-colors"
        >
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          <span>Auto-Load Patient Cohort Scans</span>
        </button>
      </div>

      <!-- Dual Dropzones Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        
        <!-- 1. PREVIOUS MRI UPLOAD CARD -->
        <div class="rounded-xl border-2 border-dashed ${previousScan ? 'border-brand-300 bg-brand-50/20' : 'border-borderSubtle bg-surfaceBg/40 hover:bg-surfaceBg/80'} p-5 transition-all text-center relative group">
          <input type="file" id="upload-previous-mri-input" accept="image/*,.dcm,.nii,.zip" class="hidden" />
          
          ${previousScan ? `
            <div class="flex flex-col items-center">
              <div class="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 border border-purple-200">
                <i data-lucide="file-check" class="w-6 h-6"></i>
              </div>
              <div class="font-bold text-sm text-txtPrimary truncate max-w-xs">${previousScan.name}</div>
              <div class="text-xs text-txtSecondary mt-0.5">${previousScan.size} • <span class="text-purple-600 font-medium font-mono">${previousScan.date || '20 May 2026'}</span></div>
              
              <div class="mt-3 flex items-center gap-2">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-success-50 text-success-600 border border-success-200">
                  <i data-lucide="check" class="w-3 h-3"></i> Ready for Comparison
                </span>
              </div>

              <!-- Actions -->
              <div class="mt-4 flex items-center gap-2">
                <button id="btn-replace-previous-mri" class="px-3 py-1 text-xs font-semibold text-brand-600 bg-white hover:bg-brand-50 border border-brand-200 rounded-md transition-colors flex items-center gap-1">
                  <i data-lucide="refresh-cw" class="w-3 h-3"></i> Replace
                </button>
                <button id="btn-remove-previous-mri" class="px-3 py-1 text-xs font-semibold text-critical-600 bg-white hover:bg-critical-50 border border-critical-200 rounded-md transition-colors flex items-center gap-1">
                  <i data-lucide="trash-2" class="w-3 h-3"></i> Remove
                </button>
              </div>
            </div>
          ` : `
            <div class="py-6 cursor-pointer" id="dropzone-previous-mri">
              <div class="w-12 h-12 rounded-xl bg-surfaceBg text-txtSecondary mx-auto flex items-center justify-center mb-3 group-hover:scale-110 group-hover:text-brand-600 transition-all">
                <i data-lucide="upload-cloud" class="w-6 h-6"></i>
              </div>
              <div class="font-bold text-sm text-txtPrimary">PREVIOUS MRI SCAN</div>
              <p class="text-xs text-txtSecondary mt-1">Drag & drop DICOM or image file, or <span class="text-brand-600 font-semibold underline">browse files</span></p>
              <div class="mt-2 text-[11px] text-txtSecondary">Recommended: Prior study (20 May 2026)</div>
            </div>
          `}
        </div>

        <!-- 2. CURRENT MRI UPLOAD CARD -->
        <div class="rounded-xl border-2 border-dashed ${currentScan ? 'border-brand-300 bg-brand-50/20' : 'border-borderSubtle bg-surfaceBg/40 hover:bg-surfaceBg/80'} p-5 transition-all text-center relative group">
          <input type="file" id="upload-current-mri-input" accept="image/*,.dcm,.nii,.zip" class="hidden" />
          
          ${currentScan ? `
            <div class="flex flex-col items-center">
              <div class="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3 border border-brand-200">
                <i data-lucide="file-check" class="w-6 h-6"></i>
              </div>
              <div class="font-bold text-sm text-txtPrimary truncate max-w-xs">${currentScan.name}</div>
              <div class="text-xs text-txtSecondary mt-0.5">${currentScan.size} • <span class="text-brand-600 font-medium font-mono">${currentScan.date || '22 Aug 2026'}</span></div>
              
              <div class="mt-3 flex items-center gap-2">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-success-50 text-success-600 border border-success-200">
                  <i data-lucide="check" class="w-3 h-3"></i> Ready for Segmentation
                </span>
              </div>

              <!-- Actions -->
              <div class="mt-4 flex items-center gap-2">
                <button id="btn-replace-current-mri" class="px-3 py-1 text-xs font-semibold text-brand-600 bg-white hover:bg-brand-50 border border-brand-200 rounded-md transition-colors flex items-center gap-1">
                  <i data-lucide="refresh-cw" class="w-3 h-3"></i> Replace
                </button>
                <button id="btn-remove-current-mri" class="px-3 py-1 text-xs font-semibold text-critical-600 bg-white hover:bg-critical-50 border border-critical-200 rounded-md transition-colors flex items-center gap-1">
                  <i data-lucide="trash-2" class="w-3 h-3"></i> Remove
                </button>
              </div>
            </div>
          ` : `
            <div class="py-6 cursor-pointer" id="dropzone-current-mri">
              <div class="w-12 h-12 rounded-xl bg-surfaceBg text-txtSecondary mx-auto flex items-center justify-center mb-3 group-hover:scale-110 group-hover:text-brand-600 transition-all">
                <i data-lucide="upload-cloud" class="w-6 h-6"></i>
              </div>
              <div class="font-bold text-sm text-txtPrimary">CURRENT MRI SCAN</div>
              <p class="text-xs text-txtSecondary mt-1">Drag & drop DICOM or image file, or <span class="text-brand-600 font-semibold underline">browse files</span></p>
              <div class="mt-2 text-[11px] text-txtSecondary">Recommended: Follow-up study (22 Aug 2026)</div>
            </div>
          `}
        </div>

      </div>

      <!-- Action Bar: RUN MRI ANALYSIS -->
      <div class="mt-6 pt-5 border-t border-borderSubtle flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2 text-xs text-txtSecondary">
          <i data-lucide="cpu" class="w-4 h-4 text-brand-600"></i>
          <span>Multi-modal BraTS AI segmentation pipeline ready</span>
        </div>

        <button 
          id="btn-run-mri-analysis"
          ${isAnalyzing ? 'disabled' : ''}
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white ${
            isAnalyzing 
              ? 'bg-brand-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-brand-600 to-tealAccent-600 hover:from-brand-700 hover:to-tealAccent-700 shadow-md hover:shadow-lg hover:scale-[1.02]'
          } transition-all"
        >
          ${isAnalyzing ? `
            <i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i>
            <span>AI Pipeline Processing...</span>
          ` : `
            <i data-lucide="play" class="w-4 h-4 fill-white"></i>
            <span>${isAnalyzed ? 'RE-RUN MRI ANALYSIS' : 'RUN MRI ANALYSIS'}</span>
          `}
        </button>
      </div>

    </div>
  `;
}
