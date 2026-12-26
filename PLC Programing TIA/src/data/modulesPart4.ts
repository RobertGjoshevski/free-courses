import { CourseModule } from '../types/course';

export const MODULES_PART_4: CourseModule[] = [
  // =========================================================================
  // MODULE 10 — Safe Online Changes, Commissioning & Live Troubleshooting
  // =========================================================================
  {
    id: 'm10',
    number: 10,
    shortTitle: 'Commissioning & Diagnostics',
    title: 'Safe Online Changes, Commissioning & Live Troubleshooting',
    subtitle:
      'Connect to live factory PLCs without halting production, dodge the DB Reinitialization trap, capture 20 ms glitches with TIA Traces, and decode the Diagnostics Buffer like a veteran controls engineer.',
    estimatedTime: '2.5 hrs',
    heroImage: './images/m10-commissioning.jpg',
    heroCaption:
      'Commissioning laptop connected to a live S7-1500 cabinet during controlled online verification',
    theme: {
      name: 'Crimson Red',
      hex: '#EF4444',
      hexDark: '#DC2626',
      bgSoft: '#FEF2F2',
      bgSoftDark: '#450A0A',
      border: '#FECACA',
      borderDark: '#991B1B',
      text: '#B91C1C',
      textDark: '#F87171',
      badgeBg: '#FEE2E2',
      gradient: 'from-red-500 to-rose-600',
      ring: 'ring-red-500/30',
    },
    skillsGained: [
      'Safe Online Connection & .zap Archiving',
      'Offline/Online Comparison Symbol Decoding',
      'Zero-STOP Downloads & DB Snapshot Protection',
      'Memory Reserve (Download Without Reinitialization)',
      'Watch Table Modify vs Force Table Safety',
      'High-Speed TIA Traces & Diagnostics Buffer Analysis',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // LESSON 10.1
      // ---------------------------------------------------------------------
      {
        id: 'm10-l1',
        title: 'Connecting Online Without Breaking Production',
        duration: '30 min',
        summary:
          'Before you ever click Go Online on a live production line, you must master network hygiene, dated .zap archiving, Offline/Online comparison icons, and the exact caveats of Upload from Device.',
        keyTakeaways: [
          'Always verify your laptop static IP is unused (ping first!) before plugging into a live PROFINET switch to prevent catastrophic IP collisions.',
          'Create a dated TIA Portal archive (.zap) BEFORE making a single edit—it is your instant rollback parachute.',
          'Read the Offline/Online circle icons carefully: green means identical, blue/orange means code or DB structure differs—never download blindly.',
        ],
        sections: [
          {
            heading: '1. Pre-Connection Network Hygiene (Do Not Crash the Line with Your Laptop)',
            paragraphs: [
              'Plugging an unconfigured engineering laptop into a running machine switch is one of the fastest ways for a newcomer to accidentally trip a production line. If your laptop holds a static IP that already belongs to the PLC, HMI, or an ET 200SP rack—or worse, if a background service broadcasts rogue DHCP packets—PROFINET stations can drop off the bus within milliseconds.',
              'Always configure your Windows Ethernet adapter (or dedicated USB-to-Ethernet dongle reserved exclusively for PLC commissioning) to an unused static IP on the machine subnet, and confirm the correct PG/PC Interface inside TIA Portal.',
            ],
            steps: [
              {
                step: 1,
                title: 'Check the Machine IP Map First',
                detail:
                  'Inspect Device Configuration in your offline project to see the machine subnet (for example, 192.168.0.x / 255.255.255.0) and list every assigned IP (PLC .1, HMI .2, Drives .10–.15, ET 200SP .20–.25).',
                proTip:
                  'Reserve a high address like .240 or .250 for your engineering laptop—factory OEMs almost never assign field devices above .230.',
              },
              {
                step: 2,
                title: 'Set a Static IP & Verify Zero Collision',
                detail:
                  'Assign your USB-Ethernet adapter 192.168.0.250 / 255.255.255.0 (no gateway needed on an isolated machine LAN). Before plugging in, disable Wi-Fi if it shares the same subnet. Plug into the designated service port on the cabinet switch and ping the PLC IP.',
              },
              {
                step: 3,
                title: 'Select PG/PC Interface & Click "Go Online" (Never Download Yet!)',
                detail:
                  'In TIA Portal, pick Type of PG/PC interface = PN/IE, select your exact USB-Ethernet adapter, click Start Search to verify the reachable CPU by IP and MAC, then click Go Online—purely read-only observation.',
                proTip:
                  'Wait to see the orange online header bar at the top of the Project Tree. Being Online does NOT alter the PLC; only Download or Modify writes to the CPU.',
              },
            ],
            callout: {
              variant: 'safety',
              title: 'Golden Rule #1: Always Archive a Dated .zap Backup First',
              body: 'Before touching a single rung, timer, or HMI screen, select Project → Archive in TIA Portal and save a compressed backup named with ISO date and reason (e.g., Line04_Packer_2026-05-12_PRE-EDIT.zap19). Store one copy on your laptop and one on the plant engineering server.',
              bullets: [
                'Never overwrite the golden master project directly—work on a clearly versioned copy.',
                'If the online CPU already differs from your offline file, archive BOTH the original offline file and an uploaded snapshot before changing anything.',
              ],
            },
          },
          {
            heading: '2. Decoding Offline/Online Comparison Icons',
            paragraphs: [
              'As soon as you go online, TIA Portal places small status circles next to every folder and block in the Project Tree. Reading these symbols fluently prevents you from accidentally overwriting another engineer’s undocumented hotfix.',
            ],
            table: {
              headers: ['Status Icon', 'Meaning', 'Safe Engineer Action'],
              rows: [
                [
                  'Solid Green Circle',
                  'Offline block and Online block in the CPU are 100% identical (logic, interface, timestamps).',
                  'Safe to monitor live. Your offline file truly matches the running machine.',
                ],
                [
                  'Half Blue / Half Orange Circle',
                  'Difference detected! The block exists both offline and online, but code, interface, or DB values/structure differ.',
                  'STOP! Right-click → Quick Compare (Offline/Online) to inspect line-by-line diffs before downloading.',
                ],
                [
                  'Half Blue / Half White (or Orange only)',
                  'Block exists only Offline (blue) or only Online in the PLC (orange).',
                  'Investigate why! Downloading while missing an online-only block will DELETE that block from the CPU.',
                ],
                [
                  'Green Check + Red Wrench / Exclamation',
                  'Hardware or module diagnostic error exists on that CPU or distributed I/O rack.',
                  'Open Online & Diagnostics → Diagnostics Buffer immediately to inspect the fault.',
                ],
              ],
            },
            callout: {
              variant: 'devBridge',
              title: 'Software Developer Bridge: Offline/Online Compare = git diff against Production',
              body: 'Think of TIA Portal’s Offline/Online Comparison as running git diff between your local branch and the live binary running on a production server. Just like you would never git push --force over unpulled production hotfixes, you NEVER click Download when blocks show blue/orange until you inspect the exact diff.',
            },
          },
          {
            heading: '3. "Upload from Device" — Power and Caveats',
            paragraphs: [
              'What if you arrive at a factory line and have no matching offline backup, or someone edited the PLC last month and forgot to save the project to the server? Modern S7-1200 and S7-1500 CPUs store the full symbolic program (tag names, block structure, UDTs, and comments) directly on the SIMATIC Memory Card—making "Upload device as new station (hardware and software)" a lifesaver.',
            ],
            bullets: [
              {
                label: 'Exact TIA Portal Version Match Required',
                detail:
                  'A PLC downloaded with TIA Portal V18 cannot be uploaded with V17, and usually requires V18 (or an upgraded version with compatibility check) to upload cleanly. Check Online & Diagnostics → General first to verify the firmware and TIA version.',
              },
              {
                label: 'Missing GSDML / HSP Files Block Hardware Upload',
                detail:
                  'If the PLC talks to a third-party robot, vision camera, or valve island whose GSDML file is not installed on your laptop, hardware upload can fail or produce generic placeholders.',
              },
              {
                label: 'Know-How Protected & Safety F-Blocks',
                detail:
                  'Password-protected blocks and Safety programs require the exact project/F-CPU password. Without it, you can still archive an image on some setups, but you cannot edit protected logic.',
              },
              {
                label: 'Legacy S7-300 / S7-400 Warning',
                detail:
                  'Older S7-300/400 CPUs do NOT store symbol names, rung comments, or DB tag names inside the PLC. Uploading from an S7-300 without an offline project gives you raw anonymous addresses like I 0.0, M 10.4, and DB12.DBW4!',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 10.2
      // ---------------------------------------------------------------------
      {
        id: 'm10-l2',
        title: 'Making a Code Change Safely Without Stopping the CPU (The DB Reinitialization Trap!)',
        duration: '45 min',
        summary:
          'Learn exactly when TIA Portal downloads seamlessly in RUN versus when it forces a CPU STOP, how to prevent the catastrophic DB Reinitialization trap using Snapshots, and how Memory Reserve lets you edit DBs on live lines without losing a single recipe value.',
        keyTakeaways: [
          'Logic-only edits inside existing OB/FC/FB blocks download seamlessly in RUN—hardware config and Safety F-block edits ALWAYS force CPU STOP.',
          'Modifying a Data Block’s structure without Memory Reserve triggers DB Reinitialization, wiping live recipes, counters, and calibration offsets back to Start Values!',
          'Always take a Snapshot of Actual Values → Copy Snapshots to Start Values → verify the Load Preview dialog before pressing Load.',
        ],
        sections: [
          {
            heading: '1. RUN Download vs Forced CPU STOP — Know Before You Click Load',
            paragraphs: [
              'One of the biggest strengths of Siemens S7-1500 and S7-1200 CPUs is "bumpless" online downloading: the CPU compiles your edited block into free work memory and swaps the pointer cleanly at the scan cycle boundary without halting a single motor or dropping a conveyor. However, certain edits physically CANNOT be swapped while running and will force TIA Portal to display "Stop all" in the Load Preview window.',
            ],
            cards: [
              {
                title: 'Seamless Download in RUN',
                badge: 'Zero Downtime',
                metric: 'CPU stays RUN',
                points: [
                  'Editing LAD/FBD/SCL logic inside an existing OB, FC, or FB without changing its interface',
                  'Adding a new FC, FB, or new Global DB and calling it from existing logic',
                  'Modifying timer presets, constants, or adding temp variables inside a block',
                  'Adding tags to a DB that already has "Download without reinitialization" (Memory Reserve) enabled',
                ],
              },
              {
                title: 'Download with DB Reinit',
                badge: 'HIGH DATA RISK',
                metric: 'CPU stays RUN, Data WIPED!',
                points: [
                  'Adding, renaming, or changing the data type of a variable in a Global DB or FB Static area (without Memory Reserve)',
                  'Modifying a UDT used inside any DB or Instance DB',
                  'CPU stays in RUN, but ALL actual values in affected DBs reset to Start Values in 1 scan!',
                  'Must protect with Snapshot → Copy to Start Values first',
                ],
              },
              {
                title: 'Forced CPU STOP',
                badge: 'Production Halt',
                metric: 'Outputs Drop to 0!',
                points: [
                  'Any Hardware Configuration change (adding I/O module, changing IP, cycle watchdog, or clock memory)',
                  'ANY change to Safety F-Blocks (Yellow F-program always requires STOP for CRC verification)',
                  'Changing Technology Object hardware bindings or certain OB execution attributes',
                  'NEVER click Load on a running line if Load Preview shows "Stop all"!',
                ],
              },
            ],
          },
          {
            heading: '2. The #1 Factory Nightmare: DB Reinitialization',
            paragraphs: [
              'Imagine a high-speed bottling or pharma packaging line that has been tuned over three shifts. Inside DB_Recipes and DB_Calibration live 40 fine-tuned servo offsets, temperature setpoints, batch serial counters, and reject thresholds. You need to add ONE tiny Bool flag (`bNewSensorBypass`) to DB_Recipes. You add the tag, hit Compile, and click Download.',
              'The Load Preview window quietly shows a small dropdown: Action → "Reinitialize". If you click Load without noticing, the PLC stays in green RUN mode—so you think everything went smoothly—while EVERY SINGLE recipe setpoint, servo zero-offset, and active batch counter in that DB is instantaneously overwritten with 0 or stale default Start Values from two years ago! Mechanical crashes, ruined batches, and hours of re-teaching follow immediately.',
            ],
            callout: {
              variant: 'warning',
              title: 'NEVER Blindly Click "Load" — Read Every Row of the Load Preview Dialog!',
              body: 'Before pressing the final Load button, expand every yellow/pink warning line in TIA Portal’s Load Preview window. Specifically scan two columns: "Status / Action on CPU" (must say "No action" — NOT "Stop modules" or "Stop all") and "DB Action" (check whether any DB says "Reinitialize"). If you see either one unexpectedly, click CANCEL immediately!',
            },
            steps: [
              {
                step: 1,
                title: 'Go Online & Open the Target Data Block',
                detail:
                  'Open the DB (or every DB referencing a UDT you plan to edit) while online with the CPU so live actual values are visible in the Monitor Value column.',
              },
              {
                step: 2,
                title: 'Take a "Snapshot of the actual values"',
                detail:
                  'Click the camera icon ("Snapshot of the actual values") on the DB toolbar. TIA Portal copies every live production value from the running CPU into the offline Snapshot column.',
                proTip:
                  'You can also right-click the entire Program Blocks folder → Snapshot of the actual values to snapshot ALL Data Blocks in the PLC at once before any big commissioning session!',
              },
              {
                step: 3,
                title: 'Copy Snapshots to Start Values',
                detail:
                  'Click "Copy snapshots to start values" (choose "All values" or "Only setpoints" depending on whether live dynamic state bits should reset). Now your offline Start Values match current production reality.',
              },
              {
                step: 4,
                title: 'Make Your Structural Edit & Inspect Load Preview',
                detail:
                  'Add your new tag, set a safe Start Value for the new tag, Compile (Software — only changes), and click Download. Even if the DB reinitializes now, every recipe and calibration offset reloads with the exact snapshot values you captured seconds ago.',
                proTip:
                  'Warning: Even with a snapshot, fast-changing live counters or in-flight step numbers will briefly snap back to the value captured 30 seconds earlier—so always wait for a machine cycle pause or end-of-cycle stop before reinitializing active state DBs!',
              },
            ],
          },
          {
            heading: '3. Pro Technique: Download Without Reinitialization (Memory Reserve)',
            paragraphs: [
              'S7-1500 and S7-1200 (firmware ≥ V4.0) offer a brilliant feature built specifically for 24/7 factories: Download Without Reinitialization. Every optimized DB or FB can reserve extra spare bytes (default 100 bytes) in its memory layout ahead of time.',
              'When you activate the "Download without reinitialization" button on a DB/FB toolbar, TIA Portal locks all existing tags at their current memory addresses and places any newly added tags into the spare Memory Reserve. When you download, the CPU does NOT reinitialize a single existing variable—existing recipes, PID states, and machine step counters keep running untouched!',
            ],
            codeBlock: {
              language: 'text',
              title: 'Memory Reserve Workflow Inside TIA Portal (S7-1500 / S7-1200)',
              code: `1. BEFORE commissioning (or during planned downtime):
   DB/FB Properties -> Download without reinitialization
   [x] Memory reserve: 100 bytes (adjust to 256-512 bytes for big recipe DBs)
   -> Download once (initializes the reserve space).

2. LATER, on a live running 24/7 production line:
   Open DB / FB -> Click toolbar icon "Download without reinitialization" (green lock/arrow)
   -> Add new tags at the bottom (TIA highlights them in light blue = inside Memory Reserve)
   -> Compile & Download!
   -> Load Preview confirms: NO Reinitialization, NO CPU STOP!

3. AT NEXT SCHEDULED MAINTENANCE STOP:
   Snapshot actual values -> Copy snapshots to start values ->
   Deactivate "Download without reinitialization" (merges reserve cleanly back into main layout).`,
              caption:
                'Memory Reserve lets you append new variables to live DBs and FBs with zero data loss and zero downtime.',
            },
            callout: {
              variant: 'devBridge',
              title: 'Software Developer Bridge: Hot Schema Migration vs Table Drop',
              body: 'A standard DB Reinitialization is like running DROP TABLE + CREATE TABLE with seed defaults on a live production database. Taking a Snapshot + Copy to Start Values is like taking a pg_dump before migrating. Enabling Memory Reserve is like running an online non-blocking ALTER TABLE ADD COLUMN with zero lock and zero data wipe!',
            },
          },
          {
            heading: '4. Interactive Simulator: Online Download & DB Reinit Guard',
            paragraphs: [
              'Practice making real factory edits on a live S7-1500 CPU in the interactive simulator below. Test logic-only edits, recipe DB additions, hardware config changes, and Safety edits—and see firsthand what happens when you forget to Snapshot or enable Memory Reserve!',
            ],
            labId: 'online-download-sim',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 10.3
      // ---------------------------------------------------------------------
      {
        id: 'm10-l3',
        title: 'Live Monitoring, Watch Tables, Force Tables & Traces',
        duration: '40 min',
        summary:
          'Master TIA Portal’s four live diagnostic lenses: green vs dashed-blue power flow, the critical safety distinction between Watch Table Modify and Force Table locking, and built-in millisecond TIA Traces for catching phantom sensor glitches.',
        keyTakeaways: [
          'Solid green = TRUE power flow; dashed blue = FALSE; grey = block not being called or skipped by a JMP/IF branch!',
          'Modify writes once (and PLC code overwrites it next scan); Force locks peripheral I/O at the hardware layer and turns the yellow MAINT LED ON—NEVER walk away with an active Force!',
          'Human eyes and standard ~200 ms Watch Table polling miss 15–30 ms glitches—use TIA Traces to record every single 2 ms PLC scan cycle like an oscilloscope.',
        ],
        sections: [
          {
            heading: '1. Reading Live Monitoring Colors (LAD & SCL)',
            paragraphs: [
              'Clicking the Glasses icon ("Monitoring on/off") turns TIA Portal into a live X-ray of your PLC. In Ladder Logic, solid green lines indicate energized TRUE power flow, while dashed blue lines indicate FALSE (logic 0). However, beginners frequently get fooled by two subtle visual states:',
            ],
            bullets: [
              {
                label: 'Grey Networks / Grey SCL Lines (The "Not Executed" Trap)',
                detail:
                  'If a network stays dull grey with no green or blue highlighting, the block is NOT currently being called (for example, OB1 stopped calling FC_Conveyor, or a JMP / IF condition skipped that code path). Always verify the parent caller first!',
              },
              {
                label: 'Monitoring a Multi-Instance FB (Wrong Instance Trap)',
                detail:
                  'If FB_Motor is called 12 times (Motor_1 through Motor_12), opening FB_Motor and clicking Monitor shows an arbitrary call unless you specify the Call Environment! Right-click inside the editor → Call Environment → Change → select the exact Instance DB (e.g., DB_Conveyor.Motor_04).',
              },
              {
                label: 'Visual Refresh Rate Limit (~150–300 ms)',
                detail:
                  'TIA Portal communicates over TCP/IP with your laptop at ~5–10 frames per second, whereas an S7-1500 executes 200 to 1,000 scan cycles per second. A 20 ms pulse from a photoelectric sensor or a 1-scan P_TRIG edge will almost NEVER flash green on your screen!',
              },
            ],
          },
          {
            heading: '2. Watch Table "Modify" vs Force Table "Force" (Critical Safety Distinction)',
            paragraphs: [
              'Every factory controls engineer must know the razor-sharp technical and safety boundary between modifying a tag in a Watch Table and forcing an address in a Force Table. Confusing the two can damage machinery or leave a dangerous hidden override running for months.',
            ],
            table: {
              headers: ['Feature', 'Watch Table — Modify', 'Force Table — Force'],
              rows: [
                [
                  'Allowed Addresses',
                  'Any M-bit, DB tag, input, or output (process image)',
                  'ONLY peripheral I/O addresses (%I0.0:P, %Q0.0:P, %IW64:P) — NEVER DBs or M-bits',
                ],
                [
                  'How Long It Lasts',
                  'Written ONCE (or at a chosen scan trigger). Immediately overwritten on the very next scan if PLC logic writes to that tag!',
                  'LOCKED continuously by CPU firmware on every scan! Overrides physical field sensors and PLC output coils alike.',
                ],
                [
                  'CPU Front LED Indication',
                  'No special LED — CPU stays normal green RUN',
                  'Yellow MAINT LED turns solid ON (and FRCE indicator appears in TIA Portal & HMI)',
                ],
                [
                  'Survives Laptop Disconnect / Power Cycle?',
                  'No active lock remains after one-shot modify',
                  'YES! Active forces STAY LOCKED inside the CPU even after you unplug your laptop and go home!',
                ],
                [
                  'Safe Factory Use Case',
                  'Changing test setpoints, triggering manual test bits, incrementing counters during commissioning',
                  'Last-resort dry-run testing of a broken non-safety sensor during controlled troubleshooting—ALWAYS removed immediately!',
                ],
              ],
            },
            callout: {
              variant: 'safety',
              title: 'NEVER Leave a Force Active — And NEVER Force Safety Signals!',
              body: 'Leaving a forced input (like a tank low-level switch or jam photoeye) active after leaving the cabinet is a classic root cause of dry-running pumps, crushed parts, and fires. Before disconnecting from ANY PLC, ALWAYS open the Force Table and verify "Stop forcing" is greyed out and the CPU MAINT LED is OFF. Note also that F-CPU Fail-Safe I/O cannot be forced in RUN.',
            },
          },
          {
            heading: '3. TIA Traces — The Built-In Millisecond Oscilloscope',
            paragraphs: [
              'Suppose a high-speed rejection station randomly misses 1 bottle every 20 minutes, or a servo drive randomly trips on "Following Error" twice per shift. Watching a Watch Table with human eyes is useless because the glitch lasts 15 milliseconds—shorter than a single blink.',
              'TIA Portal’s Traces tool (under Project Tree → Traces → Add new trace) solves this completely. The S7-1500 records up to 16 signals directly inside its own high-speed RAM at the exact scan rate of OB1 (or a 1 ms OB30 cyclic interrupt), waits for your trigger condition (such as `bRejectFault = TRUE`), and freezes a pre-trigger + post-trigger waveform you can zoom down to the microsecond!',
            ],
            codeBlock: {
              language: 'text',
              title: 'Typical TIA Trace Configuration to Catch an Intermittent 20 ms Sensor Glitch',
              code: `Trace Name:       Trace_BottleReject_Glitch
Sampling Rate:    OB1 (every 1 cycle ~ 2.4 ms) — or OB30 (1 ms fixed)
Signals Recorded:
  1. "I_BottleTrigger_PE"     (Bool  - %I2.3)
  2. "Q_AirJet_Reject"        (Bool  - %Q4.1)
  3. "DB_Reject".iState       (Int   - State machine step)
  4. "DB_Reject".rLineSpeed   (Real  - Encoder mm/s)
  5. "DB_Alarms".bRejectMiss  (Bool  - Fault bit)

Trigger Mode:     Trigger on Tag -> "DB_Alarms".bRejectMiss = Rising Edge (0 -> 1)
Pre-trigger:      500 samples (~1.2 seconds BEFORE the fault happened!)
Post-trigger:     200 samples (~0.5 seconds AFTER the fault happened!)

Result: Leave the laptop disconnected if needed (store trace on CPU/SD card),
        come back when the fault happens, upload the trace, and see the exact
        18 ms double-bounce on I_BottleTrigger_PE right before the fault!`,
              caption:
                'With pre-trigger recording, TIA Traces acts like a flight black-box recorder showing what happened BEFORE the fault occurred.',
            },
            callout: {
              variant: 'devBridge',
              title: 'Software Developer Bridge: TIA Traces = Logic Analyzer / Saleae Built Into the CPU',
              body: 'If you have ever debugged an Arduino SPI bus or STM32 interrupt with a Saleae logic analyzer or oscilloscope, TIA Traces is the exact same superpower—except zero alligator clips are needed because the PLC records its own internal memory at deterministic cycle boundaries.',
            },
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 10.4
      // ---------------------------------------------------------------------
      {
        id: 'm10-l4',
        title: 'Diagnostics Buffer, CPU LEDs & Systematic Machine-Stopped Troubleshooting',
        duration: '45 min',
        summary:
          'When a production line stops at 2:00 AM and red LEDs are flashing, follow a calm, deterministic diagnostic workflow: decode CPU LEDs, read the Diagnostics Buffer in chronological order, jump straight to offending code with Open in Editor, and validate fixes in PLCSIM first.',
        keyTakeaways: [
          'Read the Diagnostics Buffer chronologically (oldest root-cause event first, NOT just the newest symptom at line 1!).',
          'Use "Open in Editor" inside a Diagnostics Buffer entry to jump straight to the exact offending SCL line or LAD network (like an Array out-of-bounds crash).',
          'Test risky logic fixes inside PLCSIM or PLCSIM Advanced before deploying them to a live production CPU.',
        ],
        sections: [
          {
            heading: '1. Decoding S7-1500 / S7-1200 Front CPU LEDs in 5 Seconds',
            paragraphs: [
              'Before even opening your laptop, walk up to the control cabinet and inspect the three status LEDs on the front face of the S7-1500 (or S7-1200) CPU. They immediately tell you whether the machine is stopped by software logic, a hardware/PROFINET fault, or a fatal CPU crash.',
            ],
            table: {
              headers: ['RUN/STOP', 'ERROR', 'MAINT', 'Instant Field Diagnosis'],
              rows: [
                [
                  'Solid Green',
                  'OFF',
                  'OFF',
                  'CPU is healthy and executing OB1. If the machine is stopped, it is a normal process interlock, missing sensor, HMI stop, or safety gate open—NOT a PLC crash.',
                ],
                [
                  'Solid Green',
                  'Flashing Red',
                  'OFF',
                  'CPU is STILL running, but a diagnostic error exists (most commonly a dropped PROFINET station / ET 200SP, broken 4–20 mA wire, or missing 24V sensor supply on an I/O card).',
                ],
                [
                  'Solid Green',
                  'OFF',
                  'Solid Yellow',
                  'Maintenance demanded OR an active Force Table is locking I/O! Check Force Table and Diagnostics Buffer immediately.',
                ],
                [
                  'Solid Yellow',
                  'Flashing Red',
                  'OFF',
                  'CPU went to STOP due to a fatal unhandled error! Classic causes: Array out-of-bounds without OB121, Cycle Time Watchdog exceeded (infinite loop), or missing memory card.',
                ],
                [
                  'Flashing Yellow/Green',
                  'OFF',
                  'OFF',
                  'CPU is currently in STARTUP (executing OB100) or waiting for a download/restart to complete.',
                ],
              ],
            },
          },
          {
            heading: '2. Reading the Diagnostics Buffer Like a Detective',
            paragraphs: [
              'The Diagnostics Buffer (Online & Diagnostics → Diagnostics Buffer) is the CPU’s non-volatile flight recorder, storing hundreds of millisecond-timestamped events even across power loss. Every line marks whether an event is Incoming (fault appeared) or Outgoing (fault cleared).',
              'Newcomers make one classic mistake: they only read Event #1 at the very top of the list. Often Event #1 is just "CPU transitioned from RUN to STOP", while the TRUE root cause sits 3–5 rows below it (for example, Event #4: "Area length error in FB_RecipeSort, Line 42, index = 51 outside Array[0..49]"). Always trace downward to the FIRST incoming fault in the burst!',
            ],
            bullets: [
              {
                label: 'Area Length Error / Programming Error (OB121)',
                detail:
                  'Equivalent to a C/C++ array index out-of-bounds segfault. In an S7-1500, indexing `arrSteps[i]` where `i = -1` or `i = 100` (when array size is 0..99) triggers a programming error. Click "Open in Editor" at the bottom of the Diagnostics Buffer to jump directly to the exact line!',
              },
              {
                label: 'I/O Station Failure / Rack Failure (OB86)',
                detail:
                  'A PROFINET IO device (ET 200SP, SINAMICS drive, Festo valve block) lost communication. The buffer lists the exact Hardware Identifier (HW_ID) and Device Name—check 24V power and the green Ethernet patch cable at that exact station.',
              },
              {
                label: 'Maximum Cycle Time Exceeded (OB80 / Watchdog)',
                detail:
                  'OB1 took longer than the configured watchdog limit (default 150 ms). Almost always caused by a broken `WHILE` or `REPEAT` loop in SCL whose exit condition never became TRUE. On the second consecutive overrun, the CPU halts to STOP to protect the machine.',
              },
              {
                label: 'Hardware / Channel Diagnostic Interrupt (OB82)',
                detail:
                  'An intelligent analog or digital module detected wire break (< 3.6 mA on 4–20 mA), short-circuit to ground, or missing load voltage L+ on a specific channel.',
              },
            ],
            callout: {
              variant: 'script',
              title: 'The 5-Minute "Machine Stopped" Field Checklist',
              body: 'Follow this exact order every time an operator calls you to a downed line:',
              bullets: [
                '1. Talk to the operator FIRST: What happened right before it stopped? Any jams, product changeover, or strange sounds?',
                '2. Check HMI Active Alarms & Safety Gates: 70% of stops are an unlatched E-Stop, light curtain break, tripped breaker, or air pressure drop.',
                '3. Check Cabinet CPU LEDs & I/O Module LEDs: Is CPU green RUN or yellow STOP? Any red SF/BF LEDs on ET 200SP or drives?',
                '4. Go Online (Read-Only) → Diagnostics Buffer: Export buffer as .txt if complex, trace back to the FIRST incoming fault.',
                '5. Trace Backward from Output to Interlock: Use Cross-Reference (F11) on the stalled actuator or state-machine transition to find the exact FALSE condition.',
              ],
            },
          },
          {
            heading: '3. Validating Fixes Safely in PLCSIM / PLCSIM Advanced',
            paragraphs: [
              'Never debug tricky SCL loops, new state-machine transitions, or recipe logic directly on a live machine carrying expensive tooling or glass vials. TIA Portal includes S7-PLCSIM (for standard simulation) and S7-PLCSIM Advanced (for full virtual Ethernet TCP/IP, OPC-UA, Web Server, and multi-PLC / Factory I/O testing).',
              'Simply click "Start simulation" on your PLC project, test every edge case (including invalid array indices, emergency stops mid-cycle, and power-loss restarts), verify zero entries in the simulated Diagnostics Buffer, and ONLY THEN schedule your controlled online download on the real factory floor.',
            ],
          },
          {
            heading: '4. Interactive Lab: Diagnostics Buffer & CPU LED Decoder',
            paragraphs: [
              'Step into a live night-shift breakdown in the interactive Diagnostics Decoder below. Inspect CPU front-panel LEDs, read real S7-1500 Diagnostics Buffer entries, identify the true root cause, and choose the safest recovery action.',
            ],
            labId: 'diagnostics-decoder',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm10-q1',
        moduleId: 'm10',
        scenario:
          'You plug your laptop into a live packaging line’s PROFINET switch to inspect a sensor fault. Before plugging in, you forgot to check your Ethernet adapter, which still has static IP 192.168.0.10 from another project—the exact IP of the main conveyor SINAMICS drive.',
        question: 'What is the most likely immediate consequence, and how should you always prevent it?',
        options: [
          'TIA Portal automatically reassigns the drive IP so nothing happens.',
          'An IP address conflict can disrupt PROFINET/HMI traffic or trip the drive; always check the offline device IP map first and assign an unused high static IP (e.g., .250) on the subnet.',
          'The PLC switches to DHCP mode and reboots cleanly.',
          'Only your laptop loses Wi-Fi; industrial Ethernet ignores duplicate IPs.',
        ],
        correctIndex: 1,
        explanation:
          'Duplicate IP addresses on a live industrial network cause ARP conflicts that can drop HMI panels, drives, or engineering connections. Always review the offline IP list first and set your dedicated commissioning adapter to an unused static IP.',
      },
      {
        id: 'm10-q2',
        moduleId: 'm10',
        scenario:
          'You go online with an S7-1500 and notice FB_Filler shows a half-blue / half-orange circle in the Project Tree.',
        question: 'What does this icon indicate, and what is your mandatory next step?',
        options: [
          'The block is identical online and offline, so you can download immediately.',
          'The block is read-only and cannot be monitored.',
          'Offline and online versions of FB_Filler differ; run Offline/Online Quick Compare (and archive a .zap backup) before deciding whether to merge or download.',
          'The CPU is in STOP mode and needs a memory reset.',
        ],
        correctIndex: 2,
        explanation:
          'Half-blue / half-orange means the offline block and the online block in the CPU do not match. Downloading blindly could wipe out a previous engineer’s critical field fix. Always run Compare first and archive a dated .zap backup.',
      },
      {
        id: 'm10-q3',
        moduleId: 'm10',
        scenario:
          'You add one new Bool tag to DB_Recipes (which does NOT have Memory Reserve enabled) on a running bottling line. During Download, TIA Portal’s Load Preview shows Action: "Reinitialize" for DB_Recipes.',
        question: 'What happens if you click Load immediately without taking a Snapshot?',
        options: [
          'The CPU goes to STOP and refuses to restart.',
          'Only the new Bool tag is initialized to FALSE; existing recipes stay untouched.',
          'TIA Portal automatically preserves all retentive tags without needing a Snapshot.',
          'The CPU stays in RUN, but ALL live actual values in DB_Recipes (setpoints, offsets, counts) are wiped back to their offline Start Values!',
        ],
        correctIndex: 3,
        explanation:
          'DB Reinitialization is the #1 factory trap: the CPU remains in green RUN mode, yet every live value in the reinitialized DB is overwritten by the offline Start Values. Always take a Snapshot of actual values → Copy snapshots to start values first (or use Memory Reserve).',
      },
      {
        id: 'm10-q4',
        moduleId: 'm10',
        question:
          'Which of the following changes will ALWAYS force an S7-1500 CPU to transition to STOP during Download?',
        options: [
          'Modifying the Hardware Configuration (e.g., adding an ET 200SP module) or editing any Fail-Safe Yellow F-Block',
          'Adding a new temporary Bool variable inside an existing standard FB',
          'Changing a TON timer preset inside FC_Conveyor from T#2s to T#3s',
          'Adding a new Global DB and reading it inside OB1',
        ],
        correctIndex: 0,
        explanation:
          'Hardware Configuration edits and Safety F-program modifications physically require the CPU to stop so hardware mapping or fail-safe CRC validation can restart cleanly. Standard logic edits download seamlessly in RUN.',
      },
      {
        id: 'm10-q5',
        moduleId: 'm10',
        scenario:
          'While troubleshooting a stuck conveyor, a junior technician uses the Force Table to force %I1.2:P (Jam Photoeye) to TRUE so the line runs, then closes TIA Portal and unplugs their laptop at shift change.',
        question: 'What happens to that forced input after the laptop is unplugged?',
        options: [
          'The force automatically cancels as soon as TIA Portal closes.',
          'The force remains actively locked inside the CPU (with the yellow MAINT LED lit), hiding real bottle jams indefinitely until someone explicitly stops forcing!',
          'The PLC overwrites the force on the next OB1 scan.',
          'The CPU enters STOP mode after 60 seconds without a laptop.',
        ],
        correctIndex: 1,
        explanation:
          'Unlike a one-shot Watch Table Modify, a Force Table entry stays locked inside the PLC firmware even after disconnecting the laptop or cycling power—leaving the yellow MAINT LED ON. Always stop forcing before walking away!',
      },
      {
        id: 'm10-q6',
        moduleId: 'm10',
        scenario:
          'A high-speed capper misses 1 cap every 15 minutes. You monitor the cap-presence photoeye in a Watch Table, and it always looks solidly TRUE even when a miss happens.',
        question: 'Which TIA Portal tool is specifically built to capture a 15 ms intermittent sensor dropout?',
        options: [
          'Hardware Configuration Online View',
          'Increasing the Watch Table refresh rate to 5 seconds',
          'TIA Traces configured at OB1 (or 1 ms OB30) sampling with a rising-edge trigger on the Cap Miss fault bit and pre-trigger samples',
          'Force Table with simultaneous modification',
        ],
        correctIndex: 2,
        explanation:
          'Standard Watch Table monitoring updates only every ~200 ms over TCP/IP and misses brief pulses. TIA Traces records tags directly inside CPU RAM on every single scan cycle (1–5 ms) with pre-trigger history so you can see the exact glitch before the fault.',
      },
      {
        id: 'm10-q7',
        moduleId: 'm10',
        scenario:
          'An S7-1500 suddenly drops to Solid Yellow (STOP) + Flashing Red (ERROR). Event #1 in the Diagnostics Buffer says "CPU changed from RUN to STOP". Event #3 says "Area length error when reading DB25 in FB_Palletizer, Line 88".',
        question: 'What caused the crash, and what is the fastest way to locate the bug?',
        options: [
          'An out-of-bounds array index or invalid pointer read on Line 88 of FB_Palletizer (with no OB121 error handler); click "Open in Editor" on Event #3 to jump straight to Line 88 and add bounds checking.',
          'A broken PROFINET cable; replace the Ethernet switch.',
          'A Force Table entry was left active; clear the Force Table.',
          'The SIMATIC Memory Card is full; format the card.',
        ],
        correctIndex: 0,
        explanation:
          'Area length error is the PLC equivalent of an array out-of-bounds memory violation. Always read downward past the generic "RUN to STOP" symptom to the root-cause event, then use "Open in Editor" to jump directly to the offending line.',
      },
    ],
  },

  // =========================================================================
  // MODULE 11 — WinCC HMI & SINAMICS Drives Integration
  // =========================================================================
  {
    id: 'm11',
    number: 11,
    shortTitle: 'HMI & SINAMICS Drives',
    title: 'WinCC HMI & SINAMICS Drives Integration',
    subtitle:
      'Build clean PLC-to-WinCC interfaces, avoid stuck HMI buttons and the infamous Alarm Word byte-swap trap, and command SINAMICS G120/S120 drives and servo axes over PROFINET.',
    estimatedTime: '2 hrs',
    heroImage: './images/m11-hmi-drives.jpg',
    heroCaption:
      'WinCC operator panel communicating over PROFINET with S7-1500 and SINAMICS variable frequency drives',
    theme: {
      name: 'Warm Copper',
      hex: '#D97706',
      hexDark: '#B45309',
      bgSoft: '#FFFBEB',
      bgSoftDark: '#451A03',
      border: '#FDE68A',
      borderDark: '#92400E',
      text: '#B45309',
      textDark: '#FBBF24',
      badgeBg: '#FEF3C7',
      gradient: 'from-amber-600 to-orange-600',
      ring: 'ring-amber-600/30',
    },
    skillsGained: [
      'Dedicated DB_HMI Interface Architecture',
      'Safe HMI Button Handshakes (No Stuck Jog!)',
      'WinCC Faceplates Bound to PLC UDTs',
      'Siemens Alarm Word Byte-Swap Mastery',
      'SINAMICS Telegram 1 (STW1 047E -> 047F)',
      'SINA_SPEED & TO_PositioningAxis Basics',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // LESSON 11.1
      // ---------------------------------------------------------------------
      {
        id: 'm11-l1',
        title: 'WinCC Comfort / Unified HMI Essentials',
        duration: '35 min',
        summary:
          'Design rock-solid communication between your S7 PLC and WinCC Comfort or WinCC Unified panels using dedicated DB_HMI structs, comm-drop-safe button handshakes, reusable UDT-bound Faceplates, and role-based user recipes.',
        keyTakeaways: [
          'NEVER bind HMI buttons or displays directly to physical %I/%Q addresses or internal FB Instance DBs—always route through a clean DB_HMI interface.',
          'Avoid relying purely on SetBitWhileKeyPressed for hazardous jog buttons without a comms watchdog; prefer PLC-reset handshake bits.',
          'WinCC Faceplates bound to PLC UDTs work exactly like reusable Flutter Widgets or React Components driven by a typed data model.',
        ],
        sections: [
          {
            heading: '1. The Golden Architecture: Dedicated DB_HMI Interface',
            paragraphs: [
              'When an HMI panel (WinCC Comfort TP700/TP1200 or next-gen WinCC Unified MTP1200) communicates with an S7-1500 over PROFINET, it polls HMI tags asynchronously in the background—completely decoupled from your OB1 scan cycle. If a junior engineer links HMI buttons directly to `%Q0.4`, `%M10.2`, or private static tags scattered across 20 Instance DBs, the project becomes unmaintainable and fragile.',
              'Factory-grade projects place EVERY HMI-visible tag inside one clean, structured Global Data Block named `DB_HMI` divided into four logical UDTs: `Cmd` (buttons from HMI to PLC), `Stat` (read-only indicators/values from PLC to HMI), `Param` (operator setpoints/recipes), and `Alarm` (discrete alarm words).',
            ],
            codeBlock: {
              language: 'scl',
              title: 'Safe PLC-Reset Handshake Pattern Inside OB1 / FC_HMI_Commands',
              code: `// HMI Button Press event ONLY sets DB_HMI.Cmd.bStartCycle := TRUE
// The PLC consumes the rising edge and ALWAYS resets the bit cleanly!

IF "DB_HMI".Cmd.bStartCycle THEN
    IF "DB_Machine".Stat.bReadyToStart AND NOT "DB_Alarms".bAnyCriticalFault THEN
        "DB_Machine".bAutoRunReq := TRUE;
    END_IF;
    // PLC immediately clears command bit so it can NEVER get stuck TRUE!
    "DB_HMI".Cmd.bStartCycle := FALSE;
END_IF;

// For Hold-to-Jog buttons, ALWAYS supervise with an HMI Life-Bit Watchdog!
IF NOT "DB_HMI".Stat.bHmiCommsHealthy THEN
    "DB_HMI".Cmd.bJogConveyorFwd := FALSE;
    "DB_HMI".Cmd.bJogConveyorRev := FALSE;
END_IF;`,
              caption:
                'Letting the PLC clear command bits prevents phantom double-triggers and eliminates stuck-button disasters if the HMI disconnects.',
            },
            callout: {
              variant: 'warning',
              title: 'The "Stuck HMI Button" Disaster (SetBitWhileKeyPressed Trap)',
              body: 'Suppose an operator holds a touchscreen "Jog Conveyor" button configured with Press → SetBit and Release → ResetBit (SetBitWhileKeyPressed). Mid-press, someone kicks the HMI Ethernet cable or the touchscreen freezes. The Release event NEVER reaches the PLC—so the jog bit stays TRUE forever and the conveyor runs away! Always pair hold-to-jog buttons with an HMI Area Pointer / Life-Bit heartbeat watchdog that zeroes all HMI command bits within 1 second of comms loss.',
            },
          },
          {
            heading: '2. Faceplates + PLC UDTs (Reusable Industrial UI Components)',
            paragraphs: [
              'If your plant has 18 motorized valves or 12 conveyors, you should NEVER draw 18 separate motor popup screens and manually wire 200 tags one by one. Instead, create ONE PLC UDT (`UDT_Motor_HMI`) and ONE WinCC Faceplate (`FP_MotorPopup`) linked directly to that UDT.',
              'When you drop `FP_MotorPopup` onto an overview screen, you bind just ONE interface property (`DB_HMI.Motor[4]`). All status colors, RPM gauges, fault badges, and Start/Stop/Reset buttons wire up automatically—and editing the Faceplate updates all 18 motors simultaneously!',
            ],
            callout: {
              variant: 'devBridge',
              title: 'Software Developer Bridge: WinCC Faceplate + UDT = Flutter Widget + Data Model',
              body: 'If you have built apps in Flutter, React, or Vue, you already understand WinCC Faceplates! Your PLC `UDT_Valve_HMI` is the TypeScript interface / Dart model class, `FP_Valve` is the reusable Stateless/Stateful Widget, and `DB_HMI.Valves[i]` is the single `props` object passed into each component instance.',
            },
          },
          {
            heading: '3. User Administration & Recipes / Parameter Sets',
            paragraphs: [
              'Real factory panels must protect critical parameters from accidental edits while keeping day-to-day operation effortless:',
            ],
            bullets: [
              {
                label: 'Role-Based User Administration',
                detail:
                  'Configure distinct authorization levels: Operator (Start/Stop, select approved recipe, acknowledge alarms), Maintenance (Manual jog, I/O diagnostics, sensor teach), Engineer/Admin (PID tuning, calibration offsets, user management). Enable auto-logout (e.g., 10 min) so an Engineer session is never left open.',
              },
              {
                label: 'Recipes (WinCC Comfort) / Parameter Sets (WinCC Unified)',
                detail:
                  'Store named product profiles (e.g., "Vial_10ml", "Vial_50ml") containing fill volume, conveyor speed, and rejection delay. Operators select a SKU by name and press Load—sending the entire validated UDT atomically into `DB_ActiveRecipe` with handshake confirmation.',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 11.2
      // ---------------------------------------------------------------------
      {
        id: 'm11-l2',
        title: 'HMI Alarms, Byte-Swap Trap & Diagnostics Views',
        duration: '35 min',
        summary:
          'Configure crystal-clear Discrete Alarms, conquer the infamous Siemens HMI Alarm Word Byte-Swap that trips up almost every engineer once, leverage S7-1500 Program_Alarm, and embed live System Diagnostics right on the touchscreen.',
        keyTakeaways: [
          'In non-optimized S7 Alarm Words (Big-Endian), HMI Trigger Bit 0 maps to Byte 1 Bit 0 (DBX1.0), and HMI Trigger Bit 8 maps to Byte 0 Bit 0 (DBX0.0)!',
          'Never skip the System Diagnostics Control on your HMI—it lets technicians spot broken PROFINET racks without calling a PLC engineer.',
          'S7-1500 Program_Alarm generates PLC-timestamped alarms with dynamic values (like exact fault temperature) synced automatically to WinCC.',
        ],
        sections: [
          {
            heading: '1. The Infamous Siemens HMI Alarm Word Byte-Swap Trap',
            paragraphs: [
              'Traditional WinCC Comfort / Basic Discrete Alarms do not trigger from individual standalone Booleans—for communication efficiency, WinCC polls 16-bit `Word` (or `Array[0..N] of Word`) trigger tags from `DB_Alarms`, and each alarm specifies a Trigger Bit from `0` to `15`.',
              'Here is the trap that bites EVERY Siemens beginner on their first commissioning day: Siemens S7 PLCs store multi-byte words in **Big-Endian** order (High Byte at the lower address `DBB0`, Low Byte at the higher address `DBB1`), whereas WinCC counts Trigger Bits `0..15` starting from the Least Significant Bit (Bit 0 of the Low Byte = `DBX1.0`)!',
            ],
            table: {
              headers: ['PLC Symbolic / Byte Address (Word 0 = DBW0)', 'Byte Role in Big-Endian S7', 'Actual WinCC HMI Trigger Bit!'],
              rows: [
                ['DB10.DBX1.0  (Low Byte, Bit 0)', 'Least Significant Bit (LSB = 2⁰)', 'HMI Trigger Bit 0'],
                ['DB10.DBX1.7  (Low Byte, Bit 7)', 'Bit 7 (2⁷)', 'HMI Trigger Bit 7'],
                ['DB10.DBX0.0  (High Byte, Bit 0)', 'Bit 8 (2⁸)', 'HMI Trigger Bit 8'],
                ['DB10.DBX0.7  (High Byte, Bit 7)', 'Most Significant Bit (MSB = 2¹⁵)', 'HMI Trigger Bit 15'],
              ],
            },
            callout: {
              variant: 'example',
              title: 'Real Shop-Floor Symptom of the Byte-Swap Bug',
              body: 'You wire `DB_Alarms.bEStopPressed` to the very first bit of your non-optimized Alarm DB (`DB10.DBX0.0`), and in WinCC you configure Alarm #1 ("Emergency Stop Pressed!") on Trigger Word 0, Bit 0. You press the E-Stop—and the HMI displays Alarm #9 ("Conveyor Oil Low") instead! Because `DBX0.0` is actually HMI Trigger Bit 8, NOT Bit 0.',
            },
            codeBlock: {
              language: 'scl',
              title: 'Clean Modern Fix in S7-1500 / S7-1200: Use GATHER or Array[0..15] of Bool + Explicit Mapping',
              code: `// Best practice in Optimized DBs (S7-1500/1200):
// Keep readable symbolic Booleans in a struct/array, then pack cleanly into a Word
// using GATHER (or slice access .%X0 .. .%X15) so bit indices ALWAYS match WinCC 1-to-1!

"DB_Alarms".wAlarmWord0.%X0  := "DB_Alarms".Bits.bEStopActive;      // -> HMI Bit 0
"DB_Alarms".wAlarmWord0.%X1  := "DB_Alarms".Bits.bLightCurtainTrip; // -> HMI Bit 1
"DB_Alarms".wAlarmWord0.%X2  := "DB_Alarms".Bits.bAirPressureLow;   // -> HMI Bit 2
"DB_Alarms".wAlarmWord0.%X8  := "DB_Alarms".Bits.bDrive1Fault;      // -> HMI Bit 8
// Slice access .%X0 ALWAYS targets the mathematical LSB (Bit 0) regardless of endianness!`,
              caption:
                'Using slice access (wAlarmWord0.%X0 .. .%X15) or the GATHER instruction completely eliminates endianness confusion between S7 and WinCC!',
            },
          },
          {
            heading: '2. Program_Alarm & Built-In System Diagnostics View',
            paragraphs: [
              'On S7-1500 systems, Siemens offers two huge quality-of-life upgrades over manual bit-packed alarm words:',
            ],
            bullets: [
              {
                label: 'Program_Alarm (PLC-Driven Alarms)',
                detail:
                  'Instead of maintaining twin Excel lists in the PLC and HMI, you call `Program_Alarm` inside a reusable FB (e.g., `FB_Motor`). The PLC itself timestamps the fault to 1 ms accuracy, embeds live associated values (such as `"Motor 04 Overtemp: 94.2 °C"`), and pushes it automatically to all connected WinCC panels and the PLC Web Server.',
              },
              {
                label: 'HMI System Diagnostics Control (Zero-Code Superpower)',
                detail:
                  'Drag the ready-made "System Diagnostics View" object onto your HMI Diagnostics screen. With ZERO PLC code required, it displays the live hardware tree of your S7-1500, every ET 200SP rack, every SINAMICS drive, and the full PLC Diagnostics Buffer directly on the operator touchscreen!',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 11.3
      // ---------------------------------------------------------------------
      {
        id: 'm11-l3',
        title: 'SINAMICS G120 / S120 Drives Over PROFINET',
        duration: '50 min',
        summary:
          'Command industrial motors and servos cleanly over PROFINET using Startdrive, decode Standard Telegram 1 and the famous 16#047E → 16#047F control sequence, scale speed setpoints (0–16384), and understand SINA_SPEED and TO_PositioningAxis.',
        keyTakeaways: [
          'Standard Telegram 1 sends two 16-bit words (PZD1 = Control Word STW1, PZD2 = Speed Setpoint NSOLL_A) and receives two words back (ZSW1 + NIST_A).',
          'To start a SINAMICS drive safely: send 16#047E (Ready/Enable) first, then transition Bit 0 to 16#047F (Run); pulse Bit 7 (16#04FE) to acknowledge faults.',
          'Speed setpoint 16#4000 (16384 decimal) equals 100.0% of the drive reference speed parameter p2000; negative values (e.g., -8192) run in reverse at 50%.',
        ],
        sections: [
          {
            heading: '1. Startdrive & Standard Telegram 1 (STW1 / ZSW1)',
            paragraphs: [
              'Gone are the days of wiring separate 24V Start/Stop relays, 0–10V analog speed wires, and fault contacts to every variable frequency drive (VFD). With **SINAMICS Startdrive** integrated inside TIA Portal, you drop a SINAMICS G120 (induction conveyor/pump drive) or S120/S210 (high-dynamic servo) onto the PROFINET network, assign its PROFINET Device Name, and exchange deterministic cyclic process data (**PZD Telegrams**) every 2–4 ms over a single green Ethernet cable.',
              'The workhorse of speed-controlled factories is **Standard Telegram 1 (PZD 2/2)**: 2 Words sent from PLC → Drive, and 2 Words returned from Drive → PLC.',
            ],
            table: {
              headers: ['Word', 'Direction', 'Name', 'Purpose & Scaling'],
              rows: [
                [
                  'PZD 1',
                  'PLC → Drive',
                  'STW1 (Control Word 1)',
                  '16 command bits: ON/OFF1 (Bit 0), Coast OFF2 (Bit 1), Fast Stop OFF3 (Bit 2), Enable Ops (Bit 3), Ramp Enables (Bits 4–6), Fault Ack (Bit 7), PLC Control Bit 10 (MUST be 1!)',
                ],
                [
                  'PZD 2',
                  'PLC → Drive',
                  'NSOLL_A (Speed Setpoint)',
                  '16-bit signed Int: 0 = 0%, +16384 (16#4000) = +100% of p2000 reference RPM; -16384 = -100% reverse; max range up to ±32767 (±200%)',
                ],
                [
                  'PZD 1',
                  'Drive → PLC',
                  'ZSW1 (Status Word 1)',
                  '16 status bits: Ready to Switch On (Bit 0), Ready (Bit 1), Operation Enabled/Running (Bit 2), Fault Present (Bit 3), Warning (Bit 7), Speed Reached (Bit 10)',
                ],
                [
                  'PZD 2',
                  'Drive → PLC',
                  'NIST_A (Actual Speed)',
                  '16-bit signed Int: +16384 = +100% of p2000 actual motor RPM feedback',
                ],
              ],
            },
          },
          {
            heading: '2. The Famous Hex Sequence: 16#047E → 16#047F (and 16#04FE)',
            paragraphs: [
              'Every experienced Siemens controls engineer has three hexadecimal numbers burned into memory: **`16#047E`**, **`16#047F`**, and **`16#04FE`**. Why does the drive refuse to start if you send `16#047F` immediately on power-up? Because PROFIdrive safety rules require a **rising edge on Bit 0 (OFF1)** while Bits 1, 2, 3, 4, 5, 6, and Bit 10 ("Control by PLC") are already TRUE!',
              'Notice what `16#047E` actually is in binary: `0000 0100 0111 1110`. Bit 10 is `1` (PLC has control—if Bit 10 is 0, the drive ignores the entire telegram!), Bits 1–6 are all `1` (OFF2/OFF3 released, ramp generator enabled), and Bit 0 is `0` (standby). Flipping Bit 0 to `1` yields `16#047F` (RUN). Pulsing Bit 7 to `1` while stopped yields `16#04FE` (Fault Acknowledge).',
            ],
            codeBlock: {
              language: 'scl',
              title: 'Calling Siemens SINA_SPEED (DriveLib) vs Raw Telegram 1 Speed Scaling',
              code: `// Option A (Recommended): Official Siemens DriveLib SINA_SPEED FB
#instConveyorDrive(
    EnableAxis  := "DB_Line".bConveyorRun AND "DB_Safety".bSafeTorqueOk,
    AckError    := "DB_HMI".Cmd.bResetFaults,
    SpeedSp     := "DB_Recipe".rConveyorRPM,  // Real RPM directly (e.g. 950.0)
    RefSpeed    := 1500.0,                    // Must match drive parameter p2000!
    ConfigAxis  := 16#003F,                   // OFF2=1, OFF3=1, Ramp enables
    HWIDSTW     := "Local~G120_Conv1~Standard_telegram_1",
    HWIDZSW     := "Local~G120_Conv1~Standard_telegram_1",
    AxisEnabled => "DB_HMI".Stat.bConvRunning,
    ActVelocity => "DB_HMI".Stat.rConvActualRPM,
    Error       => "DB_Alarms".Bits.bConvDriveFault,
    Status      => #wDriveStatus
);

// Option B (Understanding what SINA_SPEED computes under the hood):
// Raw PZD2 Setpoint = INT_TO_WORD(REAL_TO_INT((rTargetRPM / 1500.0) * 16384.0));
// Example: 750 RPM / 1500 RPM * 16384 = 8192 (16#2000 = 50% speed)`,
              caption:
                'SINA_SPEED handles the 16#047E -> 16#047F handshake and 16384 scaling cleanly—yet knowing the raw hex words lets you diagnose any drive in 10 seconds in a Watch Table!',
            },
            callout: {
              variant: 'tip',
              title: 'Quick Field Diagnostic: Why Won’t My SINAMICS Drive Start?',
              body: 'Open your Watch Table and check STW1 and ZSW1 in Hex. If Bit 10 of STW1 is 0 (e.g., you sent 16#007F instead of 16#047F), the drive ignores your PLC completely! If ZSW1 Bit 3 = 1, a drive fault is active (acknowledge with 16#04FE). If ZSW1 Bit 6 = 1 ("Switching on inhibited"), Bit 0 was already 1 at power-up—drop STW1 back to 16#047E for one scan before commanding 16#047F.',
            },
          },
          {
            heading: '3. Beyond Speed Control: Servo Positioning with Technology Objects',
            paragraphs: [
              'When your factory line moves from simple conveyors (G120 speed control) to high-precision pick-and-place, bottling starwheels, or servo camming (SINAMICS S120 / S210 over PROFINET IRT with Telegram 105), you do NOT write raw PZD control words by hand. Instead, you add a **Technology Object (`TO_PositioningAxis` or `TO_SynchronousAxis`)** in TIA Portal and command it with standardized PLCopen Motion Control blocks:',
            ],
            cards: [
              {
                title: 'MC_Power & MC_Reset',
                badge: 'Enable & Clear',
                metric: 'Axis Ready',
                points: [
                  'MC_Power enables the servo power stage and holds standstill torque',
                  'MC_Reset clears Technology Object & drive faults after E-Stop recovery',
                  'Check Status = TRUE before issuing any motion command',
                ],
              },
              {
                title: 'MC_Home',
                badge: 'Zero Reference',
                metric: 'Known Position',
                points: [
                  'Establishes mechanical zero (0.0 mm) via home switch or absolute encoder adjustment',
                  'Must complete (StatusWord.Homed = TRUE) before absolute moves',
                  'Supports passive, active, and absolute encoder calibration modes',
                ],
              },
              {
                title: 'MC_MoveAbsolute / Velocity',
                badge: 'Precision Motion',
                metric: '±0.01 mm',
                points: [
                  'Commands exact engineering units (mm, degrees) with smooth S-curve jerk limiting',
                  'Supports MC_MoveRelative for indexing conveyors & rotary tables',
                  'Built-in software limit switches prevent mechanical end-stop crashes',
                ],
              },
            ],
          },
          {
            heading: '4. Interactive Lab: WinCC Alarm Byte-Swap & SINAMICS Telegram 1 Lab',
            paragraphs: [
              'Hands-on time! Use the dual simulator below to test both the Siemens HMI Alarm Word Byte-Swap (seeing which HMI alarm lights up for each PLC bit) and live SINAMICS Telegram 1 drive control (`16#047E → 16#047F → 16#04FE` + `0–16384` RPM scaling).',
            ],
            labId: 'hmi-drive-lab',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm11-q1',
        moduleId: 'm11',
        scenario:
          'An operator holds a "Jog Filler Turret" button on a WinCC panel programmed with Press → SetBit and Release → ResetBit. While their finger is on the screen, a forklift snags the HMI Ethernet cable.',
        question: 'Why is this design hazardous, and what is the proper industrial pattern?',
        options: [
          'The Release event never reaches the PLC, leaving the jog bit latched TRUE indefinitely; always supervise hold-to-jog HMI bits with a PLC comms life-bit watchdog and use PLC-reset handshake bits for momentary commands.',
          'WinCC automatically sends a Release packet over Wi-Fi, so there is no risk.',
          'The PLC stops OB1 automatically whenever an HMI disconnects.',
          'You should bind the HMI button directly to %Q0.0 instead of a DB tag.',
        ],
        correctIndex: 0,
        explanation:
          'Because HMI tags are written asynchronously, losing comms mid-press leaves a SetBitWhileKeyPressed tag stuck TRUE inside the PLC! Always monitor an HMI heartbeat/life-bit in the PLC and force all HMI jog/command bits FALSE on comms timeout.',
      },
      {
        id: 'm11-q2',
        moduleId: 'm11',
        question:
          'What is the main engineering benefit of combining a WinCC Faceplate with a PLC UDT (`UDT_Motor_HMI`)?',
        options: [
          'It allows the HMI to bypass PROFINET and talk directly to motor windings.',
          'It removes the need to compile the PLC project.',
          'It creates one reusable, strongly typed UI widget bound to a single struct tag—updating the Faceplate updates all motor popups consistently and eliminates hundreds of manual tag links.',
          'It disables User Administration passwords on all screens.',
        ],
        correctIndex: 2,
        explanation:
          'Just like reusable Flutter Widgets or React Components, a Faceplate + UDT lets you build one tested graphic component and instantiate it across dozens of valves, pumps, or motors with a single UDT tag binding.',
      },
      {
        id: 'm11-q3',
        moduleId: 'm11',
        scenario:
          'In a non-optimized `DB_Alarms` (Word 0 = `DB10.DBW0`), your PLC sets `DB10.DBX0.0 := TRUE` for "E-Stop Pressed". However, WinCC pops up the alarm configured on Trigger Bit 8 instead of Trigger Bit 0.',
        question: 'Why did Trigger Bit 8 activate instead of Trigger Bit 0?',
        options: [
          'The HMI Ethernet cable is wired backwards.',
          'Siemens S7 stores 16-bit Words in Big-Endian order (High Byte = DBB0, Low Byte = DBB1), so HMI Trigger Bit 0 maps to DBX1.0 and DBX0.0 maps to HMI Trigger Bit 8!',
          'WinCC skips Bits 0–7 because they are reserved for system alarms.',
          'DB10 must be renamed to DB1 for Bit 0 to work.',
        ],
        correctIndex: 1,
        explanation:
          'This is the classic Siemens HMI Alarm Word Byte-Swap: in a Big-Endian 16-bit word, the LSB (HMI Bit 0) lives at the higher byte address (`DBX1.0`), while `DBX0.0` is Bit 8. Using optimized Words with slice access (`.%X0`..`.%X15`) eliminates this trap cleanly.',
      },
      {
        id: 'm11-q4',
        moduleId: 'm11',
        question:
          'Which WinCC object lets maintenance technicians view live S7-1500 Diagnostics Buffer entries and broken PROFINET racks directly on the operator panel with zero custom PLC code?',
        options: [
          'Trend View',
          'Recipe / Parameter Set View',
          'IO Field bound to %MW0',
          'System Diagnostics View / Control',
        ],
        correctIndex: 3,
        explanation:
          'Dropping the built-in System Diagnostics Control onto a Diagnostics screen gives instant visibility into the PLC hardware tree, ET 200SP module faults, and Diagnostics Buffer right on the HMI.',
      },
      {
        id: 'm11-q5',
        moduleId: 'm11',
        scenario:
          'You are commissioning a SINAMICS G120 over PROFINET using Standard Telegram 1. Your PLC writes `STW1 := 16#007F` and `NSOLL_A := 8192`, yet the drive sits completely idle and ignores you.',
        question: 'What is wrong with `16#007F`, and what is the proper start sequence?',
        options: [
          'Bit 10 ("Control by PLC") is 0 in 16#007F, so the drive ignores the telegram! You must send 16#047E first (Ready, Bit 10 = 1) and then transition to 16#047F (rising edge on Bit 0 ON/OFF1).',
          'Speed 8192 is too low; you must send 27648.',
          'Telegram 1 only works over PROFIBUS, not PROFINET.',
          'You must send 16#FFFF to enable a SINAMICS drive.',
        ],
        correctIndex: 0,
        explanation:
          'Bit 10 (`16#0400`) tells the SINAMICS drive that the PLC telegram is valid. Without Bit 10 = 1, the drive ignores STW1. Furthermore, a rising edge on Bit 0 (`16#047E` → `16#047F`) is required to leave "Switching on inhibited" and run.',
      },
      {
        id: 'm11-q6',
        moduleId: 'm11',
        scenario:
          'A SINAMICS G120 drive has reference speed parameter `p2000 = 1500 RPM`. You want the conveyor motor to run forward at `750 RPM` via Standard Telegram 1 (`NSOLL_A`).',
        question: 'What decimal (and hex) integer value should be sent in PZD2 (`NSOLL_A`)?',
        options: [
          '13824 (half of 27648)',
          '8192 (16#2000 — 50% of 16384 / 16#4000)',
          '750 (raw RPM integer)',
          '32767 (16#7FFF)',
        ],
        correctIndex: 1,
        explanation:
          'Do not confuse analog I/O scaling (`27648`) with PROFIdrive speed scaling (`16384` = `16#4000` = `100%` of `p2000`)! At 50% speed (`750 / 1500 RPM`), `0.5 × 16384 = 8192` (`16#2000`).',
      },
      {
        id: 'm11-q7',
        moduleId: 'm11',
        question:
          'Before commanding an absolute servo position with `MC_MoveAbsolute` on a `TO_PositioningAxis`, which two PLCopen motion steps must be satisfied?',
        options: [
          'Disable PROFINET and switch the CPU to STOP.',
          'Only `SINA_SPEED` needs to be active.',
          'The axis must be powered/enabled (`MC_Power.Status = TRUE`) and homed (`MC_Home` completed / absolute encoder calibrated).',
          'The HMI must be on the Alarm screen.',
        ],
        correctIndex: 2,
        explanation:
          'A positioning axis cannot execute an absolute move until its servo power stage is enabled (`MC_Power`) and its mechanical zero reference is established (`MC_Home`).',
      },
    ],
  },

  // =========================================================================
  // MODULE 12 — Industrial Safety (F-PLC / PROFIsafe), Pharma/GMP & Career
  // =========================================================================
  {
    id: 'm12',
    number: 12,
    shortTitle: 'Safety, GMP & Career',
    title: 'Industrial Safety (F-PLC / PROFIsafe), Pharma/GMP Compliance & Career Blueprint',
    subtitle:
      'Understand life-critical Siemens Fail-Safe (F-CPU / PROFIsafe) engineering, master regulated pharma/medical GMP change control & validation, and execute your 90-day transition from software developer to high-impact factory PLC engineer.',
    estimatedTime: '2 hrs',
    heroImage: './images/m12-safety-gmp.jpg',
    heroCaption:
      'Fail-safe F-CPU architecture, yellow safety modules, and regulated cleanroom/GMP manufacturing compliance',
    theme: {
      name: 'Cobalt / Slate Blue',
      hex: '#3B82F6',
      hexDark: '#2563EB',
      bgSoft: '#EFF6FF',
      bgSoftDark: '#172554',
      border: '#BFDBFE',
      borderDark: '#1E40AF',
      text: '#1D4ED8',
      textDark: '#60A5FA',
      badgeBg: '#DBEAFE',
      gradient: 'from-blue-500 to-indigo-600',
      ring: 'ring-blue-500/30',
    },
    skillsGained: [
      'Fail-Safe F-CPU & PROFIsafe Architecture',
      'Dual-Channel 1oo2 E-Stop & Discrepancy Logic',
      'Certified Blocks (ESTOP1, SFDOOR, FDBACK) & ACK_GL',
      'F-Signature (CRC) & Zero-Bypass Safety Ethics',
      'Pharma/Medical GMP, 21 CFR Part 11 & IQ/OQ/PQ',
      '90-Day Software-Dev-to-PLC-Engineer Roadmap',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // LESSON 12.1
      // ---------------------------------------------------------------------
      {
        id: 'm12-l1',
        title: 'Siemens Fail-Safe (F-CPU, STEP 7 Safety & PROFIsafe)',
        duration: '45 min',
        summary:
          'Discover why standard PLC code can never protect human life, how Siemens yellow F-Blocks and PROFIsafe achieve SIL 3 / PL e safety ratings using 1oo2 dual-channel evaluation and discrepancy monitoring, and how passivation and ACK_GL reintegration work.',
        keyTakeaways: [
          'Standard PLC logic is NOT fail-safe—a welded contactor, shorted wire, or CPU lockup can keep a lethal actuator moving even when E-Stop is pressed.',
          'F-CPUs execute coded, diversity-checked Yellow F-Blocks (Main_Safety_RTG1) using TÜV-certified blocks (ESTOP1, SFDOOR, FDBACK) and dual-channel 1oo2 inputs.',
          'Never jumper, force, or bypass safety circuits—and remember ANY edit to a yellow F-block changes the F-Signature (CRC) and forces CPU STOP on download.',
        ],
        sections: [
          {
            heading: '1. Why Standard PLC Logic Can NEVER Be Trusted for Human Safety',
            paragraphs: [
              'Suppose a newcomer wires an Emergency Stop button to a normal `%I0.0` input and writes `A I0.0` in `OB1` to cut power to a hydraulic press. What happens if the E-Stop wire pinches against a 24V cable inside the conduit? `%I0.0` stays permanently `TRUE` even when an operator slams the mushroom button! What happens if the output transistor on `%Q0.0` fails shorted, or the motor contactor welds shut? The press crushes anything in its path.',
              'To reach **SIL 3 (IEC 61508 / 62061)** or **PL e (ISO 13849-1)**, industrial machines use **Siemens Fail-Safe CPUs (`CPU 1515F-2 PN`, `CPU 1214FC`)**, **Yellow F-I/O Modules (`F-DI`, `F-DQ`)**, and the **PROFIsafe** protocol riding safely on top of standard PROFINET.',
            ],
            bullets: [
              {
                label: 'Dual-Channel 1oo2 (1-out-of-2) Evaluation',
                detail:
                  'Every E-Stop, safety guard door, and light curtain sends TWO independent normally-closed (NC) channels (`CH0` + `CH1`). Both must agree; if either channel drops to `0`, the machine immediately enters the Safe State.',
              },
              {
                label: 'Discrepancy Time Monitoring',
                detail:
                  'Because mechanical E-Stop contacts don’t switch at the exact same microsecond, the F-DI module allows a brief discrepancy window (e.g., 500 ms for E-Stops, 50 ms for solid-state OSSD light curtains). If Channel 0 opens while Channel 1 stays stuck at 24V longer than the discrepancy time, the F-DI flags a **Discrepancy Fault** and locks the channel off!',
              },
              {
                label: 'Internal Pulse / Dark Tests & Coded Processing',
                detail:
                  'F-DI modules feed each channel from separate pulsed test supplies (`VS1`, `VS2`) so a short to 24V or cross-short between CH0 and CH1 is caught in milliseconds. Inside the F-CPU, every safety instruction runs with coded mathematical diversity—any RAM bit flip triggers an immediate fail-safe shutdown.',
              },
            ],
          },
          {
            heading: '2. Yellow F-Blocks, Certified Safety Functions & Passivation / ACK_GL',
            paragraphs: [
              'Inside TIA Portal with **STEP 7 Safety**, Fail-Safe blocks are visually highlighted in **Yellow** and live in their own deterministic **F-Runtime Group (`Main_Safety_RTG1`)** triggered by a fixed cyclic F-OB (for example, every 20 ms or 50 ms). Only F-LAD and F-FBD are permitted (no free-form SCL pointers!). You never invent E-Stop latches from scratch—you use Siemens TÜV-certified library blocks:',
            ],
            table: {
              headers: ['Certified F-Block', 'Safety Function', 'Why It Matters on the Shop Floor'],
              rows: [
                [
                  'ESTOP1',
                  'Emergency Stop with Monitored Manual Reset',
                  'Ensures releasing the twisted E-Stop button NEVER auto-restarts the machine! Requires a deliberate rising-edge Reset pushbutton (`ACK`) after the E-Stop is pulled out.',
                ],
                [
                  'SFDOOR',
                  'Safety Guard Door Interlock',
                  'Monitors two independent door switches with open-before-close validation so a taped-shut switch is detected on the next door opening.',
                ],
                [
                  'FDBACK',
                  'Contactor Feedback Monitoring (EDM)',
                  'Verifies the normally-closed mirror contacts of redundant K1/K2 safety contactors actually opened when commanded OFF—catching a welded contactor before the next cycle!',
                ],
                [
                  'ACK_GL',
                  'Global Reintegration (Depassivation)',
                  'When an F-DI/F-DQ detects a discrepancy fault or PROFIsafe comm drop, it enters PASSIVATION (substituting safe value 0). Once fixed, `ACK_GL` reintegrates all ready F-modules cleanly.',
                ],
              ],
            },
            codeBlock: {
              language: 'text',
              title: 'Conceptual Flow Inside Main_Safety_RTG1 (Yellow F-Program)',
              code: `Network 1 — Dual-Channel E-Stop (F-DI configured 1oo2, Discrepancy = 500 ms):
  ESTOP1 (
      E_STOP   := "F_I_EStop_Main_Ch0",    // Hardware evaluates Ch0+Ch1 1oo2
      ACK_NEC  := TRUE,                    // Manual reset REQUIRED after release
      ACK      := "I_SafetyReset_PB",      // Standard blue reset pushbutton
      TIME_DEL := T#0ms,                   // Stop Category 0 (immediate STO)
      Q        => "DB_Safe".bEStopOK       // TRUE only when safe & acknowledged
  )

Network 2 — Guard Door + Light Curtain Combined Zone Enable:
  "DB_Safe".bZone1_Safe := "DB_Safe".bEStopOK
                           AND "DB_Safe".bDoor1_ClosedOK
                           AND "F_I_LightCurtain_OSSD";

Network 3 — Safe Contactor Control with Welded-Contact Detection (FDBACK):
  FDBACK (
      ON       := "DB_Safe".bZone1_Safe,
      FEEDBACK := "F_I_K1K2_MirrorNC",     // Must be TRUE when K1/K2 are OFF!
      QBAD_FIO := "F_DQ_Zone1".QBAD,
      ACK_NEC  := TRUE,
      ACK      := "I_SafetyReset_PB",
      FDB_TIME := T#300ms,
      Q        => "F_Q_SafeTorqueOff_K1K2" // Drops immediately if K1 or K2 welds!
  )

Network 4 — Reintegrate Passivated F-I/O After Fault Cleared:
  ACK_GL ( ACK_GLOB := "I_SafetyReset_PB" )`,
              caption:
                'Standard logic may READ F-DB status bits (e.g., to show "E-Stop Active" on HMI), but standard logic must NEVER bypass safety interlocks.',
            },
            callout: {
              variant: 'safety',
              title: 'F-Signature (CRC) & Zero-Tolerance Safety Rule',
              body: 'Every compiled safety program produces a unique cryptographic Collective F-Signature (e.g., 16#9A4F_2C11) printed on the machine’s Safety Validation Report. Changing even ONE bit in a yellow F-block changes the F-Signature, requires the Safety Password, forces the F-CPU to STOP on download, and legally mandates formal Safety Re-Validation. NEVER bypass, jumper, tape over, or "temporarily disable" a safety device—not even for 10 seconds to "finish a rush order."',
            },
          },
          {
            heading: '3. Interactive Simulator: Dual-Channel 1oo2 Safety & ACK_GL Lab',
            paragraphs: [
              'Test how a real Siemens F-CPU handles normal E-Stop cycles, single-channel wire faults (Discrepancy Passivation), welded contactor detection (`FDBACK`), and `ACK_GL` reintegration in the interactive Safety Lab below.',
            ],
            labId: 'safety-interlock-lab',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 12.2
      // ---------------------------------------------------------------------
      {
        id: 'm12-l2',
        title: 'Regulated Manufacturing & Pharma/Medical GMP Engineering',
        duration: '40 min',
        summary:
          'Operate with confidence inside strictly regulated medical-device and pharmaceutical factories (such as ISO 13485 / FDA 21 CFR Part 11 / EU GMP Annex 11 cleanrooms like Gerresheimer): master Change Control, IQ/OQ/PQ validation, Audit Trails, and TIA Version Control.',
        keyTakeaways: [
          'In validated GMP/ISO 13485 factories, undocumented "2-minute quick fixes" on live PLC code are strictly prohibited—every change flows through formal Change Control (CR).',
          'Understand the validation lifecycle: IQ (installed correctly), OQ (functions per spec across limits & alarms), PQ (produces conforming product consistently).',
          'Protect data integrity (ALCOA+) using WinCC Audit Trails, TIA Version Control Interface (Git), TIA Project Server, and disciplined golden-master .zap archiving.',
        ],
        sections: [
          {
            heading: '1. Why Pharma & Medical Manufacturing Runs on Different Rules',
            paragraphs: [
              'If you work in automotive or general warehousing, tweaking a timer by 50 ms on the fly might just require a quick note in a shift log. In **pharmaceutical and medical device manufacturing**—such as primary drug packaging, sterile glass syringes, inhalers, or medical polymer production (e.g., Gerresheimer-class facilities)—a hidden unvalidated PLC edit can cause a defective syringe seal, a miscounted sterile batch, or an incorrect camera reject threshold that directly endangers a patient.',
              'These factories operate under **ISO 13485** (medical device quality management), **EU GMP Annex 11** (computerized systems), **FDA 21 CFR Part 11** (electronic records & electronic signatures), and **GAMP 5** (Good Automated Manufacturing Practice). As an automation engineer, compliance is NOT red tape—it is engineering discipline that protects both patients and your career.',
            ],
            cards: [
              {
                title: 'IQ — Installation Qual.',
                badge: 'Verify Build',
                metric: 'Hardware & SW Match',
                points: [
                  'Verifies exact PLC CPU firmware, I/O part numbers, wiring, calibration certificates, and F-Signature match design docs',
                  'Confirms approved golden-master TIA project & backup exist',
                  'Answers: "Is the system installed exactly as designed?"',
                ],
              },
              {
                title: 'OQ — Operational Qual.',
                badge: 'Verify Function',
                metric: 'Alarms & Edge Cases',
                points: [
                  'Tests every HMI screen, user role, Audit Trail entry, alarm interlock, E-Stop, and reject verification',
                  'Challenges out-of-spec conditions (e.g., intentionally feeding a defective vial to prove 100% rejection!)',
                  'Answers: "Does the automation operate safely across all specs?"',
                ],
              },
              {
                title: 'PQ — Performance Qual.',
                badge: 'Verify Production',
                metric: 'Consistent Output',
                points: [
                  'Runs full-speed production batches under real cleanroom conditions with trained operators',
                  'Proves repeatable quality, cycle stability, and batch record accuracy',
                  'Answers: "Does the line reliably produce conforming product?"',
                ],
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Never Make Unapproved "Quick Edits" on a Validated GMP Line',
              body: 'Even if you spot an obvious 1-line improvement in OB1 on a validated medical/pharma line, NEVER download it without an approved Change Request (CR) signed by Quality Assurance (QA). An unapproved download changes the PLC checksum/timestamp compared to the validated IQ/OQ baseline—which can force QA to quarantine an entire production batch and trigger a major regulatory audit finding!',
            },
          },
          {
            heading: '2. Change Control, Audit Trails & ALCOA+ Data Integrity',
            paragraphs: [
              'When an improvement or bug fix IS needed on a regulated line, professional automation engineers follow a crisp, traceable Change Control workflow:',
            ],
            steps: [
              {
                step: 1,
                title: 'Open a Change Request (CR) & Risk Assessment',
                detail:
                  'Document WHAT needs to change, WHY (root cause), and WHICH GxP-critical functions (reject logic, temperature control, batch counter, safety) are affected. QA & Engineering approve the plan BEFORE touching the PLC.',
              },
              {
                step: 2,
                title: 'Archive Golden Master & Develop Offline / in PLCSIM',
                detail:
                  'Archive the current validated `.zap` backup, implement the clean edit with clear revision header comments, and verify thoroughly in `PLCSIM` or a test bench.',
              },
              {
                step: 3,
                title: 'Controlled Deployment & Targeted Re-Qualification (Mini-OQ)',
                detail:
                  'Snapshot live DBs, download safely during approved maintenance window, record the Offline/Online comparison screenshot & new checksum/F-Signature, and execute the agreed test script with a witness.',
              },
              {
                step: 4,
                title: 'Close Documentation & Archive New Master',
                detail:
                  'Save the new dated `.zap` master to the validated server, update Functional Specs / electrical drawings if applicable, and attach test evidence to close the CR.',
              },
            ],
            bullets: [
              {
                label: 'WinCC Audit Trail (21 CFR Part 11 / Annex 11)',
                detail:
                  'Every operator login, recipe load, setpoint change, and alarm acknowledgment is automatically logged into a tamper-evident database recording: Who (unique user ID—NEVER shared passwords!), What changed (Old Value → New Value), Exact Timestamp, and Reason for Change.',
              },
              {
                label: 'TIA Version Control Interface (VCI) + Git & TIA Project Server',
                detail:
                  'Your software developer superpower! TIA Portal’s VCI exports SCL blocks, UDTs, and PLC tags as plain-text files directly into a **Git repository** so teams get real line-by-line diffs, pull-request reviews, and commit histories. For large multi-engineer teams, **TIA Project Server** provides check-in/check-out multiuser engineering.',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // LESSON 12.3
      // ---------------------------------------------------------------------
      {
        id: 'm12-l3',
        title: 'Your 90-Day Roadmap from Software Developer to Factory PLC Engineer',
        duration: '35 min',
        summary:
          'Turn your existing software engineering background (C/C++, Python, Flutter, Arduino, Git) into an unfair factory-floor advantage, build a zero-hardware home practice lab, and execute a proven 90-day career ramp-up.',
        keyTakeaways: [
          'Your software background (clean state machines, UDT/FB encapsulation, Python data tools, HMI UX, Git discipline) puts you years ahead of spaghetti-ladder coders.',
          'You can practice 90% of real factory engineering at home using TIA Portal Trial + PLCSIM + Factory I/O 3D virtual plants.',
          'Great shop-floor engineers listen to operators first, verify physical wiring before blaming code, and document every change cleanly.',
        ],
        sections: [
          {
            heading: '1. Your Unfair Advantage as a Software/Embedded Developer',
            paragraphs: [
              'Many software engineers entering industrial automation worry at first that they don’t know every relay contact or electrical symbol yet. In reality, modern Siemens TIA Portal engineering (`S7-1500`, `SCL`, `UDTs`, `WinCC Unified`, `OPC-UA`, `VCI/Git`) is converging rapidly with software engineering—meaning your existing skills are pure gold once paired with deterministic scan-cycle thinking:',
            ],
            table: {
              headers: ['Your Existing Skill', 'How It Becomes a Factory Superpower'],
              rows: [
                [
                  'C / C++ & Arduino',
                  'Instant mastery of `SCL`, bitmasks, `WORD`/`DINT`/`REAL` types, non-blocking state machines (`CASE`), sensors, PWM/analog scaling, and serial/TCP protocols.',
                ],
                [
                  'Object-Oriented Design (OOP)',
                  'Clean `UDT` + Multi-Instance `FB` architecture (one tested `FB_Cylinder` or `FB_Drive` reused cleanly 40 times instead of 40 copy-pasted spaghetti networks!).',
                ],
                [
                  'Flutter / React / UI Design',
                  'Intuitive, calm, high-contrast **WinCC Comfort & WinCC Unified** Faceplates and operator dashboards that drastically cut operator errors and downtime.',
                ],
                [
                  'Python & Scripting',
                  'Connecting to S7-1500 via **OPC-UA (`asyncua`)**, MQTT, or Snap7 for OEE dashboards, automated batch-log checks, CSV recipe generators, and predictive maintenance analytics.',
                ],
                [
                  'Git & Code Reviews',
                  'Bringing **TIA Version Control Interface (VCI)**, clean naming standards, and disciplined backup/changelog habits to factories drowning in `Project_FINAL_v3_NEW.zap`!',
                ],
              ],
            },
          },
          {
            heading: '2. Build a Zero-Hardware Home Practice Lab',
            paragraphs: [
              'You do NOT need a €3,000 physical S7-1500 rack on your desk to build true muscle memory. You can practice commissioning, PID tuning, PROFINET troubleshooting, and HMI building right on your Windows PC:',
            ],
            bullets: [
              {
                label: 'TIA Portal Trial + S7-PLCSIM / PLCSIM Advanced',
                detail:
                  'Siemens provides a free 21-day full-featured TIA Portal trial (including STEP 7 Professional, WinCC, and PLCSIM). Use it to build complete UDT/FB libraries, simulate Diagnostics Buffer errors, and practice DB Snapshot workflows safely.',
              },
              {
                label: 'Factory I/O (3D Virtual Factory)',
                detail:
                  'Connects natively to Siemens S7-PLCSIM! You can program realistic 3D sorting conveyors, automated warehouses, palletizers, pick-and-place gantries, and PID water-level tanks with live photoeyes, encoders, and fault injection.',
              },
              {
                label: 'Python + OPC-UA / Node-RED Sandbox',
                detail:
                  'Enable the S7-1500 OPC-UA server inside PLCSIM Advanced and write a 30-line Python script to log cycle times, alarm frequencies, and batch counts to a live dashboard.',
              },
            ],
          },
          {
            heading: '3. Your 90-Day Factory Ramp-Up Plan & Senior Career Paths',
            paragraphs: [
              'Whether you are stepping onto your first manufacturing floor next week or leveling up inside an established plant, follow this structured 90-day progression:',
            ],
            steps: [
              {
                step: 1,
                title: 'Days 1–30: Read, Map & Shadow (Zero Live Edits)',
                detail:
                  'Collect and archive `.zap` backups of every critical line. Map IP addresses, PROFINET topologies, and electrical schematics. Sit with operators and maintenance techs to learn the top 5 recurring stops. Practice going online read-only, using `F11` Cross-Reference, and reading Diagnostics Buffers.',
                proTip:
                  'Carry a small pocket notebook (or digital log) recording every line’s PLC IP, TIA version, cabinet location, and common fault remedies—you will become the go-to engineer within 4 weeks.',
              },
              {
                step: 2,
                title: 'Days 31–60: Diagnose Faster & Simulate Fixes',
                detail:
                  'Take ownership of first-response fault tracing using Watch Tables and TIA Traces to catch intermittent sensor/mechanical glitches. Build offline simulations in PLCSIM for recurring nuisance alarms and draft clean, documented improvement proposals.',
              },
              {
                step: 3,
                title: 'Days 61–90: Execute Controlled Changes & Build Reusable Standards',
                detail:
                  'Perform your first approved online changes following Snapshot → Copy to Start Values → Load Preview verification (and GMP Change Control where applicable). Improve HMI alarm text clarity, add System Diagnostics screens, and start standardizing UDT/FB templates.',
              },
            ],
            callout: {
              variant: 'script',
              title: 'Five Daily Shop-Floor Habits of Elite Automation Engineers',
              body: 'Master these five habits and plant managers will trust you with their most critical production lines:',
              bullets: [
                '1. Respect the Operators: They spend 8 hours a day beside the machine—they hear a failing bearing or mistimed cylinder days before it shows up in a log.',
                '2. Check Physics Before Code: Software does not spontaneously rot overnight! 85% of sudden breakdowns on a running line are a dirty photoeye, loose wire, sticking pneumatic valve, or tripped breaker.',
                '3. Never Rush Online: Take the extra 60 seconds to archive `.zap`, check Offline/Online Compare, and snapshot DBs.',
                '4. Leave Every Line Cleaner: Remove temporary test bits, confirm zero active Forces, comment your rungs clearly, and upload the latest archive to the plant server.',
                '5. Explore High-Value Career Tracks: Senior Controls Engineer, Commissioning Specialist, OT/IIoT & MES Architect (PLC + Python/SQL/Cloud), Certified TÜV Functional Safety Engineer, or Pharma CSV/Automation Lead.',
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm12-q1',
        moduleId: 'm12',
        question:
          'Why can a standard (non-safety) PLC input and OB1 logic NEVER be relied upon for an Emergency Stop protecting human operators?',
        options: [
          'Standard PLCs cannot read 24V DC pushbuttons.',
          'OB1 only runs once per minute.',
          'A single-channel short to 24V, welded output contactor, or CPU lockup can leave hazardous motion energized; Fail-Safe F-CPUs use dual-channel 1oo2 evaluation, pulse tests, discrepancy checks, and coded processing to guarantee a Safe State on fault.',
          'Standard PLCs cannot communicate over PROFINET.',
        ],
        correctIndex: 2,
        explanation:
          'Human safety requires certified fault-detection (SIL 3 / PL e). Standard PLC hardware and code cannot detect welded relays, cross-shorted wiring, or silent bit flips—only Fail-Safe F-CPUs, F-I/O, and PROFIsafe provide certified fail-safe shutdown.',
      },
      {
        id: 'm12-q2',
        moduleId: 'm12',
        scenario:
          'An operator presses a dual-channel (`1oo2`) E-Stop button. Channel 0 opens cleanly to 0V, but a crushed cable keeps Channel 1 shorted to +24V for longer than the configured 500 ms discrepancy time.',
        question: 'How does the Siemens F-DI module respond?',
        options: [
          'It detects a Discrepancy Fault, passivates the channel (forcing safe value 0), triggers a diagnostic error, and refuses restart until the wiring fault is fixed and reintegrated via `ACK_GL`.',
          'It averages both channels and lets the machine keep running.',
          'It automatically switches the input to 1oo1 single-channel mode.',
          'It ignores Channel 1 and uses only Channel 0 forever.',
        ],
        correctIndex: 0,
        explanation:
          'Discrepancy monitoring detects stuck contacts or shorted wires between dual channels, immediately passivating the channel to its safe 0 state and preventing restart until physically repaired and acknowledged with `ACK_GL`.',
      },
      {
        id: 'm12-q3',
        moduleId: 'm12',
        question:
          'What critical hazard does the certified Siemens safety block `FDBACK` (External Device Monitoring) protect against?',
        options: [
          'An HMI touchscreen losing brightness.',
          'A missing PROFINET device name.',
          'A conveyor running 2% too fast.',
          'A motor safety contactor welding shut—`FDBACK` monitors its NC mirror contact and locks out restart if the contactor fails to physically open when commanded OFF.',
        ],
        correctIndex: 3,
        explanation:
          'Even if the F-DQ turns off its 24V output, a mechanically welded contactor can keep 400V power applied to a motor. `FDBACK` checks the contactor’s forcibly guided NC feedback contact to detect welded relays immediately.',
      },
      {
        id: 'm12-q4',
        moduleId: 'm12',
        scenario:
          'During a rush shift, a safety guard door switch fails intermittently and a supervisor asks you to "temporarily jump around `SFDOOR` in `Main_Safety_RTG1` until Monday so we hit our quota."',
        question: 'What are the technical AND ethical realities of this request?',
        options: [
          'You can download it silently in RUN without anyone knowing.',
          'You must refuse: bypassing safety endangers human life, is illegal/unethical, changes the cryptographic F-Signature (CRC), forces the F-CPU to STOP on download, and invalidates the machine’s safety certification.',
          'You can just force the F-DI input in the Force Table instead.',
          'It is fine as long as you put a sticky note on the cabinet door.',
        ],
        correctIndex: 1,
        explanation:
          'NEVER bypass or defeat a safety function—not even temporarily. Beyond the severe human-life and legal consequences, any edit to yellow F-logic changes the F-Signature, forces CPU STOP, and voids safety validation. Replace or repair the defective door switch properly.',
      },
      {
        id: 'm12-q5',
        moduleId: 'm12',
        scenario:
          'You work at a GMP / ISO 13485 medical packaging plant. You notice a 1-line tweak in `FB_VisionReject` that would slightly reduce false rejects on a validated line.',
        question: 'What is the ONLY compliant way to deploy this change?',
        options: [
          'Go online during lunch break, download in RUN, and tell nobody.',
          'Edit it on the HMI without changing the PLC.',
          'Open a formal Change Request (CR) with QA risk assessment, archive the validated `.zap` master, test offline/PLCSIM, deploy during an approved window, execute targeted OQ verification tests, and archive the new master.',
          'Wait until the FDA inspector arrives and ask them to watch you edit it live.',
        ],
        correctIndex: 2,
        explanation:
          'In regulated pharma/medical manufacturing (GMP Annex 11 / ISO 13485 / 21 CFR Part 11), every change to validated automation software must pass through documented Change Control, risk assessment, and targeted re-qualification (OQ) so batch integrity is preserved.',
      },
      {
        id: 'm12-q6',
        moduleId: 'm12',
        question:
          'In the GAMP 5 validation lifecycle (`IQ` / `OQ` / `PQ`), which phase explicitly challenges alarms, security roles, E-Stops, and bad-part rejection across operating limits?',
        options: [
          'IQ (Installation Qualification)',
          'OQ (Operational Qualification)',
          'PQ (Performance Qualification)',
          'LOTO (Lockout / Tagout)',
        ],
        correctIndex: 1,
        explanation:
          'IQ confirms the hardware/software is installed as specified; OQ (Operational Qualification) tests functional behavior, alarms, user access, safety interlocks, and worst-case/bad-part rejection; PQ proves consistent real production output.',
      },
      {
        id: 'm12-q7',
        moduleId: 'm12',
        scenario:
          'A production line that ran flawlessly for 6 months suddenly stops mid-cycle. The CPU is solid green RUN with zero Diagnostics Buffer faults, and the HMI says "Waiting for Cylinder 3 Extended Sensor".',
        question: 'Following seasoned shop-floor troubleshooting habits, what should you check FIRST?',
        options: [
          'Check the physical world first—inspect the air supply, pneumatic valve, and the physical reed switch/LED/cable on Cylinder 3, because running PLC code does not randomly break by itself.',
          'Immediately rewrite the PLC state machine in OB1.',
          'Reinstall TIA Portal on your laptop.',
          'Force the cylinder sensor TRUE so the machine finishes the batch.',
        ],
        correctIndex: 0,
        explanation:
          'Software that worked for 6 months does not spontaneously rot! Roughly 85% of sudden stops on mature lines are physical field issues (slipped reed switch, cut cable, low air pressure, sticking valve). Always verify the physical sensor and actuator first.',
      },
    ],
  },
];
