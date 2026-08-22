// NEUROTRACK - Fictional Demo Patient Database for Neuro-Oncology Longitudinal Review
// All patient records, dates, and imaging parameters are synthetic for hackathon demonstration.

export const DEMO_PATIENTS = [
  {
    id: "BT-1024",
    name: "Arjun Rao",
    age: 54,
    gender: "Male",
    diagnosis: "Glioblastoma (WHO Grade IV)",
    location: "Right Frontotemporal lobe",
    latestMriDate: "22 Aug 2026",
    previousMriDate: "20 May 2026",
    baselineDate: "08 Jan 2026",
    status: "Needs Review",
    reviewStatus: "AI ANALYSIS COMPLETE",
    priority: "amber", // 'red' | 'amber' | 'green'
    priorityLabel: "Attention Required — Volumetric Response & Taper Review",
    
    // Quantitative MRI Measurements
    metrics: {
      previousVolume: 23.7, // cm³
      currentVolume: 17.4,  // cm³
      volumeChangePercent: -26.6, // %
      
      previousDiameter: 4.8, // cm (max 2D axial)
      currentDiameter: 4.3,  // cm
      diameterChangePercent: -11.2, // %
      
      previousEdema: "Moderate",
      currentEdema: "Mild",
      edemaStatus: "Decreased",
      
      previousNecrosis: "11.2 cm³",
      currentNecrosis: "7.8 cm³",
      
      previousEnhancement: "Intense peripheral rim",
      currentEnhancement: "Moderate thin rim",
      
      newLesions: "Not detected (0 new satellite lesions)",
      tumorLocation: "Right Frontotemporal (Stable)",
      midlineShift: "Resolved (was 3.2 mm subfalcine in May)",
      
      aiConfidence: 91,
      uncertaintyNote: "Uncertainty zone (68% conf) noted along the posterior-inferior subcortical margin near the sylvian fissure. Clinician review recommended.",
      doctorVerified: false,
    },

    // Scan Quality & Comparability
    scanQuality: {
      currentScanner: "3.0T Siemens Magnetom Prisma",
      previousScanner: "3.0T Siemens Magnetom Prisma",
      protocolMatch: "Matched (Axial 3D T1-Gd + T2-FLAIR 1.0mm isotropic)",
      sliceThickness: "1.0 mm",
      motionArtifact: "Minimal / Diagnostic Quality",
      comparabilityIndex: "98% (High Comparability)",
      notes: "Acquisition parameters strictly aligned with previous exam protocol."
    },

    // Record Completeness Checklist
    recordCompleteness: [
      { name: "Previous MRI (20 May 2026)", complete: true },
      { name: "Current MRI (22 Aug 2026)", complete: true },
      { name: "Previous Radiology Report", complete: true },
      { name: "Current Radiology Report", complete: true },
      { name: "Prescription History", complete: true },
      { name: "Histopathology / IDH1 Wildtype Report", complete: true },
      { name: "Treatment Cycle 1 Exact Start Date", complete: false, warning: "Missing exact hospital discharge date for RT cycle 1" }
    ],

    // Discrepancy Detection
    discrepancy: null, // No conflict for Arjun

    // Radiology Reports
    reports: {
      previous: {
        date: "20 May 2026",
        radiologist: "Dr. Harold Vance, MD (Senior Neuro-Radiologist)",
        studyType: "MRI Brain with & without IV Contrast (3.0T)",
        filename: "RAD_REPORT_AR_20260520.pdf",
        summary: "Interval follow-up of right frontotemporal glioblastoma status post-RT and concurrent TMZ. Prominent enhancing lesion identified with moderate surrounding vasogenic edema.",
        findings: [
          "Enhancing mass in the right frontotemporal subcortical region measures approximately 4.8 × 4.1 × 3.6 cm (volume ~23.7 cm³).",
          "Moderate surrounding T2/FLAIR hyperintensity consistent with vasogenic edema, extending into the anterior temporal pole.",
          "Subfalcine herniation / midline shift of 3.2 mm to the left.",
          "No definite new distant or contralateral enhancing lesions.",
          "Ventricles are non-dilated with mild effacement of the right lateral ventricle frontal horn."
        ],
        impression: "1. Stable-to-mildly improved post-radiation enhancement in right frontotemporal glioblastoma.\n2. Persistent moderate perilesional edema with 3.2mm midline displacement."
      },
      current: {
        date: "22 Aug 2026",
        radiologist: "Dr. Priya Patel, MD (Staff Radiologist)",
        studyType: "MRI Brain with & without IV Contrast (3.0T)",
        filename: "RAD_REPORT_AR_20260822.pdf",
        summary: "Interval reduction in size and enhancement of right frontotemporal mass. Mild surrounding edema with near-complete resolution of midline shift.",
        findings: [
          "Right frontotemporal enhancing lesion demonstrates interval reduction, now measuring 4.3 × 3.6 × 3.1 cm (automated volume ~17.4 cm³).",
          "Surrounding T2/FLAIR perilesional edema is reduced from moderate to mild.",
          "Near-complete resolution of prior 3.2 mm midline shift (now < 1.0 mm).",
          "No new intra-axial or leptomeningeal enhancing foci detected.",
          "Right lateral ventricle frontal horn re-expanded compared to May 2026."
        ],
        impression: "1. Interval decrease in size and enhancement of the right frontotemporal high-grade glioma, compatible with favorable response to adjuvant therapy.\n2. Decreased surrounding vasogenic edema and resolved mass effect."
      }
    },

    // Important Radiology Findings Matrix
    importantFindings: [
      { parameter: "Lesion Size", previous: "4.8 × 4.1 cm (23.7 cm³)", current: "4.3 × 3.6 cm (17.4 cm³)", change: "Decreased (-26.6% vol)", status: "improved" },
      { parameter: "Peritumoral Edema", previous: "Moderate FLAIR hyperintensity", current: "Mild residual FLAIR halo", change: "Decreased", status: "improved" },
      { parameter: "Enhancement Pattern", previous: "Thick irregular nodular rim", current: "Thinning peripheral rim", change: "Reduced Intensity", status: "improved" },
      { parameter: "Midline Shift / Mass Effect", previous: "3.2 mm subfalcine displacement", current: "< 1.0 mm (Resolved)", change: "Resolved", status: "improved" },
      { parameter: "New Lesions / Satellites", previous: "None", current: "None", change: "Stable", status: "stable" }
    ],

    // Clinical Timeline Milestones (Chronological)
    timeline: [
      {
        id: "event-1",
        date: "08 Jan 2026",
        title: "Initial Presentation & Resection",
        badge: "Baseline Visit",
        mri: { performed: true, date: "08 Jan 2026", volume: "31.2 cm³", status: "Baseline MRI (Pre-op)" },
        report: { title: "Pre-Operative MRI & Surgical Pathology", text: "Right frontotemporal GBM confirmed (IDH-wildtype, MGMT promoter methylated)." },
        treatment: { title: "Subtotal Tumor Resection", detail: "Right frontotemporal craniotomy with maximal safe tumor debulking." },
        prescription: { title: "Dexamethasone 4mg + Keppra 500mg", detail: "Dexamethasone 4mg QDS, Levetiracetam 500mg BID." },
        decision: { title: "Surgical Recovery & Adjuvant Referral", detail: "Referred to Neuro-Oncology and Radiation Oncology for Stupp protocol." }
      },
      {
        id: "event-2",
        date: "15 Mar 2026",
        title: "Completion of Chemo-Radiotherapy",
        badge: "Post-RT Milestone",
        mri: { performed: true, date: "15 Mar 2026", volume: "28.4 cm³", status: "Post-RT Baseline" },
        report: { title: "Post-Radiotherapy Assessment", text: "Expected post-radiation treatment changes with residual contrast enhancement." },
        treatment: { title: "Completed 60 Gy IMRT + Concurrent TMZ", detail: "60 Gy delivered in 30 fractions over 6 weeks with daily Temozolomide 75mg/m²." },
        prescription: { title: "Temozolomide Maintenance Initiation", detail: "Tapered Dexamethasone to 2mg daily. Continued Keppra 500mg BID." },
        decision: { title: "Initiate Adjuvant TMZ Cycles", detail: "Plan 6 cycles of adjuvant 5-day TMZ (150-200 mg/m²)." }
      },
      {
        id: "event-3",
        date: "20 May 2026",
        title: "Cycle 2 Adjuvant Review",
        badge: "Previous Visit",
        mri: { performed: true, date: "20 May 2026", volume: "23.7 cm³", status: "Previous Study" },
        report: { title: "MRI Brain Contrast Review", text: "Enhancing lesion 4.8cm with moderate edema and 3.2mm midline displacement." },
        treatment: { title: "Completed Adjuvant TMZ Cycle 2", detail: "Tolerated TMZ 200 mg/m² 5/28 days without grade 3/4 thrombocytopenia." },
        prescription: { title: "Dexamethasone 1mg + TMZ 280mg + Keppra", detail: "TMZ 280mg (days 1-5), Keppra 500mg BID, Dexamethasone 1mg daily." },
        decision: { title: "Continue Adjuvant Protocol", detail: "Proceed with TMZ Cycles 3 and 4. Further steroid taper. Next MRI scheduled for August 2026." }
      },
      {
        id: "event-4",
        date: "22 Aug 2026",
        title: "Cycle 4 Adjuvant Review (Current)",
        badge: "Current Visit",
        isCurrent: true,
        mri: { performed: true, date: "22 Aug 2026", volume: "17.4 cm³", status: "Current MRI (Uploaded & Analyzed)" },
        report: { title: "Current Radiology Report", text: "26.6% volume reduction, mild residual edema, resolved midline shift." },
        treatment: { title: "Completed Adjuvant TMZ Cycle 4", detail: "Completed 4 cycles total of adjuvant temozolomide." },
        prescription: { title: "Current Active Regimen", detail: "TMZ 280mg, Keppra 500mg BID, Dexamethasone 0.5mg taper." },
        decision: { title: "Clinician Review Pending", detail: "Case awaiting doctor verification, prescription update, and sign-off." }
      }
    ],

    // Treatment History
    treatments: [
      { id: "tx-1", date: "08 Jan 2026", type: "Surgery", name: "Maximal Safe Resection", notes: "Subtotal resection of right frontotemporal mass; residual cavity intact." },
      { id: "tx-2", date: "02 Feb - 15 Mar 2026", type: "Radiotherapy", name: "IMRT 60 Gy / 30 Fractions", notes: "Completed 6-week radiotherapy with concurrent daily oral Temozolomide." },
      { id: "tx-3", date: "01 Apr - 18 Aug 2026", type: "Chemotherapy", name: "Adjuvant Temozolomide (Cycles 1-4)", notes: "Standard 5/28 day schedule. Cycle 4 completed on 18 Aug 2026." },
      { id: "tx-4", date: "Planned", type: "Chemotherapy", name: "Adjuvant Temozolomide (Cycle 5 of 6)", notes: "Scheduled start: 01 Sep 2026 pending blood counts." }
    ],

    // Prescription History
    prescriptions: [
      { id: "rx-1", date: "22 Aug 2026", medicine: "Temozolomide", dosage: "280 mg", frequency: "Once daily (Days 1–5 of 28-day cycle)", duration: "1 cycle (28 days)", doctor: "Dr. Sarah Lin", notes: "Adjuvant cycle 5; take on empty stomach at bedtime.", active: true },
      { id: "rx-2", date: "22 Aug 2026", medicine: "Levetiracetam (Keppra)", dosage: "500 mg", frequency: "Twice daily (PO)", duration: "Ongoing", doctor: "Dr. Sarah Lin", notes: "Seizure prophylaxis; patient seizure-free.", active: true },
      { id: "rx-3", date: "22 Aug 2026", medicine: "Dexamethasone", dosage: "0.5 mg", frequency: "Once daily in morning", duration: "14 days", doctor: "Dr. Sarah Lin", notes: "Taper down from 1mg due to reduced peritumoral edema.", active: true },
      { id: "rx-4", date: "22 Aug 2026", medicine: "Ondansetron", dosage: "8 mg", frequency: "30 minutes prior to TMZ", duration: "Days 1–5 of cycle", doctor: "Dr. Sarah Lin", notes: "Anti-emetic coverage during temozolomide dosing.", active: true },
      { id: "rx-5", date: "20 May 2026", medicine: "Dexamethasone", dosage: "1.0 mg", frequency: "Once daily", duration: "90 days", doctor: "Dr. Harold Vance", notes: "Historical dose prior to taper.", active: false }
    ],

    // AI Longitudinal Clinical Summary
    aiSummary: "Compared with the previous MRI (20 May 2026), automated volumetric segmentation demonstrates an interval decrease in total tumor volume from 23.7 cm³ to 17.4 cm³ (↓ 26.6%). Max 2D axial diameter decreased from 4.8 cm to 4.3 cm (↓ 11.2%). Peritumoral FLAIR hyperintensity (vasogenic edema) has regressed from moderate to mild. Pre-existing 3.2 mm midline shift has resolved. No new satellite or distant enhancing lesions are identified. Longitudinal treatment history confirms completion of 4 cycles of adjuvant temozolomide.",

    // Doctor Decision History
    doctorDecisions: [
      {
        date: "20 May 2026",
        doctor: "Dr. Sarah Lin, MD",
        mriFindings: "23.7 cm³ tumor volume, moderate perilesional edema, 3.2mm midline displacement.",
        observation: "Patient neurologically stable, Karnofsky Performance Scale 80. Minimal left arm weakness improved.",
        decision: "Continue adjuvant Temozolomide Cycle 3 & 4. Taper dexamethasone to 1mg daily. Re-scan in 3 months.",
        action: "Continued Protocol"
      }
    ],

    // Current Doctor Workspace Notes (Editable)
    currentDoctorNotes: "Patient presents for Cycle 4 post-treatment review. Neurologically stable, KPS 90. Left upper extremity weakness resolved. No seizure activity reported. MRI shows notable 26.6% volumetric tumor regression with reduced mass effect.",
    currentDoctorDecision: "Continue adjuvant TMZ (Cycle 5/6). Continue steroid taper to 0.5mg. Schedule next follow-up MRI in 10-12 weeks."
  },

  {
    id: "BT-1031",
    name: "Meera Sharma",
    age: 46,
    gender: "Female",
    diagnosis: "Anaplastic Astrocytoma (WHO Grade III)",
    location: "Left Parietal lobe",
    latestMriDate: "14 Aug 2026",
    previousMriDate: "12 Jan 2026",
    baselineDate: "15 Oct 2025",
    status: "Needs Review",
    reviewStatus: "DISCREPANCY DETECTED",
    priority: "red",
    priorityLabel: "Urgent Review — Automated Volumetric Increase vs Stable Narrative",
    
    metrics: {
      previousVolume: 19.1,
      currentVolume: 20.7,
      volumeChangePercent: +8.4,
      
      previousDiameter: 3.9,
      currentDiameter: 4.2,
      diameterChangePercent: +7.7,
      
      previousEdema: "Mild",
      currentEdema: "Mild-to-Moderate",
      edemaStatus: "Slight Increase",
      
      previousNecrosis: "4.1 cm³",
      currentNecrosis: "4.8 cm³",
      
      previousEnhancement: "Patchy enhancement",
      currentEnhancement: "Increased nodular enhancement",
      
      newLesions: "Questionable punctate focus left posterior cortex",
      tumorLocation: "Left Parietal (Slight expansion)",
      midlineShift: "None",
      
      aiConfidence: 86,
      uncertaintyNote: "Posterior margin shows irregular enhancement with lower confidence (72%). Possible pseudoprogression vs true progression.",
      doctorVerified: false,
    },

    scanQuality: {
      currentScanner: "3.0T GE Signa Premier",
      previousScanner: "1.5T Philips Achieva",
      protocolMatch: "Scanner Mismatch (3.0T vs 1.5T — Higher sensitivity on 3.0T may account for part of volume change)",
      sliceThickness: "1.2 mm vs 2.0 mm",
      motionArtifact: "None",
      comparabilityIndex: "82% (Scanner / Field Strength Difference Warning)",
      notes: "Field strength variation may exaggerate enhancing boundary perception."
    },

    recordCompleteness: [
      { name: "Previous MRI (12 Jan 2026)", complete: true },
      { name: "Current MRI (14 Aug 2026)", complete: true },
      { name: "Previous Radiology Report", complete: true },
      { name: "Current Radiology Report", complete: true },
      { name: "Prescription History", complete: true },
      { name: "IDH Mutation / MGMT Status", complete: true },
      { name: "Treatment Record", complete: true }
    ],

    // Discrepancy Flag between Report and Automated Metric
    discrepancy: {
      flagged: true,
      title: "Potential Clinical Discrepancy Detected",
      reportStatement: "Radiology report notes: 'No definite significant interval progression; stable appearance.'",
      mriMetricStatement: "Automated 3D volumetric analysis computed an interval increase: 19.1 cm³ → 20.7 cm³ (+8.4%).",
      recommendation: "Clinician review recommended to differentiate pseudoprogression, scanner field strength variation (1.5T vs 3.0T), or subtle early progression."
    },

    reports: {
      previous: {
        date: "12 Jan 2026",
        radiologist: "Dr. Harold Vance, MD",
        studyType: "MRI Brain with & without Contrast (1.5T)",
        filename: "RAD_REPORT_MS_20260112.pdf",
        summary: "Post-resection left parietal glioma with stable patchy enhancement and mild perilesional edema.",
        findings: [
          "Post-surgical cavity in left parietal lobe measures 3.9 × 3.2 cm.",
          "Mild surrounding T2/FLAIR hyperintensity.",
          "No significant mass effect or midline shift.",
          "No new distant lesions."
        ],
        impression: "Stable appearance of post-operative left parietal glioma."
      },
      current: {
        date: "14 Aug 2026",
        radiologist: "Dr. Elena Rostova, MD",
        studyType: "MRI Brain with & without Contrast (3.0T)",
        filename: "RAD_REPORT_MS_20260814.pdf",
        summary: "Left parietal enhancing lesion described as grossly stable without obvious new regional mass effect.",
        findings: [
          "Enhancement along posterior margin of cavity measures approximately 4.2 × 3.5 cm.",
          "Slight increase in surrounding FLAIR hyperintensity.",
          "Questionable tiny enhancing focus at left posterior margin.",
          "No midline displacement."
        ],
        impression: "Grossly stable post-treatment changes. Recommend close follow-up in 8 weeks."
      }
    },

    importantFindings: [
      { parameter: "Lesion Size", previous: "3.9 × 3.2 cm (19.1 cm³)", current: "4.2 × 3.5 cm (20.7 cm³)", change: "Increased (+8.4% vol)", status: "worsened" },
      { parameter: "Peritumoral Edema", previous: "Mild", current: "Mild-to-Moderate", change: "Slight increase", status: "worsened" },
      { parameter: "Enhancement Pattern", previous: "Patchy thin rim", current: "Nodular posterior rim", change: "Increased Nodularity", status: "worsened" },
      { parameter: "Scanner Field Strength", previous: "1.5 Tesla", current: "3.0 Tesla", change: "Protocol Shift", status: "warning" },
      { parameter: "Discrepancy Status", previous: "N/A", current: "Report: Stable / AI: +8.4%", change: "Attention Required", status: "warning" }
    ],

    timeline: [
      {
        id: "event-ms-1",
        date: "15 Oct 2025",
        title: "Baseline Craniotomy & Subtotal Resection",
        badge: "Baseline",
        mri: { performed: true, date: "15 Oct 2025", volume: "24.5 cm³", status: "Baseline MRI" },
        report: { title: "Histology: Astrocytoma Grade III", text: "IDH1 mutant, MGMT unmethylated." },
        treatment: { title: "Parietal Craniotomy", detail: "Subtotal resection with preservation of sensorimotor strip." },
        prescription: { title: "Dexamethasone 2mg + Keppra 750mg", detail: "Keppra 750mg BID, Dexamethasone 2mg daily." },
        decision: { title: "Adjuvant Chemo-RT", detail: "Plan standard 59.4 Gy RT + concurrent Temozolomide." }
      },
      {
        id: "event-ms-2",
        date: "12 Jan 2026",
        title: "Post-RT Follow-up (Previous)",
        badge: "Previous Visit",
        mri: { performed: true, date: "12 Jan 2026", volume: "19.1 cm³", status: "1.5T MRI Study" },
        report: { title: "Stable Post-RT Changes", text: "Stable cavity with patchy peripheral enhancement." },
        treatment: { title: "Adjuvant TMZ Cycles 1–3", detail: "Completed 3 cycles adjuvant TMZ." },
        prescription: { title: "TMZ 240mg + Keppra 750mg", detail: "TMZ 240mg 5/28 days, Keppra 750mg BID." },
        decision: { title: "Continue Maintenance TMZ", detail: "Continue adjuvant cycle 4–6." }
      },
      {
        id: "event-ms-3",
        date: "14 Aug 2026",
        title: "Follow-up MRI & Review (Current)",
        badge: "Current Visit",
        isCurrent: true,
        mri: { performed: true, date: "14 Aug 2026", volume: "20.7 cm³", status: "3.0T MRI Uploaded" },
        report: { title: "Current Radiology Report", text: "Report notes stable appearance, but AI detected +8.4% volumetric increase." },
        treatment: { title: "Adjuvant TMZ Cycle 6 Completed", detail: "Completed planned 6 cycles." },
        prescription: { title: "Active Regimen", detail: "Keppra 750mg BID, Dexamethasone 1mg (re-started)." },
        decision: { title: "Doctor Review Required", detail: "Evaluate discrepancy between report and 3D volumetric metrics." }
      }
    ],

    treatments: [
      { id: "tx-ms-1", date: "15 Oct 2025", type: "Surgery", name: "Left Parietal Craniotomy", notes: "Subtotal tumor resection." },
      { id: "tx-ms-2", date: "10 Nov - 22 Dec 2025", type: "Radiotherapy", name: "IMRT 59.4 Gy / 33 Fractions", notes: "Concurrent TMZ completed." },
      { id: "tx-ms-3", date: "15 Jan - 20 Jul 2026", type: "Chemotherapy", name: "Adjuvant Temozolomide (6 Cycles)", notes: "Cycles 1 to 6 completed." }
    ],

    prescriptions: [
      { id: "rx-ms-1", date: "14 Aug 2026", medicine: "Levetiracetam (Keppra)", dosage: "750 mg", frequency: "Twice daily", duration: "Ongoing", doctor: "Dr. Sarah Lin", notes: "Antiepileptic control.", active: true },
      { id: "rx-ms-2", date: "14 Aug 2026", medicine: "Dexamethasone", dosage: "1.0 mg", frequency: "Once daily in morning", duration: "30 days", doctor: "Dr. Sarah Lin", notes: "Slight edema coverage.", active: true }
    ],

    aiSummary: "Compared with previous study (12 Jan 2026), automated volumetric analysis indicates a +8.4% volume increase (19.1 → 20.7 cm³). The radiology report text describes the exam as 'grossly stable'. Potential discrepancy detected: verify whether volume change reflects subtle progression vs differences in scanner field strength (1.5T prior vs 3.0T current) or pseudoprogression.",
    
    doctorDecisions: [
      {
        date: "12 Jan 2026",
        doctor: "Dr. Sarah Lin, MD",
        mriFindings: "19.1 cm³ volume, mild edema.",
        observation: "Clinically stable, no motor deficits.",
        decision: "Continue planned adjuvant TMZ cycles.",
        action: "Continued Protocol"
      }
    ],

    currentDoctorNotes: "Patient asymptomatic with mild intermittent headaches. Reviewing potential discrepancy between radiologist 'stable' text and volumetric +8.4% increase.",
    currentDoctorDecision: "Short-interval follow-up MRI in 6-8 weeks on identical 3.0T scanner. Consider Advanced MR Perfusion / DSC imaging."
  },

  {
    id: "BT-1048",
    name: "Rahul Verma",
    age: 61,
    gender: "Male",
    diagnosis: "Glioblastoma (IDH-wildtype)",
    location: "Left Temporal lobe",
    latestMriDate: "05 Jul 2026",
    previousMriDate: "01 Mar 2026",
    baselineDate: "10 Nov 2025",
    status: "Stable",
    reviewStatus: "AI ANALYSIS COMPLETE",
    priority: "green",
    priorityLabel: "Stable — Longitudinal Volumetric Stability",
    
    metrics: {
      previousVolume: 12.4,
      currentVolume: 12.3,
      volumeChangePercent: -0.8,
      
      previousDiameter: 3.1,
      currentDiameter: 3.1,
      diameterChangePercent: 0.0,
      
      previousEdema: "Minimal",
      currentEdema: "Minimal",
      edemaStatus: "Stable",
      
      previousNecrosis: "3.2 cm³",
      currentNecrosis: "3.1 cm³",
      
      previousEnhancement: "Thin stable rim",
      currentEnhancement: "Thin stable rim",
      
      newLesions: "None",
      tumorLocation: "Left Temporal (Stable)",
      midlineShift: "None",
      
      aiConfidence: 94,
      uncertaintyNote: "High confidence across all segmented contours. Well-circumscribed surgical cavity margin.",
      doctorVerified: true,
    },

    scanQuality: {
      currentScanner: "3.0T Philips Ingenia Elition",
      previousScanner: "3.0T Philips Ingenia Elition",
      protocolMatch: "Matched (1.0mm 3D T1-Gd + FLAIR)",
      sliceThickness: "1.0 mm",
      motionArtifact: "None",
      comparabilityIndex: "99% (Excellent Comparability)",
      notes: "Identical scanner hardware and sequence parameters."
    },

    recordCompleteness: [
      { name: "Previous MRI (01 Mar 2026)", complete: true },
      { name: "Current MRI (05 Jul 2026)", complete: true },
      { name: "Previous Radiology Report", complete: true },
      { name: "Current Radiology Report", complete: true },
      { name: "Prescription History", complete: true },
      { name: "Histopathology Report", complete: true }
    ],

    discrepancy: null,

    reports: {
      previous: {
        date: "01 Mar 2026",
        radiologist: "Dr. Harold Vance, MD",
        studyType: "MRI Brain with Contrast (3.0T)",
        filename: "RAD_REPORT_RV_20260301.pdf",
        summary: "Stable post-resection left temporal cavity with thin peripheral enhancement.",
        findings: [
          "Surgical cavity measures 3.1 × 2.6 cm (volume 12.4 cm³).",
          "Minimal surrounding FLAIR hyperintensity.",
          "No new mass effect."
        ],
        impression: "Stable post-operative baseline."
      },
      current: {
        date: "05 Jul 2026",
        radiologist: "Dr. Priya Patel, MD",
        studyType: "MRI Brain with Contrast (3.0T)",
        filename: "RAD_REPORT_RV_20260705.pdf",
        summary: "No interval change in left temporal resection cavity or enhancement.",
        findings: [
          "Left temporal resection cavity demonstrates unchanged volume (12.3 cm³ vs 12.4 cm³ prior).",
          "No new enhancement or restricted diffusion.",
          "Surrounding FLAIR hyperintensity remains minimal."
        ],
        impression: "Longitudinally stable study. No evidence of recurrence."
      }
    },

    importantFindings: [
      { parameter: "Lesion Size", previous: "3.1 cm (12.4 cm³)", current: "3.1 cm (12.3 cm³)", change: "Stable (-0.8%)", status: "stable" },
      { parameter: "Peritumoral Edema", previous: "Minimal", current: "Minimal", change: "Stable", status: "stable" },
      { parameter: "Enhancement Pattern", previous: "Thin margin", current: "Thin margin", change: "Unchanged", status: "stable" },
      { parameter: "New Lesions", previous: "None", current: "None", change: "Stable", status: "stable" }
    ],

    timeline: [
      {
        id: "event-rv-1",
        date: "10 Nov 2025",
        title: "Gross Total Resection",
        badge: "Surgery",
        mri: { performed: true, date: "10 Nov 2025", volume: "18.6 cm³", status: "Baseline MRI" },
        report: { title: "Pathology: GBM IDH-wt", text: "Gross total resection achieved." },
        treatment: { title: "Left Temporal Craniotomy", detail: "Near total tumor clearance." },
        prescription: { title: "Keppra 500mg BID", detail: "Seizure prophylaxis." },
        decision: { title: "Adjuvant RT/TMZ", detail: "Stupp protocol initiated." }
      },
      {
        id: "event-rv-2",
        date: "01 Mar 2026",
        title: "Post-RT Stable Review (Previous)",
        badge: "Previous Visit",
        mri: { performed: true, date: "01 Mar 2026", volume: "12.4 cm³", status: "Stable MRI" },
        report: { title: "Stable Study", text: "Thin rim enhancement." },
        treatment: { title: "Adjuvant TMZ Cycle 2", detail: "Standard dosing." },
        prescription: { title: "TMZ 300mg + Keppra", detail: "Active maintenance." },
        decision: { title: "Continue TMZ", detail: "Stable response." }
      },
      {
        id: "event-rv-3",
        date: "05 Jul 2026",
        title: "Follow-up MRI Review (Current)",
        badge: "Current Visit",
        isCurrent: true,
        mri: { performed: true, date: "05 Jul 2026", volume: "12.3 cm³", status: "Current MRI Analyzed" },
        report: { title: "Stable Examination", text: "Volumetric stability confirmed." },
        treatment: { title: "Adjuvant TMZ Cycle 6 Completed", detail: "Full 6 cycles completed." },
        prescription: { title: "Keppra 500mg BID", detail: "Maintenance monotherapy." },
        decision: { title: "Observation & Surveillance", detail: "Routine 12-week surveillance." }
      }
    ],

    treatments: [
      { id: "tx-rv-1", date: "10 Nov 2025", type: "Surgery", name: "Left Temporal Resection", notes: "Gross total resection." },
      { id: "tx-rv-2", date: "01 Dec 2025 - 12 Jan 2026", type: "Radiotherapy", name: "60 Gy IMRT", notes: "Completed with concurrent TMZ." },
      { id: "tx-rv-3", date: "01 Feb - 01 Jul 2026", type: "Chemotherapy", name: "Adjuvant Temozolomide (Cycles 1-6)", notes: "Completed all planned cycles." }
    ],

    prescriptions: [
      { id: "rx-rv-1", date: "05 Jul 2026", medicine: "Levetiracetam (Keppra)", dosage: "500 mg", frequency: "Twice daily", duration: "Ongoing", doctor: "Dr. Sarah Lin", notes: "Seizure prophylaxis.", active: true }
    ],

    aiSummary: "Longitudinal comparison between 01 Mar 2026 and 05 Jul 2026 confirms complete volumetric stability (-0.8% delta, 12.4 → 12.3 cm³). No new enhancing lesions, no increase in perilesional edema, and no mass effect. Patient has completed 6 cycles of adjuvant temozolomide.",

    doctorDecisions: [
      {
        date: "01 Mar 2026",
        doctor: "Dr. Sarah Lin, MD",
        mriFindings: "12.4 cm³ stable cavity.",
        observation: "KPS 100, asymptomatic.",
        decision: "Continue adjuvant chemotherapy.",
        action: "Continued Protocol"
      }
    ],

    currentDoctorNotes: "Patient doing exceptionally well. No neurological deficits. Completed all 6 cycles of adjuvant chemotherapy.",
    currentDoctorDecision: "Transition to observation and MRI surveillance every 12 weeks."
  },

  {
    id: "BT-1057",
    name: "Ananya Reddy",
    age: 39,
    gender: "Female",
    diagnosis: "Diffuse Astrocytoma (WHO Grade II)",
    location: "Right Frontal lobe",
    latestMriDate: "18 Aug 2026",
    previousMriDate: "10 Nov 2025",
    baselineDate: "10 Nov 2025",
    status: "Incomplete Data",
    reviewStatus: "DATA VERIFICATION REQUIRED",
    priority: "amber",
    priorityLabel: "Incomplete Data — Missing Treatment Start Date & Sequence Verification",
    
    metrics: {
      previousVolume: 15.2,
      currentVolume: 14.8,
      volumeChangePercent: -2.6,
      
      previousDiameter: 3.5,
      currentDiameter: 3.4,
      diameterChangePercent: -2.8,
      
      previousEdema: "Mild non-enhancing FLAIR",
      currentEdema: "Mild non-enhancing FLAIR",
      edemaStatus: "Stable",
      
      previousNecrosis: "0.0 cm³ (Non-enhancing)",
      currentNecrosis: "0.0 cm³",
      
      previousEnhancement: "Non-enhancing T2/FLAIR hyperintensity",
      currentEnhancement: "Non-enhancing T2/FLAIR hyperintensity",
      
      newLesions: "None",
      tumorLocation: "Right Frontal (Stable)",
      midlineShift: "None",
      
      aiConfidence: 84,
      uncertaintyNote: "Diffuse non-enhancing border makes boundary segmentation inherently variable. Doctor manual review recommended.",
      doctorVerified: false,
    },

    scanQuality: {
      currentScanner: "3.0T Siemens Prisma",
      previousScanner: "3.0T Siemens Prisma",
      protocolMatch: "FLAIR 3D Available / Missing Axial DWI on Previous Study",
      sliceThickness: "1.0 mm",
      motionArtifact: "Minimal",
      comparabilityIndex: "89% (Missing historical DWI sequence)",
      notes: "Longitudinal diffusion restriction cannot be definitively compared."
    },

    recordCompleteness: [
      { name: "Previous MRI (10 Nov 2025)", complete: true },
      { name: "Current MRI (18 Aug 2026)", complete: true },
      { name: "Previous Radiology Report", complete: true },
      { name: "Current Radiology Report", complete: true },
      { name: "Prescription History", complete: true },
      { name: "Histopathology / 1p19q Co-deletion", complete: true },
      { name: "Adjuvant Chemotherapy Start Date", complete: false, warning: "Missing hospital admission record for Cycle 1" }
    ],

    discrepancy: null,

    reports: {
      previous: {
        date: "10 Nov 2025",
        radiologist: "Dr. Harold Vance, MD",
        studyType: "MRI Brain without Contrast (3.0T)",
        filename: "RAD_REPORT_AR2_20251110.pdf",
        summary: "Right frontal diffuse non-enhancing FLAIR hyperintensity consistent with low-grade glioma.",
        findings: [
          "Right frontal hyperintensity on T2/FLAIR measures 3.5 × 2.9 cm (volume 15.2 cm³).",
          "No definite nodular contrast enhancement.",
          "No midline displacement."
        ],
        impression: "Diffuse low-grade glioma in right frontal lobe."
      },
      current: {
        date: "18 Aug 2026",
        radiologist: "Dr. Elena Rostova, MD",
        studyType: "MRI Brain with & without Contrast (3.0T)",
        filename: "RAD_REPORT_AR2_20260818.pdf",
        summary: "Stable right frontal non-enhancing diffuse glioma with mild interval volumetric stability.",
        findings: [
          "Right frontal T2/FLAIR hyperintensity is essentially unchanged (volume 14.8 cm³ vs 15.2 cm³).",
          "No new focal enhancement developed (no malignant transformation).",
          "No mass effect on lateral ventricles."
        ],
        impression: "Stable low-grade diffuse glioma. No features of high-grade transformation."
      }
    },

    importantFindings: [
      { parameter: "Lesion Size", previous: "3.5 cm (15.2 cm³)", current: "3.4 cm (14.8 cm³)", change: "Stable (-2.6%)", status: "stable" },
      { parameter: "Contrast Enhancement", previous: "None", current: "None (No Transformation)", change: "Stable", status: "stable" },
      { parameter: "Data Completeness", previous: "Full", current: "Missing Tx Date ⚠", change: "Incomplete", status: "warning" }
    ],

    timeline: [
      {
        id: "event-ar2-1",
        date: "10 Nov 2025",
        title: "Baseline Diagnostic MRI & Biopsy",
        badge: "Baseline",
        mri: { performed: true, date: "10 Nov 2025", volume: "15.2 cm³", status: "Baseline MRI" },
        report: { title: "Biopsy Pathology", text: "Diffuse Astrocytoma Grade II, IDH-mutant." },
        treatment: { title: "Stereotactic Biopsy", detail: "Diagnostic tissue sampling." },
        prescription: { title: "Keppra 500mg BID", detail: "Seizure control." },
        decision: { title: "Observation vs Early Radiotherapy", detail: "Discussed with Multidisciplinary Tumor Board." }
      },
      {
        id: "event-ar2-2",
        date: "18 Aug 2026",
        title: "Longitudinal Review (Current)",
        badge: "Current Visit",
        isCurrent: true,
        mri: { performed: true, date: "18 Aug 2026", volume: "14.8 cm³", status: "Current MRI Uploaded" },
        report: { title: "Stable Study", text: "No evidence of high-grade transformation." },
        treatment: { title: "Surveillance Monitoring", detail: "Treatment start date pending documentation." },
        prescription: { title: "Keppra 500mg BID", detail: "Continued antiepileptic." },
        decision: { title: "Pending Clinical Verification", detail: "Verify external hospital treatment records." }
      }
    ],

    treatments: [
      { id: "tx-ar2-1", date: "10 Nov 2025", type: "Biopsy", name: "Stereotactic Biopsy", notes: "Right frontal biopsy." }
    ],

    prescriptions: [
      { id: "rx-ar2-1", date: "18 Aug 2026", medicine: "Levetiracetam (Keppra)", dosage: "500 mg", frequency: "Twice daily", duration: "Ongoing", doctor: "Dr. Sarah Lin", notes: "Seizure prophylaxis.", active: true }
    ],

    aiSummary: "Stable non-enhancing right frontal low-grade glioma (15.2 → 14.8 cm³, -2.6% delta). No focal contrast enhancement detected on current 3.0T study, ruling out malignant transformation. Note: treatment initiation record is incomplete in the medical chart.",

    doctorDecisions: [
      {
        date: "10 Nov 2025",
        doctor: "Dr. Sarah Lin, MD",
        mriFindings: "15.2 cm³ diffuse non-enhancing lesion.",
        observation: "KPS 100, seizure controlled.",
        decision: "Monitor with surveillance MRI in 6-9 months.",
        action: "Surveillance"
      }
    ],

    currentDoctorNotes: "Patient remains asymptomatic. No seizures. Work record and cognitive functions intact. Need to retrieve exact treatment timeline from outside facility.",
    currentDoctorDecision: "Continue current surveillance. Re-evaluate in 6 months."
  }
];
