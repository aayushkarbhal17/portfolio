"use client";

import React, { useState, useRef, useEffect } from "react";

// =========================================================================
//  UNIVERSAL SIZING & PHYSICS CONFIGURATION (EDIT PIXELS & VALUES HERE)
//  You can change these pixel values anytime to resize card, strap & mounts!
// =========================================================================
export const ID_CARD_CONFIG = {
  // =========================================================================
  //  1. VERTICAL POSITION (EDIT THIS NUMBER TO MOVE UP OR DOWN)
  //  Decrease this number to move UP   (e.g. 150, 180, 200)
  //  Increase this number to move DOWN (e.g. 240, 280, 320)
  // =========================================================================
  strapLength: 350,

  // --- 2. CARD DIMENSIONS (in pixels) ---
  cardWidth: 450,          // Total width of the ID card in pixels
  cardHeight: 550,         // Total height of the ID card in pixels
  cardRadius: 20,          // Border corner radius of the card

  // --- 3. STRAP & RAIL DIMENSIONS (in pixels) ---
  strapWidth: 20,          // Width of the lanyard ribbon strap (e.g. 16, 20, 24)
  strapStitchWidth: 2.5,   // Width of the orange accent center stitch
  railWidth: 104,          // Width of top ceiling mounting rail (e.g. 80, 104, 120)
  railHeight: 10,          // Height of top ceiling mounting rail
  claspWidth: 26,          // Metal buckle clasp width at card top
  claspHeight: 16,         // Metal buckle clasp height at card top
  holeWidth: 44,           // Lanyard punch hole width
  holeHeight: 10,          // Lanyard punch hole height

  // --- INTERNAL ELEMENT SIZES (in pixels) ---
  photoHeight: 220,        // Height of the developer avatar/photo section (lengthened to fill blank space)
  nameFontSize: 24,        // Font size of developer name
  roleFontSize: 12,        // Font size of developer role title
  qrCodeSize: 76,          // Width & height of QR code on back and front
  barcodeHeight: 38,       // Height of barcode on back
  socialIconSize: 34,      // Width & height of social icon buttons

  // --- FLOATING & WIGGLE PHYSICS ---
  floatSpeed: 1.0,         // Overall floating animation speed multiplier
  floatRangeX: 7,          // Natural floating sway range in pixels (+/-)
  floatRangeY: 6,          // Natural floating bob range in pixels (+/-)
  floatTiltDeg: 3.5,       // Natural floating tilt angle in degrees (+/-)
  springStiffness: 0.075,  // Wiggle spring responsiveness when released (0.04 - 0.12)
  springDamping: 0.12,     // Wiggle oscillation decay / friction (0.08 - 0.20)

  // --- HOVER & DRAG SENSITIVITY ---
  maxMoveX: 24,            // Max horizontal shift on hover (+/- px)
  maxMoveY: 18,            // Max vertical shift on hover (+/- px)
  maxTiltZ: 6,             // Max rotation angle around Z-axis (+/- deg)
  maxTiltX: 5,             // Max 3D tilt angle around X-axis (+/- deg)
};

export interface IDCardLanyardProps {
  name?: string;
  role?: string;
  brand?: string;
  brandTagline?: string;
  pillars?: [string, string, string];
  location?: string;
  idNumber?: string;
  validThru?: string;
  site?: string;
  avatarUrl?: string;
  qrCodeUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  emailUrl?: string;
  anchorX?: string | number;
  anchorY?: number;
  contained?: boolean;
  className?: string;
  totalHeight?: number | null;

  // Optional pixel overrides (falls back to ID_CARD_CONFIG)
  cardWidth?: number;
  cardHeight?: number;
  strapLength?: number;
  strapWidth?: number;
  railWidth?: number;
  railHeight?: number;
  photoHeight?: number;
  maxMoveX?: number;
  maxMoveY?: number;
}

