import { CourseModule } from '../types/course';

export const MODULES_PART_3: CourseModule[] = [
  // =========================================================================
  // MODULE 8 — DEEP TEAL (#14B8A6)
  // =========================================================================
  {
    id: 'm8',
    number: 8,
    shortTitle: 'Accounting & Fraud',
    title: 'Accounting, Factoring, Paperwork & Freight Fraud Defense',
    subtitle: 'Master every freight document from W-9 to POD, compare Factoring vs. QuickPay vs. Net-30 cash flow, and stop double-brokering scams cold.',
    estimatedTime: '45 min',
    heroImage: './images/m8-accounting-fraud.jpg',
    heroCaption: 'Fast Cash Flow & Anti-Fraud Shield: Clean Invoicing, Factoring Audits, and Scam Prevention',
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
      gradient: 'from-teal-500 to-cyan-600',
      ring: 'ring-teal-500/30',
    },
    skillsGained: [
      'Assemble flawless invoicing packets that fund in 24 hours without holds',
      'Compare Recourse vs. Non-Recourse Factoring, QuickPay & Net-30 costs',
      'Spot double-brokering, spoofed broker domains, and stolen MC scams instantly',
    ],
    lessons: [
      {
        id: 'm8-l1',
        title: '8.1 The Complete Freight Paperwork & Invoicing Lifecycle',
        duration: '15 min',
        summary: 'A load is NOT finished when the pallets leave the trailer—it’s finished when the money hits the carrier’s bank account. One blurry POD photo can freeze $3,000 for 30 days!',
        keyTakeaways: [
          'Every funded invoice packet requires 3 clean PDFs: (1) Signed Rate Con (including revised accessorials), (2) ALL pages of Signed POD, (3) Lumper/Scale Receipts if applicable.',
          'Always verify the Notice of Assignment (NOA) is on file with the broker when your carrier uses factoring.',
          'Train drivers to use a free PDF scanner app (Adobe Scan / CamScanner / TMS App)—never crooked, shadowed phone camera photos!',
        ],
        sections: [
          {
            heading: 'Master Document Reference Table',
            table: {
              headers: ['Document', 'Who Provides It?', 'Critical Dispatcher Check'],
              rows: [
                ['MC Authority Letter & W-9', 'Carrier (at onboarding)', 'Legal business name & EIN/TIN must match FMCSA SAFER & bank account exactly.'],
                ['Certificate of Insurance (COI)', 'Carrier’s Insurance Agent', 'Verify active expiration dates, $1M Liability, $100k+ Cargo, and Broker listed as Certificate Holder.'],
                ['Notice of Assignment (NOA)', 'Carrier’s Factoring Company', 'Directs broker to pay the factoring company; prevents misrouted payments and legal disputes.'],
                ['Rate Confirmation (RC)', 'Broker (signed by Dispatch)', 'Must show final negotiated rate + any revised detention, layover, or lumper reimbursements!'],
                ['Bill of Lading (BOL) → POD', 'Shipper → Signed by Receiver', 'Check EVERY page! Verify receiver signature, date, IN/OUT times, and zero unexplained OS&D notes.'],
                ['Carrier Invoice', 'TMS / Factoring / Dispatch', 'Includes Broker Load #, MC#, PO#, exact total matching Rate Con, and remittance instructions.'],
              ],
            },
          },
        ],
      },
      {
        id: 'm8-l2',
        title: '8.2 Factoring vs. QuickPay vs. Direct Net-30 Cash Flow',
        duration: '15 min',
        summary: 'Brokers normally pay in 30–45 days, while diesel bills are due TODAY. Use the calculator below to compare the exact annual cost of every funding option.',
        keyTakeaways: [
          'Factoring (1.5%–3.5%) pays within 24 hours AND gives you free real-time broker credit checks & collections.',
          'Non-Recourse Factoring protects the carrier if an approved broker goes bankrupt (worth the slightly higher fee vs. Recourse!).',
          'Watch out for factoring contract traps: hidden reserve holdbacks, monthly minimums, and automatic 12-month renewal clauses.',
        ],
        sections: [
          {
            heading: 'Interactive Cash-Flow Cost Calculator',
            paragraphs: [
              'Adjust monthly truck gross revenue and fee percentages below to see what factoring really costs per year compared to broker QuickPay and direct Net-30 invoicing.',
            ],
            labId: 'factoring-comparison',
          },
          {
            heading: 'Recourse vs. Non-Recourse Factoring Explained',
            cards: [
              {
                title: 'Non-Recourse Factoring',
                badge: 'Safer (2.5%–3.5%)',
                points: [
                  'If a pre-approved broker goes out of business/bankrupt, the factoring company absorbs the bad debt loss.',
                  'NOTE: Even Non-Recourse does NOT cover freight damage claims, late fines, or missing PODs!',
                ],
              },
              {
                title: 'Recourse Factoring',
                badge: 'Cheaper (1.5%–2.5%)',
                points: [
                  'Lower fee, higher advance rate (up to 97%–98%).',
                  'If the broker fails to pay after 90 days, the factor "charges back" the invoice to the carrier.',
                ],
              },
              {
                title: 'Top US Factoring Companies',
                badge: 'Industry Leaders',
                points: [
                  'OTR Solutions (True Non-Recourse), RTS Financial (fuel card discounts!), TriumphPay, Apex Capital, Love’s Financial.',
                  'Always check their broker approval portal BEFORE booking!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'm8-l3',
        title: '8.3 Stopping Double-Brokering & Freight Fraud Cold',
        duration: '15 min',
        summary: 'Freight fraud costs US carriers over $800M/year. One double-brokered load can wipe out an entire week of profit. Test your instincts in the Fraud Detector below!',
        keyTakeaways: [
          'Always cross-verify the broker’s email domain & phone number against FMCSA SAFER and DAT—never trust a Gmail/Yahoo/Outlook broker!',
          'Any request to "tell the shipper a different carrier name" or "don’t show our Rate Con" = 100% illegal double brokering. Walk away immediately!',
          'Use Highway, Carrier411/FreightValidate alerts, and factoring credit approvals as your triple-lock security shield.',
        ],
        sections: [
          {
            heading: 'Interactive Security Drill: Freight Fraud & Double-Brokering Detector',
            paragraphs: [
              'Review each realistic broker inquiry below and decide whether to Book the Load or Reject the Scam!',
            ],
            labId: 'scam-detector',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm8-q1',
        moduleId: 'm8',
        question: 'What is the core difference between Non-Recourse and Recourse factoring?',
        options: [
          'Non-recourse is free of charge',
          'Under Non-Recourse, the factoring company absorbs credit loss if an approved broker goes bankrupt; under Recourse, the carrier must pay the money back',
          'Recourse factoring pays in 90 days',
          'Non-recourse does not require a signed POD',
        ],
        correctIndex: 1,
        explanation: 'Non-Recourse protects the carrier against credit default/bankruptcy of a pre-approved broker (though never against cargo claims or missing PODs).',
      },
      {
        id: 'm8-q2',
        moduleId: 'm8',
        question: 'What is a Notice of Assignment (NOA)?',
        options: [
          'A speeding ticket from DOT',
          'A legal document instructing brokers to send freight payments directly to the carrier’s factoring company',
          'A driver’s vacation request',
          'A trailer lease agreement',
        ],
        correctIndex: 1,
        explanation: 'The NOA formally notifies brokers that the carrier’s receivables are assigned to the factoring company, preventing payment holds or misdirected checks.',
      },
      {
        id: 'm8-q3',
        moduleId: 'm8',
        question: 'You receive an email offering $3,800 (far above the $2,200 market rate) from "loads@chrobinson-dispatch-team.gmail.com". What should you do?',
        options: [
          'Book it immediately before someone else grabs it',
          'Reject it immediately—major brokerages never use Gmail or lookalike domains; this is a broker-impersonation scam',
          'Send your carrier’s bank routing info first',
          'Call the phone number inside the email signature only',
        ],
        correctIndex: 1,
        explanation: 'Scammers lure dispatchers with inflated rates from spoofed domains or Gmail addresses. Always verify domains and call the official phone number listed on SAFER/DAT!',
      },
      {
        id: 'm8-q4',
        moduleId: 'm8',
        question: 'Which 3 clean documents form the standard complete packet required for 24-hour factoring funding?',
        options: [
          'Driver selfie, fuel receipt, and ELD log',
          'Signed Rate Confirmation (with any accessorial revisions), all pages of Signed POD, and any Lumper/Accessorial receipts',
          'Truck registration, IFTA sticker, and BOC-3',
          'Only a text message saying "Delivered"',
        ],
        correctIndex: 1,
        explanation: 'Factoring companies require the final Rate Con, complete clear signed POD (all pages!), and itemized receipts for any reimbursed lumpers/accessorials.',
      },
      {
        id: 'm8-q5',
        moduleId: 'm8',
        question: 'Why do experienced dispatchers check a broker’s MC# inside the Factoring Portal BEFORE negotiating on the phone?',
        options: [
          'To see the broker’s home address',
          'Because if the factoring company shows "DO NOT BUY / NO CREDIT", booking that load risks total non-payment',
          'Because factoring portals give free load directions',
          'To check the weather at the receiver',
        ],
        correctIndex: 1,
        explanation: 'Checking factoring credit takes 10 seconds and saves you from wasting 20 minutes negotiating—or worse, hauling a $2,500 load for a broker about to go bankrupt!',
      },
      {
        id: 'm8-q6',
        moduleId: 'm8',
        question: 'Even if a carrier pays extra for Non-Recourse Factoring, which situation will STILL result in a chargeback or non-payment?',
        options: [
          'An approved broker files Chapter 7 bankruptcy',
          'The driver lost the signed POD or caused a $5,000 cargo damage claim (OS&D dispute)',
          'The broker takes 35 days to pay the factor',
          'Fuel prices rise 10%',
        ],
        correctIndex: 1,
        explanation: 'Non-Recourse ONLY covers broker insolvency/bankruptcy—never commercial disputes like missing PODs, late fines, or freight damage claims!',
      },
    ],
  },

  // =========================================================================
  // MODULE 9 — ROSE / MAGENTA (#EC4899)
  // =========================================================================
  {
    id: 'm9',
    number: 9,
    shortTitle: 'Getting Hired',
    title: 'How to Get Hired at a Trucking or Dispatch Company',
    subtitle: 'Land your first US-based or remote dispatch job fast—even with zero prior experience. Master compensation structures, resume bullets, hidden fleet outreach, and live interview tests.',
    estimatedTime: '55 min',
    heroImage: './images/m9-career-hiring.jpg',
    heroCaption: 'Career Blueprint: From Zero-Experience Applicant to High-Paid Carrier Dispatcher or Operations Manager',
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
      'Choose the highest-paying employment model (Carrier vs. Agency vs. Brokerage)',
      'Build an interview-winning dispatch resume & sample load-sheet portfolio',
      'Ace the Top 20 interview questions and the live DAT mock-booking test',
    ],
    lessons: [
      {
        id: 'm9-l1',
        title: '9.1 Dispatch Job Types, Remote Work & Real Compensation Benchmarks',
        duration: '15 min',
        summary: 'Not all dispatch jobs pay the same. Understand the 4 employer types, realistic salaries + commission tiers, and how remote international & US dispatchers get hired.',
        keyTakeaways: [
          'The highest-paying employed roles pair a base salary with a % of weekly gross (typically 1%–3% of fleet gross or $25–$50 per load booked above target RPM).',
          'Working 6–12 months inside an asset-based trucking company pays you to learn on THEIR DAT/TMS accounts with real trucks—often the smartest launchpad before going independent!',
          'Avoid "commission-only with zero trucks provided" traps where a company expects you to do unpaid cold sales for free.',
        ],
        sections: [
          {
            heading: 'Career Income Progression Visualizer',
            paragraphs: [
              'Compare 3-year earning trajectories across employed carrier roles, brokerage carrier sales, solo independent dispatching, and boutique dispatch agencies:',
            ],
            labId: 'career-income-chart',
          },
          {
            heading: '4 Dispatch Employer Types Compared',
            table: {
              headers: ['Employer Type', 'Typical Pay Structure', 'Pros', 'Cons / Watch-Outs'],
              rows: [
                ['Asset-Based Trucking Company (5–100 Trucks)', 'US W-2: $45k–$75k + gross bonus\nRemote Intl: $1,200–$2,500 base + 1%–2.5% gross', 'Trucks already waiting for you! Company pays DAT, TMS, ELD, VoIP. Stable weekly paycheck.', 'Must keep drivers happy and manage morning/weekend check-ins.'],
                ['Dedicated Dispatch Agency', 'Base + 2%–3% of gross on assigned trucks', 'Structured training, fast exposure to multiple trailer types (Van, Reefer, Flatbed).', 'Some agencies require you to also sign new carriers (clarify Sales vs. Dispatch duties!).'],
                ['Freight Brokerage (Carrier Sales / Ops)', '$45k–$60k base + uncapped 10%–25% margin commission', 'Massive earning ceiling ($100k–$200k+ for top reps), corporate benefits.', 'High-volume cold calling; usually requires US work authorization & in-office/hybrid start.'],
                ['After-Hours / Night & Weekend Dispatch', '$18–$28/hr (US) or $1,000–$1,800/mo (Remote)', 'Easy entry point with ZERO prior experience! Great foot-in-the-door to daytime dispatch.', 'Night/weekend shifts focused on tracking, breakdowns, lumpers & check calls.'],
              ],
            },
          },
        ],
      },
      {
        id: 'm9-l2',
        title: '9.2 Building a Job-Winning Resume & Portfolio (Even From Zero!)',
        duration: '20 min',
        summary: 'Fleet owners don’t care about generic resumes—they care about ONE question: "Can you book profitable loads legally on Day 1 without wrecking my drivers?" Show them proof!',
        keyTakeaways: [
          'Replace generic customer-service fluff with exact trucking keywords: DAT One, Truckstop, AscendTMS, Motive/Samsara ELD, FMCSA HOS/Split Sleeper, RMIS/Highway, MacroPoint, True-RPM.',
          'Create a 1-page "Mock Dispatch Portfolio" (a clean Google Sheet showing a 5-day sample weekly plan for a Dry Van with Gross, True RPM, Deadhead %, and HOS schedule) and attach it to every application—99% of candidates never do this!',
          'Include your Certificate of Completion from this course right at the top of your Skills & Certifications section!',
        ],
        sections: [
          {
            heading: 'Where the Real Dispatch Jobs Hide (Don’t Just Click "Easy Apply"!)',
            steps: [
              {
                step: 1,
                title: 'Standard Job Boards (Filtered Smartly)',
                detail: 'Search LinkedIn, Indeed, ZipRecruiter, and Upwork/OnlineJobs.ph (for remote roles) using keywords: "Truck Dispatcher", "Fleet Coordinator", "Load Planner", "Operations Dispatcher", "Carrier Sales", "After-Hours Logistics Coordinator".',
              },
              {
                step: 2,
                title: 'THE HIDDEN GOLDMINE: Direct Outreach to 5–40 Truck Fleets!',
                detail: 'Small US trucking companies (especially in Chicago IL, Dallas/Houston TX, Atlanta GA, Miami FL, Detroit MI, Columbus OH, Sacramento/LA CA) desperately need reliable dispatchers—and 70% NEVER post on Indeed! Look them up on LinkedIn / Google Maps / FMCSA SAFER and email or call the Operations Manager directly!',
                proTip: 'Check the Cheat Sheets tab for our word-for-word Direct Fleet Cold Email template!',
              },
              {
                step: 3,
                title: 'Offer a Risk-Free 3-Day Working Trial or Sample Lane Audit',
                detail: 'When a fleet owner hesitates because you are new, say: "Tell me where one of your trucks empties tomorrow—give me 20 minutes and I’ll send you 3 vetted, high-RPM load options with credit checks and HOS math right now." That closes interviews on the spot!',
              },
            ],
          },
        ],
      },
      {
        id: 'm9-l3',
        title: '9.3 Top Interview Questions & Acing the Live Booking Test',
        duration: '20 min',
        summary: 'Most trucking companies give candidates a 15-minute interview PLUS a practical test ("Plan a week for a Dry Van out of Chicago" or "Roleplay negotiating with a broker"). Prepare winning answers right now.',
        keyTakeaways: [
          'Expect scenario tests on HOS limits, dead-zone avoidance, Rate Con red flags, and live negotiation confidence.',
          'Speak with calm authority, fast mental RPM math, and clear English phone presence—voice confidence alone accounts for 50% of hiring decisions!',
          'Spot scam job ads immediately: legitimate employers NEVER charge you upfront "training/software deposit fees" to start working.',
        ],
        sections: [
          {
            heading: 'Top 8 Real Dispatch Interview Questions & Winning Answers',
            table: {
              headers: ['Interview Question', 'What They Are Secretly Testing', 'Winning Answer Framework'],
              rows: [
                ['"Walk me through how you book a load from start to finish."', 'Do you know the real workflow or just guessing?', 'Hit the key chain: Check ELD HOS → Pre-plan 24h ahead → DAT/Truckstop filter + destination LTR → Credit check in factoring → Negotiate w/ RateView → Audit Rate Con → Dispatch + MacroPoint → Clean POD.'],
                ['"A broker offers $3.30/mi into Miami FL. Do you take it?"', 'Do you understand Dead Zones & round-trip math?', '"Not automatically! Miami is a classic dead zone with ~$1.25 outbound dry van rates. I’d calculate the 2-load round trip first and push the inbound to $3.80+ or route to a stronger hub instead."'],
                ['"How do you handle an angry driver who has been stuck at a dock for 3 hours?"', 'Driver retention & emotional intelligence', '"Validate their frustration calmly, show them I already notified the broker at 1h45m to lock in $60/hr detention, remind them to get IN/OUT times signed on the BOL, and check if Split Sleeper saves their next load."'],
                ['"A driver has 4 hrs left on their 14-hr clock and 320 miles to delivery. What do you do?"', 'FMCSA HOS compliance (zero tolerance for illegal pushing!)', '"Never push them illegally! 320 miles takes ~5.5+ hours. I’d check if a 2–3 hr Split Sleeper pause applies; if not, I immediately notify the broker with an honest rescheduled ETA after a 10-hr rest."'],
                ['"How do you negotiate higher rates with stubborn brokers?"', 'Sales poise & profit mindset', '"Gather weight/times first, check DAT RateView, anchor 15–20% high using facts (deadhead, weight, urgency, clean SAFER/MacroPoint), stay polite, and split the difference while locking detention."'],
                ['"How many trucks can you dispatch effectively at once?"', 'Realistic awareness of quality vs. chaos', '"Starting out with a new fleet, 3–4 trucks to master your lanes & TMS, scaling smoothly to 5–7 trucks per dispatcher without sacrificing RPM or driver communication."'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Red Flags of Fake / Exploitative Dispatch Job Posts',
              body: 'Walk away immediately if an employer: (1) Asks YOU to pay an upfront fee for DAT access or "onboarding training", (2) Offers "0% base + only commission if you cold-call and sign your own carriers first" under a fake "Dispatcher" title, or (3) Pressures you to alter driver ELDs or book double-brokered freight.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm9-q1',
        moduleId: 'm9',
        question: 'Why is starting your first 6–12 months at an asset-based trucking company often the smartest move for a beginner?',
        options: [
          'They pay for DAT, TMS, ELD & VoIP while giving you real trucks, steady pay, and live broker negotiation reps with zero financial risk',
          'You don’t need to learn HOS rules at a trucking company',
          'Trucking companies never require phone calls',
          'You automatically become a freight broker after 30 days',
        ],
        correctIndex: 0,
        explanation: 'An asset-based fleet supplies active trucks, paid software subscriptions, and real weekly paycheck stability while you sharpen elite negotiation and operations skills.',
      },
      {
        id: 'm9-q2',
        moduleId: 'm9',
        question: 'What single extra asset attached to your resume instantly separates you from 95% of entry-level dispatch applicants?',
        options: [
          'A photo of your car',
          'A clean 1-page Mock Dispatch Portfolio (sample 5-day weekly load plan showing True RPM, Deadhead %, HOS compliance & weekly gross) + Course Certificate',
          'A 10-page autobiography',
          'Listing "hard worker" 5 times',
        ],
        correctIndex: 1,
        explanation: 'Showing concrete proof of RPM math, dead-zone awareness, and HOS trip planning removes the employer’s fear of hiring a beginner.',
      },
      {
        id: 'm9-q3',
        moduleId: 'm9',
        question: 'During an interview, the Operations Manager asks: "My driver has 3 hours left on his 14-hr clock and 280 miles to go—can you push him to deliver on time?" What is the ONLY right answer?',
        options: [
          '"Yes, I’ll tell him to turn off his ELD and run Personal Conveyance"',
          '"Never—280 miles requires ~5 hours and pushing him violates federal HOS law. I’d check Split Sleeper eligibility or proactively reschedule the appointment with the broker."',
          '"Yes, if he drives 95 mph"',
          '"I’ll tell him to unplug the ELD for 2 hours"',
        ],
        correctIndex: 1,
        explanation: 'Reputable fleets test whether you will protect their DOT safety rating! Never suggest illegal HOS violations or ELD tampering.',
      },
      {
        id: 'm9-q4',
        moduleId: 'm9',
        question: 'Where do approximately 70% of small-to-midsize trucking fleet dispatch jobs actually get filled?',
        options: [
          'Only on billboard ads',
          'Through direct outreach (cold email/call/LinkedIn) to 5–40 truck asset carriers who never post public job ads',
          'Only through university fairs',
          'Lottery drawings',
        ],
        correctIndex: 1,
        explanation: 'Reaching out directly to growing 5–40 truck fleets with a crisp value pitch skips the 500-applicant Indeed pile and lands interviews dramatically faster.',
      },
      {
        id: 'm9-q5',
        moduleId: 'm9',
        question: 'Which job-offer red flag signals a scam or exploitative setup you should walk away from?',
        options: [
          'Asking you to complete a 10-minute mock broker call test',
          'Demanding you pay an upfront fee for "DAT access / training" before they hire you',
          'Offering a base salary plus 1.5% weekly gross bonus',
          'Asking for your timezone and headset setup',
        ],
        correctIndex: 1,
        explanation: 'Legitimate trucking companies and agencies NEVER charge employees upfront fees to access dispatch software or start working.',
      },
      {
        id: 'm9-q6',
        moduleId: 'm9',
        question: 'What is a realistic, sustainable number of OTR trucks one experienced dispatcher can manage at high profit quality?',
        options: ['1 truck max', '4 to 7 trucks (depending on dedicated vs. spot freight)', '45 to 60 spot-market trucks solo', '100 trucks'],
        correctIndex: 1,
        explanation: '4–7 OTR trucks on the spot market is the sweet spot where a dispatcher can aggressively negotiate every load, monitor tracking, recover detention, and keep drivers loyal.',
      },
    ],
  },

  // =========================================================================
  // MODULE 10 — WARM COPPER (#D97706)
  // =========================================================================
  {
    id: 'm10',
    number: 10,
    shortTitle: 'Independent & Agency',
    title: 'Scaling Your Income: Independent Dispatching & Agency Blueprint',
    subtitle: 'Launch your own independent dispatch LLC legally, sign loyal owner-operators using proven scripts, onboard any carrier in 30 minutes, and scale from 1 truck to a 6-figure agency.',
    estimatedTime: '55 min',
    heroImage: './images/m10-agency-scaling.jpg',
    heroCaption: 'Independent Dispatch Growth: Legal LLC Setup, Carrier Acquisition, and Multi-Truck Agency Scaling',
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
      gradient: 'from-amber-600 to-orange-700',
      ring: 'ring-amber-600/30',
    },
    skillsGained: [
      'Model solo & agency net profits across 1 to 15+ active trucks',
      'Set up a 100% FMCSA-compliant LLC, Dispatch Agreement & Limited POA',
      'Find, pitch, overcome objections, and onboard owner-operators in 30 minutes',
    ],
    lessons: [
      {
        id: 'm10-l1',
        title: '10.1 Independent Dispatch Business Model & Scaling Math',
        duration: '20 min',
        summary: 'Independent dispatching has one of the lowest startup costs (~$400–$700) and highest profit margins in logistics. Model your exact income below!',
        keyTakeaways: [
          'Standard independent dispatch pricing: 5%–8% of weekly gross for Semi-Trucks (Dry Van/Reefer/Flatbed) and 8%–10% for Box Trucks/Hotshots (more hands-on LTL stacking).',
          'Just 4 trucks grossing $6,200/wk @ 7% = $1,736/week (~$7,500/month gross, ~$7,100/mo net after software)!',
          'Startup essentials: LLC + EIN + Business Bank Account + Dispatch-Carrier Agreement & Limited POA + Professional Email/Website + VoIP + DAT/Truckstop + AscendTMS.',
        ],
        sections: [
          {
            heading: 'Interactive Independent Dispatcher & Agency Income Calculator',
            paragraphs: [
              'Slide the number of active trucks, weekly gross, dispatch fee %, and monthly software costs to visualize your path from Truck #1 to a multi-dispatcher agency:',
            ],
            labId: 'agency-scaling-calc',
          },
          {
            heading: 'Lean Startup Budget Checklist (Launch Under $600)',
            table: {
              headers: ['Item', 'Estimated Cost', 'Notes'],
              rows: [
                ['LLC Filing + Free IRS EIN', '$100–$300 one-time', 'Register in your state (or US LLC via Wyoming/Delaware/NM if operating internationally).'],
                ['Domain + Business Email (e.g. dispatch@yourdomain.com)', '$15/mo', 'NEVER pitch carriers or brokers from a @gmail.com address—domain email builds instant trust!'],
                ['VoIP US Phone (OpenPhone / RingCentral)', '$20–$35/mo', 'Dedicated US number with call recording & SMS templates.'],
                ['Load Boards (DAT One + Truckstop)', '$150–$300/mo', 'Start with ONE board matching your first carrier’s equipment (DAT for Van/Reefer, Truckstop for Flatbed).'],
                ['TMS (AscendTMS Free Starter / TruckLogics)', '$0–$49/mo', 'Track loads, attach PODs, and send clean weekly carrier invoices.'],
                ['Dispatch-Carrier Agreement + Limited POA', '$0–$150 template', 'Signed via DocuSign/Adobe Sign before dispatching Load #1.'],
              ],
            },
          },
        ],
      },
      {
        id: 'm10-l2',
        title: '10.2 Finding & Signing Owner-Operators (Scripts & Objection Busters)',
        duration: '20 min',
        summary: 'Owner-operators get 20 spam calls a day from terrible dispatchers reading robotic scripts. Stand out instantly by leading with VALUE, honesty, and lane knowledge!',
        keyTakeaways: [
          'Best carrier lead sources: FMCSA New Authority daily database (carriers 30–180 days active), LinkedIn owner-operator groups, trucking forums, truck repair shops, and referrals from your first happy driver!',
          'NEVER start a cold call with "Hi sir, do you need dispatch services?"—they will hang up in 2 seconds! Lead with their specific equipment, lane, and a transparent no-forced-dispatch promise.',
          'Always offer a 1-week trial with ZERO long-term lock-in contracts: "If I don’t make you noticeably more money in Week 1, walk away free."',
        ],
        sections: [
          {
            heading: 'The Non-Spammy Owner-Operator Pitch Script',
            callout: {
              variant: 'script',
              title: '15-Second Pattern-Interrupt Cold Call / Voicemail',
              body: '“Hey [Driver Name], this is [Your Name]—I know you get bombarded by dispatch calls, so I’ll take 15 seconds. I saw you run a 53’ Dry Van out of [State]. I don’t do forced dispatch and I don’t lock drivers into contracts—I only work with 4 trucks at a time so I can pre-plan your next load 24 hours ahead, fight for every detention dollar, and keep you out of dead zones. Are you completely happy with your current RPM this month, or open to testing me on one load next week?”',
            },
          },
          {
            heading: 'How to Crush the Top 4 Carrier Objections',
            table: {
              headers: ['Carrier Objection', 'Winning Pro Response'],
              rows: [
                ['"I already book my own loads on DAT."', '"Respect! Most great owner-ops do. Quick question—while you’re driving 65 mph, how much time do you lose pulling over to negotiate, fill out RMIS packets, and chase $180 detention claims? If I add even $0.25/mi extra and give you back 10 hours a week, my 7% pays for itself 3x over. Let’s test ONE lane."'],
                ['"7% is too high—another guy offered me 3%!"', '"A 3% dispatcher has to juggle 20 trucks just to survive—so they click the first cheap $1.75/mi load and never negotiate. I cap at 5 trucks so I fight for $2.60+ loads and collect every detention/layover. Would you rather keep 97% of $4,500 ($4,365) or 93% of $6,200 ($5,766)?"'],
                ['"I got burned by a bad dispatcher before."', '"I hear that every week—some dispatchers force cheap loads and vanish when there’s a breakdown. That’s why YOU approve every single Rate Con before I sign it, broker pays YOU directly (I never touch your money), and you can cancel anytime with zero penalty."'],
                ['"My MC authority is brand new (< 90 days)."', '"No problem at all—I keep a dedicated list of 40+ New-MC-friendly brokers (TQL, CHR, Landstar, Uber Freight, regional brokers) and I’ll help you build a clean inspection & Highway profile so you hit full-market access fast."'],
              ],
            },
          },
        ],
      },
      {
        id: 'm10-l3',
        title: '10.3 30-Minute Carrier Onboarding, Retention & Agency Scaling',
        duration: '15 min',
        summary: 'Signing a carrier is Step 1—keeping them loyal for 2+ years (so they refer their trucker friends to you!) is how you build effortless recurring income.',
        keyTakeaways: [
          'Collect all 8 compliance documents once (Agreement/POA, MC Letter, W-9, COI, NOA, CDL, Equipment Specs, Lane Preferences) into one clean cloud folder per carrier.',
          'Send a clean Friday Weekly Profit Summary every week (Total Gross, Loaded vs. Deadhead %, Avg True RPM, Accessorials Recovered) so the owner-operator SEES your exact ROI!',
          'Scale cleanly: Solo = 4–6 trucks → Hire Trained Junior Dispatcher at Truck #7 (pay base + 1.5%–2% gross while you keep the margin & focus on carrier sales/VIP accounts).',
        ],
        sections: [
          {
            heading: 'The Driver Retention Formula (Why Drivers Never Leave Elite Dispatchers)',
            bullets: [
              { label: 'Zero Forced Dispatch', detail: 'Always text the load summary (Route, Weight, Rate, True RPM, Times) and get a quick "OK" before finalizing—drivers feel respected as partners.' },
              { label: 'Honor Home Time Religiously', detail: 'If a driver wants to be home Friday at 5 PM for their kid’s game, start routing them toward home on Wednesday morning—NEVER trap them 800 miles away on Friday!' },
              { label: 'Weekly Transparency Report', detail: 'Every Friday afternoon, send a 5-line KPI summary + invoice. When they see "$6,650 gross · $2.84 True RPM · $240 detention recovered", they happily pay your invoice in 5 minutes!' },
            ],
            callout: {
              variant: 'money',
              title: 'The Referral Flywheel',
              body: 'Truck drivers talk to 5 other owner-operators every single day on Bluetooth headsets! Deliver elite RPM, zero stress, and punctual home time for your first 2 drivers—and within 60 days, their friends will call YOU asking to sign up without a single cold call!',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm10-q1',
        moduleId: 'm10',
        question: 'You independently dispatch 5 owner-operator trucks averaging $6,000/week gross each at a 7% dispatch fee. What is your approximate MONTHLY gross dispatch revenue?',
        scenario: 'Weekly = 5 × $6,000 × 7%; Monthly ≈ Weekly × 4.33',
        options: ['$2,100 / month', '$4,500 / month', '~$9,093 / month', '$18,000 / month'],
        correctIndex: 2,
        explanation: '5 trucks × $6,000 = $30,000/wk fleet gross × 7% = $2,100/week × 4.33 weeks = ~$9,093/month gross dispatch revenue!',
      },
      {
        id: 'm10-q2',
        moduleId: 'm10',
        question: 'Which two legal documents MUST an independent dispatcher have signed by a carrier BEFORE booking Load #1?',
        options: [
          'A handshake and a text message',
          'A written Dispatch-Carrier Agreement and a Limited Power of Attorney (POA)',
          'A Freight Broker Surety Bond ($75k)',
          'A Commercial Driver License (CDL)',
        ],
        correctIndex: 1,
        explanation: 'The Dispatch-Carrier Agreement defines your fee, zero-forced-dispatch rules, and liability boundaries, while the Limited POA authorizes you to sign Rate Cons and Carrier Packets on their behalf.',
      },
      {
        id: 'm10-q3',
        moduleId: 'm10',
        question: 'A carrier says "Another dispatcher only charges 3%—why should I pay you 7%?" What is the strongest business response?',
        options: [
          'Immediately drop your fee to 2%',
          'Show the math: a 3% dispatcher juggles 20+ trucks and grabs cheap loads ($4,500 × 97% = $4,365), whereas capping at 5 trucks to fight for top RPM & accessorials ($6,200 × 93% = $5,766) puts $1,400+/wk MORE in the driver’s pocket!',
          'Tell them the 3% dispatcher is lying',
          'Hang up the phone',
        ],
        correctIndex: 1,
        explanation: 'Smart owner-operators care about NET TAKE-HOME PROFIT, not saving 3% on a low-gross week. Demonstrating clear ROI math wins high-quality carriers.',
      },
      {
        id: 'm10-q4',
        moduleId: 'm10',
        question: 'When scaling an independent dispatch business past 6 active trucks, what is the smartest operational step?',
        options: [
          'Keep adding up to 25 trucks solo and stop negotiating rates',
          'Hire & train an assistant/junior dispatcher so every 5–6 trucks maintain top RPM, proactive check calls, and driver retention',
          'Stop checking broker credit scores to save time',
          'Switch to a free personal Gmail account',
        ],
        correctIndex: 1,
        explanation: 'Overloading one dispatcher destroys RPM and causes drivers to quit. Hiring trained dispatchers per 5–6 truck pod lets you scale into a true agency profitably.',
      },
      {
        id: 'm10-q5',
        moduleId: 'm10',
        question: 'What simple Friday habit keeps owner-operators loyal for years and makes them pay your weekly dispatch invoice enthusiastically?',
        options: [
          'Sending a clean Friday Weekly KPI Summary (Total Gross, True RPM, Deadhead %, Accessorials Recovered) alongside your transparent invoice',
          'Only sending an invoice once a quarter with no breakdown',
          'Booking them away from home every weekend',
          'Hiding Rate Confirmations from the driver',
        ],
        correctIndex: 0,
        explanation: 'Full Rate Con transparency plus a crisp weekly KPI summary proves your value in black-and-white dollars every single week!',
      },
      {
        id: 'm10-q6',
        moduleId: 'm10',
        question: 'How should an independent dispatcher collect their weekly 7% dispatch fee legally?',
        options: [
          'Have brokers wire freight payments into the dispatcher’s bank account first',
          'Invoice the Motor Carrier directly each week (via ACH, Stripe, Zelle, or QuickBooks) based on finalized Rate Confirmations',
          'Take cash from the shipper’s dock supervisor',
          'Deduct it from the driver’s fuel card without telling them',
        ],
        correctIndex: 1,
        explanation: 'Under FMCSA bona fide agent rules, the broker always pays the Carrier (or Carrier’s Factoring), and the dispatcher invoices the Carrier directly.',
      },
    ],
  },
];
