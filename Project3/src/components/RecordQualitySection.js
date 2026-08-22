// NEUROTRACK - Record Completeness & Scan Quality Comparability Component

export function renderRecordQualitySection(patient) {
  const p = patient || {};
  const completeness = p.recordCompleteness || [];
  const quality = p.scanQuality || {
    currentScanner: "3.0T Siemens Prisma",
    previousScanner: "3.0T Siemens Prisma",
    protocolMatch: "Matched (1.0mm 3D T1-Gd + FLAIR)",
    sliceThickness: "1.0 mm",
    motionArtifact: "Minimal / Diagnostic Quality",
    comparabilityIndex: "98% (High Comparability)",
    notes: "Acquisition parameters strictly aligned with previous exam protocol."
  };

  const hasIncomplete = completeness.some(c => !c.complete);
  const isMeera = p.id === 'BT-1031';

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              10
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">DATA INTEGRITY & SCAN COMPARABILITY</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              Audit Checklist
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Verification of longitudinal record completeness, sequence comparability, and scanner field-strength matching.
          </p>
        </div>

        <span class="px-3 py-1 rounded-full text-xs font-bold ${
          hasIncomplete || isMeera 
            ? 'bg-warning-50 text-warning-700 border border-warning-200' 
            : 'bg-success-50 text-success-700 border border-success-200'
        }">
          ${hasIncomplete ? '⚠ Incomplete Items Flagged' : '✓ Full Diagnostic Protocol Match'}
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        <!-- 1. RECORD COMPLETENESS -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <i data-lucide="clipboard-check" class="w-4 h-4 text-brand-600"></i>
              <h3 class="font-bold text-sm text-txtPrimary">RECORD COMPLETENESS</h3>
            </div>
            <span class="text-[11px] font-mono text-txtSecondary">
              ${completeness.filter(c => c.complete).length}/${completeness.length} Checked
            </span>
          </div>

          <div class="mt-4 space-y-2 text-xs">
            ${completeness.map(item => `
              <div class="flex items-center justify-between p-2.5 rounded-lg bg-white border ${item.complete ? 'border-borderSubtle' : 'border-warning-300 bg-warning-50/30'}">
                <span class="font-medium ${item.complete ? 'text-txtPrimary' : 'text-warning-900'}">${item.name}</span>
                <span class="inline-flex items-center gap-1 font-bold text-[11px] ${item.complete ? 'text-success-600' : 'text-warning-600'}">
                  ${item.complete ? '✓ Verified' : '⚠ Missing / Pending'}
                </span>
              </div>
            `).join('')}

            ${hasIncomplete ? `
              <div class="p-3 rounded-lg bg-warning-50 border border-warning-200 text-[11px] text-warning-800 flex items-start gap-2 mt-3">
                <i data-lucide="alert-circle" class="w-4 h-4 text-warning-600 flex-shrink-0 mt-0.5"></i>
                <div>
                  <strong>Notice:</strong> Longitudinal interpretation may be incomplete until all flagged historical records are synchronized.
                </div>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- 2. SCAN QUALITY & COMPARABILITY -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <i data-lucide="sliders" class="w-4 h-4 text-tealAccent-600"></i>
              <h3 class="font-bold text-sm text-txtPrimary">SCAN QUALITY & COMPARABILITY</h3>
            </div>
            <span class="text-[11px] font-mono font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
              ${quality.comparabilityIndex}
            </span>
          </div>

          <div class="mt-4 space-y-2.5 text-xs">
            <div class="p-2.5 bg-white rounded-lg border border-borderSubtle flex justify-between">
              <span class="text-txtSecondary font-medium">Prior Scanner:</span>
              <span class="font-semibold text-txtPrimary font-mono">${quality.previousScanner}</span>
            </div>

            <div class="p-2.5 bg-white rounded-lg border border-borderSubtle flex justify-between">
              <span class="text-txtSecondary font-medium">Current Scanner:</span>
              <span class="font-semibold text-txtPrimary font-mono">${quality.currentScanner}</span>
            </div>

            <div class="p-2.5 bg-white rounded-lg border border-borderSubtle flex justify-between">
              <span class="text-txtSecondary font-medium">Sequence Alignment:</span>
              <span class="font-semibold text-txtPrimary">${quality.protocolMatch}</span>
            </div>

            <div class="p-2.5 bg-white rounded-lg border border-borderSubtle flex justify-between">
              <span class="text-txtSecondary font-medium">Slice Thickness:</span>
              <span class="font-semibold text-txtPrimary font-mono">${quality.sliceThickness}</span>
            </div>

            <div class="p-3 rounded-lg ${isMeera ? 'bg-critical-50 border border-critical-200 text-critical-800' : 'bg-brand-50/50 border border-brand-100 text-brand-900'} text-[11px] mt-3">
              <strong>Quality Note:</strong> ${quality.notes}
              ${isMeera ? `<div class="mt-1 font-bold text-critical-700">⚠ Comparison may be affected by 1.5T to 3.0T protocol shift.</div>` : ''}
            </div>
          </div>
        </div>

      </div>

    </div>
  `;
}