const getStyles = (cfg: typeof ID_CARD_CONFIG) => `
.idcl-container {
  --idcl-ink-faint: var(--muted-color, #7b9ab8);
  --idcl-accent: var(--accent-color, #F28C38);
  --idcl-card: var(--surface-color, #1a2a29);
  --idcl-card-2: var(--surface-alt, #223735);
  --idcl-card-ink: var(--heading-color, #F5F5F5);
  --idcl-card-soft: var(--muted-color, #7b9ab8);
  --idcl-card-line: rgba(180, 205, 237, 0.18);
  --idcl-font-display: 'Space Grotesk', -apple-system, sans-serif;
  --idcl-font-mono: 'JetBrains Mono', 'Consolas', monospace;
  --idcl-font-script: 'Caveat', cursive;
  font-family: 'Inter', system-ui, sans-serif;

  /* Universal Pixel Variables */
  --idcl-card-w: ${cfg.cardWidth}px;
  --idcl-card-h: ${cfg.cardHeight}px;
  --idcl-card-radius: ${cfg.cardRadius}px;
  --idcl-strap-len: ${cfg.strapLength}px;
  --idcl-rail-w: ${cfg.railWidth}px;
  --idcl-rail-h: ${cfg.railHeight}px;
  --idcl-photo-h: ${cfg.photoHeight}px;
  --idcl-hole-w: ${cfg.holeWidth}px;
  --idcl-hole-h: ${cfg.holeHeight}px;
  --idcl-name-size: ${cfg.nameFontSize}px;
  --idcl-role-size: ${cfg.roleFontSize}px;
  --idcl-qr-size: ${cfg.qrCodeSize}px;
  --idcl-barcode-h: ${cfg.barcodeHeight}px;
  --idcl-social-size: ${cfg.socialIconSize}px;

  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  pointer-events: none;
  overflow: visible;
}

[data-theme="light"] .idcl-container {
  --idcl-card: #FFFFFF;
  --idcl-card-2: #f4f7fb;
  --idcl-card-ink: #0D1821;
  --idcl-card-soft: #344966;
  --idcl-card-line: rgba(13, 24, 33, 0.14);
}

.idcl-container * { box-sizing: border-box; }

/* Top Mounting Rail (Anchored to the infinite loop marquee line) */
.idcl-rail {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: var(--idcl-rail-w);
  height: var(--idcl-rail-h);
  background: #000000;
  border-radius: 0 0 5px 5px;
  border-bottom: 2px solid var(--idcl-accent);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.45);
  z-index: 30;
  pointer-events: none;
}

/* Lanyard SVG Strap (Curved ribbon tracks 3D card movement smoothly) */
.idcl-strap-svg {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 600px;
  pointer-events: none;
  z-index: 20;
  overflow: visible;
}

/* Interactive Card Anchor: 3D floating and spring wiggle */
.idcl-card-anchor {
  position: relative;
  width: var(--idcl-card-w);
  height: var(--idcl-card-h);
  margin-top: calc(var(--idcl-strap-len) - 25px);
  perspective: 1400px;
  user-select: none;
  touch-action: none;
  transform-origin: top center;
  z-index: 25;
  pointer-events: auto;
  cursor: grab;
  margin-bottom: 0px;
  will-change: transform;
}

.idcl-card-anchor:active {
  cursor: grabbing;
}

/* 3D Flip Wrapper */
.idcl-flipper {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.34, 1.22, 0.64, 1);
}

.idcl-flipper.idcl-flipped {
  transform: rotateY(180deg);
}

/* Common Card Face */
.idcl-face {
  position: absolute;
  inset: 0;
  border-radius: var(--idcl-card-radius);
  border: 2px solid #000000;
  padding: 20px 22px 18px;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
  box-shadow:
    7px 9px 0px #000000,
    0 24px 45px -10px rgba(0, 0, 0, 0.4);
  background: linear-gradient(170deg, var(--idcl-card), var(--idcl-card-2));
  overflow: hidden;
}

.idcl-sheen {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  mix-blend-mode: overlay;
  opacity: 0.45;
  transition: opacity 0.3s ease;
  z-index: 10;
}

.idcl-card-anchor:hover .idcl-sheen {
  opacity: 0.75;
}

.idcl-front {
  text-align: left;
  pointer-events: auto;
}

.idcl-back {
  transform: rotateY(180deg);
  text-align: left;
  pointer-events: none;
}

.idcl-flipper.idcl-flipped .idcl-front {
  pointer-events: none;
}

.idcl-flipper.idcl-flipped .idcl-back {
  pointer-events: auto;
}

/* Holographic Edge Foil */
.idcl-holo {
  position: absolute;
  top: 16px;
  bottom: 16px;
  right: 6px;
  width: 7.5px;
  border-radius: 5px;
  background: repeating-linear-gradient(125deg, #eef1f7 0%, #cfd6e4 10%, #b9c2d6 20%, #e7ebf3 30%, #eef1f7 40%);
  background-size: 220% 220%;
  animation: idcl-foil 7s linear infinite;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.15), 0 0 6px rgba(255, 255, 255, 0.2);
  z-index: 5;
}

@keyframes idcl-foil {
  to { background-position: 220% 0%; }
}

/* Lanyard Slot Hole */
.idcl-hole {
  width: var(--idcl-hole-w);
  height: var(--idcl-hole-h);
  background: #000000;
  border-radius: 4px;
  margin: 0 auto 12px;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.25);
  z-index: 5;
}

/* Header */
.idcl-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  z-index: 5;
}

.idcl-brand {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.idcl-brand-mark {
  font-size: 16px;
  color: var(--idcl-accent);
  line-height: 1;
  margin-top: 1px;
}

.idcl-brand-text {
  display: flex;
  flex-direction: column;
}

.idcl-brand-text b {
  font-family: var(--idcl-font-display);
  font-weight: 800;
  font-size: 13.5px;
  letter-spacing: 0.03em;
  color: var(--idcl-card-ink);
  line-height: 1.2;
}

.idcl-brand-text small {
  font-family: var(--idcl-font-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--idcl-card-soft);
  font-weight: 600;
}

.idcl-pillars {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.idcl-pillars span {
  font-family: var(--idcl-font-mono);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--idcl-card-soft);
  font-weight: 700;
}

.idcl-pillars i {
  width: 22px;
  height: 2.5px;
  background: var(--idcl-accent);
  margin-top: 2px;
}

/* Photo / Avatar Box */
.idcl-photo {
  position: relative;
  width: 100%;
  height: var(--idcl-photo-h);
  border-radius: 14px;
  background: var(--idcl-card-2);
  border: 2px solid #000000;
  overflow: hidden;
  margin-top: 6px;
  margin-bottom: 14px;
  flex-shrink: 0;
  z-index: 5;
}

.idcl-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 28%;
  display: block;
}

.idcl-verified {
  position: absolute;
  right: 9px;
  bottom: 9px;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: var(--idcl-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #000000;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.idcl-verified svg {
  width: 14px;
  height: 14px;
  stroke: #000000;
}

.idcl-name {
  margin: 0 0 2px;
  font-family: var(--idcl-font-display);
  font-weight: 900;
  font-size: var(--idcl-name-size);
  color: var(--idcl-card-ink);
  letter-spacing: -0.01em;
  line-height: 1.15;
  z-index: 5;
}

.idcl-role {
  margin: 0 0 10px;
  font-family: var(--idcl-font-mono);
  font-size: var(--idcl-role-size);
  color: var(--idcl-accent);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  z-index: 5;
}

.idcl-divider {
  width: 100%;
  height: 1.5px;
  background: var(--idcl-card-line);
  margin-bottom: 12px;
  z-index: 5;
}

.idcl-idrow {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  z-index: 5;
}

.idcl-idrow-labels {
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-family: var(--idcl-font-mono);
}

.idcl-idrow-labels div {
  display: flex;
  gap: 10px;
  align-items: baseline;
}

.idcl-idrow-labels span {
  width: 66px;
  flex-shrink: 0;
  font-size: 9px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--idcl-card-soft);
  font-weight: 600;
}

.idcl-idrow-labels b {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--idcl-card-ink);
}

.idcl-footer {
  width: 100%;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--idcl-card-line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--idcl-font-mono);
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--idcl-card-soft);
  z-index: 5;
}

.idcl-footer i {
  color: var(--idcl-accent);
  font-style: normal;
  margin: 0 4px;
}

/* BACK FACE ELEMENTS */
.idcl-stripe {
  width: 100%;
  height: 32px;
  background: repeating-linear-gradient(45deg, #12141a, #12141a 6px, #1e222b 6px, #1e222b 12px);
  border-radius: 4px;
  margin-bottom: 14px;
  border: 1.5px solid #000000;
  z-index: 5;
}

.idcl-barcode {
  display: flex;
  align-items: flex-end;
  gap: 2.5px;
  height: var(--idcl-barcode-h);
  width: 100%;
  background: #ffffff;
  border-radius: 4px;
  padding: 0 6px;
  margin-bottom: 12px;
  overflow: hidden;
  border: 1.5px solid #000000;
  z-index: 5;
}

.idcl-barcode span {
  width: 2.5px;
  background: #000000;
}

.idcl-idnum {
  margin: 0 0 8px;
  font-family: var(--idcl-font-mono);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--idcl-card-ink);
  letter-spacing: 0.03em;
  display: flex;
  justify-content: space-between;
  z-index: 5;
}

.idcl-idnum em {
  font-style: normal;
  color: var(--idcl-card-soft);
}

.idcl-backrow {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  margin-bottom: 14px;
  z-index: 5;
}

.idcl-qr {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--idcl-qr-size);
  height: var(--idcl-qr-size);
  background: #ffffff;
  padding: 4px;
  border-radius: 6px;
  flex-shrink: 0;
  border: 2px solid #000000;
  box-shadow: 2px 2px 0px #000000;
  z-index: 5;
  overflow: hidden;
}

.idcl-qr img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.idcl-scan {
  font-family: var(--idcl-font-mono);
  font-size: 10px;
  color: var(--idcl-card-soft);
  line-height: 1.55;
  text-align: left;
  z-index: 5;
}

.idcl-scan b {
  color: var(--idcl-card-ink);
  display: block;
  font-size: 10.5px;
  margin-bottom: 3px;
  letter-spacing: 0.02em;
}

.idcl-connect {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  position: relative;
  z-index: 25;
}

.idcl-connect span {
  font-family: var(--idcl-font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--idcl-card-soft);
  font-weight: 700;
}

.idcl-connect-icons {
  display: flex;
  gap: 10px;
  position: relative;
  z-index: 30;
  pointer-events: auto;
}

.idcl-connect-icons a {
  width: var(--idcl-social-size);
  height: var(--idcl-social-size);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--idcl-card);
  border: 2px solid #000000;
  box-shadow: 2px 2px 0px #000000;
  color: var(--idcl-card-ink);
  cursor: pointer;
  pointer-events: auto;
  transform: translateZ(20px);
  transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.idcl-connect-icons a:hover {
  background: var(--idcl-accent);
  color: #000000;
  transform: translateZ(25px) translateY(-3px) scale(1.08);
  box-shadow: 2px 4px 0px #000000;
}

.idcl-connect-icons a:active {
  transform: translateZ(20px) translateY(1px) scale(0.95);
  box-shadow: 1px 1px 0px #000000;
}

.idcl-connect-icons svg {
  width: 17px;
  height: 17px;
  pointer-events: none;
}

.idcl-sig {
  margin-top: auto;
  padding-top: 8px;
  z-index: 5;
}

.idcl-sig .idcl-script {
  font-family: var(--idcl-font-script);
  font-size: 32px;
  color: var(--idcl-card-ink);
  line-height: 1;
}

.idcl-sig small {
  display: block;
  font-family: var(--idcl-font-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--idcl-card-soft);
  border-top: 1px solid var(--idcl-card-line);
  margin-top: 3px;
  padding-top: 4px;
}

/* Subtle flip prompt pill */
.idcl-flip-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--idcl-font-mono);
  font-size: 8.5px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--idcl-accent);
  font-weight: 700;
}
`;

