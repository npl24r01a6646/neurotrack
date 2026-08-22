// NEUROTRACK - Radiology Reports & Document Comparison Component (Required & Visible)

export function renderRadiologyReportSection(reportsData, patient) {
  const p = patient || {};
  const rep = reportsData || p.reports || {
    previous: {
      date: "20 May 2026",
      radiologist: "Dr. Harold Vance, MD",
      studyType: "MRI Brain with Contrast (3.0T)",
      filename: "RAD_REPORT_20260520.pdf",
      findings: [
        "Enhancing lesion identified in right frontotemporal subcortex (4.8 × 4.1 cm, ~23.7 cm³).",
        "Moderate surrounding T2/FLAIR vasogenic edema extending into anterior temporal pole.",
        "Subfalcine midline shift of 3.2 mm to the left.",
        "No definite new satellite or distant enhancing lesions."
      ],
      impression: "1. Post-radiation enhancing mass in right frontotemporal glioblastoma.\n2. Moderate perilesional edema with 3.2mm midline displacement."
    },
    current: {
      date: "22 Aug 2026",
      radiologist: "Dr. Priya Patel, MD",
      studyType: "MRI Brain with Contrast (3.0T)",
      filename: "RAD_REPORT_20260822.pdf",
      findings: [
        "Reduced enhancing lesion in right frontotemporal region (4.3 × 3.6 cm, ~17.4 cm³).",
        "Mild surrounding perilesional edema, noticeably improved from previous scan.",
        "Resolution of prior 3.2 mm subfalcine midline shift (now < 1.0 mm).",
        "No new intra-axial or leptomeningeal enhancing foci detected."
      ],
      impression: "1. Interval decrease in size and enhancement of right frontotemporal glioma (-26.6% volume reduction).\n2. Decreased perilesional edema and resolved mass effect."
    }
  };

  const importantFindings = p.importantFindings || [
    { parameter: "Lesion Size", previous: "4.8 × 4.1 cm (23.7 cm³)", current: "4.3 × 3.6 cm (17.4 cm³)", change: "Decreased (-26.6%)", status: "improved" },
    { parameter: "Surrounding Edema", previous: "Moderate FLAIR", current: "Mild residual halo", change: "Decreased", status: "improved" },
    { parameter: "Enhancement", previous: "Thick irregular rim", current: "Thinning rim", change: "Reduced", status: "improved" },
    { parameter: "New Lesions", previous: "None", current: "None", change: "Stable", status: "stable" },
    { parameter: "Mass Effect", previous: "3.2 mm midline shift", current: "< 1.0 mm", change: "Resolved", status: "improved" }
  ];

  return `
    <div class="bg-white rounded-2xl border border-borderSubtle shadow-card p-6 mb-8" id="radiology-reports-section">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-borderSubtle">
        <div>
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
              05
            </div>
            <h2 class="text-lg font-bold text-txtPrimary tracking-tight">RADIOLOGY REPORTS</h2>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-success-50 text-success-700 border border-success-200">
              Comparative Analysis
            </span>
          </div>
          <p class="text-xs text-txtSecondary mt-1">
            Side-by-side formal radiology narratives with automated natural language key findings extraction.
          </p>
        </div>

        <!-- Report Upload Trigger Button -->
        <div class="flex items-center gap-2">
          <button 
            id="btn-open-report-upload"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors flex items-center gap-1.5"
          >
            <i data-lucide="upload" class="w-3.5 h-3.5"></i>
            <span>Upload New Report Document</span>
          </button>
          
          <button 
            id="btn-open-full-report"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold text-txtSecondary hover:text-txtPrimary bg-white hover:bg-surfaceBg border border-borderSubtle transition-colors flex items-center gap-1.5"
          >
            <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
            <span>Open Full Reports Modal</span>
          </button>
        </div>
      </div>

      <!-- Important Findings Highlight Bar -->
      <div class="mt-5 p-4 rounded-xl bg-brand-50/40 border border-brand-100">
        <div class="flex items-center gap-2 mb-2.5 text-xs font-bold text-brand-800 uppercase tracking-wide">
          <i data-lucide="zap" class="w-3.5 h-3.5 text-brand-600"></i>
          <span>IMPORTANT CLINICAL FINDINGS (INTERVAL DELTA)</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          ${importantFindings.map(item => `
            <div class="bg-white p-2.5 rounded-lg border border-borderSubtle shadow-sm flex flex-col justify-between">
              <span class="text-[11px] text-txtSecondary font-semibold">${item.parameter}</span>
              <div class="mt-1 flex items-baseline justify-between gap-1">
                <span class="text-xs font-bold text-txtPrimary">${item.change}</span>
                <span class="w-2 h-2 rounded-full ${item.status === 'improved' ? 'bg-success-500' : (item.status === 'worsened' ? 'bg-critical-500' : 'bg-brand-500')}"></span>
              </div>
              <div class="text-[10px] font-mono text-txtSecondary mt-0.5 truncate" title="${item.current}">
                ${item.current}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Two-Column Side-by-Side Report Comparison -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        <!-- LEFT: PREVIOUS RADIOLOGY REPORT -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
              <span class="font-bold text-sm text-txtPrimary">PREVIOUS REPORT</span>
            </div>
            <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
              ${rep.previous.date}
            </span>
          </div>

          <div class="mt-3 space-y-2 text-xs text-txtSecondary">
            <div><strong>Radiologist:</strong> ${rep.previous.radiologist}</div>
            <div><strong>Exam:</strong> ${rep.previous.studyType}</div>
            <div><strong>File:</strong> <span class="font-mono text-txtPrimary">${rep.previous.filename}</span></div>
          </div>

          <!-- Structured Findings List -->
          <div class="mt-4 pt-3 border-t border-borderSubtle">
            <h4 class="text-xs font-bold uppercase tracking-wider text-txtPrimary mb-2">Key Findings:</h4>
            <ul class="space-y-2 text-xs text-txtSecondary">
              ${rep.previous.findings.map(f => `
                <li class="flex items-start gap-2">
                  <span class="text-purple-500 font-bold mt-0.5">•</span>
                  <span>${f}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Impression -->
          <div class="mt-4 pt-3 border-t border-borderSubtle bg-white p-3 rounded-lg border border-borderSubtle">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-txtPrimary mb-1">Radiology Impression:</h4>
            <p class="text-xs text-txtSecondary whitespace-pre-line font-mono text-[11px] leading-relaxed">
              ${rep.previous.impression}
            </p>
          </div>
        </div>

        <!-- RIGHT: CURRENT RADIOLOGY REPORT -->
        <div class="flex flex-col bg-surfaceBg/40 rounded-xl border border-borderSubtle p-5">
          <div class="flex items-center justify-between pb-3 border-b border-borderSubtle">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-500"></span>
              <span class="font-bold text-sm text-txtPrimary">CURRENT REPORT</span>
            </div>
            <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200">
              ${rep.current.date}
            </span>
          </div>

          <div class="mt-3 space-y-2 text-xs text-txtSecondary">
            <div><strong>Radiologist:</strong> ${rep.current.radiologist}</div>
            <div><strong>Exam:</strong> ${rep.current.studyType}</div>
            <div><strong>File:</strong> <span class="font-mono text-brand-600 font-semibold">${rep.current.filename}</span></div>
          </div>

          <!-- Structured Findings List -->
          <div class="mt-4 pt-3 border-t border-borderSubtle">
            <h4 class="text-xs font-bold uppercase tracking-wider text-txtPrimary mb-2">Key Findings:</h4>
            <ul class="space-y-2 text-xs text-txtSecondary">
              ${rep.current.findings.map(f => `
                <li class="flex items-start gap-2">
                  <span class="text-brand-500 font-bold mt-0.5">•</span>
                  <span>${f}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Impression -->
          <div class="mt-4 pt-3 border-t border-borderSubtle bg-white p-3 rounded-lg border border-borderSubtle">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-txtPrimary mb-1">Radiology Impression:</h4>
            <p class="text-xs text-txtSecondary whitespace-pre-line font-mono text-[11px] leading-relaxed">
              ${rep.current.impression}
            </p>
          </div>
        </div>

      </div>

    </div>
  `;
}
