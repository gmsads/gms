import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Upload,
  RotateCcw,
  Maximize2,
  Minimize2,
  Download,
  Sun,
  Moon,
  Play,
  Pause,
  Trash2,
  Box,
  Sparkles,
  Copy
} from 'lucide-react';
import { BASE_COLORS, get3DConfigForProduct } from '../../utils/product3DConfig';

/* ============================================================
   HELPER: Generate crisp branded placeholder texture for a slot
   ============================================================ */
function createPlaceholderTexture(label, productName, accentHex = '#0F5298') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Rich gradient background
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#0B2545');
  grad.addColorStop(0.55, accentHex);
  grad.addColorStop(1, '#0B2545');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle diagonal stripes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 24;
  for (let i = -canvas.height; i < canvas.width + canvas.height; i += 72) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + canvas.height, canvas.height);
    ctx.stroke();
  }

  // Dashed upload frame
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
  ctx.lineWidth = 5;
  ctx.setLineDash([18, 12]);
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
  ctx.setLineDash([]);

  // GMS Badge
  ctx.fillStyle = '#FBBF24';
  ctx.font = 'bold 28px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GLOBAL MARKETING SOLUTIONS (GMS)', canvas.width / 2, 175);

  // Main Zone Label
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 54px Arial, sans-serif';
  ctx.fillText(label.toUpperCase(), canvas.width / 2, 290);

  // Product Name
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '600 30px Arial, sans-serif';
  const shortName =
    productName && productName.length > 44
      ? `${productName.slice(0, 42)}...`
      : productName || 'Custom Branding Preview';
  ctx.fillText(shortName, canvas.width / 2, 365);

  // Callout pill
  ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
  ctx.fillRect(canvas.width / 2 - 230, 425, 460, 68);
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = 2;
  ctx.strokeRect(canvas.width / 2 - 230, 425, 460, 68);

  ctx.fillStyle = '#FDE68A';
  ctx.font = 'bold 26px Arial, sans-serif';
  ctx.fillText('UPLOAD YOUR IMAGE TO PREVIEW', canvas.width / 2, 468);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/* ============================================================
   BUILD PROCEDURAL 3D MODELS FOR ALL GMS SERVICES
   Returns { group, slotMaterials, baseMaterials, glowMaterials }
   ============================================================ */
