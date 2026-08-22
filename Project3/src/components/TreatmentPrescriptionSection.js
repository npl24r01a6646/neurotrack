// NEUROTRACK - Treatment History & Prescription History Component

export function renderTreatmentPrescriptionSection(patient) {
  const p = patient || {};
  const treatments = p.treatments || [];
  const prescriptions = p.prescriptions || [];

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              08
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">TREATMENT & PRESCRIPTION HISTORY</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              Longitudinal Regimen
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Chronological log of neuro-surgical procedures, radiation oncology, systemic chemotherapy, and active supportive medications.
          </p>
        </div>

        <!-- Add Prescription Trigger -->
        <button 
          id="btn-open-add-prescription"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all hover:scale-105"
        >
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>Add New Prescription</span>
        </button>
      </div>

      <!-- Two-Column Grid: Treatment History (Left) vs Prescription History (Right) -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        <!-- 1. TREATMENT HISTORY COLUMN -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center">
                <i data-lucide="zap" class="w-3.5 h-3.5"></i>
              </div>
              <h3 class="font-bold text-sm text-txtPrimary">TREATMENT HISTORY</h3>
            </div>
            <span class="text-[11px] text-txtSecondary font-medium">${treatments.length} Recorded Events</span>
          </div>

          <div class="mt-4 space-y-3">
            ${treatments.map((tx, idx) => `
              <div class="bg-white p-3.5 rounded-xl border border-borderSubtle shadow-2xs hover:border-purple-200 transition-colors">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                    ${tx.date}
                  </span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-surfaceBg text-txtSecondary border border-borderSubtle uppercase">
                    ${tx.type}
                  </span>
                </div>
                <div class="font-bold text-xs text-txtPrimary mt-1.5">${tx.name}</div>
                <p class="text-[11px] text-txtSecondary mt-1 leading-relaxed">${tx.notes}</p>
              </div>
            `).join('')}
          </div>

        </div>

        <!-- 2. PRESCRIPTION HISTORY COLUMN -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-md bg-tealAccent-100 text-tealAccent-700 flex items-center justify-center">
                <i data-lucide="pill" class="w-3.5 h-3.5"></i>
              </div>
              <h3 class="font-bold text-sm text-txtPrimary">PRESCRIPTION HISTORY</h3>
            </div>
            <span class="text-[11px] text-tealAccent-700 font-bold bg-tealAccent-50 px-2 py-0.5 rounded-full border border-tealAccent-200">
              ${prescriptions.filter(r => r.active).length} Active Regimens
            </span>
          </div>

          <div class="mt-4 space-y-3">
            ${prescriptions.map((rx) => `
              <div class="bg-white p-3.5 rounded-xl border ${rx.active ? 'border-borderSubtle shadow-2xs' : 'border-borderSubtle/60 opacity-60 bg-surfaceBg/40'}">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-xs ${rx.active ? 'text-txtPrimary' : 'text-txtSecondary line-through'}">
                      ${rx.medicine}
                    </span>
                    <span class="font-mono text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.2 rounded border border-brand-200">
                      ${rx.dosage}
                    </span>
                  </div>

                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    rx.active 
                      ? 'bg-success-50 text-success-700 border border-success-200' 
                      : 'bg-surfaceBg text-txtSecondary border border-borderSubtle'
                  }">
                    ${rx.active ? 'Active' : 'Discontinued / Tapered'}
                  </span>
                </div>

                <div class="grid grid-cols-2 gap-2 mt-2 text-[11px] text-txtSecondary font-medium">
                  <div><strong>Frequency:</strong> ${rx.frequency}</div>
                  <div><strong>Duration:</strong> ${rx.duration}</div>
                </div>

                <div class="mt-2 pt-2 border-t border-borderSubtle/60 flex items-center justify-between text-[10px] text-txtSecondary">
                  <span>Prescriber: <strong>${rx.doctor}</strong> (${rx.date})</span>
                  ${rx.notes ? `<span class="italic truncate max-w-xs text-txtSecondary font-sans" title="${rx.notes}">"${rx.notes}"</span>` : ''}
                </div>
              </div>
            `).join('')}
          </div>

        </div>

      </div>

    </div>
  `;
}
