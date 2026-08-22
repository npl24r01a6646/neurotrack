// NEUROTRACK - Doctor Decision History & Current Clinical Note Component

export function renderDoctorDecisionSection(patient) {
  const p = patient || {};
  const previousDecisions = p.doctorDecisions || [];

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              09
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">DOCTOR DECISION & CLINICAL TRAJECTORY</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              Physician Decision Record
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Historical clinician observations and active management plan for the current longitudinal encounter.
          </p>
        </div>

        <span class="text-xs font-mono text-txtSecondary bg-surfaceBg px-3 py-1.5 rounded-lg border border-borderSubtle">
          Clinician: <strong>Dr. Sarah Lin, MD</strong>
        </span>
      </div>

      <!-- Two Columns: Previous Doctor Decision (Left) vs Current Visit Decision & Notes (Right) -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        <!-- LEFT: PREVIOUS VISIT DECISION (20 May 2026) -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
              <h3 class="font-bold text-sm text-txtPrimary">PREVIOUS VISIT DECISION</h3>
            </div>
            <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
              ${p.previousMriDate || '20 May 2026'}
            </span>
          </div>

          <div class="mt-4 space-y-3 text-xs">
            
            <div class="p-3 bg-white rounded-lg border border-borderSubtle">
              <span class="text-[10px] uppercase font-bold text-txtSecondary block">MRI Finding:</span>
              <span class="font-mono font-semibold text-txtPrimary">${p.metrics?.previousVolume || 23.7} cm³ tumor volume, moderate edema, 3.2mm shift</span>
            </div>

            <div class="p-3 bg-white rounded-lg border border-borderSubtle">
              <span class="text-[10px] uppercase font-bold text-txtSecondary block">Doctor Observation:</span>
              <p class="text-txtSecondary mt-0.5">
                ${previousDecisions[0]?.observation || 'Patient neurologically stable, Karnofsky Performance Scale 80. Mild left arm weakness improving.'}
              </p>
            </div>

            <div class="p-3 bg-purple-50/60 rounded-lg border border-purple-200">
              <span class="text-[10px] uppercase font-bold text-purple-800 block">Doctor Decision & Plan:</span>
              <p class="text-purple-900 font-semibold mt-0.5">
                ${previousDecisions[0]?.decision || 'Continue adjuvant Temozolomide Cycle 3 & 4. Taper dexamethasone to 1mg daily. Re-scan in 3 months.'}
              </p>
            </div>

            <div class="p-3 bg-white rounded-lg border border-borderSubtle">
              <span class="text-[10px] uppercase font-bold text-txtSecondary block">Active Prescription at that time:</span>
              <span class="font-mono text-txtPrimary font-medium">Temozolomide 280mg + Keppra 500mg + Dexamethasone 1.0mg</span>
            </div>

          </div>
        </div>

        <!-- RIGHT: CURRENT VISIT DECISION & NOTES (22 Aug 2026) -->
        <div class="flex flex-col bg-white rounded-xl border border-brand-200 p-5 shadow-sm">
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-500"></span>
              <h3 class="font-bold text-sm text-txtPrimary">CURRENT VISIT CLINICAL EVALUATION</h3>
            </div>
            <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200">
              ${p.latestMriDate || '22 Aug 2026'}
            </span>
          </div>

          <div class="mt-4 space-y-4 text-xs">
            
            <!-- MRI Quantitative Snapshot -->
            <div class="p-3 bg-brand-50/50 rounded-lg border border-brand-100 flex items-center justify-between">
              <div>
                <span class="text-[10px] uppercase font-bold text-brand-800 block">Current MRI Measurement:</span>
                <span class="font-mono font-bold text-brand-600">${p.metrics?.currentVolume || 17.4} cm³ (↓ 26.6% response)</span>
              </div>
              <span class="px-2 py-0.5 rounded bg-success-50 text-success-700 border border-success-200 font-semibold text-[11px]">
                Decompressed
              </span>
            </div>

            <!-- Doctor Observation Textarea -->
            <div>
              <label for="doctor-clinical-notes" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
                Clinical Observation & Neurological Examination:
              </label>
              <textarea 
                id="doctor-clinical-notes" 
                rows="3"
                class="w-full px-3 py-2 rounded-lg border border-borderSubtle bg-surfaceBg/30 text-txtPrimary text-xs focus:ring-2 focus:ring-brand-500 focus:border-brand-500 leading-relaxed font-medium"
                placeholder="Enter neurological exam, functional status (KPS), symptom resolution..."
              >${p.currentDoctorNotes || 'Patient presents for Cycle 4 post-treatment review. Neurologically stable, KPS 90. Left upper extremity weakness resolved. No seizure activity reported. MRI shows notable 26.6% volumetric tumor regression with reduced mass effect.'}</textarea>
            </div>

            <!-- Recommended Action Dropdown -->
            <div>
              <label for="doctor-action-select" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
                Clinical Management Action:
              </label>
              <select id="doctor-action-select" class="w-full px-3 py-2 rounded-lg border border-borderSubtle bg-white text-txtPrimary text-xs font-semibold focus:ring-2 focus:ring-brand-500">
                <option value="continue_tmz">Continue Adjuvant Temozolomide (Cycle 5/6) + Steroid Weaning</option>
                <option value="modify_chemo">Modify Chemotherapy Regimen / Consider Second-Line</option>
                <option value="order_mri">Order Early Follow-up MRI in 8 Weeks</option>
                <option value="tumor_board">Refer to Multidisciplinary Neuro-Oncology Tumor Board</option>
                <option value="observation">Transition to Surveillance Imaging Schedule</option>
              </select>
            </div>

            <!-- Decision Note Textarea -->
            <div>
              <label for="doctor-decision-text" class="block font-semibold text-txtPrimary uppercase tracking-wider text-[11px] mb-1">
                Final Physician Decision Note:
              </label>
              <input 
                type="text" 
                id="doctor-decision-text" 
                value="${p.currentDoctorDecision || 'Continue adjuvant TMZ (Cycle 5/6). Continue steroid taper to 0.5mg. Schedule next follow-up MRI in 10-12 weeks.'}"
                class="w-full px-3 py-2 rounded-lg border border-borderSubtle bg-surfaceBg/30 text-txtPrimary text-xs font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <!-- Save Notes Button -->
            <div class="flex items-center justify-between pt-2">
              <span class="text-[11px] text-txtSecondary font-mono">Digital Signature: Dr. Sarah Lin, MD</span>
              <button 
                id="btn-save-doctor-notes"
                class="px-3.5 py-1.5 rounded-lg text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors flex items-center gap-1"
              >
                <i data-lucide="save" class="w-3.5 h-3.5"></i>
                <span>Update Clinical Note</span>
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  `;
}
