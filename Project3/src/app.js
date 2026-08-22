// NEUROTRACK - Master Web Application Controller
// AI-Assisted Longitudinal Brain Tumor Review & Change Intelligence System

import { DEMO_PATIENTS } from './data/demoPatients.js';
import { MRIRenderer } from './utils/mriRenderer.js';
import { showToast } from './components/Toast.js';
import { renderHeader } from './components/Header.js';
import { renderSidebar } from './components/Sidebar.js';
import { renderDoctorLogin } from './components/DoctorLogin.js';
import { renderWorklistView } from './components/WorklistView.js';
import { renderWorkspaceHeader } from './components/WorkspaceHeader.js';
import { renderMRIUploadSection } from './components/MRIUploadSection.js';
import { renderDualMRIComparison } from './components/DualMRIComparison.js';
import { renderWhatChanged } from './components/WhatChanged.js';
import { renderChangeMatrix } from './components/ChangeMatrix.js';
import { renderRadiologyReportSection } from './components/RadiologyReportSection.js';
import { renderDiscrepancyAlert } from './components/DiscrepancyAlert.js';
import { renderClinicalTimeline } from './components/ClinicalTimeline.js';
import { renderAISummaryCard } from './components/AISummaryCard.js';
import { renderTreatmentPrescriptionSection } from './components/TreatmentPrescriptionSection.js';
import { renderDoctorDecisionSection } from './components/DoctorDecisionSection.js';
import { renderRecordQualitySection } from './components/RecordQualitySection.js';
import { renderFinalReviewSection } from './components/FinalReviewSection.js';
import { renderEvidenceDrawer } from './components/EvidenceDrawer.js';
import { renderTimelineDrawer } from './components/TimelineDrawer.js';
import { renderAddPrescriptionModal } from './components/AddPrescriptionModal.js';
import { renderReportUploadModal } from './components/ReportUploadModal.js';
import { renderFullReportModal } from './components/FullReportModal.js';
import { renderEditSummaryModal } from './components/EditSummaryModal.js';
import { renderSettingsModal } from './components/SettingsModal.js';
import { renderAnalysisModal } from './components/AnalysisModal.js';

class NeuroTrackApp {
  constructor() {
    // Load persisted state or initialize with default patient (Arjun Rao)
    this.patients = JSON.parse(JSON.stringify(DEMO_PATIENTS));
    this.activePatient = this.patients[0]; // Arjun Rao (BT-1024)
    
    this.state = {
      isLoggedIn: true, // Default to true for instant demo or can toggle
      doctorName: "Dr. Sarah Lin, MD",
      currentView: "workspace", // 'worklist' | 'workspace'
      searchQuery: "",
      activeFilter: "all",
      
      // MRI Viewer State
      viewer: {
        plane: 'axial', // 'axial' | 'coronal' | 'sagittal' | '3d'
        sliceIndex: 17,
        sequence: 't1_gd',
        showMask: true,
        maskOpacity: 0.65,
        zoom: 1.0,
        pan: { x: 0, y: 0 },
        showUncertainty: false,
        uncertainRegionActive: false
      },

      // Uploaded Scan Files
      uploadedScans: {
        current: { name: "BRAIN_3T_T1GD_20260822.dcm", size: "48.2 MB", date: "22 Aug 2026", imageObj: null },
        previous: { name: "BRAIN_3T_T1GD_20260520.dcm", size: "46.8 MB", date: "20 May 2026", imageObj: null },
        analyzed: true
      },

      // Analysis Simulation
      isAnalyzing: false,
      analysisStep: 1,
      analysisProgress: 0,

      // Historical Replay Mode
      isPreviousReplay: false,

      // Modals & Drawers
      modals: {
        addPrescription: false,
        reportUpload: false,
        fullReport: false,
        editSummary: false,
        settings: false,
        analysisModal: false
      },

      // Active Slide-Over Drawers
      evidenceDrawer: {
        open: false,
        key: 'volume'
      },
      timelineDrawer: {
        open: false,
        event: null
      },

      // Final Review Verification Checklist
      checklist: {
        mri_reviewed: true,
        report_reviewed: true,
        treatment_reviewed: true,
        prescription_reviewed: true,
        uncertainty_reviewed: false,
        discrepancy_reviewed: false
      }
    };

    this.previousCanvasRenderer = null;
    this.currentCanvasRenderer = null;

    this.init();
  }

