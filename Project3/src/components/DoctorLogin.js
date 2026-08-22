// NEUROTRACK - Doctor Login Screen

export function renderDoctorLogin() {
  return `
    <div class="min-h-screen bg-[#F4F7FA] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      
      <!-- Background Ambient Glow -->
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-tealAccent-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        
        <!-- Logo & Title -->
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-700 via-brand-600 to-tealAccent-500 shadow-xl mb-4">
            <i data-lucide="activity" class="w-8 h-8 text-white"></i>
          </div>
          <h1 class="text-3xl font-extrabold tracking-tight text-txtPrimary">NEUROTRACK</h1>
          <p class="mt-2 text-sm text-txtSecondary font-medium">
            Longitudinal intelligence for neuro-oncology review
          </p>
          <div class="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-700">
            <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Medical AI Decision-Support Workstation
          </div>
        </div>

        <!-- Login Card -->
        <div class="mt-8 bg-white py-8 px-6 shadow-card hover:shadow-cardHover transition-shadow rounded-2xl border border-borderSubtle sm:px-10">
          <form id="login-form" class="space-y-5">
            
            <div>
              <label for="doctor-id" class="block text-xs font-semibold uppercase tracking-wider text-txtSecondary">
                Doctor ID / Clinician NPI
              </label>
              <div class="mt-1.5 relative rounded-lg shadow-sm">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-txtSecondary">
                  <i data-lucide="user-check" class="w-4 h-4"></i>
                </div>
                <input 
                  type="text" 
                  id="doctor-id" 
                  name="doctorId" 
                  required 
                  value="DR-LIN-8842"
                  class="block w-full pl-10 pr-3 py-2.5 sm:text-sm border border-borderSubtle rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-surfaceBg/50 text-txtPrimary font-medium" 
                  placeholder="e.g. DR-LIN-8842"
                />
              </div>
            </div>

            <div>
              <label for="password" class="block text-xs font-semibold uppercase tracking-wider text-txtSecondary">
                Security Password
              </label>
              <div class="mt-1.5 relative rounded-lg shadow-sm">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-txtSecondary">
                  <i data-lucide="lock" class="w-4 h-4"></i>
                </div>
                <input 
                  type="password" 
                  id="password" 
                  name="password" 
                  required 
                  value="••••••••••••"
                  class="block w-full pl-10 pr-3 py-2.5 sm:text-sm border border-borderSubtle rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-surfaceBg/50 text-txtPrimary font-medium" 
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <input 
                  id="remember-me" 
                  name="remember-me" 
                  type="checkbox" 
                  checked
                  class="h-4 w-4 text-brand-600 focus:ring-brand-500 border-borderSubtle rounded"
                />
                <label for="remember-me" class="ml-2 block text-xs text-txtSecondary font-medium">
                  Remember credentials
                </label>
              </div>

              <div class="text-xs">
                <span class="text-brand-600 font-medium">Demo Mode</span>
              </div>
            </div>

            <!-- Sign In Button -->
            <div>
              <button 
                type="submit" 
                id="btn-login-submit"
                class="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
              >
                <span>SIGN IN TO WORKSTATION</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>

            <!-- One-Click Quick Demo Access -->
            <div class="pt-2 border-t border-borderSubtle">
              <button 
                type="button" 
                id="btn-quick-demo"
                class="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold text-tealAccent-600 bg-tealAccent-50 hover:bg-tealAccent-100 border border-tealAccent-100 transition-colors"
              >
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                <span>Quick Demo Access (Dr. Sarah Lin)</span>
              </button>
            </div>

          </form>

          <!-- Medical Disclaimer Notice -->
          <div class="mt-6 pt-4 border-t border-borderSubtle text-center">
            <p class="text-[11px] text-txtSecondary leading-relaxed">
              <strong>Medical Disclaimer:</strong> For clinician review and decision support only. AI-assisted outputs require physician verification before clinical decision making.
            </p>
          </div>

        </div>

        <p class="mt-6 text-center text-xs text-txtSecondary">
          NEUROTRACK Workstation v2.4 • Hackathon Prototype
        </p>

      </div>
    </div>
  `;
}
