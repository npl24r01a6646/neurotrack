// NEUROTRACK - Doctor Worklist & Patient Search Screen
import { formatPercentDelta, getDeltaBadgeClass, getPriorityBadge } from '../utils/formatters.js';

export function renderWorklistView(patients, searchQuery, activeFilter) {
  // Filter logic
  const filteredPatients = patients.filter(patient => {
    // Search match
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      patient.name.toLowerCase().includes(q) ||
      patient.id.toLowerCase().includes(q) ||
      patient.diagnosis.toLowerCase().includes(q) ||
      patient.location.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    // Category filter match
    if (activeFilter === 'all') return true;
    if (activeFilter === 'needs_review') return patient.status === 'Needs Review' || patient.priority === 'red' || patient.priority === 'amber';
    if (activeFilter === 'recent_mri') return patient.latestMriDate.includes('Aug 2026') || patient.latestMriDate.includes('Jul 2026');
    if (activeFilter === 'stable') return patient.status === 'Stable' || patient.metrics.volumeChangePercent > -5 && patient.metrics.volumeChangePercent < 5;
    if (activeFilter === 'follow_up') return patient.status === 'Needs Review' || patient.status === 'Stable';
    if (activeFilter === 'incomplete') return patient.status === 'Incomplete Data' || patient.recordCompleteness.some(r => !r.complete);

    return true;
  });

  const filterCounts = {
    all: patients.length,
    needs_review: patients.filter(p => p.status === 'Needs Review' || p.priority === 'red' || p.priority === 'amber').length,
    recent_mri: patients.filter(p => p.latestMriDate.includes('Aug 2026') || p.latestMriDate.includes('Jul 2026')).length,
    stable: patients.filter(p => p.status === 'Stable').length,
    follow_up: patients.filter(p => p.status === 'Needs Review' || p.status === 'Stable').length,
    incomplete: patients.filter(p => p.status === 'Incomplete Data' || p.recordCompleteness.some(r => !r.complete)).length
  };

  return `
    <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <!-- Top Title & Stats Banner -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-3">
            <h1 class="text-2xl font-bold tracking-tight text-txtPrimary">Clinical Review Workspace</h1>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              ${filteredPatients.length} Cases Loaded
            </span>
          </div>
          <p class="text-sm text-txtSecondary mt-1">
            Longitudinal neuro-oncology cohort for automated interval change detection and multi-modal review.
          </p>
        </div>

        <!-- Cohort Summary Stats -->
        <div class="flex items-center gap-3">
          <div class="bg-white px-4 py-2 rounded-xl border border-borderSubtle shadow-sm flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-warning-50 text-warning-600 flex items-center justify-center">
              <i data-lucide="alert-circle" class="w-4 h-4"></i>
            </div>
            <div>
              <div class="text-xs text-txtSecondary font-medium">Pending Review</div>
              <div class="text-sm font-bold text-txtPrimary">${filterCounts.needs_review} Cases</div>
            </div>
          </div>

          <div class="bg-white px-4 py-2 rounded-xl border border-borderSubtle shadow-sm flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-tealAccent-50 text-tealAccent-600 flex items-center justify-center">
              <i data-lucide="sparkles" class="w-4 h-4"></i>
            </div>
            <div>
              <div class="text-xs text-txtSecondary font-medium">AI Intelligence</div>
              <div class="text-sm font-bold text-txtPrimary">Active</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Synthetic Demo Records Notification -->
      <div class="mt-4 p-3 rounded-xl bg-brand-50/70 border border-brand-200/80 flex items-center justify-between">
        <div class="flex items-center gap-2.5 text-xs text-brand-700">
          <i data-lucide="info" class="w-4 h-4 flex-shrink-0 text-brand-600"></i>
          <span><strong>Fictional Demo Records:</strong> Synthetic patient cohort designed for longitudinal brain tumor comparison demo. Final decisions require clinician sign-off.</span>
        </div>
        <span class="text-[11px] font-mono text-brand-600 bg-white px-2 py-0.5 rounded border border-brand-200">
          WHO Grade II–IV
        </span>
      </div>

      <!-- Search & Filters Toolbar -->
      <div class="mt-6 space-y-4">
        
        <!-- Large Search Bar -->
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-txtSecondary">
            <i data-lucide="search" class="w-5 h-5"></i>
          </div>
          <input 
            type="text" 
            id="worklist-search-input"
            value="${searchQuery || ''}"
            placeholder="Search patient by name, ID or diagnosis (e.g. Arjun, BT-1024, Glioblastoma, Meera)..."
            class="block w-full pl-12 pr-10 py-3.5 bg-white border border-borderSubtle rounded-xl text-sm text-txtPrimary placeholder:text-txtSecondary/70 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 shadow-sm transition-all"
          />
          ${searchQuery ? `
            <button id="btn-clear-search" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-txtSecondary hover:text-txtPrimary">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          ` : ''}
        </div>

        <!-- Filter Chips -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${[
            { id: 'all', label: 'All Cases', count: filterCounts.all },
            { id: 'needs_review', label: 'Needs Review', count: filterCounts.needs_review, badgeColor: 'bg-warning-500 text-white' },
            { id: 'recent_mri', label: 'Recent MRI', count: filterCounts.recent_mri },
            { id: 'stable', label: 'Stable', count: filterCounts.stable },
            { id: 'follow_up', label: 'Follow-up', count: filterCounts.follow_up },
            { id: 'incomplete', label: 'Incomplete Data', count: filterCounts.incomplete, badgeColor: 'bg-critical-500 text-white' },
          ].map(filter => `
            <button 
              data-filter="${filter.id}"
              class="btn-filter-tab inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === filter.id 
                  ? 'bg-brand-600 text-white shadow-sm' 
                  : 'bg-white text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg border border-borderSubtle'
              }"
            >
              <span>${filter.label}</span>
              <span class="px-1.5 py-0.2 rounded-full text-[10px] ${
                activeFilter === filter.id ? 'bg-white/25 text-white' : 'bg-surfaceBg text-txtSecondary border border-borderSubtle'
              }">
                ${filter.count}
              </span>
            </button>
          `).join('')}
        </div>

      </div>

      <!-- Patients Table -->
      <div class="mt-6 bg-white border border-borderSubtle rounded-2xl shadow-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-borderSubtle text-left text-xs">
            <thead class="bg-surfaceBg/60 text-txtSecondary font-semibold uppercase tracking-wider">
              <tr>
                <th scope="col" class="py-3.5 pl-6 pr-3">Patient</th>
                <th scope="col" class="px-3 py-3.5">Patient ID</th>
                <th scope="col" class="px-3 py-3.5">Diagnosis & Location</th>
                <th scope="col" class="px-3 py-3.5">Latest MRI</th>
                <th scope="col" class="px-3 py-3.5">Previous MRI</th>
                <th scope="col" class="px-3 py-3.5">Volumetric Change</th>
                <th scope="col" class="px-3 py-3.5">Review Status</th>
                <th scope="col" class="relative py-3.5 pl-3 pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-borderSubtle bg-white">
              ${filteredPatients.length === 0 ? `
                <tr>
                  <td colspan="8" class="text-center py-12 text-txtSecondary">
                    <div class="max-w-xs mx-auto space-y-2">
                      <i data-lucide="search-x" class="w-8 h-8 mx-auto text-txtSecondary/50"></i>
                      <p class="font-semibold text-txtPrimary">No matching patient records</p>
                      <p class="text-xs">Try searching for "Arjun", "Glioblastoma", or clearing filters.</p>
                    </div>
                  </td>
                </tr>
              ` : filteredPatients.map(patient => {
                const delta = patient.metrics.volumeChangePercent;
                const deltaClass = getDeltaBadgeClass(delta);
                const priority = getPriorityBadge(patient.priority);

                return `
                  <tr class="hover:bg-brand-50/30 transition-colors group cursor-pointer" data-patient-id="${patient.id}">
                    
                    <!-- Patient Name & Details -->
                    <td class="py-4 pl-6 pr-3 whitespace-nowrap">
                      <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-xl bg-brand-100/70 border border-brand-200 flex items-center justify-center font-bold text-brand-700 text-xs">
                          ${patient.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div class="font-bold text-txtPrimary group-hover:text-brand-600 transition-colors text-sm">
                            ${patient.name}
                          </div>
                          <div class="text-[11px] text-txtSecondary">
                            ${patient.age}y • ${patient.gender}
                          </div>
                        </div>
                      </div>
                    </td>

                    <!-- Patient ID -->
                    <td class="px-3 py-4 whitespace-nowrap font-mono text-xs font-semibold text-txtPrimary">
                      <span class="px-2 py-0.5 rounded bg-surfaceBg border border-borderSubtle">
                        ${patient.id}
                      </span>
                    </td>

                    <!-- Diagnosis & Location -->
                    <td class="px-3 py-4 whitespace-nowrap">
                      <div class="font-semibold text-txtPrimary text-xs">${patient.diagnosis}</div>
                      <div class="text-[11px] text-txtSecondary flex items-center gap-1 mt-0.5">
                        <i data-lucide="map-pin" class="w-3 h-3 text-txtSecondary/70"></i>
                        <span>${patient.location}</span>
                      </div>
                    </td>

                    <!-- Latest MRI -->
                    <td class="px-3 py-4 whitespace-nowrap">
                      <div class="font-semibold text-txtPrimary">${patient.latestMriDate}</div>
                      <div class="text-[11px] text-txtSecondary font-mono">${patient.metrics.currentVolume} cm³</div>
                    </td>

                    <!-- Previous MRI -->
                    <td class="px-3 py-4 whitespace-nowrap">
                      <div class="font-semibold text-txtPrimary">${patient.previousMriDate}</div>
                      <div class="text-[11px] text-txtSecondary font-mono">${patient.metrics.previousVolume} cm³</div>
                    </td>

                    <!-- Longitudinal Change Indicator -->
                    <td class="px-3 py-4 whitespace-nowrap">
                      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono ${deltaClass}">
                        ${formatPercentDelta(delta)}
                      </span>
                    </td>

                    <!-- Review Status & Priority -->
                    <td class="px-3 py-4 whitespace-nowrap">
                      <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${priority.bg} ${priority.text} border ${priority.border}">
                        <span class="w-2 h-2 rounded-full ${priority.dot} ${patient.priority === 'red' ? 'animate-ping' : ''}"></span>
                        <span>${patient.reviewStatus}</span>
                      </div>
                    </td>

                    <!-- Action Button -->
                    <td class="py-4 pl-3 pr-6 whitespace-nowrap text-right">
                      <button 
                        data-open-patient="${patient.id}"
                        class="btn-open-patient inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all group-hover:scale-105"
                      >
                        <span>Open Clinical Review</span>
                        <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                      </button>
                    </td>

                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;
}
