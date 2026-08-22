// NEUROTRACK - Multi-Stage AI Analysis Pipeline Simulation Modal

export function renderAnalysisModal(currentStep = 1, progress = 0) {
  const steps = [
    { id: 1, name: "Uploading MRI Volumetric Series", desc: "Validating DICOM / NIfTI sequence headers and slice alignment." },
    { id: 2, name: "Preprocessing & Skull-Stripping", desc: "Rigid co-registration to SRI24 atlas and N4 bias field correction." },
    { id: 3, name: "3D U-Net Multi-Class Tumor Segmentation", desc: "BraTS-2024 deep neural network segmenting enhancing rim, necrosis, and edema." },
    { id: 4, name: "Volumetric & Caliper Measurement", desc: "Computing 3D volume (cm³), orthogonal 2D diameters, and subfalcine displacement." },
    { id: 5, name: "Longitudinal Change Comparison", desc: "Cross-referencing current study with previous visit baseline (20 May 2026)." },
    { id: 6, name: "Synthesizing AI Clinical Summary", desc: "Generating natural language decision-support draft for clinician verification." }
  ];

  return `
    <div id="analysis-modal-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-modal max-w-lg w-full p-6 border border-borderSubtle relative overflow-hidden animate-soft-pulse">
        
        <!-- Top Status -->
        <div class="flex items-center justify-between pb-4 border-b border-borderSubtle">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <i data-lucide="cpu" class="w-5 h-5 animate-spin"></i>
            </div>
            <div>
              <h3 class="font-bold text-txtPrimary text-base">Running Neuro-Oncology AI Pipeline</h3>
              <p class="text-xs text-txtSecondary">Longitudinal Change Intelligence Engine</p>
            </div>
          </div>
          <span class="font-mono text-xs font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md">
            ${Math.min(100, Math.round(progress))}%
          </span>
        </div>

        <!-- Overall Progress Bar -->
        <div class="mt-4">
          <div class="w-full bg-surfaceBg rounded-full h-2.5 overflow-hidden border border-borderSubtle">
            <div class="bg-gradient-to-r from-brand-600 to-tealAccent-500 h-2.5 rounded-full transition-all duration-300" style="width: ${progress}%"></div>
          </div>
        </div>

        <!-- Steps Timeline -->
        <div class="mt-5 space-y-3">
          ${steps.map(step => {
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;

            return `
              <div class="flex items-start gap-3 text-xs transition-opacity ${isCompleted || isCurrent ? 'opacity-100' : 'opacity-40'}">
                <div class="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                  isCompleted 
                    ? 'bg-success-500 text-white' 
                    : (isCurrent ? 'bg-brand-600 text-white animate-bounce' : 'bg-surfaceBg text-txtSecondary border border-borderSubtle')
                }">
                  ${isCompleted ? '✓' : step.id}
                </div>
                <div>
                  <div class="font-bold text-txtPrimary flex items-center gap-2">
                    <span>${step.name}</span>
                    ${isCurrent ? `<span class="text-[10px] text-brand-600 font-normal animate-pulse">(Processing...)</span>` : ''}
                  </div>
                  <p class="text-txtSecondary text-[11px] mt-0.5 leading-snug">${step.desc}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="mt-6 pt-4 border-t border-borderSubtle text-center text-[11px] text-txtSecondary">
          Simulation: BraTS 3D U-Net • Client-Side Accelerated Inference
        </div>

      </div>
    </div>
  `;
}