function build3DModel(modelType, baseColorHex, slotTextures, isNightGlow) {
  const group = new THREE.Group();
  const slotMaterials = {};
  const baseMaterials = [];
  const glowMaterials = [];

  const baseMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseColorHex),
    roughness: 0.45,
    metalness: 0.15
  });
  baseMaterials.push(baseMat);

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.28,
    metalness: 0.82
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.4,
    metalness: 0.65
  });

  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.85,
    metalness: 0.1
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.12,
    metalness: 0.9
  });

  const makeSlotMaterial = (slotId, glowCapable = false) => {
    const tex = slotTextures[slotId];
    const mat = new THREE.MeshStandardMaterial({
      map: tex || null,
      color: tex ? 0xffffff : new THREE.Color(baseColorHex),
      roughness: 0.35,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    if (glowCapable && tex) {
      mat.emissiveMap = tex;
      mat.emissive = new THREE.Color(isNightGlow ? 0xffffff : 0x000000);
      mat.emissiveIntensity = isNightGlow ? 0.85 : 0;
      glowMaterials.push(mat);
    }
    slotMaterials[slotId] = mat;
    return mat;
  };

  if (modelType === 'canopy') {
    // 4 Corner Steel Poles
    const poleGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.35, 16);
    [
      [-1.35, 1.175, -1.35],
      [1.35, 1.175, -1.35],
      [-1.35, 1.175, 1.35],
      [1.35, 1.175, 1.35]
    ].forEach(([x, y, z]) => {
      const pole = new THREE.Mesh(poleGeo, metalMat);
      pole.position.set(x, y, z);
      pole.castShadow = true;
      group.add(pole);
    });

    // Pyramid Roof
    const topMat = makeSlotMaterial('top', false);
    const roofGeo = new THREE.ConeGeometry(2.05, 0.95, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, topMat);
    roof.position.set(0, 2.82, 0);
    roof.castShadow = true;
    group.add(roof);

    // 4 Top Valance Overhang Flaps (uses top design)
    const valGeo = new THREE.PlaneGeometry(2.8, 0.42);
    const valPositions = [
      { pos: [0, 2.15, 1.4], rotY: 0 },
      { pos: [0, 2.15, -1.4], rotY: Math.PI },
      { pos: [1.4, 2.15, 0], rotY: Math.PI / 2 },
      { pos: [-1.4, 2.15, 0], rotY: -Math.PI / 2 }
    ];
    valPositions.forEach(({ pos, rotY }) => {
      const flap = new THREE.Mesh(valGeo, topMat);
      flap.position.set(...pos);
      flap.rotation.y = rotY;
      flap.castShadow = true;
      group.add(flap);
    });

    // Back Wall Panel
    const backMat = makeSlotMaterial('back', false);
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(2.74, 2.05), backMat);
    backWall.position.set(0, 1.05, -1.36);
    backWall.castShadow = true;
    group.add(backWall);

    // Front Counter Table + Front Skirt Banner
    const frontMat = makeSlotMaterial('front', false);
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.72), darkMetalMat);
    counterTop.position.set(0, 0.92, 1.05);
    group.add(counterTop);

    const frontSkirt = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.9), frontMat);
    frontSkirt.position.set(0, 0.46, 1.42);
    frontSkirt.castShadow = true;
    group.add(frontSkirt);

    group.position.y = -1.25;
  } else if (modelType === 'idcard') {
    // Sleek Vertical PVC ID Card (Front + Back)
    const frontMat = makeSlotMaterial('front', false);
    const backMat = makeSlotMaterial('back', false);
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });

    const cardGeo = new THREE.BoxGeometry(1.75, 2.75, 0.07);
    const card = new THREE.Mesh(cardGeo, [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      frontMat,
      backMat
    ]);
    card.castShadow = true;
    group.add(card);

    // Card Holder Rim / Slot Punch & Metal Clip
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.14), metalMat);
    clip.position.set(0, 1.46, 0);
    group.add(clip);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 12, 24), metalMat);
    ring.position.set(0, 1.66, 0);
    group.add(ring);

    // Lanyard Strap (V shape going up)
    const strapGeo = new THREE.BoxGeometry(0.18, 1.35, 0.03);
    const leftStrap = new THREE.Mesh(strapGeo, baseMat);
    leftStrap.position.set(-0.32, 2.32, 0);
    leftStrap.rotation.z = 0.24;
    group.add(leftStrap);

    const rightStrap = new THREE.Mesh(strapGeo, baseMat);
    rightStrap.position.set(0.32, 2.32, 0);
    rightStrap.rotation.z = -0.24;
    group.add(rightStrap);

    group.position.y = -0.35;
  } else if (modelType === 'visitingCard') {
    const frontMat = makeSlotMaterial('front', false);
    const backMat = makeSlotMaterial('back', false);
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35 });

    const card = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.85, 0.07), [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      frontMat,
      backMat
    ]);
    card.castShadow = true;
    group.add(card);
  } else if (modelType === 'van') {
    // ============================================================
    // REAL INDIAN TATA ACE T-BOARD MOBILE ADVERTISING VAN
    // ============================================================
    const whitePaintMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.28,
      metalness: 0.12
    });
    const cabBodyMat = baseMat; // Allow user to tint cab if desired (defaults to white)
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.18,
      metalness: 0.9
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfde047,
      emissiveIntensity: isNightGlow ? 1.8 : 0.35
    });
    const taillightMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: isNightGlow ? 1.2 : 0.25
    });

    // Undercarriage Chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.22, 1.5), darkMetalMat);
    chassis.position.set(-0.15, 0.44, 0);
    group.add(chassis);

    // Sculpted Tata Ace Cab Profile (ExtrudeGeometry for authentic sloped nose & windshield)
    const cabShape = new THREE.Shape();
    cabShape.moveTo(0.9, 0.46);
    cabShape.lineTo(2.26, 0.46);
    cabShape.lineTo(2.32, 0.92);
    cabShape.lineTo(2.24, 1.28);
    cabShape.lineTo(1.86, 1.98);
    cabShape.lineTo(0.9, 1.98);
    cabShape.closePath();

    const cabGeo = new THREE.ExtrudeGeometry(cabShape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 3
    });
    cabGeo.translate(0, 0, -0.78);
    const cabMesh = new THREE.Mesh(cabGeo, cabBodyMat);
    cabMesh.castShadow = true;
    cabMesh.receiveShadow = true;
    group.add(cabMesh);

    // Sloped Front Windshield
    const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.72), glassMat);
    frontGlass.position.set(2.08, 1.63, 0);
    frontGlass.rotation.y = Math.PI / 2;
    frontGlass.rotation.order = 'YXZ';
    frontGlass.rotation.x = -0.49;
    group.add(frontGlass);

    // Side Cab Windows (Left & Right)
    [-0.815, 0.815].forEach((z) => {
      const sideWin = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.56), glassMat);
      sideWin.position.set(1.48, 1.62, z);
      if (z < 0) sideWin.rotation.y = Math.PI;
      group.add(sideWin);

      // Door handle
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.04), darkMetalMat);
      handle.position.set(1.22, 1.15, z > 0 ? 0.82 : -0.82);
      group.add(handle);

      // Side Mirror
      const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.16), darkMetalMat);
      mirrorArm.position.set(1.94, 1.52, z > 0 ? 0.88 : -0.88);
      group.add(mirrorArm);
      const mirrorHead = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.1), darkMetalMat);
      mirrorHead.position.set(1.94, 1.56, z > 0 ? 0.96 : -0.96);
      group.add(mirrorHead);
    });

    // Front Bumper, Grille & Headlights
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 1.68), darkMetalMat);
    frontBumper.position.set(2.34, 0.54, 0);
    group.add(frontBumper);

    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.84), darkMetalMat);
    grille.position.set(2.33, 0.96, 0);
    group.add(grille);

    [-0.56, 0.56].forEach((z) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.28), headlightMat);
      hl.position.set(2.32, 0.96, z);
      group.add(hl);
    });

    // Materials for the 5 real Tata Ace T-Board branding zones
    const leftMat = makeSlotMaterial('left', true);
    const rightMat = makeSlotMaterial('right', true);
    const frontWingMat = makeSlotMaterial('frontWing', true);
    const skirtMat = makeSlotMaterial('skirt', true);
    const backMat = makeSlotMaterial('back', true);

    // Angled Cab-Top Crown Box (just like real roadshow vans)
    const crownShape = new THREE.Shape();
    crownShape.moveTo(0.88, 2.02);
    crownShape.lineTo(1.95, 2.02);
    crownShape.lineTo(0.88, 2.74);
    crownShape.closePath();
    const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
      depth: 1.52,
      bevelEnabled: false
    });
    crownGeo.translate(0, 0, -0.76);
    const crownBox = new THREE.Mesh(crownGeo, whitePaintMat);
    crownBox.castShadow = true;
    group.add(crownBox);

    // Branded Sloped Front Face of Cab Crown
    const crownFront = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 1.24), frontWingMat);
    crownFront.position.set(1.43, 2.39, 0);
    crownFront.rotation.y = Math.PI / 2;
    crownFront.rotation.order = 'YXZ';
    crownFront.rotation.x = -0.98;
    group.add(crownFront);

    // Lower Flatbed Cargo Skirt Box (White top deck + branded Left, Right & Rear skirts)
    const flatbedCore = new THREE.Mesh(new THREE.BoxGeometry(3.34, 0.66, 1.84), whitePaintMat);
    flatbedCore.position.set(-0.78, 0.86, 0);
    flatbedCore.castShadow = true;
    flatbedCore.receiveShadow = true;
    group.add(flatbedCore);

    const leftSkirt = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.62), skirtMat);
    leftSkirt.position.set(-0.78, 0.86, 0.93);
    group.add(leftSkirt);

    const rightSkirt = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.62), skirtMat);
    rightSkirt.position.set(-0.78, 0.86, -0.93);
    rightSkirt.rotation.y = Math.PI;
    group.add(rightSkirt);

    const rearSkirt = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.62), skirtMat);
    rearSkirt.position.set(-2.46, 0.86, 0);
    rearSkirt.rotation.y = -Math.PI / 2;
    group.add(rearSkirt);

    // Rear Taillights
    [-0.72, 0.72].forEach((z) => {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.24), taillightMat);
      tl.position.set(-2.46, 0.56, z);
      group.add(tl);
    });

    // Tall Front Cross-Wing Panel behind Cab (exact T-Board structure!)
    const crossWingBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.98, 1.84), whitePaintMat);
    crossWingBox.position.set(0.76, 2.18, 0);
    crossWingBox.castShadow = true;
    group.add(crossWingBox);

    // Wing Side Panels (Left & Right outward-facing panels behind cab)
    const wingLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.9), frontWingMat);
    wingLeft.position.set(0.635, 2.18, 0.5);
    wingLeft.rotation.y = -Math.PI / 2;
    group.add(wingLeft);

    const wingRight = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.9), frontWingMat);
    wingRight.position.set(0.635, 2.18, -0.5);
    wingRight.rotation.y = -Math.PI / 2;
    group.add(wingRight);

    const wingOuterLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.9), frontWingMat);
    wingOuterLeft.position.set(0.76, 2.18, 0.928);
    group.add(wingOuterLeft);

    const wingOuterRight = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.9), frontWingMat);
    wingOuterRight.position.set(0.76, 2.18, -0.928);
    wingOuterRight.rotation.y = Math.PI;
    group.add(wingOuterRight);

    // Giant Central T-Board Spine (8ft x 5ft Left & Right Main Boards!)
    const spineBox = new THREE.Mesh(new THREE.BoxGeometry(3.02, 1.98, 0.26), whitePaintMat);
    spineBox.position.set(-0.87, 2.18, 0);
    spineBox.castShadow = true;
    group.add(spineBox);

    const leftMainBoard = new THREE.Mesh(new THREE.PlaneGeometry(2.94, 1.88), leftMat);
    leftMainBoard.position.set(-0.87, 2.18, 0.138);
    group.add(leftMainBoard);

    const rightMainBoard = new THREE.Mesh(new THREE.PlaneGeometry(2.94, 1.88), rightMat);
    rightMainBoard.position.set(-0.87, 2.18, -0.138);
    rightMainBoard.rotation.y = Math.PI;
    group.add(rightMainBoard);

    const backSpineStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.9), backMat);
    backSpineStrip.position.set(-2.388, 2.18, 0);
    backSpineStrip.rotation.y = -Math.PI / 2;
    group.add(backSpineStrip);

    // 4 Realistic Wheels with Recessed Rims & Hubcaps
    const wheelGeo = new THREE.CylinderGeometry(0.39, 0.39, 0.26, 28);
    wheelGeo.rotateX(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.28, 20);
    rimGeo.rotateX(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 14);
    hubGeo.rotateX(Math.PI / 2);

    [
      [1.54, 0.39, 0.82],
      [1.54, 0.39, -0.82],
      [-1.34, 0.39, 0.84],
      [-1.34, 0.39, -0.84]
    ].forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeo, tireMat);
      wheel.position.set(x, y, z);
      wheel.castShadow = true;
      group.add(wheel);
      const rim = new THREE.Mesh(rimGeo, chromeMat);
      rim.position.set(x, y, z);
      group.add(rim);
      const hub = new THREE.Mesh(hubGeo, darkMetalMat);
      hub.position.set(x, y, z);
      group.add(hub);
    });

    group.position.y = -1.25;
  } else if (modelType === 'auto') {
    // ============================================================
    // REAL INDIAN BAJAJ RE AUTO RICKSHAW WITH 4 EXACT BRANDING ZONES
    // Back Side (36"x18" + 5"x3" window), Back Top (30"x10"),
    // Left Side (18"x18"), Right Side (18"x18") + Selectable Hood BG
    // ============================================================
    const autoYellowMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.32,
      metalness: 0.14
    });
    const seatMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.8
    });
    const redLightMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      emissive: 0x991b1b,
      emissiveIntensity: 0.35
    });
    const amberLightMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.35
    });
    const headLampMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfde047,
      emissiveIntensity: 0.5
    });

    // Yellow Floor Pan (connects rear engine bay to front driver cowl)
    const floorPan = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.14, 1.44), autoYellowMat);
    floorPan.position.set(0.02, 0.48, 0);
    floorPan.castShadow = true;
    group.add(floorPan);

    // Yellow Rear Lower Body (Engine Bay)
    const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.72, 1.46), autoYellowMat);
    rearBody.position.set(-0.82, 0.86, 0);
    rearBody.castShadow = true;
    group.add(rearBody);

    // Side Sill Bars along Open Passenger Doorways
    [-0.71, 0.71].forEach((z) => {
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.16, 0.06), autoYellowMat);
      sill.position.set(0.18, 0.58, z);
      group.add(sill);

      // Black Curved Wheel Arch above Rear Wheels
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(0.38, 0.055, 10, 20, Math.PI),
        darkMetalMat
      );
      arch.position.set(-0.82, 0.42, z > 0 ? 0.74 : -0.74);
      group.add(arch);

      // Vertical Silver Door Support Pillar
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.48, 10), metalMat);
      pillar.position.set(0.66, 1.28, z);
      group.add(pillar);

      // Safety side guard rail across doorway
      const guardRail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.05, 8), metalMat);
      guardRail.rotation.z = Math.PI / 2;
      guardRail.position.set(0.15, 0.96, z);
      group.add(guardRail);
    });

    // Passenger Bench Seat & Driver Seat inside
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 1.32), seatMat);
    benchSeat.position.set(-0.42, 0.82, 0);
    group.add(benchSeat);
    const benchBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 1.32), seatMat);
    benchBack.position.set(-0.66, 1.12, 0);
    group.add(benchBack);
    const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.42), seatMat);
    driverSeat.position.set(0.56, 0.8, 0);
    group.add(driverSeat);

    // Yellow Front Sculpted Cowl / Nose
    const frontCowl = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.78, 1.32), autoYellowMat);
    frontCowl.position.set(1.06, 0.88, 0);
    frontCowl.castShadow = true;
    group.add(frontCowl);

    // Front Nose Taper + Round Chrome Headlight + Front Mudguard
    const frontNose = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.92), autoYellowMat);
    frontNose.position.set(1.48, 0.82, 0);
    group.add(frontNose);

    const headlightRim = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 20), metalMat);
    headlightRim.rotation.z = Math.PI / 2;
    headlightRim.position.set(1.61, 0.88, 0);
    group.add(headlightRim);

    const headlightLens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 20), headLampMat);
    headlightLens.rotation.z = Math.PI / 2;
    headlightLens.position.set(1.62, 0.88, 0);
    group.add(headlightLens);

    // Front Windshield Frame + Glass
    const windshieldFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.88, 1.34), autoYellowMat);
    windshieldFrame.position.set(1.24, 1.66, 0);
    windshieldFrame.rotation.z = 0.16;
    group.add(windshieldFrame);

    const frontWindshield = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.72), glassMat);
    frontWindshield.position.set(1.29, 1.66, 0);
    frontWindshield.rotation.y = Math.PI / 2;
    frontWindshield.rotation.order = 'YXZ';
    frontWindshield.rotation.x = -0.16;
    group.add(frontWindshield);

    // Rear Engine Ventilation Slats (2 columns x 5 louvers — exact match to reference!)
    for (let row = 0; row < 5; row++) {
      [-0.22, 0.22].forEach((z) => {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, 0.34), darkMetalMat);
        louver.position.set(-1.29, 0.68 + row * 0.095, z);
        group.add(louver);
      });
    }

    // Rear Tail Lights (Left & Right — Red + Amber stack)
    [-0.56, 0.56].forEach((z) => {
      const redLamp = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.1), redLightMat);
      redLamp.position.set(-1.29, 0.9, z);
      group.add(redLamp);
      const amberLamp = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 0.1), amberLightMat);
      amberLamp.position.set(-1.29, 0.98, z);
      group.add(amberLamp);
    });

    // Rear Bumper & Exhaust Muffler
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 1.36), darkMetalMat);
    rearBumper.position.set(-1.31, 0.52, 0);
    group.add(rearBumper);

    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.65, 12), metalMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(-1.26, 0.38, -0.05);
    group.add(exhaust);

    // ============================================================
    // CURVED REXINE TOP HOOD (Selectable Background Color via baseMat!)
    // ============================================================
    const hoodShape = new THREE.Shape();
    hoodShape.moveTo(-1.28, 1.22);
    hoodShape.lineTo(-1.28, 1.98);
    hoodShape.quadraticCurveTo(-1.25, 2.26, -0.82, 2.26);
    hoodShape.lineTo(0.88, 2.24);
    hoodShape.quadraticCurveTo(1.22, 2.22, 1.26, 2.04);
    hoodShape.lineTo(1.16, 2.02);
    hoodShape.lineTo(-0.36, 2.02);
    hoodShape.lineTo(-0.42, 1.22);
    hoodShape.closePath();

    const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, {
      depth: 1.48,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2
    });
    hoodGeo.translate(0, 0, -0.74);
    const hoodMesh = new THREE.Mesh(hoodGeo, baseMat);
    hoodMesh.castShadow = true;
    group.add(hoodMesh);

    // 3 EXACT AUTO HOOD BRANDING PANELS
    const backSideMat = makeSlotMaterial('back', false);
    const leftSideMat = makeSlotMaterial('left', false);
    const rightSideMat = makeSlotMaterial('right', false);

    // 1. Back Side (36" x 18")
    const backSidePanel = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.68), backSideMat);
    backSidePanel.position.set(-1.312, 1.6, 0);
    backSidePanel.rotation.y = -Math.PI / 2;
    group.add(backSidePanel);

    // Small 5" x 3" rear window cutout at top-center of Back Side panel
    const rearWinFrame = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.25), darkMetalMat);
    rearWinFrame.position.set(-1.316, 1.82, 0);
    group.add(rearWinFrame);
    const rearWinGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.12), glassMat);
    rearWinGlass.position.set(-1.328, 1.82, 0);
    rearWinGlass.rotation.y = -Math.PI / 2;
    group.add(rearWinGlass);

    // 2. Left Side (18" x 18")
    const leftSidePanel = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.72), leftSideMat);
    leftSidePanel.position.set(-0.84, 1.62, 0.765);
    group.add(leftSidePanel);

    // 3. Right Side (18" x 18")
    const rightSidePanel = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.72), rightSideMat);
    rightSidePanel.position.set(-0.84, 1.62, -0.765);
    rightSidePanel.rotation.y = Math.PI;
    group.add(rightSidePanel);

    // 3 Realistic Auto Wheels (1 Front + 2 Rear) with Silver Hubs
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.2, 24);
    wheelGeo.rotateX(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.22, 18);
    rimGeo.rotateX(Math.PI / 2);
    const lugGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.24, 12);
    lugGeo.rotateX(Math.PI / 2);

    [
      [1.36, 0.32, 0],
      [-0.82, 0.32, 0.72],
      [-0.82, 0.32, -0.72]
    ].forEach(([x, y, z]) => {
      const w = new THREE.Mesh(wheelGeo, tireMat);
      w.position.set(x, y, z);
      w.castShadow = true;
      group.add(w);
      const r = new THREE.Mesh(rimGeo, metalMat);
      r.position.set(x, y, z);
      group.add(r);
      const hub = new THREE.Mesh(lugGeo, darkMetalMat);
      hub.position.set(x, y, z);
      group.add(hub);
    });

    group.position.y = -1.1;
  } else if (modelType === 'bus') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.95, 1.65), baseMat);
    body.position.set(0, 1.45, 0);
    body.castShadow = true;
    group.add(body);

    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 1.45), glassMat);
    frontGlass.position.set(2.61, 1.72, 0);
    group.add(frontGlass);

    const leftMat = makeSlotMaterial('left', false);
    const rightMat = makeSlotMaterial('right', false);
    const backMat = makeSlotMaterial('back', false);

    const leftWrap = new THREE.Mesh(new THREE.PlaneGeometry(4.95, 1.65), leftMat);
    leftWrap.position.set(0, 1.42, 0.84);
    group.add(leftWrap);

    const rightWrap = new THREE.Mesh(new THREE.PlaneGeometry(4.95, 1.65), rightMat);
    rightWrap.position.set(0, 1.42, -0.84);
    rightWrap.rotation.y = Math.PI;
    group.add(rightWrap);

    const backWrap = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.65), backMat);
    backWrap.position.set(-2.62, 1.42, 0);
    backWrap.rotation.y = -Math.PI / 2;
    group.add(backWrap);

    const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.28, 24);
    wheelGeo.rotateX(Math.PI / 2);
    [
      [1.65, 0.42, 0.82],
      [1.65, 0.42, -0.82],
      [-1.65, 0.42, 0.82],
      [-1.65, 0.42, -0.82]
    ].forEach(([x, y, z]) => {
      const w = new THREE.Mesh(wheelGeo, tireMat);
      w.position.set(x, y, z);
      group.add(w);
    });

    group.position.y = -1.1;
  } else if (modelType === 'tricycle') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.25), darkMetalMat);
    frame.position.set(-0.2, 0.55, 0);
    group.add(frame);

    // Rear Advertising Display Box
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.75, 1.22), baseMat);
    box.position.set(-0.55, 1.5, 0);
    box.castShadow = true;
    group.add(box);

    const leftMat = makeSlotMaterial('left', false);
    const rightMat = makeSlotMaterial('right', false);
    const backMat = makeSlotMaterial('back', false);

    const lp = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.65), leftMat);
    lp.position.set(-0.55, 1.5, 0.625);
    group.add(lp);

    const rp = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.65), rightMat);
    rp.position.set(-0.55, 1.5, -0.625);
    rp.rotation.y = Math.PI;
    group.add(rp);

    const bp = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 1.65), backMat);
    bp.position.set(-1.515, 1.5, 0);
    bp.rotation.y = -Math.PI / 2;
    group.add(bp);

    // Handlebar stem
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.15, 12), metalMat);
    stem.position.set(1.1, 1.0, 0);
    stem.rotation.z = 0.22;
    group.add(stem);

    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.85, 12), metalMat);
    bar.position.set(0.98, 1.52, 0);
    bar.rotation.x = Math.PI / 2;
    group.add(bar);

    const wheelGeo = new THREE.TorusGeometry(0.36, 0.07, 12, 24);
    [
      [1.25, 0.38, 0],
      [-0.85, 0.38, 0.72],
      [-0.85, 0.38, -0.72]
    ].forEach(([x, y, z]) => {
      const w = new THREE.Mesh(wheelGeo, tireMat);
      w.position.set(x, y, z);
      group.add(w);
    });

    group.position.y = -1.0;
  } else if (modelType === 'signboard') {
    // Illuminated 3D Storefront Sign Board Box
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.8, 0.36), baseMat);
    cabinet.castShadow = true;
    group.add(cabinet);

    // Outer Metallic Trim Frame
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(4.32, 0.09, 0.42), metalMat);
    topTrim.position.set(0, 0.92, 0);
    group.add(topTrim);
    const botTrim = new THREE.Mesh(new THREE.BoxGeometry(4.32, 0.09, 0.42), metalMat);
    botTrim.position.set(0, -0.92, 0);
    group.add(botTrim);

    const frontMat = makeSlotMaterial('front', true);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.02, 1.62), frontMat);
    face.position.set(0, 0, 0.19);
    group.add(face);
  } else if (modelType === 'noparking') {
    // Rigid Weatherproof Gate Sign Board with corner grommets
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.95, 0.08), baseMat);
    board.castShadow = true;
    group.add(board);

    const frontMat = makeSlotMaterial('front', false);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.48, 1.83), frontMat);
    face.position.set(0, 0, 0.045);
    group.add(face);

    const grommetGeo = new THREE.TorusGeometry(0.06, 0.02, 10, 18);
    [
      [-1.12, 0.8, 0.05],
      [1.12, 0.8, 0.05],
      [-1.12, -0.8, 0.05],
      [1.12, -0.8, 0.05]
    ].forEach(([x, y, z]) => {
      const g = new THREE.Mesh(grommetGeo, metalMat);
      g.position.set(x, y, z);
      group.add(g);
    });
  } else if (modelType === 'balloon') {
    // Floating 360° Advertising Sky Balloon Sphere + Tether Rope
    const wrapMat = makeSlotMaterial('wrap', false);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.42, 48, 36), wrapMat);
    sphere.position.set(0, 0.55, 0);
    sphere.castShadow = true;
    group.add(sphere);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.25, 20), baseMat);
    collar.position.set(0, -0.9, 0);
    group.add(collar);

    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 10), metalMat);
    rope.position.set(0, -1.6, 0);
    group.add(rope);
  } else if (modelType === 'standee') {
    // Retractable Roll-Up Standee
    const cassette = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.2, 0.42), metalMat);
    cassette.position.set(0, -1.52, 0);
    cassette.castShadow = true;
    group.add(cassette);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.08, 0.09), metalMat);
    topBar.position.set(0, 1.56, 0);
    group.add(topBar);

    const backPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.08, 12), metalMat);
    backPole.position.set(0, 0.02, -0.1);
    group.add(backPole);

    const frontMat = makeSlotMaterial('front', false);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 3.0), frontMat);
    banner.position.set(0, 0.02, 0.01);
    banner.castShadow = true;
    group.add(banner);
  } else if (modelType === 'screen') {
    // Sleek 3D Digital Display / Monitor / Cinema Screen
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.25, 0.14), darkMetalMat);
    bezel.position.set(0, 0.35, 0);
    bezel.castShadow = true;
    group.add(bezel);

    const frontMat = makeSlotMaterial('front', true);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.56, 2.02), frontMat);
    screen.position.set(0, 0.35, 0.08);
    group.add(screen);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.12), metalMat);
    neck.position.set(0, -1.05, -0.05);
    group.add(neck);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.65), metalMat);
    foot.position.set(0, -1.38, 0.05);
    group.add(foot);
  } else if (modelType === 'print') {
    // Standing 3D Brochure / Flyer / Poster Sheet
    const frontMat = makeSlotMaterial('front', false);
    const backMat = makeSlotMaterial('back', false);
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });

    const sheet = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.95, 0.045), [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      frontMat,
      backMat
    ]);
    sheet.castShadow = true;
    group.add(sheet);
  } else {
    // Default: Highway Unipole Outdoor Hoarding / Billboard
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 2.6, 20), darkMetalMat);
    pillar.position.set(0, -0.85, -0.15);
    pillar.castShadow = true;
    group.add(pillar);

    const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 0.16, 20), darkMetalMat);
    basePlate.position.set(0, -2.15, -0.15);
    group.add(basePlate);

    const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.15, 0.22), darkMetalMat);
    boardFrame.position.set(0, 0.85, 0);
    boardFrame.castShadow = true;
    group.add(boardFrame);

    const frontMat = makeSlotMaterial('front', true);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.96), frontMat);
    face.position.set(0, 0.85, 0.12);
    group.add(face);

    // Top floodlight arms
    [-1.4, 0, 1.4].forEach((x) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.55), metalMat);
      arm.position.set(x, 1.98, 0.25);
      group.add(arm);
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.12, 0.14),
        new THREE.MeshStandardMaterial({
          color: 0xfef08a,
          emissive: 0xfacc15,
          emissiveIntensity: isNightGlow ? 1.8 : 0.3
        })
      );
      lamp.position.set(x, 1.94, 0.52);
      group.add(lamp);
    });

    group.position.y = 0.2;
  }

  return { group, slotMaterials, baseMaterials, glowMaterials };
}

