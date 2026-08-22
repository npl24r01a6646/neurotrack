// NEUROTRACK - Sidebar Navigation Component

export function renderSidebar(currentView, activePatient) {
  const isWorkspace = currentView === 'workspace';

  return `
    <aside class="w-64 bg-darkSidebar text-white flex flex-col justify-between p-4 flex-shrink-0 hidden md:flex border-r border-gray-800">
      
      <div>
        <!-- Brand Header -->
        <div class="flex items-center gap-3 px-2 py-3 mb-6">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-tealAccent-400 flex items-center justify-center shadow-lg">
            <i data-lucide="activity" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <div class="font-extrabold text-sm tracking-wider text-white">NEUROTRACK</div>
            <div class="text-[10px] text-gray-400 font-medium tracking-tight">AI CLINICAL WORKSTATION</div>
          </div>
        </div>

        <!-- Navigation Links -->
        <nav class="space-y-1.5 text-xs font-semibold">
          
          <button 
            id="sidebar-btn-worklist"
            class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
              !isWorkspace 
                ? 'bg-brand-600 text-white shadow-sm' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }"
          >
            <i data-lucide="layout-grid" class="w-4 h-4"></i>
            <span>Clinical Worklist</span>
          </button>

          <button 
            id="sidebar-btn-workspace"
            class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
              isWorkspace 
                ? 'bg-brand-600 text-white shadow-sm' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }"
          >
            <i data-lucide="microscope" class="w-4 h-4"></i>
            <span>Clinical Review</span>
          </button>

          <!-- Quick Jump Section Anchor Buttons (only visible in Workspace) -->
          ${isWorkspace ? `
            <div class="pt-4 mt-4 border-t border-gray-800 space-y-1">
              <div class="px-3 text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-2">Review Sections</div>
              
              <a href="#canvas-current-mri" class="sidebar-jump-link flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/40 text-[11px]">
                <i data-lucide="scan" class="w-3.5 h-3.5 text-brand-400"></i>
                <span>MRI Comparison</span>
              </a>

              <a href="#what-changed-section" class="sidebar-jump-link flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/40 text-[11px]">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 text-tealAccent-400"></i>
                <span>What Changed?</span>
              </a>

              <a href="#radiology-reports-section" class="sidebar-jump-link flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/40 text-[11px]">
                <i data-lucide="file-text" class="w-3.5 h-3.5 text-blue-400"></i>
                <span>Radiology Reports</span>
              </a>

              <a href="#clinical-timeline-section" class="sidebar-jump-link flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/40 text-[11px]">
                <i data-lucide="calendar" class="w-3.5 h-3.5 text-purple-400"></i>
                <span>Clinical Timeline</span>
              </a>

              <a href="#final-review-section" class="sidebar-jump-link flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/40 text-[11px]">
                <i data-lucide="check-square" class="w-3.5 h-3.5 text-green-400"></i>
                <span>Final Review & Sign-Off</span>
              </a>
            </div>
          ` : ''}

        </nav>
      </div>

      <!-- Bottom Doctor Profile Info -->
      <div class="pt-4 border-t border-gray-800">
        <div class="flex items-center gap-3 p-2 rounded-xl bg-gray-900/60 border border-gray-800">
          <div class="w-8 h-8 rounded-lg bg-brand-600 text-white font-bold text-xs flex items-center justify-center">
            SL
          </div>
          <div class="truncate text-left">
            <div class="text-xs font-semibold text-white truncate">Dr. Sarah Lin, MD</div>
            <div class="text-[10px] text-gray-400 truncate">Neuro-Oncology</div>
          </div>
        </div>
      </div>

    </aside>
  `;
}
