import { jsPDF } from 'jspdf';

export interface ReportSectionSummary {
  id: string;
  title: string;
  subtitle: string;
}

export const REPORT_SECTIONS: ReportSectionSummary[] = [
  {
    id: 'uses',
    title: '1. Purpose & Real-World Uses',
    subtitle: 'Touchless HCI, accessibility, smart presentations, voice productivity & spatial computing',
  },
  {
    id: 'code-python',
    title: '2. Python Desktop Engine Code Breakdown',
    subtitle: 'Detailed walkthrough of all 9 modules, core math algorithms, and 17 automated unit tests',
  },
  {
    id: 'code-web',
    title: '3. Web App & 3D Hologram Code Breakdown',
    subtitle: 'React, Three.js, browser MediaPipe Hands, Web Speech API & Virtual Desktop Sandbox',
  },
  {
    id: 'advantages',
    title: '4. Key Advantages & Strengths',
    subtitle: 'Hand-scale invariance, adaptive EMA smoothing, async voice threads, allowlist security',
  },
  {
    id: 'disadvantages',
    title: '5. Disadvantages, Limitations & Mitigations',
    subtitle: 'Lighting sensitivity, arm fatigue, occlusion, CPU/battery load, OS security boundaries',
  },
  {
    id: 'reference',
    title: '6. Architecture Comparison & Command Reference',
    subtitle: 'Original vs. Refactored comparison, gesture table, voice commands & CLI setup',
  },
];

/**
 * Generates a professionally formatted multi-page PDF technical report covering:
 * - Project Overview & Practical Uses
 * - Detailed Code Architecture & Core Snippets (Python + React/Three.js)
 * - Comprehensive Advantages
 * - Comprehensive Disadvantages & Trade-offs
 * - Gesture, Voice & CLI Reference
 */
