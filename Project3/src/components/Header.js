// NEUROTRACK - Header Component
export function renderHeader(state, onNavigate, onLogout) {
  const currentPatient = state.activePatient;
  const isWorkspace = state.currentView === 'workspace';

  return `
    <header class="bg-white border-b border-borderSubtle sticky top-0 z-30 shadow-sm">
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <!-- Brand & Logo -->
        <div class="flex items-center gap-4">
          <button id="btn-nav-worklist" class="flex items-center gap-3 group focus:outline-none text-left">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-tealAccent-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <i data-lucide="activity" class="w-5 h-5 text-white"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-extrabold text-lg tracking-tight text-txtPrimary group-hover:text-brand-600 transition-colors">NEUROTRACK</span>
                <span class="px-2 py-0.5 text-[10px] font-semibold bg-brand-50 text-brand-700 rounded-full border border-brand-200">AI WORKSTATION</span>
              </div>
              <p class="text-xs text-txtSecondary hidden sm:block">Longitudinal Neuro-Oncology Intelligence</p>
            </div>
          </button>

          ${isWorkspace && currentPatient ? `
            <div class="hidden md:flex items-center gap-2 pl-4 border-l border-borderSubtle">
              <span class="text-xs text-txtSecondary">Active Case:</span>
              <span class="text-xs font-semibold text-txtPrimary bg-surfaceBg px-2.5 py-1 rounded-md border border-borderSubtle">
                ${currentPatient.name} (${currentPatient.id})
              </span>
            </div>
          ` : ''}
        </div>

        <!-- Right Action Items -->
        <div class="flex items-center gap-3">
          <!-- Medical Positioning Pill -->
          <div class="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surfaceBg border border-borderSubtle text-xs text-txtSecondary">
            <span class="w-2 h-2 rounded-full bg-tealAccent-500 animate-pulse"></span>
            <span>Clinician Decision Support</span>
            <span class="text-gray-300">|</span>
            <span class="font-medium text-txtPrimary">Verification Required</span>
          </div>

          <!-- Quick Worklist / Workspace Navigation -->
          <button id="btn-toggle-worklist" class="px-3 py-1.5 rounded-lg text-xs font-medium text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg border border-borderSubtle transition-colors flex items-center gap-1.5">
            <i data-lucide="layout-grid" class="w-3.5 h-3.5"></i>
            <span>${isWorkspace ? 'Patient Worklist' : 'Clinical Workspace'}</span>
          </button>

          <!-- Settings Button -->
          <button id="btn-open-settings" title="System Settings" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg border border-borderSubtle transition-colors">
            <i data-lucide="settings" class="w-4 h-4"></i>
          </button>

          <!-- Doctor Profile Badge -->
          <div class="flex items-center gap-3 pl-3 border-l border-borderSubtle">
            <div class="w-8 h-8 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 font-bold text-xs">
              SL
            </div>
            <div class="hidden lg:block text-left">
              <div class="text-xs font-semibold text-txtPrimary">${state.doctorName || 'Dr. Sarah Lin, MD'}</div>
              <div class="text-[11px] text-txtSecondary">Senior Neuro-Oncologist</div>
            </div>

            <button id="btn-logout" title="Sign Out" class="text-txtSecondary hover:text-critical-600 p-1.5 rounded-lg hover:bg-critical-50 transition-colors">
              <i data-lucide="log-out" class="w-4 h-4"></i>
            </button>
          </div>

        </div>

      </div>
    </header>
  `;
}
