// NEUROTRACK - Workspace Header Component
import { getPriorityBadge } from '../utils/formatters.js';

export function renderWorkspaceHeader(patient, isPreviousReplay = false) {
  if (!patient) return '';

  const priority = getPriorityBadge(patient.priority);
  const isFinalized = patient.status === 'Completed' || patient.reviewStatus === 'REVIEW COMPLETED';

  return `
    <div class="bg-white border-b border-borderSubtle shadow-sm">
      
      <!-- Previous Visit Replay Alert Banner (if active) -->
      ${isPreviousReplay ? `
        <div class="bg-gradient-to-r from-purple-900 via-indigo-900 to-darkSidebar text-white px-4 py-2.5 flex items-center justify-between shadow-md">
          <div class="flex items-center gap-3">
            <span class="px-2 py-0.5 rounded bg-purple-500/30 border border-purple-400/40 text-[11px] font-bold tracking-wider uppercase">
              Historical Replay Mode
            </span>
            <span class="text-xs sm:text-sm font-medium">
              Viewing Historical Baseline Snapshot: <strong>${patient.previousMriDate}</strong> (Previous Study)
            </span>
          </div>
          <button id="btn-exit-replay" class="px-3 py-1 rounded-lg bg-white text-darkSidebar hover:bg-gray-100 text-xs font-bold transition-colors flex items-center gap-1.5">
            <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
            <span>Return to Current Visit</span>
          </button>
        </div>
      ` : ''}

      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <!-- Left: Patient Identity & Demographics -->
          <div class="flex items-start sm:items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center font-black text-base shadow-md">
              ${patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <h1 class="text-xl sm:text-2xl font-extrabold text-txtPrimary tracking-tight">
                  ${patient.name}
                </h1>
                <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-surfaceBg border border-borderSubtle text-txtPrimary">
                  ${patient.id}
                </span>
                
                <!-- Review Status Badge -->
                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  isFinalized 
                    ? 'bg-success-50 text-success-600 border border-success-200' 
                    : `${priority.bg} ${priority.text} border ${priority.border}`
                }">
                  <span class="w-2 h-2 rounded-full ${isFinalized ? 'bg-success-500' : priority.dot}"></span>
                  <span>${isFinalized ? 'REVIEW COMPLETED' : patient.reviewStatus}</span>
                </div>

                <!-- Priority Badge -->
                <span class="px-2 py-0.5 rounded text-[11px] font-semibold ${priority.bg} ${priority.text} border ${priority.border}">
                  ${priority.label}
                </span>
              </div>

              <!-- Metadata Line -->
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-txtSecondary">
                <span><strong>Diagnosis:</strong> ${patient.diagnosis}</span>
                <span class="text-gray-300">•</span>
                <span><strong>Location:</strong> ${patient.location}</span>
                <span class="text-gray-300">•</span>
                <span>${patient.age} years old (${patient.gender})</span>
              </div>
            </div>
          </div>

          <!-- Right: Longitudinal Dates & Actions Toolbar -->
          <div class="flex flex-wrap items-center gap-3">
            
            <!-- Dates Block -->
            <div class="bg-surfaceBg/80 px-3.5 py-2 rounded-xl border border-borderSubtle text-xs flex items-center gap-4">
              <div>
                <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Previous MRI</span>
                <span class="font-bold text-txtPrimary">${patient.previousMriDate}</span>
              </div>
              <i data-lucide="arrow-right" class="w-4 h-4 text-brand-500"></i>
              <div>
                <span class="text-txtSecondary block text-[10px] uppercase font-semibold">Current MRI</span>
                <span class="font-bold text-brand-600">${patient.latestMriDate}</span>
              </div>
            </div>

            <!-- Replay Button -->
            ${!isPreviousReplay ? `
              <button 
                id="btn-toggle-replay" 
                class="px-3 py-2 rounded-xl text-xs font-semibold text-txtSecondary hover:text-txtPrimary bg-white hover:bg-surfaceBg border border-borderSubtle shadow-sm transition-all flex items-center gap-1.5"
                title="Review previous visit state side-by-side"
              >
                <i data-lucide="history" class="w-4 h-4 text-purple-600"></i>
                <span>View Previous Visit Replay</span>
              </button>
            ` : ''}

            <!-- Switch Patient / Worklist -->
            <button 
              id="btn-back-worklist" 
              class="px-3 py-2 rounded-xl text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors flex items-center gap-1.5"
            >
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
              <span>Patient Worklist</span>
            </button>

          </div>

        </div>
      </div>
    </div>
  `;
}
