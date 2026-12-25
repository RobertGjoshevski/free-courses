import { CourseModule } from '../types/course';

export const MODULES_PART_2: CourseModule[] = [
  // =========================================================================
  // MODULE 5 — ROYAL INDIGO (#6366F1)
  // =========================================================================
  {
    id: 'm5',
    number: 5,
    shortTitle: 'Software Deep-Dive',
    title: 'Dispatching Software Suite: Detailed Courses for Every Tool',
    subtitle: 'Master every platform real US dispatchers use daily: DAT One, Truckstop, 123Loadboard, Sylectus, Amazon Relay, Direct Broker Portals, TMS, ELD, Visibility & Factoring stacks.',
    estimatedTime: '85 min',
    heroImage: './images/m5-software-desk.jpg',
    heroCaption: 'The Modern Dispatcher Command Stack: Load Boards, TMS, ELD/GPS Visibility, and Credit Vetting',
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
      gradient: 'from-indigo-500 to-blue-700',
      ring: 'ring-indigo-500/30',
    },
    skillsGained: [
      'Filter loads, read RateView & check broker credit on DAT One & Truckstop',
      'Tap hidden freight on Amazon Relay, Sylectus & Direct Broker Portals',
      'Run daily dispatch operations inside AscendTMS / Alvys / Rose Rocket & Motive/Samsara ELDs',
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: '5.1 DAT One / DAT Power — Complete Power-User Course',
        duration: '20 min',
        summary: 'DAT is the #1 load board in America (especially for Dry Van & Reefer). Learn the exact search settings, RateView benchmarking, TriHaul routing, and credit checks pros rely on.',
        keyTakeaways: [
          'Always sort by "Age" (newest first)—the best loads disappear in 90 seconds!',
          'Use DAT RateView (15-day spot average & high/low range) BEFORE dialing so you never underquote.',
          'Check Broker Credit Score (≥ 90 safe) and Days-to-Pay (≤ 35 days ideal) on EVERY single posting.',
        ],
        sections: [
          {
            heading: 'Hands-On Lab: Simulated DAT One / Truckstop Load Board',
            paragraphs: [
              'Practice real load selection right here! Filter by equipment and broker credit ≥ 90, inspect True RPM vs. DAT RateView, spot the hidden traps (dead zone, bad credit, overweight), and evaluate your picks.',
            ],
            labId: 'mock-load-board',
          },
          {
            heading: 'DAT Power-User Workflow (Step-by-Step)',
            steps: [
              {
                step: 1,
                title: 'Set Smart Origin & Deadhead Radius (DH-O)',
                detail: 'Start narrow: 50–75 miles around your truck’s delivery city. Only widen to 100–150 miles if the market is slow. Leave Destination BLANK first (or select a strong region like "Midwest / Southeast") to spot highest-paying surprise lanes!',
                proTip: 'Never filter strictly to 1 city unless your driver MUST go home—open destination searches reveal $3.50/mi gems!',
              },
              {
                step: 2,
                title: 'Post Your Truck (Inbound Broker Calls!)',
                detail: 'Use "My Trucks → Post Truck" 24 hours before your driver empties! Include exact city, date, equipment, and preferred destination region. Urgent brokers with unposted freight will call YOU first—giving you maximum negotiation leverage!',
              },
              {
                step: 3,
                title: 'Use RateView & Market Conditions Heat Maps',
                detail: 'Check the 15-day broker-to-carrier spot average AND the high-end 75th percentile rate. Always anchor your initial quote near or above the high end of DAT RateView.',
              },
              {
                step: 4,
                title: 'Unlock DAT TriHaul for Weak Outbound Markets',
                detail: 'Stuck in a low-paying backhaul city? Click DAT’s TriHaul suggestion to route A → B → C through a hot midpoint instead of taking a cheap A → C direct load.',
              },
              {
                step: 5,
                title: 'Enable Live Alarm / Auto-Refresh',
                detail: 'Turn on sound alarms for your target lane so fresh loads pop up instantly—calling within the first 60 seconds dramatically increases booking rate.',
              },
            ],
          },
        ],
      },
      {
        id: 'm5-l2',
        title: '5.2 Truckstop.com, 123Loadboard, Sylectus & Amazon Relay',
        duration: '15 min',
        summary: 'Different equipment types dominate different load boards. Never rely on just one board—use the exact platform where your niche’s highest-paying freight lives.',
        keyTakeaways: [
          'Truckstop.com is the undisputed king for Flatbed, Step Deck, RGN, and Hotshot freight.',
          'Sylectus is the gold-standard closed network for 26’ Box Trucks, Sprinter Vans, and high-margin Expedite freight.',
          'Amazon Relay pays fast (weekly direct deposit) with Drop & Hook Power Only & Box Truck blocks—protect your Scorecard!',
        ],
        sections: [
          {
            heading: 'Load Board Platform Deep-Dive Comparison',
            table: {
              headers: ['Platform', 'Best Equipment', 'Approx. Monthly Cost', 'Killer Features You Must Use'],
              rows: [
                ['DAT One (Select / Pro)', 'Dry Van, Reefer, All OTR', '$149–$299/mo', 'Largest US volume, RateView 15-day averages, TriHaul, Market Conditions LTR map, Broker Credit Score.'],
                ['Truckstop.com Pro', 'Flatbed, Step Deck, RGN, Hotshot', '$149–$189/mo', 'Strongest open-deck freight, Book It Now instant loads, Rate Insights, Factoring-ready credit grades (A–F).'],
                ['123Loadboard', 'Budget Backup / Hotshot / Van', '$39–$79/mo', 'Great low-cost secondary board, mileage/fuel routing, broker credit check add-on.'],
                ['Sylectus (Omnitracs)', 'Box Trucks, Sprinters, Expedite', '$250–$400+/mo (fleet req)', 'Private expedite network with bid-board freight paying $2.50–$4.50+/mi for urgent automotive/air freight.'],
                ['Amazon Relay', 'Power Only (53’), Box Trucks (26’)', 'Free (strict carrier approval)', 'Post-a-Truck auto-booking, spot auctions, 7-day contracts, zero broker negotiation, fast weekly ACH pay.'],
              ],
            },
          },
          {
            heading: 'Amazon Relay Pro Tips (Protecting Your Performance Score)',
            callout: {
              variant: 'warning',
              title: 'Amazon Relay Scorecard = Everything',
              body: 'Amazon grades every carrier A+ through F based on On-Time Arrival, Relay App Tracking, and Cancellations. Drop below a "B" and you lose early access to high-paying Post-a-Truck blocks and 7-day contracts! NEVER cancel an Amazon load within 24 hours of pickup unless it is an unavoidable mechanical breakdown (document repair invoice immediately to appeal).',
            },
          },
        ],
      },
      {
        id: 'm5-l3',
        title: '5.3 Direct Broker Portals (Freight That Never Hits DAT!)',
        duration: '15 min',
        summary: 'Top mega-brokers post their best-paying, cleanest contract freight inside their own carrier portals BEFORE it ever reaches public load boards.',
        keyTakeaways: [
          'Register every carrier on the top 6 free direct portals during week 1 of onboarding.',
          'Direct portals allow one-click digital bidding ("Make an Offer") without waiting on hold.',
          'Delivering 3–5 flawless loads on a broker’s portal unlocks preferred-carrier early email lists!',
        ],
        sections: [
          {
            heading: 'The Top 6 Free Direct Broker Portals Every Dispatcher Should Bookmark',
            cards: [
              {
                title: 'C.H. Robinson — Navisphere Carrier',
                badge: '#1 US Broker',
                points: [
                  'Massive Fortune-500 shipper volume (Van, Reefer, Flatbed).',
                  'Submit digital "Place Offer" bids & upload PODs directly for rapid pay.',
                ],
              },
              {
                title: 'TQL — Carrier Dashboard',
                badge: 'New-MC Friendly',
                points: [
                  'Huge produce, beverage & retail volume; often works with newer MCs.',
                  'Strong 24/7 dispatch support and instant digital check-in/POD upload.',
                ],
              },
              {
                title: 'J.B. Hunt 360',
                badge: 'Power Only King',
                points: [
                  'Massive drop-and-hook Power Only & intermodal drayage freight.',
                  'Transparent instant-book pricing + counter-offer bidding.',
                ],
              },
              {
                title: 'CoyoteGO (RXO / Coyote)',
                badge: 'Fast Bidding',
                points: [
                  'Clean UI, fast automated bidding, great Midwest/Southeast retail lanes.',
                  'Requires established authority (typically 6+ months active MC).',
                ],
              },
              {
                title: 'Uber Freight',
                badge: 'Zero Phone Calls',
                points: [
                  'Instant transparent pricing, upfront detention policy, 2-day QuickPay.',
                  'Great fallback when spot boards are quiet or for weekend reloads.',
                ],
              },
              {
                title: 'Landstar & Echo / Schneider FreightPower',
                badge: 'High-Value Freight',
                points: [
                  'Landstar agents control premium flatbed, heavy-haul & specialized lanes.',
                  'Schneider FreightPower excels in drop-and-hook Power Only trailers.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'm5-l4',
        title: '5.4 Transportation Management Systems (TMS) Deep-Dive',
        duration: '15 min',
        summary: 'Managing 1 truck on a spreadsheet works for a week; managing 3–15 trucks requires a TMS. Practice advancing loads through a real TMS workflow below.',
        keyTakeaways: [
          'A TMS is your central brain: Load Entry → Driver Dispatch → Live Status → Document Vault (RC/BOL/POD) → Factoring Invoice → Driver Settlement.',
          'AscendTMS has a popular free starter tier; Alvys, Rose Rocket, TruckLogics, and McLeod dominate mid-to-large fleets.',
          'Always attach Rate Con + signed POD + Lumper Receipt to every load ID in your TMS for 1-click factoring submission.',
        ],
        sections: [
          {
            heading: 'Hands-On Lab: Simulated TMS Dispatch Board',
            paragraphs: [
              'Click through each load card below to perform the exact dispatcher lifecycle from Booked → At Shipper → In Transit → Delivered (POD) → Funded Cash.',
            ],
            labId: 'mock-tms-board',
          },
          {
            heading: 'Top 5 TMS Platforms You Will Encounter in Dispatch Jobs',
            table: {
              headers: ['TMS Platform', 'Best For', 'Standout Strengths'],
              rows: [
                ['AscendTMS', 'Independent Dispatchers & 1–20 Truck Fleets', 'Free starter tier, built-in DAT/Truckstop integration, 1-click factoring export, easy to learn in 1 day.'],
                ['Alvys', 'Modern Growing Fleets (10–200+ Trucks)', 'Ultra-fast cloud UI, deep Motive/Samsara ELD sync, automated driver app & settlements.'],
                ['TruckLogics', 'Small Owner-Operators & Dispatchers', 'Budget-friendly, strong IFTA reporting, simple driver pay sheets & expense tracking.'],
                ['Rose Rocket', 'Mid-Size Carriers & Brokerages', 'Collaborative customer/broker tracking portals, clean modern workflow automation.'],
                ['McLeod LoadMaster', 'Large Enterprise Fleets (100–5,000+ Trucks)', 'Industry veteran enterprise TMS—mentioning familiarity with McLeod concepts stands out on big-carrier resumes!'],
              ],
            },
          },
        ],
      },
      {
        id: 'm5-l5',
        title: '5.5 ELD, GPS Visibility, Routing, Onboarding & Comms Stack',
        duration: '20 min',
        summary: 'Beyond load boards and TMS, top dispatchers run a tight 5-tool peripheral stack for ELD clocks, broker tracking, truck-safe routing, instant onboarding, and credit checks.',
        keyTakeaways: [
          'ELD Dashboards (Motive / Samsara) show live GPS + exact remaining 11/14/70 clocks so you never call a sleeping driver to ask their hours.',
          'Truck-specific GPS (Trucker Path, Hammer, PC*MILER) prevents low-bridge crashes and finds overnight parking + CAT scales.',
          'RMIS, MyCarrierPackets, and Highway handle 90% of broker onboarding—keep one master compliance folder ready!',
        ],
        sections: [
          {
            heading: 'The Complete Peripheral Software Stack',
            table: {
              headers: ['Category', 'Leading Tools', 'Daily Dispatcher Usage'],
              rows: [
                ['ELD & Fleet GPS', 'Motive (KeepTruckin), Samsara, Omnitracs', 'Monitor live HOS clocks, exact truck GPS location, speed, fuel & share live tracking links with brokers.'],
                ['Broker Visibility Tracking', 'Descartes MacroPoint, Project44, FourKites, Trucker Tools', 'Drivers accept SMS/app link (or sync ELD directly!) to auto-send GPS pings and avoid $150–$250 tracking penalties.'],
                ['Truck Routing & Dock Audit', 'PC*MILER, Trucker Path, Hammer, Google Maps Satellite', 'Check practical truck miles (NOT car miles!), low clearances, truck stops, CAT scales & inspect tight dock entrances on Satellite view!'],
                ['Carrier Onboarding & Anti-Fraud', 'Highway, RMIS, MyCarrierPackets', 'Complete digital broker packets in 2–5 min; Highway verifies ELD & identity to block double brokers.'],
                ['Credit Checks & Factoring', 'RTS Financial, OTR Solutions, TriumphPay, Apex Capital', 'Run instant broker MC# credit lookups in 10 seconds before accepting any load; submit POD+RC for 24-hr cash.'],
                ['Voice, Email & E-Sign', 'RingCentral, OpenPhone (Quo), Gmail/Outlook, DocuSign / Adobe', 'US business phone number with call recording, fast email templates, and instant digital Rate Con signing.'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'The Google Maps Satellite Secret Weapon',
              body: 'Before dispatching a driver to an unfamiliar urban receiver (especially in NJ, NY, Chicago, or LA), paste the address into Google Maps Satellite View! Check if there is room for a 72-foot tractor-trailer to swing into the dock, look for low bridges, and spot the closest truck stop for overnight staging. Drivers LOVE dispatchers who send them a quick entrance note!',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm5-q1',
        moduleId: 'm5',
        question: 'On DAT One, which metric gives you the 15-day average broker-to-carrier spot rate on a specific lane so you know how high to negotiate?',
        options: ['IFTA Tax Table', 'DAT RateView', 'BOC-3 Index', 'CSA Score'],
        correctIndex: 1,
        explanation: 'DAT RateView shows recent actual broker-to-carrier paid averages and high/low percentiles—your strongest weapon during rate negotiations.',
      },
      {
        id: 'm5-q2',
        moduleId: 'm5',
        question: 'Which load board is widely considered the #1 strongest marketplace for Flatbed, Step Deck, RGN, and Hotshot freight?',
        options: ['Sylectus', 'Truckstop.com', 'Amazon Relay', 'Uber Eats'],
        correctIndex: 1,
        explanation: 'While DAT leads Dry Van & Reefer volume, Truckstop.com has long been the dominant US load board for open-deck (Flatbed, Step Deck, RGN, Hotshot) freight.',
      },
      {
        id: 'm5-q3',
        moduleId: 'm5',
        question: 'Why should a dispatcher "Post Their Truck" on DAT 24 hours before a driver empties?',
        options: [
          'It is legally required by FMCSA',
          'Urgent brokers with unposted or recovery freight will call YOU directly, giving you higher negotiation leverage',
          'It automatically files quarterly IFTA taxes',
          'It eliminates the need for cargo insurance',
        ],
        correctIndex: 1,
        explanation: 'Posting your truck flips the script: brokers desperate to cover unposted or hot freight call you first, making it much easier to negotiate top-tier rates.',
      },
      {
        id: 'm5-q4',
        moduleId: 'm5',
        question: 'What is the main purpose of MacroPoint, Project44, and FourKites in daily dispatching?',
        options: [
          'Calculating driver payroll taxes',
          'Automated real-time GPS load tracking required by brokers/shippers (avoiding $150–$250 tracking fines)',
          'Designing truck logos',
          'Purchasing commercial truck tires',
        ],
        correctIndex: 1,
        explanation: 'Visibility tools like MacroPoint and Project44 share automated GPS updates with the broker/shipper, eliminating constant check-calls and preventing costly Rate Con tracking deductions.',
      },
      {
        id: 'm5-q5',
        moduleId: 'm5',
        question: 'Which platform specializes in 26’ Box Trucks, Sprinter Vans, and high-paying urgent expedite freight?',
        options: ['Sylectus', 'PC*MILER', 'RMIS', 'Highway'],
        correctIndex: 0,
        explanation: 'Sylectus is the premier expedite freight network used by sprinter vans, straight/box trucks, and time-critical air/automotive haulers.',
      },
      {
        id: 'm5-q6',
        moduleId: 'm5',
        question: 'Why do professional dispatchers use Motive or Samsara ELD dashboards BEFORE calling brokers each morning?',
        options: [
          'To play music in the cab',
          'To view exact live truck GPS and remaining 11/14/70 HOS clocks without waking a sleeping driver',
          'To send invoices to shippers',
          'To bypass broker credit checks',
        ],
        correctIndex: 1,
        explanation: 'Checking live ELD clocks lets you pre-plan 100% legal pickups while your driver sleeps undisturbed during their 10-hour rest!',
      },
      {
        id: 'm5-q7',
        moduleId: 'm5',
        question: 'What is the primary role of platforms like Highway, RMIS, and MyCarrierPackets?',
        options: [
          'Fuel discounting at Love’s and Pilot',
          'Streamlined digital broker-carrier onboarding (W-9, COI, MC) and anti-fraud identity verification',
          'Scheduling truck oil changes',
          'Booking hotel rooms for drivers',
        ],
        correctIndex: 1,
        explanation: 'RMIS, MyCarrierPackets, and Highway automate carrier packets and verify carrier ELD/identity data to combat double brokering and freight theft.',
      },
      {
        id: 'm5-q8',
        moduleId: 'm5',
        question: 'On Amazon Relay, what happens if a dispatcher repeatedly cancels booked loads within 24 hours of pickup?',
        options: [
          'Amazon pays a bonus',
          'The carrier’s Performance Scorecard drops, revoking early access to high-paying blocks and risking account suspension',
          'Nothing happens as long as you send an email',
          'Amazon converts the load into a DAT posting',
        ],
        correctIndex: 1,
        explanation: 'Amazon Relay strictly penalizes late cancellations on the carrier Scorecard—protecting an "A" grade is critical for access to top-paying Post-a-Truck blocks.',
      },
    ],
  },

  // =========================================================================
  // MODULE 6 — VIBRANT VIOLET (#8B5CF6)
  // =========================================================================
  {
    id: 'm6',
    number: 6,
    shortTitle: 'Workflow & Rate Cons',
    title: 'Daily Dispatch Workflow, Rate Con Audits & Road Crises',
    subtitle: 'Execute the complete 12-step daily dispatch rhythm like clockwork, spot deadly Rate Confirmation traps before signing, and resolve breakdowns, lumpers, and OS&D calmly.',
    estimatedTime: '55 min',
    heroImage: './images/m5-software-desk.jpg',
    heroCaption: 'Precision Operations: 12-Step Dispatch Execution, Rate Con Vetting, and Real-Time Problem Solving',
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
      gradient: 'from-violet-500 to-purple-700',
      ring: 'ring-violet-500/30',
    },
    skillsGained: [
      'Run the repeatable 12-step daily dispatch cycle for 1 to 7 trucks',
      'Catch all 6 expensive Rate Confirmation traps before signing',
      'Resolve breakdowns, lumper fees, detention, TONU & OS&D like a veteran',
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: '6.1 The Complete 12-Step Daily Dispatch Cycle',
        duration: '20 min',
        summary: 'Great dispatching is a calm, repeatable daily system—not frantic chaos. Follow this exact 12-step workflow from 7:00 AM morning audit to funded cash.',
        keyTakeaways: [
          'The Secret of Top Earners: ALWAYS pre-plan the next load 24 hours BEFORE your driver empties—empty sitting trucks lose $500–$800/day!',
          'Never send a driver to a shipper until the signed Rate Con is back in your inbox AND broker credit is verified.',
          'Standardize your driver dispatch message (Addresses, Appt times, PU/Ref #, Weight, Commodity, Temp, Special notes) so zero details get missed.',
        ],
        sections: [
          {
            heading: 'The 12-Step Pro Dispatch Routine',
            steps: [
              { step: 1, title: '07:00 AM ELD & Fleet Audit', detail: 'Check Motive/Samsara for every active truck: location, ETA to current delivery, remaining 11/14/70 HOS hours, and any overnight weather alerts.' },
              { step: 2, title: 'Morning Broker Check-Calls', detail: 'Email/update brokers on all loads currently in transit BEFORE they call you! Proactive dispatchers earn repeat freight.' },
              { step: 3, title: 'Pre-Plan 24–48 Hours Ahead', detail: 'Post trucks on DAT/Truckstop for tomorrow’s delivery cities and start scanning load boards + direct broker portals early.' },
              { step: 4, title: 'Run 10-Second Broker Credit & SAFER Check', detail: 'Verify broker MC# in your Factoring portal (RTS/OTR/TriumphPay) AND DAT credit score (≥90). Never waste time negotiating with an unapproved broker!' },
              { step: 5, title: 'Verify Route, Tolls, Weight & HOS Feasibility', detail: 'Check true miles + deadhead, weight legality, destination market outbound strength, and satellite view of tight docks.' },
              { step: 6, title: 'Call Broker & Negotiate Rate + Accessorials', detail: 'Gather exact weight/commodity/times first, anchor 15%–25% high with data, lock in rate AND detention/layover terms.' },
              { step: 7, title: 'Complete Carrier Packet (RMIS / Highway) + COI', detail: 'Send carrier onboarding packet & request COI Certificate Holder if new broker.' },
              { step: 8, title: 'Audit & Sign Rate Confirmation', detail: 'Run the 15-point Red-Flag Audit BEFORE signing! Push back on unfair clauses immediately.' },
              { step: 9, title: 'Send Clean Dispatch Summary to Driver + Activate Tracking', detail: 'Send clear structured text/TMS dispatch (PU#, Delivery#, Appt times, weight, reefer temp) and confirm MacroPoint/ELD tracking is live.' },
              { step: 10, title: 'Monitor Pickup & Trigger Detention Timer', detail: 'Confirm driver arrives on time. If still at dock at 1 hr 45 min, email broker immediately ("Approaching 2-hr free time—please confirm $60/hr detention").' },
              { step: 11, title: 'Confirm Clean Delivery & Collect Sharp POD', detail: 'Have driver scan ALL pages of signed POD + lumper receipt before leaving the receiver. Check for OS&D notations or missing signatures!' },
              { step: 12, title: 'Submit Factoring Invoice & Log Weekly KPIs', detail: 'Upload Rate Con + POD + Lumper Receipt to Factoring/Broker same day and update your TMS weekly gross & RPM tracker.' },
            ],
          },
        ],
      },
      {
        id: 'm6-l2',
        title: '6.2 Rate Confirmation Red-Flag Audit (Interactive Game)',
        duration: '15 min',
        summary: 'Brokers hide expensive penalties in the fine print of Rate Confirmations. Play the interactive audit game below and catch all 6 traps before signing!',
        keyTakeaways: [
          'If a clause on the Rate Con contradicts your phone call, DO NOT SIGN—reply politely requesting a revised Rate Con before dispatching.',
          'Never sign a Rate Con that demands your driver lie about their carrier name at the shipper (classic double-brokering scam!).',
          'Watch out for hidden $150–$250 tracking penalties, unpaid driver-assist labor, and impossible HOS schedules.',
        ],
        sections: [
          {
            heading: 'Interactive Game: Audit This Real-World Rate Confirmation',
            paragraphs: [
              'Click on every suspicious clause in the Rate Confirmation below. Can you spot all 6 traps without getting fooled by the 2 clean lines?',
            ],
            labId: 'rate-con-audit',
          },
        ],
      },
      {
        id: 'm6-l3',
        title: '6.3 Handling Real-World Road Crises Like a Calm Pro',
        duration: '20 min',
        summary: 'Trucks break down, shippers reject trailers, receivers charge $300 lumpers, and snowstorms shut interstates. How you handle emergencies builds unshakable trust with both drivers and brokers.',
        keyTakeaways: [
          'Bad news NEVER ages well—notify the broker the instant a delay is probable, with a realistic new ETA.',
          'NEVER pay a lumper out of the carrier’s pocket without written email approval from the broker for reimbursement.',
          'On OS&D (damaged/refused freight), get photos immediately and NEVER dump or haul away refused freight without written broker disposal/return instructions.',
        ],
        sections: [
          {
            heading: 'Emergency Playbook: Exact Steps for Every Road Crisis',
            table: {
              headers: ['Crisis Scenario', 'Immediate Action (First 10 Min)', 'Paperwork & Money Protection'],
              rows: [
                ['Mechanical Breakdown (Loaded)', 'Ensure driver safety on shoulder; dispatch roadside mechanic/tow; get repair ETA; immediately notify broker with honest updated ETA.', 'Save mechanic work order/invoice so broker waives late fines and notifies receiver to reschedule.'],
                ['Lumper Fee at Grocery Receiver', 'Ask receiver for exact dollar amount & accepted payment (Comchek / EFS / T-Chek / Relay Code). Call/email broker to issue payment code directly.', 'If carrier advances lumper, get written email approval + clear itemized Lumper Receipt + REVISED Rate Con!'],
                ['Shipper Delay (> 2 Hours)', 'At 1 hr 45 min mark, email broker noting arrival time and requesting detention confirmation.', 'Driver MUST write exact IN and OUT times on BOL and have shipper/receiver sign or stamp it!'],
                ['Refused / Damaged Freight (OS&D)', 'Driver takes clear timestamped photos of cargo & trailer BEFORE pulling off dock. Call broker immediately.', 'NEVER leave receiver without written broker disposition (return, donate, or redeliver) + new Rate Con for extra miles/layover!'],
                ['Load Cancelled After Dispatch', 'Get cancellation confirmation in writing via email immediately.', 'Demand revised Rate Con showing $150–$250 TONU (or higher if long deadhead already driven).'],
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm6-q1',
        moduleId: 'm6',
        question: 'When is the ideal time for a pro dispatcher to start searching and pre-planning the driver’s next load?',
        options: [
          'After the driver finishes unloading and sits empty at a truck stop',
          '24 to 48 hours BEFORE the current load delivers',
          'One week after delivery',
          'Only on Monday mornings',
        ],
        correctIndex: 1,
        explanation: 'Pre-planning 24–48 hours ahead eliminates costly downtime, keeps the driver moving continuously, and lets you negotiate from a position of strength rather than desperation.',
      },
      {
        id: 'm6-q2',
        moduleId: 'm6',
        question: 'Your driver arrived on time at 08:00 AM for a live load. At what exact time should you email the broker to protect your Detention claim?',
        options: [
          'Wait until 04:00 PM after the truck leaves',
          'Around 09:45 AM (1 hr 45 min in), warning that 2-hr free time is ending and confirming hourly detention',
          'Two days later when submitting the invoice',
          'Never—brokers automatically add detention out of kindness',
        ],
        correctIndex: 1,
        explanation: 'Most brokers strictly deny detention claims unless notified BEFORE or right at the 2-hour mark, backed by written IN/OUT timestamps on the BOL!',
      },
      {
        id: 'm6-q3',
        moduleId: 'm6',
        question: 'A Rate Confirmation arrives with a clause saying: "Tell shipper you are hauling for Eagle Express MC# 772101 and do not show this Rate Con." What is happening?',
        options: [
          'A standard VIP discount program',
          'Illegal Double Brokering—DO NOT SIGN and walk away immediately',
          'A routine Amazon Relay procedure',
          'An IFTA fuel tax exemption',
        ],
        correctIndex: 1,
        explanation: 'Instructing a driver to impersonate another carrier at the shipper is the #1 red flag of illegal double brokering—the carrier risks never getting paid!',
      },
      {
        id: 'm6-q4',
        moduleId: 'm6',
        question: 'A grocery receiver demands a $260 lumper fee to unload pallets. What is the correct dispatcher procedure?',
        options: [
          'Tell the driver to pay cash and absorb the $260 loss',
          'Contact the broker to issue an EFS/Comchek/Relay code directly (or get written approval to reimburse) + collect itemized receipt + obtain a revised Rate Con',
          'Tell the driver to unload 40,000 lbs by hand for free',
          'Leave the pallets in the parking lot',
        ],
        correctIndex: 1,
        explanation: 'Brokers reimburse legitimate lumper fees—ideally by issuing a direct payment code (EFS/Comchek), backed by the itemized lumper receipt and a revised Rate Con.',
      },
      {
        id: 'm6-q5',
        moduleId: 'm6',
        question: 'Upon opening the trailer doors at delivery, the receiver says 2 pallets shifted and refuses them (OS&D). What must the driver do FIRST?',
        options: [
          'Throw the 2 pallets in a dumpster and drive away',
          'Take clear photos immediately, stay at the receiver, and contact you so you can get written disposition instructions from the broker',
          'Sell the pallets at a truck stop',
          'Sign the BOL as "Delivered Clean" and leave',
        ],
        correctIndex: 1,
        explanation: 'Document everything with photos immediately and NEVER dispose of or haul away OS&D freight without written instructions and extra compensation (revised Rate Con) from the broker.',
      },
      {
        id: 'm6-q6',
        moduleId: 'm6',
        question: 'What MUST you verify BEFORE sending your driver toward the shipper on a newly booked load?',
        options: [
          'Verbal promise from the broker is enough',
          'Verified broker credit + audited & signed Rate Confirmation in hand + confirmed pickup number & appointment time',
          'Only the city name—addresses can wait',
          'Nothing—drivers figure it out on arrival',
        ],
        correctIndex: 1,
        explanation: 'Never roll wheels on a verbal promise! Without a signed Rate Confirmation, you have zero enforceable contract for the rate, TONU, or detention.',
      },
      {
        id: 'm6-q7',
        moduleId: 'm6',
        question: 'Your driver has a blown turbo 150 miles from delivery and will be 5 hours late. What is the BEST way to handle the broker?',
        options: [
          'Turn off your phone until the truck is fixed',
          'Call and email the broker immediately with honest status, mechanic ETA, and request a rescheduled delivery appointment',
          'Lie and say the truck is 10 minutes away',
          'Blame the broker for giving you a heavy load',
        ],
        correctIndex: 1,
        explanation: 'Honest, proactive communication lets brokers reschedule receiver slots and waive late fines. Hiding delays destroys broker trust and triggers massive penalties.',
      },
    ],
  },

  // =========================================================================
  // MODULE 7 — GOLD / AMBER (#EAB308)
  // =========================================================================
  {
    id: 'm7',
    number: 7,
    shortTitle: 'Negotiation & Profit',
    title: 'Negotiation Mastery & Tips/Tricks to Make Maximum Money',
    subtitle: 'Master Cost-Per-Mile (CPM) math, psychological broker negotiation scripts, short-haul stacking, LTL/partial consolidation, Tri-Hauls, and dedicated lane conversion.',
    estimatedTime: '65 min',
    heroImage: './images/m7-profit-negotiation.jpg',
    heroCaption: 'High-Margin Dispatching: True-RPM Math, Power Negotiation, Partial Consolidation & Repeat Lanes',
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
      gradient: 'from-amber-500 to-yellow-600',
      ring: 'ring-amber-500/30',
    },
    skillsGained: [
      'Calculate exact Break-Even CPM & True RPM before quoting any load',
      'Negotiate +$200 to +$600 more per load using proven scripts & leverage',
      'Apply 5 elite profit-boosting tricks (Short-Haul Stacking, Partials, Tri-Hauls, Accessorials, Direct Lanes)',
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: '7.1 True-RPM & Cost-Per-Mile (CPM) Profit Engine',
        duration: '20 min',
        summary: 'Never guess if a load makes money. Master the exact operating math of a US semi-truck and test live scenarios in the interactive Profit Calculator below.',
        keyTakeaways: [
          'Typical Owner-Operator Cost Per Mile (CPM) is $1.65–$2.15/mi (fuel + truck/trailer payment + insurance + maintenance + permits + fees).',
          'Never look at Gross Rate alone! A $1,250 380-mile load ($3.29/mi, 1 day) makes FAR more weekly profit than a $2,600 1,250-mile load ($2.08/mi, 2.5 days).',
          'Always measure Revenue Per Day ($900–$1,400+/day target) alongside True RPM.',
        ],
        sections: [
          {
            heading: 'Interactive Load Profitability, Break-Even CPM & True-RPM Calculator',
            paragraphs: [
              'Slide the controls below to see how adding just 100 extra deadhead miles, dropping 1.5 MPG on a heavy mountain load, or negotiating +$300 extra on the rate dramatically transforms carrier net profit!',
            ],
            labId: 'profit-rpm-calc',
          },
          {
            heading: 'The 2026 Typical Semi-Truck Operating Cost Breakdown',
            table: {
              headers: ['Expense Category', 'Typical Cost / Mile', 'Monthly Estimate (10,000 mi/mo)'],
              rows: [
                ['Diesel Fuel (@ $3.85/gal, 6.8 MPG)', '$0.57 / mi', '$5,660 / mo'],
                ['Truck + Trailer Payments', '$0.30 / mi', '$3,000 / mo'],
                ['Commercial Insurance ($1M Liab + $100k Cargo)', '$0.18 / mi', '$1,800 / mo'],
                ['Maintenance, Tires & Repair Reserve', '$0.18 / mi', '$1,800 / mo'],
                ['Dispatch (7%) + Factoring (2.5%) + Tolls + ELD', '$0.28 / mi', '$2,800 / mo'],
                ['Driver Pay / Owner Draw Baseline', '$0.60 / mi', '$6,000 / mo'],
                ['TOTAL ALL-IN BREAK-EVEN CPM', '~$2.11 / mi', '~$21,060 / mo'],
              ],
            },
          },
        ],
      },
      {
        id: 'm7-l2',
        title: '7.2 Broker Psychology & Live Negotiation Call Simulator',
        duration: '20 min',
        summary: 'Negotiating even +$0.25/mi extra across 2,500 weekly miles adds +$625/week (+$32,500/year!) per truck. Practice live negotiation right now!',
        keyTakeaways: [
          'Rule #1: NEVER accept the broker’s first number—posted rates are opening bids with 15%–25% margin cushion.',
          'Rule #2: Gather info FIRST (weight, times, live vs. drop, urgency) so you uncover broker desperation before naming your price.',
          'Rule #3: Anchor 15%–25% ABOVE your target with calm, factual reasons (deadhead, heavy weight, tolls, weekend, clean SAFER, instant readiness).',
        ],
        sections: [
          {
            heading: 'Interactive Roleplay: Live Broker Negotiation Call Simulator',
            paragraphs: [
              'You are calling Apex Freight on a Chicago → Atlanta Dry Van load posted at $1,650. Choose your dialogue wisely to uncover leverage and push the rate above $2,150+!',
            ],
            labId: 'negotiation-sim',
          },
          {
            heading: '7 Hidden Signals That a Broker Is Desperate (Push Rates HARD!)',
            bullets: [
              { label: '1. "My previous truck just fell off / broke down"', detail: 'Recovery load! Broker risks losing their customer account—they will often pay $0.50–$1.00/mi OVER market to save face!' },
              { label: '2. Same load reposted 3+ times in the last hour', detail: 'Nobody is taking it at their posted price—they MUST raise the rate.' },
              { label: '3. Friday 2:00 PM–5:00 PM same-day pickup', detail: 'Shipper docks close at 5 PM and trucks are already booked—prime time for +20% to +35% premiums!' },
              { label: '4. End of Month / End of Quarter', detail: 'Manufacturers MUST ship inventory before midnight on the 30th/31st to book quarterly revenue.' },
              { label: '5. "No rate posted" (Call for Rate)', detail: 'Usually means the broker knows market rates are surging and doesn’t want to show their hand—quote HIGH first!' },
              { label: '6. Heavy Weight (43k–44.5k lbs) or Multi-Stop', detail: 'Always add $150–$300 for extra fuel burn and wear on heavy loads.' },
              { label: '7. Instant Availability + Clean SAFER + MacroPoint Ready', detail: 'Brokers happily pay $150–$250 MORE for a reliable, zero-headache dispatcher than a flaky cheap carrier.' },
            ],
          },
        ],
      },
      {
        id: 'm7-l3',
        title: '7.3 Five Elite Money-Making Tricks Top Dispatchers Use',
        duration: '25 min',
        summary: 'Beyond basic load-board booking, these 5 insider strategies routinely push truck weekly gross from $5,000 up to $7,500–$10,000+.',
        keyTakeaways: [
          'Trick 1 — Short-Haul High-RPM Stacking: Running 300–450 mi regional hops at $3.00–$4.25/mi often beats long-haul gross with LESS fuel burned!',
          'Trick 2 — Partial / LTL Consolidation ("Power-Stacking"): Combining 2–3 compatible partials legally on one trailer turns a $2.20/mi lane into $4.50+/mi.',
          'Trick 3 — Tri-Haul Routing: Never accept a $1.30/mi direct backhaul when a 2-hop triangle pays +25% more.',
          'Trick 4 — Relentless Accessorial Recovery: Collecting Detention, Layover, TONU, Tarp & Stop fees adds $15,000–$30,000/yr per truck.',
          'Trick 5 — Dedicated Repeat Broker Lanes: Call the broker 2 hours after every flawless delivery to ask for next week’s load BEFORE it hits DAT!',
        ],
        sections: [
          {
            heading: 'Deep Dive: How Partial Consolidation ("Power-Stacking") Doubles Profit',
            callout: {
              variant: 'money',
              title: 'Real Example: Partial Consolidation on a 53’ Flatbed or Dry Van (Dallas → Atlanta, 780 Miles)',
              body: 'A full truckload on DAT pays $1,850 ($2.37/mi). Instead, an elite dispatcher filters DAT/Truckstop for "Partial (P)" loads along I-20:\n• Partial #1: 20 ft, 14,000 lbs (Dallas TX → Birmingham AL) = $1,350\n• Partial #2: 18 ft, 12,000 lbs (Shreveport LA → Atlanta GA) = $1,250\n• Partial #3: 12 ft, 8,000 lbs (Jackson MS → Atlanta GA) = $850\nTotal Footage = 50 ft (fits 53’!) · Total Weight = 34,000 lbs (light!) · TOTAL GROSS = $3,450 ($4.42/mi — nearly DOUBLE the full-truckload rate!)\n⚠️ CRITICAL LEGAL RULE: NEVER consolidate a load marked "Exclusive Use / Full Truckload / Sealed Trailer" without broker permission! Only stack loads explicitly booked as PARTIAL / LTL!',
            },
          },
          {
            heading: 'Short-Haul Stacking vs. Long-Haul Math (5-Day Work Week)',
            table: {
              headers: ['Strategy', 'Weekly Miles', 'Avg RPM', 'Fuel Cost (6.8 mpg)', 'Weekly Gross', 'Net After Fuel'],
              rows: [
                ['Long-Haul Trap (2 cross-country runs)', '2,950 mi', '$2.15/mi', '$1,670', '$6,342', '$4,672'],
                ['Pro Short-Haul Stacking (5 × 380 mi regional runs)', '1,900 mi', '$3.55/mi', '$1,075', '$6,745', '$5,670 (+$998 MORE net & 1,050 fewer miles!)'],
              ],
            },
          },
          {
            heading: 'The "Golden Follow-Up" Script That Builds Repeat Dedicated Freight',
            callout: {
              variant: 'script',
              title: 'Send This 15 Minutes After Uploading Every Clean POD',
              body: '“Hi [Broker Name], POD for Load #[1234] is attached—Marcus delivered 20 minutes early with zero issues! We run this Midwest–Southeast corridor every week. Before you post your next loads on DAT for [Day], shoot me a quick email or call—we’d love to be your go-to reliable truck on this lane!”\nResult: Within 60 days, 40%–60% of your loads come straight from broker emails with ZERO load-board competition!',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm7-q1',
        moduleId: 'm7',
        question: 'A carrier’s all-in Break-Even Cost Per Mile (CPM) is $2.05/mi. A broker offers a 600-mile load (plus 100 miles deadhead) for $1,400. Should you book it?',
        scenario: 'Calculate True RPM first: $1,400 ÷ (600 + 100)',
        options: [
          'Yes, $1,400 ÷ 600 = $2.33/mi so it makes good profit',
          'No! True RPM is $1,400 ÷ 700 total miles = $2.00/mi, which is BELOW the $2.05 break-even CPM (losing money!)',
          'Yes, deadhead miles never cost diesel',
          'Yes, because factoring covers the difference',
        ],
        correctIndex: 1,
        explanation: 'Including the 100 deadhead miles, True RPM is $2.00/mi—below the $2.05 CPM break-even. You MUST negotiate higher ($1,750+) or reject the load!',
      },
      {
        id: 'm7-q2',
        moduleId: 'm7',
        question: 'What should you ALWAYS do BEFORE quoting your rate on a broker phone call?',
        options: [
          'Immediately accept whatever number is posted on DAT',
          'Ask for exact weight, commodity, pickup/delivery windows, live vs. drop, and uncover urgency first',
          'Tell the broker your carrier is desperate and sitting empty for 3 days',
          'Hang up and send a blank email',
        ],
        correctIndex: 1,
        explanation: 'Gathering load details first protects you from heavy/multi-stop traps AND often reveals broker urgency (like a fall-off recovery load) that justifies a much higher quote!',
      },
      {
        id: 'm7-q3',
        moduleId: 'm7',
        question: 'When consolidating 2–3 Partial (LTL) loads onto one trailer to boost RPM, what is the #1 legal/contract rule?',
        options: [
          'You can secretly throw partials into any sealed full-truckload trailer',
          'NEVER consolidate any load booked as Exclusive Use / Full Truckload / Sealed Trailer—only stack freight explicitly booked as Partial/LTL and stay legal on weight & footage',
          'Partials are exempt from the 80,000 lb weight limit',
          'Only dry vans can haul partials',
        ],
        correctIndex: 1,
        explanation: 'Adding freight to a Full Truckload / Exclusive Use / Sealed trailer is a severe breach of contract and voids cargo claims. Only consolidate genuine Partial/LTL bookings!',
      },
      {
        id: 'm7-q4',
        moduleId: 'm7',
        question: 'Why does Short-Haul Stacking (e.g., five 350–400 mi runs @ $3.50/mi) frequently beat Long-Haul runs (2,900 mi @ $2.15/mi)?',
        options: [
          'Short hauls don’t require USDOT numbers',
          'You earn similar or higher weekly gross while burning far less diesel and putting 1,000+ fewer wear-and-tear miles on the truck',
          'Short hauls never involve loading docks',
          'Short hauls are tax-free',
        ],
        correctIndex: 1,
        explanation: 'Higher RPM on fewer miles slashes fuel and maintenance costs—dramatically boosting Carrier Net Profit while often getting drivers home on weekends!',
      },
      {
        id: 'm7-q5',
        moduleId: 'm7',
        question: 'A broker tells you "My last truck just fell off and this has to pick up today at 3 PM." How should you adjust your negotiation?',
        options: [
          'Lower your price to be nice',
          'Recognize it as a high-urgency recovery load and anchor 20%–35% above DAT average while emphasizing immediate reliability',
          'Ask for $50 less than posted',
          'Refuse to use MacroPoint',
        ],
        correctIndex: 1,
        explanation: 'Fall-off recovery loads give the carrier maximum leverage. Brokers gladly pay a strong premium to save their shipper relationship with an on-time, MacroPoint-ready truck!',
      },
      {
        id: 'm7-q6',
        moduleId: 'm7',
        question: 'What is a "Tri-Haul" routing strategy?',
        options: [
          'Using three drivers in one cab',
          'Routing A → B → C through a high-demand intermediate market to avoid taking a low-rate direct backhaul',
          'Pulling three trailers behind one pickup truck',
          'Charging three different factoring fees',
        ],
        correctIndex: 1,
        explanation: 'Instead of taking a cheap direct backhaul (A → C), a Tri-Haul routes through a hot midpoint (A → B → C), frequently increasing total profit by 15%–25%.',
      },
      {
        id: 'm7-q7',
        moduleId: 'm7',
        question: 'What is the BEST moment to ask a broker for direct repeat/dedicated lanes before they hit DAT?',
        options: [
          'Before you have ever hauled a load for them',
          '15 minutes after delivering their load early/on-time with a crystal-clear signed POD',
          'During a heated argument over detention',
          'Six months later',
        ],
        correctIndex: 1,
        explanation: 'Right after a flawless delivery, your trust with that broker is at its peak! Following up with a polite email converts spot brokers into weekly repeat lanes.',
      },
      {
        id: 'm7-q8',
        moduleId: 'm7',
        question: 'If a broker posts $1,800 and your true target is $2,100, what is the smartest opening counter-offer?',
        options: [
          '$1,825',
          '$2,100 exact with zero room to move',
          '$2,300–$2,350 backed by market data, deadhead & weight so meeting in the middle lands right at $2,100+',
          '$4,500',
        ],
        correctIndex: 2,
        explanation: 'Strategic anchoring 10%–15% above your true target leaves room to "meet in the middle" so the broker feels like they won a concession while you hit your exact profit goal!',
      },
    ],
  },
];