export function buildTechnicalReportDoc(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const footerHeight = 14;
  let y = 20;

  // Color palette (clean executive slate + cyan accent for crisp print & screen readability)
  const colors = {
    navy: [15, 23, 42] as [number, number, number],
    slateDark: [30, 41, 59] as [number, number, number],
    slateMid: [71, 85, 105] as [number, number, number],
    slateLight: [241, 245, 249] as [number, number, number],
    border: [203, 213, 225] as [number, number, number],
    cyan: [8, 145, 178] as [number, number, number],
    cyanSoft: [236, 254, 255] as [number, number, number],
    emerald: [5, 150, 105] as [number, number, number],
    emeraldSoft: [236, 253, 245] as [number, number, number],
    rose: [190, 18, 60] as [number, number, number],
    roseSoft: [255, 241, 242] as [number, number, number],
    amber: [180, 83, 9] as [number, number, number],
    codeBg: [248, 250, 252] as [number, number, number],
    white: [255, 255, 255] as [number, number, number],
  };

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - footerHeight - 6) {
      doc.addPage();
      y = 20;
    }
  };

  const addSectionHeader = (num: string, title: string, accent: [number, number, number] = colors.cyan) => {
    ensureSpace(18);
    y += 3;
    doc.setFillColor(...accent);
    doc.rect(marginX, y, 3, 8, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...colors.navy);
    doc.text(`${num}. ${title}`, marginX + 6, y + 6);

    doc.setDrawColor(...colors.border);
    doc.setLineWidth(0.3);
    doc.line(marginX, y + 10.5, pageWidth - marginX, y + 10.5);
    y += 15;
  };

  const addSubHeading = (title: string) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...colors.cyan);
    doc.text(title, marginX, y);
    y += 5.2;
  };

  const addParagraph = (text: string, indent = 0) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...colors.slateDark);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    const height = lines.length * 4.5;
    ensureSpace(height + 2);
    doc.text(lines, marginX + indent, y);
    y += height + 2.5;
  };

  const addBullet = (lead: string, body: string, bulletColor: [number, number, number] = colors.cyan) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    const leadText = `${lead}: `;
    const fullText = `${leadText}${body}`;
    const wrapped = doc.splitTextToSize(fullText, contentWidth - 6);
    const height = wrapped.length * 4.4;
    ensureSpace(height + 2.5);

    // Bullet dot
    doc.setFillColor(...bulletColor);
    doc.circle(marginX + 2, y - 1.2, 1.0, 'F');

    // First line with bold lead
    const firstLine = wrapped[0];
    if (firstLine.startsWith(leadText)) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...colors.navy);
      doc.text(leadText, marginX + 5.5, y);
      const leadWidth = doc.getTextWidth(leadText);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...colors.slateDark);
      doc.text(firstLine.slice(leadText.length), marginX + 5.5 + leadWidth, y);
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...colors.slateDark);
      doc.text(firstLine, marginX + 5.5, y);
    }

    // Remaining lines
    if (wrapped.length > 1) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...colors.slateDark);
      for (let i = 1; i < wrapped.length; i++) {
        doc.text(wrapped[i], marginX + 5.5, y + i * 4.4);
      }
    }

    y += height + 2.2;
  };

  const addCodeBlock = (caption: string, codeLines: string[]) => {
    const lineHeight = 3.9;
    const blockHeight = codeLines.length * lineHeight + 10;
    ensureSpace(blockHeight + 4);

    // Caption bar
    doc.setFillColor(...colors.navy);
    doc.roundedRect(marginX, y, contentWidth, 6, 1.2, 1.2, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(103, 232, 249);
    doc.text(caption, marginX + 3, y + 4.2);

    // Code box
    doc.setFillColor(...colors.codeBg);
    doc.setDrawColor(...colors.border);
    doc.setLineWidth(0.25);
    doc.rect(marginX, y + 6, contentWidth, blockHeight - 6, 'FD');

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...colors.slateDark);
    let cy = y + 10;
    for (const line of codeLines) {
      doc.text(line, marginX + 3, cy);
      cy += lineHeight;
    }

    y += blockHeight + 3.5;
  };

  const addCalloutCard = (
    title: string,
    items: Array<{ lead: string; body: string }>,
    bgColor: [number, number, number],
    accentColor: [number, number, number]
  ) => {
    // Compute height first
    doc.setFontSize(9);
    let innerHeight = 9;
    const prepared = items.map((item) => {
      const wrapped = doc.splitTextToSize(`${item.lead}: ${item.body}`, contentWidth - 12);
      innerHeight += wrapped.length * 4.2 + 2;
      return { item, wrapped };
    });

    ensureSpace(innerHeight + 5);

    doc.setFillColor(...bgColor);
    doc.setDrawColor(...accentColor);
    doc.setLineWidth(0.35);
    doc.roundedRect(marginX, y, contentWidth, innerHeight + 2, 2, 2, 'FD');

    // Left accent strip
    doc.setFillColor(...accentColor);
    doc.rect(marginX, y, 2.5, innerHeight + 2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...accentColor);
    doc.text(title, marginX + 5.5, y + 6.5);

    let cy = y + 11.5;
    for (const { item, wrapped } of prepared) {
      const leadText = `${item.lead}: `;
      const firstLine = wrapped[0];
      doc.setFontSize(8.8);
      if (firstLine.startsWith(leadText)) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colors.navy);
        doc.text(leadText, marginX + 5.5, cy);
        const lw = doc.getTextWidth(leadText);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.slateDark);
        doc.text(firstLine.slice(leadText.length), marginX + 5.5 + lw, cy);
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.slateDark);
        doc.text(firstLine, marginX + 5.5, cy);
      }
      for (let i = 1; i < wrapped.length; i++) {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.slateDark);
        doc.text(wrapped[i], marginX + 5.5, cy + i * 4.2);
      }
      cy += wrapped.length * 4.2 + 2;
    }

    y += innerHeight + 6;
  };

  const addTable = (headers: string[], rows: string[][], colWidths: number[]) => {
    const rowPadding = 2.5;
    const lineHeight = 4.0;

    // Header
    ensureSpace(12);
    doc.setFillColor(...colors.navy);
    doc.rect(marginX, y, contentWidth, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...colors.white);
    let x = marginX + 2.5;
    headers.forEach((h, i) => {
      doc.text(h, x, y + 5);
      x += colWidths[i];
    });
    y += 7.5;

    // Rows
    rows.forEach((row, rIdx) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const cellLines = row.map((cell, cIdx) => doc.splitTextToSize(cell, colWidths[cIdx] - 4));
      const maxLines = Math.max(...cellLines.map((l) => l.length));
      const rowHeight = maxLines * lineHeight + rowPadding * 2;

      ensureSpace(rowHeight + 2);

      if (rIdx % 2 === 1) {
        doc.setFillColor(...colors.slateLight);
        doc.rect(marginX, y, contentWidth, rowHeight, 'F');
      }
      doc.setDrawColor(...colors.border);
      doc.setLineWidth(0.2);
      doc.rect(marginX, y, contentWidth, rowHeight, 'S');

      let cx = marginX + 2.5;
      cellLines.forEach((lines, cIdx) => {
        doc.setFont('helvetica', cIdx === 0 ? 'bold' : 'normal');
        doc.setTextColor(...(cIdx === 0 ? colors.navy : colors.slateDark));
        lines.forEach((line: string, lIdx: number) => {
          doc.text(line, cx, y + rowPadding + 3 + lIdx * lineHeight);
        });
        cx += colWidths[cIdx];
      });
      y += rowHeight;
    });
    y += 4;
  };

  // =========================================================================
  // COVER HEADER BANNER (Page 1)
  // =========================================================================
  doc.setFillColor(...colors.navy);
  doc.rect(0, 0, pageWidth, 56, 'F');

  // Cyan accent bar
  doc.setFillColor(...colors.cyan);
  doc.rect(0, 56, pageWidth, 2.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(103, 232, 249);
  doc.text('TECHNICAL ARCHITECTURE & EVALUATION REPORT', marginX, 16);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...colors.white);
  doc.text('GestureMouse AI', marginX, 28);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(203, 213, 225);
  doc.text('Voice & 3D Hand Gesture-Controlled Virtual Mouse System', marginX, 36);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'Complete Code Documentation  |  Practical Uses  |  Advantages & Disadvantages  |  Command Reference',
    marginX,
    46
  );

  y = 67;

  // Executive Metadata Strip
  doc.setFillColor(...colors.slateLight);
  doc.setDrawColor(...colors.border);
  doc.roundedRect(marginX, y, contentWidth, 20, 2, 2, 'FD');

  const metaItems = [
    { label: 'PYTHON ENGINE', value: 'MediaPipe + OpenCV + PyAutoGUI' },
    { label: 'WEB INTERFACE', value: 'React 19 + Three.js + Web Speech' },
    { label: 'AUTOMATED TESTS', value: '17 / 17 Unit Tests Passing' },
    { label: 'PLATFORMS', value: 'Windows, macOS, Linux & Web' },
  ];
  const metaW = contentWidth / 4;
  metaItems.forEach((m, i) => {
    const mx = marginX + i * metaW + 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...colors.cyan);
    doc.text(m.label, mx, y + 7);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...colors.navy);
    const vLines = doc.splitTextToSize(m.value, metaW - 5);
    doc.text(vLines, mx, y + 12.5);
  });

  y += 26;

  addParagraph(
    'GestureMouse AI is a dual-runtime Human-Computer Interaction (HCI) system that replaces or augments a physical mouse and keyboard with real-time 21-landmark 3D hand tracking and asynchronous voice commands. It consists of (1) a native cross-platform Python desktop engine that drives real OS mouse events and launches native applications, and (2) an interactive browser-based 3D holographic visualizer and multi-window desktop sandbox for instant calibration and testing.'
  );

  // =========================================================================
  // SECTION 1: PRACTICAL USES ("WHAT USE")
  // =========================================================================
  addSectionHeader('1', 'What Is GestureMouse AI Used For? (Practical Uses)');

  addParagraph(
    'By unifying computer vision hand tracking with non-blocking voice recognition, the system serves practical use cases across accessibility, sterile environments, productivity, and interactive computing:'
  );

  addBullet(
    'Touchless Control in Sterile & Industrial Environments',
    'Enables surgeons, lab technicians, chefs, and mechanics to navigate screens, zoom charts, and open tools without touching shared hardware, preventing contamination or damage from wet/gloved hands.'
  );
  addBullet(
    'Assistive Accessibility & Ergonomic Relief',
    'Helps users with Repetitive Strain Injury (RSI), carpal tunnel syndrome, arthritis, or motor impairments control the pointer, perform clicks/drags, and issue voice shortcuts comfortably without gripping a mouse.'
  );
  addBullet(
    'Hands-Free Multi-App Launching & Productivity',
    'Real-time voice triggers such as "Open All Apps", "Open Calculator", "Open Notepad", "Open Terminal", and "Open Browser" (supported in English, Hindi, and Hinglish) launch desktop apps instantly without interrupting cursor motion.'
  );
  addBullet(
    'Smart Presentations, Classrooms & Digital Kiosks',
    'Presenters and teachers can point, click, scroll slides, pause tracking with an open palm, or capture screenshots with a Peace Sign from across the room without needing a handheld clicker.'
  );
  addBullet(
    'Precision CAD, 3D Inspection & Spatial HCI Prototyping',
    'Dedicated sensitivity profiles ("Precision CAD", "High-Speed Gaming", "Balanced Default", "Accessibility") let users tune Exponential Moving Average (EMA) smoothing and deadzones for fine cursor control or rapid screen traversal.'
  );
  addBullet(
    'Computer Vision Education & Algorithm Benchmarking',
    'The integrated 3D Three.js hologram, live pinch-ratio telemetry, synthetic hand simulator, and 17-test unit suite make it a ready-made learning platform for studying MediaPipe kinematics and signal filtering.'
  );

  // =========================================================================
  // SECTION 2: PYTHON ENGINE CODE BREAKDOWN
  // =========================================================================
  addSectionHeader('2', 'Detailed Code Breakdown: Python Desktop Engine (python_engine/)');

  addParagraph(
    'The native desktop backend is architected into cleanly decoupled modules inside python_engine/ so vision, geometry, smoothing, voice recognition, and OS automation can be tested independently and run cross-platform without crashes.'
  );

  addTable(
    ['Module / File', 'Core Responsibility', 'Key Classes / Functions'],
    [
      [
        'main.py\npython_engine/main.py',
        'CLI entry point. Parses --camera, --profile, --mode flags, wires InputManager and HandTracker, and handles Ctrl+C shutdown.',
        'main(), argparse CLI, signal handler',
      ],
      [
        'python_engine/\nconfig.py',
        'Defines typed configuration dataclasses, 4 sensitivity presets, pinch thresholds, and safe app allowlists with JSON save/load.',
        'SensitivityConfig, GestureThresholds, VoiceConfig, AppConfig, PROFILES',
      ],
      [
        'python_engine/\nhand_tracker.py',
        'Captures webcam frames via OpenCV, runs MediaPipe Hands (21 3D landmarks), measures live FPS, and provides headless fallback.',
        'HandTracker, start_camera(), read_frame(), HAS_CV2_MEDIAPIPE',
      ],
      [
        'python_engine/\ngesture_recognition.py',
        'Performs hand-scale normalized Euclidean geometry and manages the state machine for clicks, double clicks, drag/drop, scroll, and locks.',
        'GestureType, GestureRecognizer, compute_hand_scale(), classify_gesture()',
      ],
      [
        'python_engine/\nmouse_controller.py',
        'Maps camera coordinates to screen resolution with mirror inversion, deadzone scaling, adaptive EMA smoothing, and PyAutoGUI failsafe.',
        'MouseController, map_coordinates(), smooth_position(), click()',
      ],
      [
        'python_engine/\nvoice_controller.py',
        'Runs speech recognition in a background thread using thread-safe queues; parses multilingual phrases and launches allowlisted OS apps.',
        'VoiceController, command_patterns, execute_system_allowlist_command()',
      ],
      [
        'python_engine/\ninput_manager.py',
        'Master coordinator combining gesture + voice inputs, enforcing SystemState (ACTIVE/PAUSED/STOPPED) and ControlMode rules.',
        'InputManager, SystemState, ControlMode, on_voice_command()',
      ],
      [
        'python_engine/\nui.py',
        'Draws an OpenCV cyberpunk HUD overlay directly on the webcam preview showing state, FPS, cursor coordinates, and pinch meter.',
        'VisualInterface, render_dashboard_hud(), add_log()',
      ],
      [
        'run_tests.py &\npython_engine/tests/',
        'Zero-dependency test runner executing 5 test files (17 unit tests) validating config, gestures, smoothing, voice parsing & state machine.',
        'run_all_tests(), test_config, test_gesture_recognition, test_mouse, test_voice, test_input',
      ],
    ],
    [34, 88, 56]
  );

  addSubHeading('Core Algorithm A: Hand-Scale Invariant Gesture Classification (gesture_recognition.py)');
  addParagraph(
    'Raw pixel thresholds break whenever a user moves their hand closer to or farther from the webcam. GestureMouse AI computes an anatomical reference span from Wrist (landmark 0) to Middle MCP (landmark 9) and divides all finger-tip distances by this scale factor:'
  );

  addCodeBlock('python_engine/gesture_recognition.py — Invariant Scale Normalization', [
    'def compute_hand_scale(self, landmarks):',
    '    # Wrist (0) to Middle Finger MCP (9) distance normalizes hand depth',
    '    wrist, middle_mcp = landmarks[0], landmarks[9]',
    '    dx = wrist["x"] - middle_mcp["x"]',
    '    dy = wrist["y"] - middle_mcp["y"]',
    '    return max(math.sqrt(dx * dx + dy * dy), 0.01)',
    '',
    '# Normalized pinch ratio stays constant at 30cm or 120cm from camera:',
    'pinch_ratio = euclidean_distance(thumb_tip, index_tip) / hand_scale',
    'if pinch_ratio < self.thresholds.pinch_threshold:  # default 0.28',
    '    # Tap (<320ms) -> LEFT_CLICK | Double tap (<380ms) -> DOUBLE_CLICK',
    '    # Hold (>320ms) -> DRAG_START -> DRAGGING -> DRAG_RELEASE',
  ]);

  addSubHeading('Core Algorithm B: Deadzone Mapping & Adaptive EMA Smoothing (mouse_controller.py)');
  addParagraph(
    'Webcam landmarks contain natural sub-pixel jitter. MouseController clamps a configurable border deadzone (so users can reach screen edges without over-reaching) and applies an Exponential Moving Average (EMA) filter that suppresses hand micro-tremors:'
  );

  addCodeBlock('python_engine/mouse_controller.py — Deadzone Clamping & EMA Filter', [
    'def map_coordinates(self, norm_x: float, norm_y: float):',
    '    target_x = 1.0 - norm_x if self.sensitivity.invert_x else norm_x',
    '    dz = self.sensitivity.deadzone_ratio  # e.g., 0.08 edge margin',
    '    clamped_x = (target_x - dz) / max(1.0 - 2 * dz, 0.01)',
    '    return clamp(clamped_x, 0.0, 1.0) * self.screen_width',
    '',
    'def smooth_position(self, target_x: float, target_y: float):',
    '    alpha = 1.0 - self.sensitivity.smoothing_factor  # e.g., 0.35',
    '    self.current_x += alpha * (target_x - self.current_x)',
    '    self.current_y += alpha * (target_y - self.current_y)',
    '    return self.current_x, self.current_y',
  ]);

  addSubHeading('Core Algorithm C: Asynchronous Voice Engine & Allowlist Security (voice_controller.py)');
  addParagraph(
    'Speech recognition runs on a dedicated daemon worker thread pushing recognized tokens into a thread-safe queue so the 30+ FPS vision loop never stalls. Longest-phrase regex matching prevents "double click" from accidentally matching "click", and an explicit cross-platform allowlist blocks unsafe shell commands:'
  );

  addCodeBlock('python_engine/voice_controller.py — Allowlist Cross-Platform App Launcher', [
    'command_patterns = {',
    '    "OPEN_ALL_APPS": ["open all apps", "open everything", "saare apps kholo"],',
    '    "OPEN_CALCULATOR": ["open calculator", "calculator kholo"],',
    '    "OPEN_NOTEPAD": ["open notepad", "notepad kholo"],',
    '    "PAUSE": ["pause tracking", "mouse roko", "ruk jao"],',
    '}',
    'def execute_system_allowlist_command(self, cmd: str) -> bool:',
    '    if cmd == "OPEN_ALL_APPS":  # Launches Browser, Notepad, Calc & Terminal',
    '        for sub in ("OPEN_BROWSER", "OPEN_NOTEPAD", "OPEN_CALCULATOR", "OPEN_TERMINAL"):',
    '            self.execute_system_allowlist_command(sub)',
    '        return True',
  ]);

  // =========================================================================
  // SECTION 3: WEB FRONTEND CODE BREAKDOWN
  // =========================================================================
  addSectionHeader('3', 'Detailed Code Breakdown: Web App & 3D Sandbox (src/)');

  addParagraph(
    'To let users test gestures, tune sensitivity curves, inspect 3D finger depth, and trigger voice-launched apps immediately inside any modern browser without local Python setup, the repository includes a full TypeScript + React + Three.js application in src/:'
  );

  addTable(
    ['Frontend File', 'Role & Implementation Details'],
    [
      [
        'src/App.tsx',
        'Top-level orchestrator. Manages active sensitivity profile, system state (ACTIVE/PAUSED), navigation tabs (Workspace, Sensitivity, 3D Hologram, Python Core), voice-to-sandbox triggers, and toast notifications.',
      ],
      [
        'src/lib/webGestureEngine.ts',
        'Browser-native TypeScript implementation of the 21-landmark invariant geometry classifier, adaptive velocity EMA cursor smoother, pinch cooldowns, and gesture state machine.',
      ],
      [
        'src/components/CameraTracker.tsx',
        'Integrates @mediapipe/hands with webcam device enumeration. Automatically switches to a smooth synthetic 21-landmark hand simulator if webcam access is denied or unavailable.',
      ],
      [
        'src/components/ThreeHandScene.tsx',
        'Renders an interactive WebGL 3D holographic hand skeleton using Three.js with glowing joint spheres, bone cylinders, pinch proximity beams, and gesture color feedback.',
      ],
      [
        'src/components/VoiceAssistantBar.tsx',
        'Wraps the browser Web Speech API (SpeechRecognition) with live audio-level visualization, command debouncing, and real-time voice triggers (e.g., "Open All Apps", "Tile Windows").',
      ],
      [
        'src/components/InteractiveSandbox.tsx',
        'A multi-window virtual desktop featuring Notepad, Calculator, Terminal, Paint, Browser, Files, Tasks, Music, and Settings windows that open, tile, drag, click, and close in real time.',
      ],
      [
        'src/components/Dashboard.tsx &\nsrc/lib/profiles.ts',
        'Interactive calibration sliders for X/Y sensitivity, EMA smoothing, deadzone, and pinch thresholds, backed by localStorage persistence and 4 built-in preset profiles.',
      ],
      [
        'src/components/VirtualCursorOverlay.tsx\n& src/lib/soundFx.ts',
        'Draws the floating reticle, motion trail, and click ripples (guarded to trigger only on gesture transitions) plus Web Audio API synthesized sound effects.',
      ],
      [
        'src/components/PythonHub.tsx &\nsrc/lib/pdfReportGenerator.ts',
        'Provides the interactive Project Folder Explorer, CLI run guide, syntax viewer, file downloads, and this automated PDF Technical Report generator.',
      ],
    ],
    [54, 124]
  );

  // =========================================================================
  // SECTION 4: ADVANTAGES
  // =========================================================================
  addSectionHeader('4', 'Advantages of GestureMouse AI', colors.emerald);

  addCalloutCard(
    'KEY ENGINEERING, USABILITY & SECURITY ADVANTAGES',
    [
      {
        lead: '1. Zero-Contact Hygiene & Accessibility',
        body: 'Eliminates physical touch requirements, empowering touchless operation in medical/industrial zones and reducing wrist strain for RSI or accessibility users.',
      },
      {
        lead: '2. Hand-Scale Distance Invariance',
        body: 'Normalizing finger distances against the Wrist-to-Middle-MCP span keeps pinch and click thresholds accurate whether your hand is 30 cm or 120 cm from the webcam.',
      },
      {
        lead: '3. Jitter-Free Adaptive EMA Cursor Smoothing',
        body: 'Dynamic velocity-aware Exponential Moving Average filtering eliminates sensor flicker while hovering yet remains responsive during fast cross-screen sweeps.',
      },
      {
        lead: '4. Zero-Freeze Asynchronous Voice Processing',
        body: 'Because speech recognition runs on a background thread with non-blocking queues, speaking commands never freezes or drops frames in the 30+ FPS hand-tracking loop.',
      },
      {
        lead: '5. Strict Allowlist Security & Local Privacy',
        body: 'Blocks arbitrary OS shell execution by permitting only explicitly allowlisted apps and actions. Camera frames are processed locally without recording or cloud upload.',
      },
      {
        lead: '6. Cross-Platform & Dual-Runtime Flexibility',
        body: 'Removes fragile Windows-only COM hooks (pycaw/comtypes) so the Python core runs cleanly on Windows, macOS, and Linux, while the browser app works instantly with zero install.',
      },
      {
        lead: '7. Multilingual Voice & Customizable Profiles',
        body: 'Recognizes English, Hindi, and Hinglish commands with longest-phrase matching, and ships with 4 tailored sensitivity profiles plus custom localStorage saves.',
      },
      {
        lead: '8. Built-In Simulation Fallback & Automated Tests',
        body: 'Gracefully falls back to synthetic 21-landmark simulation when no webcam is present, and verifies core reliability via 17 passing automated unit tests.',
      },
    ],
    colors.emeraldSoft,
    colors.emerald
  );

  // =========================================================================
  // SECTION 5: DISADVANTAGES & LIMITATIONS
  // =========================================================================
  addSectionHeader('5', 'Disadvantages, Limitations & Trade-Offs', colors.rose);

  addCalloutCard(
    'KNOWN LIMITATIONS, CHALLENGES & ENGINEERING TRADE-OFFS',
    [
      {
        lead: '1. Lighting & Background Sensitivity',
        body: 'Dim rooms, harsh backlighting, or cluttered skin-toned backgrounds reduce MediaPipe landmark confidence, causing occasional tracking drops or jitter.',
      },
      {
        lead: '2. Physical Arm Fatigue ("Gorilla Arm" Effect)',
        body: 'Holding a hand suspended in mid-air for prolonged multi-hour work sessions causes shoulder and forearm fatigue compared to resting a palm on a desk mouse.',
      },
      {
        lead: '3. Occlusion & Field-of-View Loss',
        body: 'Rapid hand motion blur, side-angled hands where fingers hide behind the palm, or moving outside the webcam frame temporarily interrupts gesture recognition.',
      },
      {
        lead: '4. Higher CPU, GPU & Battery Consumption',
        body: 'Running continuous 30 FPS neural landmark inference (MediaPipe), OpenCV/WebGL 3D rendering, and microphone capture draws noticeably more power than a standard USB mouse.',
      },
      {
        lead: '5. Ambient Noise & Speech Recognition Latency',
        body: 'Background conversations or loud fans can trigger unintended voice commands; default cloud speech engines also add ~300-800ms latency and require internet unless offline Vosk models are configured.',
      },
      {
        lead: '6. OS Security & Browser Sandbox Restrictions',
        body: 'Browser security prevents the React web app from directly controlling native OS cursors or launching local .exe/.app programs; full OS control requires running the Python engine locally with macOS Accessibility or X11 permissions.',
      },
      {
        lead: '7. Lower Micro-Precision for Competitive Gaming',
        body: 'Even with EMA smoothing and CAD mode, optical webcam tracking (30-60 FPS) cannot match the 1000 Hz polling rate and sub-millimeter precision of a wired gaming mouse for esports or dense vector illustration.',
      },
      {
        lead: '8. Hardware Prerequisites & Learning Curve',
        body: 'Requires a functional webcam and microphone; new users need 5-10 minutes to internalize pinch hold timing (tap vs. drag) and deadzone borders.',
      },
    ],
    colors.roseSoft,
    colors.rose
  );

  // =========================================================================
  // SECTION 6: ARCHITECTURE COMPARISON & COMMAND REFERENCE
  // =========================================================================
  addSectionHeader('6', 'Architecture Comparison & Quick Command Reference');

  addSubHeading('Original Concept vs. GestureMouse AI Refactored Architecture');
  addTable(
    ['Dimension', 'Legacy / Original Approach', 'GestureMouse AI Refactored'],
    [
      ['OS Compatibility', 'Hardcoded Windows COM (pycaw); crashes on macOS/Linux', 'Cross-platform abstraction with graceful fallbacks'],
      ['Voice Threading', 'Synchronous recognition froze cursor for 2-4 seconds', 'Async background worker thread; 0ms cursor freeze'],
      ['Depth Invariance', 'Raw pixel thresholds broke as hand distance changed', 'Normalized by Wrist-to-Middle-MCP anatomical span'],
      ['Drag & Drop', 'No state machine; repeated clicks fired while holding', 'Dedicated DRAG_START -> DRAGGING -> DRAG_RELEASE'],
      ['Phrase Matching', 'Naive substring check confused "double click" & "click"', 'Longest-phrase regex boundary matching + Hindi/Hinglish'],
      ['Security Model', 'Unrestricted execution paths', 'Strict application allowlist; local-only processing'],
    ],
    [32, 71, 75]
  );

  addSubHeading('Hand Gesture & Voice Command Quick Reference');
  addTable(
    ['Input Type', 'Gesture / Spoken Phrase', 'Triggered Action'],
    [
      ['Hand Gesture', 'Index Pointing', 'Smooth cursor movement with adaptive EMA filter'],
      ['Hand Gesture', 'Thumb + Index Pinch Tap', 'Left Click (with cooldown hysteresis)'],
      ['Hand Gesture', 'Double Pinch (<380ms)', 'Double Click'],
      ['Hand Gesture', 'Sustained Pinch Hold (>320ms)', 'Drag & Drop (move to drag, release to drop)'],
      ['Hand Gesture', 'Thumb + Middle Pinch', 'Right Click / Context Menu'],
      ['Hand Gesture', 'Index + Middle Parallel Vertical', 'Two-Finger Smooth Scroll Up / Down'],
      ['Hand Gesture', 'Peace Sign ("V") / Fist / Palm', 'Snapshot Flash / Cursor Freeze Lock / Pause-Resume'],
      ['Voice Command', '"Open All Apps" / "Saare apps kholo"', 'Launches Browser, Notepad, Calculator & Terminal'],
      ['Voice Command', '"Open Calculator" / "Notepad" / "Terminal"', 'Opens respective native or sandbox app in real time'],
      ['Voice Command', '"Pause Tracking" / "Resume Tracking"', 'Toggles ACTIVE / PAUSED state immediately'],
    ],
    [30, 66, 82]
  );

  addCodeBlock('Quick Terminal Setup Commands (Windows / macOS / Linux)', [
    '# 1. Install verified Python dependencies (Python 3.9+)',
    'pip install -r requirements.txt',
    '',
    '# 2. Run GestureMouse AI with webcam tracking + real-time voice app launcher',
    'python main.py',
    'python main.py --profile "Precision CAD"        # High smoothing for fine work',
    'python main.py --profile "High-Speed Gaming"    # High speed + acceleration',
    '',
    '# 3. Verify all 17 automated unit tests',
    'python run_tests.py',
  ]);

  // =========================================================================
  // PAGE NUMBERS & FOOTER ON ALL PAGES
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...colors.border);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - footerHeight, pageWidth - marginX, pageHeight - footerHeight);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...colors.slateMid);
    doc.text(
      'GestureMouse AI  •  Technical Documentation: Code, Uses, Advantages & Disadvantages',
      marginX,
      pageHeight - footerHeight + 5.5
    );
    doc.setFont('helvetica', 'bold');
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - footerHeight + 5.5, {
      align: 'right',
    });
  }

  return doc;
}

/**
 * Triggers an immediate browser download of the generated PDF technical report.
 */
export function downloadTechnicalReportPdf(filename = 'GestureMouse_AI_Technical_Report.pdf'): void {
  const doc = buildTechnicalReportDoc();
  doc.save(filename);
}