export const IDCardLanyard: React.FC<IDCardLanyardProps> = ({
  name = "Aayush Karbhal",
  role = "Full Stack Developer",
  brand = "AAYUSH KARBHAL",
  brandTagline = "Systems & Applications",
  pillars = ["Architect", "Scale", "Ship"],
  location = "Mumbai, IN",
  idNumber = "AK-2026-DEV",
  validThru = "12/2029",
  site = "aayushkarbhal.dev",
  avatarUrl = "/images/avatar.jpg",
  qrCodeUrl = "/images/qr-code.png",
  githubUrl,
  linkedinUrl,
  emailUrl,
  className = "",
  cardWidth,
  cardHeight,
  strapWidth,
  strapLength,
  railWidth,
  railHeight,
  photoHeight,
  maxMoveX,
  maxMoveY,
}) => {
  // Merge defaults from ID_CARD_CONFIG with any explicit prop overrides
  const cfg = {
    ...ID_CARD_CONFIG,
    ...(cardWidth !== undefined && { cardWidth }),
    ...(cardHeight !== undefined && { cardHeight }),
    ...(strapLength !== undefined && { strapLength }),
    ...(strapWidth !== undefined && { strapWidth }),
    ...(railWidth !== undefined && { railWidth }),
    ...(railHeight !== undefined && { railHeight }),
    ...(photoHeight !== undefined && { photoHeight }),
    ...(maxMoveX !== undefined && { maxMoveX }),
    ...(maxMoveY !== undefined && { maxMoveY }),
  };

  const [isFlipped, setIsFlipped] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardAnchorRef = useRef<HTMLDivElement>(null);
  const barcodeRef = useRef<HTMLDivElement>(null);
  const frontSheenRef = useRef<HTMLDivElement>(null);
  const backSheenRef = useRef<HTMLDivElement>(null);

  // SVG strap elements for dynamic real-time tracking
  const strapShadowRef = useRef<SVGPathElement>(null);
  const strapMainRef = useRef<SVGPathElement>(null);
  const strapStitchRef = useRef<SVGPathElement>(null);
  const claspRef = useRef<SVGRectElement>(null);

  // --- Real-time Physics Engine State (Runs at 60/120fps with zero React lag) ---
  const pos = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const rot = useRef({ x: 0, y: 0, z: 0 });
  const velRot = useRef({ x: 0, y: 0, z: 0 });

  const hoverTarget = useRef({ x: 0, y: 0, rotZ: 0, rotX: 0, rotY: 0 });
  const isHovered = useRef(false);

  // Dragging state
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const dragOffset = useRef({ x: 0, y: 0 });
  const dragMoved = useRef(false);

  // Generate barcode stripes once
  useEffect(() => {
    const barcodeEl = barcodeRef.current;
    if (!barcodeEl) return;

    barcodeEl.innerHTML = "";
    for (let i = 0; i < 34; i++) {
      const bar = document.createElement("span");
      bar.style.height = ((i * 37) % 100 > 38 ? 100 : 52) + "%";
      barcodeEl.appendChild(bar);
    }
  }, []);

  // --- Real-time 3D Floating & Spring Wiggle Animation Loop ---
  useEffect(() => {
    let animId: number;

    const tick = () => {
      const time = performance.now() * 0.001 * cfg.floatSpeed;

      // Organic multi-harmonic ambient floating motion (gentle 3D drift)
      const ambientX = Math.sin(time * 1.35) * cfg.floatRangeX + Math.cos(time * 0.75) * (cfg.floatRangeX * 0.35);
      const ambientY = Math.cos(time * 1.65) * cfg.floatRangeY + Math.sin(time * 2.1) * (cfg.floatRangeY * 0.3);
      const ambientRotZ = Math.sin(time * 1.35) * cfg.floatTiltDeg;
      const ambientRotX = Math.cos(time * 1.65) * (cfg.floatTiltDeg * 0.85);
      const ambientRotY = Math.sin(time * 1.05) * (cfg.floatTiltDeg * 1.1);

      let targetX = 0;
      let targetY = 0;
      let targetRotZ = 0;
      let targetRotX = 0;
      let targetRotY = 0;

      if (isDragging.current) {
        // Direct pointer follow during dragging
        targetX = dragOffset.current.x;
        targetY = dragOffset.current.y;
        targetRotZ = (dragOffset.current.x / cfg.cardWidth) * 18;
        targetRotX = -(dragOffset.current.y / cfg.cardHeight) * 14;
        targetRotY = (dragOffset.current.x / cfg.cardWidth) * 14;
      } else if (isHovered.current) {
        // Cursor tilt/shift combined with subtle living float
        targetX = hoverTarget.current.x + ambientX * 0.35;
        targetY = hoverTarget.current.y + ambientY * 0.35;
        targetRotZ = hoverTarget.current.rotZ + ambientRotZ * 0.35;
        targetRotX = hoverTarget.current.rotX + ambientRotX * 0.35;
        targetRotY = hoverTarget.current.rotY + ambientRotY * 0.35;
      } else {
        // Natural continuous 3D idle floating drift ("left somewhere")
        targetX = ambientX;
        targetY = ambientY;
        targetRotZ = ambientRotZ;
        targetRotX = ambientRotX;
        targetRotY = ambientRotY;
      }

      // Spring physics (spring stiffness + damping gives the natural release wiggle)
      const k = cfg.springStiffness;
      const d = cfg.springDamping;

      vel.current.x += (targetX - pos.current.x) * k - vel.current.x * d;
      pos.current.x += vel.current.x;

      vel.current.y += (targetY - pos.current.y) * k - vel.current.y * d;
      pos.current.y += vel.current.y;

      velRot.current.z += (targetRotZ - rot.current.z) * k - velRot.current.z * d;
      rot.current.z += velRot.current.z;

      velRot.current.x += (targetRotX - rot.current.x) * k - velRot.current.x * d;
      rot.current.x += velRot.current.x;

      velRot.current.y += (targetRotY - rot.current.y) * k - velRot.current.y * d;
      rot.current.y += velRot.current.y;

      // 1. Update Card 3D Transform
      if (cardAnchorRef.current) {
        cardAnchorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) rotateX(${rot.current.x}deg) rotateY(${rot.current.y}deg) rotateZ(${rot.current.z}deg)`;
      }

      // 2. Update Specular Sheen (Shifts lighting highlight with 3D angle)
      const sheenBg = `radial-gradient(circle at ${50 + rot.current.y * 3.5}% ${50 - rot.current.x * 3.5}%, rgba(255, 255, 255, 0.16), transparent 60%)`;
      if (frontSheenRef.current) frontSheenRef.current.style.background = sheenBg;
      if (backSheenRef.current) backSheenRef.current.style.background = sheenBg;

      // 3. Update Lanyard Ribbon Path (Curved organic spline connecting rail to clasp)
      const endX = 150 + pos.current.x;
      const endY = cfg.strapLength + pos.current.y;
      const midX = 150 + (endX - 150) * 0.35;
      const midY = endY * 0.48;
      const strapPath = `M 150 4 Q ${midX} ${midY} ${endX} ${endY}`;

      if (strapShadowRef.current) strapShadowRef.current.setAttribute("d", strapPath);
      if (strapMainRef.current) strapMainRef.current.setAttribute("d", strapPath);
      if (strapStitchRef.current) strapStitchRef.current.setAttribute("d", strapPath);

      // 4. Update Metal Clasp Attachment (Tracks end of strap and rotates slightly with card tilt)
      if (claspRef.current) {
        claspRef.current.setAttribute("x", String(endX - cfg.claspWidth / 2));
        claspRef.current.setAttribute("y", String(endY - cfg.claspHeight / 2));
        claspRef.current.setAttribute(
          "transform",
          `rotate(${rot.current.z * 0.45} ${endX} ${endY})`
        );
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [cfg]);

  // Pointer Hover Tracking
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging.current) return;
    if (!cardAnchorRef.current) return;

    isHovered.current = true;
    const rect = cardAnchorRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = e.clientX - centerX;
    const offsetY = e.clientY - centerY;

    const normX = Math.max(-1, Math.min(1, offsetX / (rect.width / 2)));
    const normY = Math.max(-1, Math.min(1, offsetY / (rect.height / 2)));

    hoverTarget.current.x = normX * cfg.maxMoveX;
    hoverTarget.current.y = normY * cfg.maxMoveY;
    hoverTarget.current.rotZ = normX * cfg.maxTiltZ;
    hoverTarget.current.rotX = -normY * cfg.maxTiltX;
    hoverTarget.current.rotY = normX * (cfg.maxTiltZ * 0.85);
  };

  const handlePointerLeave = () => {
    if (isDragging.current) return;
    isHovered.current = false;
    hoverTarget.current = { x: 0, y: 0, rotZ: 0, rotX: 0, rotY: 0 };
  };

  // Dragging & Click Handling
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // If clicking a link on the back face, let normal navigation occur
    if ((e.target as HTMLElement).closest("a")) return;

    isDragging.current = true;
    dragMoved.current = false;
    dragStart.current = { x: e.clientX, y: e.clientY };

    const handleWindowPointerMove = (moveEv: PointerEvent) => {
      const dx = moveEv.clientX - dragStart.current.x;
      const dy = moveEv.clientY - dragStart.current.y;

      if (Math.hypot(dx, dy) > 5) {
        dragMoved.current = true;
      }

      // Clamp drag boundaries so it feels tethered to the lanyard
      const clampedX = Math.max(-cfg.cardWidth * 0.35, Math.min(cfg.cardWidth * 0.35, dx));
      const clampedY = Math.max(-70, Math.min(70, dy));
      dragOffset.current = { x: clampedX, y: clampedY };
    };

    const handleWindowPointerUp = () => {
      isDragging.current = false;
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);

      // If user did not drag significantly, treat as click to switch side (flip)
      if (!dragMoved.current) {
        setIsFlipped((prev) => !prev);
      }

      // Reset drag offset; spring physics will produce the natural pendulum wiggle!
      dragOffset.current = { x: 0, y: 0 };
    };

    window.addEventListener("pointermove", handleWindowPointerMove);
    window.addEventListener("pointerup", handleWindowPointerUp);
  };

  return (
    <div ref={containerRef} className={`idcl-container ${className}`}>
      <style>{getStyles(cfg)}</style>

      {/* Top Mounting Rail at the infinite loop line */}
      <div className="idcl-rail" />

      {/* Lanyard Strap: Curved ribbon connects rail to clasp, updates smoothly in real-time */}
      <svg
        className="idcl-strap-svg"
        viewBox="0 0 300 600"
        style={{ overflow: "visible" }}
      >
        {/* Shadow Ribbon */}
        <path
          ref={strapShadowRef}
          d="M 150 4 Q 150 50 150 100"
          fill="none"
          stroke="#000000"
          strokeWidth={cfg.strapWidth + 1}
          strokeLinecap="round"
          opacity="0.35"
        />
        {/* Main Ribbon Strap */}
        <path
          ref={strapMainRef}
          d="M 150 4 Q 150 50 150 100"
          fill="none"
          stroke="#0D1821"
          strokeWidth={cfg.strapWidth}
          strokeLinecap="round"
        />
        {/* Orange Center Accent Stitch */}
        <path
          ref={strapStitchRef}
          d="M 150 4 Q 150 50 150 100"
          fill="none"
          stroke="var(--idcl-accent)"
          strokeWidth={cfg.strapStitchWidth}
          strokeLinecap="round"
        />
        {/* Metal Buckle Clasp */}
        <rect
          ref={claspRef}
          x={150 - cfg.claspWidth / 2}
          y={100 - cfg.claspHeight / 2}
          width={cfg.claspWidth}
          height={cfg.claspHeight}
          rx="3"
          fill="#000000"
          stroke="var(--idcl-accent)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Floating 3D ID Card Body */}
      <div
        ref={cardAnchorRef}
        className="idcl-card-anchor"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        title="Drag to swing, click to flip"
      >
        <div className={`idcl-flipper ${isFlipped ? "idcl-flipped" : ""}`}>
          {/* FRONT FACE */}
          <div className="idcl-face idcl-front">
            <div ref={frontSheenRef} className="idcl-sheen" />
            <div className="idcl-hole" />
            <div className="idcl-holo" />

            <div className="idcl-header">
              <div className="idcl-brand">
                <span className="idcl-brand-mark">✦</span>
                <div className="idcl-brand-text">
                  <b>{brand}</b>
                  <small>{brandTagline}</small>
                </div>
              </div>
              <div className="idcl-pillars">
                {pillars.map((p) => (
                  <span key={p}>{p}</span>
                ))}
                <i />
              </div>
            </div>

            {/* Developer Profile Photo */}
            <div className="idcl-photo">
              <img
                src={avatarUrl}
                alt={name}
                loading="eager"
              />
              <span className="idcl-verified" title="Verified Developer">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12l5 5L20 6" />
                </svg>
              </span>
            </div>

            <h3 className="idcl-name">{name}</h3>
            <p className="idcl-role">{role}</p>
            <div className="idcl-divider" />

            <div className="idcl-idrow">
              <div className="idcl-idrow-labels">
                <div>
                  <span>ID</span>
                  <b>{idNumber}</b>
                </div>
                <div>
                  <span>Location</span>
                  <b>{location}</b>
                </div>
                <div>
                  <span>Valid</span>
                  <b>{validThru}</b>
                </div>
              </div>
              <div className="idcl-qr" title="Scan QR Code">
                <img src={qrCodeUrl} alt="Developer QR Code" />
              </div>
            </div>

            <div className="idcl-footer">
              <span>Code<i>•</i>Scale<i>•</i>Ship</span>
              <span className="idcl-flip-badge">Click to flip ⟲</span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="idcl-face idcl-back">
            <div ref={backSheenRef} className="idcl-sheen" />
            <div className="idcl-hole" />
            <div className="idcl-holo" />
            <div className="idcl-stripe" />

            <div className="idcl-idnum">
              <span>NO. {idNumber}</span>
              <em>VALID {validThru}</em>
            </div>
            <div className="idcl-barcode" ref={barcodeRef} />

            <div className="idcl-backrow">
              <div className="idcl-qr" title="Scan QR Code">
                <img src={qrCodeUrl} alt="Portfolio QR Code" />
              </div>
              <div className="idcl-scan">
                <b>Scan for portfolio</b>
                {site}
                <br />
                Full case studies,
                <br />
                source &amp; architecture.
              </div>
            </div>

            <div className="idcl-connect">
              <span>Connect</span>
              <div
                className="idcl-connect-icons"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
              >
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    title="GitHub Profile"
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn Profile"
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                )}
                {emailUrl && (
                  <a
                    href={`mailto:${emailUrl}`}
                    aria-label="Send Email"
                    title={`Email: ${emailUrl}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </a>
                )}
              </div>
            </div>

            <div className="idcl-sig">
              <div className="idcl-script">{name}</div>
              <small>Authorized Developer Signature</small>
            </div>

            <div className="idcl-footer">
              <span>Security Verified</span>
              <span className="idcl-flip-badge">Click to flip ⟲</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDCardLanyard;