  init() {
    this.render();
    window.addEventListener('resize', () => {
      if (this.state.currentView === 'workspace' && this.state.isLoggedIn) {
        this.renderCanvases();
      }
    });
  }

  // Master UI Renderer
  render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;

    if (!this.state.isLoggedIn) {
      appEl.innerHTML = renderDoctorLogin();
      this.attachLoginListeners();
      this.refreshIcons();
      return;
    }

    // Main App Shell with Header, Sidebar, and Content Body
    appEl.innerHTML = `
      <div class="flex flex-col min-h-screen bg-surfaceBg">
        ${renderHeader(this.state, () => this.navigate('worklist'), () => this.logout())}
        
        <div class="flex flex-1 overflow-hidden">
          ${renderSidebar(this.state.currentView, this.activePatient)}
          
          <main class="flex-1 overflow-y-auto min-w-0" id="main-scroll-container">
            ${this.state.currentView === 'worklist' ? this.renderWorklistContent() : this.renderWorkspaceContent()}
          </main>
        </div>

        <!-- Slide-Over Drawers -->
        ${renderEvidenceDrawer(this.state.evidenceDrawer, this.activePatient)}
        ${renderTimelineDrawer(this.state.timelineDrawer.event, this.activePatient)}

        <!-- Modals -->
        ${renderAddPrescriptionModal(this.state.modals.addPrescription)}
        ${renderReportUploadModal(this.state.modals.reportUpload)}
        ${renderFullReportModal(this.state.modals.fullReport, this.activePatient)}
        ${renderEditSummaryModal(this.state.modals.editSummary, this.activePatient?.aiSummary)}
        ${renderSettingsModal(this.state.modals.settings)}
        ${this.state.isAnalyzing ? renderAnalysisModal(this.state.analysisStep, this.state.analysisProgress) : ''}
      </div>
    `;

    this.attachGlobalListeners();
    this.refreshIcons();