/* ============================================================
   INTERACTIVE THREE.JS CANVAS COMPONENT
   ============================================================ */
function ThreeViewport({
  modelType,
  productName,
  slots,
  uploadedUrls,
  baseColor,
  isNightGlow,
  autoRotate,
  cameraPreset,
  canvasRefExternal,
  tall = false
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const rendererRef = useRef(null);
  const modelStateRef = useRef(null);

  // Initialize Three.js Scene once per modelType
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isNightGlow ? 0x0b1528 : 0xf8fafc);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const isVehicle = ['auto', 'van', 'bus', 'tricycle'].includes(modelType);
    if (isVehicle) {
      camera.position.set(-4.3, 2.0, 4.5);
    } else {
      camera.position.set(3.8, 2.2, 5.2);
    }
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    rendererRef.current = renderer;

    if (canvasRefExternal) {
      canvasRefExternal.current = renderer.domElement;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Clean Studio 3-Point Lighting + Hemisphere Bounce
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xdbeafe, isNightGlow ? 0.35 : 0.95);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, isNightGlow ? 0.25 : 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, isNightGlow ? 0.55 : 1.25);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbfdbfe, isNightGlow ? 0.25 : 0.5);
    fillLight.position.set(-7, 5, -6);
    scene.add(fillLight);

    // Build placeholder textures for initial render
    const initialTextures = {};
    slots.forEach((slot) => {
      initialTextures[slot.id] = createPlaceholderTexture(slot.label, productName, baseColor);
    });

    const built = build3DModel(modelType, baseColor, initialTextures, isNightGlow);
    scene.add(built.group);

    // Soft Studio Contact Shadow Floor placed exactly at the bottom of the 3D model
    const bbox = new THREE.Box3().setFromObject(built.group);
    const floorY = Number.isFinite(bbox.min.y) ? bbox.min.y - 0.01 : -1.25;
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: isNightGlow ? 0.35 : 0.16 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = floorY;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    modelStateRef.current = {
      ...built,
      hemiLight,
      ambientLight,
      keyLight,
      fillLight,
      shadowFloor,
      textures: initialTextures
    };

    // OrbitControls — stays still until user drags, scrolls, or clicks an angle
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.autoRotate = false;
    controlsRef.current = controls;

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.dispose();
      Object.values(initialTextures).forEach((t) => t?.dispose());
      renderer.dispose();
    };
  }, [modelType, productName]);

  // Update autoRotate live
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Update camera preset live
  useEffect(() => {
    const cam = cameraRef.current;
    const ctrls = controlsRef.current;
    if (!cam || !ctrls || !cameraPreset) return;

    const isVehicle = ['auto', 'van', 'bus', 'tricycle'].includes(modelType);
    const presets = isVehicle
      ? {
          iso: [-4.3, 2.0, 4.5],
          front: [5.4, 1.0, 0],
          side: [0, 1.0, 5.8],
          back: [-5.4, 1.0, 0]
        }
      : {
          iso: [3.8, 2.2, 5.2],
          front: [0, 0.5, 5.8],
          side: [5.8, 0.8, 0],
          back: [0, 0.5, -5.8]
        };
    const pos = presets[cameraPreset.name] || presets.iso;
    cam.position.set(...pos);
    ctrls.target.set(0, 0.2, 0);
    ctrls.update();
  }, [cameraPreset, modelType]);

  // Update Base Color live
  useEffect(() => {
    const state = modelStateRef.current;
    if (!state) return;
    state.baseMaterials.forEach((mat) => {
      mat.color.set(baseColor);
    });
  }, [baseColor]);

  // Update Day / Night Glow live
  useEffect(() => {
    const scene = sceneRef.current;
    const state = modelStateRef.current;
    if (!scene || !state) return;

    scene.background = new THREE.Color(isNightGlow ? 0x0b1528 : 0xf8fafc);
    if (state.hemiLight) state.hemiLight.intensity = isNightGlow ? 0.35 : 0.95;
    state.ambientLight.intensity = isNightGlow ? 0.25 : 0.45;
    state.keyLight.intensity = isNightGlow ? 0.55 : 1.25;
    if (state.shadowFloor?.material) {
      state.shadowFloor.material.opacity = isNightGlow ? 0.35 : 0.16;
    }
    state.glowMaterials.forEach((mat) => {
      mat.emissive = new THREE.Color(isNightGlow ? 0xffffff : 0x000000);
      mat.emissiveIntensity = isNightGlow ? 0.85 : 0;
      mat.needsUpdate = true;
    });
  }, [isNightGlow]);

  // Update Slot Textures live when user uploads or clears an image
  useEffect(() => {
    const state = modelStateRef.current;
    if (!state) return;

    const loader = new THREE.TextureLoader();

    slots.forEach((slot) => {
      const mat = state.slotMaterials[slot.id];
      if (!mat) return;

      const uploadedUrl = uploadedUrls[slot.id];
      if (uploadedUrl) {
        loader.load(uploadedUrl, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 8;
          mat.map = tex;
          mat.color.set(0xffffff);
          if (state.glowMaterials.includes(mat)) {
            mat.emissiveMap = tex;
            mat.emissive = new THREE.Color(isNightGlow ? 0xffffff : 0x000000);
            mat.emissiveIntensity = isNightGlow ? 0.85 : 0;
          }
          mat.needsUpdate = true;
        });
      } else {
        const placeholder = createPlaceholderTexture(slot.label, productName, baseColor);
        mat.map = placeholder;
        mat.color.set(0xffffff);
        if (state.glowMaterials.includes(mat)) {
          mat.emissiveMap = placeholder;
        }
        mat.needsUpdate = true;
      }
    });
  }, [uploadedUrls, slots, productName, baseColor, isNightGlow]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${
        tall ? 'h-[280px] sm:h-[380px] lg:h-[460px] xl:h-[520px]' : 'aspect-[4/3]'
      } cursor-grab active:cursor-grabbing select-none`}
    />
  );
}

/* ============================================================
   MAIN EXPORT: PRODUCT 3D PREVIEW & IMAGE UPLOAD STUDIO
   ============================================================ */
export default function Product3DPreview({ product }) {
  const config = useMemo(() => get3DConfigForProduct(product), [product]);
  const [uploadedUrls, setUploadedUrls] = useState({});
  const [baseColor, setBaseColor] = useState(config.defaultColor);
  const [isNightGlow, setIsNightGlow] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [cameraPreset, setCameraPreset] = useState({ name: 'iso', seq: 0 });
  const [fullscreen, setFullscreen] = useState(false);

  const canvasRef = useRef(null);

  // Lock page scroll & allow Escape to close when Fullscreen 3D Studio is open
  useEffect(() => {
    if (!fullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullscreen]);

  // Reset state if navigating to another product
  useEffect(() => {
    setUploadedUrls({});
    setBaseColor(config.defaultColor);
    setIsNightGlow(false);
    setAutoRotate(false);
    setCameraPreset({ name: 'iso', seq: Date.now() });
  }, [product?.slug, product?.id, config.defaultColor]);

  const handleFileUpload = useCallback((slotId, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result;
      if (typeof dataUrl === 'string') {
        setUploadedUrls((prev) => ({ ...prev, [slotId]: dataUrl }));
      }
    };
    reader.readAsDataURL(file);
  }, []);

  const handleApplyToAllSlots = (sourceUrl) => {
    if (!sourceUrl) return;
    const next = {};
    config.slots.forEach((s) => {
      next[s.id] = sourceUrl;
    });
    setUploadedUrls(next);
  };

  const handleClearSlot = (slotId) => {
    setUploadedUrls((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleDownloadSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${(product?.slug || product?.id || 'gms-3d-preview')}-3d-view.png`;
      a.click();
    } catch (err) {
      console.warn('Could not capture 3D snapshot:', err);
    }
  };

  const triggerCamera = (name) => {
    setCameraPreset({ name, seq: Date.now() });
  };

  const uploadedCount = Object.keys(uploadedUrls).length;

  const renderControls = (isWide = false) => (
    <div className="space-y-4">
      {/* Section-by-Section Image Upload Slots */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-heading font-black uppercase tracking-wider text-ink flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5 text-brand-indigo" />
            Upload Your Design ({uploadedCount}/{config.slots.length})
          </span>
          {uploadedCount > 0 && (
            <button
              type="button"
              onClick={() => setUploadedUrls({})}
              className="text-[10px] font-heading font-bold text-red-600 hover:underline"
            >
              Clear All
            </button>
          )}
        </div>

        <div className={`grid grid-cols-1 ${isWide ? 'sm:grid-cols-1' : ''} gap-2.5`}>
          {config.slots.map((slot) => {
            const hasImg = Boolean(uploadedUrls[slot.id]);
            return (
              <div
                key={slot.id}
                className={`p-3 rounded-xl border transition-all ${
                  hasImg
                    ? 'bg-emerald-50/50 border-emerald-300'
                    : 'bg-ivory/70 border-border hover:border-brand-indigo/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-heading font-extrabold text-ink truncate">
                      {slot.label}
                    </p>
                    <p className="text-[10px] text-ink-muted truncate">{slot.hint}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {hasImg && config.slots.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleApplyToAllSlots(uploadedUrls[slot.id])}
                        title="Apply this image to all sides"
                        className="p-1.5 rounded-lg bg-white border border-border text-ink-muted hover:text-brand-indigo transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {hasImg && (
                      <button
                        type="button"
                        onClick={() => handleClearSlot(slot.id)}
                        title="Remove image"
                        className="p-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 transition-opacity">
                      <Upload className="w-3 h-3" />
                      <span>{hasImg ? 'Change' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(slot.id, file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Base / Frame Color & Night LED Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
        <div className="space-y-1.5">
          <span className="text-[10px] font-heading font-black uppercase tracking-wider text-ink-muted block">
            Frame / Base Color
          </span>
          <div className="flex items-center gap-1.5">
            {BASE_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                title={c.name}
                onClick={() => setBaseColor(c.hex)}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  baseColor === c.hex
                    ? 'border-amber-400 scale-110 ring-2 ring-amber-300/40'
                    : 'border-border hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {config.supportsGlow && (
            <button
              type="button"
              onClick={() => setIsNightGlow((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-heading font-bold border transition-colors ${
                isNightGlow
                  ? 'bg-[#0B2545] text-amber-300 border-amber-400/50'
                  : 'bg-ivory text-ink border-border hover:border-brand-indigo'
              }`}
            >
              {isNightGlow ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{isNightGlow ? 'Night LED On' : 'Day View'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadSnapshot}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-heading font-bold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save 3D PNG</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderViewportCard = (tall = false) => (
    <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-border shadow-editorial-lg">
      <ThreeViewport
        modelType={config.modelType}
        productName={product?.name}
        slots={config.slots}
        uploadedUrls={uploadedUrls}
        baseColor={baseColor}
        isNightGlow={isNightGlow}
        autoRotate={autoRotate}
        cameraPreset={cameraPreset}
        canvasRefExternal={canvasRef}
        tall={tall}
      />

      {/* Top Left 3D Model Label */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B2545]/85 backdrop-blur-sm text-amber-300 border border-white/15">
        <Box className="w-3.5 h-3.5" />
        <span className="text-[10px] font-heading font-black uppercase tracking-wider">
          {config.label}
        </span>
      </div>

      {/* Top Right Quick Action Icons */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => triggerCamera('iso')}
          title="Reset 3D camera"
          className="p-2 rounded-lg bg-[#0B2545]/80 backdrop-blur-sm text-white hover:bg-[#0B2545] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setFullscreen((v) => !v)}
          title={fullscreen ? 'Exit fullscreen studio' : 'Expand 3D Studio'}
          className="p-2 rounded-lg bg-amber-400 text-[#0B2545] hover:bg-amber-300 transition-colors shadow"
        >
          {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Bottom Camera Angle Bar */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <span className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm text-[10px] font-heading font-bold text-white/90">
          Drag to rotate 360° • Scroll to zoom
        </span>

        <div className="flex items-center gap-1 pointer-events-auto">
          {[
            { id: 'iso', label: '3D' },
            { id: 'front', label: 'Front' },
            { id: 'side', label: 'Side' },
            { id: 'back', label: 'Back' }
          ].map((angle) => (
            <button
              key={angle.id}
              type="button"
              onClick={() => triggerCamera(angle.id)}
              className="px-2 py-1 rounded-md text-[10px] font-heading font-black uppercase bg-black/60 hover:bg-amber-400 hover:text-[#0B2545] text-white backdrop-blur-sm transition-colors"
            >
              {angle.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="space-y-3">
        {!fullscreen && renderViewportCard(false)}

        <div className="bg-white rounded-2xl border border-border p-4 shadow-editorial">
          {renderControls(false)}
        </div>
      </div>

      {/* FULLSCREEN 3D CUSTOMIZER MODAL (Portaled to document.body so Navbar/Cards never overlap) */}
      {fullscreen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-5"
            onClick={() => setFullscreen(false)}
          >
            <div
              className="w-full max-w-6xl max-h-[92dvh] flex flex-col bg-white rounded-xl sm:rounded-2xl border border-border shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Always-Visible Compact Header */}
              <div className="bg-gms-dark-gradient text-white px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-heading font-black uppercase tracking-widest text-amber-300 truncate">
                      Interactive 3D Design Studio
                    </p>
                    <h3 className="font-heading text-sm sm:text-base font-extrabold text-white truncate">
                      {product?.name}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setFullscreen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 shrink-0"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Close Studio</span>
                </button>
              </div>

              {/* Scrollable Responsive Body (Stacks cleanly on Mobile, 2-Column on Laptop/Desktop) */}
              <div className="flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-5 lg:p-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
                  <div className="lg:col-span-7">{renderViewportCard(true)}</div>
                  <div className="lg:col-span-5">{renderControls(true)}</div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
