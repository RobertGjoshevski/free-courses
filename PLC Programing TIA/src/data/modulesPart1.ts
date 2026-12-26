import { CourseModule } from '../types/course';

export const MODULES_PART_1: CourseModule[] = [
  // ============================================================================
  // MODULE 1: PLC FUNDAMENTALS & DEVELOPER-TO-PLC MINDSET
  // ============================================================================
  {
    id: 'm1',
    number: 1,
    shortTitle: 'PLC Fundamentals',
    title: 'PLC Fundamentals & Developer-to-PLC Mindset',
    subtitle:
      'How industrial controllers run high-speed factories deterministically—and how software developers map their C, Python, and Arduino instincts into rock-solid TIA Portal automation.',
    estimatedTime: '45 min',
    heroImage: './images/m1-fundamentals.jpg',
    heroCaption:
      'Deterministic 24V industrial control: from factory-floor sensors and actuators to millisecond scan-cycle execution.',
    theme: {
      name: 'Sky Blue',
      hex: '#0EA5E9',
      hexDark: '#0284C7',
      bgSoft: '#F0F9FF',
      bgSoftDark: '#082F49',
      border: '#BAE6FD',
      borderDark: '#075985',
      text: '#0369A1',
      textDark: '#38BDF8',
      badgeBg: '#E0F2FE',
      gradient: 'from-sky-500 to-blue-600',
      ring: 'ring-sky-500/30',
    },
    skillsGained: [
      'Explain why factories rely on 24V DC PLCs instead of desktop PCs or 5V microcontrollers',
      'Trace the four-stage deterministic Scan Cycle (PII → OB1 → PIQ → Watchdog)',
      'Prevent Watchdog CPU STOP faults by replacing blocking loops and delays with cyclic logic',
      'Distinguish volatile RAM from retentive memory across power outages',
      'Map C, C++, Python, Flutter, and Arduino concepts directly to Siemens TIA Portal equivalents',
    ],
    lessons: [
      {
        id: 'm1-l1',
        title: 'What a PLC Actually Does Inside a Modern Factory',
        duration: '14 min',
        summary:
          'Step onto a high-speed production floor to see how a Programmable Logic Controller coordinates conveyors, pneumatic cylinders, and vision cameras 24/7 without crashing.',
        keyTakeaways: [
          'A PLC is a hardened, real-time industrial computer designed to read field sensors, run deterministic logic, and fire actuators in milliseconds—24/7 for 15+ years.',
          '24V DC industrial I/O with optical isolation rejects electrical noise from giant motors and VFDs that would instantly reset a 5V Arduino.',
          'Retentive memory preserves batch counters, recipes, and machine states across sudden power loss, while non-retentive RAM resets cleanly on reboot.',
        ],
        sections: [
          {
            heading: 'Inside a Real Automated Production Line',
            paragraphs: [
              'Walk onto a modern pharmaceutical packaging line, a bottling plant, or an automotive assembly cell. Blister packs fly down a conveyor at 300 units per minute. Photoelectric sensors detect every carton, a high-speed vision camera checks the expiry date and barcode in 12 milliseconds, and if a single print is smudged, a pneumatic air-blast valve fires at the exact millisecond the defective carton reaches the reject chute—without ever stopping the line.',
              'Behind the steel cabinet doors sits the brain orchestrating all of it: a Programmable Logic Controller (PLC). Unlike a laptop that might pause for garbage collection, antivirus scans, or a forced Windows update, a PLC runs a stripped-down Real-Time Operating System (RTOS) with one sacred contract: read every input, solve the control logic, and update every output within a strict, predictable time budget—every single millisecond, year after year.',
            ],
            bullets: [
              {
                label: 'Conveyors & Motors',
                detail:
                  'Starts, stops, ramps speeds via Variable Frequency Drives (VFDs), monitors motor overload relays, and tracks product spacing across multi-zone lines.',
              },
              {
                label: 'Pneumatic Cylinders & Valves',
                detail:
                  'Energizes 24V DC solenoid valves to extend/retract pushers, clamps, and gates while verifying physical arrival using magnetic reed switches on each end of the cylinder.',
              },
              {
                label: 'Vision Inspection & Reject Stations',
                detail:
                  'Triggers industrial cameras at exact encoder counts, reads Pass/Fail bits over PROFINET, tracks bad products in a shift register, and fires an air-blast or pusher with millisecond precision.',
              },
              {
                label: 'Safety & Regulatory Interlocks',
                detail:
                  'Continuously monitors Emergency Stops, guard-door switches, and light curtains—and in regulated environments like pharma (GMP), logs batch data and rejects verification failures automatically.',
              },
            ],
            callout: {
              variant: 'example',
              title: 'Real Factory Snapshot: Pharma Blister Reject Verification',
              body: 'On a regulated blister-cartoning line, firing the reject air valve is not enough. The PLC must also monitor a secondary "Reject Confirmed" photoelectric sensor inside the reject bin. If the camera flags a bad pack and the bin sensor does NOT see it drop within 400 ms, the PLC immediately halts the entire line and raises a "Missed Reject — Line Clearance Required" alarm so zero defective medicine can reach a patient.',
            },
          },
          {
            heading: 'Why Factories Use PLCs Instead of Arduinos or PCs',
            paragraphs: [
              'Software and embedded engineers often ask on day one: "Why pay $1,500 for a Siemens S7-1500 when a $25 ESP32 or Raspberry Pi has a faster CPU clock and more RAM?" The answer has almost nothing to do with raw GHz—it is about electrical survival, deterministic timing, safety certification, and 20-year maintainability.',
              'Factory cabinets sit right next to 400V three-phase motors, welding arcs, and high-frequency VFDs pumping massive electromagnetic interference (EMI) into nearby cables. A 3.3V or 5V microcontroller pin triggers false highs on a 1.5V noise spike. A Siemens 24V DC digital input ignores everything below 5V and only reads a clean TRUE above 15V—backed by internal optocouplers that electrically isolate the CPU from field wiring faults.',
            ],
            cards: [
              {
                title: 'Industrial PLC (Siemens S7-1200 / S7-1500)',
                badge: 'Factory Standard',
                metric: '24V DC · 15–20 yr life',
                points: [
                  'Deterministic millisecond scan cycle with hardware Watchdog',
                  'Optically isolated 24V DC I/O immune to heavy motor EMI',
                  'Hot-swappable / modular DIN-rail hardware with LED diagnostics',
                  'Online edits without stopping production; global technician familiarity',
                ],
              },
              {
                title: 'Microcontroller (Arduino / ESP32 / STM32)',
                badge: 'Embedded / Prototype',
                metric: '3.3V–5V · Bare-metal',
                points: [
                  'Ultra-low cost for high-volume custom PCBs and hobby rigs',
                  'Vulnerable to EMI, ground loops, and 24V wiring mistakes',
                  'No standard online monitoring, force tables, or field-safe edits',
                  'Zero maintenance ecosystem—only the original author can debug it',
                ],
              },
              {
                title: 'Industrial PC (IPC / Linux / Windows)',
                badge: 'Vision / SCADA / Analytics',
                metric: 'High CPU · Non-deterministic OS',
                points: [
                  'Ideal for heavy vision AI, databases, MES, and rich HMIs',
                  'General-purpose OS jitter makes hard real-time I/O risky without RT kernels',
                  'Requires SSDs, fans, OS patching, and cybersecurity lifecycle care',
                  'Usually paired WITH a PLC—not replacing it—on production lines',
                ],
              },
            ],
            table: {
              headers: ['Engineering Factor', '5V Microcontroller (Arduino)', 'Siemens Industrial PLC (S7-1200 / S7-1500)'],
              rows: [
                ['Logic Voltage & Noise Margin', '0V / 5V (noise spike > 1.5V flips state)', '0V / 24V DC (LOW ≤ 5V, HIGH ≥ 15V, 10V deadband)'],
                ['Galvanic Isolation', 'None by default (field short fries MCU)', 'Built-in optocouplers per channel group'],
                ['Operating Environment', '0–40 °C benchtop, sensitive to vibration', '0–60 °C fanless DIN-rail, IEC shock & vibration rated'],
                ['Live Debugging', 'Serial.print() + re-flash (stops machine)', 'Online monitoring, Watch Tables & live download while running'],
                ['Spare-Part Lifecycle', 'Board revisions change every 1–3 years', 'Guaranteed Siemens spare availability for 10–20+ years'],
              ],
            },
          },
          {
            heading: 'Retentive Memory vs. Volatile RAM',
            paragraphs: [
              'Every evening shift, someone eventually hits a main disconnect switch or a thunderstorm flickers plant power. What happens to your variables when the PLC powers back on? In Siemens PLCs, memory is strictly split into non-retentive (volatile) and retentive (power-fail-safe) regions.',
              'Non-retentive variables—like transient button states, active motor commands, or temporary math scratchpads—reset to their Start Values (usually 0 or FALSE) on startup. You WANT motor commands to start at FALSE after a blackout so conveyors never lunge to life unexpectedly! Retentive variables—such as total batch count, reject totals, calibration offsets, product recipes, and operating hours—are preserved in non-volatile memory (internal NVRAM / SuperCap-backed RAM and SIMATIC Memory Card) so production resumes cleanly without losing audit data.',
            ],
            callout: {
              variant: 'safety',
              title: 'Never Make Actuator Outputs Retentive',
              body: 'Marking a motor start latch, heater enable, or pneumatic valve command as Retentive is a classic safety hazard. After a power outage, the machine would wake up and immediately slam cylinders or spin blades while operators have their hands inside clearing jammed product. Keep process counters and recipes retentive; keep motion latches non-retentive so a deliberate operator Start is always required.',
            },
          },
        ],
      },
      {
        id: 'm1-l2',
        title: 'The Deterministic Scan Cycle, Process Images & Watchdog Timer',
        duration: '16 min',
        summary:
          'Master the heartbeat of every Siemens PLC—how PII, OB1, PIQ, and the Watchdog Timer guarantee millisecond consistency, and test it live in the Scan Cycle Simulator.',
        keyTakeaways: [
          'Every PLC scan runs in a strict loop: Read Inputs to PII → Execute OB1 user logic → Write PIQ to physical outputs → OS Housekeeping.',
          'Process Images (PII and PIQ) freeze input and output states for the entire scan so a flickering sensor never creates contradictory logic mid-program.',
          'Exceeding the maximum cycle time (default 150 ms) trips the Watchdog Timer, triggering OB80 or dropping the CPU straight into STOP mode.',
        ],
        sections: [
          {
            heading: 'The 4 Stages of Every PLC Scan Cycle',
            paragraphs: [
              'A Siemens PLC does not run from top to bottom once and exit like a Python script. It executes an infinite, tightly timed operating-system loop called the Scan Cycle. On a modern S7-1500, a typical machine program completes an entire scan in 1 to 10 milliseconds—meaning your entire factory logic runs 100 to 1,000 times every second.',
              'Crucially, your user logic in OB1 (Organization Block 1 — Main) does NOT read physical input screws directly on every rung. Instead, the CPU snapshots all physical inputs into a dedicated RAM buffer called the Process Image Input (PII) before OB1 starts, and writes results to the Process Image Output (PIQ) buffer, flushing PIQ to physical output cards only after OB1 finishes.',
            ],
            steps: [
              {
                step: 1,
                title: 'Read Physical Inputs → PII (Process Image Input)',
                detail:
                  'The CPU scans every input card and PROFINET I/O module, copying all 24V field states (0 or 1) and analog integers into the PII RAM table (%I memory).',
                proTip:
                  'Because PII is frozen for the whole scan, %I0.0 is guaranteed to have the exact same value in Network 1 and Network 120.',
              },
              {
                step: 2,
                title: 'Execute User Program (OB1 Main Cycle)',
                detail:
                  'The CPU executes OB1 from top to bottom—calling your Function Blocks (FBs), Functions (FCs), timers, and SCL state machines while reading from PII and writing to PIQ.',
                proTip:
                  'If two rungs write to the same output coil %Q0.0 in the same scan, the LAST rung wins! Only the final PIQ value reaches the physical terminal.',
              },
              {
                step: 3,
                title: 'Write PIQ (Process Image Output) → Physical Outputs',
                detail:
                  'Once OB1 reaches the end, the CPU transfers the entire PIQ table (%Q memory) to the physical output cards in one atomic update—energizing solenoids, relays, and indicator lamps.',
              },
              {
                step: 4,
                title: 'Housekeeping, Diagnostics & Communications',
                detail:
                  'The OS updates HMI screens (WinCC), services TIA Portal online monitoring, handles PROFINET/OPC UA frames, resets the Watchdog Timer, and immediately begins Scan N+1.',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'What If You Need an Instant Read Mid-Scan? (:P Peripheral Access)',
              body: 'In 99% of logic, always use the Process Image (%I0.0, %Q0.0) for scan consistency. Only inside ultra-fast hardware interrupts (OB40) or safety-critical motion routines do engineers append :P (e.g., %I0.0:P or %Q0.0:P) to bypass PII/PIQ and hit the hardware card directly.',
            },
          },
          {
            heading: 'The Watchdog Timer & Why Blocking Code Stops the Factory',
            paragraphs: [
              'What happens if a buggy FOR loop, a runaway recursion, or a blocking WHILE loop traps the CPU inside OB1? If the CPU gets stuck in OB1, it never updates PIQ, never reads the Stop button in PII, and leaves motors spinning blindly. That would be catastrophic.',
              'To prevent frozen machines, every PLC runs a hardware-supervised Watchdog Timer (default Maximum Cycle Time = 150 ms in TIA Portal CPU Properties). If OB1 has not finished before 150 ms expires, the CPU fires a Time Error Interrupt (OB80). If OB80 is not programmed—or if the cycle hits 2× the Watchdog limit (300 ms)—the CPU violently transitions to STOP mode, illuminates the red ERROR LED, logs a Cycle Time Exceeded fault in the Diagnostics Buffer, and de-energizes every physical output.',
            ],
            callout: {
              variant: 'warning',
              title: 'Watchdog Trip = Instant Production Stop',
              body: 'Never write "wait until sensor turns ON" using a WHILE loop in a PLC! If a cylinder jams for 200 ms, a WHILE loop waiting on its end-switch will exceed the 150 ms Watchdog and crash the entire PLC CPU into STOP—shutting down not just that cylinder, but every conveyor, heater, and packaging station controlled by that CPU.',
            },
          },
          {
            heading: 'Interactive Lab: Live PLC Scan Cycle Simulator',
            paragraphs: [
              'Step through PII → OB1 → PIQ in real time below. Toggle field sensors, watch how PII freezes inputs mid-scan, test the "Last Coil Wins" rule, and inject a blocking Arduino-style delay to watch the 150 ms Watchdog trip the CPU into STOP!',
            ],
            labId: 'scan-cycle-sim',
          },
        ],
      },
      {
        id: 'm1-l3',
        title: 'The Developer-to-PLC Mindset: C, Python, Flutter & Arduino → TIA Portal',
        duration: '15 min',
        summary:
          'Already write code in C, C++, Python, Flutter, or Arduino? Learn the exact mental shift that turns your software engineering background into an industrial automation superpower.',
        keyTakeaways: [
          'Replace blocking delay() and while() waits with non-blocking PLC timers (TON) and state machines evaluated once per scan.',
          'Think of OB1 like a 200 FPS game loop (requestAnimationFrame / Flutter build loop) where every frame must return in < 10 ms.',
          'Every familiar software primitive—struct, class, array, debugger, profiler—has a direct, deterministic equivalent inside TIA Portal.',
        ],
        sections: [
          {
            heading: 'The #1 Mental Shift: From Blocking Threads to Cyclic State Evaluation',
            paragraphs: [
              'When you write an Arduino sketch or a Python automation script, it feels completely natural to wait inside a function: turn on a valve, call delay(2000), wait in a while (!sensor) loop, then turn the valve off. Your CPU simply stalls on that line until the physical world catches up.',
              'In a PLC, stalling is illegal. Your code is NOT a linear story with pauses—it is a set of rules re-evaluated from top to bottom every 5 milliseconds, just like a game engine update(dt) tick. Instead of pausing inside a step, you store your current step number in an integer variable (e.g., #state := 20), start a non-blocking TON timer, and immediately return so the rest of the factory keeps running.',
            ],
            codeBlock: {
              language: 'scl',
              title: 'Blocking Arduino C (CRASHES PLC!) vs. Non-Blocking Siemens SCL',
              code: `// ❌ ARDUINO / EMBEDDED C — NEVER DO THIS IN A PLC!
// Blocks the scan for 1000+ ms -> Watchdog (150ms) trips -> CPU STOP!
void rejectBadCarton() {
    digitalWrite(AIR_VALVE, HIGH);
    delay(1000);                       // 💀 FREEZES ENTIRE FACTORY FOR 1 SECOND!
    while (digitalRead(BIN_SENSOR) == LOW) {
        // 💀 INFINITE WAIT IF CARTON JAMS -> WATCHDOG FAULT!
    }
    digitalWrite(AIR_VALVE, LOW);
}

// ✅ SIEMENS TIA PORTAL (SCL) — NON-BLOCKING CYCLIC STATE MACHINE
// Executes in < 0.05 ms every scan! Conveyor, HMI, & 20 other stations keep running.
#tBlastTimer(IN := (#state = 10), PT := T#1S);
#tJamTimeout(IN := (#state = 20), PT := T#400MS);

CASE #state OF
    0:  // IDLE — wait for vision camera fail trigger
        "qRejectValve" := FALSE;
        IF "iVisionFail" THEN
            #state := 10;
        END_IF;

    10: // BLAST — hold air valve open for 1s without blocking scan
        "qRejectValve" := TRUE;
        IF #tBlastTimer.Q THEN
            "qRejectValve" := FALSE;
            #state := 20;
        END_IF;

    20: // VERIFY — confirm carton hit reject bin within 400ms
        IF "iRejectBinSensor" THEN
            #rejectCount := #rejectCount + 1;
            #state := 0;               // Back to IDLE
        ELSIF #tJamTimeout.Q THEN
            "qMissedRejectAlarm" := TRUE;
            #state := 99;              // Fault state (safe line stop)
        END_IF;
END_CASE;`,
              caption:
                'Notice how the Siemens SCL version never blocks. Both timers evaluate cleanly on every scan cycle while the CPU keeps servicing conveyors, safety checks, and HMI updates.',
            },
            callout: {
              variant: 'devBridge',
              title: 'Developer Bridge: Think Game Loop & Flutter State Management',
              body: 'If you have built Flutter apps, React components, or Unity games, you already understand PLC architecture! Think of PII as immutable input props for this frame, OB1 as your pure-speed update(dt) tick, Data Blocks (DBs) as your persistent state store (like Riverpod/Bloc/Redux), and PIQ as the rendered frame flushed to hardware. You NEVER block the UI thread in Flutter—and you NEVER block OB1 in a PLC.',
            },
          },
          {
            heading: 'Software Engineering → Siemens TIA Portal Translation Map',
            paragraphs: [
              'Once you drop blocking waits and dynamic heap allocation (malloc/new—PLCs pre-allocate 100% of memory at compile time so they never suffer memory leaks or Out-Of-Memory crashes!), almost every skill from C++, Python, or Flutter transfers directly into TIA Portal.',
            ],
            table: {
              headers: ['Software / Embedded Concept', 'Siemens TIA Portal Equivalent', 'Key Industrial Difference'],
              rows: [
                ['main() / Arduino loop()', 'OB1 (Main Organization Block)', 'OS-scheduled cyclic call with 150 ms Watchdog & PII/PIQ snapshots'],
                ['struct / dataclass / interface', 'UDT (PLC Data Type)', 'Defines reusable structured tags (e.g., udtMotor, udtCylinder) shared with HMI'],
                ['Class with fields & methods', 'FB (Function Block) + Instance DB', 'FB holds reusable logic; each Instance DB holds that specific motor/valve state'],
                ['Pure stateless function', 'FC (Function)', 'No internal static memory; returns outputs from inputs/temp vars every scan'],
                ['Global state store / Singleton', 'Global DB (Data Block)', 'Structured, symbolic, optionally retentive memory accessible anywhere'],
                ['malloc() / dynamic List', 'Fixed-size ARRAY[0..99] at compile time', 'Zero heap fragmentation; memory footprint is 100% deterministic before download'],
                ['printf() / console.log()', 'Watch Table & Online Monitoring', 'Live real-time tag values overlaid directly onto Ladder/SCL code without stopping'],
                ['Logic analyzer / profiler', 'TIA Portal Trace', 'Captures tag waveforms at exact microsecond/scan-cycle resolution inside the CPU'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Why Software Developers Often Become Top PLC Engineers',
              body: 'Traditional maintenance technicians excel at reading schematics and troubleshooting sensors, while software developers bring clean modularity (UDTs, reusable FBs, state machines, version control discipline, and structured SCL). Combine both—respect the physical 24V wiring AND engineer clean structured code—and you become an elite automation engineer.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm1-q1',
        moduleId: 'm1',
        scenario:
          'A junior engineer trained on Arduino writes a loop in OB1: WHILE NOT "iCylinderExtended" DO ; END_WHILE; to wait for a pneumatic pusher that takes 350 ms to travel.',
        question: 'What happens the very first time the cylinder is commanded to extend?',
        options: [
          'The cylinder extends normally in 350 ms and OB1 continues to the next network.',
          'The PLC pauses the cylinder but keeps all conveyors running in a background thread.',
          'The 150 ms Watchdog Timer expires, triggering a Time Error (OB80) or forcing the CPU into STOP mode and dropping all outputs.',
          'TIA Portal automatically converts the WHILE loop into a non-blocking TON timer during compilation.',
        ],
        correctIndex: 2,
        explanation:
          'Blocking inside OB1 for 350 ms violates the default 150 ms Maximum Cycle Time Watchdog. If OB80 is absent—or when the cycle hits 2× the limit—the CPU drops straight into STOP mode and de-energizes every output on the line.',
      },
      {
        id: 'm1-q2',
        moduleId: 'm1',
        scenario:
          'During a single scan of OB1, Network 5 writes %Q0.0 := TRUE (Run Conveyor), and Network 42 later in the same scan writes %Q0.0 := FALSE (Interlock Active).',
        question: 'What happens at the physical output terminal %Q0.0 at the end of that scan?',
        options: [
          'The physical output flickers ON for a few microseconds and then turns OFF.',
          'The physical output stays OFF because only the final PIQ state after OB1 finishes is written to the output card ("Last Coil Wins").',
          'The PLC raises a hardware short-circuit fault because two networks wrote to %Q0.0.',
          'Network 5 wins because the PLC always locks the first write to an output coil.',
        ],
        correctIndex: 1,
        explanation:
          'OB1 writes to the Process Image Output (PIQ) in RAM, not directly to the physical transistor. Only after OB1 finishes does the CPU flush PIQ to hardware—so the last write in the scan (Network 42 = FALSE) wins cleanly without output flicker.',
      },
      {
        id: 'm1-q3',
        moduleId: 'm1',
        scenario:
          'A photoelectric sensor wired to %I0.2 changes from 0 to 1 halfway through OB1 execution (between Network 10 and Network 50).',
        question: 'What value does %I0.2 return when evaluated in Network 50 of that same scan?',
        options: [
          'It still returns 0, because PII froze all input states at the start of the scan; the 1 will be read on the next scan.',
          'It immediately returns 1 because %I addresses bypass memory buffers.',
          'It returns an undefined value until the Watchdog resets.',
          'It triggers an automatic CPU restart to re-read the input card.',
        ],
        correctIndex: 0,
        explanation:
          'The Process Image Input (PII) snapshots all inputs once before OB1 starts, guaranteeing data consistency across every network in the scan. The new state (1) enters PII at the start of the next scan (unless :P peripheral access is explicitly used).',
      },
      {
        id: 'm1-q4',
        moduleId: 'm1',
        scenario:
          'You are commissioning a packaging machine and deciding which variables in a Data Block should be marked "Retain" (retentive memory).',
        question: 'Which set of variables SHOULD be retentive, and which MUST stay non-retentive?',
        options: [
          'Retentive: Motor Run commands and Heater Enables; Non-retentive: Batch Counters.',
          'Retentive: All variables in the entire CPU so the machine instantly resumes cutting/moving after a blackout.',
          'Retentive: Batch Counter, Reject Total, and Product Recipe setpoints; Non-retentive: Motor Start latches and active actuator outputs.',
          'Nothing should be retentive on Siemens PLCs because RAM is always backed by a lithium battery.',
        ],
        correctIndex: 2,
        explanation:
          'Business and calibration data (batch totals, reject counts, recipes) must survive power loss in retentive memory, whereas active motion latches MUST reset to FALSE on startup so the machine never lunges unexpectedly when power returns.',
      },
      {
        id: 'm1-q5',
        moduleId: 'm1',
        scenario:
          'A maintenance manager asks why you cannot replace a $600 Siemens S7-1200 with a $15 5V microcontroller inside a cabinet next to three 15 kW VFD motor drives.',
        question: 'Which electrical characteristic is a core reason industrial 24V DC PLC inputs survive where 5V logic fails?',
        options: [
          'PLCs run at 10 GHz so they outrun electrical noise.',
          '24V DC digital inputs have a wide noise margin (LOW ≤ 5V, HIGH ≥ 15V) plus optical galvanic isolation against VFD electromagnetic interference.',
          '24V DC cables are immune to short circuits and never need fuses.',
          'Microcontrollers cannot execute IF/ELSE statements.',
        ],
        correctIndex: 1,
        explanation:
          'Industrial 24V DC I/O provides a huge 10V deadband between guaranteed LOW (≤ 5V) and guaranteed HIGH (≥ 15V) plus optocoupler isolation, completely rejecting 1–3V EMI spikes induced by nearby VFDs and heavy contactors.',
      },
      {
        id: 'm1-q6',
        moduleId: 'm1',
        scenario:
          'A C++ / Flutter developer wants to create a reusable software blueprint for 18 identical conveyor motors, where each motor remembers its own running hours, fault state, and ramp timer.',
        question: 'Which Siemens TIA Portal construct maps directly to a stateful class with per-object instances?',
        options: [
          'OB1 (Main Organization Block)',
          'A single Global Memory Byte (%MB0)',
          'A Function Block (FB) paired with an Instance Data Block (DB) per motor',
          'A Watchdog Interrupt (OB80)',
        ],
        correctIndex: 2,
        explanation:
          'A Function Block (FB) acts like a class definition holding reusable logic, while each Instance DB acts like an instantiated object storing that specific motor’s static memory (runtime, timers, fault latches).',
      },
      {
        id: 'm1-q7',
        moduleId: 'm1',
        scenario:
          'On a pharma blister line, a vision camera flags a carton with an unreadable lot number, and the PLC fires the air-blast reject solenoid.',
        question: 'Why do regulated factories wire a secondary "Reject Confirmed" sensor inside the reject bin back to the PLC?',
        options: [
          'To measure the air compressor temperature.',
          'To verify closed-loop physical ejection—if the defective pack fails to enter the bin within a strict timeout, the PLC halts the line so no bad pack escapes downstream.',
          'To speed up the PLC scan cycle from 10 ms to 1 ms.',
          'Because pneumatic valves cannot fire without a bin sensor wired in series.',
        ],
        correctIndex: 1,
        explanation:
          'Firing a valve is open-loop—air pressure could drop or a carton could snag. Confirming the reject with a bin sensor + non-blocking timeout guarantees closed-loop quality assurance required in high-reliability and GMP manufacturing.',
      },
    ],
  },

  // ============================================================================
  // MODULE 2: SIEMENS HARDWARE ARCHITECTURE, I/O WIRING & ADDRESSING
  // ============================================================================
  {
    id: 'm2',
    number: 2,
    shortTitle: 'Hardware & Addressing',
    title: 'Siemens Hardware Architecture, I/O Wiring & Addressing',
    subtitle:
      'Decode S7-1200, S7-1500, and ET 200SP racks, master 24V PNP/NPN and fail-safe NC wiring, and eliminate classic Siemens Big-Endian memory overlap bugs.',
    estimatedTime: '50 min',
    heroImage: './images/m2-hardware.jpg',
    heroCaption:
      'From DIN-rail S7-1500 racks and ET 200SP remote I/O to 24V PNP sensors and byte-aligned Siemens addressing.',
    theme: {
      name: 'Burnt Orange',
      hex: '#F97316',
      hexDark: '#EA580C',
      bgSoft: '#FFF7ED',
      bgSoftDark: '#431407',
      border: '#FED7AA',
      borderDark: '#9A3412',
      text: '#C2410C',
      textDark: '#FB923C',
      badgeBg: '#FFEDD5',
      gradient: 'from-orange-500 to-amber-600',
      ring: 'ring-orange-500/30',
    },
    skillsGained: [
      'Select and identify S7-1200, S7-1500, ET 200SP, and legacy S7-300/400 hardware on the shop floor',
      'Distinguish PM (Load Power) vs PS (System Backplane Power), SM I/O cards, and front-panel LEDs',
      'Wire 24V DC PNP (Sourcing) vs NPN (Sinking) sensors and fail-safe Normally Closed (NC) E-Stops',
      'Read and calculate Siemens addresses (%I0.0, %Q0.0, %IW64, %MD100) without Big-Endian overlap traps',
    ],
    lessons: [
      {
        id: 'm2-l1',
        title: 'Siemens PLC Families: S7-1200, S7-1500, ET 200SP & Legacy S7-300/400',
        duration: '16 min',
        summary:
          'Learn how to open any Siemens electrical cabinet and immediately recognize the CPU family, power architecture (PM vs PS), I/O modules, and diagnostic LEDs.',
        keyTakeaways: [
          'S7-1200 handles compact standalone machines; S7-1500 is the high-speed flagship with a built-in OLED diagnostic display; ET 200SP places compact distributed I/O right at the machine.',
          'PM (Load Power) feeds external 24V DC to sensors and CPU terminals; PS (System Power) plugs onto the S7-1500 backplane to power high-count I/O module buses.',
          'Legacy S7-300/400 racks still run thousands of older factory machines—knowing their MPI/PROFIBUS ports and MMC cards saves you during emergency floor support.',
        ],
        sections: [
          {
            heading: 'The Modern SIMATIC Ecosystem (Plus What You Will Still Meet on Older Lines)',
            paragraphs: [
              'When you open an electrical panel in a European or global factory, you will almost always encounter one of three modern TIA Portal hardware families—plus an occasional battle-tested legacy rack from the 2000s. Choosing or identifying the right platform starts with understanding where each family shines.',
            ],
            cards: [
              {
                title: 'SIMATIC S7-1200',
                badge: 'Compact / Micro',
                metric: 'Up to 8 SM modules',
                points: [
                  'Built-in onboard DI/DO/AI right on the CPU chassis (e.g., CPU 1214C DC/DC/DC)',
                  'Snap-in Signal Board (SB) adds 1–4 extra I/O without widening the rail',
                  'Ideal for standalone conveyors, small skids, HVAC, and simple machines',
                  'Lower cost; no built-in OLED screen; 1–2 PROFINET ports',
                ],
              },
              {
                title: 'SIMATIC S7-1500',
                badge: 'Flagship Performance',
                metric: 'Up to 32 modules/rack',
                points: [
                  'Nanosecond bit execution, large memory, built-in OPC UA & Web Server',
                  'Front OLED display shows IP address, Diagnostics Buffer & module faults without a laptop!',
                  'Supports advanced Motion Control (T-CPU) and Fail-Safe PROFIsafe (F-CPU)',
                  'Requires SIMATIC Memory Card (SMC) to run—program lives on the card',
                ],
              },
              {
                title: 'SIMATIC ET 200SP',
                badge: 'Distributed I/O (+ CPU)',
                metric: 'Ultra-compact · Up to 64 modules',
                points: [
                  'Mounts in small junction boxes right beside valve islands and conveyors',
                  'Connects back to an S7-1500 over a single PROFINET cable (slashes copper wiring!)',
                  'Color-coded BaseUnits (light = new 24V potential group, dark = bridged from left)',
                  'Also available as ET 200SP CPU (1510SP / 1512SP)—an S7-1500 core in compact form',
                ],
              },
            ],
            table: {
              headers: ['Feature', 'S7-1200', 'S7-1500', 'ET 200SP (Remote / CPU)', 'Legacy S7-300 / 400'],
              rows: [
                ['Programming Tool', 'TIA Portal (STEP 7 Basic/Pro)', 'TIA Portal (STEP 7 Pro)', 'TIA Portal (STEP 7 Pro)', 'STEP 7 V5.x (Classic) or TIA'],
                ['Memory Card Required?', 'Optional (internal load memory)', 'Mandatory (SMC card)', 'Mandatory for SP CPU', 'Mandatory (MMC / Flash)'],
                ['Typical Fieldbus', 'PROFINET (1–2 ports)', 'PROFINET (2–3 ports, dual IP)', 'PROFINET / PROFIBUS', 'MPI / PROFIBUS-DP / PN'],
                ['On-Unit Display', 'LEDs only', 'Color OLED diagnostic display', 'LEDs only', 'LEDs only (SF/BF/DC5V)'],
                ['Where You See It', 'Compact machines & skids', 'High-speed packaging, pharma, lines', 'Field valve boxes & sub-panels', '10–25 yr old plant lines'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Legacy Field Note: Walking Up to an S7-300',
              body: 'Many reliable bottling, cartoning, and injection-molding machines built between 2002 and 2016 still run S7-300 CPUs (like CPU 315-2 PN/DP). Look for the green 9-pin D-Sub MPI/PROFIBUS ports and the classic red SF (System Fault) and BF (Bus Fault) LEDs. Never pull the Micro Memory Card (MMC) while powered ON—and never format a Siemens MMC in a Windows SD reader, as it destroys the proprietary Siemens filesystem permanently!',
            },
          },
          {
            heading: 'Inside the Rack: PM vs. PS Power Supplies, SM Cards & LEDs',
            paragraphs: [
              'A common point of confusion on S7-1500 racks is the difference between a PM (Power Module / Load Power Supply) and a PS (System Power Supply). Both convert 120/230V AC into 24V DC, and both snap neatly onto the left side of the DIN rail—but they serve completely different electrical circuits.',
            ],
            bullets: [
              {
                label: 'PM (Load Power Supply — e.g., PM 190W 120/230VAC)',
                detail:
                  'Supplies external 24V DC (L+ / M) via wires to the CPU power terminals, sensor power distribution, and actuator outputs. It has NO connection to the internal S7-1500 backplane bus.',
              },
              {
                label: 'PS (System Power Supply — e.g., PS 60W 24/48/60VDC)',
                detail:
                  'Plugs directly into the internal U-connector backplane bus to feed electronics power to a wide rack of S7-1500 Signal Modules when the CPU’s own backplane budget isn’t enough.',
              },
              {
                label: 'SM (Signal Modules — DI, DO, AI, AO)',
                detail:
                  'The workhorse I/O cards plugged to the right of the CPU: Digital Input (DI 16x24VDC), Digital Output (DQ 16x24VDC/0.5A), Analog Input (AI 8xU/I/RTD/TC), and Analog Output (AQ 4xU/I). Notice Siemens uses "DQ" and "AQ" in hardware part names even though addresses remain %Q!',
              },
              {
                label: 'Front-Connector & Diagnostic LEDs',
                detail:
                  'Every modern S7-1500/ET 200SP I/O card has a top DIAG LED (green = OK, flashing red = fault/wire-break/missing 24V load voltage) plus one green LED per channel showing live 24V presence right behind the hinged front door.',
              },
            ],
          },
        ],
      },
      {
        id: 'm2-l2',
        title: '24V DC Industrial Wiring: PNP vs. NPN & Fail-Safe NC Logic',
        duration: '18 min',
        summary:
          'Understand current flow on real PLC terminals so you never miswire a sensor—and learn why Normally Closed (NC) wiring is non-negotiable for E-Stops and limit switches.',
        keyTakeaways: [
          'European & Siemens factories standardize on PNP (Sourcing) sensors: the sensor switches +24V (L+) into the PLC input, and the card common ties to 0V (M).',
          'NPN (Sinking) sensors switch 0V (M) to the input; connecting an NPN sensor to a standard Siemens sinking DI card results in a permanently dead input.',
          'Always wire Emergency Stops, guard switches, and over-travel limits as Normally Closed (NC) so a severed wire or loose terminal immediately produces a 0 (Safe Stop).',
        ],
        sections: [
          {
            heading: 'PNP (Sourcing) vs. NPN (Sinking): Follow the Current',
            paragraphs: [
              'Every 3-wire DC proximity or photoelectric sensor has three standard IEC wire colors: Brown (+24V / L+), Blue (0V / M), and Black (Signal Output). What happens on that Black wire when the sensor detects a target depends entirely on whether you bought a PNP or NPN sensor.',
              'In Siemens / European automation, PNP (Sourcing) is the overwhelming standard. A PNP sensor internally switches +24V onto the Black output wire when triggered. That +24V flows INTO the Siemens DI terminal (e.g., %I0.0), lights the channel LED, and returns to 0V via the card’s M (common) terminal. Because the PLC input card accepts current flowing IN, Siemens calls its standard DI cards "Sinking inputs" (accepting PNP Sourcing sensors).',
            ],
            table: {
              headers: ['Property', 'PNP Sensor (Sourcing — Siemens Standard)', 'NPN Sensor (Sinking — Common in Asian OEMs)'],
              rows: [
                ['Wire Colors (IEC 60947)', 'Brown = +24V, Blue = 0V, Black = Signal', 'Brown = +24V, Blue = 0V, Black = Signal'],
                ['Active Signal Output (Black)', 'Outputs +24V (L+) when target detected', 'Pulls signal to 0V (M) when target detected'],
                ['PLC DI Card Common Wiring', 'Card Common (M) wired to 0V', 'Card Common wired to +24V (requires Sink/Source card)'],
                ['Multimeter Reading (Black to 0V)', '0V idle → +24V when triggered', '+24V (pulled up) idle → 0V when triggered'],
                ['Short-to-Ground Behavior', 'Blows sensor fuse / drops signal safely to 0', 'Ground fault on Black wire looks like a FALSE TRIGGER!'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Why Europe Prefers PNP Over NPN for Safety',
              body: 'Imagine a forklift pinches a sensor cable against the grounded steel machine frame (0V). On an NPN system, shorting the Black signal wire to 0V frame ground makes the PLC think the sensor just triggered—potentially firing a press or pusher unexpectedly! On a PNP system, shorting the Black wire to 0V pulls the signal to 0V (FALSE) and trips the 24V fuse instead of creating a phantom trigger.',
            },
          },
          {
            heading: 'Fail-Safe Normally Closed (NC) Wiring & Digital Output Protection',
            paragraphs: [
              'How should you wire a Stop pushbutton, an Emergency Stop mushroom button, a safety gate switch, or a motor thermal overload relay? Always Normally Closed (NC)!',
              'In a Normally Closed circuit, 24V DC flows continuously through the closed switch into the PLC input—so during healthy normal operation, the PLC reads TRUE (1). The moment someone hits the E-Stop, opens a door, OR a wire vibrates loose from a terminal screw, current stops flowing and the input drops to FALSE (0), immediately halting the machine. If you had wired the Stop button as Normally Open (NO), a broken wire would go completely unnoticed until the day an operator desperately slams the Stop button—and nothing happens!',
              'On the Output side (%Q), remember that standard Siemens transistor outputs (DQ 24VDC/0.5A) can only drive up to 0.5 Amps (12 Watts) directly. They easily drive pilot lights and small 24V pneumatic solenoid coils, but NEVER connect a heavy 3-phase motor contactor or heater directly to a PLC transistor output—use an interposing DIN-rail relay, and ensure inductive solenoid coils have built-in flyback/freewheeling diodes (suppression) so turn-off voltage spikes do not fry the output card.',
            ],
            callout: {
              variant: 'safety',
              title: 'The Golden Rule of Fail-Safe Contacts',
              body: 'START buttons are wired Normally Open (NO) — a broken wire prevents starting (safe). STOP buttons, E-Stops, Guard Doors, Overload Relays, and End-of-Travel Limits are wired Normally Closed (NC) — a broken wire forces an immediate stop (safe). Remember: in Ladder Logic, a physical NC Stop button uses a Normally Open -| |- contact in code because you want logic power to flow while the healthy 24V signal is present (1)!',
            },
          },
          {
            heading: 'Interactive Lab: Siemens Rack, PNP/NPN Wiring & Overlap Explorer',
            paragraphs: [
              'Inspect a live S7-1500 / S7-1200 rack, switch between PNP and NPN field wiring to trace live 24V current flow, test a wire-break fault on NO vs. NC Stop buttons, and inspect byte/word memory layouts interactively below.',
            ],
            labId: 'io-wiring-explorer',
          },
        ],
      },
      {
        id: 'm2-l3',
        title: 'Siemens Memory Addressing, Data Types & The Big-Endian Overlap Trap',
        duration: '16 min',
        summary:
          'Decode %I, %Q, and %M addresses with total confidence—and learn how Siemens Big-Endian byte ordering creates subtle memory overlap bugs if you misalign Words and DWords.',
        keyTakeaways: [
          'Siemens addresses follow the pattern %<Area><Size><Byte>.<Bit> — e.g., %I0.0 (Input bit), %QW64 (Analog Output Word), %MD100 (Memory Double Word).',
          'Memory in %I, %Q, and %M is byte-addressed and Big-Endian: %MW0 consumes BOTH %MB0 (High Byte) and %MB1 (Low Byte), while %MD0 consumes %MB0 through %MB3.',
          'Always align Words on even bytes (%MW0, %MW2) and DWords on multiples of 4 (%MD0, %MD4)—or better yet, store data in Optimized Data Blocks (DBs) where overlaps are impossible.',
        ],
        sections: [
          {
            heading: 'Decoding Siemens Addressing Syntax',
            paragraphs: [
              'In TIA Portal, every hardware I/O point and global Merker (M) memory location has a precise absolute address starting with a percent sign (%). Even though modern S7-1200 and S7-1500 engineering emphasizes clean Symbolic Names (like "iConveyorPhotoEye" instead of %I0.3), you MUST be fluent in raw addresses whenever you wire cabinets, read electrical schematics, or maintain legacy factory code.',
            ],
            table: {
              headers: ['Address Example', 'Memory Area', 'Size / Width', 'Typical Factory Use'],
              rows: [
                ['%I0.0 … %I0.7', 'I — Process Image Input', '1 Bit (Bool)', 'Pushbuttons, proximity switches, reed switches, E-Stop status'],
                ['%Q0.0 … %Q0.7', 'Q — Process Image Output', '1 Bit (Bool)', 'Solenoid valves, contactor relays, green/red stack lights'],
                ['%M10.0', 'M — Bit Memory (Merker)', '1 Bit (Bool)', 'Clock/System memory bits (FirstScan, Clock_1Hz), legacy flags'],
                ['%IB4 / %QB4', 'I / Q — Byte', '8 Bits (Byte)', 'Group of 8 digital channels or compact status/control byte'],
                ['%IW64 / %QW64', 'I / Q — Word', '16 Bits (Int / Word)', 'Analog sensors (4–20 mA = 0..27648), VFD status/speed words'],
                ['%MW20', 'M — Memory Word', '16 Bits (Int / Word)', 'Legacy counters, HMI alarm words (occupies MB20 + MB21)'],
                ['%MD100', 'M — Memory Double Word', '32 Bits (DInt / Real)', 'Floating-point Real temperatures, 32-bit encoder counts (MB100..MB103)'],
              ],
            },
          },
          {
            heading: 'The #1 Rookie Trap: Big-Endian Byte/Word/DWord Overlap',
            paragraphs: [
              'Unlike C arrays where int a and int b are automatically placed at non-overlapping addresses by the compiler, raw Siemens %M memory is one flat byte array: %MB0, %MB1, %MB2, %MB3... When you declare a 16-bit Word at %MW0, it does NOT occupy a separate "Word slot 0"—it physically sits on top of %MB0 and %MB1!',
              'Even trickier: classic Siemens %I, %Q, and %M areas are Big-Endian (Motorola byte order). That means inside %MW0, the Most Significant Byte (MSB, bits 8..15) is %MB0, and the Least Significant Byte (LSB, bits 0..7) is %MB1. So bit 0 of %MW0 is actually %M1.0—NOT %M0.0! If a rookie creates TagA at %MW0 and TagB at %MW1, BOTH tags share %MB1. Writing a value to TagB silently scrambles TagA in the middle of production.',
            ],
            codeBlock: {
              language: 'text',
              title: 'Memory Layout of %MD0 / %MW0 / %MB0 (Big-Endian Overlap Map)',
              code: `Byte Address:  |     %MB0      |     %MB1      |     %MB2      |     %MB3      |
Bits inside:   | M0.7 ... M0.0 | M1.7 ... M1.0 | M2.7 ... M2.0 | M3.7 ... M3.0 |
---------------+---------------+---------------+---------------+---------------+
16-bit Words:  |<============ %MW0 ============>|<============ %MW2 ============>|
               |   High Byte   |   Low Byte    |   High Byte   |   Low Byte    |
               |  (bits 15..8) |  (bits 7..0)  |  (bits 15..8) |  (bits 7..0)  |
---------------+---------------+---------------+---------------+---------------+
32-bit DWord:  |<========================== %MD0 ==============================>|
               |     MSB       |               |               |      LSB      |

⚠️ CLASSIC OVERLAP BUG:
   Tag_Speed    := %MW0   --> uses %MB0 and %MB1
   Tag_Temp     := %MW1   --> uses %MB1 and %MB2  <-- 💥 COLLIDES ON %MB1!
   Tag_FlashBit := %M0.5  --> sits INSIDE %MW0    <-- 💥 CORRUPTS Tag_Speed EVERY 1 SECOND!

✅ SAFE ALIGNMENT RULE (when %M is required):
   - Bytes:  %MB0, %MB1, %MB2 ...
   - Words:  Even numbers only  (%MW10, %MW12, %MW14 ...)
   - DWords: Multiples of 4     (%MD100, %MD104, %MD108 ...)

🏆 MODERN S7-1200 / S7-1500 BEST PRACTICE:
   Keep %M strictly for System & Clock Memory (e.g., MB0/MB1 or MB1000/MB1001).
   Put ALL application variables inside Optimized Data Blocks (DBs) — zero overlaps!`,
              caption:
                'Always check the TIA Portal "Assignment List" (Tools → Assignment list) to visually spot red overlapping %M addresses in existing factory projects.',
            },
            callout: {
              variant: 'devBridge',
              title: 'Developer Bridge: Raw %M Memory Is Like a Global C union',
              body: 'Think of Siemens %M memory as one giant C union byte buffer: union { uint8_t MB[4096]; uint16_t MW[]; uint32_t MD[]; }. If you manually pick overlapping offsets, you alias the exact same RAM bytes! Modern TIA Portal Optimized Data Blocks (DBs) work like a strongly typed C++/Rust struct—the compiler manages layout automatically, eliminates overlap bugs, and runs faster on S7-1500 CPUs.',
            },
          },
          {
            heading: 'Core IEC 61131-3 / Siemens Data Types Quick Reference',
            paragraphs: [
              'Always choose the exact data type that matches the physical quantity and instruction block. Mixing signed Int with unsigned Word or 16-bit Int with 32-bit Real is a frequent source of compile warnings and overflow bugs.',
            ],
            table: {
              headers: ['Data Type', 'Bit Width', 'Value Range', 'Factory Example'],
              rows: [
                ['Bool', '1 bit', 'FALSE (0) or TRUE (1)', 'Sensor state, motor run command, alarm bit'],
                ['Byte / Word / DWord', '8 / 16 / 32 bit', 'Bitstrings (hex: 16#047F)', 'VFD control/status words, bitmasks, raw comms'],
                ['Int', '16-bit signed', '-32,768 to +32,767', 'Raw Siemens analog channel (0..27648), step number'],
                ['DInt', '32-bit signed', '-2,147,483,648 to +2,147,483,647', 'Lifetime bottle counter, high-speed encoder position'],
                ['Real / LReal', '32 / 64-bit float', 'IEEE 754 floating-point', 'Scaled temperature (24.7 °C), pressure (6.2 bar), PID'],
                ['Time', '32-bit signed ms', 'T#-24d.. to T#+24d.. (e.g., T#2S500MS)', 'Timer presets (TON, TOF, TP) and cycle delays'],
                ['String', '2 + 254 bytes max', 'ASCII text (e.g., String[20])', 'Pharma batch ID, barcode string, recipe name'],
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm2-q1',
        moduleId: 'm2',
        scenario:
          'You are specifying hardware for a large S7-1500 rack with 18 Signal Modules. Your colleague says: "Just wire a bigger 24V PM power supply to the CPU front terminals and all 18 cards will get enough backplane power."',
        question: 'Why is your colleague wrong about PM vs. PS power supplies?',
        options: [
          'PM supplies are 48V DC and will burn the S7-1500 CPU.',
          'A PM (Load Power) only feeds external 24V terminals and does NOT connect to the internal backplane bus; large racks need a PS (System Power) module snapped onto the backplane.',
          'S7-1500 racks cannot hold more than 4 Signal Modules.',
          'PS power supplies are only used for legacy S7-300 racks.',
        ],
        correctIndex: 1,
        explanation:
          'A PM (Load Power Supply) provides external 24V DC load voltage for sensors, outputs, and the CPU supply terminal, with zero backplane bus connection. When module backplane current exceeds the CPU’s internal budget, you must add a PS (System Power Supply) on the backplane.',
      },
      {
        id: 'm2-q2',
        moduleId: 'm2',
        scenario:
          'A technician replaces a damaged inductive proximity sensor on a Siemens S7-1500 DI card (common terminal M wired to 0V). The sensor’s orange LED lights up when metal is placed in front of it, yet the PLC input LED on %I1.4 stays dark.',
        question: 'What is the most likely wiring/hardware mistake?',
        options: [
          'The technician accidentally installed an NPN (Sinking) sensor instead of a PNP (Sourcing) sensor.',
          'The PLC is in STOP mode, which disables all physical input LEDs.',
          'The sensor needs a 230V AC supply instead of 24V DC.',
          'The Watchdog Timer has locked %I1.4.',
        ],
        correctIndex: 0,
        explanation:
          'A standard Siemens DI card with common M tied to 0V expects +24V (PNP Sourcing) on the signal pin. An NPN sensor pulls its output to 0V when triggered—so its own sensor LED turns on, but zero current flows into the Siemens DI channel.',
      },
      {
        id: 'm2-q3',
        moduleId: 'm2',
        scenario:
          'You are reviewing an electrical schematic for a new conveyor skid. The safety gate switch and the Stop pushbutton are drawn as Normally Open (NO) contacts feeding %I0.1 and %I0.2.',
        question: 'Why must you reject this schematic and insist on Normally Closed (NC) wiring?',
        options: [
          'Siemens DI cards cannot read Normally Open switches.',
          'Normally Closed wiring uses half as much copper wire.',
          'With NO wiring, a broken wire or loose screw leaves the input at 0 silently—so when an operator presses Stop, nothing happens. NC wiring makes a wire-break fail safely to 0 (Stop).',
          'NC switches double the 24V voltage to 48V for faster response.',
        ],
        correctIndex: 2,
        explanation:
          'Fail-safe industrial wiring mandates Normally Closed (NC) contacts for Stops, E-Stops, guard switches, and over-travel limits so any severed conductor or loose terminal breaks the 24V circuit and immediately triggers a safe stop.',
      },
      {
        id: 'm2-q4',
        moduleId: 'm2',
        scenario:
          'An engineer enables Siemens Clock Memory on Byte 0 (%MB0, giving 1 Hz blinking on %M0.5) and then stores the conveyor speed setpoint in %MW0.',
        question: 'What bizarre behavior will happen on the factory floor?',
        options: [
          'TIA Portal refuses to download because Clock Memory is read-only.',
          'Nothing—%MW0 is stored in a separate Word memory bank away from %MB0.',
          'The conveyor speed setpoint (%MW0) will jump wildly up and down every second because %MB0 is the high byte of %MW0!',
          'Only %M0.5 stops blinking while %MW0 stays stable.',
        ],
        correctIndex: 2,
        explanation:
          '%MW0 physically consists of %MB0 (High Byte) and %MB1 (Low Byte). Because the CPU continuously toggles clock bits inside %MB0 (including %M0.5 at 1 Hz), those bits directly corrupt the upper byte of %MW0 every second!',
      },
      {
        id: 'm2-q5',
        moduleId: 'm2',
        scenario:
          'A legacy program stores a 32-bit floating-point tank level in %MD20.',
        question: 'Which exact bytes are occupied by %MD20, and what is the very next non-overlapping DWord address?',
        options: [
          'Occupies %MB20 and %MB21; next safe DWord is %MD22.',
          'Occupies %MB20, %MB21, %MB22, and %MB23; next safe DWord is %MD24.',
          'Occupies only %MB20; next safe DWord is %MD21.',
          'Occupies %MB17 through %MB20; next safe DWord is %MD21.',
        ],
        correctIndex: 1,
        explanation:
          'A Double Word (DWord / Real / DInt) is 32 bits = 4 consecutive bytes. Starting at byte 20, %MD20 occupies %MB20, %MB21, %MB22, and %MB23, so the next free aligned DWord is %MD24.',
      },
      {
        id: 'm2-q6',
        moduleId: 'm2',
        scenario:
          'You need to place 48 digital sensors and 16 pneumatic valve outputs 35 meters away from the main S7-1500 control cabinet on a long packaging line.',
        question: 'Which Siemens hardware architecture is purpose-built to avoid pulling 64 individual copper cables 35 meters back to the main cabinet?',
        options: [
          'Install an ET 200SP distributed I/O station in a compact field box right next to the valves, linked to the S7-1500 via one PROFINET cable.',
          'Extend the S7-1500 backplane ribbon cable 35 meters through the cable tray.',
          'Wire all 64 sensors in series on a single %I0.0 terminal.',
          'Replace the S7-1500 with an S7-1200 Signal Board.',
        ],
        correctIndex: 0,
        explanation:
          'ET 200SP distributed I/O sits right next to field sensors and valve islands, connecting back to the main S7-1500 over a single industrial Ethernet (PROFINET) cable—drastically cutting copper cost, cabinet size, and troubleshooting time.',
      },
      {
        id: 'm2-q7',
        moduleId: 'm2',
        scenario:
          'A single 16-bit integer %MW10 holds the value 1 (binary 0000_0000_0000_0001) on a Siemens S7-1500.',
        question: 'Because Siemens %M memory is Big-Endian, which single bit address equals TRUE (1)?',
        options: [
          '%M10.0',
          '%M10.7',
          '%M11.0',
          '%M11.7',
        ],
        correctIndex: 2,
        explanation:
          'In Big-Endian byte order, %MW10 places its Most Significant Byte (bits 8..15) in %MB10 and its Least Significant Byte (bits 0..7) in %MB11. Therefore bit 0 (value 1) is located at %M11.0—a crucial detail when unpacking HMI alarm words or drive status words!',
      },
    ],
  },

  // ============================================================================
  // MODULE 3: TIA PORTAL WORKSPACE, PROJECT TREE & HARDWARE CONFIGURATION
  // ============================================================================
  {
    id: 'm3',
    number: 3,
    shortTitle: 'TIA Portal & HW Config',
    title: 'TIA Portal Workspace, Project Tree & Hardware Configuration',
    subtitle:
      'Navigate Project View like a pro, configure exact MLFB order numbers, firmware, System/Clock Memory, and Hardware IDs, and test safely with .zap archives and PLCSIM.',
    estimatedTime: '50 min',
    heroImage: './images/m3-tia-portal.jpg',
    heroCaption:
      'TIA Portal Project View, Hardware Configuration, System/Clock Memory, and virtual commissioning with PLCSIM.',
    theme: {
      name: 'Royal Indigo',
      hex: '#6366F1',
      hexDark: '#4F46E5',
      bgSoft: '#EEF2FF',
      bgSoftDark: '#1E1B4B',
      border: '#C7D2FE',
      borderDark: '#3730A3',
      text: '#4338CA',
      textDark: '#818CF8',
      badgeBg: '#E0E7FF',
      gradient: 'from-indigo-500 to-violet-600',
      ring: 'ring-indigo-500/30',
    },
    skillsGained: [
      'Master Project View panes and every folder in the TIA Portal Project Tree',
      'Configure physical CPUs and I/O modules by matching MLFB order numbers and firmware versions',
      'Enable System & Clock Memory bits safely and use auto-generated Hardware Identifiers (HW_ID)',
      'Manage uploads, .zap17/.zap18/.zap19 project archives, and hardware-free testing in PLCSIM',
    ],
    lessons: [
      {
        id: 'm3-l1',
        title: 'Mastering the TIA Portal Workspace & Project Tree Anatomy',
        duration: '16 min',
        summary:
          'Skip the slow Portal View wizard, master the four-pane Project View layout, and explore every critical folder inside a Siemens PLC Project Tree.',
        keyTakeaways: [
          'Switch straight from Portal View to Project View (and set Project View as your startup default in Options → Settings) to unlock the full engineering IDE.',
          'Every real factory project lives inside the Project Tree: Devices & Networks, Program Blocks, Technology Objects, PLC Tags, PLC Data Types (UDTs), Watch/Force Tables, and Traces.',
          'The bottom Inspector Window (Properties, Info, Diagnostics) is where 90% of hardware settings, compile errors, and cross-references appear.',
        ],
        sections: [
          {
            heading: 'Portal View vs. Project View (First Pro Habit)',
            paragraphs: [
              'When you first launch Siemens TIA Portal (Totally Integrated Automation Portal), it greets you with "Portal View"—a simplified task-oriented welcome screen with large blue buttons. While Portal View is friendly for a brand-new student creating a first project, working automation engineers spend 99.9% of their career in Project View.',
              'Project View gives you simultaneous visibility of your entire plant network, PLC blocks, HMI screens, SINAMICS drives, live compile logs, and property sheets in one cohesive four-pane engineering IDE.',
            ],
            callout: {
              variant: 'tip',
              title: 'Day-One Pro Setting: Boot Directly Into Project View',
              body: 'Click "Project view" in the bottom-left corner right away. Then go to Options → Settings → General → View → select "Project view" as your startup view. Every time you open TIA Portal from now on, you land straight in the professional workspace.',
            },
          },
          {
            heading: 'Anatomy of the TIA Portal Project Tree',
            paragraphs: [
              'The left-hand Project Tree is the spine of every Siemens project. Whether you are inspecting a small S7-1200 skid or a 12-PLC pharmaceutical packaging line with WinCC HMIs and 30 servo drives, the exact same folder hierarchy organizes every artifact.',
            ],
            table: {
              headers: ['Project Tree Node', 'What Lives Inside', 'When You Open It Daily'],
              rows: [
                ['Devices & networks', 'Graphical topology, PROFINET wiring, IP table, Device View racks', 'Adding CPUs/ET 200SP/VFDs, checking PROFINET links & I/O addresses'],
                ['Online & diagnostics', 'CPU Diagnostics Buffer, Cycle Time, Memory usage, IP/Name assign, Firmware', 'First stop when a machine faults or shows a red ERROR/BF LED!'],
                ['Program blocks', 'OBs (OB1, OB30, OB100), FBs, FCs, Global DBs & Instance DBs', 'Writing, reading, and live-monitoring Ladder (LAD), SCL, FBD & GRAPH'],
                ['Technology objects', 'PID_Compact loops, Motion Control axes, High-Speed Counters (HSC)', 'Commissioning servos, tuning temperature/pressure PIDs visually'],
                ['PLC tags', 'Default tag table + organized tables (IO_Inputs, IO_Outputs, Alarms), System Constants', 'Mapping %I/%Q addresses to symbolic names & finding HW_IDs'],
                ['PLC data types (UDTs)', 'Reusable custom structs (e.g., udtMotor, udtBatchData, udtValve)', 'Standardizing interfaces between FBs, DBs, and WinCC HMI faceplates'],
                ['Watch and force tables', 'Live custom tag dashboards (Watch) and hardware override tables (Force)', 'Testing sensors, modifying DB setpoints live, commissioning I/O'],
                ['Traces', 'High-speed internal PLC oscilloscope recorded at scan-cycle resolution', 'Catching 5 ms intermittent sensor glitches or tuning PID step response'],
              ],
            },
            callout: {
              variant: 'devBridge',
              title: 'Developer Bridge: TIA Portal Mapped to VS Code / IntelliJ',
              body: 'Project View feels immediately familiar once you map the four panes: Left Project Tree = File Explorer; Center Working Area = Code/Schematic Editor (supports split-screen!); Bottom Inspector Window = Problems / Output / Properties Panel; Right Task Cards = Component Palette & Snippets (Instructions, Hardware Catalog, Testing). Press F11 on any tag for Cross-References—the PLC equivalent of "Find All References"!',
            },
          },
          {
            heading: 'Interactive Lab: TIA Portal Project Tree & Hardware ID Inspector',
            paragraphs: [
              'Click through a realistic Siemens S7-1500 factory project tree below to inspect Program Blocks, PLC Tags, UDTs, Watch Tables, Traces, and auto-generated Hardware Identifiers (HW_ID).',
            ],
            labId: 'tia-project-tree',
          },
        ],
      },
      {
        id: 'm3-l2',
        title: 'Hardware Configuration: MLFB Order Numbers, Firmware, Clock Memory & HW_ID',
        duration: '18 min',
        summary:
          'Configure a PLC rack with zero mismatches by reading MLFB order numbers, matching firmware rules, enabling System & Clock Memory cleanly, and leveraging Hardware Identifiers.',
        keyTakeaways: [
          'Always match the exact Siemens MLFB order number (e.g., 6ES7 515-2AM02-0AB0) printed on the physical module—even one digit difference changes memory, ports, or safety support.',
          'System Memory (FirstScan, AlwaysTRUE) and Clock Memory (Clock_1Hz) are DISABLED by default—enable them in CPU Properties and choose safe bytes to avoid overlap.',
          'Use auto-generated System Constants (HW_ID) instead of hardcoded slot numbers when calling diagnostic or PROFINET instructions.',
        ],
        sections: [
          {
            heading: 'MLFB Order Numbers & Firmware Version Rules',
            paragraphs: [
              'Before writing a single rung of code, you must tell TIA Portal the exact physical hardware bolted onto the DIN rail. Every Siemens CPU, power supply, and I/O module carries a unique Article Number—called an MLFB (Maschinenlesbare Fabrikatebezeichnung)—printed on its front flap or side label, such as 6ES7 515-2AM02-0AB0 (CPU 1515-2 PN) or 6ES7 214-1AG40-0XB0 (CPU 1214C DC/DC/DC).',
              'Right next to the MLFB in the Hardware Catalog sits the Firmware Version dropdown (for example, V2.9, V3.0, or V3.1). On Siemens S7-1200 and S7-1500 CPUs, firmware is backward compatible for spare parts: if your TIA Portal project is configured for V2.9 and the physical replacement CPU arrives from the warehouse with V3.1, it will still run cleanly. The reverse fails! If your project is configured for V3.1 and the physical CPU on the cabinet rail only has V2.8, TIA Portal will reject the download until you either upgrade the CPU firmware or downgrade the configured version.',
            ],
            steps: [
              {
                step: 1,
                title: 'Read the Exact Physical MLFB & Firmware (or Use "Unspecified CPU → Detect")',
                detail:
                  'Verify the 6ES7... order number on the front flap of every module. If you are already plugged into a brand-new S7-1200/1500 over Ethernet, you can add an "Unspecified CPU" and click "Detect" to pull the exact hardware rack automatically!',
                proTip:
                  'Always check the S7-1500 front OLED screen under Overview → CPU to confirm firmware version and IP address in 5 seconds.',
              },
              {
                step: 2,
                title: 'Configure PROFINET Interface [X1] IP & Subnet',
                detail:
                  'Click the green Ethernet port on the CPU → Inspector Window → Properties → Ethernet addresses. Set a fixed plant IP (e.g., 192.168.10.10 / 255.255.255.0) and verify the auto-generated PROFINET Device Name.',
              },
              {
                step: 3,
                title: 'Enable System and Clock Memory Bits',
                detail:
                  'In CPU Properties → System and clock memory, check BOTH boxes. Assign clean, dedicated byte addresses (e.g., System Memory = MB1000, Clock Memory = MB1001—or document MB1/MB0 clearly so nobody touches them!).',
                proTip:
                  'Never forget to download Hardware Configuration after enabling Clock Memory! A software-only download will NOT activate new CPU properties.',
              },
              {
                step: 4,
                title: 'Verify I/O Start Addresses & Review System Constants (HW_ID)',
                detail:
                  'Check the Device Overview table for each DI/DO/AI/AO card’s I address and Q address (e.g., DI starts at byte 0 → %I0.0..%I1.7; AI starts at byte 64 → %IW64..%IW78). Open PLC Tags → Default tag table → System constants tab to see every auto-generated HW_ID.',
              },
            ],
          },
          {
            heading: 'System & Clock Memory Bits Every Engineer Uses Daily',
            paragraphs: [
              'Enabling System and Clock Memory gives you free, firmware-driven utility bits maintained automatically by the CPU operating system—saving dozens of manual timers and startup latches.',
            ],
            table: {
              headers: ['Byte Offset', 'Auto-Generated Tag Name', 'Behavior & Real Factory Use'],
              rows: [
                ['System .0', 'FirstScan', 'TRUE for exactly ONE scan cycle after CPU transitions STOP → RUN (great for init resets)'],
                ['System .1', 'DiagStatusUpdate', 'TRUE for one scan whenever the CPU diagnostic status changes'],
                ['System .2', 'AlwaysTRUE', 'Permanently 1 — used to tie EN inputs, test bypasses, or feed constant TRUE pins'],
                ['System .3', 'AlwaysFALSE', 'Permanently 0 — used to safely disable unused optional FB inputs without deleting code'],
                ['Clock .0', 'Clock_10Hz', 'Square wave blinking 10× per second (100 ms period) — fast heartbeat / pulse testing'],
                ['Clock .2', 'Clock_2.5Hz', 'Fast warning blink (400 ms period) — urgent fault beacon on stack light'],
                ['Clock .5', 'Clock_1Hz', '1 Hz square wave (0.5 s ON / 0.5 s OFF) — industry-standard lamp flash & comms watchdog'],
                ['Clock .7', 'Clock_0.5Hz', 'Slow 2-second pulse (1 s ON / 1 s OFF) — gentle "Waiting for Operator" indicator'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Watch Out for the Default MB0 / MB1 Collision!',
              body: 'When you enable System and Clock Memory, TIA Portal defaults them to MB1 and MB0. If you—or a colleague—later create a tag at %M0.0 or %MW0, the CPU’s OS clock overwrites it 10 times a second! Many factory standards move System & Clock Memory high up to MB1000 and MB1001 (or keep MB0/MB1 strictly reserved and never allocate other %M variables).',
            },
          },
          {
            heading: 'Hardware Identifiers (HW_ID / System Constants)',
            paragraphs: [
              'Every physical interface, rack, PROFINET device, and I/O module in your Hardware Configuration automatically receives a unique integer called a Hardware Identifier (HW_ID)—for example, Local~PROFINET_interface_1 = 64, or Remote_ET200SP~DI_16x24VDC = 268.',
              'Whenever you call system instructions like DeviceStates (check if an ET 200SP dropped offline), RDREC (read drive fault codes), or DPRD_DAT (read consistent PROFINET drive telegrams), you pass the symbolic System Constant name (e.g., "Local~PROFINET_interface_1") rather than typing raw numbers. That way your diagnostics code stays readable and self-updating.',
            ],
          },
        ],
      },
      {
        id: 'm3-l3',
        title: 'Project Lifecycle: Creating vs. Uploading, .zap Archives & PLCSIM Testing',
        duration: '16 min',
        summary:
          'Handle real-world plant backups cleanly with .zap archives, understand exactly what TIA Portal can upload from a live PLC, and simulate entire factories on your laptop with PLCSIM.',
        keyTakeaways: [
          'Unlike legacy S7-300 CPUs, S7-1200 and S7-1500 store symbolic tag names, comments, UDTs, and hardware config inside the PLC—making clean uploads possible when you match the TIA Portal version.',
          'Always share and back up projects using TIA Portal Archive (.zap17/.zap18/.zap19/.zap20) rather than zipping raw folders, and use Retrieve to unpack them cleanly.',
          'PLCSIM lets you compile, download, go Online, monitor Ladder/SCL, and toggle I/O on your laptop with zero physical PLC hardware.',
        ],
        sections: [
          {
            heading: 'Uploading From a Live Factory PLC vs. Creating From Scratch',
            paragraphs: [
              'In school, you always click "Create new project". On a real factory floor, 80% of your time is spent working on machines that were commissioned years ago by an OEM vendor. Sometimes you receive the master project archive; other times you have to walk up to a running machine and pull the program directly out of the PLC using Online → Upload device as new station (hardware and software).',
              'Here is the golden rule of TIA Portal version lock: if a machine was last downloaded using TIA Portal V18, you MUST open TIA Portal V18 to go online cleanly or upload it. TIA Portal V19 will warn you that the PLC contains a V18 project and cannot upload without upgrading/downloading (which you must NEVER do casually on a running production line!). That is why field engineers keep multiple TIA versions (V16, V17, V18, V19, V20) installed side by side or inside clean Virtual Machines.',
            ],
            cards: [
              {
                title: 'New Project Workflow',
                badge: 'Greenfield / OEM',
                metric: 'Full control from slot 0',
                points: [
                  'Add CPU by exact MLFB + Firmware & configure PROFINET/I/O',
                  'Enable System/Clock Memory & Protection/Simulation flags',
                  'Build UDTs, FBs, FCs, DBs, and test completely in PLCSIM',
                  'Download to physical rack during FAT (Factory Acceptance Test)',
                ],
              },
              {
                title: 'Upload as New Station',
                badge: 'Brownfield / Support',
                metric: 'Exact TIA version required',
                points: [
                  'S7-1200/1500 uploads include symbols, network comments & HW config',
                  'Requires matching TIA Portal major version (e.g., V18 → V18)',
                  'Know-How Protected blocks upload cleanly but stay locked without password',
                  'Always take an Upload + .zap archive BEFORE touching any live machine!',
                ],
              },
              {
                title: 'Legacy S7-300 Warning',
                badge: 'Historical Context',
                metric: 'No symbols stored in CPU',
                points: [
                  'S7-300/400 CPUs do NOT store symbolic names or network comments',
                  'Uploading without the offline archive gives raw %I0.0 / M10.2 / DB10.DBX0.0',
                  'Losing the OEM backup on an S7-300 turns troubleshooting into archaeology',
                  'Always verify and archive legacy backups immediately on site',
                ],
              },
            ],
          },
          {
            heading: 'Archiving & Retrieving (.zap17 / .zap18 / .zap19 / .zap20)',
            paragraphs: [
              'A live TIA Portal project is not a single file—it is a complex database folder (.ap18 + System + IM + Logs) locked by SQL/file handles while open. Copying or zipping that folder manually often produces corrupted archives or bloated 300 MB ZIPs full of temporary build caches.',
              'Instead, always use Project → Archive... inside TIA Portal. It closes internal locks cleanly, strips rebuildable temporary files when you check "Discard restorable data", and bundles everything into one compact, version-stamped file: .zap17 (V17), .zap18 (V18), .zap19 (V19), or .zap20 (V20). To open someone else’s archive, use Project → Retrieve...—never rename a .zap file to .zip and extract it by hand.',
            ],
            codeBlock: {
              language: 'text',
              title: 'Factory-Grade Archive Naming Convention (GMP & Change Control Ready)',
              code: `<PlantLine>_<MachineID>_<CPU>_<Date_YYYYMMDD>_<Version>_<Engineer>_<Reason>.zap18

Examples:
✅ Line04_BlisterCartoner_PLC1515_20260318_v2.4_PRE_CHANGE_JSmith.zap18
✅ Line04_BlisterCartoner_PLC1515_20260318_v2.5_POST_CHANGE_RejectDelayFix_JSmith.zap18

❌ Blister_Final.zap18
❌ Blister_Final_FINAL_v2_working_maybe.zap18`,
              caption:
                'Always take a PRE_CHANGE archive (including a live DB Snapshot!) before every online edit, and a POST_CHANGE archive once verified.',
            },
          },
          {
            heading: 'Virtual Commissioning With PLCSIM (Zero Hardware Needed)',
            paragraphs: [
              'You do not need a $3,000 S7-1500 rack on your desk to become a fluent Siemens PLC programmer. Siemens S7-PLCSIM creates a full virtual S7-1200 or S7-1500 CPU right on your Windows laptop, allowing you to compile, download hardware + software, go Online, watch live green power flow in Ladder Logic, trace SCL state transitions, and flip virtual inputs.',
            ],
            steps: [
              {
                step: 1,
                title: 'Enable Simulation Support in Project Properties',
                detail:
                  'Right-click the root Project name in the Project Tree → Properties → Protection tab → check "Support simulation during block compilation". Without this box checked, Know-How or standard blocks may refuse to load into PLCSIM.',
              },
              {
                step: 2,
                title: 'Compile Hardware & Software Cleanly',
                detail:
                  'Right-click the PLC → Compile → Hardware and software (only changes). Verify zero red errors in the bottom Inspector → Info → Compile tab.',
              },
              {
                step: 3,
                title: 'Launch Simulation & Download',
                detail:
                  'Select the PLC in the Project Tree and click the "Start simulation" icon (monitor with play symbol) on the top toolbar. TIA Portal automatically opens PLCSIM, sets the virtual PG/PC interface, and opens the Extended Download dialog → click Load → Start module → Finish.',
              },
              {
                step: 4,
                title: 'Go Online & Toggle Inputs in SIM Table / Watch Table',
                detail:
                  'Click "Go online" (orange header bar appears!) and click the green eyeglasses icon ("Monitoring on/off") inside OB1. In PLCSIM’s SIM Table, toggle %I0.0 TRUE and watch your logic energize %Q0.0 in real time!',
                proTip:
                  'Need simulated PROFINET communication to an external Python script, OPC UA client, or 3D Factory I/O twin? That is where S7-PLCSIM Advanced adds a virtual Ethernet NIC!',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Quick Reminder: PLCSIM vs. PLCSIM Advanced',
              body: 'Standard S7-PLCSIM is free/bundled with TIA Portal and simulates S7-1200/S7-1500 logic + WinCC HMI locally on one PC. S7-PLCSIM Advanced simulates S7-1500/ET 200SP CPUs with real virtual TCP/IP & OPC UA networking so you can connect external digital twins, MES servers, or Python test harnesses.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm3-q1',
        moduleId: 'm3',
        scenario:
          'A new automation engineer opens TIA Portal for the first time and struggles to find Program Blocks, PLC Tags, and Watch Tables because they only see giant blue wizard tiles.',
        question: 'What is the immediate first step to access the full four-pane engineering workspace?',
        options: [
          'Reinstall TIA Portal with the Professional Hardware Pack.',
          'Switch from Portal View to Project View (bottom-left button), and optionally set Project View as the default in Options → Settings.',
          'Launch PLCSIM first so the Project Tree unlocks.',
          'Press F11 to hide the Portal View.',
        ],
        correctIndex: 1,
        explanation:
          'Portal View is just the beginner task launcher. Clicking "Project view" opens the complete four-pane IDE with the Project Tree, Editor, Inspector Window, and Task Cards.',
      },
      {
        id: 'm3-q2',
        moduleId: 'm3',
        scenario:
          'A photoelectric sensor on a 200-pack/min cartoner randomly drops out for 8 milliseconds once every 10 minutes—way too fast to see with your eyes in a Watch Table.',
        question: 'Which Project Tree tool inside TIA Portal is specifically designed to capture millisecond waveforms inside the PLC?',
        options: [
          'PLC Data Types (UDTs)',
          'Device Configuration',
          'Force Table',
          'Traces',
        ],
        correctIndex: 3,
        explanation:
          'TIA Portal Traces acts like a built-in digital oscilloscope inside the PLC CPU, sampling tags on every single OB1 scan (or faster cyclic OB) with trigger conditions so you can catch fleeting 5–10 ms glitches.',
      },
      {
        id: 'm3-q3',
        moduleId: 'm3',
        scenario:
          'Your warehouse hands you a brand-new spare S7-1500 CPU with Firmware V3.1 printed on the box. Your validated factory TIA Portal project is configured for the exact same MLFB order number, Firmware V2.9.',
        question: 'What happens when you install the spare CPU (V3.1) and download your V2.9 project to it?',
        options: [
          'It works cleanly—Siemens S7-1200/1500 CPUs are spare-part backward compatible when the physical firmware is equal to or newer than the configured firmware.',
          'The download is blocked until you upgrade the entire factory project to V3.1.',
          'The CPU runs at half speed until you downgrade its firmware to V2.9.',
          'All %I and %Q addresses invert automatically.',
        ],
        correctIndex: 0,
        explanation:
          'Siemens S7-1200 and S7-1500 CPUs support spare-part compatibility when physical firmware ≥ configured firmware. The opposite case (configured firmware newer than physical CPU firmware) is what fails to download.',
      },
      {
        id: 'm3-q4',
        moduleId: 'm3',
        scenario:
          'You check "Enable the use of clock memory byte" in CPU Properties so you can blink a fault beacon with Clock_1Hz, then you click Download Software (only changes). Yet Clock_1Hz never blinks online.',
        question: 'Why is Clock_1Hz stuck at FALSE?',
        options: [
          'Clock_1Hz only runs in PLCSIM, not on real CPUs.',
          'System and Clock Memory is a Hardware Configuration setting—you MUST download Hardware Configuration (which briefly stops the CPU) for it to take effect.',
          'Clock_1Hz requires an external 1 Hz crystal wired to %I0.0.',
          'You must call a Clock_Start() function inside OB1 first.',
        ],
        correctIndex: 1,
        explanation:
          'Enabling System or Clock Memory modifies the CPU’s Hardware Configuration. A "Software (only changes)" download never transfers CPU properties—you must compile and download Hardware Configuration.',
      },
      {
        id: 'm3-q5',
        moduleId: 'm3',
        scenario:
          'You need to call the Siemens DeviceStates instruction in SCL to monitor whether a remote ET 200SP PROFINET station is healthy or offline.',
        question: 'Where in TIA Portal do you find the symbolic Hardware Identifier (HW_ID) to wire into that instruction?',
        options: [
          'Inside the Watchdog Timer settings of OB80.',
          'By guessing the physical DIN-rail millimeter position from the left.',
          'In PLC Tags → Default tag table → System constants tab (auto-generated from Hardware Configuration).',
          'Inside the .zap18 archive filename.',
        ],
        correctIndex: 2,
        explanation:
          'TIA Portal automatically generates symbolic System Constants (HW_IDs) for every CPU interface, PROFINET IO system, and module under PLC Tags → System constants—so your diagnostic code never relies on fragile hardcoded numbers.',
      },
      {
        id: 'm3-q6',
        moduleId: 'm3',
        scenario:
          'You need to back up a validated TIA Portal V18 project before making an approved production change and email a clean copy to the plant automation archive.',
        question: 'What is the correct professional workflow?',
        options: [
          'While TIA Portal is still open, right-click the project folder in Windows Explorer and create a .zip file.',
          'Copy only the .ap18 file because all blocks and hardware config live inside that single file.',
          'Use Project → Archive... inside TIA Portal (with "Discard restorable data") to generate a clean, version-stamped .zap18 file.',
          'Export OB1 to a .txt file and save it on the Desktop.',
        ],
        correctIndex: 2,
        explanation:
          'TIA Portal projects are multi-file database folders locked while open. Using Project → Archive... creates an intact, compact .zap18 archive that unpacks reliably via Project → Retrieve...',
      },
      {
        id: 'm3-q7',
        moduleId: 'm3',
        scenario:
          'You arrive at an existing factory packaging line running an S7-1500 CPU that was commissioned with TIA Portal V17. Your laptop only has TIA Portal V19 installed.',
        question: 'Can you directly upload the live program and go online without modifying the running PLC?',
        options: [
          'Yes, TIA Portal V19 seamlessly goes online and uploads V17 CPUs with zero changes.',
          'Yes, as long as you enable "Support simulation during block compilation" first.',
          'No, S7-1500 CPUs never allow uploading—only downloading.',
          'No—TIA Portal enforces strict major-version matching for online access and uploads; you must open TIA Portal V17 to upload and monitor without upgrading/downloading the PLC.',
        ],
        correctIndex: 3,
        explanation:
          'TIA Portal requires the matching major version (V17 for a V17 CPU) to upload and monitor cleanly. Opening a V17 CPU in V19 forces a project upgrade and full download (stopping the line)—which is why field engineers keep V16–V20 available side by side.',
      },
    ],
  },
];
