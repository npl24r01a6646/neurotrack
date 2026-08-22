// NEUROTRACK - Timeline Event Details Slide-Over Drawer

export function renderTimelineDrawer(event, patient) {
  if (!event) return '';

  return `
    <div id="timeline-drawer-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/60 backdrop-blur-xs flex justify-end transition-opacity">
      <div class="bg-white w-full max-w-xl h-full shadow-drawer overflow-y-auto flex flex-col justify-between border-l border-borderSubtle transform transition-transform">
        
        <div>
          <!-- Header -->
          <div class="p-6 border-b border-borderSubtle bg-surfaceBg/60 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <i data-lucide="calendar" class="w-5 h-5"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="font-bold text-base text-txtPrimary">${event.title}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                    ${event.badge || 'Milestone'}
                  </span>
                </div>
                <p class="text-xs text-txtSecondary font-mono font-medium">${event.date}</p>
              </div>
            </div>

            <button id="btn-close-timeline-drawer" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Body -->
          <div class="p-6 space-y-6 text-xs">
            
            <!-- 1. MRI Findings -->
            <div class="p-4 rounded-xl border border-borderSubtle bg-white shadow-2xs">
              <div class="flex items-center gap-2 text-xs font-bold text-brand-700 uppercase mb-2">
                <i data-lucide="scan" class="w-4 h-4 text-brand-600"></i>
                <span>MRI Examination</span>
              </div>
              <div class="space-y-1.5 text-txtSecondary">
                <div><strong>Study Date:</strong> <span class="font-mono text-txtPrimary">${event.mri?.date || event.date}</span></div>
                <div><strong>Measurement / Volume:</strong> <span class="font-mono font-bold text-brand-600">${event.mri?.volume || 'N/A'}</span></div>
                <div><strong>Status:</strong> ${event.mri?.status || 'Acquired & Verified'}</div>
              </div>
            </div>

            <!-- 2. Radiology Report Summary -->
            <div class="p-4 rounded-xl border border-borderSubtle bg-white shadow-2xs">
              <div class="flex items-center gap-2 text-xs font-bold text-tealAccent-700 uppercase mb-2">
                <i data-lucide="file-text" class="w-4 h-4 text-tealAccent-600"></i>
                <span>Radiology Report Summary</span>
              </div>
              <div class="space-y-1.5 text-txtSecondary">
                <div class="font-semibold text-txtPrimary">${event.report?.title || 'Report On File'}</div>
                <p class="leading-relaxed bg-surfaceBg p-2.5 rounded-lg border border-borderSubtle font-mono text-[11px]">
                  ${event.report?.text || 'Formal radiology examination logged and signed.'}
                </p>
              </div>
            </div>

            <!-- 3. Treatment Administered -->
            <div class="p-4 rounded-xl border border-borderSubtle bg-white shadow-2xs">
              <div class="flex items-center gap-2 text-xs font-bold text-purple-700 uppercase mb-2">
                <i data-lucide="zap" class="w-4 h-4 text-purple-600"></i>
                <span>Oncology Treatment</span>
              </div>
              <div class="space-y-1.5 text-txtSecondary">
                <div class="font-semibold text-txtPrimary">${event.treatment?.title || 'Standard Protocol'}</div>
                <p class="leading-relaxed">${event.treatment?.detail || 'Completed scheduled clinical regimen.'}</p>
              </div>
            </div>

            <!-- 4. Prescription Active -->
            <div class="p-4 rounded-xl border border-borderSubtle bg-white shadow-2xs">
              <div class="flex items-center gap-2 text-xs font-bold text-warning-700 uppercase mb-2">
                <i data-lucide="pill" class="w-4 h-4 text-warning-600"></i>
                <span>Active Prescription</span>
              </div>
              <div class="space-y-1.5 text-txtSecondary">
                <div class="font-semibold text-txtPrimary">${event.prescription?.title || 'Medications Active'}</div>
                <p class="leading-relaxed font-mono text-[11px] bg-warning-50/50 p-2.5 rounded-lg border border-warning-100 text-warning-900">
                  ${event.prescription?.detail || 'Prescription regimen confirmed.'}
                </p>
              </div>
            </div>

            <!-- 5. Doctor Decision & Notes -->
            <div class="p-4 rounded-xl border border-borderSubtle bg-white shadow-2xs">
              <div class="flex items-center gap-2 text-xs font-bold text-txtPrimary uppercase mb-2">
                <i data-lucide="user-check" class="w-4 h-4 text-brand-600"></i>
                <span>Doctor Observation & Decision</span>
              </div>
              <div class="space-y-1.5 text-txtSecondary">
                <div class="font-semibold text-txtPrimary">${event.decision?.title || 'Clinical Evaluation'}</div>
                <p class="leading-relaxed">${event.decision?.detail || 'Clinician reviewed and recorded decision.'}</p>
              </div>
            </div>

          </div>
        </div>

        <!-- Footer -->
        <div class="p-6 border-t border-borderSubtle bg-surfaceBg/40 flex items-center justify-between sticky bottom-0 bg-white">
          <span class="text-[11px] text-txtSecondary font-mono">ID: ${event.id}</span>
          <button id="btn-close-timeline-drawer-bottom" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-sm transition-colors">
            Close Visit Inspector
          </button>
        </div>

      </div>
    </div>
  `;
}
