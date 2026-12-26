# Siemens TIA Portal PLC Programming Mastery — Course Spec & Master Plan

- **Format:** Interactive Web Course App (React 19 + Vite 6 + Tailwind CSS v4 + Recharts + Lucide + Custom Artwork)
- **Target Hardware & Platform:** Siemens S7-1200 & S7-1500 (`TIA Portal V17–V20`), ET 200SP distributed I/O, WinCC HMI, SINAMICS Drives, Fail-Safe `F-CPU` (`PROFIsafe`), plus brief `S7-300/400` legacy notes
- **Learner Profile:** Beginner to Factory PLC Engineer — explicitly bridges software/embedded developers (`C`, `C++`, `Python`, `Flutter`, `Arduino`) into deterministic industrial automation
- **Factory Context:** High-speed & regulated manufacturing examples (conveyors, pneumatic cylinders, vision reject stations, cleanroom/pharma GMP change control, audit trails) while keeping the course broadly valuable for any factory
- **Languages:** Full bilingual **English (`EN`)** and **Macedonian (`МК`)** (native Macedonian prose preserving authentic Siemens/TIA Portal technical identifiers)
- **URL & Storage:** `./courses/plc-tia-portal/` · `localStorage` key `plc_tia_rgsoft_course_progress_v1` · shared `rgsoft_lang`
- **Assessment:** 12 Module Mastery Quizzes (~78 questions, ≥ 80% per badge) + 50-Question Final Certification Exam (≥ 80% / 40+ correct) + Printable Certificate (`RGSOFT-PLC-YYYY-XXXXX`)

---

## 12 Modules, 40 Lessons & 14 Interactive Simulators

| Module | Topic | Color Theme | Hex | Lessons | Interactive Simulator(s) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **M1** | PLC Fundamentals & Developer-to-PLC Mindset | Sky Blue | `#0EA5E9` | 3 | `scan-cycle-sim` — Live PLC Scan Cycle Simulator (`PII → OB1 → PIQ`, Watchdog, Arduino `delay()` trap) |
| **M2** | Siemens Hardware, I/O Wiring & Addressing | Burnt Orange | `#F97316` | 3 | `io-wiring-explorer` — S7-1500/1200 Rack, PNP/NPN Wiring & Byte/Word Overlap Explorer |
| **M3** | TIA Portal Workspace, Project Tree & HW Config | Royal Indigo | `#6366F1` | 3 | `tia-project-tree` — Interactive TIA Portal Project Tree & Hardware ID Inspector |
| **M4** | Ladder Logic (LAD), Timers, Counters & Edges | Emerald Green | `#10B981` | 4 | `ladder-sandbox` — Live Clickable Ladder Logic, Seal-In, `TON/TOF/TP`, `CTU`, `P_TRIG/N_TRIG` Sandbox |
| **M5** | Structured Programming: OB, FB, FC, DB & UDT | Vibrant Violet | `#8B5CF6` | 4 | `block-memory-lab` — Block Architecture & Optimized vs Standard DB / Multi-Instance Visualizer |
| **M6** | SCL (Structured Control Language), FBD & GRAPH | Electric Cyan | `#06B6D4` | 3 | `scl-state-machine` — C/Python → SCL Translator & Interactive `CASE` Machine Stepper |
| **M7** | Analog Signals (0–27648), Scaling & PID Control | Gold / Amber | `#EAB308` | 3 | `analog-scaling-lab` (`NORM_X`/`SCALE_X` + 4–20mA wire-break) & `pid-tuner-lab` (Recharts `PID_Compact` tuner) |
| **M8** | PROFINET, Industrial Networks & Distributed I/O | Deep Teal | `#14B8A6` | 3 | `profinet-troubleshooter` — PROFINET Topology, Device Name vs IP & `BF` LED Fixer |
| **M9** | Reading & Analyzing Existing Factory Projects | Rose / Magenta | `#EC4899` | 4 | `project-detective` — Cross-Reference (`F11`) & Electrical-Schematic-to-PLC Fault Tracer |
| **M10** | Safe Online Changes, Commissioning & Diagnostics | Crimson Red | `#EF4444` | 4 | `online-download-sim` (DB Snapshot & Reinit Guard) & `diagnostics-decoder` (Diagnostics Buffer + CPU LED Decoder) |
| **M11** | WinCC HMI & SINAMICS Drives Integration | Warm Copper | `#D97706` | 3 | `hmi-drive-lab` — WinCC Byte-Swapped Alarm Word & SINAMICS Telegram 1 (`047E → 047F`) Control Lab |
| **M12** | Industrial Safety (F-PLC / PROFIsafe), GMP & Career | Cobalt Blue | `#3B82F6` | 3 | `safety-interlock-lab` — Dual-Channel `1oo2` E-Stop / Light Curtain & `ACK_GL` Reintegration Lab |

---

## Supporting Reference Vaults

- **60 Tappable Glossary Terms** (EN + MK) across 6 categories: `Hardware`, `Programming`, `TIA Portal`, `Networking`, `Diagnostics`, `Safety & HMI`.
- **8 Printable Cheat Sheets** (EN + MK):
  1. TIA Portal Power Shortcuts & Navigation
  2. C / C++ / Python / Arduino → Siemens TIA Portal Cheat Map
  3. Addressing, Memory Areas & Data Types Reference
  4. Zero-Downtime Online Download & DB Snapshot Checklist
  5. 10-Step "Machine Stopped" Factory Troubleshooting Runbook
  6. Analog `0–27648` / 4–20mA Fault Codes & `NORM_X`/`SCALE_X` Card
  7. Diagnostics Buffer & CPU / PROFINET LED Decoder
  8. Safety F-PLC (`PROFIsafe`) & Regulated/GMP Change Control Checklist
