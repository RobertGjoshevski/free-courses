import { CourseModule } from '../types/course';

export const MODULES_PART_2: CourseModule[] = [
  // =========================================================================
  // MODULE 4: LADDER LOGIC (LAD), TIMERS, COUNTERS & EDGE DETECTION
  // =========================================================================
  {
    id: 'm4',
    number: 4,
    shortTitle: 'Ladder Logic, Timers & Counters',
    title: 'Ladder Logic (LAD), Timers, Counters & Edge Detection',
    subtitle:
      'Read and write factory-grade Siemens LAD networks, master IEC timers and counters, eliminate Double-Coil bugs, and build bulletproof one-shot edge triggers.',
    estimatedTime: '2h 10m',
    heroImage: './images/m4-ladder-logic.jpg',
    heroCaption:
      'Ladder Logic (LAD) bridges classic relay electrical schematics and modern deterministic PLC execution.',
    theme: {
      name: 'Emerald Green',
      hex: '#10B981',
      hexDark: '#059669',
      bgSoft: '#ECFDF5',
      bgSoftDark: '#022C22',
      border: '#A7F3D0',
      borderDark: '#065F46',
      text: '#047857',
      textDark: '#34D399',
      badgeBg: '#D1FAE5',
      gradient: 'from-emerald-500 to-teal-600',
      ring: 'ring-emerald-500/30',
    },
    skillsGained: [
      'Read and author Siemens LAD rungs (NO, NC, Coils, Set/Reset, Seal-In)',
      'Prevent Double-Coil Syndrome and fail-safe NC Stop button wiring traps',
      'Implement IEC timers (TON, TOF, TP, TONR) for sensor debounce and cylinder watchdogs',
      'Count parts accurately with CTU/CTD/CTUD and rising/falling edge triggers (P_TRIG, N_TRIG)',
      'Use LAD comparators, MOVE, IN_RANGE, and CALCULATE with clean network documentation',
    ],
    lessons: [
      {
        id: 'm4-l1',
        title: 'Reading LAD Like Electrical Schematics: Contacts, Coils, Seal-In & Double-Coil',
        duration: '30 min',
        summary:
          'Ladder Logic (LAD) was designed so maintenance electricians can diagnose running machines visually in real time. Learn how power flow maps to Boolean expressions, how a Start/Stop Seal-In latch works, why Stop buttons are wired Normally Closed, and why Double-Coil Syndrome breaks machines.',
        keyTakeaways: [
          'LAD executes left-to-right, top-to-bottom every scan cycle; green live power rails in TIA Portal show real-time TRUE signal flow.',
          'Physical Stop and E-Stop buttons are wired Normally Closed (NC) for wire-break fail-safety — therefore inside LAD you check them with a Normally Open (-| |-) contact!',
          'Never write the same output coil -( )- in two different rungs (Double-Coil Syndrome): the last rung evaluated before PIQ write always overwrites earlier rungs.',
        ],
        sections: [
          {
            heading: 'Core LAD Symbols & Boolean Equivalents',
            paragraphs: [
              'Every Ladder network (rung) begins at the left power rail and evaluates instructions from left to right. In TIA Portal online monitoring mode, solid green lines represent logical TRUE (RLO = 1) and dashed blue lines represent logical FALSE (RLO = 0). That visual color-coding is why factory technicians love LAD during a 2:00 AM breakdown — you immediately see which interlock broke the chain.',
              'Remember: a LAD contact does NOT represent the physical switch construction; it represents the Boolean question the CPU asks about that bit in memory (the Process Image Input PII, a DB bit, or M-memory).',
            ],
            table: {
              headers: ['LAD Symbol', 'TIA Portal Name', 'Logic Evaluation', 'C / Python Equivalent'],
              rows: [
                ['-| |-', 'Normally Open (NO) Contact', 'Passes power if tag == TRUE (1)', 'if (tag == true)'],
                ['-|/|-' , 'Normally Closed (NC) Contact', 'Passes power if tag == FALSE (0)', 'if (!tag)'],
                ['-( )-', 'Assignment (Output Coil)', 'Writes RLO (1 or 0) every single scan', 'out = condition;'],
                ['-(S)-', 'Set Output Coil', 'Forces tag = 1 when RLO == 1; does nothing when RLO == 0', 'if (cond) out = true;'],
                ['-(R)-', 'Reset Output Coil', 'Forces tag = 0 when RLO == 1; does nothing when RLO == 0', 'if (cond) out = false;'],
                ['SR / RS', 'Flip-Flop Box', 'Latch with explicit Set-dominant (RS) or Reset-dominant (SR) priority', 'state = reset ? 0 : (set ? 1 : state);'],
              ],
            },
            callout: {
              variant: 'devBridge',
              title: 'Software Engineer Translation: Assignment Coil vs. Set/Reset',
              body: 'An ordinary output coil -( )- is NOT an if-statement — it is an unconditional assignment executed on EVERY scan: `motorRun = rungResult;`. By contrast, -(S)- and -(R)- behave like `if (cond) flag = true;` and `if (cond) flag = false;`. If you forget to reset a -(S)- coil on Fault or Stop, that actuator stays locked ON until power cycle!',
            },
          },
          {
            heading: 'Classic Start/Stop Seal-In & The NC Stop Button Wiring Trap',
            paragraphs: [
              'The most famous circuit in industrial automation is the Start/Stop Seal-In (also called a holding latch). When the operator presses the momentary Start button, power flows to the motor coil. A parallel branch using the motor coil’s own contact (`"q_ConveyorMotor"`) seals power around the Start button so the conveyor keeps running after the operator releases the button.',
              'Now look closely at the Stop button (`"i_StopPB_NC"`). In real factories, Stop buttons, overload relays, and safety door switches are physically wired Normally Closed (NC) — meaning 24V DC is continuously present at `%I0.1` during normal operation, and drops to 0V when someone presses Stop OR when a forklift slices the cable.',
            ],
            codeBlock: {
              language: 'LAD',
              title: 'Network 1: Fail-Safe Start/Stop Seal-In Circuit (Conveyor M1)',
              code: `// Physical wiring:
//   %I0.0 "i_StartPB_NO"     -> Normally Open push button (0V idle, 24V pressed)
//   %I0.1 "i_StopPB_NC"      -> Normally Closed push button (24V idle, 0V pressed/wire break)
//   %I0.2 "i_OverloadOK_NC"  -> Motor thermal relay healthy (24V OK, 0V tripped)
//   %Q0.0 "q_ConveyorMotor"  -> Motor contactor coil

      "i_StartPB_NO"       "i_StopPB_NC"     "i_OverloadOK_NC"    "q_ConveyorMotor"
|----+-----| |-----+-----------| |------------------| |------------------( )------|
|    |             |                                                              |
|    | "q_Conveyor |                                                              |
|    |    Motor"   |                                                              |
|    +-----| |-----+                                                              |

// Notice! Because "i_StopPB_NC" is ALREADY 1 (24V) when healthy,
// we use a Normally OPEN -| |- contact in LAD!
// If someone presses Stop OR cuts the cable -> %I0.1 becomes 0 -> rung breaks -> Motor STOPS!`,
              caption:
                'Always put Stop / Interlock contacts in series with the coil so Stop dominates Start if both buttons are pressed simultaneously.',
            },
            callout: {
              variant: 'safety',
              title: 'The #1 Beginner Wiring Trap: Double-Negating an NC Stop Button',
              body: 'New engineers often see "NC Stop Button" on the electrical schematic and instinctively drop a Normally Closed (-|/|) contact in TIA Portal. What happens? When the button is untouched (24V = TRUE), -|/|- evaluates to FALSE — the machine refuses to start unless someone holds the Stop button down! Worse, if they invert it wrong, a broken wire could latch a motor ON. Rule of thumb: read -| |- as "check for 24V healthy signal".',
            },
          },
          {
            heading: 'Double-Coil Syndrome (Destructive Bit Overwrite)',
            paragraphs: [
              'Because a PLC evaluates rungs sequentially from Network 1 to Network N and only writes the Process Image Output (PIQ) to physical cards at the end of the scan, writing the same standard output coil -( )- in two places creates a notorious bug called Double-Coil Syndrome.',
              'Suppose Network 3 drives `"q_RejectValve"` for Auto Mode and Network 12 drives the exact same `"q_RejectValve"` for Manual HMI Jog. Even if Auto Mode turns `"q_RejectValve"` TRUE in Network 3, microseconds later Network 12 sees Manual Jog = FALSE and overwrites `"q_RejectValve"` back to FALSE before the scan ends! The physical solenoid NEVER energizes in Auto Mode.',
            ],
            codeBlock: {
              language: 'LAD',
              title: 'BAD (Double-Coil Bug) vs. GOOD (Single Output Coil Pattern)',
              code: `// ❌ BAD: Double-Coil Syndrome — Network 12 always overwrites Network 3!
// Network 3 (Auto):
|---- "AutoMode" ---- "RejectReq" --------------------( "q_RejectValve" )----|
// Network 12 (Manual):
|---- "ManualMode" -- "HMI_JogValve" -----------------( "q_RejectValve" )----|
// Result: In AutoMode, Network 12 is FALSE, so q_RejectValve is forced to 0 every scan!

// ✅ GOOD: Combine all command sources into ONE parallel branch feeding ONE coil
// Network 12 (Final Output Mapping):
|----+---- "AutoMode" ------ "RejectReq" ------+------ "SafetyOK" ---( "q_RejectValve" )----|
|    |                                         |                                            |
|    +---- "ManualMode" ---- "HMI_JogValve" ---+                                            |`,
              caption:
                'Factory Best Practice: Every physical output %Q should appear as a coil -( )- in EXACTLY ONE network in the entire PLC project.',
            },
            callout: {
              variant: 'warning',
              title: 'How to Catch Double-Coils Instantly in TIA Portal',
              body: 'Select any output tag and press F11 (Cross-References). Check the "Access" column: if you see more than one "Write" reference to a physical output coil -( )-, you have a Double-Coil bug waiting to ruin commissioning.',
            },
          },
        ],
      },
      {
        id: 'm4-l2',
        title: 'IEC Timers (TON, TOF, TP, TONR): Debounce & Watchdog Patterns',
        duration: '35 min',
        summary:
          'Time governs every real machine — from filtering noisy photoelectric bottle sensors to detecting jammed pneumatic cylinders. Master all four Siemens IEC timers, their TIME data type, and live interactive ladder timing.',
        keyTakeaways: [
          'Always use IEC Timers (TON, TOF, TP, TONR) with strongly typed TIME literals like T#2s500ms instead of legacy S5 timers.',
          'TON (On-Delay) is the workhorse of factory automation: use it for sensor debounce, motor stagger starts, and cylinder movement watchdogs.',
          'Never read the timer .Q or .ET output without calling the timer box every scan, or the elapsed time freezes mid-count.',
        ],
        sections: [
          {
            heading: 'The 4 IEC Timers Compared',
            paragraphs: [
              'Legacy S7-300/400 projects used hardware-limited S5 Timers (`T0`, `T1`, `S5T#5s`) with clumsy BCD time bases. In TIA Portal for S7-1200/1500, Siemens standardized on IEC 61131-3 Timers. Each IEC timer is backed by a small Instance Data Block (or Multi-Instance `IEC_TIMER` struct inside an FB), supports millisecond precision up to 24+ days (`T#24d20h31m23s647ms`), and is practically unlimited in quantity.',
            ],
            cards: [
              {
                title: 'TON — On-Delay Timer',
                badge: '85% of Factory Use',
                points: [
                  'When IN goes TRUE, ET counts up from 0 toward PT.',
                  'Q turns TRUE only after IN stays continuously TRUE for >= PT.',
                  'If IN drops FALSE early, ET resets to 0 immediately.',
                  'Use for: sensor debounce, cylinder timeout alarms, startup delays.',
                ],
                metric: 'Delay Turn-ON',
              },
              {
                title: 'TOF — Off-Delay Timer',
                badge: 'Run-On / Cooling',
                points: [
                  'When IN goes TRUE, Q turns TRUE immediately (ET = 0).',
                  'When IN goes FALSE, Q stays TRUE while ET counts up to PT.',
                  'Q finally drops FALSE when ET reaches PT.',
                  'Use for: cooling fan run-on, conveyor clear-out, cabinet lights.',
                ],
                metric: 'Delay Turn-OFF',
              },
              {
                title: 'TP — Pulse Timer',
                badge: 'Fixed-Width Shot',
                points: [
                  'Rising edge on IN starts a guaranteed pulse of exact duration PT on Q.',
                  'Even if IN drops FALSE early (or stays TRUE), Q stays HIGH for exact PT.',
                  'Cannot be retriggered until the current pulse finishes.',
                  'Use for: air-knife reject blasts, horn beeps, lubricator shots.',
                ],
                metric: 'Exact Pulse Width',
              },
            ],
            table: {
              headers: ['Timer', 'Reset Pin (`R`)?', 'Behavior When `IN` Drops Mid-Count', 'Typical Industrial Use Case'],
              rows: [
                ['TON', 'No', 'ET resets to 0ms; Q remains FALSE', 'Photoelectric bottle-present debounce (T#150ms), cylinder fault watchdog (T#3s)'],
                ['TOF', 'No', 'Starts timing; Q remains TRUE for PT duration', 'Conveyor discharge run-on (T#5s) after last carton leaves upstream'],
                ['TP', 'No', 'Ignores IN until pulse finishes; Q stays TRUE for exact PT', 'Pneumatic air-jet reject puff (T#80ms) for defective vials'],
                ['TONR', 'Yes (Mandatory)', 'Pauses and HOLDS elapsed time ET until IN returns or R=TRUE', 'Preventive maintenance runtime hours, cumulative UV sterilization dose'],
              ],
            },
          },
          {
            heading: 'Factory Pattern 1: Photoelectric Sensor Debounce & Cylinder Watchdog',
            paragraphs: [
              'On a high-speed bottling or pharma packaging line, glass vials and glossy labels flicker as they pass a diffuse photoelectric sensor — creating 5–20ms false pulses. Feeding raw `%I0.4` straight into a sequence causes double triggers and phantom jams. Wrapping the input with a 100ms `TON` debounce timer guarantees the product is genuinely stationary in the station.',
              'Equally critical is the **Actuator Watchdog Timer**: whenever the PLC commands a pneumatic cylinder to extend (`"q_CylExtend" = TRUE`) while the extended reed switch (`"i_CylExtended"`) is still FALSE, a `TON` with `PT := T#2s500ms` runs. If air pressure drops or a part jams the piston, the timer expires and raises `"Alarm_CylExtendTimeout"` to stop the line safely.',
            ],
            codeBlock: {
              language: 'LAD',
              title: 'Debounce + Cylinder Stroke Watchdog Pattern (IEC TON)',
              code: `// Network 1: Debounce noisy photoelectric sensor (must stay blocked >= 150ms)
      "i_VialSensor"        +-------------+
|---------| |---------------|     TON     |-----( "VialConfirmed" )----|
                            |  #tonDebounce
                T#150ms ----| PT       ET |---- #etDebounce
                            +-------------+

// Network 2: Pneumatic Cylinder Extend Watchdog (Alarm if not extended in 2.5s)
     "q_CylExtend"   "i_CylExtended"   +-------------+
|---------| |-------------|/|----------|     TON     |-----(S) "Alarm_CylTimeout"
                                       | #tonCylWatch
                           T#2s500ms --| PT       ET |---- #etCylWatch
                                       +-------------+`,
              caption:
                'Pro rule: Every pneumatic cylinder and motorized gate in a professional PLC program MUST have both an Extend Watchdog and a Retract Watchdog.',
            },
            callout: {
              variant: 'warning',
              title: 'Hidden TIA Portal Trap: Conditional Timer Calls & Reading `.Q` Twice',
              body: 'In S7-1200/1500, an IEC timer updates its internal clock every time its `.Q` or `.ET` property is accessed! If you read `#tonDelay.Q` in Network 5 AND again in Network 9 within the same scan, it could be FALSE in Network 5 and flip TRUE in Network 9 mid-scan — causing impossible race conditions. Best practice: assign the timer Q output once to a local boolean (e.g., `#tDone`) and use `#tDone` everywhere else.',
            },
          },
          {
            heading: 'Interactive Lab: Live Ladder Logic, Timers, Counters & Edges Sandbox',
            paragraphs: [
              'Toggle physical inputs, test a live Start/Stop Seal-In, race `TON` / `TOF` / `TP` timers in real time, and watch how rising-edge detection prevents runaway counting in the interactive Ladder Sandbox below.',
            ],
            labId: 'ladder-sandbox',
          },
        ],
      },
      {
        id: 'm4-l3',
        title: 'IEC Counters (CTU, CTD, CTUD) & Edge Detection (P_TRIG, N_TRIG)',
        duration: '30 min',
        summary:
          'Learn how to count parts per tray, track buffer inventory, and use rising/falling edge detection so a single button press or passing part executes an action once instead of 500 times per second.',
        keyTakeaways: [
          'IEC counters (CTU, CTD, CTUD) have built-in rising-edge detection on CU/CD, but standard ADD/INC/MOVE math instructions do NOT!',
          'Without P_TRIG / R_TRIG, a sensor blocked for 0.5 seconds on a 1ms scan cycle increments an integer +500 times.',
          'Every edge trigger instruction requires its own dedicated static/global memory bit (never a Temp bit!) to remember the previous scan state.',
        ],
        sections: [
          {
            heading: 'Why Edge Detection Exists: The +500 Counts/Second Disaster',
            paragraphs: [
              'Imagine a cardboard carton sliding past a conveyor sensor for 500 milliseconds while the S7-1500 executes `OB1` every 1 millisecond. If you put an `ADD` instruction (`Count := Count + 1`) directly behind a normal `-| |-` contact, the CPU executes that addition on ALL 500 consecutive scans while the carton is in front of the beam. One carton becomes 500 cartons in your batch report!',
              'An **Edge Detector** compares the signal state of the current scan against the stored state from the previous scan and outputs TRUE for **exactly one PLC scan cycle** (1ms) on the transition.',
            ],
            table: {
              headers: ['Instruction', 'Trigger Transition', 'Where Used', 'Memory Requirement'],
              rows: [
                ['-|P|- / P_TRIG', '0 -> 1 (Rising / Positive Edge)', 'Single-contact or RLO rising edge in LAD', '1 dedicated BOOL bit (Static in FB or Global DB/M)'],
                ['-|N|- / N_TRIG', '1 -> 0 (Falling / Negative Edge)', 'Trigger when part LEAVES a sensor or button is released', '1 dedicated BOOL bit (Static in FB or Global DB/M)'],
                ['R_TRIG', '0 -> 1 (IEC Standard FB)', 'Preferred in SCL and reusable Multi-Instance FBs', 'IEC R_TRIG instance in Static section'],
                ['F_TRIG', '1 -> 0 (IEC Standard FB)', 'Preferred in SCL for clean falling-edge events', 'IEC F_TRIG instance in Static section'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'CRITICAL BUG: Never Use a `Temp` Variable as an Edge Memory Bit!',
              body: 'An edge detector MUST remember whether the input was 0 or 1 on the previous scan. `Temp` variables are wiped/reused on the stack every scan! If you attach a `Temp` bit to `P_TRIG`, it may fire every single scan or never fire at all. Always store edge memory bits in `Static` (inside an FB) or a dedicated Global DB struct like `"EdgeMem".PartSensor_P`.',
            },
          },
          {
            heading: 'IEC Counters: CTU, CTD, and CTUD in Packaging & Batch Lines',
            paragraphs: [
              'Siemens provides three IEC counters (`CTU` Count Up, `CTD` Count Down, `CTUD` Count Up/Down). When you drop a `CTU` box in LAD, choose a wide enough integer type (`INT` goes up to 32,767; use `DINT` for shift or batch totals exceeding 32,767 so you never suffer silent integer overflow!).',
              'Good news: `CU` and `CD` inputs on IEC counter blocks have internal rising-edge detection built in. However, if you use `INC` / `ADD` or trigger FIFO shift registers on the same sensor, you still need explicit `P_TRIG` / `R_TRIG` detection.',
            ],
            codeBlock: {
              language: 'LAD',
              title: 'Tray Packing Counter (12 Vials per Tray) + Falling-Edge Exit Confirm',
              code: `// Network 1: Count confirmed vials up to 12 per tray
    "VialConfirmed"            +-------------+
|---------| |------------------|  CTU (DINT) |-----( "TrayFull" )----|
                               | #ctuTray    |
    "TrayEjected_P" -----------| R        CV |---- "DB_Batch".VialsInTray
                  12 ----------| PV          |
                               +-------------+

// Network 2: Detect when tray COMPLETELY LEAVES the outfeed sensor (Falling Edge)
    "i_OutfeedSensor"
|---------|N|------------------( "TrayEjected_P" )----|
    #edgeOutfeed_N
// Wait until the trailing edge of the tray clears the sensor before resetting CTU!`,
              caption:
                'Using a falling edge (-|N|-) on an exit sensor ensures the mechanical tray has physically cleared the station before the next cycle starts.',
            },
            callout: {
              variant: 'devBridge',
              title: 'Developer Tip: Edge Detection in Code (Under the Hood)',
              body: 'Inside the PLC CPU, rising-edge detection is simply two lines of Boolean logic: `edgePulse := inputNow AND NOT prevState; prevState := inputNow;`. Knowing this formula lets you debug or hand-code edge detection in any language (SCL, C, Python, or LAD).',
            },
          },
        ],
      },
      {
        id: 'm4-l4',
        title: 'Comparators, Math, MOVE & Writing Clean Factory LAD Networks',
        duration: '25 min',
        summary:
          'Go beyond pure bit logic. Learn how to evaluate analog thresholds, recipe limits, and step numbers using LAD comparators, MOVE, IN_RANGE, and CALCULATE — plus the golden rules for clean, maintainable factory networks.',
        keyTakeaways: [
          'Use IN_RANGE / OUT_RANGE for clean window checks (e.g., furnace temperature between 180.0 and 195.0 C) instead of chaining two separate comparators.',
          'Always watch EN / ENO cascading in LAD math blocks: an overflow or divide-by-zero drops ENO to FALSE and silently skips downstream instructions on the same rung.',
          'Every factory network should have a clear Title, a plain-English Comment explaining WHY the interlock exists, and at most one primary responsibility.',
        ],
        sections: [
          {
            heading: 'Essential LAD Value Instructions: Compare, Move & Calculate',
            paragraphs: [
              'Even in LAD-heavy plants, machines constantly compare temperatures, pressures, batch counts, and encoder positions. TIA Portal provides inline comparison contacts (`==`, `<>`, `>=`, `<=`, `>`, `<`) that slot directly into a rung just like normal bit contacts.',
              'For multi-step arithmetic in LAD, avoid chaining five separate `ADD`, `SUB`, `MUL`, `DIV` boxes across a giant horizontal rung. Use the **`CALCULATE`** box — it lets you enter a single readable formula like `(IN1 - IN2) * IN3 / IN4` right inside a Ladder network!',
            ],
            table: {
              headers: ['Instruction', 'Category', 'Factory Example', 'Watch-Out'],
              rows: [
                ['== / >= / <=', 'Comparator', '`"DB_Batch".Count >= "DB_Recipe".TargetCount`', 'Avoid `==` on floating-point `REAL` values; use `>=` or `IN_RANGE`!'],
                ['IN_RANGE', 'Comparator', 'Pressure inside `4.8 .. 6.2 bar` before welding', 'Inclusive on both MIN and MAX bounds (`MIN <= VAL <= MAX`)'],
                ['MOVE', 'Move Ops', 'Copy recipe setpoint or force `#state := 0` on Reset', 'Can copy entire UDT structs in a single box if types match'],
                ['CALCULATE', 'Math', 'Compute conveyor m/min from RPM and roller diameter', 'Set the box data type (`REAL` vs `DINT`) carefully to prevent truncation'],
                ['LIMIT', 'Math', 'Clamp operator HMI speed entry between `10.0` and `100.0`%', 'Protects drives even if HMI input limits are misconfigured'],
              ],
            },
            codeBlock: {
              language: 'LAD',
              title: 'Network 4: Safe Recipe Speed Clamp & Temperature Window Interlock',
              code: `// Network 4: Allow Sealer Heater Run only when temp is in safe band & clamp speed
                      +--------------+
|---------------------|   IN_RANGE   |-----( "TempInBand" )----|
              175.0 --| MIN          |
    "rSealTemp_C" ----| VAL          |
              185.0 --| MAX          |
                      +--------------+

    "Mode_Auto"       +--------------+
|---------| |---------|    LIMIT     |
               10.0 --| MN       OUT |---- "rConveyorSpeed_Pct"
    "HMI_SpeedReq" ---| IN           |
              100.0 --| MX           |
                      +--------------+`,
              caption:
                'Defense in depth: never trust HMI input limits alone — always clamp operator setpoints in PLC logic using LIMIT.',
            },
          },
          {
            heading: 'Factory Readability Standards: Writing LAD Your Night Shift Will Thank You For',
            paragraphs: [
              'A clever 40-contact tangled rung that saves three networks is a nightmare when a production line loses €8,000 per hour at 3:00 AM. Top Siemens automation teams follow strict readability conventions derived from the official **Siemens Programming Styleguide**.',
            ],
            steps: [
              {
                step: 1,
                title: 'One Network = One Clear Responsibility',
                detail:
                  'Put conveyor start/stop logic in one network, its fault monitoring in the next, and its physical output coil mapping in a dedicated output section.',
                proTip: 'If you have to scroll horizontally on a 1920x1080 laptop screen to read a single rung, split it using intermediate status bits.',
              },
              {
                step: 2,
                title: 'Name Every Network Title and Add "Why" Comments',
                detail:
                  'Don’t write "Set M10.0". Write "Valve V04: Hold Closed During CIP Wash Cycle to Prevent Cross-Contamination." Network titles appear in TIA Portal’s outline view for instant jump navigation.',
              },
              {
                step: 3,
                title: 'Use Meaningful Symbolic Tag Prefixes',
                detail:
                  'Adopt consistent prefixes across the project: `i_` or `di` for inputs, `q_` or `dq` for outputs, `ton` for on-delay timers, `r` for REAL, `di` or `n` for DINT counts.',
              },
              {
                step: 4,
                title: 'Never Compare Floating-Point REAL with Exact Equality (==)',
                detail:
                  'Just like IEEE 754 floats in C/Python (`0.1 + 0.2 != 0.3`), a PID temperature or scaled weight will almost never equal exactly `50.00000`. Always use `>=`, `<=`, or `IN_RANGE`.',
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm4-q1',
        moduleId: 'm4',
        scenario:
          'A panel builder wires the physical Stop pushbutton Normally Closed (NC) to %I0.1, so %I0.1 reads TRUE (24V) when untouched and FALSE (0V) when pressed or when the wire breaks.',
        question: 'Which contact instruction MUST you place in your LAD Start/Stop seal-in rung for %I0.1 so the motor stops safely when the Stop button is pressed or its wire snaps?',
        options: [
          'A Normally Closed (-|/|) contact, because the physical switch is NC',
          'A Normally Open (-| |-) contact, because %I0.1 is TRUE when healthy and drops to FALSE on Stop or wire break',
          'A Falling Edge (-|N|-) contact wired in parallel with the Start button',
          'A Set coil -(S)- placed before the motor coil',
        ],
        correctIndex: 1,
        explanation:
          'Because the physical NC button delivers 24V (logical 1) during normal operation, a Normally Open (-| |-) instruction evaluates to TRUE while healthy and immediately breaks power flow (FALSE) when the button is pressed or the wire breaks.',
      },
      {
        id: 'm4-q2',
        moduleId: 'm4',
        scenario:
          'A packaging technician notices that `"q_PusherSolenoid"` works perfectly in Manual Jog mode (Network 18), but NEVER fires in Auto Mode (Network 5), even though TIA Portal online view shows Network 5 turning solid green.',
        question: 'What is the most likely programming bug?',
        options: [
          'The S7-1500 CPU is in STOP mode',
          'Double-Coil Syndrome — Network 18 overwrites `"q_PusherSolenoid"` back to FALSE every scan before the PIQ is sent to the output card',
          'The output module needs a TOF timer before the coil',
          'The sensor is wired PNP instead of NPN',
        ],
        correctIndex: 1,
        explanation:
          'When the same output coil -( )- is written in both Network 5 and Network 18, the last rung executed before the end of OB1 wins. Combine Auto and Manual conditions into parallel branches driving ONE single coil.',
      },
      {
        id: 'm4-q3',
        moduleId: 'm4',
        scenario:
          'A reject station uses a pneumatic air blast solenoid that must fire for EXACTLY 80 milliseconds whenever a bad bottle is detected, even if the vision camera trigger signal stays HIGH for only 5ms or stays HIGH for 300ms.',
        question: 'Which IEC timer is purpose-built for this exact fixed-width pulse behavior?',
        options: [
          'TON (On-Delay Timer)',
          'TOF (Off-Delay Timer)',
          'TP (Pulse Timer)',
          'TONR (Time Accumulator)',
        ],
        correctIndex: 2,
        explanation:
          'TP (Pulse Timer) guarantees a fixed-duration HIGH pulse on Q equal to PT (T#80ms) starting on the rising edge of IN, regardless of whether IN drops early or stays high longer.',
      },
      {
        id: 'm4-q4',
        moduleId: 'm4',
        scenario:
          'A junior engineer counts bottles passing a photoelectric sensor by wiring `-"i_BottleSensor"-` directly to an `ADD` box (`Total := Total + 1`). After 1 single bottle passes in 0.4 seconds, `Total` jumps from 0 to 214.',
        question: 'Why did `Total` jump by 214, and how do you fix it?',
        options: [
          'The sensor voltage is too high; install a resistor',
          'The `ADD` instruction executed on every PLC scan while the sensor stayed TRUE; insert a rising-edge trigger (`P_TRIG` / `R_TRIG`) with a static memory bit, or use an IEC `CTU` counter',
          'Switch the variable from `DINT` to `REAL`',
          'Put a `TOF` timer in front of the `ADD` instruction',
        ],
        correctIndex: 1,
        explanation:
          'Standard math instructions like `ADD` have no built-in edge detection and execute every scan cycle while EN is TRUE. Using `P_TRIG`/`R_TRIG` (or an IEC `CTU` block) ensures exactly one increment per bottle.',
      },
      {
        id: 'm4-q5',
        moduleId: 'm4',
        scenario:
          'Inside a Function Block (FB), an engineer places a `P_TRIG` rising-edge detector and assigns its edge-memory bit (`M_BIT`) to a `#tmpEdge` variable declared in the `Temp` section.',
        question: 'Why will this cause intermittent, unpredictable machine behavior?',
        options: [
          '`Temp` variables are read-only in TIA Portal',
          '`Temp` variables do NOT retain their value between PLC scans, so `P_TRIG` loses the previous scan state and misfires',
          '`P_TRIG` only works with `INT` tags, not `BOOL` tags',
          'Edge triggers are forbidden inside Function Blocks',
        ],
        correctIndex: 1,
        explanation:
          'Edge detection depends on comparing the current input against the saved state from the previous scan. `Temp` memory is temporary stack space wiped/reused every scan; edge memory bits MUST live in `Static` or a Global DB.',
      },
      {
        id: 'm4-q6',
        moduleId: 'm4',
        scenario:
          'A cooling blower must start immediately when an induction heater turns ON, and must keep running for 90 seconds AFTER the heater turns OFF to dissipate residual heat.',
        question: 'Which IEC timer configuration implements this cleanly?',
        options: [
          'TON with PT := T#90s',
          'TOF with PT := T#90s',
          'TP with PT := T#90s',
          'CTD with PV := 90',
        ],
        correctIndex: 1,
        explanation:
          'TOF (Off-Delay Timer) turns Q ON immediately when IN becomes TRUE, and holds Q ON for PT (T#90s) after IN transitions to FALSE — ideal for cooling fans and conveyor run-out.',
      },
      {
        id: 'm4-q7',
        moduleId: 'm4',
        scenario:
          'A recipe step checks if a tank weight (`rWeight_kg` of type `REAL`) equals the target weight using `rWeight_kg == 25.0`. In production, the valve fills right past 25.0 kg and overflows the tank.',
        question: 'Why did the `==` comparator fail on `REAL`, and what is the correct LAD alternative?',
        options: [
          'REAL values cannot be used in LAD comparators',
          'Analog floating-point readings jump between samples (e.g. 24.98 -> 25.03) and suffer IEEE-754 precision variance; use `>=` or `IN_RANGE` instead of `==`',
          'Replace `==` with `MOVE`',
          'Switch the CPU scan cycle to 10 seconds',
        ],
        correctIndex: 1,
        explanation:
          'Between consecutive PLC scans, an analog REAL measurement will almost never hit an exact floating-point bit pattern like 25.00000. Use `>=` for fill cutoffs and `IN_RANGE` for tolerance bands.',
      },
    ],
  },

  // =========================================================================
  // MODULE 5: STRUCTURED PROGRAMMING: OB, FB, FC, DB, UDT & MULTI-INSTANCE
  // =========================================================================
  {
    id: 'm5',
    number: 5,
    shortTitle: 'OB, FB, FC, DB & UDT Architecture',
    title: 'Structured Programming: OB, FB, FC, DB, UDT & Multi-Instance',
    subtitle:
      'Architect scalable Siemens S7-1200/1500 projects like a senior automation engineer — mastering Organization Blocks, stateless FCs vs stateful FBs, Multi-Instance memory, Optimized DBs, and reusable UDT structs.',
    estimatedTime: '2h 20m',
    heroImage: './images/m5-blocks-db.jpg',
    heroCaption:
      'Clean block architecture turns a 50-actuator factory machine into modular, testable, object-oriented PLC software.',
    theme: {
      name: 'Vibrant Violet',
      hex: '#8B5CF6',
      hexDark: '#7C3AED',
      bgSoft: '#F5F3FF',
      bgSoftDark: '#2E1065',
      border: '#DDD6FE',
      borderDark: '#5B21B6',
      text: '#6D28D9',
      textDark: '#A78BFA',
      badgeBg: '#EDE9FE',
      gradient: 'from-violet-500 to-purple-600',
      ring: 'ring-violet-500/30',
    },
    skillsGained: [
      'Choose the right Organization Block (OB1, OB100, OB30, OB82/86/121) for cyclic, startup, timed, and fault events',
      'Design stateless Functions (FC) and stateful Function Blocks (FB) with proper local interfaces',
      'Eliminate uninitialized Temp variable bugs in FC and FB logic',
      'Eliminate DB clutter using Multi-Instance FBs and choose correctly between Optimized vs Standard DB access',
      'Model entire machines with PLC Data Types (UDTs) passed zero-copy via InOut parameters',
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: 'Organization Blocks (OBs): The PLC Operating System Callbacks',
        duration: '30 min',
        summary:
          'You never call an Organization Block from your own code — the Siemens CPU firmware calls it automatically when a specific lifecycle, timing, or hardware error event fires. Learn every essential OB you will encounter in real factories.',
        keyTakeaways: [
          'OB1 (Main) is the free-running cyclic loop; OB100 (Startup) runs once on STOP -> RUN; OB30 (Cyclic Interrupt) executes at deterministic intervals like every 100ms for PID loops.',
          'Diagnostic/Error OBs (OB82, OB86, OB121, OB122) act like try/catch handlers that keep the CPU in RUN while logging or handling faults safely.',
          'Never cram 5,000 lines directly into OB1 — keep OB1 as a clean top-level dispatcher calling subsystem FBs/FCs.',
        ],
        sections: [
          {
            heading: 'What Are Organization Blocks (OBs)?',
            paragraphs: [
              'In TIA Portal, Organization Blocks (`OB`) form the top-level interface between the Siemens CPU operating system and your user program. Different OBs have different **interrupt priorities** (higher priority OBs can preempt `OB1` mid-scan, execute deterministically, and seamlessly return control to `OB1`).',
            ],
            callout: {
              variant: 'devBridge',
              title: 'Software Engineer Mental Model: OBs Are OS Event Hooks & ISRs',
              body: 'Think of OBs like framework lifecycle callbacks and hardware interrupt service routines (ISRs): `OB1` is Arduino `loop()` / a game engine main tick; `OB100` is `setup()` / `initState()`; `OB30` is a hardware timer ISR (`setInterval` with real-time preemption); `OB40` is a GPIO hardware interrupt; and `OB82`/`OB86`/`OB121` are global exception handlers!',
            },
            table: {
              headers: ['OB Number & Name', 'Trigger Event', 'Priority', 'Real Factory Use Case'],
              rows: [
                ['OB1 — Main', 'Free-running cyclic scan (repeats continuously)', '1 (Lowest)', 'Top-level machine dispatcher calling Station FBs, Mode Manager, Outputs'],
                ['OB100 — Startup', 'Runs ONCE on CPU power-up or STOP -> RUN', '27', 'Initialize state machines to IDLE, clear stale latch commands, load defaults'],
                ['OB30 — Cyclic Interrupt', 'Exact fixed period (e.g., 10ms, 100ms)', '8–16', 'PID_Compact temperature/pressure controllers, high-precision flow totalizers'],
                ['OB40 — Hardware Interrupt', 'Rising/falling edge on a high-speed DI module', '18', 'Emergency registration mark capture or ultra-fast label trigger'],
                ['OB82 — Diagnostic Error', 'Module reports channel fault (wire break, short)', '26', 'Latch alarm for broken 4–20mA wire without crashing the whole plant'],
                ['OB86 — Rack / Station Failure', 'PROFINET IO device drops offline (unplugged cable)', '26', 'Detect lost ET 200SP remote rack, stop affected zone safely'],
                ['OB121 — Programming Error', 'Array index out of bounds, invalid block access', '26', 'Prevents sudden CPU STOP on legacy/S7-1500 index bug (still logs Diagnostics Buffer!)'],
              ],
            },
          },
          {
            heading: 'Clean OB1 Dispatcher Architecture',
            paragraphs: [
              'When you open a well-engineered factory project, `OB1` is usually only 6 to 12 calls long. Each call represents one logical stage of the PLC scan: first map physical inputs into structured UDTs, next evaluate safety & operating modes, then run each machine station FB, then aggregate alarms, and finally map commands to physical outputs.',
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Clean OB1 Main Dispatcher (Best-Practice Execution Order)',
              code: `// OB1 [Main] — Clean, predictable scan order
"fc_InputMapping"();                // 1. Read %I + debounce into "DB_IO".In
"fb_SafetyAndModes_DB"();           // 2. PackML / Auto-Manual-Fault state manager

"fb_InfeedConveyor_DB"();           // 3. Station 1: Infeed & spacing
"fb_VisionInspect_DB"();            // 4. Station 2: Camera trigger & reject tracking
"fb_CasePacker_DB"();               // 5. Station 3: Pick-and-place robot / cylinders

"fc_AlarmHandler"();                // 6. Consolidate alarms for WinCC HMI
"fc_OutputMapping"();               // 7. Write "DB_IO".Out to physical %Q coils`,
              caption:
                'Having one Input Mapping FC at the top and one Output Mapping FC at the bottom makes simulation, I/O rewiring, and commissioning dramatically faster.',
            },
            callout: {
              variant: 'warning',
              title: 'Watch Out for Shared-Data Race Conditions with OB30!',
              body: 'Because `OB30` (Cyclic Interrupt) has higher priority than `OB1`, it can interrupt `OB1` right in the middle of updating a multi-field struct. Keep interrupt OBs fast, minimal, and avoid writing to the same tags from both `OB1` and `OB30`.',
            },
          },
        ],
      },
      {
        id: 'm5-l2',
        title: 'FC vs FB & Local Block Interfaces (Plus the Temp Memory Trap)',
        duration: '35 min',
        summary:
          'Understanding the difference between a stateless Function (FC) and a stateful Function Block (FB) is the single biggest leap from hobbyist PLC wiring to real software-grade industrial engineering.',
        keyTakeaways: [
          'FC (Function) has NO persistent memory of its own — just like a pure static function in C/Python (`scaleAnalog(raw)`).',
          'FB (Function Block) HAS persistent `Static` memory stored inside an Instance DB — just like a C++/Dart/Python Class with instance fields!',
          'Variables in `Temp` are NEVER guaranteed to start at 0 in Standard blocks (and lose values every scan in all blocks): ALWAYS write a `Temp` variable before reading it.',
        ],
        sections: [
          {
            heading: 'FC (Function) vs. FB (Function Block) — Side by Side',
            paragraphs: [
              'Beginners constantly ask: "Should I create an FC or an FB?" The answer is 100% determined by one question: **Does this block need to remember anything from the previous PLC scan?**',
              'If it contains an IEC timer (`TON`), a counter (`CTU`), an edge detector (`R_TRIG`), a state machine step (`#state`), or a latch — it needs persistent memory, so it **MUST be an FB**. If it purely calculates an output from its inputs right now (like converting raw analog counts to °C, calculating conveyor m/min, or mapping I/O), make it an **FC**.',
            ],
            cards: [
              {
                title: 'FC — Function (Stateless)',
                badge: 'Like a Pure C Function',
                points: [
                  'Has NO Instance DB and NO `Static` section.',
                  'Can return a single typed `Return` value (e.g., `REAL`) plus multiple `Output` pins.',
                  'All formal parameters MUST be wired at the call site.',
                  'Best for: math formulas, scaling, unit conversion, I/O mapping, stateless helpers.',
                ],
                metric: 'Zero Instance Memory',
              },
              {
                title: 'FB — Function Block (Stateful)',
                badge: 'Like a C++ / Dart Class',
                points: [
                  'Has a `Static` section that remembers values across scans!',
                  'Each call instance gets its own Instance DB (or Multi-Instance slot).',
                  'Inputs/Outputs are optional at the call site (last DB value is retained).',
                  'Best for: valves, motors, cylinders, PID loops, machine stations, state machines.',
                ],
                metric: 'Persistent Static State',
              },
            ],
            callout: {
              variant: 'devBridge',
              title: 'OOP Mapping: FB = Class Definition, Instance DB = Object in RAM',
              body: 'Write ONE `fb_PneumaticCylinder` blueprint (the Class) containing `#tonExtendWatch`, `#tonRetractWatch`, and `#bFaultLatched` in `Static`. Then instantiate it 24 times for 24 physical cylinders (`#cylClamp`, `#cylPush`, `#cylLift`...). Fix one bug in `fb_PneumaticCylinder` and all 24 cylinders receive the fix immediately!',
            },
          },
          {
            heading: 'The 6 Local Block Interface Sections',
            paragraphs: [
              'At the top of every FB and FC in TIA Portal sits the **Block Interface Table**. Knowing the exact semantics of each section prevents memory corruption, copy overhead, and subtle bugs.',
            ],
            table: {
              headers: ['Section', 'Available In', 'Direction & Behavior', 'Best Practice'],
              rows: [
                ['Input', 'FC & FB', 'Read-only inside block (passed by value on call)', 'Sensor booleans, commands, setpoints (`i_bEnable`, `i_rSetpoint`)'],
                ['Output', 'FC & FB', 'Written by block and handed out to caller', 'Actuator commands, status, alarms (`q_bExtendCmd`, `q_bFault`)'],
                ['InOut', 'FC & FB', 'Read & Write — passed by REFERENCE (pointer) for structs/UDTs!', 'Pass large UDTs, arrays, or HMI command buttons you want the FB to clear'],
                ['Static', 'FB ONLY', 'Retained across scans in Instance DB (optionally Retentive across power loss)', 'Timers (`TON`), `R_TRIG`, `#nStep` state machines, fault latches'],
                ['Temp', 'FC & FB', 'Temporary scratchpad for ONE scan only; discarded on block exit', 'Loop index `#i`, intermediate math `#rRatio` — ALWAYS initialize before reading!'],
                ['Constant', 'FC & FB', 'Compile-time read-only constants (zero RAM cost)', 'State numbers (`STEP_IDLE := 0`, `STEP_CLAMP := 10`), array upper bounds'],
              ],
            },
          },
          {
            heading: 'The Classic `Temp` Variable Uninitialized Garbage Trap',
            paragraphs: [
              'In legacy S7-300/400 and **Non-Optimized** S7-1200/1500 blocks, `Temp` variables live on a shared local data stack (`L-Stack`). Whatever random bytes the *previous* block left on the stack are still sitting there when your block starts! Even in Optimized S7-1500 blocks (where Siemens zeroes `Temp` on entry), `Temp` NEVER remembers anything from the previous scan.',
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Temp Variable Trap: Why Latches & Edge Bits Fail in Temp',
              code: `// ❌ BUGGY: #bTempLatch declared in TEMP!
// In Optimized blocks it resets to FALSE every scan (motor turns off immediately).
// In Standard blocks it contains random stack garbage from the previous FB!
IF #i_bStart THEN
    #bTempLatch := TRUE;
END_IF;
#q_bMotor := #bTempLatch; // BROKEN!

// ✅ CORRECT:
// 1. Use STATIC for anything that must survive into the next scan (#s_bMotorLatch).
// 2. If you use TEMP for an intermediate calculation, ALWAYS assign it unconditionally FIRST:
#t_rScaled := 0.0; // Guaranteed safe initialization before any conditional branches
IF #i_bEnable THEN
    #t_rScaled := #i_rRaw * 0.01;
END_IF;`,
              caption:
                'Golden Rule of Temp: Write-before-Read on EVERY possible code path, and never expect a Temp variable to survive past the end of the current scan.',
            },
          },
        ],
      },
      {
        id: 'm5-l3',
        title: 'Global DB, Instance DB, Multi-Instance & Optimized vs Standard Access',
        duration: '40 min',
        summary:
          'Stop drowning your project tree in 120 tiny Instance DBs! Learn how Multi-Instance FBs create ultra-clean hierarchies, and master the crucial differences between Siemens Optimized and Standard (Non-Optimized) block access.',
        keyTakeaways: [
          'Global DBs hold shared machine data (recipes, batch totals, HMI tags); Instance DBs belong strictly to one FB call.',
          'Multi-Instance embeds child FBs (timers, valves, motors) inside the parent FB’s `Static` section — replacing 25 cluttered DBs with 1 clean station DB.',
          'Use Optimized Block Access (symbolic, faster, safer) by default; only uncheck Optimized when external legacy devices (Modbus TCP, older HMIs, OPC/PUT-GET) require fixed byte offsets like DB10.DBW4.',
        ],
        sections: [
          {
            heading: 'Single-Instance vs. Multi-Instance Architecture',
            paragraphs: [
              'Imagine a bottling station with 12 pneumatic valves, 4 motors, and 18 `TON` timers. If you drop each FB and timer as a **Single-Instance**, TIA Portal generates **34 separate Instance DBs** (`DB12`, `DB13`, ... `DB45`) cluttering your Program Blocks folder. Worse, you can no longer reuse that station FB cleanly for Line 2.',
              'With **Multi-Instance**, you declare all 12 valve FBs, 4 motor FBs, and 18 `IEC_TIMER` instances right inside the parent `fb_Station1` **`Static`** interface! Now `fb_Station1` is 100% self-contained, backed by ONE single Instance DB (`db_Station1`), and can be instantiated again for `db_Station2` in two seconds.',
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Multi-Instance Declaration Inside a Parent Station FB (Static Section)',
              code: `// Inside fb_FillerStation -> Static Interface:
//   s_vInletValve   : "fb_Valve"        // Child FB embedded in parent's Static RAM!
//   s_vDrainValve   : "fb_Valve"
//   s_cylNozzleLift : "fb_Cylinder"
//   s_tonFillTime   : TON_TIME          // Multi-instance IEC Timer!
//   s_nState        : Int

// Calling Multi-Instance children inside fb_FillerStation body:
#s_vInletValve(
    i_bCmdOpen := (#s_nState = 20),
    i_bFeedbackOpen := #i_bInletOpenFB,
    i_tTimeout := T#2s
);

#s_tonFillTime(
    IN := (#s_nState = 20) AND #s_vInletValve.q_bIsOpen,
    PT := #i_tTargetFillTime
);`,
              caption:
                'Result: Zero extra DBs in the Project Tree! All valve states and timer values live cleanly under "db_FillerStation".s_vInletValve.*',
            },
          },
          {
            heading: 'Optimized vs. Standard (Non-Optimized) Block Access',
            paragraphs: [
              'When you create a new DB or FB in TIA Portal for S7-1200/1500, **Optimized block access** is checked by default under `Properties -> Attributes`. Understanding why Siemens invented Optimized access — and the rare cases where you must turn it OFF — saves hours of head-scratching during commissioning.',
            ],
            table: {
              headers: ['Feature', 'Optimized Block Access (Default)', 'Standard / Non-Optimized Access (Legacy)'],
              rows: [
                ['Addressing Style', '100% Symbolic (`"DB_Tank".rTemp`) — no byte offset column', 'Absolute offsets visible (`DB10.DBX0.0`, `DB10.DBD4`)'],
                ['Memory Layout', 'CPU auto-packs fields for native 32/64-bit alignment (zero padding waste)', 'Strict declaration order; 1 BOOL + 1 REAL wastes byte padding'],
                ['CPU Speed', 'Faster on S7-1200/1500 native architecture', 'Slower due to alignment conversion overhead'],
                ['Retain Granularity', 'Can mark INDIVIDUAL tags as Retentive across power loss', 'All-or-nothing Retain for the entire DB'],
                ['Online Safety', 'Add new tags in the middle without breaking existing offsets!', 'Inserting a tag shifts every offset below it -> breaks HMI/Modbus!'],
                ['When Needed', '95% of all S7-1200/1500 internal logic & WinCC Unified/Comfort HMIs', 'Modbus TCP registers, S7 PUT/GET comms, older HMIs/SCADA requiring fixed `DBx.DBWy` addresses'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Best Practice for External Comms (Modbus / Legacy SCADA)',
              body: 'Keep 100% of your machine logic and internal DBs **Optimized**. Create ONE dedicated interface DB (e.g., `"DB_ModbusMap"`, Standard/Non-Optimized) at the boundary and copy only the needed tags into it. That way your internal code stays fast and safe while external devices get fixed offsets.',
            },
          },
          {
            heading: 'Interactive Lab: Block Architecture & Optimized vs Standard DB Visualizer',
            paragraphs: [
              'Explore how `OB`, `FC`, `FB`, `Multi-Instance`, and `Optimized` vs `Standard` DB byte layouts behave in memory with the interactive Block Memory Lab below.',
            ],
            labId: 'block-memory-lab',
          },
        ],
      },
      {
        id: 'm5-l4',
        title: 'PLC Data Types (UDTs): Reusable Structs & Zero-Copy InOut Passing',
        duration: '35 min',
        summary:
          'Stop wiring 18 separate input/output pins to every Function Block! Learn how PLC Data Types (UDTs) let you bundle sensors, commands, timers, and HMI status into clean structs passed by reference via InOut.',
        keyTakeaways: [
          'A UDT (PLC Data Type) is a reusable custom struct definition (`udt_Valve`, `udt_Conveyor`, `udt_BatchData`) shared across DBs, FBs, FCs, I/O tags, and WinCC HMI faceplates.',
          'Edit a UDT once (e.g., add a `nCycleCount : DINT` field) and TIA Portal automatically updates every DB, FB, and array using that UDT.',
          'Always pass UDTs into FBs/FCs via `InOut` (pass-by-reference pointer) rather than `Input`/`Output` to avoid copying kilobytes of RAM every scan.',
        ],
        sections: [
          {
            heading: 'Designing Clean Factory UDTs',
            paragraphs: [
              'In C, C++, or Dart, you would never pass 16 loose parameters (`valveCmd, valveFbOpen, valveFbClosed, valveManualReq, valveFault, valveCycles...`) into a function — you define a `struct` or `class`. In Siemens TIA Portal, that exact construct lives in the Project Tree under **PLC data types -> Add new data type** (traditionally called a **UDT**, User-Defined Data Type).',
              'Even better: in S7-1200/1500 you can assign a UDT directly to a **Hardware Input or Output address** (e.g., assign `udt_VFD_Telegram1_In` to `%I68.0`), turning raw PROFINET bytes into named symbolic fields automatically!',
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Reusable Factory UDT Definitions (udt_Valve & udt_BatchData)',
              code: `// PLC Data Type: "udt_Valve"
TYPE "udt_Valve"
STRUCT
    // Commands (from Auto Sequence or HMI Manual)
    bCmdOpen        : Bool;
    bCmdManualOpen  : Bool;
    bCmdResetFault  : Bool;
    // Physical Feedbacks
    bFbOpen         : Bool;
    bFbClosed       : Bool;
    // Status & Diagnostics (read by HMI Faceplate)
    bOutputCoil     : Bool;
    bFaultOpenTO    : Bool;
    bFaultCloseTO   : Bool;
    diCycleCount    : DInt;     // Preventive maintenance counter
END_STRUCT;
END_TYPE

// PLC Data Type: "udt_BatchData"
TYPE "udt_BatchData"
STRUCT
    sBatchID        : String[24];
    diTargetQty     : DInt;
    diGoodCount     : DInt;
    diRejectCount   : DInt;
    rRejectRatePct  : Real;
    bBatchComplete  : Bool;
END_STRUCT;
END_TYPE`,
              caption:
                'Once "udt_Valve" exists, a Global DB can declare `Valves : Array[1..20] of "udt_Valve"` in a single line!',
            },
          },
          {
            heading: 'Why `InOut` Beats `Input`/`Output` for UDTs (Pass-by-Reference)',
            paragraphs: [
              'When you pass a large UDT or `ARRAY[0..99] OF udt_Station` through an `Input` or `Output` pin, the CPU may have to copy the entire data block into and out of the Instance DB on every single 2ms scan — wasting CPU cycles and duplicating memory.',
              'Passing a UDT via **`InOut`** passes a **reference (pointer)** — just like `udt_Valve& v` in C++! Zero byte copying, instant read AND write access, and clean 1-pin wiring on the FB call box.',
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Calling an FB with a Single InOut UDT Pin (Zero-Copy Reference)',
              code: `// Instead of wiring 12 ugly pins, pass ONE UDT reference!
#s_fbValve01(
    i_bAutoMode := "DB_System".bAutoMode,
    i_bSafetyOK := "DB_Safety".bAirPressureOK,
    io_Valve    := "DB_Valves".Valve[1]     // Passed by Reference via InOut!
);

// Inside fb_Valve:
// Reading & writing #io_Valve modifies "DB_Valves".Valve[1] directly in RAM!
IF #io_Valve.bCmdResetFault THEN
    #io_Valve.bFaultOpenTO  := FALSE;
    #io_Valve.bFaultCloseTO := FALSE;
    #io_Valve.bCmdResetFault := FALSE;      // Auto-clear HMI momentary button!
END_IF;`,
              caption:
                'Notice that last line: clearing an HMI button command (`bCmdResetFault := FALSE`) inside the FB is ONLY possible when the tag is passed via InOut!',
            },
            callout: {
              variant: 'example',
              title: 'HMI Faceplate Superpower with UDTs',
              body: 'In WinCC Comfort and WinCC Unified, you can bind an entire Valve popup faceplate to ONE `udt_Valve` tag instead of linking 9 individual HMI tags. Drop 30 valve icons on your HMI screen, point each to `DB_Valves.Valve[1..30]`, and your entire HMI valve control is done in 5 minutes with zero typo risk.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm5-q1',
        moduleId: 'm5',
        scenario:
          'You are configuring a `PID_Compact` temperature controller for an industrial heat-sealing bar. The PID algorithm requires an exact, fixed 100ms sampling interval regardless of how fast or slow `OB1` scans.',
        question: 'Which Organization Block should you place the `PID_Compact` call inside?',
        options: [
          'OB1 (Main)',
          'OB100 (Startup)',
          'OB30 (Cyclic Interrupt configured for 100ms)',
          'OB86 (Rack/Station Failure)',
        ],
        correctIndex: 2,
        explanation:
          'OB30 (Cyclic Interrupt) preempts OB1 at a deterministic, fixed time interval (e.g., 100ms), guaranteeing mathematically accurate integral and derivative PID calculations.',
      },
      {
        id: 'm5-q2',
        moduleId: 'm5',
        scenario:
          'An engineer needs a reusable block to control 18 identical pneumatic cylinders. Each cylinder requires two internal `TON` watchdog timers and a latched fault flag.',
        question: 'Should this reusable cylinder controller be built as an FC or an FB?',
        options: [
          'FC (Function), because FCs are faster and store timers in Temp memory',
          'FB (Function Block), because timers and latched faults require persistent `Static` memory unique to each cylinder instance',
          'OB100, because cylinders only initialize once',
          'A Global DB without any code block',
        ],
        correctIndex: 1,
        explanation:
          'Any reusable logic that must remember state across scans (timers, counters, edge triggers, latches, step numbers) MUST be an FB so each instance has its own persistent Static memory.',
      },
      {
        id: 'm5-q3',
        moduleId: 'm5',
        scenario:
          'During commissioning on an S7-1500, someone accidentally unplugs the PROFINET Ethernet cable to an ET 200SP remote I/O rack.',
        question: 'Which Organization Block is triggered by the CPU operating system to let your program react to the lost PROFINET station?',
        options: [
          'OB100 (Startup)',
          'OB30 (Cyclic Interrupt)',
          'OB86 (Rack / Station Failure)',
          'OB1 (Main)',
        ],
        correctIndex: 2,
        explanation:
          'OB86 handles Rack/Station Failure events (such as a disconnected PROFINET IO device), allowing the program to raise an alarm and place affected zones in a safe state.',
      },
      {
        id: 'm5-q4',
        moduleId: 'm5',
        scenario:
          'Your packaging station FB calls 15 valve FBs and 10 `TON` timers. Currently the Program Blocks folder is cluttered with 26 separate Instance DBs and you now need to duplicate the station for Line 2.',
        question: 'What is the Siemens best-practice solution to eliminate those 25 child DBs and make the station cleanly reusable?',
        options: [
          'Move all valve variables into `M0.0 .. M99.7` global marker bytes',
          'Declare the 15 valve FBs and 10 `IEC_TIMER` instances as **Multi-Instance** variables inside the parent station FB’s `Static` section',
          'Convert all valve FBs into `OB` blocks',
          'Turn off Optimized Block Access on OB1',
        ],
        correctIndex: 1,
        explanation:
          'Multi-Instance embeds child FBs and IEC timers inside the parent FB’s Static section. You end up with ONE clean Instance DB per station and can instantiate Line 2 effortlessly.',
      },
      {
        id: 'm5-q5',
        moduleId: 'm5',
        scenario:
          'A third-party Modbus TCP client needs to read 20 consecutive holding registers starting at byte offset 0 from a Siemens S7-1500 Data Block (`DB50`).',
        question: 'Which DB attribute setting is required on `DB50` so fixed absolute byte offsets exist?',
        options: [
          'Enable Optimized block access',
          'Disable (uncheck) Optimized block access so `DB50` uses Standard (Non-Optimized) layout with deterministic offsets',
          'Enable Only store in load memory',
          'Mark every tag in `DB50` as Constant',
        ],
        correctIndex: 1,
        explanation:
          'External protocols like Modbus TCP, legacy HMIs, and S7 PUT/GET rely on fixed absolute byte offsets (`DB50.DBW0`, `DB50.DBW2`). Unchecking Optimized block access on that dedicated interface DB exposes fixed offsets.',
      },
      {
        id: 'm5-q6',
        moduleId: 'm5',
        scenario:
          'Inside a Standard (Non-Optimized) FC, a programmer declares `#t_bResult : Bool` in the `Temp` section and writes `IF #i_a THEN #t_bResult := TRUE; END_IF; #q_out := #t_bResult;` without an `ELSE` branch.',
        question: 'What bug happens when `#i_a` is FALSE?',
        options: [
          'The compiler refuses to compile the block',
          '`#t_bResult` was never initialized before being read, so `#q_out` outputs whatever random leftover bit happened to be on the local stack from a previous block!',
          'The CPU automatically sets `#q_out` to FALSE on every scan',
          'The PLC switches immediately to Startup OB100',
        ],
        correctIndex: 1,
        explanation:
          'Never read a `Temp` variable without writing to it first on every execution path. In Non-Optimized blocks, uninitialized `Temp` holds stale stack memory from previously executed blocks.',
      },
      {
        id: 'm5-q7',
        moduleId: 'm5',
        scenario:
          'You created a 64-byte `udt_Conveyor` struct and want your `fb_ConveyorCtrl` block to read sensors from it, write status to it, AND auto-clear the HMI `bResetFault` button inside the struct without copying 64 bytes every scan.',
        question: 'Which block interface section should `io_Conv : "udt_Conveyor"` be declared in?',
        options: [
          'Input',
          'Output',
          'InOut (passed by reference)',
          'Temp',
        ],
        correctIndex: 2,
        explanation:
          'Declaring a UDT in `InOut` passes it by reference (pointer) — zero copy overhead, both read and write access, and allows the FB to clear momentary HMI command bits directly.',
      },
    ],
  },

  // =========================================================================
  // MODULE 6: SCL (STRUCTURED CONTROL LANGUAGE), FBD & GRAPH
  // =========================================================================
  {
    id: 'm6',
    number: 6,
    shortTitle: 'SCL, FBD & GRAPH Mastery',
    title: 'SCL (Structured Control Language), FBD & GRAPH for Software Engineers',
    subtitle:
      'Leverage your C, C++, Python, or Flutter skills in TIA Portal! Write rock-solid SCL algorithms and CASE state machines, avoid Watchdog WHILE-loop crashes, and know exactly when to choose LAD, SCL, FBD, or S7-GRAPH.',
    estimatedTime: '1h 55m',
    heroImage: './images/m6-scl-code.jpg',
    heroCaption:
      'SCL brings modern high-level structured programming directly into deterministic Siemens S7-1200 and S7-1500 controllers.',
    theme: {
      name: 'Electric Cyan',
      hex: '#06B6D4',
      hexDark: '#0891B2',
      bgSoft: '#ECFEFF',
      bgSoftDark: '#083344',
      border: '#A5F3FC',
      borderDark: '#155E75',
      text: '#0E7490',
      textDark: '#22D3EE',
      badgeBg: '#CFFAFE',
      gradient: 'from-cyan-500 to-sky-600',
      ring: 'ring-cyan-500/30',
    },
    skillsGained: [
      'Translate C / C++ / Python / Dart constructs fluently into valid Siemens TIA Portal SCL',
      'Use arrays, FOR loops, #region folding, and #local vs "GlobalDB" scoping without syntax traps',
      'Prevent PLC Watchdog CPU STOP faults caused by blocking WHILE loops',
      'Engineer non-blocking industrial state machines with CASE #nState OF, step timers, and fault history',
      'Apply the Siemens Styleguide to pick LAD vs SCL vs FBD vs S7-GRAPH and mix SCL networks inside LAD blocks',
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: 'SCL Syntax for C, C++, Python & Flutter Developers',
        duration: '35 min',
        summary:
          'SCL (Siemens’ implementation of IEC 61131-3 Structured Text) feels instantly familiar if you have ever coded in Pascal, C, Python, or Dart — with a handful of critical PLC differences that you must internalize right away.',
        keyTakeaways: [
          'Assignment is `:=` and equality comparison is `=` (the exact opposite of C/Python!). Inequality is `<>`.',
          'Local block variables always start with `#` (`#nIndex`); Global DB tags and PLC tags use double quotes (`"DB_Line".bRun`).',
          'NEVER write a `WHILE` loop that waits for a physical sensor — the PLC scan freezes, the Watchdog (default 150ms) trips, and the CPU crashes to STOP!',
        ],
        sections: [
          {
            heading: 'C / Python / Dart → Siemens SCL Quick-Translation Table',
            paragraphs: [
              'SCL is a Pascal-derived, strongly typed, compiled industrial language. Unlike Python or JavaScript, there is no garbage collector, no dynamic heap allocation (`malloc`/`new`), and no implicit float-to-int truncation — everything is deterministic and statically allocated at compile time.',
            ],
            table: {
              headers: ['Concept', 'C / C++ / Dart / Python', 'Siemens TIA Portal SCL'],
              rows: [
                ['Assignment', '`x = 10;`', '`#x := 10;`'],
                ['Equality / Not Equal', '`x == 10` / `x != 10`', '`#x = 10` / `#x <> 10`'],
                ['Boolean Operators', '`&&`, `||`, `!`', '`AND`, `OR`, `NOT`, `XOR`'],
                ['If / Else If', '`if (a) { } else if (b) { }`', '`IF #a THEN ... ELSIF #b THEN ... ELSE ... END_IF;`'],
                ['For Loop', '`for (int i = 0; i <= 19; i++)`', '`FOR #i := 0 TO 19 BY 1 DO ... END_FOR;`'],
                ['Switch / Case', '`switch (s) { case 10: ... break; }`', '`CASE #s OF 10: ... 20..25: ... ELSE ... END_CASE;` (no `break` needed!)'],
                ['Array Declaration', '`Station arr[20];`', '`arr : Array[0..19] of "udt_Station";` (bounds can start at 0 or 1!)'],
                ['Local vs Global Scope', '`this.x` vs `Global.x`', '`#x` (local) vs `"DB_Global".x` (global)'],
                ['Code Folding', '`// #region` / IDE fold', '`REGION Title ... END_REGION` (built into SCL grammar!)'],
              ],
            },
          },
          {
            heading: 'Side-by-Side Example: Scanning an Array of 20 Stations',
            paragraphs: [
              'Tasks that require 20 ugly duplicate LAD networks — like looping over an array of 20 inspection stations to count faults, calculate average cycle time, and shift a conveyor tracking buffer — take just 15 crisp lines of SCL.',
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Production-Grade SCL: Array Aggregation with REGION Folding',
              code: `REGION Calculate Station Health & Active Faults
    #t_nFaultCount := 0;
    #t_rSumCycleMs := 0.0;

    // Loop safely over exact array bounds using LOWER_BOUND / UPPER_BOUND
    FOR #t_i := 0 TO 19 BY 1 DO
        IF #io_Stations[#t_i].bHasFault THEN
            #t_nFaultCount := #t_nFaultCount + 1;
        END_IF;

        #t_rSumCycleMs := #t_rSumCycleMs + #io_Stations[#t_i].rLastCycleMs;
    END_FOR;

    #q_nActiveFaults := #t_nFaultCount;
    #q_rAvgCycleMs   := #t_rSumCycleMs / 20.0;
    #q_bLineHealthy  := (#t_nFaultCount = 0) AND #i_bEStopOK;
END_REGION`,
              caption:
                'Note: SCL requires explicit type conversions (e.g., `INT_TO_REAL(#t_nCount)`) when mixing integer and floating-point math cleanly without warnings.',
            },
            callout: {
              variant: 'warning',
              title: 'The #1 Software-Developer Crash in PLCs: Blocking `WHILE` Loops!',
              body: 'In Arduino or Python you might write `while (!sensorTriggered) {}`. In a PLC, physical inputs (`PII`) are ONLY updated BETWEEN scans! So `WHILE NOT "i_Sensor" DO ; END_WHILE;` is an infinite loop: the sensor bit can NEVER change inside the loop, scan time exceeds the CPU Watchdog limit (typically 150ms), and the S7-1500 slams into RED STOP MODE — halting the entire factory!',
              bullets: [
                'Safe `FOR` loops: bounded iterations over small arrays (e.g. 0..99) taking microseconds.',
                'Safe `WHILE` loops: ONLY for bounded in-memory search/parsing with a hard iteration cap.',
                'Waiting for real-world time or sensors: ALWAYS use a non-blocking state machine (`CASE #s_nState OF`) so OB1 completes every scan in 1–5ms!',
              ],
            },
          },
        ],
      },
      {
        id: 'm6-l2',
        title: 'Industrial State Machines in SCL (`CASE #state OF`)',
        duration: '45 min',
        summary:
          'Master the crown jewel of PLC software engineering: the non-blocking, numbered-by-10s `CASE` state machine with transition watchdogs, clean step-entry actions, and fault history diagnostics.',
        keyTakeaways: [
          'Number steps by 10s (`0, 10, 20, 30... 99`) so you can insert intermediate steps (`15`, `25`) during commissioning without renumbering the whole machine.',
          'Separate State Transitions (CASE block) from Physical Outputs (assigned cleanly below CASE) so every actuator has exactly one deterministic assignment per scan.',
          'Always track `#s_nLastState` and `#s_tonStepTimer` so maintenance instantly sees WHICH step timed out and WHY.',
        ],
        sections: [
          {
            heading: 'Anatomy of a Bulletproof Industrial State Machine',
            paragraphs: [
              'Every automated station — a pneumatic pick-and-place, a pharma vial vision-reject station, a palletizer, or a tank CIP wash sequence — is a **Finite State Machine (FSM)**. Instead of spaghetti Set/Reset latches scattered across 30 LAD rungs, a single `CASE #s_nState OF` block makes the machine sequence crystal clear and impossible to be in two states at once.',
              'Look at the proven 4-part structure used by senior Siemens engineers worldwide:',
            ],
            steps: [
              {
                step: 1,
                title: 'Global Fault & Abort Guard (Above `CASE`)',
                detail:
                  'Check E-Stop, air pressure, and step timeout watchdog BEFORE the `CASE` statement. If any critical fault occurs, save `#s_nFaultStep := #s_nState` and jump immediately to `99: FAULT`.',
              },
              {
                step: 2,
                title: 'Step Entry Detection (`#t_bStepEntry`) & Step Timer',
                detail:
                  'Detect whenever `#s_nState <> #s_nPrevState` to reset the step watchdog timer cleanly on every transition and log step history for HMI diagnostics.',
              },
              {
                step: 3,
                title: 'Non-Blocking `CASE #s_nState OF` Transitions',
                detail:
                  'Each step simply checks its completion sensor/timer on the current scan and sets `#s_nState := nextStep;` when satisfied — otherwise it exits immediately so `OB1` keeps running at 2ms!',
              },
              {
                step: 4,
                title: 'Single-Source Output Assignments (Below `CASE`)',
                detail:
                  'Drive outputs declaratively from the active state: `#q_bClampCyl := (#s_nState = 10) OR (#s_nState = 20);`. If the machine aborts to `0` or `99`, outputs de-energize automatically — zero forgotten Reset coils!',
                proTip: 'Use `Constant` names (`STEP_IDLE := 0`, `STEP_CLAMP := 10`) in the FB interface so your `CASE` reads like English.',
              },
            ],
            codeBlock: {
              language: 'SCL',
              title: 'Complete Vision Inspect & Reject Station State Machine (SCL)',
              code: `// Constants: STEP_IDLE=0, STEP_CLAMP=10, STEP_INSPECT=20,
//            STEP_EJECT_GOOD=30, STEP_EJECT_REJECT=40, STEP_FAULT=99

REGION 1. Step Entry & Watchdog Timer
    #t_bStepChanged := (#s_nState <> #s_nPrevState);
    IF #t_bStepChanged THEN
        #s_nStepHistory := #s_nPrevState;   // Remember where we came from!
        #s_nPrevState   := #s_nState;
    END_IF;

    // Reset watchdog cleanly for 1 scan whenever step changes
    #s_tonStepWatch(
        IN := (#s_nState <> #STEP_IDLE) AND (#s_nState <> #STEP_FAULT) AND NOT #t_bStepChanged,
        PT := T#3s
    );

    IF NOT #i_bSafetyOK OR #s_tonStepWatch.Q THEN
        IF #s_nState <> #STEP_FAULT THEN
            #s_nFaultedInStep := #s_nState; // Tells HMI exact jammed step!
            #s_nState := #STEP_FAULT;
        END_IF;
    END_IF;
END_REGION

REGION 2. State Machine Transitions
    CASE #s_nState OF
        #STEP_IDLE: // 0: Wait for Auto Start + Vial Present
            IF #i_bAutoRun AND #i_bVialPresent THEN
                #s_nState := #STEP_CLAMP;
            END_IF;

        #STEP_CLAMP: // 10: Clamp vial steady for camera
            IF #i_bClampClosedFB THEN
                #s_nState := #STEP_INSPECT;
            END_IF;

        #STEP_INSPECT: // 20: Trigger vision camera & wait for verdict
            IF #i_bCamDone THEN
                IF #i_bCamPass THEN
                    #s_nState := #STEP_EJECT_GOOD;
                ELSE
                    #s_nState := #STEP_EJECT_REJECT;
                END_IF;
            END_IF;

        #STEP_EJECT_GOOD: // 30: Release clamp and let good vial exit
            IF #i_bClampOpenFB AND NOT #i_bVialPresent THEN
                #s_diGoodCount := #s_diGoodCount + 1;
                #s_nState := #STEP_IDLE;
            END_IF;

        #STEP_EJECT_REJECT: // 40: Fire air-jet reject puff & confirm chute sensor
            IF #i_bRejectChuteSensor THEN
                #s_diRejectCount := #s_diRejectCount + 1;
                #s_nState := #STEP_IDLE;
            END_IF;

        #STEP_FAULT: // 99: Safe halt until operator clears jam & presses Reset
            IF #i_bSafetyOK AND #i_bResetPB THEN
                #s_nState := #STEP_IDLE;
            END_IF;

        ELSE // Defensive fallback against corrupted state integer
            #s_nState := #STEP_FAULT;
    END_CASE;
END_REGION

REGION 3. Deterministic Single-Assignment Outputs
    #q_bClampSolenoid := (#s_nState = #STEP_CLAMP) OR (#s_nState = #STEP_INSPECT);
    #q_bCamTrigger    := (#s_nState = #STEP_INSPECT);
    #q_bRejectAirJet  := (#s_nState = #STEP_EJECT_REJECT);
    #q_bAlarmLamp     := (#s_nState = #STEP_FAULT);
    #q_nCurrentStep   := #s_nState;
END_REGION`,
              caption:
                'Notice how REGION 3 eliminates Double-Coils and forgotten Resets forever: outputs are pure functions of the current active state.',
            },
          },
          {
            heading: 'Interactive Lab: C/Python → SCL Translator & Live `CASE` State Machine',
            paragraphs: [
              'Step through live SCL state transitions (`IDLE → CLAMP → INSPECT → EJECT_GOOD / EJECT_REJECT → FAULT`), inject sensor jams to watch the watchdog catch the exact failing step, and practice translating C/Python snippets to Siemens SCL.',
            ],
            labId: 'scl-state-machine',
          },
        ],
      },
      {
        id: 'm6-l3',
        title: 'Choosing LAD vs SCL vs FBD vs S7-GRAPH (Siemens Styleguide)',
        duration: '35 min',
        summary:
          'Great Siemens engineers are multilingual — they never force every problem into one PLC language. Learn when LAD, SCL, FBD, and S7-GRAPH each shine, how to read existing S7-GRAPH machines, and how to mix SCL networks inside LAD blocks.',
        keyTakeaways: [
          'Use LAD (or FBD in Central Europe) for safety interlocks, motor/valve permissives, and top-level calls where electricians need instant green/blue visual diagnostics.',
          'Use SCL for state machines, arrays, loops, recipe math, string/barcode parsing, FIFO buffers, and data logging.',
          'TIA Portal V14+ lets you right-click inside a LAD/FBD block and choose "Insert SCL network" — giving you the best of both worlds in one block!',
        ],
        sections: [
          {
            heading: 'The 4 IEC 61131-3 Languages in TIA Portal Compared',
            paragraphs: [
              'When you walk into an existing pharmaceutical, automotive, or food-packaging plant in Europe or North America, you will encounter all four Siemens TIA Portal languages. Choosing the right language for each block — rather than fighting religious wars — is what separates senior engineers from juniors.',
            ],
            table: {
              headers: ['Language', 'Visual Style', 'Where It Dominates', 'Main Weakness'],
              rows: [
                ['LAD (Ladder)', 'Relay contacts & coils on power rails', 'Interlocks, safety F-PLC logic, I/O mapping, night-shift troubleshooting', 'Clumsy for loops, arrays, strings, and complex math'],
                ['FBD (Function Block Diagram)', 'Digital logic gates (`&`, `>=1`, `SR`)', 'Process plants (Germany/DACH), analog signal chains, continuous logic', 'Wide horizontal wiring for deeply nested branches'],
                ['SCL (Structured Control Language)', 'Pascal/C-like high-level text', 'State machines, loops, arrays, barcode strings, FIFO, recipes, math', 'Less intuitive at a glance for electricians unfamiliar with code'],
                ['GRAPH (S7-GRAPH)', 'Sequential Function Chart (Steps & Transitions)', 'Complex automotive/pharma multi-branch sequences with Supervision alarms', 'S7-1500 only (not S7-1200); heavier DB footprint & special editor'],
              ],
            },
          },
          {
            heading: 'Reading Existing `S7-GRAPH` Sequential Machines on the Shop Floor',
            paragraphs: [
              'Many German OEM machines (Bosch, Optima, Krones, KUKA cells) use **S7-GRAPH** (IEC SFC) on S7-1500 CPUs. Even if you prefer authoring your own sequences in SCL, you MUST know how to read an `S7-GRAPH` chart during troubleshooting because it actually makes finding a stuck machine super fast:',
            ],
            bullets: [
              {
                label: 'Steps (Boxes: `S1`, `S2`...):',
                detail: 'Represent active machine states. Each step lists **Actions** (`N` = active while in step, `S` = set, `R` = reset, `D` = delayed). In online mode, the currently active step glows solid green!',
              },
              {
                label: 'Transitions (Horizontal Bars: `T1`, `T2`...):',
                detail: 'Boolean LAD/FBD conditions between steps. When a machine "freezes", simply open the GRAPH FB online, jump to the green active step, and inspect the Transition right below it — whichever red/blue contact is FALSE is the exact missing sensor!',
              },
              {
                label: 'Interlocks (`-C-`) & Supervisions (`-V-`):',
                detail: 'Built-in safety permissives (`-C-`) that pause step actions if a condition drops, and Supervision alarms (`-V-`, e.g., `S1.T > T#5s`) that automatically generate Siemens ProDiag / HMI step-timeout alarms!',
              },
              {
                label: 'Simultaneous vs. Alternative Branches:',
                detail: 'A single horizontal line splits into an **Alternative Branch** (IF/ELSE — pick one path); a double horizontal line splits into a **Simultaneous Branch** (parallel execution of two cylinders at once until both finish).',
              },
            ],
          },
          {
            heading: 'Pro Trick: Mixing SCL Networks Inside a LAD Block!',
            paragraphs: [
              'Suppose you have a clean LAD Function Block that maintenance technicians monitor every day, and you just need one clean 6-line `FOR` loop or string barcode check inside it. You do NOT have to rewrite the entire block in SCL!',
              'In TIA Portal (S7-1200/1500), right-click any network header in a LAD or FBD block and click **Insert SCL network**. You keep visual green/blue LAD rungs for interlocks and drop crisp SCL code right where text beats graphics.',
            ],
            callout: {
              variant: 'tip',
              title: 'Siemens Programming Styleguide Golden Decision Rule',
              body: 'Write top-level `OB1` calls, safety `F-FB` logic, and equipment interlocks in **LAD** (or **FBD** if plant standard) so maintenance can trace missing permissives in 10 seconds. Write math, array indexing, recipe loops, string parsing, and `CASE` sequences in **SCL**. Keep every block under ~200 lines and comment the physical process, not the syntax.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm6-q1',
        moduleId: 'm6',
        scenario:
          'A C++ developer writes their first SCL line in TIA Portal to check whether `#nCount` equals 10 and assign `#bFull` to TRUE.',
        question: 'Which line is 100% syntactically valid Siemens SCL?',
        options: [
          'IF #nCount == 10 THEN #bFull = TRUE; END_IF;',
          'IF #nCount = 10 THEN #bFull := TRUE; END_IF;',
          'if (#nCount = 10) { #bFull := TRUE; }',
          'IF "nCount" == 10 THEN "bFull" := 1; ENDIF;',
        ],
        correctIndex: 1,
        explanation:
          'In Siemens SCL, equality comparison uses a single `=`, assignment uses `:=`, local tags start with `#`, and blocks close with `END_IF;`.',
      },
      {
        id: 'm6-q2',
        moduleId: 'm6',
        scenario:
          'A Python engineer writes `WHILE NOT "i_CylinderExtended" DO ; END_WHILE;` inside an SCL Function Block to wait for a pneumatic cylinder that takes 0.8 seconds to extend.',
        question: 'What happens the instant the PLC reaches that line?',
        options: [
          'The cylinder extends smoothly and the PLC resumes after 0.8 seconds',
          'The scan freezes forever because `PII` inputs never update mid-scan; the CPU Watchdog timer (~150ms) trips and puts the PLC into RED STOP mode!',
          'TIA Portal automatically converts the `WHILE` loop into a `TON` timer',
          'Only that FB pauses while `OB1` continues running normally',
        ],
        correctIndex: 1,
        explanation:
          'PLCs update physical inputs between scans, not inside a blocking loop. Waiting on an external sensor in a `WHILE` loop locks the CPU until the Watchdog expires and forces a full CPU STOP.',
      },
      {
        id: 'm6-q3',
        moduleId: 'm6',
        scenario:
          'You are reviewing an SCL Function Block and see `#rTargetTemp` on one line and `"DB_Recipe".rTargetTemp` on another.',
        question: 'What does the `#` prefix vs. double quotes `"..."` tell you immediately?',
        options: [
          '`#` marks a commented-out tag; `"..."` marks a string literal',
          '`#` is a local variable from this block’s own interface (`Input`/`Output`/`InOut`/`Static`/`Temp`/`Constant`); `"..."` references a Global DB or PLC Tag',
          '`#` is stored in Retentive EEPROM; `"..."` is stored in Temp stack',
          '`#` is only allowed in S7-1200 CPUs',
        ],
        correctIndex: 1,
        explanation:
          'In TIA Portal SCL, `#` always denotes a block-local interface variable, while double quotes `"..."` address global symbols (PLC Tags, Global DBs, or Instance DBs).',
      },
      {
        id: 'm6-q4',
        moduleId: 'm6',
        scenario:
          'In an SCL `CASE #s_nState OF` state machine, you want to make sure that if an E-Stop trips during Step 20 (`INSPECT`), the clamp solenoid immediately releases without needing to hunt down hidden Reset coils.',
        question: 'Which architectural pattern guarantees clean, deterministic outputs across all states?',
        options: [
          'Use `SET` statements inside every step and try to remember `RESET` in Step 99',
          'Compute state transitions inside `CASE #s_nState OF`, then assign each physical output ONCE below the `CASE` block as a pure Boolean expression of the active state (e.g. `#q_bClamp := (#s_nState = 10) OR (#s_nState = 20);`)',
          'Put a 5-second `WHILE` loop inside Step 99',
          'Delete the `ELSE` branch from `CASE`',
        ],
        correctIndex: 1,
        explanation:
          'Assigning every output once below the `CASE` block ensures outputs automatically turn OFF the moment `#s_nState` transitions to IDLE (0) or FAULT (99) — preventing forgotten latches.',
      },
      {
        id: 'm6-q5',
        moduleId: 'm6',
        scenario:
          'You open an experienced automation engineer’s SCL state machine and see step constants defined as `0, 10, 20, 30, 40` instead of `0, 1, 2, 3, 4`.',
        question: 'Why do experienced PLC engineers number `CASE` steps by 10s?',
        options: [
          'Siemens S7-1500 `CASE` statements only accept multiples of 10',
          'So you can insert new intermediate steps (like `15: WAIT_SETTLE` or `25: RETRY_CAM`) during factory commissioning without renumbering every step and breaking HMI text lists',
          'Multiples of 10 execute 10x faster on the CPU',
          'To avoid overlapping with `OB1`',
        ],
        correctIndex: 1,
        explanation:
          'Numbering by 10s leaves room to insert extra commissioning steps (15, 25, 35) without rewriting every step transition or breaking HMI alarm/step-display text lists.',
      },
      {
        id: 'm6-q6',
        moduleId: 'm6',
        scenario:
          'A German packaging machine running `S7-GRAPH` stops mid-cycle with no E-Stop active. You go online with the GRAPH FB.',
        question: 'What is the fastest way to pinpoint the exact sensor holding up the machine?',
        options: [
          'Download a fresh copy of `OB1` immediately',
          'Look at the currently active (green) Step box and inspect the Transition bar (`T`) directly below it to see which input contact is FALSE',
          'Convert the entire S7-GRAPH block into FBD',
          'Toggle the CPU RUN/STOP switch three times',
        ],
        correctIndex: 1,
        explanation:
          'In S7-GRAPH online monitoring, the active step glows green. Inspecting the Transition directly below that active step immediately shows the exact missing sensor or permissive blocking progression.',
      },
      {
        id: 'm6-q7',
        moduleId: 'm6',
        scenario:
          'Your plant standard prefers LAD for maintenance troubleshooting, but one block needs to loop through an array of 50 barcode strings to find a match.',
        question: 'What is the cleanest TIA Portal approach for S7-1200/1500?',
        options: [
          'Build 50 copy-pasted LAD networks comparing each array index manually',
          'Use **Insert SCL network** inside the LAD block (or call a dedicated SCL helper FC) so the loop stays concise while surrounding interlocks remain in visual LAD',
          'Rewrite the entire plant in S7-GRAPH',
          'Move the barcode search into `OB86`',
        ],
        correctIndex: 1,
        explanation:
          'TIA Portal allows inserting SCL networks directly inside LAD/FBD blocks (or calling clean SCL helper FCs from LAD), letting you combine visual LAD interlocks with clean SCL loops and string processing.',
      },
    ],
  },
];
