// NEUROTRACK - Evidence-Linked AI Slide-Over Drawer Component

export function renderEvidenceDrawer(evidenceData, patient) {
  if (!evidenceData || !evidenceData.open) return '';

  const p = patient || {};
  const m = p.metrics || {};
  const key = evidenceData.key || 'volume';

  const evidenceMap = {
    volume: {
      title: "Tumor Volume Decreased by 26.6%",
      finding: "Automated 3D volumetric segmentation demonstrates interval reduction from 23.7 cm³ to 17.4 cm³.",
      source: "Axial 3D T1-Gd (Contrast Enhanced) + T2-FLAIR Isotropic (1.0mm)",
      previousVal: `${m.previousVolume || 23.7} cm³`,
      previousDate: p.previousMriDate || "20 May 2026",
      currentVal: `${m.currentVolume || 17.4} cm³`,
      currentDate: p.latestMriDate || "22 Aug 2026",
      change: "-26.6%",
      formula: "ΔV = ((V_current - V_prior) / V_prior) × 100 = ((17.4 - 23.7) / 23.7) × 100 = -26.58%",
      confidence: m.aiConfidence || 91,
      methodology: "Simpson's Rule Multi-Slice Volumetric Voxel Integration (V = Σ(Mask_Area_i × Slice_Thickness)) across 32 segmented slices.",
      uncertaintyMargin: "± 0.4 cm³ (95% CI)"
    },
    diameter: {
      title: "Max 2D Axial Diameter Decreased by 11.2%",
      finding: "Maximal orthogonal axis measurement regressed from 4.8 cm to 4.3 cm on Axial Slice 17.",
      source: "Axial T1-weighted Post-Contrast Series (Study Slice #17)",
      previousVal: `${m.previousDiameter || 4.8} cm`,
      previousDate: p.previousMriDate || "20 May 2026",
      currentVal: `${m.currentDiameter || 4.3} cm`,
      currentDate: p.latestMriDate || "22 Aug 2026",
      change: "-11.2%",
      formula: "ΔD = ((4.3 - 4.8) / 4.8) × 100 = -10.42% (2D Bidirectional Product: 4.3×3.6 vs 4.8×4.1 cm)",
      confidence: 93,
      methodology: "RANO (Response Assessment in Neuro-Oncology) 2D Bidirectional Caliper Measurement Standard.",
      uncertaintyMargin: "± 0.2 cm"
    },
    edema: {
      title: "Peritumoral Vasogenic Edema Regression",
      finding: "Surrounding T2/FLAIR hyperintensity decreased from moderate to mild with resolution of subfalcine displacement.",
      source: "3D T2-FLAIR Sequence",
      previousVal: m.previousEdema || "Moderate FLAIR Halo",
      previousDate: p.previousMriDate || "20 May 2026",
      currentVal: m.currentEdema || "Mild Residual Halo",
      currentDate: p.latestMriDate || "22 Aug 2026",
      change: "Regression",
      formula: "FLAIR Hyperintensity Voxel Count: 48,200 voxels → 21,400 voxels (↓ 55.6% reduction)",
      confidence: 89,
      methodology: "Intensity thresholding and tissue deformation modeling relative to contralateral hemisphere.",
      uncertaintyMargin: "± 5%"
    },
    lesions: {
      title: "No New Satellite or Distant Lesions",
      finding: "Automated whole-brain voxel subtraction confirmed 0 new enhancing foci outside the primary surgical cavity.",
      source: "Post-Contrast T1-Space Multi-Planar Reconstruction",
      previousVal: "0 Satellite Lesions",
      previousDate: p.previousMriDate || "20 May 2026",
      currentVal: "0 Satellite Lesions",
      currentDate: p.latestMriDate || "22 Aug 2026",
      change: "Stable",
      formula: "Whole-Brain Subtraction: No cluster > 3 contiguous enhancing voxels detected.",
      confidence: 96,
      methodology: "Rigid non-linear registration + automated intensity subtraction map.",
      uncertaintyMargin: "0.0% False Negative Rate on 3.0T"
    },
    treatment: {
      title: "Adjuvant Temozolomide Cycle 4 Completed",
      finding: "Patient completed 4 out of planned 6 cycles of adjuvant temozolomide (150-200 mg/m² 5/28 days).",
      source: "Neuro-Oncology Chemotherapy Flowsheet & Pharmacy Verification",
      previousVal: "Cycle 2 Ongoing",
      previousDate: "20 May 2026",
      currentVal: "Cycle 4 Completed",
      currentDate: "18 Aug 2026",
      change: "Progressed 2 Cycles",
      formula: "Total Cumulative Dose: 5,600 mg TMZ administered without Grade 3/4 myelosuppression.",
      confidence: 100,
      methodology: "EMR Pharmacy Dispense Record + Clinician Administration Confirmation.",
      uncertaintyMargin: "Exact"
    },
    prescription: {
      title: "Dexamethasone Steroid Taper",
      finding: "Dexamethasone safely tapered from 1.0 mg daily to 0.5 mg daily in response to documented edema regression.",
      source: "Neuro-Oncology Outpatient Prescription Log",
      previousVal: "1.0 mg PO Daily",
      previousDate: "20 May 2026",
      currentVal: "0.5 mg PO Daily",
      currentDate: "22 Aug 2026",
      change: "-50% Steroid Dose",
      formula: "1.0 mg → 0.5 mg (Aiming for complete cessation prior to Cycle 5)",
      confidence: 100,
      methodology: "Steroid weaning protocol based on neurological stability and reduced FLAIR mass effect.",
      uncertaintyMargin: "Exact"
    },
    location: {
      title: "Tumor Location & Mass Effect Resolution",
      finding: "Cavity remains anatomically stable in Right Frontotemporal lobe with complete relief of lateral ventricle compression.",
      source: "3D T1-Gd / Coronal Reconstruction",
      previousVal: "3.2 mm Left Subfalcine Shift",
      previousDate: "20 May 2026",
      currentVal: "< 1.0 mm (Midline Restored)",
      currentDate: "22 Aug 2026",
      change: "Decompressed",
      formula: "Septum Pellucidum Deviation: 3.2mm → 0.6mm (Delta: -2.6mm)",
      confidence: 94,
      methodology: "Anatomical midline landmark tracking relative to falx cerebri.",
      uncertaintyMargin: "± 0.3 mm"
    }
  };

  const item = evidenceMap[key] || evidenceMap.volume;

  return `
    <div id="evidence-drawer-backdrop" class="fixed inset-0 z-50 bg-darkSidebar/60 backdrop-blur-xs flex justify-end transition-opacity">
      <div class="bg-white w-full max-w-xl h-full shadow-drawer overflow-y-auto flex flex-col justify-between border-l border-borderSubtle transform transition-transform">
        
        <div>
          <!-- Drawer Header -->
          <div class="p-6 border-b border-borderSubtle bg-surfaceBg/60 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                <i data-lucide="microscope" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 class="font-bold text-base text-txtPrimary">Clinical Evidence Inspector</h3>
                <p class="text-xs text-txtSecondary">Traceable Mathematical & Imaging Proof</p>
              </div>
            </div>

            <button id="btn-close-evidence-drawer" class="p-2 rounded-lg text-txtSecondary hover:text-txtPrimary hover:bg-surfaceBg transition-colors">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Content Body -->
          <div class="p-6 space-y-6">
            
            <!-- Title & Finding -->
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-50 text-brand-700 border border-brand-200 uppercase">
                Validated AI Statement
              </span>
              <h2 class="text-lg font-extrabold text-txtPrimary mt-2">
                ${item.title}
              </h2>
              <p class="text-xs text-txtSecondary mt-1 leading-relaxed">
                ${item.finding}
              </p>
            </div>

            <!-- Comparison Box (Previous vs Current) -->
            <div class="grid grid-cols-2 gap-4 bg-surfaceBg p-4 rounded-xl border border-borderSubtle">
              <div>
                <span class="text-[10px] uppercase font-bold text-txtSecondary block">Prior Study (${item.previousDate})</span>
                <div class="font-mono text-base font-bold text-txtPrimary mt-0.5">${item.previousVal}</div>
              </div>
              <div>
                <span class="text-[10px] uppercase font-bold text-brand-700 block">Current Study (${item.currentDate})</span>
                <div class="font-mono text-base font-bold text-brand-600 mt-0.5">${item.currentVal}</div>
              </div>
            </div>

            <!-- Mathematical Calculation -->
            <div class="p-4 rounded-xl bg-brand-50/50 border border-brand-200">
              <div class="flex items-center gap-2 text-xs font-bold text-brand-800 uppercase mb-1.5">
                <i data-lucide="calculator" class="w-4 h-4 text-brand-600"></i>
                <span>Calculation Formula</span>
              </div>
              <div class="font-mono text-xs font-semibold text-txtPrimary bg-white p-3 rounded-lg border border-brand-100 overflow-x-auto">
                ${item.formula}
              </div>
            </div>

            <!-- AI Confidence & Margin of Error -->
            <div class="grid grid-cols-2 gap-4">
              <div class="p-3.5 rounded-xl border border-borderSubtle bg-white">
                <span class="text-[10px] uppercase font-bold text-txtSecondary block">AI Confidence Score</span>
                <div class="flex items-center gap-2 mt-1">
                  <span class="font-mono text-xl font-extrabold text-brand-600">${item.confidence}%</span>
                  <span class="text-[11px] font-semibold text-success-600 bg-success-50 px-2 py-0.5 rounded border border-success-200">High</span>
                </div>
              </div>

              <div class="p-3.5 rounded-xl border border-borderSubtle bg-white">
                <span class="text-[10px] uppercase font-bold text-txtSecondary block">Uncertainty Margin</span>
                <div class="font-mono text-sm font-bold text-txtPrimary mt-1.5">
                  ${item.uncertaintyMargin}
                </div>
              </div>
            </div>

            <!-- Source Data & Sequence -->
            <div class="space-y-2 text-xs">
              <div class="p-3 rounded-lg bg-surfaceBg/80 border border-borderSubtle">
                <span class="font-bold text-txtPrimary block mb-0.5">Primary Source Sequence:</span>
                <span class="text-txtSecondary font-mono">${item.source}</span>
              </div>

              <div class="p-3 rounded-lg bg-surfaceBg/80 border border-borderSubtle">
                <span class="font-bold text-txtPrimary block mb-0.5">Measurement Methodology:</span>
                <span class="text-txtSecondary leading-relaxed">${item.methodology}</span>
              </div>
            </div>

          </div>
        </div>

        <!-- Drawer Footer -->
        <div class="p-6 border-t border-borderSubtle bg-surfaceBg/40 flex items-center justify-between sticky bottom-0 bg-white">
          <span class="text-[11px] text-txtSecondary">Doctor verification required before EHR export</span>
          <button id="btn-done-evidence" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-sm transition-colors">
            Acknowledge & Close
          </button>
        </div>

      </div>
    </div>
  `;
}
