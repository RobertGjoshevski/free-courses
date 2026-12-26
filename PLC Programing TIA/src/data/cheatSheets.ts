import { CheatSheet } from '../types/course';

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'tia-shortcuts',
    title: 'TIA Portal Keyboard Shortcuts & Fast Navigation',
    subtitle: 'Move around huge 500-block factory projects 5× faster without endless mouse hunting.',
    colorHex: '#0EA5E9',
    badge: 'Speed & Navigation',
    sections: [
      {
        heading: 'Essential Daily Shortcuts (Memorize First)',
        items: [
          'F11 — Open Cross-Reference for the selected tag, I/O address, DB member, or block (the #1 troubleshooting key!).',
          'Ctrl + Shift + G — Go To Definition: jump straight from a tag or FB call to where it is declared.',
          'Shift + F2 / Shift + F3 — Insert Normally Open (NO) / Normally Closed (NC) contact in LAD.',
          'Shift + F7 — Insert Assignment Coil —( )— in LAD; Shift + F5 opens an empty Box (TON, MOVE, FC/FB).',
          'Ctrl + K — Go Online with the selected CPU; Ctrl + M — Go Offline immediately.',
          'Ctrl + L — Download software changes to PLC (always review Load Preview carefully!).',
          'Ctrl + Shift + B — Compile software (only changes); always compile cleanly before downloading.',
          'F4 — Open/close the bottom Inspector Window (Properties, Info, Diagnostics, Cross-references).',
        ],
      },
      {
        heading: 'Pro Navigation & Live Monitoring Tricks',
        items: [
          'Ctrl + 1 / Ctrl + 2 / Ctrl + 3 — Toggle Project Tree, Inspector Window, and Right Task Card for full-screen LAD/SCL.',
          'Ctrl + Alt + F — Global Project Search (finds text inside comments, SCL code, HMI screens, and alarms).',
          'Right-click an FB call → "Open and monitor" — Automatically locks Call Environment to THAT exact Instance DB!',
          'Double-click any compile error in the Info tab to jump straight to the exact offending rung or SCL line.',
        ],
        codeBlock: `FAST TRACE WORKFLOW (30-SECOND FAULT HUNT):
1. Click stopped output / HMI alarm bit  -->  Press [F11] (Cross-Reference)
2. Filter Access column = "Write"        -->  Double-click the single Write line
3. Click "Monitor On" (glasses icon)     -->  Find the first dashed-blue (FALSE) interlock
4. Click that FALSE tag                  -->  Press [F11] again and repeat until root sensor!`,
      },
    ],
  },
  {
    id: 'dev-to-tia-map',
    title: 'C / C++ / Python / Arduino → Siemens TIA Portal Map',
    subtitle: 'Instant mental translation guide for software & embedded developers entering factory PLCs.',
    colorHex: '#8B5CF6',
    badge: 'Developer Bridge',
    sections: [
      {
        heading: 'Core Architecture & Language Translations',
        items: [
          'main() / Arduino loop()  →  OB1 (Main): OS calls it cyclically forever; NEVER write blocking delay() or infinite while()!',
          'Arduino setup()  →  OB100 (Startup OB): runs exactly once on STOP → RUN transition.',
          'Hardware Timer ISR  →  OB30 (Cyclic Interrupt): deterministic fixed-period interrupt (e.g., 100 ms for PID).',
          'Pure / Static Function  →  FC (Function): stateless logic, inputs/outputs only, local Temp variables vanish each scan.',
          'Class + Object Instance  →  FB (Function Block) + Instance DB (iDB): code + persistent Static member variables.',
          'C struct / TypeScript interface  →  UDT (PLC Data Type): define once, reuse across DBs, FBs, and HMI Faceplates.',
          'Global singleton state  →  Global DB (Data Block) with Optimized Block Access.',
          'digitalRead() / digitalWrite()  →  Process Image tags %I0.0 / %Q0.0 (updated cleanly once per scan!).',
        ],
      },
      {
        heading: 'SCL Syntax Cheat Sheet (vs C / Python)',
        items: [
          'Assignment is := (not =), equality check is = (not ==), not-equal is <> (not !=).',
          'Logical operators are AND, OR, NOT, XOR; every statement ends with a semicolon (;).',
          'Never block with sleep() — use non-blocking IEC TON timers inside a CASE state machine.',
        ],
        codeBlock: `// Non-blocking SCL State Machine (replaces blocking delay() in C/Arduino)
#tFillTimer(IN := (#statState = 20), PT := T#5s);

CASE #statState OF
  0:  // IDLE
      #qValveOpen := FALSE;
      IF #iStart AND NOT #iFault THEN
          #statState := 10;
      END_IF;

  10: // CHECK TANK LEVEL
      IF #iLevelSensor THEN
          #statState := 20;
      END_IF;

  20: // FILL FOR 5 SECONDS (NON-BLOCKING!)
      #qValveOpen := TRUE;
      IF #tFillTimer.Q THEN
          #qValveOpen := FALSE;
          #statState := 0;
      END_IF;
END_CASE;`,
      },
    ],
  },
  {
    id: 'addressing-datatypes',
    title: 'Siemens Addressing, Memory Areas & Data Types Quick Card',
    subtitle: 'Decode %I, %Q, %M, DB addresses, bit/byte/word overlaps, and S7-1500 data types at a glance.',
    colorHex: '#6366F1',
    badge: 'Memory & Types',
    sections: [
      {
        heading: 'Memory Area Prefixes & Overlap Danger',
        items: [
          '%I (Input Process Image) / %Q (Output Process Image) — Physical field I/O; append :P (%IW64:P) for immediate peripheral access.',
          '%M (Bit Memory / Merker) — Flat legacy global memory; watch out for overlaps! Prefer structured Optimized DBs.',
          'Size letters: X or omitted = Bit (1b), B = Byte (8b), W = Word (16b), D = Double Word (32b).',
          'OVERLAP TRAP: %MD10 occupies bytes 10, 11, 12, AND 13 — colliding with %MW10, %MW12, %MB10..%MB13, and %M10.0..%M13.7!',
        ],
      },
      {
        heading: 'Essential TIA Portal Data Types',
        items: [
          'BOOL (1 bit): TRUE / FALSE — sensors, coils, flags.',
          'BYTE (8b) / WORD (16b) / DWORD (32b): Bitmasks, SINAMICS STW1/ZSW1 status words (hex: 16#047F).',
          'INT (16-bit signed, -32768..32767): Analog raw values (0–27648), small step numbers.',
          'DINT (32-bit signed, ±2.14B): Production shift counters, encoder pulses, batch totals.',
          'REAL (32-bit float) / LREAL (64-bit float): Scaled bar, °C, RPM, PID math (avoid REAL for large counters!).',
          'TIME (32-bit ms, e.g., T#2s500ms) / STRING[n] (max 254 chars; defaults to 256 bytes if length omitted!).',
        ],
        codeBlock: `MEMORY OVERLAP CHART (WHY STRUCTURED DBs BEAT M-MEMORY):
  %MD10  = [ %MB10  |  %MB11  |  %MB12  |  %MB13  ]
  %MW10  = [ %MB10  |  %MB11  ]
  %MW12  =                    [ %MB12  |  %MB13  ]
  %MB10  = [ %M10.7 %M10.6 %M10.5 %M10.4 %M10.3 %M10.2 %M10.1 %M10.0 ]

BEST PRACTICE ADDRESSING:
  Physical I/O : "i_Conveyor1_JamSensor"   (%I4.2)
  Internal Data: "DB_Line1".Conveyor[1].SpeedSetpoint  (Optimized DB — zero overlap!)`,
      },
    ],
  },
  {
    id: 'safe-online-download',
    title: 'Zero-Downtime Safe Online Download & DB Snapshot Protocol',
    subtitle: 'Follow this 7-step ritual BEFORE clicking Load on any live factory PLC — prevent accidental stops and wiped recipes.',
    colorHex: '#10B981',
    badge: 'Zero Downtime',
    sections: [
      {
        heading: 'Pre-Download Safety & Backup Gates',
        items: [
          '1. Archive FIRST: Project → Archive → save timestamped .zap backup BEFORE touching a single line of code.',
          '2. Run Offline/Online Compare: confirm every block is Green before editing so you never overwrite another engineer’s recent fix.',
          '3. Coordinate with the Line Operator: verify what state the machine is in (Idle, Between Batches, or Running) and confirm Safety impact.',
          '4. Check Memory Reserve: if adding tags to an Optimized DB/FB, verify "Download without reinitialization" has enough reserve bytes.',
          '5. Take DB Snapshots: if Reinitialization IS unavoidable, click "Snapshot of actual values" → "Copy snapshots to start values" first!',
        ],
      },
      {
        heading: 'Load Preview Red-Flag Inspection (NEVER Click Blindly!)',
        items: [
          'STOP SIGN 1 — "Stop modules" / "Stop all": Hardware config changes or Safety F-Program changes WILL stop the CPU and halt production!',
          'STOP SIGN 2 — "Reinitialize" on a live Data Block: Confirm you saved Snapshots to Start Values or postpone until a safe machine stop.',
          'SAFE GREEN LIGHT — "Consistent download" with Action = "Continue" / "No action" on CPU state means zero-stop bumpless software download.',
        ],
        codeBlock: `PRE-DOWNLOAD CHECKLIST (PRINT & TAPE TO ENGINEERING LAPTOP):
[ ] 1. Pre-change .zap archive saved? (e.g., Line2_2026-04-12_Before.zap18)
[ ] 2. Offline/Online Compare 100% Green before edits?
[ ] 3. No Safety (Yellow F-Block) or HW Config change unless machine is STOPPED?
[ ] 4. Live DB Snapshot taken & copied to Start Values (if DB layout changed)?
[ ] 5. Compiled with 0 Errors and reviewed all Warnings?
[ ] 6. Inspected EVERY row of Load Preview (NO unexpected STOP or Reinit)?
[ ] 7. Monitored live machine after Load + saved Post-Change .zap archive?`,
      },
    ],
  },
  {
    id: 'machine-stopped-runbook',
    title: '10-Step "Machine Stopped!" Factory Troubleshooting Runbook',
    subtitle: 'Stay calm when production stops at 2 AM — find the true root cause in minutes instead of guessing.',
    colorHex: '#F97316',
    badge: 'Shop-Floor Runbook',
    sections: [
      {
        heading: 'Steps 1–5: Observe Before Opening Your Laptop',
        items: [
          '1. Talk to the Operator (30 sec): What was the machine doing? Did it stop mid-cycle or refuse to start? What alarm popped up FIRST?',
          '2. Check HMI Alarm History (not just active alarms): The FIRST timestamped alarm is usually the root cause; the other 12 are cascading side effects.',
          '3. Walk the Panel & Check CPU LEDs: Is RUN green? Is ERROR/BF red? Is MAINT amber? Check 24V DC power supply LED and circuit breakers.',
          '4. Inspect Physical Safety & Pneumatics: E-Stop pulled out? Safety door closed? Air pressure gauge at 6 bar? Safety relay / F-DI reset pressed?',
          '5. Check Field Sensor LEDs: Look directly at the suspected proximity/photoeye LED and corresponding DI card channel LED before suspecting PLC code.',
        ],
      },
      {
        heading: 'Steps 6–10: Surgical TIA Portal Diagnostics',
        items: [
          '6. Go Online (Ctrl+K) & Read Diagnostics Buffer FIRST: Spot any PROFINET station drops, wire breaks, or CPU faults with exact timestamps.',
          '7. Check Topology / Online & Diagnostics Tree: Any red wrench icons on ET 200SP racks, SINAMICS drives, or IO-Link masters?',
          '8. Trace Backward with F11 (Cross-Reference): Start from the stopped output or HMI "Ready" bit → jump to its Write coil → monitor live powerflow.',
          '9. Lock Call Environment on Multi-Instance FBs: Never misread another station’s live data when monitoring a shared FB.',
          '10. Catch Intermittent Glitches with TIA Traces: If the fault vanishes before you look, trigger a cycle-by-cycle Trace on the fault bit.',
        ],
        codeBlock: `GOLDEN TROUBLESHOOTING RULE:
90% of "PLC bugs" on a machine that ran fine yesterday are NOT code bugs!
Always check in this exact order:
  1. Mechanics / Jam / Air Pressure / Product Misalignment
  2. Field Sensor / Broken Wire / Loose Terminal / Blown 24V Fuse
  3. Safety Circuit / E-Stop / Guard Door / VFD Fault Code
  4. PROFINET Cable / Switch / Device Name
  5. PLC Logic (ONLY if a recent download or edge-case state occurred!)`,
      },
    ],
  },
  {
    id: 'analog-scaling-faults',
    title: 'Analog 0–27648 / 4–20mA Fault Codes & NORM_X/SCALE_X',
    subtitle: 'Instant Siemens analog integer lookup table plus production-ready SCL scaling with wire-break detection.',
    colorHex: '#06B6D4',
    badge: 'Analog & Scaling',
    sections: [
      {
        heading: 'Siemens 4–20mA / 0–10V Raw Integer Reference',
        items: [
          '32767 (16#7FFF) — Overflow / Overrange (> 22.81 mA): Shorted transmitter loop or sensor far above max span.',
          '27649 to 32511 — Overshoot zone (20.00–22.81 mA): Sensor slightly over nominal 100% range; valid warning zone.',
          '27648 (16#6C00) — Nominal 100% Full Scale (20.0 mA or 10.0 V).',
          '13824 (16#3600) — Exact 50% Mid-Scale (12.0 mA or 5.0 V).',
          '0 (16#0000) — Nominal 0% Zero Scale (4.0 mA or 0.0 V).',
          '-1 to -4864 — Undershoot zone (3.99 down to 1.185 mA): Slight zero drift on 4–20 mA sensor.',
          '-32768 (16#8000) or < -4864 — Underflow / WIRE BREAK (< 1.185 mA): Open cable, blown fuse, or dead 24V transmitter!',
        ],
      },
      {
        heading: 'Production-Safe SCL Analog Scaling Function (FC)',
        items: [
          'Always check for wire-break (< -1000) and overflow (> 30000) BEFORE feeding a scaled value into a PID loop!',
          'Clamp or substitute a safe fallback value on sensor fault so a broken wire does not drive a heater to 100% output.',
        ],
        codeBlock: `// FC_ScaleAnalog_4_20mA (SCL) — Drop-in Factory Standard
#oWireBreak := (#iRawInt < -1000);       // < ~3.4 mA or -32768 underflow
#oOverflow  := (#iRawInt > 30000);       // > ~21.4 mA or +32767 overflow
#oFault     := #oWireBreak OR #oOverflow;

IF NOT #oFault THEN
    #tNorm := NORM_X(MIN := 0, VALUE := #iRawInt, MAX := 27648);
    #oScaledValue := SCALE_X(MIN := #iEngMin, VALUE := #tNorm, MAX := #iEngMax);
ELSE
    #oScaledValue := #iSafeFallback;     // Prevent wild PID/valve reaction!
END_IF;`,
      },
    ],
  },
  {
    id: 'diagnostics-led-decoder',
    title: 'Diagnostics Buffer & CPU / PROFINET LED Fault Decoder',
    subtitle: 'Read Siemens S7-1500 / S7-1200 / ET 200SP front-panel LEDs and common Diagnostics Buffer codes in seconds.',
    colorHex: '#EAB308',
    badge: 'Diagnostics',
    sections: [
      {
        heading: 'S7-1500 / S7-1200 Front-Panel LED Matrix',
        items: [
          'RUN/STOP Solid Green — CPU running OB1 normally. Solid Yellow — CPU in STOP mode (outputs disabled!).',
          'RUN/STOP Flashing Green/Yellow — CPU starting up (OB100) or firmware update in progress.',
          'ERROR (SF) Flashing Red — Active hardware, PROFINET device, I/O module, or programming/OB error. Open Diagnostics Buffer!',
          'MAINT Solid Amber — Active Force Table, MRP ring open/broken, battery/card warning, or diagnostic maintenance demand.',
          'BF (Bus Fault) Flashing Red — PROFINET communication lost (wrong Device Name, unplugged cable, unpowered ET 200SP).',
          'ET 200SP Channel LED Red — Short circuit to ground, wire break, or missing 24V L+ load power on that base unit.',
        ],
      },
      {
        heading: 'Top 5 Diagnostics Buffer Messages & Instant Fixes',
        items: [
          '"IO device failure / Station return failed" → Check 24V power on remote rack, Ethernet cable, switch port, and PROFINET Device Name via DCP.',
          '"Temporary CPU error: Area length error in FB/FC" → Out-of-bounds array index (e.g., Valve[25] on Array[1..24])! Check index bounds in SCL.',
          '"Maximum cycle time exceeded" → Infinite WHILE/REPEAT loop or too many nested calls tripped Watchdog Timer.',
          '"Hardware component not available due to type mismatch" → Spare card MLFB or firmware does not match TIA Device Configuration.',
          '"Safety program: F-I/O passivated" → Fix field discrepancy/wiring fault, then pulse ACK_GL / ACK_REI to reintegrate.',
        ],
        codeBlock: `RAPID PROFINET REPLACEMENT PROCEDURE (NEW ET 200SP / DRIVE):
1. Match exact MLFB part number & plug in Ethernet + 24V DC.
2. TIA Portal -> Online Access -> Select PC Ethernet Adapter -> Update accessible devices.
3. Click "Flash LED" on the new device to confirm you have the right physical module!
4. Online & Diagnostics -> Functions -> Assign PROFINET device name (exact match!).
5. Confirm CPU ERROR / BF red LED goes OFF and green checkmark appears in Topology.`,
      },
    ],
  },
  {
    id: 'safety-drive-gmp',
    title: 'Safety F-PLC (PROFIsafe), SINAMICS 047E→047F & GMP Checklist',
    subtitle: 'High-stakes industrial reference for Fail-Safe resets, VFD control words, and regulated change control.',
    colorHex: '#EF4444',
    badge: 'Safety, Drives & GMP',
    sections: [
      {
        heading: 'SINAMICS G120 / S120 Telegram 1 (STW1) Quick Reference',
        items: [
          '16#047E (0000 0100 0111 1110) — Ready / Enabled (Bit 10 PLC Control = 1, OFF2 = 1, OFF3 = 1, Bit 0 ON = 0).',
          '16#047F (0000 0100 0111 1111) — RUN Command! Drive needs a 0→1 rising edge on Bit 0 (047E → 047F) to start.',
          '16#04FE — Fault Acknowledge pulse (Bit 7 = 1) to clear a tripped drive after fixing the cause.',
          'Speed Setpoint Word (NSOLL_A): 0 to 16384 (16#4000) maps linearly to 0%–100% of drive Reference Speed (p2000).',
        ],
      },
      {
        heading: 'Safety F-PLC & GMP / 21 CFR Part 11 Discipline',
        items: [
          '1oo2 Dual-Channel Safety: Both NC contacts must open/close within discrepancy time; one stuck contact trips safe and blocks reset.',
          'Passivation Recovery: Physically clear the E-Stop/door/wiring fault → verify healthy F-DI bits → pulse ACK_GL (or ACK_REI) via momentary Reset PB.',
          'NEVER modify yellow Safety F-Blocks without formal Risk Assessment, Safety Signature re-verification, and machine completely stopped.',
          'GMP Change Control: Written ticket + Pre-change .zap + Offline/Online Compare + Documented IQ/OQ Test + QA Sign-Off + Post-change .zap.',
        ],
        codeBlock: `// Minimal SINAMICS Telegram 1 Control Word (STW1) Sequence in SCL
IF #iResetFault THEN
    #qSTW1 := 16#04FE;               // Bit 7 = Fault Acknowledge
ELSIF #iEnable AND #iRunCmd AND NOT #iDriveFault THEN
    #qSTW1 := 16#047F;               // Bit 0 = ON (after 047E ready state!)
    #qSpeedRaw := REAL_TO_INT((#iTargetHz / 50.0) * 16384.0);
ELSE
    #qSTW1 := 16#047E;               // Coast/Ramp Ready (Bit 10 PLC Control ON)
    #qSpeedRaw := 0;
END_IF;`,
      },
    ],
  },
];
