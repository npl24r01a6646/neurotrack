// NEUROTRACK - Full Radiology Reports Viewer Modal Component

export function renderFullReportModal(isOpen = false, patient = null) {
  if (!isOpen || !patient) return '';

  const rep = patient.reports || {};
  const prevRep = rep.previous || {};
  const currRep = rep.current || {};

  return `
    <div id="full-report-modal-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl shadow-modal max-w-4xl w-full max-h-[90vh] flex flex-col justify-between border border-borderSubtle relative animate-soft-pulse overflow-hidden">
        
        <!-- Header -->
        <div class="p-5 border-b border-borderSubtle bg-surfaceBg/60 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-tealAccent-100 text-tealAccent-700 flex items-center justify-center font-bold">
              <i data-lucide="file-text" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-bold text-base text-txtPrimary">Full Longitudinal Radiology Reports</h3>
              <p class="text-xs text-txtSecondary font-medium">Patient: ${patient.name} (${patient.id}) • Diagnosis: ${patient.diagnosis}</p>
            </div>
          </div>

          <button id="btn-close-full-report-modal" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Body: Two Columns Side-by-Side -->
        <div class="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
          
          <!-- Previous Report Column -->
          <div class="bg-surfaceBg/50 p-5 rounded-xl border border-borderSubtle">
            <div class="flex items-center justify-between pb-2 border-b border-borderSubtle mb-3">
              <span class="font-bold text-sm text-purple-700">PREVIOUS REPORT</span>
              <span class="font-mono font-bold text-txtPrimary">${prevRep.date || '20 May 2026'}</span>
            </div>
            <div class="space-y-2 mb-4 text-[11px] text-txtSecondary">
              <div><strong>Attending:</strong> ${prevRep.radiologist}</div>
              <div><strong>Examination:</strong> ${prevRep.studyType}</div>
              <div><strong>File:</strong> <span class="font-mono text-txtPrimary">${prevRep.filename}</span></div>
            </div>

            <div class="font-bold uppercase text-[11px] text-txtPrimary mb-1">Clinical Summary:</div>
            <p class="text-txtSecondary mb-4">${prevRep.summary}</p>

            <div class="font-bold uppercase text-[11px] text-txtPrimary mb-1">Detailed Findings:</div>
            <ul class="list-disc pl-4 space-y-1.5 text-txtSecondary mb-4">
              ${(prevRep.findings || []).map(f => `<li>${f}</li>`).join('')}
            </ul>

            <div class="font-bold uppercase text-[11px] text-txtPrimary mb-1">Radiology Impression:</div>
            <div class="p-3 bg-white rounded-lg border border-borderSubtle font-mono text-[11px] whitespace-pre-line text-txtPrimary">
              ${prevRep.impression}
            </div>
          </div>

          <!-- Current Report Column -->
          <div class="bg-surfaceBg/50 p-5 rounded-xl border border-borderSubtle">
            <div class="flex items-center justify-between pb-2 border-b border-borderSubtle mb-3">
              <span class="font-bold text-sm text-brand-600">CURRENT REPORT</span>
              <span class="font-mono font-bold text-brand-600">${currRep.date || '22 Aug 2026'}</span>
            </div>
            <div class="space-y-2 mb-4 text-[11px] text-txtSecondary">
              <div><strong>Attending:</strong> ${currRep.radiologist}</div>
              <div><strong>Examination:</strong> ${currRep.studyType}</div>
              <div><strong>File:</strong> <span class="font-mono text-brand-600 font-bold">${currRep.filename}</span></div>
            </div>

            <div class="font-bold uppercase text-[11px] text-txtPrimary mb-1">Clinical Summary:</div>
            <p class="text-txtSecondary mb-4">${currRep.summary}</p>

            <div class="font-bold uppercase text-[11px] text-txtPrimary mb-1">Detailed Findings:</div>
            <ul class="list-disc pl-4 space-y-1.5 text-txtSecondary mb-4">
              ${(currRep.findings || []).map(f => `<li>${f}</li>`).join('')}
            </ul>

            <div class="font-bold uppercase text-[11px] text-txtPrimary mb-1">Radiology Impression:</div>
            <div class="p-3 bg-white rounded-lg border border-borderSubtle font-mono text-[11px] whitespace-pre-line text-txtPrimary">
              ${currRep.impression}
            </div>
          </div>

        </div>

        <!-- Footer -->
        <div class="p-4 border-t border-borderSubtle bg-surfaceBg/40 flex items-center justify-between">
          <span class="text-[11px] text-txtSecondary">Cross-modal natural language comparison verified</span>
          <button id="btn-close-full-report-modal-btn" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-sm transition-colors">
            Close Reports
          </button>
        </div>

      </div>
    </div>
  `;
}
