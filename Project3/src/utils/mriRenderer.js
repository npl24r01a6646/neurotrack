// NEUROTRACK - Procedural Medical MRI & Tumor Segmentation Canvas Engine
// Generates realistic multi-planar brain MRIs, multi-class segmentations, measurements, and handles uploaded scans.

export class MRIRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  renderSlice({
    plane = 'axial',        // 'axial' | 'coronal' | 'sagittal' | '3d'
    sliceIndex = 16,        // 1 to 32
    maxSlices = 32,
    studyType = 'current',  // 'previous' | 'current'
    sequence = 't1_gd',     // 't1_gd' | 'flair' | 't2' | 'color'
    showMask = true,
    maskOpacity = 0.65,
    showMeasurements = true,
    showUncertainty = false,
    zoom = 1.0,
    pan = { x: 0, y: 0 },
    uploadedImage = null,
    patient = null,
    uncertainRegionActive = false
  }) {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;
    
    // Clear viewport
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#080C14';
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    // Apply Pan & Zoom centered
    ctx.translate(width / 2 + pan.x, height / 2 + pan.y);
    ctx.scale(zoom, zoom);
    ctx.translate(-width / 2, -height / 2);

    if (plane === '3d') {
      this.render3DVolume(width, height, studyType, showMask, maskOpacity, patient);
    } else if (uploadedImage) {
      // Draw uploaded user image as base slice
      this.renderUploadedImage(uploadedImage, width, height);
      if (showMask) {
        this.renderSegmentationOverlay(plane, sliceIndex, maxSlices, studyType, maskOpacity, showMeasurements, showUncertainty || uncertainRegionActive, width, height, patient);
      }
    } else {
      // Procedurally generate realistic high-definition neuro-radiology MRI slice
      this.renderProceduralBrain(plane, sliceIndex, maxSlices, sequence, width, height);
      if (showMask) {
        this.renderSegmentationOverlay(plane, sliceIndex, maxSlices, studyType, maskOpacity, showMeasurements, showUncertainty || uncertainRegionActive, width, height, patient);
      }
    }

    ctx.restore();

    // Render HUD Overlays (Orientation markers, Slice #, Sequence, Scale bar, Patient ID)
    this.renderHUD({
      width,
      height,
      plane,
      sliceIndex,
      maxSlices,
      studyType,
      sequence,
      zoom,
      patient,
      showUncertainty: showUncertainty || uncertainRegionActive
    });
  }

  renderUploadedImage(img, width, height) {
    const ctx = this.ctx;
    const aspect = img.width / img.height;
    let dw = width * 0.85;
    let dh = dw / aspect;
    if (dh > height * 0.85) {
      dh = height * 0.85;
      dw = dh * aspect;
    }
    const dx = (width - dw) / 2;
    const dy = (height - dh) / 2;

    ctx.drawImage(img, dx, dy, dw, dh);
  }

  renderProceduralBrain(plane, sliceIndex, maxSlices, sequence, width, height) {
    const ctx = this.ctx;
    const cx = width / 2;
    const cy = height / 2;

    // Slice factor (0.0 to 1.0 from top to bottom)
    const factor = Math.sin((sliceIndex / maxSlices) * Math.PI);
    const rx = (width * 0.36) * (0.4 + 0.6 * factor);
    const ry = (height * 0.42) * (0.4 + 0.6 * factor);

    if (factor < 0.15) {
      // Calvarium apex slice
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.5, ry * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1A2333';
      ctx.fill();
      return;
    }

    // 1. Skull / Bone Cortex
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx + 10, ry + 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    // 2. Subdural / CSF Space
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx + 4, ry + 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0B0F17';
    ctx.fill();

    // 3. Brain Parenchyma Outer Ellipse (Cerebral Cortex / Gray Matter)
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    const brainGrad = ctx.createRadialGradient(cx, cy, rx * 0.2, cx, cy, rx);
    if (sequence === 'flair') {
      brainGrad.addColorStop(0, '#3A4256');
      brainGrad.addColorStop(0.7, '#2D3546');
      brainGrad.addColorStop(1, '#182030');
    } else if (sequence === 't2') {
      brainGrad.addColorStop(0, '#4B5569');
      brainGrad.addColorStop(0.7, '#334155');
      brainGrad.addColorStop(1, '#1E293B');
    } else {
      // T1-weighted contrast
      brainGrad.addColorStop(0, '#333C4D');
      brainGrad.addColorStop(0.6, '#28303F');
      brainGrad.addColorStop(1, '#1A202C');
    }
    ctx.fillStyle = brainGrad;
    ctx.fill();

    // 4. White Matter Tracts / Corona Radiata
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.68, ry * 0.72, 0, 0, Math.PI * 2);
    ctx.fillStyle = sequence === 'flair' ? '#252D3D' : '#3E495D';
    ctx.fill();

    // 5. Interhemispheric Fissure / Falx Cerebri
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry + 4);
    ctx.lineTo(cx, cy + ry - 4);
    ctx.strokeStyle = '#0B0F17';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 6. Ventricular System (Lateral Ventricles)
    if (sliceIndex >= 8 && sliceIndex <= 24) {
      const ventFactor = Math.sin(((sliceIndex - 8) / 16) * Math.PI);
      const vWidth = 14 * ventFactor;
      const vHeight = 36 * ventFactor;

      // Left Lateral Ventricle (Frontal Horn & Body)
      ctx.beginPath();
      ctx.ellipse(cx - 16, cy - 4, vWidth, vHeight, -0.15, 0, Math.PI * 2);
      ctx.fillStyle = sequence === 'flair' ? '#0D1117' : (sequence === 't2' ? '#E2E8F0' : '#0B0F17');
      ctx.fill();

      // Right Lateral Ventricle (Slightly compressed due to frontotemporal mass effect in previous, expanded in current)
      ctx.beginPath();
      ctx.ellipse(cx + 16, cy - 4, vWidth * 0.85, vHeight * 0.9, 0.15, 0, Math.PI * 2);
      ctx.fillStyle = sequence === 'flair' ? '#0D1117' : (sequence === 't2' ? '#E2E8F0' : '#0B0F17');
      ctx.fill();

      // Third Ventricle midline slit
      ctx.beginPath();
      ctx.rect(cx - 2, cy - 10, 4, 24 * ventFactor);
      ctx.fillStyle = '#0B0F17';
      ctx.fill();
    }

    // 7. Cortical Sulci & Gyri details
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.6)';
    ctx.lineWidth = 1.5;
    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 8) {
      const x1 = cx + Math.cos(angle) * (rx * 0.82);
      const y1 = cy + Math.sin(angle) * (ry * 0.82);
      const x2 = cx + Math.cos(angle + 0.1) * (rx * 0.98);
      const y2 = cy + Math.sin(angle + 0.1) * (ry * 0.98);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx + Math.cos(angle) * rx * 0.9, cy + Math.sin(angle) * ry * 0.9, x2, y2);
      ctx.stroke();
    }
  }

  renderSegmentationOverlay(plane, sliceIndex, maxSlices, studyType, opacity, showMeasurements, showUncertainty, width, height, patient) {
    const ctx = this.ctx;
    const cx = width / 2;
    const cy = height / 2;

    // Determine tumor location and size based on patient & studyType
    const isCurrent = studyType === 'current';
    const isArjun = !patient || patient.id === 'BT-1024';
    const isMeera = patient && patient.id === 'BT-1031';
    
    // Scale tumor with slice depth (slices 12 to 24 have the tumor)
    const tumorSliceMin = 10;
    const tumorSliceMax = 26;
    if (sliceIndex < tumorSliceMin || sliceIndex > tumorSliceMax) {
      return; // Tumor out of plane
    }

    const depthFactor = Math.sin(((sliceIndex - tumorSliceMin) / (tumorSliceMax - tumorSliceMin)) * Math.PI);
    if (depthFactor <= 0.05) return;

    // Coordinates: Frontotemporal (Right side -> screen left or right depending on radiological convention, let's place in right hemisphere: cx + 48)
    const tx = isMeera ? cx - 52 : cx + 48; // Right frontotemporal for Arjun, Left parietal for Meera
    const ty = isMeera ? cy + 24 : cy - 14;

    // Radius scaling based on Previous (23.7cm³ / 4.8cm) vs Current (17.4cm³ / 4.3cm)
    let tumorRadiusX = (isCurrent ? 28 : 38) * depthFactor;
    let tumorRadiusY = (isCurrent ? 24 : 33) * depthFactor;
    let edemaRadiusX = (isCurrent ? 42 : 58) * depthFactor;
    let edemaRadiusY = (isCurrent ? 36 : 50) * depthFactor;
    let necrosisRadiusX = (isCurrent ? 12 : 18) * depthFactor;
    let necrosisRadiusY = (isCurrent ? 10 : 15) * depthFactor;

    if (isMeera) {
      // Meera had an increase (19.1 -> 20.7 cm³)
      tumorRadiusX = (isCurrent ? 34 : 30) * depthFactor;
      tumorRadiusY = (isCurrent ? 30 : 26) * depthFactor;
      edemaRadiusX = (isCurrent ? 50 : 42) * depthFactor;
      edemaRadiusY = (isCurrent ? 44 : 36) * depthFactor;
    }

    ctx.save();
    ctx.globalAlpha = opacity;

    // 1. Vasogenic Edema (Peritumoral T2/FLAIR Hyperintensity - Green / Cyan)
    ctx.beginPath();
    ctx.ellipse(tx, ty, edemaRadiusX, edemaRadiusY, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(14, 147, 132, 0.45)'; // Teal/Green
    ctx.strokeStyle = 'rgba(14, 147, 132, 0.9)';
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();

    // 2. Active Enhancing Tumor Rim (Red / Coral)
    ctx.beginPath();
    ctx.ellipse(tx, ty, tumorRadiusX, tumorRadiusY, 0.25, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(240, 68, 56, 0.65)'; // Critical Red
    ctx.strokeStyle = 'rgba(240, 68, 56, 0.95)';
    ctx.lineWidth = 2.0;
    ctx.fill();
    ctx.stroke();

    // 3. Central Necrotic / Non-enhancing Core (Yellow)
    if (necrosisRadiusX > 4) {
      ctx.beginPath();
      ctx.ellipse(tx - 3, ty + 2, necrosisRadiusX, necrosisRadiusY, 0.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(247, 144, 9, 0.8)'; // Warning Amber/Yellow
      ctx.strokeStyle = 'rgba(247, 144, 9, 1.0)';
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();
    }

    // 4. Uncertainty Region Highlight (if toggled)
    if (showUncertainty) {
      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(tx + tumorRadiusX * 0.7, ty + tumorRadiusY * 0.7, 18 * depthFactor, 0, Math.PI * 2);
      ctx.strokeStyle = '#F79009';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = 'rgba(247, 144, 9, 0.25)';
      ctx.fill();

      // Uncertainty label
      ctx.fillStyle = '#FEDF89';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillText('⚠ 68% AI Confidence', tx + tumorRadiusX * 0.7 + 10, ty + tumorRadiusY * 0.7 + 16);
      ctx.restore();
    }

    ctx.restore();

    // 5. Clinical Measurement Calipers (if enabled and mid slice)
    if (showMeasurements && sliceIndex === 17) {
      this.renderMeasurementCalipers(tx, ty, tumorRadiusX, tumorRadiusY, isCurrent, isMeera);
    }
  }

  renderMeasurementCalipers(tx, ty, rx, ry, isCurrent, isMeera) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = '#00F0FF';
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.5;

    // Major Axis (Diameter)
    ctx.beginPath();
    ctx.moveTo(tx - rx - 6, ty);
    ctx.lineTo(tx + rx + 6, ty);
    ctx.stroke();

    // Minor Axis (Orthogonal)
    ctx.beginPath();
    ctx.moveTo(tx, ty - ry - 6);
    ctx.lineTo(tx, ty + ry + 6);
    ctx.stroke();

    // Caliper Crossbars
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(tx - rx - 6, ty - 4);
    ctx.lineTo(tx - rx - 6, ty + 4);
    ctx.moveTo(tx + rx + 6, ty - 4);
    ctx.lineTo(tx + rx + 6, ty + 4);
    ctx.stroke();

    // Measurement Pill
    const diamText = isMeera 
      ? (isCurrent ? '4.2 cm' : '3.9 cm')
      : (isCurrent ? '4.3 cm' : '4.8 cm');
    
    ctx.fillStyle = 'rgba(16, 24, 40, 0.85)';
    ctx.fillRect(tx - 32, ty - ry - 24, 64, 18);
    ctx.strokeStyle = '#00F0FF';
    ctx.strokeRect(tx - 32, ty - ry - 24, 64, 18);

    ctx.fillStyle = '#00F0FF';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Ø ${diamText}`, tx, ty - ry - 11);

    ctx.restore();
  }

  render3DVolume(width, height, studyType, showMask, opacity, patient) {
    const ctx = this.ctx;
    const cx = width / 2;
    const cy = height / 2;
    const isCurrent = studyType === 'current';

    // 3D Brain Mesh Wireframe Projection
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 1;

    // Draw 3D Isometric Ellipsoid Grid
    const r = Math.min(width, height) * 0.32;
    for (let i = -4; i <= 4; i++) {
      const yOffset = i * (r / 5);
      const subR = Math.sqrt(Math.max(0, r * r - yOffset * yOffset));
      ctx.beginPath();
      ctx.ellipse(cx, cy + yOffset * 0.6, subR, subR * 0.45, 0.3, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let a = 0; a < Math.PI; a += Math.PI / 6) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * Math.sin(a), r * 0.85, 0.3, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3D Segmented Tumor Core & Edema Sphere
    if (showMask) {
      const tumorR = isCurrent ? 32 : 44;
      const tx = cx + 36;
      const ty = cy - 18;

      // 3D Edema Halo
      const edemaGrad = ctx.createRadialGradient(tx, ty, 5, tx, ty, tumorR * 1.5);
      edemaGrad.addColorStop(0, `rgba(14, 147, 132, ${opacity * 0.8})`);
      edemaGrad.addColorStop(1, 'rgba(14, 147, 132, 0)');
      ctx.fillStyle = edemaGrad;
      ctx.beginPath();
      ctx.arc(tx, ty, tumorR * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // 3D Tumor Mesh
      const tumorGrad = ctx.createRadialGradient(tx - 6, ty - 6, 2, tx, ty, tumorR);
      tumorGrad.addColorStop(0, '#FF8A65');
      tumorGrad.addColorStop(0.6, '#F04438');
      tumorGrad.addColorStop(1, '#991B1B');
      ctx.fillStyle = tumorGrad;
      ctx.beginPath();
      ctx.arc(tx, ty, tumorR, 0, Math.PI * 2);
      ctx.fill();

      // 3D Volume Tag
      const vol = isCurrent ? '17.4 cm³' : '23.7 cm³';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 12px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`3D Vol: ${vol}`, tx, ty + tumorR + 20);
    }

    ctx.restore();
  }

  renderHUD({ width, height, plane, sliceIndex, maxSlices, studyType, sequence, zoom, patient, showUncertainty }) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = '500 11px JetBrains Mono, monospace';
    ctx.fillStyle = '#94A3B8';

    // Top Left: Patient ID & Study Info
    const pName = patient ? patient.name : 'Arjun Rao';
    const pId = patient ? patient.id : 'BT-1024';
    const scanDate = studyType === 'current' ? '22-AUG-2026' : '20-MAY-2026';
    const studyLabel = studyType === 'current' ? 'CURRENT MRI STUDY' : 'PREVIOUS MRI STUDY';
    
    ctx.textAlign = 'left';
    ctx.fillStyle = studyType === 'current' ? '#38BDF8' : '#A78BFA';
    ctx.fillText(`${studyLabel} [${scanDate}]`, 14, 22);

    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(`${pName} | ID: ${pId}`, 14, 38);

    const seqName = sequence === 't1_gd' ? '3D T1-Gd (Contrast)' : (sequence === 'flair' ? 'T2-FLAIR' : (sequence === 't2' ? 'T2-TSE' : 'Multi-Class Color'));
    ctx.fillStyle = '#64748B';
    ctx.fillText(`Seq: ${seqName} | 3.0T`, 14, 54);

    // Top Right: Orientation Marker
    ctx.textAlign = 'right';
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText('A (Anterior)', width - 14, 22);

    // Bottom Left: Slice Index & Zoom Level
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 11px JetBrains Mono, monospace';
    ctx.fillText(`Slice: ${sliceIndex}/${maxSlices} [${plane.toUpperCase()}]`, 14, height - 26);
    ctx.fillText(`Zoom: ${(zoom * 100).toFixed(0)}% | Thk: 1.0mm`, 14, height - 12);

    // Bottom Right: Radiological Right / Left convention
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('R ─── L', width - 14, height - 26);
    ctx.fillText('P (Posterior)', width - 14, height - 12);

    // AI Assisted Watermark badge
    ctx.fillStyle = 'rgba(21, 112, 239, 0.9)';
    ctx.fillRect(width / 2 - 80, 10, 160, 20);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AI-ASSISTED SEGMENTATION', width / 2, 24);

    ctx.restore();
  }
}
