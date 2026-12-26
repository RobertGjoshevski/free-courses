import { GlossaryTerm } from '../types/course';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // ==================== 1. HARDWARE (10 terms, indices 0–9) ====================
  {
    term: 'Scan Cycle',
    aka: 'OB1 Main Cycle / PLC Execution Loop',
    category: 'Hardware',
    definition:
      'The deterministic, continuously repeating loop executed by every Siemens PLC: (1) copy physical inputs into PII, (2) run OB1 user logic top-to-bottom, (3) write PIQ to physical outputs, and (4) handle communications and diagnostics. Typical factory cycle time is 2–20 ms.',
    example:
      'Unlike an Arduino loop that blocks on delay(5000), a PLC Scan Cycle must finish every few milliseconds so a stop button or jam sensor is caught immediately without freezing the conveyor.',
  },
  {
    term: 'PII / PIQ (Process Image)',
    aka: 'Process Image Input / Process Image Output',
    category: 'Hardware',
    definition:
      'Snapshot memory tables updated once per scan cycle. PII holds the frozen state of physical inputs (%I) before OB1 runs so every network sees consistent data, while PIQ buffers output commands (%Q) and writes them all simultaneously at the end of the scan.',
    example:
      'If sensor %I0.2 flickers mid-scan, PII guarantees Network 1 and Network 45 both see the exact same TRUE or FALSE state during that scan cycle. Use %I0.2:P only when an immediate peripheral read is required.',
  },
  {
    term: 'Watchdog Timer',
    aka: 'Maximum Cycle Time Monitor',
    category: 'Hardware',
    definition:
      'A built-in hardware safety supervisor in the CPU (default 150 ms on S7-1200/S7-1500) that monitors how long each Scan Cycle takes. If a buggy WHILE loop or infinite jump exceeds this limit, the CPU immediately triggers OB80 or drops to STOP mode to protect machinery.',
    example:
      'An engineer accidentally wrote a WHILE loop in SCL waiting for a valve limit switch to close. After 150 ms the Watchdog Timer tripped, halted the CPU, and logged "Maximum cycle time exceeded" in the Diagnostics Buffer.',
  },
  {
    term: 'Retentive Memory',
    aka: 'Remanent Data / Non-Volatile Retain',
    category: 'Hardware',
    definition:
      'CPU memory configured to preserve its current values across power outages and STOP-to-RUN transitions. Non-retentive tags reset to their Start Values (often 0) on every power cycle.',
    example:
      'Production batch counters, servo calibration offsets, and HMI recipe setpoints must have the "Retain" checkbox enabled in their Data Block so a brief plant power blink does not wipe out the shift totals.',
  },
  {
    term: 'S7-1200 / S7-1500',
    aka: 'SIMATIC Modular PLC Families',
    category: 'Hardware',
    definition:
      'Siemens’ modern TIA Portal PLC product lines. S7-1200 is the compact, cost-effective controller for standalone machines and small skids; S7-1500 is the high-speed modular controller with built-in front display, large memory, advanced motion, and rich diagnostics for full production lines.',
    example:
      'A standalone carton sealer runs cleanly on an S7-1214C DC/DC/DC, while a 12-station pharmaceutical packaging line with 40 PROFINET devices and Safety F-PLC uses a CPU 1516F-3 PN/DP.',
  },
  {
    term: 'ET 200SP',
    aka: 'Distributed I/O Station / Remote Rack',
    category: 'Hardware',
    definition:
      'Siemens’ ultra-compact distributed I/O system connected to a central S7-1200/1500 CPU over PROFINET. Instead of pulling 80 individual sensor cables 50 meters back to the main cabinet, you mount an ET 200SP box right next to the machine zone and run one Ethernet cable plus 24V power.',
    example:
      'Station 4 on the bottling line has an IM 155-6 PN interface module with four DI/DQ cards inside a local junction box; if its PROFINET cable is unplugged, the main S7-1500 reports an ET 200SP IO-Device failure.',
  },
  {
    term: 'PNP vs NPN (Sourcing & Sinking)',
    aka: 'Current-Sourcing (24V Active) vs Current-Sinking (0V Active)',
    category: 'Hardware',
    definition:
      'DC transistor switching standards for industrial sensors and PLC I/O modules. PNP (Sourcing) switches +24V DC to the PLC input when triggered and is the universal European/Siemens standard. NPN (Sinking) switches 0V (ground) to the input and is common on older Asian machinery.',
    example:
      'When replacing a broken photoelectric sensor on a Siemens S7-1500 DI card (wired with M/0V common), you MUST install a PNP sensor—wiring an NPN sensor will keep the input dead at 0V even when the sensor LED lights up.',
  },
  {
    term: 'MLFB (Order Number)',
    aka: 'Siemens Article / Part Number',
    category: 'Hardware',
    definition:
      'The exact alphanumeric Siemens hardware identifier printed on the front or side of every PLC, I/O module, and power supply (e.g., 6ES7 515-2AM02-0AB0). Hardware configuration in TIA Portal must match the physical MLFB and firmware version to avoid compatibility faults.',
    example:
      'Before replacing a blown analog input card from the spare-parts crib, the technician checks the MLFB on the side label and confirms it matches 6ES7 134-6GD01-0BA1 in TIA Portal’s Device Configuration.',
  },
  {
    term: 'HW_ID (Hardware Identifier)',
    aka: 'System Constant / LADDR',
    category: 'Hardware',
    definition:
      'A unique integer automatically assigned by TIA Portal to every physical rack, CPU port, I/O module, PROFINET device, and submodule. System instructions (like RDREC, WRREC, DPRD_DAT, DeviceStates) use HW_ID via symbolic System Constants instead of raw addresses.',
    example:
      'To read fault codes from a SINAMICS VFD or check if an ET 200SP rack is online, you pass the symbolic constant "Local~PROFINET_interface_1" (e.g., HW_ID = 264) into the LADDR pin of the diagnostic block.',
  },
  {
    term: 'System & Clock Memory',
    aka: 'FirstScan Bit & Hz Pulse Byte',
    category: 'Hardware',
    definition:
      'Optional CPU hardware settings that automatically reserve two memory bytes: System Memory provides built-in flags like FirstScan, AlwaysTRUE, and AlwaysFALSE; Clock Memory provides 8 continuous square-wave blinkers from 0.5 Hz to 10 Hz.',
    example:
      'Enabling Clock Memory on MB0 gives you instant tags like Clock_1Hz (%M0.5) to flash a yellow warning beacon on the control panel without writing a single timer block.',
  },

  // ==================== 2. PROGRAMMING (19 terms, indices 10–28) ====================
  {
    term: 'LAD (Ladder Logic)',
    aka: 'KOP (German) / Relay Ladder Diagram',
    category: 'Programming',
    definition:
      'A graphical PLC programming language modeled after electrical relay schematics, read left-to-right from the power rail through contacts (conditions) to coils (outputs). It is the #1 choice for discrete interlocks and factory maintenance troubleshooting because green live powerflow is instantly readable.',
    example:
      'Maintenance electricians love LAD for motor start/stop rungs and safety interlocks because clicking Monitor immediately shows which exact green contact is open and blocking the conveyor.',
  },
  {
    term: 'SCL (Structured Control Language)',
    aka: 'ST (Structured Text / IEC 61131-3)',
    category: 'Programming',
    definition:
      'Siemens’ high-level Pascal-like textual PLC language featuring IF/ELSIF, CASE state machines, FOR loops, arrays, and clean math expressions. Ideal for software developers and essential for data parsing, recipes, scaling, and complex state logic.',
    example:
      'Instead of building 25 messy ladder networks to calculate a 10-zone temperature average and step through a 6-state filling sequence, an engineer writes 30 clean lines of SCL with a FOR loop and CASE statement.',
  },
  {
    term: 'FBD (Function Block Diagram)',
    aka: 'FUP (German)',
    category: 'Programming',
    definition:
      'A graphical logic language that wires digital logic gates (&, >=1, XOR) and function boxes left-to-right like an electronics schematic. Widely used in European process plants and mandatory in many Siemens Safety (F-LAD / F-FBD) programs.',
    example:
      'In a safety program, an F-FBD network visually connects two E-Stop channels, a Light Curtain input, and a Reset button into a single ESTOP1 safety block so auditors can verify logic at a glance.',
  },
  {
    term: 'S7-GRAPH',
    aka: 'Sequential Function Chart (SFC)',
    category: 'Programming',
    definition:
      'A specialized graphical language in S7-1500 for step-by-step sequential machines (Steps, Actions, and Transitions). It automatically tracks active steps, step timers, interlocks, and supervision alarms—and displays live progress directly on WinCC HMI panels.',
    example:
      'A robotic palletizer with 18 sequential steps (Clamp → Lift → Rotate → Release → Home) is built in S7-GRAPH so operators immediately see "Stuck in Step 7: Waiting for Gripper Closed Sensor" on the touchscreen.',
  },
  {
    term: 'OB1 (Main Organization Block)',
    aka: 'Program Cycle OB / Main',
    category: 'Programming',
    definition:
      'The primary entry point of a Siemens PLC program, called automatically by the operating system on every Scan Cycle. Best practice keeps OB1 clean as an "orchestrator" that calls structured FCs and FBs rather than dumping thousands of raw networks into OB1.',
    example:
      'In a well-structured factory project, OB1 contains just 6 neat networks calling FC_Inputs, FB_ConveyorLine, FB_FillerStation, FB_Alarms, and FC_Outputs in deterministic order.',
  },
  {
    term: 'OB30 (Cyclic Interrupt OB)',
    aka: 'Time-Driven Interrupt Block',
    category: 'Programming',
    definition:
      'A high-priority Organization Block that interrupts OB1 at an exact, fixed time interval (e.g., every 100 ms or 10 ms), regardless of how long the main scan cycle takes. Essential for deterministic PID control loops, flow totalizers, and precision sampling.',
    example:
      'PID_Compact for a steam heat exchanger is placed inside OB30 configured for 100 ms so its integral and derivative math always execute with exact 0.1-second timing even if OB1 slows down.',
  },
  {
    term: 'OB100 (Startup OB)',
    aka: 'Complete Restart Organization Block',
    category: 'Programming',
    definition:
      'A special Organization Block that executes exactly ONCE when the CPU transitions from STOP to RUN (after power-up or a cold restart), before OB1 starts cycling. Used to initialize safe startup states, reset volatile flags, or load default parameters.',
    example:
      'OB100 sets the machine mode to MANUAL, clears transient fault latches, and resets the sequence step to Step 0 so no actuator unexpectedly lunges when cabinet power is restored.',
  },
  {
    term: 'FC (Function)',
    aka: 'Stateless Code Block',
    category: 'Programming',
    definition:
      'A reusable code block WITHOUT its own dedicated instance memory—analogous to a pure/static function in C or Python. All data is passed via Input, Output, InOut parameters, and temporary variables (Temp) vanish at the end of the call.',
    example:
      'FC_ScaleAnalog takes a raw 0–27648 integer and engineering limits (0.0 to 10.0 bar), runs NORM_X and SCALE_X, and returns the scaled REAL pressure with no need to remember past scans.',
  },
  {
    term: 'FB (Function Block)',
    aka: 'Stateful Code Block / PLC Class',
    category: 'Programming',
    definition:
      'A reusable code block WITH its own persistent Static memory stored in an Instance Data Block—directly analogous to a Class in C++, Python, or Dart. Essential whenever logic needs internal timers, edge triggers, counters, or state memory across scans.',
    example:
      'You write one FB_MotorControl containing a run-feedback watchdog timer, fault latch, and run-hour counter, then instantiate it 12 times for 12 different factory conveyors.',
  },
  {
    term: 'DB (Data Block)',
    aka: 'Global Data Block / Shared Struct',
    category: 'Programming',
    definition:
      'A structured container in PLC memory that holds application data (setpoints, machine statuses, recipes, alarms, HMI tags) accessible from any block in the program. Modern S7-1200/1500 designs strongly prefer structured DBs over raw M-memory.',
    example:
      'DB_Line1_HMI stores organized structs like Conveyor1.SpeedSetpoint, TankA.TempActual, and Shift.GoodPartsCount so both the PLC logic and WinCC HMI read one clean source of truth.',
  },
  {
    term: 'Instance DB & Multi-Instance',
    aka: 'iDB / Embedded FB Memory',
    category: 'Programming',
    definition:
      'An Instance DB is the dedicated memory block assigned to one FB call (like an object instance). Multi-Instance embeds a child FB’s memory (such as TON timers or sub-valves) directly inside the parent FB’s Static section, eliminating dozens of tiny single-instance DBs.',
    example:
      'Instead of creating 40 separate timer DBs in the Project Tree, a programmer declares tStartDelay and tFaultTime as Multi-Instance TONs inside FB_Pump’s Static interface—keeping the project ultra-clean.',
  },
  {
    term: 'Optimized Block Access',
    aka: 'Symbolic-Only S7-1200/1500 DB Layout',
    category: 'Programming',
    definition:
      'The default memory storage mode on S7-1200/1500 DBs where TIA Portal automatically arranges tags for fastest CPU access and supports Memory Reserve (Download Without Reinit). Tags are accessed by symbolic name only—no fixed byte offsets like DB10.DBW4.',
    example:
      'Only disable Optimized Block Access ("Standard access") when communicating with legacy S7-300/400 systems, third-party Modbus/SCADA drivers, or absolute pointer offsets that strictly require fixed byte addresses.',
  },
  {
    term: 'UDT (PLC Data Type)',
    aka: 'User-Defined Type / Custom Struct',
    category: 'Programming',
    definition:
      'A reusable custom data structure template defined once under "PLC data types" and reused across DBs, FB interfaces, I/O tags, and HMI Faceplates. Editing a UDT automatically updates every single block that references it.',
    example:
      'Define UDT_Valve with CmdOpen, FbkOpened, FbkClosed, Fault, and ManualMode. Then create an array Valve[1..24] of UDT_Valve in DB_Process—adding one field later updates all 24 valves in seconds.',
  },
  {
    term: 'TON / TOF / TP (IEC Timers)',
    aka: 'On-Delay, Off-Delay & Pulse Timers',
    category: 'Programming',
    definition:
      'Standard IEC 61131-3 software timers. TON (On-Delay) turns output Q TRUE after input IN stays TRUE for preset time PT; TOF (Off-Delay) keeps Q TRUE for PT after IN turns FALSE; TP (Pulse) generates a fixed-duration pulse of length PT on a rising edge.',
    example:
      'Use a TON (PT := T#3s) to confirm a product jam sensor is blocked continuously for 3 seconds before stopping the belt, and a TOF (PT := T#30s) to keep a cooling fan running after the heater shuts off.',
  },
  {
    term: 'CTU / CTD (IEC Counters)',
    aka: 'Count Up / Count Down / CTUD',
    category: 'Programming',
    definition:
      'Standard IEC counters that increment (CTU) or decrement (CTD) their current value (CV) on every rising edge of the count input, setting output Q TRUE when CV reaches the preset value (PV). Always remember to wire a Reset (R) or Load (LD) condition.',
    example:
      'A CTU counts bottles passing a photoeye (PV := 12); when CV reaches 12, output Q triggers the case-packer pusher and resets the counter for the next carton.',
  },
  {
    term: 'P_TRIG / N_TRIG (Edge Detection)',
    aka: 'Rising Edge / Falling Edge / One-Shot',
    category: 'Programming',
    definition:
      'Instructions that output TRUE for exactly ONE Scan Cycle when a signal transitions from 0→1 (P_TRIG / positive edge) or 1→0 (N_TRIG / negative edge). Each edge detector requires its own dedicated static/memory bit—never a Temp variable!',
    example:
      'Without a P_TRIG on a pushbutton, holding the button for 0.5 seconds would increment a batch counter 100 times instead of once. Using a Temp tag for edge memory breaks detection because Temps reset every scan.',
  },
  {
    term: 'Double-Coil Syndrome',
    aka: 'Duplicate Destructive Write Bug',
    category: 'Programming',
    definition:
      'A classic PLC bug where the same output coil (e.g., %Q0.0) is written in two different networks. Because PIQ is written to hardware only at the end of the scan, the LAST network always overwrites the earlier one—making the first network appear mysteriously ignored.',
    example:
      'Network 3 tries to start Pump_1 in Auto mode while Network 18 writes FALSE to Pump_1 in Manual mode. Fix it by combining Auto and Manual branches in parallel before ONE single output coil.',
  },
  {
    term: 'Seal-In (Latching Circuit)',
    aka: 'Holding Contact / Start-Stop Latch',
    category: 'Programming',
    definition:
      'A fundamental Ladder Logic pattern where an output’s own normally-open contact is wired in parallel with a momentary Start button, keeping the coil energized after the operator releases Start until a normally-closed Stop or Fault contact breaks the rung.',
    example:
      'Pressing Start_PB energizes Conveyor_Run, whose parallel contact seals in power; if EmergencyStop or ThermalOverload opens, the seal-in drops safely and will not auto-restart when cleared.',
  },
  {
    term: 'Temp vs Static Variables',
    aka: 'Local Stack vs Instance Memory',
    category: 'Programming',
    definition:
      'Two critical block interface sections. Temp variables exist only during the current scan call and lose their values immediately afterward (must always be written before reading). Static variables (FB only) live in the Instance DB and retain their values across scans.',
    example:
      'Storing a rising-edge memory bit or state-machine step number in Temp causes erratic flickering bugs because Temp resets to 0/garbage every scan—stateful data MUST live in Static.',
  },

  // ==================== 3. TIA PORTAL (10 terms, indices 29–38) ====================
  {
    term: 'TIA Portal & Project Tree',
    aka: 'Totally Integrated Automation Portal',
    category: 'TIA Portal',
    definition:
      'Siemens’ unified engineering IDE combining PLC programming (STEP 7), HMI design (WinCC), drives (Startdrive), and safety in one workspace. The left-side Project Tree organizes every CPU, Device Configuration, Program Block, PLC Tag table, Technology Object, and Watch Table.',
    example:
      'A new engineer opens an unfamiliar plant project and expands the Project Tree in order: Device Configuration (hardware) → PLC Tags (I/O) → Program Blocks (OB1, FBs, DBs) → Watch Tables.',
  },
  {
    term: 'Cross-Reference (F11)',
    aka: 'Usage Inspector / Read-Write Tracer',
    category: 'TIA Portal',
    definition:
      'The single most important troubleshooting tool in TIA Portal. Pressing F11 on any tag, I/O address, DB variable, or block lists every Read and Write location across the entire PLC and HMI project—letting you trace root causes in seconds.',
    example:
      'Valve_Solenoid_3 refuses to open. Press F11 on %Q4.2, jump straight to its single Write location in FB_Filling Network 14, and immediately see which interlock bit is FALSE.',
  },
  {
    term: 'Call Structure & Call Environment',
    aka: 'Block Hierarchy & Instance Filter',
    category: 'TIA Portal',
    definition:
      'Call Structure shows the complete parent→child execution tree from OB1 down through every FC/FB and DB. Call Environment lets you filter online Monitoring of a reusable FB to ONE specific Instance DB so live values don’t flicker across 10 motors.',
    example:
      'When monitoring FB_Conveyor (called for 8 conveyors), select "Change Call Environment" and lock onto iDB_Conveyor_05 so you see only Conveyor 5’s true sensor states.',
  },
  {
    term: 'Watch Table',
    aka: 'Live Variable Monitor & Modify Table',
    category: 'TIA Portal',
    definition:
      'A safe, non-intrusive online debugging table where engineers group scattered tags from different DBs and I/O modules to monitor live values simultaneously—and optionally modify internal DB/M tags during commissioning.',
    example:
      'While tuning a packaging sealer, you build a Watch Table showing HeaterTemp_PV, HeaterTemp_SP, PID_Output, and SealCycleState side by side on one screen without hopping between 4 blocks.',
  },
  {
    term: 'Force Table',
    aka: 'Hardware I/O Override Table',
    category: 'TIA Portal',
    definition:
      'A high-risk commissioning tool that overrides physical peripheral inputs (:P) or outputs at the hardware level, bypassing normal PLC logic. While active, the CPU’s orange MAINT/FRCE LED lights up; forgetting to stop forcing can cause severe equipment damage.',
    example:
      'During cold I/O checkout (with motor breakers locked off), an engineer briefly forces %Q2.1:P to test a solenoid coil, then IMMEDIATELY clicks "Stop Forcing" before leaving the panel.',
  },
  {
    term: 'Snapshot of Actual Values',
    aka: 'Live DB Backup Capture',
    category: 'TIA Portal',
    definition:
      'A TIA Portal feature that copies all live running values from an online Data Block back into your offline project’s "Snapshot" column—and optionally into "Start values"—protecting production setpoints and counters before a download.',
    example:
      'Before adding a new tag to DB_Recipes on a running brewery line, you take a Snapshot of Actual Values and copy Snapshot → Start values so reinitialization reloads the exact current recipes instead of zeros.',
  },
  {
    term: 'Reinitialization',
    aka: 'DB Reset to Start Values on Download',
    category: 'TIA Portal',
    definition:
      'The event during an online download when a structural change to a Data Block (or FB Static interface) forces the CPU to overwrite all live Actual Values with offline Start Values—potentially zeroing out counters, recipes, or servo positions mid-run.',
    example:
      'TIA Portal’s Load Preview shows a red/amber "Reinitialize" warning on DB_Palletizer. Never click Load blindly—take a Snapshot first or use Memory Reserve to protect live production data!',
  },
  {
    term: 'Memory Reserve (Download Without Reinit)',
    aka: 'Online DB Expansion Buffer',
    category: 'TIA Portal',
    definition:
      'A pre-allocated spare byte buffer (e.g., 100 bytes) enabled inside an Optimized DB or FB. When active, you can append new tags and download them to a running S7-1200/1500 CPU with ZERO reinitialization of existing live values and ZERO machine stop.',
    example:
      'With "Download without reinitialization" active on DB_Filler, adding a new RejectCounter DINT downloads cleanly while the line continues filling 300 bottles per minute.',
  },
  {
    term: 'PLCSIM',
    aka: 'S7-PLCSIM / Virtual PLC Simulator',
    category: 'TIA Portal',
    definition:
      'Siemens’ official software simulator that runs an S7-1200 or S7-1500 PLC virtually on your laptop. Lets you download code, toggle simulated inputs, test Watch Tables, verify HMI screens, and catch bugs safely before touching real factory hardware.',
    example:
      'Before traveling to the plant for a Sunday maintenance window, you test your new SCL state machine and fault timers in PLCSIM to guarantee zero Watchdog or logic bugs.',
  },
  {
    term: 'Archive (.zap)',
    aka: 'TIA Portal Compressed Project Backup',
    category: 'TIA Portal',
    definition:
      'A single compressed backup file (e.g., .zap17, .zap18, .zap19) created via Project → Archive that packages the entire TIA Portal folder structure cleanly for version control, handover, and pre-change safety backups.',
    example:
      'Golden Rule #1 before touching any running factory PLC: create a timestamped backup archive like Line3_2026-04-12_PreChange_v18.zap18 on both your laptop and the plant server.',
  },

  // ==================== 4. NETWORKING (7 terms, indices 39–45) ====================
  {
    term: 'PROFINET',
    aka: 'Industrial Real-Time Ethernet (PN IO)',
    category: 'Networking',
    definition:
      'Siemens’ flagship Industrial Ethernet fieldbus connecting PLCs (IO-Controller) to remote I/O racks, VFDs, HMIs, and smart sensors (IO-Devices) with deterministic millisecond cyclic I/O exchange and rich device diagnostics.',
    example:
      'One managed PROFINET network links the S7-1500 CPU to three ET 200SP cabinets, four SINAMICS G120 drives, and a Comfort HMI—eliminating hundreds of copper control wires.',
  },
  {
    term: 'PROFINET Device Name & DCP',
    aka: 'Discovery and Configuration Protocol',
    category: 'Networking',
    definition:
      'Unlike standard IT networks that identify devices by IP address, PROFINET identifies every IO-Device by its exact PROFINET Device Name (e.g., "et200sp-zone2"). DCP is the Layer-2 protocol TIA Portal uses to discover devices, flash LEDs, and assign Device Names and IPs.',
    example:
      'After replacing a damaged ET 200SP interface module, the PLC still shows "Not Reachable" even with the right IP—until you open Online & Diagnostics and use DCP to assign the exact PROFINET Device Name.',
  },
  {
    term: 'GSDML File',
    aka: 'General Station Description Markup Language (XML)',
    category: 'Networking',
    definition:
      'An XML hardware driver file supplied by third-party device manufacturers (Festo, Balluff, Sick, Cognex, Keyence, ABB) that tells TIA Portal a PROFINET device’s I/O byte layout, submodules, parameters, and diagnostic codes.',
    example:
      'To integrate a Cognex barcode camera over PROFINET, you download its GSDML file, install it via Options → Manage general station description files, and drag the camera onto the Network View.',
  },
  {
    term: 'MRP Ring',
    aka: 'Media Redundancy Protocol',
    category: 'Networking',
    definition:
      'A fault-tolerant PROFINET ring topology with one MRP Manager (often the S7-1500 or SCALANCE switch) and multiple MRP Clients. If a forklift slices one Ethernet cable anywhere in the ring, MRP reroutes traffic the other way in under 200 ms without stopping production.',
    example:
      'A technician accidentally unplugs a patch cord between Panel 2 and Panel 3; the MRP Manager closes the ring path in 80 ms, raises a maintenance alarm, and keeps the bottling line running.',
  },
  {
    term: 'IO-Link',
    aka: 'Point-to-Point Smart Sensor Interface (IEC 61131-9)',
    category: 'Networking',
    definition:
      'A digital 3-wire point-to-point protocol connecting smart sensors and valve islands to an IO-Link Master (on PROFINET). Over a standard unshielded M12 cable, it carries process values, device health, lens-dirty warnings, and automatic parameter restore on swap.',
    example:
      'When an IO-Link laser distance sensor fails at 2 AM, maintenance bolts on a brand-new spare—the IO-Link Master automatically pushes all saved setpoints to it without anyone opening a laptop.',
  },
  {
    term: 'OPC UA',
    aka: 'Open Platform Communications Unified Architecture',
    category: 'Networking',
    definition:
      'A secure, vendor-neutral industrial communication standard built directly into S7-1200/1500 CPUs for vertical IT/OT integration. Allows SCADA, MES, ERP, and Python/Node dashboards to read/write PLC tags safely using certificates and encryption.',
    example:
      'The plant’s MES server connects to the S7-1500’s built-in OPC UA Server to log batch IDs, OEE counts, and temperature trends directly into PostgreSQL without proprietary drivers.',
  },
  {
    term: 'Modbus TCP',
    aka: 'MB_CLIENT / MB_SERVER over Ethernet',
    category: 'Networking',
    definition:
      'A simple, widely supported legacy industrial Ethernet protocol using 16-bit Holding Registers (40001+) and Coils. Used on Siemens PLCs via MB_CLIENT or MB_SERVER instructions when talking to chillers, power meters, or non-PROFINET third-party skids.',
    example:
      'To read kilowatt-hours from a Schneider power meter that lacks PROFINET, the S7-1500 calls MB_CLIENT in SCL to poll Holding Registers 40100–40110 every 500 ms.',
  },

  // ==================== 5. DIAGNOSTICS (7 terms, indices 46–52) ====================
  {
    term: 'Diagnostics Buffer',
    aka: 'CPU Event & Fault Black-Box Log',
    category: 'Diagnostics',
    definition:
      'The PLC’s built-in timestamped flight recorder (Online & Diagnostics → Diagnostics Buffer) logging every STOP/RUN transition, PROFINET device drop, wire break, area length error, and safety passivation—always read this FIRST when a machine faults.',
    example:
      'Instead of guessing why the line stopped overnight, you open the Diagnostics Buffer and immediately read: "02:14:08 — IO device failure: et200sp_conveyor3 (Station return failed)."',
  },
  {
    term: 'BF / SF / ERROR / MAINT LEDs',
    aka: 'CPU & Module Diagnostic Status Indicators',
    category: 'Diagnostics',
    definition:
      'Front-panel status LEDs that pinpoint fault domains in two seconds: RUN/STOP (green/amber) shows CPU state; ERROR/SF (red flashing) signals hardware, programming, or I/O faults; BF (red) signals Bus/PROFINET communication failure; MAINT (amber) warns of forcing, MRP ring open, or maintenance demand.',
    example:
      'Walking up to a stopped panel with RUN solid green, ERROR blinking red, and MAINT solid amber immediately tells you the CPU is running, a fieldbus/module fault exists, and someone may have an active Force or open MRP ring.',
  },
  {
    term: 'TIA Traces',
    aka: 'Built-In PLC Oscilloscope / High-Speed Recorder',
    category: 'Diagnostics',
    definition:
      'An embedded high-speed recording tool inside S7-1200/1500 CPUs that captures tags every single Scan Cycle (1–10 ms resolution) on a trigger condition—essential for catching 20 ms sensor glitches or PID oscillations that Watch Tables are too slow to see.',
    example:
      'A random false jam trips the wrapper twice per shift. Setting a TIA Trace triggered on JamFault rising edge captures the 500 scans before the trip and reveals a 15 ms loose-wire bounce on %I2.4.',
  },
  {
    term: 'Offline/Online Compare',
    aka: 'Block Consistency & Code Diff Tool',
    category: 'Diagnostics',
    definition:
      'A TIA Portal diagnostic comparison showing color-coded icons beside every block (Green = identical, Blue/Orange split = different, Half-Orange = exists only online/offline) plus a line-by-line code diff before you ever go online or download.',
    example:
      'Before editing a customer’s PLC, you run Offline/Online Compare and discover FB_Mixer is Blue/Orange—another contractor edited it last month and never saved the updated archive!',
  },
  {
    term: 'NORM_X & SCALE_X',
    aka: 'Siemens Two-Step Analog Scaling Pair',
    category: 'Diagnostics',
    definition:
      'The standard S7-1200/1500 instruction pair for converting raw analog integers into real engineering units. NORM_X normalizes 0–27648 into a 0.0–1.0 ratio (REAL); SCALE_X maps that 0.0–1.0 ratio onto the sensor’s physical range (e.g., 0.0–10.0 bar or -50.0–150.0 °C).',
    example:
      'A 4–20 mA pressure transmitter (0–10 bar) reads raw integer 13824. NORM_X outputs 0.5, and SCALE_X converts 0.5 into 5.0 bar for the HMI display and alarm logic.',
  },
  {
    term: '0–27648 (Analog Raw Integer)',
    aka: 'Siemens S7 Nominal Analog Range',
    category: 'Diagnostics',
    definition:
      'The standardized signed 16-bit integer scaling used across all Siemens analog I/O cards. Nominal unipolar range (4–20 mA or 0–10 V) maps strictly to 0…27648; values above 27648 indicate overrange (32767 = overflow), and -32768 signals a broken wire (underflow).',
    example:
      'If a 4–20 mA tank level sensor suddenly reads -32768 (or < -4864) in your Watch Table, you immediately know the 2-wire loop is broken or the transmitter lost 24V power—not that the tank is empty.',
  },
  {
    term: 'PID_Compact',
    aka: 'TIA Portal Closed-Loop PID Technology Object',
    category: 'Diagnostics',
    definition:
      'Siemens’ built-in closed-loop PID controller block (called in a cyclic interrupt like OB30) that continuously adjusts an actuator (valve, heater, VFD speed) to hold a process variable at Setpoint, complete with built-in Pretuning, Fine Tuning, and live trend commissioning.',
    example:
      'PID_Compact compares PasteurizerTemp_PV against 72.0 °C every 100 ms in OB30 and modulates the steam control valve (0–100%) smoothly without overshooting or scorching the product.',
  },

  // ==================== 6. SAFETY & HMI (7 terms, indices 53–59) ====================
  {
    term: 'WinCC HMI & Faceplate',
    aka: 'Operator Panel Visualization & Reusable Popup',
    category: 'Safety & HMI',
    definition:
      'WinCC (Basic, Comfort, Unified) is Siemens’ integrated HMI software inside TIA Portal. A Faceplate is a reusable graphical widget linked directly to a PLC UDT—letting you design one motor or valve popup once and reuse it cleanly across 50 devices.',
    example:
      'Tapping any of the 20 pump icons on the WinCC Comfort screen opens the same Faceplate bound to that pump’s UDT_Pump, displaying live amps, Auto/Manual buttons, and active interlock reasons.',
  },
  {
    term: 'SINAMICS Telegram 1 (STW1)',
    aka: 'PROFIdrive VFD Control & Status Word',
    category: 'Safety & HMI',
    definition:
      'The standard 2-word cyclic PROFINET interface between a Siemens PLC and SINAMICS G120/S120 variable frequency drives. Word 1 sends Control Word STW1 (16#047E = Ready, 16#047F = Run) and Word 2 sends Speed Setpoint (0–16384 = 0–100% reference speed).',
    example:
      'To start a SINAMICS G120 conveyor drive via SINA_SPEED or Telegram 1, Bit 10 ("Control by PLC") MUST be 1, and STW1 must see a clean rising edge on Bit 0 (047E → 047F) with no active drive fault.',
  },
  {
    term: 'F-CPU (Fail-Safe PLC)',
    aka: 'SIMATIC Safety Controller (e.g., 1515F, 1214FC)',
    category: 'Safety & HMI',
    definition:
      'A certified Siemens safety PLC (designated by the "F" suffix, yellow modules) capable of running both standard automation logic and TÜV-certified Fail-Safe logic (Main_Safety_RTG1) up to SIL 3 / PL e in one controller.',
    example:
      'An S7-1516F runs the normal packaging program in OB1 while simultaneously evaluating all E-Stops, safety doors, and light curtains inside its password-protected yellow F-Program.',
  },
  {
    term: 'PROFIsafe',
    aka: 'Fail-Safe Fieldbus Profile over PROFINET',
    category: 'Safety & HMI',
    definition:
      'A black-channel safety communication protocol layered on top of standard PROFINET cables. Adds sequence numbers, watchdog timeouts, and CRC checksums so corrupted, delayed, or dropped safety packets automatically trip machines to a safe state.',
    example:
      'Safety door switches wired to a yellow F-DI card inside a remote ET 200SP communicate with the S7-1500F over the exact same PROFINET cable as standard I/O—saving separate hardwired safety relays.',
  },
  {
    term: '1oo2 (Dual-Channel Evaluation)',
    aka: 'One-out-of-Two Redundant Safety Architecture',
    category: 'Safety & HMI',
    definition:
      'A fail-safe wiring and evaluation mode where a safety device (like an E-Stop or guard switch) uses two independent normally-closed contacts. If EITHER channel opens—or if the two channels disagree beyond the discrepancy time—the F-DI trips safe immediately.',
    example:
      'If one contact of an E-Stop mushroom button welds shut internally, pressing E-Stop still opens Channel 2; 1oo2 evaluation detects the discrepancy, stops the press safely, and blocks restart until repaired.',
  },
  {
    term: 'Passivation & ACK_GL',
    aka: 'Fail-Safe Channel Isolation & Global Reintegration',
    category: 'Safety & HMI',
    definition:
      'When a PROFIsafe F-module detects a discrepancy, short circuit, or communication drop, the F-CPU "passivates" it—substituting safe 0 values so equipment cannot run. After the fault is physically fixed, the operator must trigger ACK_GL (or ACK_REI) to reintegrate the module.',
    example:
      'After an electrician fixes a pinched light-curtain cable, the yellow F-DI card stays passivated (red LED blinking) until the operator presses the illuminated Safety Reset button wired to ACK_GL.',
  },
  {
    term: 'GMP / 21 CFR Part 11 (Change Control)',
    aka: 'Regulated Validation & Audit Trail Discipline',
    category: 'Safety & HMI',
    definition:
      'Strict pharmaceutical, medical, and food-safety regulations governing any PLC/HMI software modification. Requires formal Change Request approval, pre-change .zap archive, Offline/Online Compare verification, documented IQ/OQ testing, and traceable electronic audit logs.',
    example:
      'In a GMP pharma plant you NEVER make "quick undocumented edits" on a running PLC—every single timer tweak is logged under a Change Control ticket with before/after backups and QA sign-off.',
  },
];
