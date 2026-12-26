import { CourseModule } from '../types/course';

export const MODULES_PART_3: CourseModule[] = [
  // =========================================================================
  // MODULE 7 — Analog Signals (0–27648), Scaling & PID_Compact Control
  // =========================================================================
  {
    id: 'm7',
    number: 7,
    shortTitle: 'Analog & PID',
    title: 'Analog Signals (0–27648), Scaling & PID_Compact Control',
    subtitle: 'Master 4–20 mA live-zero wiring, Siemens NORM_X/SCALE_X math, noise filtering, hysteresis alarms, and deterministic OB30 closed-loop PID tuning.',
    estimatedTime: '2.5 hrs',
    heroImage: './images/m7-analog-pid.jpg',
    heroCaption: 'Industrial process instrumentation, 4–20 mA analog loops, and closed-loop PID_Compact control.',
    theme: {
      name: 'Gold / Amber',
      hex: '#EAB308',
      hexDark: '#CA8A04',
      bgSoft: '#FEFCE8',
      bgSoftDark: '#422006',
      border: '#FEF08A',
      borderDark: '#854D0E',
      text: '#A16207',
      textDark: '#FACC15',
      badgeBg: '#FEF9C3',
      gradient: 'from-amber-500 to-yellow-500',
      ring: 'ring-amber-500/30',
    },
    skillsGained: [
      'Choose between 4–20 mA, 0–10 V, and PT100/RTD analog channels and detect wire breaks instantly',
      'Scale raw Siemens 0–27648 integers into engineering units using NORM_X and SCALE_X in LAD & SCL',
      'Eliminate noisy transmitter jitter and alarm chatter using low-pass filters and hysteresis deadbands',
      'Configure, tune, and safely run PID_Compact inside a deterministic OB30 Cyclic Interrupt',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // M7-L1
      // ---------------------------------------------------------------------
      {
        id: 'm7-l1',
        title: 'Industrial Analog Signals, 0–27648 & NORM_X / SCALE_X',
        duration: '45 min',
        summary: 'Learn why factories prefer 4–20 mA over 0–10 V, decode the Siemens 0–27648 raw integer range and wire-break fault codes, and build reusable NORM_X + SCALE_X scaling blocks.',
        keyTakeaways: [
          '4–20 mA uses a "live zero" (4 mA = 0%), allowing the PLC to immediately distinguish a 0 bar reading from a cut wire (0 mA = -32768).',
          'Siemens S7-1200/1500 analog modules map 0–100% rated range to 0..27648 (INT), leaving headroom up to 32511 for overrange measurements.',
          'Always chain NORM_X (raw INT → 0.0..1.0 REAL) into SCALE_X (0.0..1.0 → engineering units) for inputs, and reverse + LIMIT clamp for analog outputs (%QW).',
        ],
        sections: [
          {
            heading: '1. Industrial Analog Signal Types: 4–20 mA vs. 0–10 V vs. PT100',
            paragraphs: [
              'Digital sensors only know ON or OFF. Real industrial processes—cleanroom differential pressure, pasteurizer temperature, hydraulic clamping force, surge tank level, and conveyor VFD speed—are continuous physical quantities. Analog Input (AI) cards digitize these signals into signed 16-bit integers (`INT`) at `%IW` addresses, while Analog Output (AQ) cards convert `%QW` integers back into voltage or current to drive proportional valves and VFDs.',
              'Before writing a single line of scaling code, you must understand the three dominant electrical standards on factory floors—and why **4–20 mA** is the undisputed king of industrial instrumentation.',
            ],
            cards: [
              {
                title: '4–20 mA Current Loop',
                badge: 'Factory Standard',
                metric: 'Live Zero + Noise Immune',
                points: [
                  'Current is identical everywhere in a series loop—no voltage drop over 100 m+ cable runs.',
                  'Live zero (4 mA = 0%): a cut wire or dead transmitter drops to 0 mA, triggering instant wire-break detection.',
                  'High immunity to electromagnetic interference (EMI) near VFDs and contactors.',
                  'Supports 2-wire loop-powered transmitters (sensor draws its own operating power from the 4 mA baseline).',
                ],
              },
              {
                title: '0–10 V Voltage Signal',
                badge: 'Short-Run / Cabinet',
                metric: 'No Wire-Break Detect',
                points: [
                  'Common inside the control cabinet (potentiometers, VFD analog references, short-range laser sensors).',
                  'Cannot tell the difference between "real 0%" and "unplugged wire" because both read 0.0 V.',
                  'Long cables introduce resistance voltage drop (reading low) and pick up EMI noise.',
                  'Must use shielded twisted-pair cable grounded at one end (cabinet side) to prevent ground loops.',
                ],
              },
              {
                title: 'PT100 / PT1000 (RTD)',
                badge: 'Direct Temperature',
                metric: 'Raw Value = °C × 10',
                points: [
                  'Resistance Temperature Detector: platinum element reads 100.0 Ω at 0 °C (PT100) and changes linearly with temperature.',
                  'Wired directly to a Siemens RTD module (e.g., AI 4xRTD) in 2-, 3-, or 4-wire mode (4-wire compensates lead resistance).',
                  'CRITICAL DIFFERENCE: Does NOT use 0–27648! Siemens RTD cards deliver temperature directly in tenths of a degree (`235` = `23.5 °C`).',
                  'Simply convert `INT_TO_REAL` and divide by `10.0` (or `100.0` in Climatic mode).',
                ],
              },
            ],
          },
          {
            heading: '2. The Siemens Magic Number: 0 to 27648 (and Fault Ranges)',
            paragraphs: [
              'Every newcomer to Siemens asks: *"Why `27648` instead of `32767` or `10000`?"* Because a signed 16-bit `INT` maxes out at `32767`, Siemens reserves the band between `27649` and `32511` (~118.5% of nominal range) as an **Overrange** cushion. If a 0–10 bar sensor briefly spikes to 10.6 bar, you still see an accurate `10.6 bar` reading instead of clipping blindly at `10.0 bar`.',
              'Even more important: on a `4–20 mA` channel, values below `0` immediately tell your PLC whether the transmitter is merely slightly under-zero (underrange) or completely disconnected (wire break).',
            ],
            table: {
              headers: ['Raw %IW (DEC)', 'Raw (HEX)', '4–20 mA Signal', '0–10 V Signal', 'Siemens Status & Meaning'],
              rows: [
                ['32767', '16#7FFF', '> 22.81 mA', '> 11.76 V', 'OVERFLOW — Short circuit, wrong range, or severe over-limit'],
                ['27649 .. 32511', '6C01 .. 7EFF', '20.001 .. 22.81 mA', '10.001 .. 11.76 V', 'Overrange — Valid linear measurement above 100% nominal'],
                ['27648', '16#6C00', '20.000 mA', '10.000 V', '100.0% Nominal Upper Limit'],
                ['13824', '16#3600', '12.000 mA', '5.000 V', '50.0% Midpoint of Nominal Range'],
                ['0', '16#0000', '4.000 mA', '0.000 V', '0.0% Nominal Lower Limit'],
                ['-1 .. -4864', 'FFFF .. ED00', '3.999 .. 1.185 mA', 'Negative (bipolar)', 'Underrange — Slightly below 4 mA (sensor drift / slight vacuum)'],
                ['-32768 (< -4864)', '16#8000', '< 1.185 mA (0 mA)', 'N/A (0–10V reads 0)', 'UNDERFLOW / WIRE BREAK — Open loop, cut cable, or unpowered transmitter'],
              ],
            },
            callout: {
              variant: 'devBridge',
              title: 'Software / Arduino Developer Bridge: analogRead() vs. S7-1500 %IW',
              body: 'On Arduino, `analogRead(A0)` returns an unsigned `0..1023` (10-bit) integer and you call `map()`. On Siemens S7-1200/1500, the ADC resolution (12 to 16 bits) is ALWAYS left-aligned into a standard signed `INT` normalized to `0..27648` (`-27648..+27648` for bipolar `±10 V`). That means upgrading from a 12-bit card to a 16-bit High-Feature card requires ZERO code changes—only higher precision in the least significant bits!',
            },
          },
          {
            heading: '3. Scaling Inputs & Unscaling Outputs with NORM_X and SCALE_X',
            paragraphs: [
              'In TIA Portal (S7-1200/1500), scaling is always a clean two-step pipeline: **`NORM_X`** normalizes the raw `INT` (`0..27648`) into a dimensionless `REAL` fraction (`0.0..1.0`), and **`SCALE_X`** projects that `0.0..1.0` fraction onto your physical engineering range (e.g., `0.0..16.0 bar` or `-20.0..120.0 °C`).',
              'For **Analog Outputs (`%QW`)**, you reverse the direction: normalize your engineering command (`0.0..100.0 %` valve opening) into `0.0..1.0`, clamp it with `LIMIT(MN := 0.0, IN := #rNorm, MX := 1.0)` so bad math can never overflow the output card, and `SCALE_X` it to `0..27648` (`INT`).',
            ],
            codeBlock: {
              language: 'scl',
              title: 'FC_ScaleAnalogIn (SCL) — Production-Grade 4–20 mA Scaling with Wire-Break Detection',
              code: `// Inputs:  iRawVal (INT), rEngMin (REAL), rEngMax (REAL)
// Outputs: rEngVal (REAL), bWireBreak (BOOL), bOverRange (BOOL)
// Temp:    rNorm (REAL)

// 1. Hardware Diagnostic Checks (Siemens 4-20 mA thresholds)
#bWireBreak := (#iRawVal < -4864);    // < 1.185 mA or -32768 (16#8000)
#bOverRange := (#iRawVal > 32511);    // > 22.81 mA or  32767 (16#7FFF)

// 2. Two-Step Normalization & Scaling (NORM_X -> SCALE_X)
IF #bWireBreak OR #bOverRange THEN
    #rEngVal := 0.0;                  // Fail-safe value (or hold last safe state)
ELSE
    #rNorm   := NORM_X(MIN := 0, VALUE := #iRawVal, MAX := 27648);
    #rEngVal := SCALE_X(MIN := #rEngMin, VALUE := #rNorm, MAX := #rEngMax);
END_IF;`,
              caption: 'In LAD, place NORM_X (INT → REAL) and SCALE_X (REAL → REAL) in series on the same network, connected via a Temp REAL tag.',
            },
            callout: {
              variant: 'warning',
              title: 'Watch Out for Data Types in LAD NORM_X / SCALE_X!',
              body: 'A classic beginner bug in TIA Portal LAD is leaving `NORM_X` set to `INT → INT` instead of `INT → REAL`. If the output type is `INT`, `0.5` gets rounded to `0` or `1`, turning your analog sensor into a clumsy digital switch! Always check the blue dropdown selectors inside both instruction boxes: `NORM_X: INT → REAL`, then `SCALE_X: REAL → REAL`.',
            },
          },
          {
            heading: '4. Interactive Lab: Analog Scaling & 4–20 mA Wire-Break Simulator',
            paragraphs: [
              'Drag the physical sensor signal below, switch between `4–20 mA`, `0–10 V`, and `PT100`, simulate a cut sensor wire, and inspect live `%IW` integer values, `NORM_X` fractions, and scaled engineering units.',
            ],
            labId: 'analog-scaling-lab',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M7-L2
      // ---------------------------------------------------------------------
      {
        id: 'm7-l2',
        title: 'Noise Filtering, Alarm Hysteresis & Sensor Calibration',
        duration: '40 min',
        summary: 'Tame jittery factory sensors using hardware smoothing and SCL low-pass filters, stop alarm flooding with hysteresis deadbands, and implement traceable calibration offsets.',
        keyTakeaways: [
          'Fix noise at the source first: shielded cables grounded at one end + TIA Hardware Config 50/60 Hz interference suppression and channel smoothing.',
          'An SCL first-order Low-Pass Filter (EMA) smooths jitter with O(1) memory and zero arrays: y := y + alpha * (x - y).',
          'Never trigger alarms on a raw `>=` comparison alone—always combine Hysteresis (deadband) + a debounce TON timer to prevent alarm chatter.',
        ],
        sections: [
          {
            heading: '1. Why Real Factory Analog Signals Are Never Perfectly Still',
            paragraphs: [
              'In a simulator, `13824` stays rock-solid at `5.00 bar`. On a real production line, that same pressure transmitter flickers `4.94 → 5.08 → 4.97 → 5.11 bar` every 100 milliseconds. Common culprits include positive-displacement pump pulsations, sloshing liquid inside mixing tanks, pneumatic valve hammer, and high-frequency PWM noise radiated by nearby SINAMICS VFDs.',
              'Before writing filter code, always verify the **Hardware Configuration** of your Siemens AI card in TIA Portal (`Device configuration → AI module → Properties → Inputs → Channel X`):',
            ],
            bullets: [
              {
                label: 'Interference Frequency Suppression (50 Hz / 60 Hz)',
                detail: 'Matches your factory mains AC frequency (50 Hz in Europe/Macedonia, 60 Hz in North America) so the ADC integration window cancels AC mains hum automatically.',
              },
              {
                label: 'Hardware Smoothing (None / Weak / Medium / Strong)',
                detail: 'Built-in digital averaging inside the AI module firmware. Great for slow thermal or tank-level sensors, though it adds conversion latency—keep it `None` or `Weak` for fast hydraulic force loops.',
              },
              {
                label: 'Wire-Break Diagnostics Checkbox',
                detail: 'Must be explicitly enabled per channel in AI module properties if you want the PLC Diagnostics Buffer and channel LED to turn red automatically on an open 4–20 mA loop.',
              },
            ],
          },
          {
            heading: '2. Software Filtering in SCL: First-Order Low-Pass vs. Moving Average',
            paragraphs: [
              'When hardware smoothing is not enough—or when you want operators/engineers to adjust damping time from an HMI maintenance screen—implement a digital filter inside a reusable `FB_AnalogInput`.',
              'The workhorse of industrial automation is the **First-Order Low-Pass Filter** (also called an Exponential Moving Average, or PT1 element). It behaves identically to an analog RC filter, requires only one `Static` `REAL` variable (`#rFiltered`), and runs in nanoseconds.',
            ],
            cards: [
              {
                title: 'First-Order Low-Pass (EMA / PT1)',
                badge: 'Recommended Default',
                metric: '1 Static REAL Variable',
                points: [
                  'Formula: `y := y + alpha * (x - y)`, where `alpha = dt / (tau + dt)` (or fixed `0.05..0.3`).',
                  'Smooth exponential settling with zero ring-buffer arrays to manage.',
                  'Lower `alpha` (e.g., `0.05`) = heavier smoothing, slower step response; higher `alpha` (`0.5`) = faster, noisier.',
                  'Remember to initialize `#rFiltered := #rRawScaled` on first scan (`#bFirstScan`) so the value does not ramp slowly up from `0.0` at PLC power-up!',
                ],
              },
              {
                title: 'Moving Average (Ring Buffer)',
                badge: 'Periodic Pulsation',
                metric: 'Array[0..N-1] of REAL',
                points: [
                  'Averages the exact last `N` samples (e.g., 10 samples taken every 100 ms = 1.0 s window).',
                  'Ideal when noise has a known repeating period (such as a piston pump or rotating mixer blade).',
                  'Uses a circular index pointer (`#iIdx := (#iIdx + 1) MOD N`) to avoid shifting array elements every scan.',
                  'Slightly higher memory footprint and sharp step delay equal to the window length.',
                ],
              },
            ],
          },
          {
            heading: '3. Alarm Hysteresis (Deadband) & Calibration Offsets',
            paragraphs: [
              'Imagine a high-temperature alarm set at `85.0 °C`. If a heater hovers around `85.0 °C` with `±0.2 °C` noise (`84.9 → 85.1 → 84.8 → 85.2`), a naive `IF #rTemp >= 85.0` comparison fires and clears the alarm 20 times per minute! That floods the HMI alarm log, drives operators crazy, and can rapidly cycle cooling valves or contactors to destruction.',
              'The cure is **Hysteresis (Deadband) + On-Delay Debounce (`TON`)**: the High Alarm latches TRUE at `>= 85.0 °C` (held for `2.0 s`), and only clears once temperature drops safely below `85.0 - 2.0 = 83.0 °C`.',
            ],
            codeBlock: {
              language: 'scl',
              title: 'FB_AnalogConditioning (SCL) — Filter + Calibration Offset + Hysteresis Alarms',
              code: `// 1. Apply Calibrated Zero Offset (stored in retentive Parameters DB)
#rCalibrated := #rScaledRaw + #rCalOffset;

// 2. First-Order Low-Pass Filter (call in fixed cyclic OB or use small alpha)
IF NOT #sbInitDone THEN
    #srFiltered := #rCalibrated;      // Prevent slow startup ramp from 0.0
    #sbInitDone := TRUE;
ELSE
    #rAlpha     := LIMIT(MN := 0.01, IN := #rFilterFactor, MX := 1.0);
    #srFiltered := #srFiltered + #rAlpha * (#rCalibrated - #srFiltered);
END_IF;
#rProcessValue := #srFiltered;

// 3. High-Alarm with Hysteresis (Deadband) + Debounce TON
#tonHighDelay(IN := (#srFiltered >= #rHighLimit), PT := #tAlarmDelay);

IF #tonHighDelay.Q THEN
    #sbHighAlarm := TRUE;             // Trip at >= HighLimit for tAlarmDelay
ELSIF #srFiltered <= (#rHighLimit - #rHysteresis) THEN
    #sbHighAlarm := FALSE;            // Clear only after dropping below deadband
END_IF;

#bHighAlarm := #sbHighAlarm AND NOT #bSensorFault;`,
              caption: 'Notice how #bHighAlarm is masked when #bSensorFault (wire break) is active—report ONE clear root-cause alarm ("Sensor Wire Break") instead of cascading bogus Low/High alarms.',
            },
            callout: {
              variant: 'safety',
              title: 'Regulated / Pharma (GMP) Calibration Warning',
              body: 'Never hide a hardcoded calibration hack like `+ 1.35` inside an FC or FB! In ISO/GMP/food/pharma factories, sensors are periodically calibrated by instrumentation technicians using certified Fluke loop calibrators or dry-block ovens. Always expose `CalOffset` (with tight min/max guardrails, e.g., `±2.0 °C`) via a password-protected HMI Calibration screen backed by a retentive DB and WinCC Audit Trail.',
            },
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M7-L3
      // ---------------------------------------------------------------------
      {
        id: 'm7-l3',
        title: 'Closed-Loop Control with PID_Compact & Cyclic Interrupts (OB30)',
        duration: '55 min',
        summary: 'Understand P, I, and D intuition on real factory loops, learn why PID_Compact MUST run in OB30 rather than OB1, and master Pretuning, Fine Tuning, and bumpless Manual/Auto transfer.',
        keyTakeaways: [
          'Always call PID_Compact inside a deterministic Cyclic Interrupt (OB30, e.g., 100 ms)—NEVER in OB1 whose variable scan time corrupts Integral and Derivative math.',
          'Proportional reacts to present error, Integral removes steady-state offset (smaller Ti = stronger integral in Siemens!), and Derivative dampens overshoot.',
          'Wire safe sensor-fault fallbacks and bumpless Manual/Auto transfers (Mode = 4 Manual, Mode = 3 Auto) so valves and heaters never slam violently.',
        ],
        sections: [
          {
            heading: '1. Why PID_Compact MUST Live in OB30 (Never OB1!)',
            paragraphs: [
              'A **Closed-Loop PID Controller** continuously compares your target **Setpoint (`SP`)** against the measured **Process Value (`PV`)**, computes the error `e(t) = SP - PV`, and adjusts the **Manipulated Variable / Output (`MV`, 0–100%)**—such as a steam control valve, heater solid-state relay (PWM), or VFD pump speed—to hold `PV` right on `SP` even when disturbances occur.',
              'In Siemens TIA Portal, the built-in **`PID_Compact`** Technology Object handles scaling, anti-windup, PWM output, pretuning, and HMI faceplates out of the box. **Rule #1:** `PID_Compact` MUST be called inside a **Cyclic Interrupt OB (`OB30`, typically 100 ms)**—never in `OB1`.',
            ],
            callout: {
              variant: 'warning',
              title: 'The OB1 PID Trap',
              body: '`OB1` runs as fast as the CPU can finish—its cycle time fluctuates from 3 ms to 28 ms depending on active stations, HMI requests, and communication load. Integral accumulation and Derivative slope (`de/dt`) rely on a rock-solid constant sampling time `Δt`. Calling `PID_Compact` in `OB1` causes erratic output kicks, broken auto-tuning, and ErrorBits warning about sampling-time jitter. Create `OB30` (`Cyclic interrupt`, cycle time `100 ms` for thermal/level or `20–50 ms` for fast pressure/flow) and place all `PID_Compact` calls inside it.',
            },
          },
          {
            heading: '2. P, I, and D Intuition on Real Factory Processes',
            paragraphs: [
              'You do not need Laplace transforms to tune 95% of industrial PID loops well. You need solid physical intuition for what each term pushes against—and the **Siemens sign/unit convention** for `Ti` and `Td`.',
            ],
            table: {
              headers: ['Term', 'Siemens Parameter', 'What It Does Physically', 'Too Aggressive Symptom', 'Typical Factory Role'],
              rows: [
                ['Proportional (P)', 'Gain (Kp)', 'Pushes output immediately in proportion to current error (`SP - PV`).', 'Continuous ringing / oscillation around setpoint.', 'Fast initial response (heater barrel, VFD pressure booster). Alone, leaves permanent steady-state offset.'],
                ['Integral (I)', 'Ti (Integration time, s)', 'Accumulates lingering error over time to push steady-state error to ZERO.', 'Slow swinging overshoot & integral windup. NOTE: Smaller Ti = STRONGER I action!', 'Essential on almost every factory loop (cleanroom ΔP, tank level, temperature). Set Ti = 0 to disable.'],
                ['Derivative (D)', 'Td (Derivative time, s)', 'Brakes the output based on how FAST `PV` is approaching `SP` (`de/dt`).', 'Wild valve/SSR chatter because it amplifies sensor noise!', 'Useful on slow thermal barrels with large thermal inertia. Keep Td = 0 (PI-only!) on noisy flow & pressure loops.'],
              ],
            },
          },
          {
            heading: '3. Configuring, Tuning & Bumpless Manual/Auto Switching',
            paragraphs: [
              'Siemens `PID_Compact` (V2.x) uses a clean state-machine `Mode` input (`0 = Inactive`, `1 = Pretuning`, `2 = Fine tuning`, `3 = Automatic`, `4 = Manual`) activated on a rising edge of `ModeActivate`. Follow this commissioning workflow on the shop floor:',
            ],
            steps: [
              {
                step: 1,
                title: 'Add OB30 & Drop PID_Compact Technology Object',
                detail: 'Add a new Cyclic Interrupt block (`OB30`, 100 ms). From `Instructions → Technology → PID Control → Compact PID`, drag `PID_Compact` into `OB30`. TIA Portal creates a Technology Object DB under `Technology objects` in the Project Tree.',
              },
              {
                step: 2,
                title: 'Configure I/O & Output Mode in Technology Object Wizard',
                detail: 'Click the Configuration (toolbox) icon on `PID_Compact`. Choose controller type (`Temperature`, `Pressure`, `Flow`), select `Input` (your already-scaled & filtered REAL `PV`) or `Input_PER` (raw `%IW`), and select `Output` (`0..100%` REAL), `Output_PER` (raw `%QW`), or `Output_PWM` (boolean pulse output for solid-state heater relays!).',
                proTip: 'Using scaled `Input` (REAL) from your own `FB_AnalogConditioning` gives you full control over filtering, calibration offsets, and wire-break interlocks.',
              },
              {
                step: 3,
                title: 'Run Pretuning vs. Fine Tuning in Commissioning View',
                detail: 'Click the Commissioning (monitor) icon on `PID_Compact` while online. Use **Pretuning** when starting from cold/steady state with a large step (`|SP - PV| > 30%` of range)—it injects a clean step and measures dead time + slope. Use **Fine Tuning** once already near operating setpoint to polish disturbance rejection.',
                proTip: 'After tuning succeeds, ALWAYS click "Upload PID parameters" (copy Online start values → Offline project) so a CPU power cycle does not erase your freshly tuned gains!',
              },
              {
                step: 4,
                title: 'Wire Safe Fault Fallback & Bumpless Manual/Auto Transfer',
                detail: 'When a sensor wire breaks (`bSensorFault`) or machine stops (`NOT bRunEnable`), switch `PID_Compact` to `Mode = 4` (Manual) with `ManualValue = 0.0` (safe closed valve / heater OFF). When switching Manual → Auto, `PID_Compact` automatically initializes its internal I-term from the current manual output for a smooth, **bumpless transfer**.',
              },
            ],
            codeBlock: {
              language: 'scl',
              title: 'OB30 (100 ms Cyclic Interrupt) — Safe PID_Compact Call with Fault Interlock',
              code: `// Determine desired PID Mode (3 = Auto, 4 = Manual)
IF "DB_Alarms".bTempSensorWireBreak OR NOT "DB_Machine".bHeatingEnabled THEN
    #iTargetMode := 4;              // Force Manual safe state
    #rSafeManual := 0.0;            // Heater 0% (OFF)
ELSIF "DB_HMI".bHeaterManualMode THEN
    #iTargetMode := 4;              // Operator Manual override
    #rSafeManual := LIMIT(MN := 0.0, IN := "DB_HMI".rManualPercent, MX := 100.0);
ELSE
    #iTargetMode := 3;              // Automatic Closed-Loop Control
    #rSafeManual := "PID_BarrelZone1".Output;  // Track output for bumpless switch
END_IF;

// Trigger ModeActivate on mode change
#bModeChanged := (#iTargetMode <> #siLastMode);
#siLastMode   := #iTargetMode;

"PID_BarrelZone1"(
    Setpoint      := "DB_Recipe".rZone1Setpoint,
    Input         := "DB_Process".rZone1Temp_C,
    ManualEnable  := (#iTargetMode = 4),
    ManualValue   := #rSafeManual,
    Mode          := #iTargetMode,
    ModeActivate  := #bModeChanged,
    Reset         := "DB_HMI".bResetFaults,
    Output_PWM    => "qSSR_Zone1Heater"
);`,
              caption: 'Notice how #rSafeManual tracks "PID_BarrelZone1".Output while in Auto so switching Auto → Manual never causes an output jump.',
            },
          },
          {
            heading: '4. Interactive Lab: Live PID_Compact Process Tuner',
            paragraphs: [
              'Adjust `Kp` (Gain), `Ti` (Integral time), and `Td` (Derivative time) on a simulated industrial thermal/pressure loop, inject a load disturbance, toggle Manual/Auto, and observe overshoot, settling time, and steady-state error in real time.',
            ],
            labId: 'pid-tuner-lab',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm7-q1',
        moduleId: 'm7',
        scenario: 'During production, a 4–20 mA tank pressure transmitter wired to `%IW64` suddenly reports a raw integer value of `-32768` (`16#8000`).',
        question: 'What is the most likely physical cause of this reading?',
        options: [
          'Open circuit / wire break or lost 24 V power to the 4–20 mA transmitter (0 mA on loop).',
          'The tank pressure has exceeded the sensor maximum limit (Overrange).',
          'The tank is at exactly 0.0 bar atmospheric pressure.',
          'The `SCALE_X` block has its `MIN` and `MAX` parameters swapped.',
        ],
        correctIndex: 0,
        explanation: 'On a Siemens 4–20 mA analog input, 0.0% (4 mA) reads `0`, underrange goes down to `-4864` (~1.185 mA), and anything below that—such as 0 mA from a cut wire or unpowered transmitter—reports Underflow (`-32768` / `16#8000`).',
      },
      {
        id: 'm7-q2',
        moduleId: 'm7',
        scenario: 'A 4–20 mA pressure sensor rated `0.0 to 10.0 bar` is connected to a Siemens S7-1500 analog input. Online monitoring shows `%IW80 = 13824`.',
        question: 'What engineering pressure will a properly configured `NORM_X` + `SCALE_X` pipeline calculate?',
        options: [
          '2.5 bar',
          '4.2 bar',
          '5.0 bar',
          '13.8 bar',
        ],
        correctIndex: 2,
        explanation: 'Siemens nominal range is `0..27648`. `NORM_X(0, 13824, 27648) = 0.50`. Then `SCALE_X(0.0, 0.50, 10.0) = 5.0 bar`.',
      },
      {
        id: 'm7-q3',
        moduleId: 'm7',
        scenario: 'You wire a 3-wire `PT100` sensor directly to a Siemens `AI 4xRTD` module configured for `PT100 Standard`. Online, `%IW96` reads `245`.',
        question: 'How do you convert `%IW96` into degrees Celsius (`REAL`)?',
        options: [
          'Pass `%IW96` through `NORM_X (0..27648)` and `SCALE_X (0.0..100.0)` — result `0.89 °C`.',
          'Subtract `4000` to remove the 4 mA offset.',
          'Multiply `%IW96` by `0.01` — result `2.45 °C`.',
          'Convert `INT_TO_REAL(%IW96)` and divide by `10.0` — result `24.5 °C`.',
        ],
        correctIndex: 3,
        explanation: 'Siemens RTD/Thermocouple modules do NOT use the 0–27648 scale. In Standard mode, the card firmware directly outputs temperature in tenths of a degree (`INT`), so `245 / 10.0 = 24.5 °C`.',
      },
      {
        id: 'm7-q4',
        moduleId: 'm7',
        scenario: 'A cleanroom pressure transmitter fluctuates between `14.9 Pa` and `15.2 Pa`. Your High Warning threshold is `15.0 Pa`, and operators complain the HMI alarm horn beeps on and off every 2 seconds.',
        question: 'What is the proper engineering fix for this alarm chatter?',
        options: [
          'Disable the alarm on the HMI so operators are not disturbed.',
          'Add an alarm hysteresis (deadband, e.g., clear at `<= 14.0 Pa`) combined with a short debounce `TON` timer.',
          'Increase `OB1` cycle time to 500 ms so the PLC checks the sensor less often.',
          'Change the analog input range from 4–20 mA to 0–10 V.',
        ],
        correctIndex: 1,
        explanation: 'Hysteresis (different trip and clear thresholds) plus a brief on-delay `TON` eliminates rapid chattering around a boundary while preserving full safety/process visibility.',
      },
      {
        id: 'm7-q5',
        moduleId: 'm7',
        scenario: 'A junior engineer places three `PID_Compact` heater controllers inside `Main [OB1]`. During commissioning, Pretuning fails intermittently and temperature oscillates whenever the HMI screen changes.',
        question: 'Why did placing `PID_Compact` inside `OB1` cause this problem?',
        options: [
          '`OB1` cannot access `REAL` floating-point numbers.',
          '`PID_Compact` can only be called once per PLC.',
          '`OB1` has a variable scan time, whereas `PID_Compact` requires a deterministic fixed sampling interval (`OB30`) for accurate Integral and Derivative calculations.',
          'Heater SSR outputs cannot be updated from `OB1`.',
        ],
        correctIndex: 2,
        explanation: 'Integral and Derivative control math depend directly on a constant `Δt`. Always call `PID_Compact` inside a Cyclic Interrupt (`OB30`, e.g., 100 ms).',
      },
      {
        id: 'm7-q6',
        moduleId: 'm7',
        scenario: 'A heating zone uses P-only control (`Gain = 2.0`, `Ti = 0`, `Td = 0`) with a Setpoint of `120.0 °C`. The temperature stabilizes smoothly with zero oscillation, but stays permanently stuck at `116.5 °C`.',
        question: 'What phenomenon is this, and how do you eliminate the `3.5 °C` gap?',
        options: [
          'Steady-state offset — enable Integral action (`Ti > 0`) so accumulated error drives output until `PV` reaches `120.0 °C`.',
          'Derivative kick — increase `Td` to 10 seconds.',
          'Wire break — replace the thermocouple immediately.',
          'Integral windup — reduce `Gain` to `0.1`.',
        ],
        correctIndex: 0,
        explanation: 'Pure Proportional control requires a non-zero error (`SP - PV`) to sustain a non-zero heater output against heat loss. Adding Integral action (`Ti`) eliminates steady-state offset.',
      },
      {
        id: 'm7-q7',
        moduleId: 'm7',
        scenario: 'A `PID_Compact` temperature loop is controlling a 10 kW steam valve in Automatic mode (`Mode = 3`). Suddenly the temperature probe wire breaks, causing the raw AI to drop to `-32768`.',
        question: 'If you have NO wire-break interlock, what dangerous thing can happen, and how should your code respond?',
        options: [
          'Nothing happens because `PID_Compact` automatically heats to 50%.',
          'You should increase `Ti` to `9999 s` and keep running in Auto.',
          'The PLC automatically switches the valve to 4–20 mA voltage mode.',
          'If unguarded, scaling `-32768` looks extremely cold, so PID slams the steam valve to 100% overheating the batch! Your code must detect wire break and force `PID_Compact` to Manual (`Mode = 4`) with a safe output (`0%`).',
        ],
        correctIndex: 3,
        explanation: 'An unguarded sensor failure can trick a PID loop into full-throttle runaway heating/pressurization. Always latch a sensor fault and force `PID_Compact` into safe Manual/Inactive (`0%` or safe fail-state).',
      },
    ],
  },

  // =========================================================================
  // MODULE 8 — PROFINET, Industrial Networks & Distributed I/O
  // =========================================================================
  {
    id: 'm8',
    number: 8,
    shortTitle: 'PROFINET & I/O',
    title: 'PROFINET, Industrial Networks & Distributed I/O',
    subtitle: 'Master PROFINET Device Names vs. IP addresses, GSDML integration, MRP ring redundancy, IO-Link smart sensors, OPC UA/TCP bridging, and red BF/ERROR LED troubleshooting.',
    estimatedTime: '2.5 hrs',
    heroImage: './images/m8-profinet.jpg',
    heroCaption: 'Deterministic PROFINET industrial Ethernet connecting S7-1500 CPUs, ET 200SP racks, drives, and vision cameras.',
    theme: {
      name: 'Deep Teal',
      hex: '#14B8A6',
      hexDark: '#0D9488',
      bgSoft: '#F0FDFA',
      bgSoftDark: '#042F2E',
      border: '#99F6E4',
      borderDark: '#115E59',
      text: '#0F766E',
      textDark: '#2DD4BF',
      badgeBg: '#CCFBF1',
      gradient: 'from-teal-500 to-emerald-600',
      ring: 'ring-teal-500/30',
    },
    skillsGained: [
      'Distinguish IO-Controller vs. IO-Device roles and explain why PROFINET Device Name outranks IP address',
      'Integrate 3rd-party Festo, Keyence, Cognex, or SEW hardware via GSDML files and configure RT/IRT update times',
      'Design resilient Star, Line, and MRP Ring topologies alongside IO-Link smart sensors and OPC UA/TCP links',
      'Diagnose and clear red BF / ERROR LEDs rapidly using Topology View, Accessible Devices, and PRONETA',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // M8-L1
      // ---------------------------------------------------------------------
      {
        id: 'm8-l1',
        title: 'PROFINET IO Fundamentals: Device Names, DCP, GSDML & RT vs. IRT',
        duration: '45 min',
        summary: 'Understand how a Siemens IO-Controller discovers distributed ET 200SP racks, valve islands, and vision cameras using PROFINET Device Names, DCP, and vendor GSDML files.',
        keyTakeaways: [
          'In PROFINET, the Device Name is MORE important than the IP address: the PLC finds devices by Name via Layer-2 DCP and automatically pushes their IP address.',
          '3rd-party hardware (Festo valve islands, Cognex/Keyence vision cameras, SMC blocks) is added to TIA Portal via vendor-supplied GSDML XML files.',
          'PROFINET RT (1–512 ms) covers 95% of factory I/O and VFDs; PROFINET IRT (< 1 ms, < 1 µs jitter) is reserved for synchronized multi-axis servo motion.',
        ],
        sections: [
          {
            heading: '1. IO-Controller vs. IO-Device Architecture',
            paragraphs: [
              'Modern factories rarely pull 400 individual sensor wires back to one massive central PLC rack. Instead, a single **S7-1500 CPU** sits in the main control panel and communicates over green industrial Ethernet (**PROFINET**) to compact distributed I/O islands mounted right on each machine station.',
              'Every PROFINET network is organized into three clear roles:',
            ],
            bullets: [
              {
                label: 'IO-Controller (The Brain)',
                detail: 'Typically your S7-1200 or S7-1500 PLC. It initiates cyclic real-time connections, assigns IP addresses to field devices on startup, and maps their remote inputs/outputs straight into `%I` and `%Q` memory.',
              },
              {
                label: 'IO-Device (The Field Hardware)',
                detail: 'Distributed stations controlled by the PLC: **Siemens ET 200SP** remote I/O racks, **Festo CPX/VTUG** pneumatic valve islands, **Cognex In-Sight / Keyence IV3** vision cameras, **SINAMICS G120/S120** VFDs, and IO-Link Masters.',
              },
              {
                label: 'IO-Supervisor (The Engineering Tool)',
                detail: 'Your laptop running TIA Portal or **Siemens PRONETA**—used temporarily for commissioning, naming devices, reading diagnostics, and topology verification.',
              },
            ],
          },
          {
            heading: '2. The #1 PROFINET Rule: Device Name Beats IP Address!',
            paragraphs: [
              'If you come from IT networking or embedded Linux, your instinct is to assign static IP addresses to every device and test with `ping`. **In PROFINET, IP addresses are secondary—the PROFINET Device Name is king!**',
              'When an S7-1500 boots up, it does NOT hunt for IP `192.168.0.15`. Instead, it sends a Layer-2 **DCP (Discovery and Configuration Protocol)** broadcast asking: *"Who on this Ethernet segment has the PROFINET Device Name `et200sp-st03-filler`?"* Once the ET 200SP replies with its MAC address, the PLC **automatically pushes** `192.168.0.15 / 255.255.255.0` to the device and launches the real-time cyclic I/O exchange.',
            ],
            callout: {
              variant: 'warning',
              title: 'Why a Single Character Typo Kills the Whole Station',
              body: 'PROFINET Device Names follow strict DNS rules: lowercase letters (`a-z`), digits (`0-9`), hyphens (`-`), and dots (`.`) only—**NO underscores (`_`) or spaces!** If TIA Portal expects `et200sp-st03` but someone named the physical module `et200sp-st3` (or left a brand-new replacement module blank), the PLC will flash red `ERROR / BF` forever—even if you manually set the right IP!',
            },
          },
          {
            heading: '3. Integrating 3rd-Party Hardware with GSDML Files & RT vs. IRT',
            paragraphs: [
              'Siemens hardware (ET 200SP, SINAMICS) already lives inside the TIA Portal Hardware Catalog. To add a **Festo valve manifold**, **Keyence barcode reader**, **Cognex camera**, or **SEW drive**, download its **GSDML file** (`GSDML-V2.42-Vendor-Device.xml`) from the manufacturer website and install it via **`Options → Manage general station description files (GSD)`**. Once installed, drag the device into `Devices & networks`, connect its green PROFINET line to the PLC, and drop its I/O submodules (e.g., `16 Bytes In / 16 Bytes Out`) into the Device View slots.',
              'You also choose the cyclic **Update Time** (default `2 ms` or `4 ms`) and real-time class (`RT` vs. `IRT`):',
            ],
            table: {
              headers: ['Feature', 'PROFINET RT (Real-Time)', 'PROFINET IRT (Isochronous Real-Time)'],
              rows: [
                ['Typical Cycle Time', '1 ms – 512 ms (typically 2–8 ms)', '250 µs – 4 ms (clock-synchronized)'],
                ['Timing Jitter', '~10–100 µs', '< 1 µs (hardware-reserved bandwidth)'],
                ['Hardware Requirements', 'Standard industrial switches (and unmanaged switches in emergencies)', 'Requires IRT-capable switches/devices + mandatory Topology View cabling match'],
                ['Typical Factory Uses', 'ET 200SP I/O, pneumatic valve islands, vision cameras, conveyors, standard VFDs (95% of factory lines)', 'Multi-axis synchronized servo camming (SINAMICS S120), high-speed printing & packaging'],
              ],
            },
            callout: {
              variant: 'devBridge',
              title: 'Developer Bridge: Why PROFINET Doesn’t Use TCP/IP for I/O',
              body: 'TCP/IP has three-way handshakes, retries, and variable stack latency—great for web APIs, terrible for deterministic 2 ms machine control. PROFINET RT skips Layer 3/4 completely for cyclic I/O frames and rides directly on **Layer 2 Ethernet (EtherType `0x8892`)** with VLAN Priority 6! Standard TCP/IP (HTTP, OPC UA, TIA downloads) still shares the exact same green Ethernet cable in the leftover bandwidth without delaying real-time I/O.',
            },
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M8-L2
      // ---------------------------------------------------------------------
      {
        id: 'm8-l2',
        title: 'Topology, MRP Ring Redundancy, IO-Link & Factory IT/OT Protocols',
        duration: '45 min',
        summary: 'Design fault-tolerant Star, Line, and MRP Ring networks with SCALANCE switches, harness IO-Link smart sensors, and bridge PLC data to MES/SCADA/Python via OPC UA, Modbus TCP, and OUC.',
        keyTakeaways: [
          'An MRP Ring (1 Manager + up to 50 Clients) heals a broken Ethernet cable in < 200 ms with zero machine downtime.',
          'IO-Link turns dumb 3-wire sensors into smart devices with Automatic Device Replacement (Data Storage) and predictive dirty-lens diagnostics.',
          'Use OPC UA or Open User Communication (TSEND_C/TRCV_C) to safely exchange data with MES, SCADA, or Python apps without exposing raw PLC memory.',
        ],
        sections: [
          {
            heading: '1. Star vs. Line vs. MRP Ring Topology & Managed Switches',
            paragraphs: [
              'Most PROFINET field devices (ET 200SP, SINAMICS drives, HMI panels) include a built-in **2-port switch** (`P1` and `P2`). That lets you choose between three physical wiring architectures depending on machine layout and uptime criticality:',
            ],
            cards: [
              {
                title: 'Star Topology',
                badge: 'Simple & Clean',
                metric: 'Central Switch',
                points: [
                  'Every device runs a dedicated home-run cable back to a central switch in the main cabinet.',
                  'Unplugging Station 3 never disrupts Station 4.',
                  'Requires more cable length and more switch ports on long 40-meter packaging lines.',
                ],
              },
              {
                title: 'Line (Daisy-Chain)',
                badge: 'Lowest Cable Cost',
                metric: 'Single Point of Failure',
                points: [
                  'Cables hop station-to-station (`PLC → ST1 → ST2 → ST3 → ST4`) using each device’s 2-port switch.',
                  'Saves huge amounts of cable tray space along long conveyors.',
                  'RISK: If Station 2 loses power or a forklift clips cable 2, Stations 3 and 4 immediately drop offline!',
                ],
              },
              {
                title: 'MRP Ring Redundancy',
                badge: 'High Availability',
                metric: '< 200 ms Failover',
                points: [
                  'Connect the last station in a line back to the switch/PLC to close a physical loop.',
                  'One device acts as **MRP Manager** (blocks one ring port normally to prevent broadcast storms); all others are **MRP Clients**.',
                  'If ANY cable breaks, the Manager unblocks the backup path in < 200 ms—set Watchdog time > 200 ms so the line keeps running without tripping!',
                ],
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Why Industrial Managed Switches (SCALANCE) Beat Office Switches',
              body: 'Never install a cheap $25 unmanaged office switch inside a PROFINET machine cabinet! Unmanaged switches strip or block **LLDP** neighbor discovery packets (breaking TIA Topology View), cannot participate in **MRP rings**, lack PROFINET priority queuing, and cannot report port-down alarms into the PLC Diagnostics Buffer. Always specify industrial managed switches such as **Siemens SCALANCE XB200 / XC200**.',
            },
          },
          {
            heading: '2. IO-Link: Smart Sensors & Zero-Config Maintenance Swaps',
            paragraphs: [
              'Below PROFINET sits **IO-Link (IEC 61131-9)**—a point-to-point digital communication standard running over ordinary unshielded 3-wire M12 sensor cables (up to 20 m) connected to an **IO-Link Master** (such as an ET 200SP `CM 4xIO-Link` card or IP67 field block).',
              'Unlike a classic 24 V photoelectric sensor that only sends a single `BOOL`, an IO-Link sensor streams exact distance in millimeters, internal temperature, lens contamination warnings (*"Clean sensor before it fails!"*), and supports **Data Storage (Automatic Device Replacement)**: if an operator smashes a sensor at 2 AM, maintenance screws in a factory-blank spare and the IO-Link Master automatically pushes the exact switching threshold and hysteresis within 3 seconds—no laptop required!',
            ],
          },
          {
            heading: '3. Bridging PLC to MES, SCADA, Vision & Custom Software (IT/OT)',
            paragraphs: [
              'Factories rarely run in isolation. Your S7-1500 often needs to report batch counts to an ERP/MES database, pull recipes from a central server, send ZPL strings to a Zebra label printer, or read power meters over Modbus TCP.',
            ],
            table: {
              headers: ['Protocol', 'TIA Portal Feature / Blocks', 'Best Use Case', 'Security & Reliability Notes'],
              rows: [
                ['OPC UA', 'Built-in S7-1500 OPC UA Server/Client', 'Modern SCADA (Ignition, WinCC Unified), MES, Python/C# dashboards', 'Industry gold standard: X.509 certificates, TLS encryption, structured browsing of a dedicated `DB_OPC_Interface`.'],
                ['Modbus TCP', '`MB_CLIENT` / `MB_SERVER`', 'Chillers, HVAC units, energy meters, third-party legacy PLCs', 'Simple register map (Coils / Holding Registers); no built-in encryption—isolate on OT VLAN.'],
                ['Open User Comm (OUC)', '`TSEND_C` / `TRCV_C` (TCP / ISO-on-TCP / UDP)', 'Zebra/Videojet printers, barcode scanners, custom Python/Node/C# TCP services', 'Full byte-array control over raw sockets; always edge-trigger `REQ` and latch `ERROR`/`STATUS`.'],
                ['S7 Comm (PUT/GET)', '`PUT` / `GET` (Legacy)', 'Legacy S7-300/400 links or old tools (`snap7`)', 'DISABLED by default on modern S7-1500 (TIA V19/V20) for cybersecurity—avoid for new IT integrations!'],
              ],
            },
            callout: {
              variant: 'devBridge',
              title: 'Developer Bridge: Connecting Python / Flutter / C# to an S7-1500 Safely',
              body: 'If you want to build a live OEE dashboard in Python (`asyncua`), Node.js, or Flutter, **do NOT enable insecure PUT/GET (`snap7`)** to poke random PLC memory! Instead, enable the S7-1500 **OPC UA Server** in Hardware Properties, create a clean `DB_MES_Interface` containing only approved read-only KPIs (and validated command handshakes), and mark every other DB as *Not accessible from OPC UA*. You get clean typed structs, subscription change-events, and zero risk of corrupting machine safety states.',
            },
            codeBlock: {
              language: 'scl',
              title: 'FB_PrinterSend (SCL) — Edge-Triggered TCP Socket Send with TSEND_C',
              code: `// Safe non-blocking TCP send to a Zebra label printer (Port 9100)
// Always latch ERROR + STATUS because STATUS is only valid for ONE scan!
#fbSend(
    REQ      := #bTriggerPrint,       // Rising edge starts transmission
    CONT     := TRUE,                 // Keep TCP connection open
    LEN      := #uiPayloadBytes,
    CONNECT  := #stConnParams,        // TCON_IP_v4 struct (IP, Port 9100, ID)
    DATA     := #arZplBuffer,
    DONE     => #bSendDone,
    BUSY     => #bSendBusy,
    ERROR    => #bSendError,
    STATUS   => #wSendStatus
);

IF #bSendError THEN
    #swLastErrorCode := #wSendStatus; // Capture hex code (e.g. 16#80C4) for diagnostics!
END_IF;`,
              caption: 'Never forget: in Siemens async communication blocks (TSEND_C, TRCV_C, MB_CLIENT), DONE and ERROR pulse TRUE for exactly ONE PLC scan—always latch STATUS on ERROR!',
            },
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M8-L3
      // ---------------------------------------------------------------------
      {
        id: 'm8-l3',
        title: 'Troubleshooting Red BF / ERROR LEDs on PROFINET',
        duration: '45 min',
        summary: 'Follow a field-tested diagnostic runbook to fix flashing red PROFINET faults, catch swapped Ethernet cables in Topology View, name spare modules with Accessible Devices or PRONETA, and solve EMC drops.',
        keyTakeaways: [
          'Always check Diagnostics Buffer + Online Network/Topology View first to isolate whether ONE station or the WHOLE bus dropped.',
          'Use "Assign PROFINET device name" + "Flash LED" to verify you are naming the exact physical box on the machine floor.',
          'Intermittent PROFINET dropouts during motor startup almost always point to damaged M12 connectors or unshielded cables routed next to VFD motor leads.',
        ],
        sections: [
          {
            heading: '1. Decoding PROFINET & ET 200SP LED Indicators',
            paragraphs: [
              'When a PROFINET device drops offline, the S7-1500 stays in `RUN` (as long as standard fault handling is active), stops updating that rack’s I/O (inputs freeze to `0`!), and flashes its red **`ERROR`** LED. Walking up to the cabinet and reading the LEDs immediately tells you where to look:',
            ],
            table: {
              headers: ['LED / Device', 'State', 'What It Means in Real Life', 'Immediate Next Action'],
              rows: [
                ['CPU `ERROR`', 'Flashing Red', 'At least one configured PROFINET IO-Device is unreachable, misnamed, or reporting a module fault.', 'Open Online & Diagnostics → Diagnostics Buffer to read the exact failed Device Name.'],
                ['CPU `MAINT`', 'Solid Amber', 'Maintenance demanded (e.g., MRP ring cable broken—running on backup path!—or Topology port mismatch).', 'Machine still runs, but inspect Topology View / MRP status before a second fault stops the line!'],
                ['ET 200SP `RN / ER`', 'ER Flashing Red', 'Station is powered up, but has NO valid PROFINET connection to the IO-Controller.', 'Check Ethernet LINK LED, verify PROFINET Device Name, check subnet/cable path.'],
                ['Port `LINK / RX`', 'Both OFF', 'No Layer-1 physical Ethernet link.', 'Check unplugged cable, crimped RJ45/M12 connector, dead upstream switch, or missing 24 V on device.'],
              ],
            },
          },
          {
            heading: '2. The 5-Step PROFINET Fault Recovery Runbook',
            paragraphs: [
              'When an alarm says *"PROFINET IO Device Failure — Station 03"*, follow this exact sequence instead of randomly rebooting switches:',
            ],
            steps: [
              {
                step: 1,
                title: 'Read Diagnostics Buffer & Online Network View',
                detail: 'Connect your laptop to the machine Ethernet switch, Go Online in TIA Portal, and open `Devices & networks`. Failed stations display a red wrench icon. Check `Diagnostics buffer` for the exact Hardware Identifier, Device Name, and timestamp.',
              },
              {
                step: 2,
                title: 'Inspect Topology View for Swapped Patch Cables',
                detail: 'Switch to the **Topology view** tab while online. If a technician unplugged two Ethernet cables during maintenance and plugged `P1` and `P2` into the wrong ports, TIA Portal flags the exact mismatched link in red using live **LLDP** neighbor tables!',
                proTip: 'When Topology View is configured accurately AND "Support device replacement without exchangeable medium" is enabled, an S7-1500 automatically pushes the PROFINET Device Name to a blank spare based on which neighbor port it is plugged into—huge time-saver at 3 AM!',
              },
              {
                step: 3,
                title: 'Scan the Network via Accessible Devices or Siemens PRONETA',
                detail: 'In Project Tree, expand `Online access → [Your Ethernet Adapter] → Update accessible devices`. Alternatively, launch **Siemens PRONETA** (free standalone Windows tool, no TIA license needed). Verify whether the device responds to DCP at all, and check its actual assigned Device Name and MAC address.',
              },
              {
                step: 4,
                title: 'Assign PROFINET Device Name (+ Flash LED!)',
                detail: 'Right-click the failed device in Network View → **`Assign device name`**. Select the unconfigured spare from the list, click **`Flash LED`** and physically verify the LEDs blink on the exact ET 200SP/valve island you replaced, then click **`Assign name`**. Within 2 seconds, the CPU pushes the IP and the red `ERROR` LED disappears!',
              },
              {
                step: 5,
                title: 'Inspect Physical Layer: M12 Connectors, Drag Chains & VFD EMC',
                detail: 'If a station drops out *intermittently* (e.g., only when a robot moves or a big conveyor VFD ramps up), the software name is fine—you have a Layer-1 physical or EMC problem! Check bent M12 D-coded pins, fatigued Ethernet cables inside moving cable chains (must be high-flex drag-chain rated), and ensure green PROFINET cables have 360° shield clamps and ≥ 20 cm separation from unshielded VFD motor cables.',
              },
            ],
            callout: {
              variant: 'example',
              title: 'Real Factory Story: The 3 AM Ghost Dropouts',
              body: 'A high-speed bottling line lost communication to its labeler ET 200SP for 500 ms every 12 minutes—always right as the 22 kW palletizer VFD started. Software looked spotless. Checking the cable tray revealed a maintenance contractor had zip-tied the green PROFINET patch cord directly on top of an unshielded VFD motor power lead for 8 meters. Rerouting the PROFINET cable into a separate metal divider channel and clamping the braid shield to the DIN rail eliminated the dropouts permanently.',
            },
          },
          {
            heading: '3. Interactive Lab: PROFINET Topology & Red BF Troubleshooter',
            paragraphs: [
              'Diagnose realistic shop-floor PROFINET faults below—inspect LEDs, compare Target vs. Actual Device Names and LLDP Topology ports, flash LEDs, and clear red `BF / ERROR` alarms.',
            ],
            labId: 'profinet-troubleshooter',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm8-q1',
        moduleId: 'm8',
        scenario: 'During a night shift, a technician replaces a burnt-out ET 200SP interface module (`IM 155-6 PN`) with a brand-new spare from the storeroom. They set the IP address to `192.168.0.22`, yet the S7-1500 CPU still flashes red `ERROR` and reports the device missing.',
        question: 'What critical commissioning step was missed?',
        options: [
          'The S7-1500 needs to be switched to STOP and factory reset.',
          'Enabling PUT/GET communication in CPU protection settings.',
          'Assigning the exact **PROFINET Device Name** via DCP (`Assign device name`)—the controller matches IO-Devices by Name, not IP.',
          'Changing the subnet mask from `255.255.255.0` to `255.0.0.0`.',
        ],
        correctIndex: 2,
        explanation: 'A PROFINET IO-Controller identifies field devices using their Layer-2 **PROFINET Device Name** via DCP, then automatically assigns their IP address. A brand-new spare has an empty name until assigned.',
      },
      {
        id: 'm8-q2',
        moduleId: 'm8',
        scenario: 'Your team is adding a Keyence IV3 vision camera to an existing Siemens S7-1500 project, but Keyence does not appear in the default TIA Portal Hardware Catalog.',
        question: 'How do you add this 3rd-party PROFINET device into TIA Portal?',
        options: [
          'Download the vendor **GSDML** XML file and install it via `Options → Manage general station description files (GSD)`.',
          'Pick a generic Siemens ET 200SP module and rename it `keyence-cam`.',
          'Write a custom Ethernet driver in SCL inside `OB1`.',
          'Connect it via an analog 4–20 mA module instead.',
        ],
        correctIndex: 0,
        explanation: 'GSDML (General Station Description Markup Language) files describe 3rd-party PROFINET devices, their submodules, and cyclic I/O byte layouts for TIA Portal.',
      },
      {
        id: 'm8-q3',
        moduleId: 'm8',
        scenario: 'A packaging line has 10 ET 200SP racks daisy-chained in a Line topology. Plant management requires that a single cut or unplugged Ethernet cable must NOT stop production.',
        question: 'Which network architecture solves this requirement?',
        options: [
          'Replace the managed switch with an unmanaged 16-port office switch.',
          'Close the line into an **MRP Ring** (`Media Redundancy Protocol`) with one MRP Manager and MRP Clients (< 200 ms failover).',
          'Switch all devices from PROFINET RT to Modbus TCP.',
          'Disable the `ERROR` LED on the CPU.',
        ],
        correctIndex: 1,
        explanation: 'MRP (Media Redundancy Protocol) closes a line into a redundant ring. If any single link fails, the MRP Manager opens the backup path in under 200 ms without dropping production.',
      },
      {
        id: 'm8-q4',
        moduleId: 'm8',
        scenario: 'You are engineering a rotary filling machine with 6 SINAMICS S120 servo axes that must maintain exact electronic camming synchronization at a `500 µs` cycle with `< 1 µs` jitter.',
        question: 'Which PROFINET communication class is required?',
        options: [
          'Standard TCP/IP (`TSEND_C`).',
          'PROFINET RT (Real-Time) over an unmanaged switch.',
          'IO-Link Point-to-Point.',
          'PROFINET **IRT** (Isochronous Real-Time) with IRT-capable hardware and configured Topology.',
        ],
        correctIndex: 3,
        explanation: 'PROFINET IRT reserves hardware-synchronized bandwidth slots to guarantee sub-millisecond cycle times and `< 1 µs` jitter needed for synchronized multi-axis motion.',
      },
      {
        id: 'm8-q5',
        moduleId: 'm8',
        scenario: 'A technician replaces a damaged photoelectric sensor plugged into port 2 of an IO-Link Master with an identical brand-new spare from the shelf. Within 3 seconds, the new sensor works with the exact `42 mm` teaching distance and `5 mm` hysteresis—without touching any buttons or opening a laptop.',
        question: 'Which IO-Link capability made this zero-config swap possible?',
        options: [
          'PROFINET MRP Ring recovery.',
          'IO-Link **Data Storage** (Automatic Device Replacement).',
          'OPC UA certificate auto-enrollment.',
          '4–20 mA live-zero auto-scaling.',
        ],
        correctIndex: 1,
        explanation: 'IO-Link Masters store a backup of each port’s sensor parameters (`Data Storage`) and automatically download them to any identical replacement sensor plugged into that port.',
      },
      {
        id: 'm8-q6',
        moduleId: 'm8',
        scenario: 'A station’s PROFINET connection works flawlessly while the line is idle, but drops out randomly for 1–2 seconds whenever a nearby 15 kW conveyor VFD accelerates.',
        question: 'What is the most likely root cause to investigate first?',
        options: [
          '**EMI / EMC interference** — PROFINET cable routed parallel to unshielded VFD motor power cables or missing 360° shield grounding.',
          'Missing GSDML file in TIA Portal.',
          'Wrong PROFINET Device Name.',
          'The S7-1500 battery is dead.',
        ],
        correctIndex: 0,
        explanation: 'If a device works when idle, the Device Name and GSDML are valid. Dropouts synced strictly with VFD motor acceleration are a textbook symptom of electromagnetic interference (EMI) or poor shield grounding.',
      },
      {
        id: 'm8-q7',
        moduleId: 'm8',
        scenario: 'There are four identical brand-new ET 200SP racks mounted inside a large cabinet, and all four appear unnamed in the TIA Portal `Assign PROFINET device name` window.',
        question: 'How do you make 100% sure you assign `et200sp-st04` to the correct physical rack?',
        options: [
          'Guess based on the lowest MAC address and swap cables later if wrong.',
          'Power down the main plant breaker and check ohmmeter continuity.',
          'Select one device in the dialog and click **`Flash LED`**, then physically confirm which ET 200SP blinks its LEDs before clicking `Assign name`.',
          'Ping `192.168.0.1` from Windows Command Prompt.',
        ],
        correctIndex: 2,
        explanation: 'The `Flash LED` button sends a DCP signal that blinks the physical LEDs on that exact MAC address, eliminating guesswork inside crowded multi-rack cabinets.',
      },
    ],
  },

  // =========================================================================
  // MODULE 9 — Reading & Analyzing Existing Factory Projects (Find Anything Fast!)
  // =========================================================================
  {
    id: 'm9',
    number: 9,
    shortTitle: 'Project Analysis',
    title: 'Reading & Analyzing Existing Factory Projects (Find Anything Fast!)',
    subtitle: 'Your real-world factory survival playbook: orient inside an unknown 200-block TIA Portal project in 15 minutes, pinpoint any missing interlock in 60 seconds with F11 Cross-Reference, and trace EPLAN schematics & HMI alarms straight to root cause.',
    estimatedTime: '3.5 hrs',
    heroImage: './images/m9-project-analysis.jpg',
    heroCaption: 'Fast systematic fault tracing across TIA Portal Cross-Reference, EPLAN electrical schematics, and multi-instance factory code.',
    theme: {
      name: 'Rose / Magenta',
      hex: '#EC4899',
      hexDark: '#DB2777',
      bgSoft: '#FDF2F8',
      bgSoftDark: '#500724',
      border: '#FBCFE8',
      borderDark: '#9D174D',
      text: '#BE185D',
      textDark: '#F472B6',
      badgeBg: '#FCE7F3',
      gradient: 'from-pink-500 to-rose-600',
      ring: 'ring-pink-500/30',
    },
    skillsGained: [
      'Orient inside any unfamiliar 200+ block OEM TIA Portal project in under 15 minutes without reading line-by-line',
      'Trace any stopped actuator backwards to its exact missing interlock in 60 seconds using F11 Cross-Reference (Write filter + Overlapping Access)',
      'Split hardware vs. software faults in 5 seconds using EPLAN schematics, terminal blocks, and physical I/O card LEDs',
      'Trace WinCC HMI alarm numbers straight to PLC interlocks and monitor single instances inside reusable FBs using Call Environment',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // M9-L1
      // ---------------------------------------------------------------------
      {
        id: 'm9-l1',
        title: 'First 15 Minutes With an Unknown Factory TIA Project',
        duration: '45 min',
        summary: 'Never read an unfamiliar OEM PLC project top-to-bottom! Follow this 6-step structural reconnaissance map to understand any machine’s hardware, call tree, Global DBs, and alarm list in 15 minutes.',
        keyTakeaways: [
          'Treat an unknown TIA Portal project like a large codebase: inspect Hardware, OB1/Call Structure, Global DBs, and HMI Alarms top-down—never scroll randomly through 150 blocks.',
          'Tools → Call structure instantly reveals the entire execution hierarchy, Instance DBs, and unused orphan blocks left behind by previous engineers.',
          'The HMI Discrete Alarms table is the fastest plain-language index into the entire PLC program because every alarm maps human text to a PLC bit.',
        ],
        sections: [
          {
            heading: '1. The Golden Rule of Factory Code: Never Read Line-by-Line',
            paragraphs: [
              'Most PLC engineers spend **80% of their career reading, troubleshooting, and modifying existing OEM machines**—not writing blank projects from scratch. On your first day at a plant, someone hands you a 400 MB `.zap18` archive with 180 Function Blocks written in a mix of German/English comments, LAD, SCL, and GRAPH, and says: *"Station 4 intermittently stops on Reject Conveyor—can you take a look?"*',
              'Amateurs double-click random FBs and drown in 20,000 networks. Senior engineers spend **15 structured minutes** building a mental map of the project before touching a single line of logic.',
            ],
            callout: {
              variant: 'devBridge',
              title: 'Software Developer Bridge: TIA Portal Orientation = IDE Navigation',
              body: 'Reading an unknown TIA Portal project is identical to onboarding onto an unfamiliar 100k-LOC C++/TypeScript repo: `OB1` is `main()`, `Tools → Call structure` is the Call Hierarchy tree, `PLC data types (UDT)` are your interfaces/structs, `Global DBs` are your shared application store, and `F11 Cross-Reference` is `Find All References`—except better, because it distinguishes `Read` vs. `Write`!',
            },
          },
          {
            heading: '2. The 15-Minute Reconnaissance Runbook',
            paragraphs: [
              'Open any unfamiliar `.ap17` / `.ap18` / `.ap19` / `.ap20` archive and walk these six checkpoints in exact order:',
            ],
            steps: [
              {
                step: 1,
                title: 'Minutes 0–2: Devices & Networks (Hardware Topology Map)',
                detail: 'Open `Devices & networks`. Note the CPU family (`1515F-2 PN`? The `F` means Fail-Safe Safety logic is inside!), all ET 200SP distributed racks, SINAMICS drives, vision cameras, HMIs, and their IP addresses. Right-click → `Device overview` on the PLC and remote racks to see the `%I` and `%Q` byte ranges assigned to each station.',
              },
              {
                step: 2,
                title: 'Minutes 2–5: OB1 (Main) + Interrupt & Safety OBs',
                detail: 'Expand `Program blocks`. Check which OBs exist besides `Main [OB1]`: `Startup [OB100]` (initialization), `Cyclic interrupt [OB30]` (PID loops), `Diagnostic error interrupt [OB82]` / `Rack failure [OB86]` (PROFINET fault handlers), and `Main_Safety_RTG1 [FB]` (yellow Safety folder!). Open `OB1` to see the high-level sequence of station calls.',
              },
              {
                step: 3,
                title: 'Minutes 5–8: Program Info → Call Structure',
                detail: 'Open `Program info → Call structure` (or right-click `Program blocks → Call structure`). Expand `Main [OB1]` to view the complete tree of who calls whom, which Instance DB belongs to which FB, and **spot unused orphan blocks** (blocks with no caller—don’t waste an hour debugging dead code!).',
                proTip: 'Also glance at `Program info → Assignment list`—it displays a visual grid of every used `%I`, `%Q`, and `%M` bit/byte/word so you instantly see address ranges and spot dangerous overlaps.',
              },
              {
                step: 4,
                title: 'Minutes 8–10: Decode the Folder Naming Convention',
                detail: 'Good OEM projects organize `Program blocks` into numbered folders (e.g., `01_Safety`, `02_Modes`, `03_Stations`, `04_Drives`, `05_Alarms`). Scan folder names to map physical machine zones to software blocks.',
              },
              {
                step: 5,
                title: 'Minutes 10–13: Inspect Global DBs & PLC Data Types (UDTs)',
                detail: 'Open the central Global DBs (`DB_Global`, `DB_MachineModes`, `DB_Interlocks`, `DB_Alarms`, `DB_HMI`, `DB_Recipe`). Global DBs act as the machine’s nervous system—seeing tags like `bAutoMode`, `bCycleRunning`, `bSafetyOK`, and `stStation[1..6]` unlocks the entire architecture.',
              },
              {
                step: 6,
                title: 'Minutes 13–15: Skim HMI Discrete Alarms & Main Screens',
                detail: 'Expand the HMI project → `HMI alarms → Discrete alarms`. Every fault message an operator can ever see is listed here in plain language, tied directly to a PLC trigger tag. This is your secret Rosetta Stone into the PLC!',
              },
            ],
          },
          {
            heading: '3. Decoding Typical Factory Project Folder Structures',
            paragraphs: [
              'While every OEM has its own naming quirks (PackML, Siemens OMAC, German/English hybrids), almost all industrial projects follow this recognizable skeleton:',
            ],
            table: {
              headers: ['Folder Pattern', 'What Lives Inside', 'When You Jump Here'],
              rows: [
                ['`00_Common` / `00_Lib`', 'Reusable standard blocks: `FB_Cylinder`, `FB_Motor`, `FB_VFD`, `FC_ScaleAnalog`', 'When a reusable actuator behaves weirdly or you need to check standard interlocks.'],
                ['`01_Safety` (Yellow!)', '`Main_Safety_RTG1`, `ESTOP1`, `SFDOOR`, `FDBACK`, `ACK_GL`', 'When Safety OK is FALSE, doors won’t unlock, or E-Stop refuses to reset.'],
                ['`02_System` / `02_Modes`', 'Machine Mode manager (Manual / Auto / Setup / Homing), Cycle Start/Stop, PackML states', 'When the whole line won’t enter Auto or Start button does nothing.'],
                ['`03_Stations` (`ST01..ST12`)', 'One dedicated FB + Instance DB per physical station (Infeed, Filling, Capping, Reject)', 'When a specific station freezes mid-cycle or skips a step.'],
                ['`04_Alarms` / `05_HMI`', 'Alarm latching FCs, `DB_Alarms`, HMI faceplate interface DBs, Recipe handling', 'When tracing an HMI alarm message or operator button press.'],
                ['`99_Diagnostics` / `IO_Map`', 'Input/Output mapping FCs (`%I` → `DB_IO`, `DB_IO` → `%Q`), PROFINET health checks', 'First stop to verify whether raw `%I` inputs are buffered into a Global DB!'],
              ],
            },
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M9-L2
      // ---------------------------------------------------------------------
      {
        id: 'm9-l2',
        title: 'Finding Anything in 60 Seconds: Cross-Reference (F11) & Backwards Tracing',
        duration: '50 min',
        summary: 'Master TIA Portal’s F11 Cross-Reference Write filter, catch invisible byte/word writes with Overlapping Access, memorize power shortcuts, and trace any dead output straight to the missing interlock.',
        keyTakeaways: [
          'Press F11 on any tag and ALWAYS filter by Access = Write—there may be 40 Reads, but usually only 1 Write controls the coil or bit.',
          'If F11 shows zero Writes on `%Q4.2` even though it toggles online, turn on "Show overlapping access" to catch hidden `%QB4`, `%QW4`, or UDT-mapped writes!',
          'Trace backwards from the failed output (`%Q`) → controlling network → FALSE (dashed blue) contact → F11 Write on that contact → repeat until you hit a physical `%I` sensor or HMI button.',
        ],
        sections: [
          {
            heading: '1. The TIA Portal Power Shortcuts You Must Memorize',
            paragraphs: [
              'Clicking through nested menus wastes precious downtime minutes while production managers watch over your shoulder. Put these six shortcuts into muscle memory:',
            ],
            table: {
              headers: ['Shortcut / Command', 'Action in TIA Portal', 'Why It Saves Minutes Every Shift'],
              rows: [
                ['`F11` (or Inspector → Info → Cross-references)', 'Open live Cross-Reference list for selected tag, DB element, or block', 'The #1 troubleshooting weapon—shows every Read and Write across PLC & HMI.'],
                ['`Ctrl + Shift + G` / Right-click → `Go to → Definition`', 'Jump straight to where a tag, DB member, or UDT is declared', 'Check data type, retentivity, start value, or `%I/%Q` hardware address in 1 second.'],
                ['`Ctrl + F` (in editor) / `Ctrl + Shift + F` (Tasks → Search in project)', 'Search text across current block or the ENTIRE project (comments, tags, HMI texts!)', 'Find a schematic name like `Y12` or `B14` even if you don’t know the PLC tag name!'],
                ['`Ctrl + Shift + L` / `Go to → Next/Previous point of use`', 'Cycle forward/backward through every place a tag is used', 'Rapidly inspect multiple usages inside a large block.'],
                ['`Alt + Left` / `Alt + Right`', 'Navigate Back / Forward between visited blocks & networks', 'Jump down 4 levels of Cross-Reference, then bounce straight back where you started.'],
                ['`Ctrl + Shift + Space` (or Eyeglasses icon)', 'Toggle Live Online Monitoring', 'Instantly see green solid (TRUE) vs. dashed blue (FALSE) power flow.'],
              ],
            },
          },
          {
            heading: '2. Mastering Cross-Reference (F11): The Write Filter & Overlapping Access',
            paragraphs: [
              'When you click an output coil, status bit, or Global DB boolean and press **`F11`**, the Cross-Reference pane at the bottom shows every single place that symbol appears across the PLC and HMI. A busy tag like `"DB_Safety".bDoorClosed` might have **52 references**.',
              'Here are the two secrets that separate a 60-second diagnosis from a 45-minute wild goose chase:',
            ],
            bullets: [
              {
                label: 'Secret #1: Always Filter by Access = "Write" (Read/Write)',
                detail: 'Click the filter dropdown in the Cross-Reference toolbar and select **`Show only write access`** (or sort by the `Access` column). Out of 52 hits, 51 are `Read`—only **1** is `Write`! Double-click that row to jump straight to the exact network or SCL line deciding the tag’s fate.',
              },
              {
                label: 'Secret #2: Enable "Show Overlapping Access" for Hidden Byte/Word Writes!',
                detail: 'Ever press `F11` on `%Q4.2` and see **ZERO Write accesses**, even though `%Q4.2` clearly turns ON and OFF on the machine? Don’t think the PLC is haunted! Someone wrote to `%QB4` (byte), `%QW4` (word), `%QD4` (dword), or mapped a PLC Data Type (UDT) starting at `%Q4.0`. Click the **"Show overlapping access"** toggle icon in the Cross-Reference toolbar to expose every parent byte, word, or UDT touching bit `%Q4.2`!',
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Watch for the Double-Coil Bug in F11!',
              body: 'If `F11` reveals **two or more `Write` assignments (`-( )-`)** to the exact same output tag in different networks (not Set `-(S)-` / Reset `-(R)-` pairs!), you just caught a classic double-coil bug: whichever network scans LAST overwrites the first one before the Process Image Output (`PIQ`) reaches the physical card!',
            },
          },
          {
            heading: '3. The Backwards Tracing Technique (Output → Interlock → Root Cause)',
            paragraphs: [
              'Never start troubleshooting at the top of `OB1` hoping to stumble upon the bug. **Always start at the symptom (the thing that SHOULD be ON, or the alarm that IS ON) and walk backwards!**',
            ],
            steps: [
              {
                step: 1,
                title: 'Start at the Dead Output (`"qSt03_ClampValve"` / `%Q4.2`)',
                detail: 'Station 3 clamp refuses to extend in Auto. Find `"qSt03_ClampValve"` via `PLC tags` or Project Search (`Ctrl+Shift+F` for schematic tag `Y12`), select it, and press **`F11`**.',
              },
              {
                step: 2,
                title: 'Jump to the Single `Write` Hit & Turn On Monitoring',
                detail: 'Filter `F11` by `Write` → lands on `FB_Station03`, Network 14. Click the Eyeglasses (Monitor) icon. Trace the green solid power line from the left rail until it turns **dashed blue (FALSE)**.',
              },
              {
                step: 3,
                title: 'Identify the Blocking Contact (`"DB_St03".bPartSeated_OK`)',
                detail: 'The power rail is green through `bSafetyOK` and `bAutoMode`, then stops cold at `"DB_St03".bPartSeated_OK` (FALSE). Don’t guess why it’s FALSE—select `"DB_St03".bPartSeated_OK` and press **`F11`**!',
              },
              {
                step: 4,
                title: 'Follow the Chain Until You Hit Hardware (`%I`) or Operator Input',
                detail: '`F11` (`Write`) jumps to `FB_Station03`, Network 4: `"DB_St03".bPartSeated_OK` is driven by `"iSt03_PartSensor"` (`%I2.5`) through a `300 ms` `TON` timer. Online, `%I2.5` is FALSE even though a part is sitting right in the nest! You just isolated the root cause to physical sensor `%I2.5` in 45 seconds flat.',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M9-L3
      // ---------------------------------------------------------------------
      {
        id: 'm9-l3',
        title: 'Electrical Schematic → Physical Cabinet → PLC Code & HMI Alarm Tracing',
        duration: '55 min',
        summary: 'Decode EPLAN IEC 81346 schematics (`=L1+ST03-Y12`), split hardware vs. software faults in 5 seconds using I/O card LEDs, and trace HMI alarm numbers directly to PLC interlock logic.',
        keyTakeaways: [
          'Decode EPLAN IEC 81346 tags instantly: `=Line +Location -Component` (e.g., `=L1+ST03-B14` = Sensor B14 on Station 03 of Line 1).',
          'Check the physical PLC I/O card channel LED FIRST—in 5 seconds it proves whether the fault is in field wiring/hardware or inside PLC software.',
          'Trace any operator HMI alarm via `HMI alarms → Discrete alarms → Trigger tag + Trigger bit` (watching for WinCC word byte-swap!) → `F11` Write in PLC.',
        ],
        sections: [
          {
            heading: '1. Reading EPLAN (IEC 81346) Industrial Electrical Schematics',
            paragraphs: [
              'Every serious factory machine ships with a PDF or binder of **EPLAN** electrical schematics. Knowing how to trace a single wire from a pneumatic cylinder in the machine to terminal strip `-X12` to PLC slot 4 channel 2 (`%I4.2`) turns you into an unstoppable troubleshooter.',
              'Modern European/international schematics follow **IEC 81346** reference designations like **`=L1+ST03-Y12`**: **`=`** is the Function/System (`Line 1`), **`+`** is the Physical Location (`Station 3`), and **`-`** is the Component (`Y12`, Solenoid Valve #12).',
            ],
            table: {
              headers: ['Prefix Letter', 'IEC 81346 Component Category', 'Real Factory Examples', 'Usually Wired To'],
              rows: [
                ['`-B` (or `-BG`)', 'Sensors, Transducers & Switches', 'Inductive proximity, cylinder reed switch (`-B14`), photocell, pressure transmitter', 'PLC Digital Input (`%I`) or Analog Input (`%IW`)'],
                ['`-Y` (or `-MB`)', 'Electromechanical Actuators / Valves', 'Pneumatic solenoid valve (`-Y12`), proportional valve, motor holding brake', 'PLC Digital Output (`%Q`) or Valve Island'],
                ['`-K` (or `-QA`)', 'Relays & Contactors', 'Motor contactor (`-K2`), safety relay, interposing 24 V interface relay', 'PLC Output (`%Q`) + Aux feedback to `%I`'],
                ['`-S` (or `-SF`)', 'Operator Controls & Pushbuttons', 'Cycle Start (`-S1`), Reset pushbutton, Mode selector key, E-Stop (`-S0`)', 'PLC Input (`%I`) or F-DI Safety Input'],
                ['`-Q` / `-F`', 'Protection & Switching', 'Main disconnect (`-Q1`), 24 V DC circuit breaker / fuse (`-F4`), motor protector', 'Power distribution (aux contact to `%I` Alarm)'],
                ['`-X`', 'Terminal Blocks & Connectors', 'Cabinet rail terminal (`-X12:4`), Harting plug, M12 junction box', 'Intermediate wiring bridge between field and PLC'],
                ['`-A` / `-M`', 'Assemblies / Motors', 'PLC rack (`-A1`), HMI (`-A2`), VFD (`-T1/-U1`), Conveyor motor (`-M3`)', 'PROFINET / 400 V 3-phase power'],
              ],
            },
          },
          {
            heading: '2. The 5-Second Hardware vs. Software Split (The Card LED Rule)',
            paragraphs: [
              'Half of all plant downtime is wasted because electricians blame "the PLC software" while programmers spend 30 minutes hunting bugs for a snapped sensor cable. **Walk to the cabinet and check the physical I/O card channel LED FIRST!** In five seconds flat, the LED splits the universe into Hardware vs. Software:',
            ],
            table: {
              headers: ['Situation on Machine', 'Field Device LED', 'PLC Card Channel LED', 'TIA Watch Table', 'Verdict & Exact Next Step'],
              rows: [
                ['Cylinder IS extended, machine waits for sensor `-B14`', 'ON (amber on reed switch)', 'OFF on DI Card `%I4.2`', '`%I4.2 = FALSE`', 'HARDWARE FAULT! Open wire, loose terminal `-X12:4`, damaged M12 cordset, or dead DI channel. Grab multimeter!'],
                ['Cylinder IS extended, machine waits for sensor `-B14`', 'ON', 'ON (green on `%I4.2`)', '`%I4.2 = TRUE`', 'SOFTWARE FAULT! PLC sees the sensor cleanly—press `F11` on `%I4.2` to find the blocked timer, step, or interlock.'],
                ['Clamp valve `-Y12` should fire, nothing moves', 'OFF', 'ON (green on DQ `%Q4.2`)', '`%Q4.2 = TRUE`', 'HARDWARE FAULT! PLC IS firing the output—check 24 V load fuse (`-F4`), cable to `-Y12`, burnt coil, or closed air supply!'],
                ['Clamp valve `-Y12` should fire, nothing moves', 'OFF', 'OFF on DQ `%Q4.2`', '`%Q4.2 = FALSE`', 'SOFTWARE / INTERLOCK! Press `F11` (`Write`) on `%Q4.2` and trace backwards to the missing condition.'],
              ],
            },
          },
          {
            heading: '3. Tracing HMI Alarms Back to Exact PLC Logic',
            paragraphs: [
              'When an operator points at the WinCC HMI banner reading **`Alarm 1042: ST03 Clamp Extend Timeout`**, you already have a direct highway to the exact PLC network—no guessing required:',
            ],
            steps: [
              {
                step: 1,
                title: 'Look Up Alarm #1042 in WinCC `HMI alarms → Discrete alarms`',
                detail: 'Open the HMI device in TIA Portal Project Tree → `HMI alarms` → `Discrete alarms` tab. Filter or search `1042` (or `"Clamp Extend"`). Read two critical columns: **`Trigger tag`** (e.g., `HMI_Alarms_Word04`) and **`Trigger bit`** (e.g., `9`).',
              },
              {
                step: 2,
                title: 'Resolve the PLC Tag Address (Watch Out for WinCC Byte Swap!)',
                detail: 'Click the `Trigger tag` → jump to `HMI tags` to see its exact PLC address (e.g., `"DB_Alarms".wStation03` at `DB50.DBW8`, or an Array of Bool). **CLASSIC SIEMENS TRAP:** On S7-1200/1500 standard (non-optimized) alarm words, WinCC bit numbering swaps the high and low bytes! HMI `Bit 0..7` maps to `DBX(n+1).0..7`, while HMI `Bit 8..15` maps to `DBX(n).0..7` (so `Bit 9` in `DBW8` = `DB50.DBX8.1`!). Check the exact symbolic bit name in `DB_Alarms`.',
                proTip: 'Modern S7-1500 projects using `Array[0..127] of Bool` or `Program_Alarm` avoid byte-swap headaches completely—always verify whether the trigger tag is a `Word` or `Bool Array`!',
              },
              {
                step: 3,
                title: 'Press `F11` (`Write`) on the PLC Alarm Bit',
                detail: 'Select `"DB_Alarms".bSt03_ClampExtendTimeout` inside `DB_Alarms` and press `F11` (filtered to `Write`). Double-click the hit—you land straight on the `TON` timeout timer network showing that `"qSt03_ClampValve"` was ON for `3.0 s` while `"iSt03_ClampExtended"` (`-B14` / `%I4.2`) stayed FALSE!',
              },
            ],
          },
          {
            heading: '4. Interactive Lab: Factory Project Detective (F11 + Schematic + HMI Tracer)',
            paragraphs: [
              'Step into the shoes of an on-call controls engineer! Use live `F11` Cross-Reference filters, check cabinet I/O LEDs against EPLAN schematics, decode an HMI alarm word, and pinpoint the real root cause of stopped factory stations.',
            ],
            labId: 'project-detective',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // M9-L4
      // ---------------------------------------------------------------------
      {
        id: 'm9-l4',
        title: 'Untangling Complex Logic: Call Environment, State Machines & Legacy STL',
        duration: '40 min',
        summary: 'Isolate a single stuck cylinder inside a reusable FB called 30 times using Call Environment, decode frozen CASE/GRAPH state machines in seconds, and survive indirect array indexing & legacy S7-300 STL.',
        keyTakeaways: [
          'Never monitor a multi-called reusable FB blindly—use "Open and monitor" on the specific call or Testing → Call environment to isolate the exact stuck instance!',
          'To debug a frozen automatic cycle, inspect the station’s current `#iStep` integer online and jump straight to that step’s exit transition.',
          'F11 on a single array element (`Station[3].Cmd`) will NOT catch a loop writing `Station[#i].Cmd`—always run F11 on the parent array too.',
        ],
        sections: [
          {
            heading: '1. The Multi-Instance Monitoring Trap — Solved with Call Environment',
            paragraphs: [
              'Every clean factory project has a single reusable `FB_Cylinder` called **30 times** across 6 stations (as separate Instance DBs or Multi-Instances inside each station FB). Imagine Cylinder #17 (`Clamp_ST03`) is stuck. You double-click `FB_Cylinder` in the Project Tree and click the Eyeglasses (Monitor) icon.',
              '**TRAP:** TIA Portal monitors whichever instance executes FIRST in the scan (Cylinder #1 on Infeed!), NOT Cylinder #17! You stare at green sensors thinking *"Wait, it says it’s extended?!"* while Cylinder #17 sits dead on the shop floor.',
            ],
            steps: [
              {
                step: 1,
                title: 'Fastest Method: Right-Click the Exact Call → "Open and Monitor"',
                detail: 'Open the parent station block (`FB_Station03`), locate the exact call box for `#Cyl_17_Clamp`, right-click the call box, and choose **`Open and monitor`**. TIA Portal automatically locks the Call Environment to that exact instance!',
              },
              {
                step: 2,
                title: 'Manual Method: Right Pane → `Testing → Call Environment`',
                detail: 'When already inside `FB_Cylinder`, expand the **`Testing`** task card on the far-right side of TIA Portal → **`Call environment`** → click **`Change...`**. Choose **`Call path`** and select `Main [OB1] → FB_Station03 → #Cyl_17_Clamp`. Verify the call path banner at the top of the editor before trusting any live green/blue value!',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Always Glance at the Call Path Banner!',
              body: 'Whenever you monitor a reusable `FB` or `FC`, check the top status bar of the block editor. If it says `Without call environment` on a multi-called block, the live values you are seeing belong to whichever call happens to match first—NOT necessarily the station you are debugging!',
            },
          },
          {
            heading: '2. Diagnosing Frozen State Machines (SCL `CASE` & `S7-GRAPH`)',
            paragraphs: [
              'When an automatic machine stops cleanly with NO red alarm—just sitting silently waiting—it is almost always parked inside a **State Machine (`CASE #iStep OF` in SCL, integer step comparator in LAD, or `S7-GRAPH` sequencer)** waiting for one missing transition condition.',
              'Do NOT read steps 0 through 100! Open the station’s Instance DB online (or Watch Table), read the current `#iStep` value (e.g., **`#iStep = 40`**), press `Ctrl+F` for `40:`, and inspect the exact `IF ... THEN #iStep := 50;` guard right in front of you.',
            ],
            codeBlock: {
              language: 'scl',
              title: 'Pinpointing a Frozen Automatic Cycle via #iStep = 40',
              code: `CASE #siStep OF
    30: // Move Vacuum Head Down
        #qVacuumDown := TRUE;
        IF #iHeadDown_B12 THEN
            #siStep := 40;
        END_IF;

    40: // Wait for Vacuum Pressure & Upstream Conveyor Ready  <-- MACHINE STUCK HERE!
        #qVacuumValve := TRUE;
        IF #iVacSwitch_B15 AND "DB_Line".bDownstreamReady AND NOT #bRejectFull THEN
            #siStep := 50;
        END_IF;
        // Online Watch Check:
        //   #iVacSwitch_B15         = TRUE  (vacuum cup gripped fine)
        //   "DB_Line".bDownstreamReady = FALSE <-- ROOT CAUSE! Downstream cartoner is full!
END_CASE;`,
              caption: 'Reading ONE integer (#siStep = 40) eliminates 95% of the codebase and points straight at the blocking interlock.',
            },
          },
          {
            heading: '3. Indirect Array Indexing & Legacy S7-300/400 STL (`AWL`) Survival Guide',
            paragraphs: [
              'Two advanced patterns occasionally hide writes from casual `F11` searches: **dynamic array indexing (`FOR #i := 1 TO 12`)** in modern S7-1500 SCL, and **migrated S7-300/400 `STL / AWL` pointer blocks** found in older plants.',
              'If `F11` on `"DB_Stations".St[3].bReset` shows nothing, immediately run `F11` on the **parent array** `"DB_Stations".St`—that reveals any `FOR` loop or `FB` passed the entire array by reference. And if you ever open a legacy block written in **STL (Statement List / German: AWL)**, keep this quick decoder handy:',
            ],
            table: {
              headers: ['Legacy STL (English)', 'German AWL', 'Modern LAD / SCL Equivalent', 'What It Means'],
              rows: [
                ['`A  I 0.0` / `AN I 0.1`', '`U E 0.0` / `UN E 0.1`', 'NO contact / NC contact (AND / AND NOT)', 'Checks boolean logic in RLO (Result of Logic Operation).'],
                ['`O  M 10.0`', '`O M 10.0`', 'Parallel branch (OR)', 'Logical OR with previous condition.'],
                ['`=  Q 4.2` / `S` / `R`', '`= A 4.2` / `S` / `R`', 'Coil `-( )-` / `-(S)-` / `-(R)-`', 'Assigns, Sets, or Resets output bit.'],
                ['`L  MW 20` / `T  DB10.DBW 4`', '`L MW 20` / `T DB10.DBW 4`', '`"DB10".Val := %MW20;`', 'Load value into Accumulator 1 (`L`), then Transfer (`T`) to destination.'],
                ['`OPN DB 10` + `LAR1 P#DBX 0.0`', '`AUF DB 10` + `LAR1 P#DBX 0.0`', 'Pointer / indirect array addressing', 'Opens DB10 and loads Address Register 1 (`AR1`) with a byte.bit pointer—classic hidden write source on S7-300/400!'],
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm9-q1',
        moduleId: 'm9',
        scenario: 'You just inherited an unfamiliar 180-block OEM TIA Portal project and need to see the entire block execution hierarchy and spot unused orphan blocks within minutes.',
        question: 'Which built-in TIA Portal tool gives you this map immediately?',
        options: [
          '`Program info → Call structure` (right-click `Program blocks → Call structure`).',
          'Opening every FB alphabetically from `FB1` to `FB180`.',
          'Converting all blocks to STL.',
          'Exporting the project to a PDF wiring diagram.',
        ],
        correctIndex: 0,
        explanation: '`Call structure` displays the full hierarchy starting from `Main [OB1]` and every interrupt OB, showing Instance DBs and clearly separating unused orphan blocks.',
      },
      {
        id: 'm9-q2',
        moduleId: 'm9',
        scenario: 'Reject valve `"qSt05_RejectValve"` (`%Q6.3`) refuses to energize during production. Pressing `F11` (Cross-Reference) returns 38 references across 14 blocks.',
        question: 'How do you jump to the exact logic controlling `%Q6.3` in under 10 seconds?',
        options: [
          'Read all 38 references one by one starting from the top.',
          'Search `OB1` manually for `%Q6.3`.',
          'Filter the Cross-Reference list by **`Access = Write`** to isolate the single coil/assignment driving the output.',
          'Force `%Q6.3` to TRUE permanently in the Force Table.',
        ],
        correctIndex: 2,
        explanation: 'A tag can have dozens of `Read` accesses (HMI lamps, diagnostics, interlocks), but typically only 1 `Write` access. Filtering `F11` to `Write` takes you directly to the controlling network.',
      },
      {
        id: 'm9-q3',
        moduleId: 'm9',
        scenario: 'You press `F11` on `%Q4.2` and filter by `Write`—zero results appear! Yet when you open a Watch Table online, `%Q4.2` clearly turns TRUE and FALSE as the machine runs.',
        question: 'What is happening, and how do you reveal the hidden writer in TIA Portal?',
        options: [
          'TIA Portal is corrupted and must be reinstalled.',
          'The logic is writing at the byte/word/UDT level (`%QB4`, `%QW4`, or a mapped UDT). Click **"Show overlapping access"** in the Cross-Reference toolbar to expose it!',
          'The physical output card is toggling itself autonomously.',
          'Only `M`-memory supports Cross-Reference in S7-1500.',
        ],
        correctIndex: 1,
        explanation: 'Default Cross-Reference matches exact bit addresses. Enabling **"Show overlapping access"** reveals any `MOVE`, `POKE`, or UDT write targeting the parent byte (`%QB4`), word (`%QW4`), or dword (`%QD4`).',
      },
      {
        id: 'm9-q4',
        moduleId: 'm9',
        scenario: 'Station 3 stops waiting for clamp-extended reed switch `-B14` (`%I4.2`). You walk to the machine: the amber LED ON the reed switch `-B14` is lit, the green LED on the PLC Digital Input card for `%I4.2` is OFF, and TIA Portal shows `%I4.2 = FALSE`.',
        question: 'Where is the fault located?',
        options: [
          'Inside the PLC software interlock logic.',
          'The `OB1` watchdog timer expired.',
          'Inside the WinCC HMI alarm table.',
          'In the **field wiring / hardware** between sensor `-B14` and the PLC input card (e.g., broken cable, loose `-X` terminal, or failed DI channel).',
        ],
        correctIndex: 3,
        explanation: 'Sensor LED ON + PLC Input Card LED OFF proves the signal never reaches the PLC input circuitry—that is a 100% hardware/wiring issue (check cable, M12 plug, terminal block `-X`, and 24 V common).',
      },
      {
        id: 'm9-q5',
        moduleId: 'm9',
        scenario: 'Reusable block `FB_Cylinder` is called 24 times for 24 different cylinders. Cylinder #14 is jammed, so you open `FB_Cylinder` directly from the Project Tree and click Monitor (Eyeglasses), but the live green signals clearly do not match Cylinder #14.',
        question: 'How do you monitor ONLY Cylinder #14 inside `FB_Cylinder`?',
        options: [
          'Right-click Cylinder #14’s call in the station block → **`Open and monitor`**, or set the exact call path via **`Testing → Call environment`**.',
          'Delete the other 23 calls temporarily so only Cylinder #14 remains.',
          'Change `FB_Cylinder` into an `FC`.',
          'Switch the CPU to STOP mode first.',
        ],
        correctIndex: 0,
        explanation: 'Without a specific Call Environment, TIA Portal monitors the first matching execution of a multi-called FB. `Open and monitor` or `Testing → Call environment` binds live visualization strictly to Cylinder #14.',
      },
      {
        id: 'm9-q6',
        moduleId: 'm9',
        scenario: 'A packaging station programmed with an SCL `CASE #siStep OF` state machine halts silently mid-cycle—no E-Stop, no red CPU LED, no HMI alarm.',
        question: 'What is the fastest way to pinpoint why the station stopped advancing?',
        options: [
          'Read the entire SCL block from line 1 to line 900.',
          'Reboot the S7-1500 CPU to reset `#siStep` to `0`.',
          'Read the live `#siStep` integer value online (e.g., `40`), jump straight to `40:` in the `CASE` statement, and inspect which transition condition to the next step is FALSE.',
          'Re-download Hardware Configuration.',
        ],
        correctIndex: 2,
        explanation: 'In any step-based sequencer (`CASE` or `GRAPH`), the active step number immediately narrows the entire machine down to one single `IF` transition guard.',
      },
      {
        id: 'm9-q7',
        moduleId: 'm9',
        scenario: 'On an EPLAN IEC 81346 electrical schematic, you trace a wire from PLC output `%Q5.1` to a component labeled **`=L2+ST05-Y08`**.',
        question: 'What physical component are you looking for on the shop floor?',
        options: [
          'Emergency Stop pushbutton #8 in the main cabinet.',
          'Solenoid valve / actuator `#08` located in **Station 05 (`+ST05`)** of **Line 2 (`=L2`)**.',
          'Inductive proximity sensor #8 on Line 5.',
          'Terminal block strip #8 in Station 2.',
        ],
        correctIndex: 1,
        explanation: 'In IEC 81346 (EPLAN), `=` designates the Function/Line (`L2`), `+` designates the Physical Location (`ST05`), and `-Y` designates an electromechanical actuator / solenoid valve (`Y08`).',
      },
    ],
  },
];
