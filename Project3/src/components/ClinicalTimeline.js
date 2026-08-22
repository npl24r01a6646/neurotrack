// NEUROTRACK - Clinical Timeline Component (Required & Visible on Main Screen)

export function renderClinicalTimeline(timelineEvents, activeEventId = null) {
  const events = timelineEvents || [];

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8" id="clinical-timeline-section">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              06
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">CLINICAL TIMELINE</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              Longitudinal Milestones (${events.length})
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Interactive multi-modal timeline uniting MRI scans, reports, chemotherapy cycles, prescriptions, and clinician decisions.
          </p>
        </div>

        <div class="text-xs text-txtSecondary flex items-center gap-1.5 bg-surfaceBg px-3 py-1.5 rounded-lg border border-borderSubtle">
          <i data-lucide="mouse-pointer" class="w-3.5 h-3.5 text-brand-600"></i>
          <span>Click any visit node to open <strong>Visit Details Drawer</strong></span>
        </div>
      </div>

      <!-- Horizontal Connected Timeline Visualizer -->
      <div class="mt-6 overflow-x-auto pb-4 pt-2">
        <div class="min-w-[900px] flex items-stretch gap-4 relative">
          
          <!-- Connector Line Behind Cards -->
          <div class="absolute top-7 left-8 right-8 h-1 bg-borderSubtle -z-0"></div>

          ${events.map((event, idx) => {
            const isCurrent = event.isCurrent || idx === events.length - 1;
            const isSelected = activeEventId === event.id;

            return `
              <div 
                data-timeline-id="${event.id}"
                class="timeline-milestone-card flex-1 bg-white hover:bg-surfaceBg/60 border ${
                  isSelected 
                    ? 'border-brand-500 ring-2 ring-brand-200 shadow-md' 
                    : (isCurrent ? 'border-brand-300 shadow-sm' : 'border-borderSubtle')
                } rounded-xl p-4 transition-all cursor-pointer relative z-10 flex flex-col justify-between group hover:scale-[1.02]"
              >
                <div>
                  
                  <!-- Milestone Date Badge & Node Dot -->
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <div class="flex items-center gap-2">
                      <div class="w-4 h-4 rounded-full ${isCurrent ? 'bg-brand-600 ring-4 ring-brand-100' : 'bg-purple-600 ring-4 ring-purple-100'} flex items-center justify-center">
                        <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
                      </div>
                      <span class="font-mono text-xs font-bold ${isCurrent ? 'text-brand-600' : 'text-txtPrimary'}">
                        ${event.date}
                      </span>
                    </div>

                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isCurrent 
                        ? 'bg-brand-50 text-brand-700 border border-brand-200' 
                        : 'bg-surfaceBg text-txtSecondary border border-borderSubtle'
                    }">
                      ${event.badge || 'Visit'}
                    </span>
                  </div>

                  <!-- Milestone Title -->
                  <h4 class="font-bold text-sm text-txtPrimary group-hover:text-brand-600 transition-colors mb-3">
                    ${event.title}
                  </h4>

                  <!-- Multi-Modal Items Summary Pills -->
                  <div class="space-y-2 text-xs">
                    
                    <!-- MRI -->
                    <div class="p-2 rounded-lg bg-surfaceBg/70 border border-borderSubtle/80 flex items-start gap-2">
                      <i data-lucide="scan" class="w-3.5 h-3.5 text-brand-600 mt-0.5 flex-shrink-0"></i>
                      <div class="truncate">
                        <span class="font-semibold text-txtPrimary block text-[11px]">MRI Performed</span>
                        <span class="text-[10px] text-txtSecondary font-mono">${event.mri?.volume || 'Scan analyzed'}</span>
                      </div>
                    </div>

                    <!-- Radiology Report -->
                    <div class="p-2 rounded-lg bg-surfaceBg/70 border border-borderSubtle/80 flex items-start gap-2">
                      <i data-lucide="file-text" class="w-3.5 h-3.5 text-tealAccent-600 mt-0.5 flex-shrink-0"></i>
                      <div class="truncate">
                        <span class="font-semibold text-txtPrimary block text-[11px]">Report Logged</span>
                        <span class="text-[10px] text-txtSecondary truncate block">${event.report?.title || 'Report filed'}</span>
                      </div>
                    </div>

                    <!-- Treatment -->
                    <div class="p-2 rounded-lg bg-surfaceBg/70 border border-borderSubtle/80 flex items-start gap-2">
                      <i data-lucide="zap" class="w-3.5 h-3.5 text-purple-600 mt-0.5 flex-shrink-0"></i>
                      <div class="truncate">
                        <span class="font-semibold text-txtPrimary block text-[11px]">Treatment</span>
                        <span class="text-[10px] text-txtSecondary truncate block">${event.treatment?.title || 'Protocol ongoing'}</span>
                      </div>
                    </div>

                    <!-- Prescription -->
                    <div class="p-2 rounded-lg bg-surfaceBg/70 border border-borderSubtle/80 flex items-start gap-2">
                      <i data-lucide="pill" class="w-3.5 h-3.5 text-warning-600 mt-0.5 flex-shrink-0"></i>
                      <div class="truncate">
                        <span class="font-semibold text-txtPrimary block text-[11px]">Prescription</span>
                        <span class="text-[10px] text-txtSecondary truncate block">${event.prescription?.title || 'Rx updated'}</span>
                      </div>
                    </div>

                  </div>

                </div>

                <!-- Card Action Footer -->
                <div class="mt-4 pt-2 border-t border-borderSubtle flex items-center justify-between text-[11px] font-semibold text-brand-600 group-hover:text-brand-700">
                  <span>Open Visit Log</span>
                  <i data-lucide="chevron-right" class="w-3 h-3 group-hover:translate-x-0.5 transition-transform"></i>
                </div>

              </div>
            `;
          }).join('')}

        </div>
      </div>

    </div>
  `;
}
