# NEUROTRACK 🧠
### AI-Assisted Longitudinal Brain Tumor Review & Change Intelligence System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Medical AI](https://img.shields.io/badge/Domain-Neuro--Oncology%20AI-0E9384.svg)](https://github.com)
[![Status](https://img.shields.io/badge/Status-Prototype%20v2.4-1570EF.svg)](https://github.com)

> **"WHAT CHANGED SINCE THE PREVIOUS VISIT?"**  
> A doctor-facing, clinical-grade medical AI workstation designed for neuro-radiologists and neuro-oncologists to review longitudinal brain tumor cases by synthesizing multi-parametric MRI scans, automated 3D volumetric segmentations, radiology reports, chemotherapy regimens, prescription histories, and clinician decision trajectories.

---

## 🏥 Important Medical & Regulatory Positioning

**NEUROTRACK** is an AI-assisted clinical review and decision-support prototype.
- ❌ **Does NOT** autonomously diagnose.
- ❌ **Does NOT** autonomously prescribe or recommend specific medications.
- ❌ **Does NOT** claim definitive clinical certainty.
- 🛡️ **Positioning**: *AI-Assisted*, *Decision Support*, *Doctor Verification Required*, *For Clinician Review*.
- 👨‍⚕️ **The final clinical decision is always made and electronically signed by the attending physician.**

---

## 🌟 Key Capabilities & Workflows

1. **Doctor Login & Clinician Portal**
   - Secure sign-in configured for Dr. Sarah Lin, MD (Senior Neuro-Oncologist) with 1-click demo access.
2. **Clinical Worklist & Real-Time Patient Search**
   - Instant search by patient name, ID, or diagnosis (*Arjun Rao*, *BT-1024*, *Glioblastoma*, *Meera Sharma*, *Glioma*).
   - 6 dynamic filter categories: `All Cases`, `Needs Review`, `Recent MRI`, `Stable`, `Follow-up`, and `Incomplete Data`.
3. **Input-Driven Dual MRI Upload Engine**
   - Dedicated drag-and-drop & file picker dropzones for **CURRENT MRI** and **PREVIOUS MRI** (DICOM / NIfTI / JPG / PNG).
   - Multi-stage simulated BraTS 3D U-Net deep learning segmentation pipeline.
4. **Centerpiece Dual MRI Comparison Viewer**
   - Side-by-side synchronized viewers comparing baseline (e.g. 20 May 2026, 23.7 cm³, 4.8 cm) vs follow-up study (22 Aug 2026, 17.4 cm³, 4.3 cm).
   - `Axial`, `Coronal`, `Sagittal`, and `3D Volumetric Mesh` projections.
   - Slice slider (1–32), sequence filters (`T1-Gd`, `T2-FLAIR`, `T2 TSE`, `Multi-Class Mask`), segmentation opacity control, 2D caliper measurement overlays, and **AI Uncertainty Region Inspector**.
   - Clinician verification controls (`Accept [Doctor Verified ✓]`, `Edit Contour`, `Reject`).
5. **Signature Feature: "WHAT CHANGED SINCE PREVIOUS VISIT?"**
   - 7 interactive KPI cards displaying interval deltas across Volume (`↓ 26.6%`), Diameter (`↓ 11.2%`), Edema, Satellite Lesions, Midline Decompression, Treatment, and Steroid Tapers.
   - **Click-to-Evidence**: Every change card links directly to mathematical formulas and source scan slices in the **Evidence Drawer**.
6. **Clinical Change Matrix**
   - Tabular parameter comparison with clinical significance ratings and direct proof links.
7. **Radiology Reports Comparative Analysis (2-Column View)**
   - Side-by-side report viewer with formal findings, impression, and key findings highlight bar (*Lesion Size*, *Edema*, *Enhancement*, *Midline Shift*).
   - Document uploader (PDF/DOCX/TXT) with simulated OCR extraction.
8. **Cross-Modal MRI vs Report Discrepancy Detection**
   - Automated mismatch alert when a radiology narrative states *"Stable appearance"* while automated volumetrics detect an interval change (e.g., *Meera Sharma +8.4%*).
9. **Clinical Timeline & Visit Milestone Inspector**
   - Horizontal milestone timeline (*JAN → MAR → MAY → AUG*).
   - Interactive slide-over drawer displaying complete historical visit records, MRI metrics, report summaries, treatments, and prescriptions.
10. **AI-Generated Longitudinal Clinical Summary**
    - Natural language synthesis with traceable evidence chips and inline clinician note editor.
11. **Treatment History & Prescription Synchronization**
    - `+ Add New Prescription` modal that validates clinician input and **instantly synchronizes** with Prescription History, the Clinical Timeline, and the Doctor Decision record.
12. **Final Clinical Review & Electronic Sign-Off**
    - 6-point clinical verification checklist that locks the case, applies the **"REVIEW COMPLETED"** seal, and enables printable review report export.

---

## 🚀 Getting Started & Local Hosting

### Option 1: Direct Browser Access
Because NEUROTRACK is built with modular, high-performance web standards and Tailwind CSS, you can simply open `index.html` in any modern web browser or serve it locally.

### Option 2: Run with Python / Node
```bash
# Python 3
python -m http.server 8088

# Or Node.js (npx serve)
npx serve .
```
Then open: **`http://localhost:8088/`**

---

## 📁 Repository Structure

```
├── index.html                   # Master entry point with Google Fonts, Tailwind & Lucide icons
├── server.ps1                   # Lightweight static server script (.NET HttpListener)
├── README.md                    # Project documentation & clinical positioning
├── .gitignore                   # Standard git ignore rules
└── src/
    ├── app.js                   # Master application orchestrator and state controller
    ├── style.css                # Medical design tokens, animations, and scanner effects
    ├── data/
    │   └── demoPatients.js      # Synthetic cohort dataset (Arjun Rao, Meera Sharma, etc.)
    ├── utils/
    │   ├── mriRenderer.js       # Procedural canvas multi-planar MRI & tumor segmentation engine
    │   └── formatters.js        # Volume, delta %, and badge formatting utilities
    └── components/
        ├── Header.js            # Top navigation, doctor profile, active case indicator
        ├── Sidebar.js           # Workstation navigation and quick section jump anchors
        ├── DoctorLogin.js       # Clinician login portal with 1-click quick demo access
        ├── WorklistView.js      # Patient search table with 6 filter categories
        ├── WorkspaceHeader.js   # Patient demographic bar and historical replay toggle
        ├── MRIUploadSection.js  # Input-driven dual MRI upload dropzones
        ├── DualMRIComparison.js # Centerpiece dual MRI viewer with synchronized controls
        ├── WhatChanged.js       # Signature feature: 7 interactive clickable KPI cards
        ├── ChangeMatrix.js      # Cross-modal delta table
        ├── RadiologyReportSection.js # 2-column comparative radiology report viewer
        ├── DiscrepancyAlert.js  # Cross-modal mismatch alert banner
        ├── ClinicalTimeline.js  # Horizontal connected milestone timeline
        ├── AISummaryCard.js     # AI longitudinal narrative with linked evidence buttons
        ├── EvidenceDrawer.js    # Slide-over mathematical & slice proof inspector
        ├── TimelineDrawer.js    # Slide-over visit history drawer
        ├── TreatmentPrescriptionSection.js # Treatment milestones and prescription list
        ├── AddPrescriptionModal.js # Doctor prescription entry form with live timeline sync
        ├── DoctorDecisionSection.js # Observation notes, action dropdown, digital signature
        ├── RecordQualitySection.js # Record completeness & 3.0T scan comparability checklist
        ├── FinalReviewSection.js # Verification checklist and final sign-off workflow
        ├── ReportUploadModal.js # Report document attachment dialog
        ├── FullReportModal.js   # Unformatted full radiology reports modal
        ├── EditSummaryModal.js  # AI summary text customization modal
        ├── SettingsModal.js     # Radiologist AI threshold preferences
        ├── AnalysisModal.js     # 6-stage AI pipeline progress simulation
        └── Toast.js             # Clinical notification toasts
```

---

## 🔬 Tech Stack & Aesthetics

- **Core**: HTML5, Canvas 2D/3D Procedural Rendering, ES6+ Modular JavaScript
- **Styling**: Tailwind CSS & Medical Color System
  - Canvas: `#F4F7FA`
  - Sidebar: `#101828`
  - Primary: `#1570EF`
  - Teal: `#0E9384`
  - Success: `#12B76A`
  - Warning: `#F79009`
  - Critical: `#F04438`
- **Typography**: Inter (Google Fonts) & JetBrains Mono
- **Icons**: Lucide Icons

---

## 📄 License
MIT License • Built for Healthcare Hackathons & Clinician Decision Support Research.
