import { CheatSheet } from '../types/course';

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'rate-con-checklist',
    title: '15-Point Rate Confirmation Red-Flag Audit',
    subtitle: 'Check every single item BEFORE signing and sending back to the broker.',
    colorHex: '#8B5CF6',
    badge: 'Daily Operations',
    sections: [
      {
        heading: 'Identity, Rate & Payment Verification',
        items: [
          'Broker legal name & MC# matches FMCSA SAFER and your factoring credit approval.',
          'Total agreed rate matches your phone/email quote down to the exact dollar (including tarp/stop fees).',
          'Carrier MC#, DOT#, and company name are spelled accurately.',
          'Payment terms (Net 30, QuickPay %) and billing email address are clearly listed.',
        ],
      },
      {
        heading: 'Load Details & Operational Traps',
        items: [
          'Exact pickup & delivery addresses (verify on Google Maps Satellite for truck access!).',
          'Commodity & exact weight (flag anything over 44,000 lbs for Dry Van or 42,500 lbs for Reefer).',
          'Reefer temperature AND mode (Continuous vs. Start-Stop) + precooling requirement.',
          'Strict Appointment vs. FCFS windows — confirm your driver’s HOS can legally make BOTH.',
          'No hidden "Driver Assist / Driver Unload" unless explicitly paid extra.',
        ],
      },
      {
        heading: 'Penalties & Accessorial Protection',
        items: [
          'Detention policy written clearly (e.g., $50–$75/hr after 2 hours free, check-in/out times signed on BOL).',
          'Layover ($250–$400/day) and TONU ($150–$250) policies stated.',
          'Lumper reimbursement rules (EFS/Comchek code vs. reimbursement with receipt).',
          'MacroPoint / ELD tracking fine clauses ($150–$250 penalty if not accepted on time!).',
          'Late-delivery fine caps — cross out or push back on absurd "$500/hr late penalty" traps.',
          'Watch for "Blind Shipment" or conflicting shipper/broker names (double-brokering warning!).',
        ],
      },
    ],
  },
  {
    id: 'broker-scripts',
    title: 'Word-for-Word Broker Negotiation Scripts',
    subtitle: 'Proven phone & email scripts that add $150–$500+ per load.',
    colorHex: '#EAB308',
    badge: 'Make More Money',
    sections: [
      {
        heading: '1. The High-Authority Opening Call',
        items: [
          'Sound calm, prepared, and busy — never desperate.',
          'Have MC#, driver location, empty time, and target rate written down BEFORE dialing.',
        ],
        codeBlock: `"Hi [Name], this is [Your Name] calling from [Carrier Name], MC# 123456.
I’m calling about your [Origin] to [Destination] posting for [Date].
Before we talk rate, can you give me the exact weight, commodity, and pickup/delivery times?"`,
      },
      {
        heading: '2. The Value Anchor & Counter-Offer Ladder',
        items: [
          'NEVER accept the first number. Brokers typically hold 10%–25% margin in reserve.',
          'Anchor 15%–25% ABOVE your true target using factual justifications (weight, deadhead, exit market, Friday urgency).',
        ],
        codeBlock: `Broker: "I’ve got $1,800 on it."
You: "I appreciate that, [Name]. Look, my driver is empty right now 35 miles away, clean safety record, ready to roll immediately and accept MacroPoint. That load is 43,000 lbs going into a tough outbound market with heavy tolls. To make the round-trip math work for my truck, I need $2,250."
Broker: "Whoa, I can’t get close to $2,250. Best I can do is $1,950."
You: "I hear you — let’s meet in the middle and get this off your desk right now. Send it over at $2,100 and my driver is heading to the shipper in 10 minutes."`,
      },
      {
        heading: '3. High-Speed Email Quote Template',
        items: [
          'Keep subject line scannable: Lane + Equipment + Date + MC#.',
        ],
        codeBlock: `Subject: Dallas TX -> Atlanta GA | 53' Dry Van Ready Now | MC# 123456

Hi Team,
We have an empty 53' Dry Van in Arlington, TX (20 mi DH) with full 11/14 HOS clock ready to pick up today.
- MC#: 123456 | Clean SAFER | MacroPoint Ready
- Target Rate: $2,350 all-in
Can you confirm exact weight, commodity, and appointment times? Ready to book immediately.

Best,
[Your Name] | Dispatch | [Phone]`,
      },
    ],
  },
  {
    id: 'hos-quick-card',
    title: 'FMCSA Hours of Service (HOS) Quick Reference',
    subtitle: 'Keep every driver 100% legal and rescue tight loads with Split Sleeper.',
    colorHex: '#EF4444',
    badge: 'Compliance',
    sections: [
      {
        heading: 'The 5 Core Property-Carrying HOS Rules',
        items: [
          '11-Hour Driving Limit: Max 11 hours driving after 10 consecutive hours off-duty.',
          '14-Hour On-Duty Window: Cannot drive past the 14th consecutive hour after coming on duty (breaks do NOT pause the 14-hr clock unless using Split Sleeper).',
          '30-Minute Break: Required after 8 cumulative hours of DRIVING (can be Off-Duty, Sleeper, or On-Duty Not Driving).',
          '60/70-Hour Cycle: Max 60 hrs in 7 days or 70 hrs in 8 days (most OTR fleets run 70-hr/8-day).',
          '34-Hour Restart: 34 consecutive hours off-duty/sleeper resets the 60/70-hour cycle back to zero.',
        ],
      },
      {
        heading: 'Split Sleeper Berth Cheat Rules (7/3 or 8/2)',
        items: [
          'Split the mandatory 10-hour rest into TWO qualifying segments: at least 7 hours in Sleeper Berth + at least 2 hours (Off-Duty or Sleeper), totaling at least 10 hours (e.g., 7/3 or 8/2).',
          'MAGIC BENEFIT: Neither qualifying split period counts against the 14-hour driving window!',
          'Practical use: Driver sits 3 hours at a slow shipper in Sleeper/Off-Duty → later takes 7 hours in Sleeper → recovers unused driving/14-hr time to make the receiver on time legally.',
        ],
      },
    ],
  },
  {
    id: 'carrier-onboarding',
    title: '30-Minute Carrier Onboarding Packet Checklist',
    subtitle: 'Collect these 8 documents once so you can book any broker in under 3 minutes.',
    colorHex: '#D97706',
    badge: 'Independent & Agency',
    sections: [
      {
        heading: 'Mandatory Carrier Compliance Folder',
        items: [
          '1. Signed Dispatch-Carrier Agreement + Limited Power of Attorney (POA).',
          '2. MC Authority Letter (FMCSA Operating Authority certificate).',
          '3. Completed & Signed W-9 Form.',
          '4. Certificate of Insurance (COI) showing $1M Auto Liability & $100k+ Cargo + Agent contact email.',
          '5. Notice of Assignment (NOA) from Factoring Company (or Voided Check for direct ACH).',
          '6. Front & Back of Driver CDL + Medical Card (keep private/secure, only share if required).',
          '7. Equipment Specs Sheet (Truck #, Trailer #, dimensions, straps/tarps/liftgate, ELD provider).',
          '8. Driver Preference Profile (Home city, days out, min RPM, no-go states like NYC/CA, preferred commodities).',
        ],
      },
    ],
  },
  {
    id: 'accessorial-rates',
    title: 'Standard US Accessorial Rate Benchmarks',
    subtitle: 'Never leave free money on the table — know the market rates to ask for.',
    colorHex: '#10B981',
    badge: 'Profit Recovery',
    sections: [
      {
        heading: 'Typical Negotiated Accessorial Fees (2025–2026)',
        items: [
          'Detention: $50–$75/hour after 2 hours free (Reefers often get $65–$85/hr; must notify broker at 1 hr 45 min mark!).',
          'Layover: $250–$350/day (Dry Van), $350–$450/day (Reefer/Flatbed).',
          'TONU (Truck Order Not Used): $150–$250 (higher if long deadhead already driven).',
          'Extra Pick / Extra Drop: $75–$150 per additional stop (plus out-of-route miles).',
          'Flatbed Tarping: $75–$150 (4ft/6ft lumber tarps) or $150–$200 (8ft full smoke/lumber tarps).',
          'TWIC / Port Access / Hazmat Endorsement: $100–$300 premium per load.',
          'Driver Assist / Tailgate: $100–$200+ (always confirm before booking!).',
          'NYC 5-Boroughs / Long Island Toll & Congestion Premium: $250–$450 extra.',
        ],
      },
    ],
  },
  {
    id: 'hiring-outreach',
    title: 'Getting Hired: Cold Outreach & Resume Power Bullets',
    subtitle: 'Stand out from 95% of applicants when applying to US carriers & dispatch companies.',
    colorHex: '#EC4899',
    badge: 'Career & Hiring',
    sections: [
      {
        heading: 'Resume Action Bullets (Even Without Prior Paid Experience)',
        items: [
          'Trained in end-to-end US freight dispatching workflows using DAT One, Truckstop, AscendTMS, and FMCSA SAFER credit/compliance vetting.',
          'Proficient in FMCSA Hours of Service (11/14/70 & 7/3-8/2 Split Sleeper) trip planning to maintain 98%+ on-time delivery without HOS violations.',
          'Skilled in True-RPM, Cost-Per-Mile (CPM), deadhead minimization, Tri-Haul lane planning, and accessorial recovery (Detention, Layover, TONU).',
          'Experienced in Rate Confirmation auditing, RMIS/Highway onboarding, MacroPoint tracking compliance, and double-brokering fraud detection.',
        ],
      },
      {
        heading: 'Direct Cold Email to Small Trucking Fleets (5–40 Trucks)',
        items: [
          'Find small asset carriers on FMCSA SAFER / LinkedIn — 70% of dispatch hires happen here with zero public job posts.',
        ],
        codeBlock: `Subject: Dedicated Dispatcher for [Company Name] — Ready to Boost Weekly Gross & Cut Deadhead

Hi [Fleet Owner / Ops Manager Name],
I noticed [Company Name] runs [Dry Vans / Reefers / Flatbeds] out of [State].
I’m a trained US Truck Dispatcher fluent in DAT One, Truckstop, Motive/Samsara ELD trip planning, RMIS/Highway setup, and aggressive broker rate negotiation.

I’d love to support your fleet (full-time or starting on a trial basis with 2–3 trucks) to maximize True RPM, protect your drivers' HOS clocks, and recover every detention/layover dollar.

Do you have 5 minutes this week for a quick intro call? I can even pull 3 live sample loads for your lanes right now to show my workflow.

Best regards,
[Your Name] | [Phone] | [LinkedIn]`,
      },
    ],
  },
];