    // Render Canvas MRI Viewports if in Workspace
    if (this.state.currentView === 'workspace') {
      setTimeout(() => {
        this.renderCanvases();
      }, 50);
    }
  }

  renderWorklistContent() {
    return renderWorklistView(this.patients, this.state.searchQuery, this.state.activeFilter);
  }

  renderWorkspaceContent() {
    const p = this.activePatient;
    const isCompleted = p.status === 'Completed' || p.reviewStatus === 'REVIEW COMPLETED';

    return `
      <!-- Workspace Patient Header Strip -->
      ${renderWorkspaceHeader(p, this.state.isPreviousReplay)}

      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        <!-- Discrepancy Alert Banner (if applicable for patient) -->
        ${renderDiscrepancyAlert(p.discrepancy, () => this.scrollToMri(), () => this.openFullReports())}

        <!-- 01. MRI Upload Section (Input-Driven) -->
        ${renderMRIUploadSection(this.state.uploadedScans, this.state.isAnalyzing)}

        <!-- 02. Current vs Previous MRI Comparison (Centerpiece Dual Viewer) -->
        ${renderDualMRIComparison(this.state.viewer, p)}

        <!-- 03. WHAT CHANGED SINCE PREVIOUS VISIT? (Signature Feature) -->
        <div id="what-changed-section">
          ${renderWhatChanged(p)}
        </div>

        <!-- 04. Clinical Change Matrix Table -->
        ${renderChangeMatrix(p)}

        <!-- 05. RADIOLOGY REPORTS (Required & Visibly Rendered) -->
        ${renderRadiologyReportSection(p.reports, p)}

        <!-- 06. CLINICAL TIMELINE (Required & Visibly Rendered) -->
        ${renderClinicalTimeline(p.timeline, this.state.timelineDrawer.event?.id)}

        <!-- 07. AI-GENERATED LONGITUDINAL SUMMARY -->
        ${renderAISummaryCard(p)}

        <!-- 08. TREATMENT HISTORY & PRESCRIPTION HISTORY -->
        ${renderTreatmentPrescriptionSection(p)}

        <!-- 09. DOCTOR DECISION HISTORY & CURRENT OBSERVATION -->
        ${renderDoctorDecisionSection(p)}

        <!-- 10. RECORD COMPLETENESS & SCAN QUALITY -->
        ${renderRecordQualitySection(p)}

        <!-- 11. FINAL CLINICAL REVIEW & SIGN-OFF -->
        ${renderFinalReviewSection(this.state.checklist, isCompleted)}

      </div>
    `;
  }

  // Refresh Lucide SVGs
  refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Procedural Canvas Rendering
  renderCanvases() {
    const prevCanvas = document.getElementById('canvas-previous-mri');
    const currCanvas = document.getElementById('canvas-current-mri');

    if (prevCanvas) {
      this.previousCanvasRenderer = new MRIRenderer(prevCanvas);
      this.previousCanvasRenderer.renderSlice({
        plane: this.state.viewer.plane,
        sliceIndex: this.state.viewer.sliceIndex,
        maxSlices: 32,
        studyType: 'previous',
        sequence: this.state.viewer.sequence,
        showMask: this.state.viewer.showMask,
        maskOpacity: this.state.viewer.maskOpacity,
        showMeasurements: true,
        showUncertainty: this.state.viewer.showUncertainty || this.state.viewer.uncertainRegionActive,
        zoom: this.state.viewer.zoom,
        pan: this.state.viewer.pan,
        uploadedImage: this.state.uploadedScans.previous?.imageObj,
        patient: this.activePatient,
        uncertainRegionActive: this.state.viewer.uncertainRegionActive
      });
    }

    if (currCanvas) {
      this.currentCanvasRenderer = new MRIRenderer(currCanvas);
      this.currentCanvasRenderer.renderSlice({
        plane: this.state.viewer.plane,
        sliceIndex: this.state.viewer.sliceIndex,
        maxSlices: 32,
        studyType: 'current',
        sequence: this.state.viewer.sequence,
        showMask: this.state.viewer.showMask,
        maskOpacity: this.state.viewer.maskOpacity,
        showMeasurements: true,
        showUncertainty: this.state.viewer.showUncertainty || this.state.viewer.uncertainRegionActive,
        zoom: this.state.viewer.zoom,
        pan: this.state.viewer.pan,
        uploadedImage: this.state.uploadedScans.current?.imageObj,
        patient: this.activePatient,
        uncertainRegionActive: this.state.viewer.uncertainRegionActive
      });
    }
  }

  // Attach Event Handlers
  attachLoginListeners() {
    const form = document.getElementById('login-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const docId = document.getElementById('doctor-id')?.value;
        this.state.isLoggedIn = true;
        this.state.currentView = 'worklist';
        showToast(`Welcome, Dr. Sarah Lin (NPI: ${docId || 'DR-LIN-8842'})`, 'success');
        this.render();
      });
    }

    const quickDemoBtn = document.getElementById('btn-quick-demo');
    if (quickDemoBtn) {
      quickDemoBtn.addEventListener('click', () => {
        this.state.isLoggedIn = true;
        this.state.currentView = 'worklist';
        showToast('Logged in as Dr. Sarah Lin (Senior Neuro-Oncologist)', 'success');
        this.render();
      });
    }
  }

  attachGlobalListeners() {
    // Top Navigation & Sidebar
    document.getElementById('btn-nav-worklist')?.addEventListener('click', () => this.navigate('worklist'));
    document.getElementById('btn-toggle-worklist')?.addEventListener('click', () => {
      this.navigate(this.state.currentView === 'workspace' ? 'worklist' : 'workspace');
    });
    document.getElementById('sidebar-btn-worklist')?.addEventListener('click', () => this.navigate('worklist'));
    document.getElementById('sidebar-btn-workspace')?.addEventListener('click', () => this.navigate('workspace'));
    document.getElementById('btn-back-worklist')?.addEventListener('click', () => this.navigate('worklist'));

    // Settings Modal
    document.getElementById('btn-open-settings')?.addEventListener('click', () => {
      this.state.modals.settings = true;
      this.render();
    });
    document.getElementById('btn-close-settings-modal')?.addEventListener('click', () => {
      this.state.modals.settings = false;
      this.render();
    });
    document.getElementById('btn-save-settings')?.addEventListener('click', () => {
      this.state.modals.settings = false;
      showToast('Workstation preferences saved', 'success');
      this.render();
    });

    // Logout
    document.getElementById('btn-logout')?.addEventListener('click', () => this.logout());

    // Worklist Search & Filter Handlers
    const searchInput = document.getElementById('worklist-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.state.searchQuery = e.target.value;
        this.render();
      });
    }

    document.getElementById('btn-clear-search')?.addEventListener('click', () => {
      this.state.searchQuery = '';
      this.render();
    });

    document.querySelectorAll('.btn-filter-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filter = btn.getAttribute('data-filter');
        this.state.activeFilter = filter;
        this.render();
      });
    });

    // Patient Selection Handlers
    document.querySelectorAll('[data-patient-id], .btn-open-patient').forEach(el => {
      el.addEventListener('click', (e) => {
        const patientId = el.getAttribute('data-patient-id') || el.getAttribute('data-open-patient');
        if (patientId) {
          this.selectPatient(patientId);
        }
      });
    });

    // Replay Mode Toggle
    document.getElementById('btn-toggle-replay')?.addEventListener('click', () => {
      this.state.isPreviousReplay = true;
      showToast(`Viewing Historical Snapshot: ${this.activePatient.previousMriDate}`, 'info');
      this.render();
    });
    document.getElementById('btn-exit-replay')?.addEventListener('click', () => {
      this.state.isPreviousReplay = false;
      showToast('Returned to Current Active Visit', 'success');
      this.render();
    });

    // MRI Upload Triggers
    const dropPrev = document.getElementById('dropzone-previous-mri');
    const inputPrev = document.getElementById('upload-previous-mri-input');
    if (dropPrev && inputPrev) {
      dropPrev.addEventListener('click', () => inputPrev.click());
      inputPrev.addEventListener('change', (e) => this.handleMriFileUpload(e, 'previous'));
    }

    const dropCurr = document.getElementById('dropzone-current-mri');
    const inputCurr = document.getElementById('upload-current-mri-input');
    if (dropCurr && inputCurr) {
      dropCurr.addEventListener('click', () => inputCurr.click());
      inputCurr.addEventListener('change', (e) => this.handleMriFileUpload(e, 'current'));
    }

    document.getElementById('btn-replace-previous-mri')?.addEventListener('click', () => inputPrev?.click());
    document.getElementById('btn-replace-current-mri')?.addEventListener('click', () => inputCurr?.click());
    document.getElementById('btn-remove-previous-mri')?.addEventListener('click', () => {
      this.state.uploadedScans.previous = null;
      showToast('Previous scan removed', 'info');
      this.render();
    });
    document.getElementById('btn-remove-current-mri')?.addEventListener('click', () => {
      this.state.uploadedScans.current = null;
      showToast('Current scan removed', 'info');
      this.render();
    });

    document.getElementById('btn-preload-demo-scans')?.addEventListener('click', () => {
      this.state.uploadedScans.current = { name: "BRAIN_3T_T1GD_20260822.dcm", size: "48.2 MB", date: this.activePatient.latestMriDate, imageObj: null };
      this.state.uploadedScans.previous = { name: "BRAIN_3T_T1GD_20260520.dcm", size: "46.8 MB", date: this.activePatient.previousMriDate, imageObj: null };
      this.state.uploadedScans.analyzed = true;
      showToast('Longitudinal MRI cohort scans loaded into viewer', 'success');
      this.render();
    });

    // Run MRI Analysis Button
    document.getElementById('btn-run-mri-analysis')?.addEventListener('click', () => this.runMriAnalysisPipeline());

    // MRI Viewer Controls Handlers
    document.querySelectorAll('.btn-plane-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const plane = btn.getAttribute('data-plane');
        this.state.viewer.plane = plane;
        this.renderCanvases();
        document.querySelectorAll('.btn-plane-toggle').forEach(b => {
          b.className = b.getAttribute('data-plane') === plane 
            ? 'btn-plane-toggle px-3 py-1 rounded-lg font-bold uppercase text-[11px] bg-brand-600 text-white shadow-sm transition-all'
            : 'btn-plane-toggle px-3 py-1 rounded-lg font-bold uppercase text-[11px] bg-white text-txtSecondary hover:text-txtPrimary border border-borderSubtle transition-all';
        });
      });
    });

    // Slice Scrubber
    const sliceScrubber = document.getElementById('slice-scrubber-input');
    if (sliceScrubber) {
      sliceScrubber.addEventListener('input', (e) => {
        this.state.viewer.sliceIndex = parseInt(e.target.value, 10);
        this.renderCanvases();
      });
    }

    // Sequence Selection
    const seqSelect = document.getElementById('select-sequence-input');
    if (seqSelect) {
      seqSelect.addEventListener('change', (e) => {
        this.state.viewer.sequence = e.target.value;
        this.renderCanvases();
      });
    }

    // Mask Toggle
    document.getElementById('btn-toggle-mask')?.addEventListener('click', () => {
      this.state.viewer.showMask = !this.state.viewer.showMask;
      showToast(`Segmentation Mask: ${this.state.viewer.showMask ? 'ENABLED' : 'DISABLED'}`, 'info', 1500);
      this.render();
    });

    // Opacity Slider
    const opacitySlider = document.getElementById('mask-opacity-input');
    if (opacitySlider) {
      opacitySlider.addEventListener('input', (e) => {
        this.state.viewer.maskOpacity = parseInt(e.target.value, 10) / 100;
        this.renderCanvases();
      });
    }

    // Zoom Controls
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
      this.state.viewer.zoom = Math.min(2.5, this.state.viewer.zoom + 0.15);
      this.render();
    });
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
      this.state.viewer.zoom = Math.max(0.7, this.state.viewer.zoom - 0.15);
      this.render();
    });
    document.getElementById('btn-zoom-reset')?.addEventListener('click', () => {
      this.state.viewer.zoom = 1.0;
      this.state.viewer.pan = { x: 0, y: 0 };
      this.render();
    });

    // Fullscreen Toggle
    document.getElementById('btn-toggle-fullscreen')?.addEventListener('click', () => {
      const container = document.querySelector('.mri-canvas-container');
      if (container && container.requestFullscreen) {
        container.requestFullscreen().catch(() => {});
      }
    });

    // Uncertainty Review Button
    document.getElementById('btn-review-uncertainty')?.addEventListener('click', () => {
      this.state.viewer.uncertainRegionActive = !this.state.viewer.uncertainRegionActive;
      this.renderCanvases();
      this.openEvidenceDrawer('volume');
      showToast(
        this.activePatient.metrics.uncertaintyNote || 
        "Uncertainty zone (68% conf) highlighted on posterior margin. Clinician review required.", 
        'warning', 
        5000
      );
    });

    // Doctor Segmentation Actions (Accept / Edit / Reject)
    document.getElementById('btn-accept-segmentation')?.addEventListener('click', () => {
      this.activePatient.metrics.doctorVerified = true;
      this.state.checklist.uncertainty_reviewed = true;
      showToast('AI Segmentation Accepted & Marked Doctor Verified ✓', 'success');
      this.render();
    });

    document.getElementById('btn-edit-segmentation')?.addEventListener('click', () => {
      showToast('Interactive Contour Editor Mode activated. Slice borders adjusted.', 'info');
      this.activePatient.metrics.doctorVerified = true;
      this.render();
    });

    document.getElementById('btn-reject-segmentation')?.addEventListener('click', () => {
      this.activePatient.metrics.doctorVerified = false;
      showToast('Segmentation flagged for manual radiologist contouring.', 'warning');
      this.render();
    });

    // Evidence Drawer Triggers (from What Changed cards, Change Matrix, and AI summary)
    document.querySelectorAll('[data-evidence-trigger], .btn-evidence-card, .btn-evidence-link, .btn-evidence-chip').forEach(el => {
      el.addEventListener('click', (e) => {
        const key = el.getAttribute('data-evidence-trigger') || 'volume';
        this.openEvidenceDrawer(key);
      });
    });

    document.getElementById('btn-open-evidence-from-summary')?.addEventListener('click', () => this.openEvidenceDrawer('volume'));
    document.getElementById('btn-close-evidence-drawer')?.addEventListener('click', () => this.closeEvidenceDrawer());
    document.getElementById('btn-done-evidence')?.addEventListener('click', () => this.closeEvidenceDrawer());

    // Timeline Milestone Triggers
    document.querySelectorAll('.timeline-milestone-card, [data-timeline-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        const id = el.getAttribute('data-timeline-id');
        const ev = this.activePatient.timeline.find(t => t.id === id);
        if (ev) {
          this.openTimelineDrawer(ev);
        }
      });
    });

    document.getElementById('btn-close-timeline-drawer')?.addEventListener('click', () => this.closeTimelineDrawer());
    document.getElementById('btn-close-timeline-drawer-bottom')?.addEventListener('click', () => this.closeTimelineDrawer());

    // Prescription Modal Triggers & Form Submission
    document.getElementById('btn-open-add-prescription')?.addEventListener('click', () => {
      this.state.modals.addPrescription = true;
      this.render();
    });
    document.getElementById('btn-close-rx-modal')?.addEventListener('click', () => {
      this.state.modals.addPrescription = false;
      this.render();
    });
    document.getElementById('btn-cancel-rx')?.addEventListener('click', () => {
      this.state.modals.addPrescription = false;
      this.render();
    });

    const rxForm = document.getElementById('form-add-prescription');
    if (rxForm) {
      rxForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.saveNewPrescription();
      });
    }

    // Report Upload Modal & Full Reports
    document.getElementById('btn-open-report-upload')?.addEventListener('click', () => {
      this.state.modals.reportUpload = true;
      this.render();
    });
    document.getElementById('btn-close-report-modal')?.addEventListener('click', () => {
      this.state.modals.reportUpload = false;
      this.render();
    });
    document.getElementById('btn-cancel-report-upload')?.addEventListener('click', () => {
      this.state.modals.reportUpload = false;
      this.render();
    });

    const dropReport = document.getElementById('dropzone-report-file');
    const inputReport = document.getElementById('input-report-file');
    if (dropReport && inputReport) {
      dropReport.addEventListener('click', () => inputReport.click());
      inputReport.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const label = document.getElementById('report-file-name-label');
          if (label) label.textContent = `Attached: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        }
      });
    }

    const reportUploadForm = document.getElementById('form-upload-report');
    if (reportUploadForm) {
      reportUploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleReportUploadSubmit();
      });
    }

    document.getElementById('btn-open-full-report')?.addEventListener('click', () => this.openFullReports());
    document.getElementById('btn-close-full-report-modal')?.addEventListener('click', () => {
      this.state.modals.fullReport = false;
      this.render();
    });
    document.getElementById('btn-close-full-report-modal-btn')?.addEventListener('click', () => {
      this.state.modals.fullReport = false;
      this.render();
    });

    // AI Summary Edit Modal
    document.getElementById('btn-edit-summary')?.addEventListener('click', () => {
      this.state.modals.editSummary = true;
      this.render();
    });
    document.getElementById('btn-close-edit-summary-modal')?.addEventListener('click', () => {
      this.state.modals.editSummary = false;
      this.render();
    });
    document.getElementById('btn-cancel-edit-summary')?.addEventListener('click', () => {
      this.state.modals.editSummary = false;
      this.render();
    });

    const summaryForm = document.getElementById('form-edit-summary');
    if (summaryForm) {
      summaryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = document.getElementById('input-edit-summary-text')?.value;
        if (text) {
          this.activePatient.aiSummary = text;
          this.state.modals.editSummary = false;
          showToast('Clinical summary narrative updated', 'success');
          this.render();
        }
      });
    }

    // Doctor Notes Save
    document.getElementById('btn-save-doctor-notes')?.addEventListener('click', () => {
      const notes = document.getElementById('doctor-clinical-notes')?.value;
      const dec = document.getElementById('doctor-decision-text')?.value;
      if (notes) this.activePatient.currentDoctorNotes = notes;
      if (dec) this.activePatient.currentDoctorDecision = dec;
      showToast('Doctor clinical observations and action plan updated', 'success');
    });

    // Discrepancy Alert Handlers
    document.getElementById('btn-discrepancy-review-mri')?.addEventListener('click', () => this.scrollToMri());
    document.getElementById('btn-discrepancy-open-report')?.addEventListener('click', () => this.openFullReports());
    document.getElementById('btn-discrepancy-dismiss')?.addEventListener('click', () => {
      if (this.activePatient.discrepancy) {
        this.activePatient.discrepancy.flagged = false;
      }
      this.state.checklist.discrepancy_reviewed = true;
      showToast('Discrepancy acknowledged by clinician', 'info');
      this.render();
    });
    document.getElementById('btn-dismiss-discrepancy')?.addEventListener('click', () => {
      if (this.activePatient.discrepancy) {
        this.activePatient.discrepancy.flagged = false;
      }
      this.state.checklist.discrepancy_reviewed = true;
      this.render();
    });

    // Final Review Checklist Checkboxes
    document.querySelectorAll('.review-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = cb.getAttribute('data-checklist-id');
        this.state.checklist[id] = cb.checked;
        this.render();
      });
    });

    // Finalize Clinical Review Button
    document.getElementById('btn-finalize-clinical-review')?.addEventListener('click', () => this.finalizeClinicalReview());
    document.getElementById('btn-print-summary')?.addEventListener('click', () => window.print());
  }

  // Navigation Helper
  navigate(view) {
    this.state.currentView = view;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  selectPatient(patientId) {
    const p = this.patients.find(item => item.id === patientId);
    if (p) {
      this.activePatient = p;
      this.state.currentView = 'workspace';
      this.state.isPreviousReplay = false;
      this.state.checklist = {
        mri_reviewed: true,
        report_reviewed: true,
        treatment_reviewed: true,
        prescription_reviewed: true,
        uncertainty_reviewed: p.metrics.doctorVerified,
        discrepancy_reviewed: !p.discrepancy?.flagged
      };
      showToast(`Loaded clinical case for ${p.name} (${p.id})`, 'info');
      this.render();
    }
  }

  logout() {
    this.state.isLoggedIn = false;
    showToast('Signed out of NeuroTrack Workstation', 'info');
    this.render();
  }

  // File Upload Processing
  handleMriFileUpload(e, target = 'current') {
    const file = e.target.files[0];
    if (!file) return;

    const fileData = {
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      date: target === 'current' ? this.activePatient.latestMriDate : this.activePatient.previousMriDate,
      imageObj: null
    };

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          fileData.imageObj = img;
          this.state.uploadedScans[target] = fileData;
          showToast(`Uploaded ${file.name} to ${target.toUpperCase()} MRI Viewport`, 'success');
          this.render();
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    } else {
      this.state.uploadedScans[target] = fileData;
      showToast(`DICOM Sequence ${file.name} attached for ${target.toUpperCase()} study`, 'success');
      this.render();
    }
  }

  // Multi-Stage AI Pipeline Simulation
  runMriAnalysisPipeline() {
    this.state.isAnalyzing = true;
    this.state.analysisStep = 1;
    this.state.analysisProgress = 0;
    this.render();

    const interval = setInterval(() => {
      this.state.analysisProgress += 4;
      if (this.state.analysisProgress >= 18 && this.state.analysisStep < 2) this.state.analysisStep = 2;
      if (this.state.analysisProgress >= 36 && this.state.analysisStep < 3) this.state.analysisStep = 3;
      if (this.state.analysisProgress >= 55 && this.state.analysisStep < 4) this.state.analysisStep = 4;
      if (this.state.analysisProgress >= 75 && this.state.analysisStep < 5) this.state.analysisStep = 5;
      if (this.state.analysisProgress >= 90 && this.state.analysisStep < 6) this.state.analysisStep = 6;

      if (this.state.analysisProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          this.state.isAnalyzing = false;
          this.state.uploadedScans.analyzed = true;
          this.activePatient.reviewStatus = 'AI ANALYSIS COMPLETE';
          showToast('MRI Volumetric Segmentation & Longitudinal Delta Analysis Complete!', 'success', 5000);
          this.render();
        }, 500);
      } else {
        const modalBackdrop = document.getElementById('analysis-modal-backdrop');
        if (modalBackdrop) {
          modalBackdrop.outerHTML = renderAnalysisModal(this.state.analysisStep, this.state.analysisProgress);
          this.refreshIcons();
        }
      }
    }, 90);
  }

  // Drawers & Modal Handlers
  openEvidenceDrawer(key) {
    this.state.evidenceDrawer.open = true;
    this.state.evidenceDrawer.key = key;
    this.render();
  }

  closeEvidenceDrawer() {
    this.state.evidenceDrawer.open = false;
    this.render();
  }

  openTimelineDrawer(event) {
    this.state.timelineDrawer.open = true;
    this.state.timelineDrawer.event = event;
    this.render();
  }

  closeTimelineDrawer() {
    this.state.timelineDrawer.open = false;
    this.state.timelineDrawer.event = null;
    this.render();
  }

  openFullReports() {
    this.state.modals.fullReport = true;
    this.render();
  }

  scrollToMri() {
    const el = document.getElementById('canvas-current-mri');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // Save Prescription with Instant Timeline and Decision Sync
  saveNewPrescription() {
    const medName = document.getElementById('rx-med-name')?.value;
    const dosage = document.getElementById('rx-dosage')?.value;
    const freq = document.getElementById('rx-frequency')?.value;
    const duration = document.getElementById('rx-duration')?.value;
    const notes = document.getElementById('rx-notes')?.value;

    if (!medName || !dosage) {
      showToast('Please enter medicine name and dosage', 'error');
      return;
    }

    const todayDate = "23 Aug 2026";
    const newRx = {
      id: `rx-${Date.now()}`,
      date: todayDate,
      medicine: medName,
      dosage: dosage,
      frequency: freq || "Daily",
      duration: duration || "Ongoing",
      doctor: "Dr. Sarah Lin",
      notes: notes || "Added during clinical review",
      active: true
    };

    // 1. Append to Prescription History
    this.activePatient.prescriptions.unshift(newRx);

    // 2. Append New Milestone Event to Clinical Timeline
    const newTimelineMilestone = {
      id: `event-${Date.now()}`,
      date: todayDate,
      title: `Rx Added: ${medName} ${dosage}`,
      badge: "Clinical Update",
      isCurrent: true,
      mri: { performed: false, date: todayDate, volume: `${this.activePatient.metrics.currentVolume} cm³ (Unchanged)`, status: "Recent study on file" },
      report: { title: "Prescription Modification Note", text: `Prescribed ${medName} ${dosage} (${freq}) for ${duration}. Indication: ${notes || 'Clinician updated regimen'}.` },
      treatment: { title: "Medical Management Update", detail: `Regimen adjusted with ${medName} ${dosage}.` },
      prescription: { title: `${medName} ${dosage}`, detail: `${freq} • ${duration} • Prescribed by Dr. Sarah Lin` },
      decision: { title: "Prescription Authorization", detail: `Approved ${medName} ${dosage}. Documented in patient EHR.` }
    };

    // Unmark prior isCurrent
    this.activePatient.timeline.forEach(t => t.isCurrent = false);
    this.activePatient.timeline.push(newTimelineMilestone);

    // 3. Update Doctor Decision
    this.activePatient.currentDoctorDecision = `Prescribed ${medName} ${dosage} (${freq}). ${this.activePatient.currentDoctorDecision}`;

    // 4. Update Checklist
    this.state.checklist.prescription_reviewed = true;
    this.state.modals.addPrescription = false;

    showToast(`Prescription for ${medName} ${dosage} saved! Clinical Timeline and History updated.`, 'success', 4500);
    this.render();
  }

  // Handle Report Upload Form Submission
  handleReportUploadSubmit() {
    const target = document.querySelector('input[name="reportTarget"]:checked')?.value || 'current';
    const textContent = document.getElementById('report-text-content')?.value;

    if (textContent) {
      if (target === 'current') {
        this.activePatient.reports.current.findings.unshift(textContent);
        this.activePatient.reports.current.filename = "UPLOADED_RAD_REPORT_20260822.pdf";
      } else {
        this.activePatient.reports.previous.findings.unshift(textContent);
        this.activePatient.reports.previous.filename = "UPLOADED_RAD_REPORT_20260520.pdf";
      }
    }

    this.state.modals.reportUpload = false;
    this.state.checklist.report_reviewed = true;
    showToast(`Radiology report uploaded and processed for ${target.toUpperCase()} study!`, 'success');
    this.render();
  }

  // Finalize Clinical Review
  finalizeClinicalReview() {
    // Check all items
    Object.keys(this.state.checklist).forEach(k => this.state.checklist[k] = true);
    this.activePatient.status = 'Completed';
    this.activePatient.reviewStatus = 'REVIEW COMPLETED';
    this.activePatient.priority = 'green';
    this.activePatient.priorityLabel = 'Clinical Review Signed & Completed';

    showToast('✓ Clinical Review Marked Complete! Electronic sign-off recorded.', 'success', 6000);
    this.render();
  }
}

// Instantiate on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.neuroTrackApp = new NeuroTrackApp();
});
