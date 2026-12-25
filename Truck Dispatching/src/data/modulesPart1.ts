import { CourseModule } from '../types/course';

export const MODULES_PART_1: CourseModule[] = [
  // =========================================================================
  // MODULE 1 — SKY BLUE (#0EA5E9)
  // =========================================================================
  {
    id: 'm1',
    number: 1,
    shortTitle: 'Foundations',
    title: 'Industry Foundations & The US Freight Ecosystem',
    subtitle: 'Understand how $800B+ in US trucking freight moves, who gets paid what, and the exact legal boundaries of a professional Truck Dispatcher.',
    estimatedTime: '45 min',
    heroImage: './images/m1-ecosystem.jpg',
    heroCaption: 'The US Freight Ecosystem: Shipper → Broker → Dispatcher → Carrier → Receiver',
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
      'Map every player & dollar in the US freight supply chain',
      'Distinguish legal dispatching from illegal unlicensed brokering',
      'Speak fluent US freight lingo (RPM, Deadhead, BOL, POD, TONU, Detention)',
    ],
    lessons: [
      {
        id: 'm1-l1',
        title: '1.1 How US Freight Actually Moves & Who Gets Paid',
        duration: '15 min',
        summary: 'Trace a real $2,750 freight shipment from manufacturer dock to retail warehouse—and see exactly where the dispatcher creates massive financial value.',
        keyTakeaways: [
          'Over 72% of all US freight tonnage moves by truck, creating non-stop demand for skilled dispatchers.',
          'Brokers typically keep 12%–20% margin between the Shipper’s budget and the Carrier’s Rate Con—negotiation taps straight into that margin.',
          'A great dispatcher is NOT just a “load finder”—you are the carrier’s profit strategist, compliance shield, and operations manager.',
        ],
        sections: [
          {
            heading: 'Interactive Supply-Chain Explorer',
            paragraphs: [
              'Every load on American highways involves five distinct roles. Click each role below to inspect how money flows, which documents change hands, and where rookie dispatchers make costly legal mistakes.',
            ],
            labId: 'ecosystem-flow',
          },
          {
            heading: 'Why Trucking Companies & Owner-Operators Pay Top Dollar for Dispatchers',
            bullets: [
              {
                label: 'Drivers Cannot Safely Negotiate at 65 MPH',
                detail: 'A solo owner-operator driving 10–11 hours/day has zero time to refresh DAT, vet broker credit scores, audit Rate Cons, and negotiate for 30 minutes per load.',
              },
              {
                label: 'One Good Dispatcher Adds $1,000–$2,500+/Week Per Truck',
                detail: 'By cutting deadhead, avoiding dead zones, negotiating +$0.30 to +$0.60/mi above posted rates, and recovering detention/layover fees, a skilled dispatcher pays for themselves 3x–5x over.',
              },
              {
                label: 'Zero Back-Office Stress',
                detail: 'Dispatchers handle carrier packets (RMIS/Highway), COI requests, MacroPoint setup, check calls, lumper codes, and factoring invoices so the driver only focuses on safe driving.',
              },
            ],
            callout: {
              variant: 'money',
              title: 'The Core Profit Mindset',
              body: 'Anyone can click a load board and book cheap $1.60/mi freight in 2 minutes. Companies and owner-operators pay BIG money for dispatchers who protect RPM, pre-plan 24–48 hours ahead, and treat every truck like a $300,000/year business.',
            },
          },
        ],
      },
      {
        id: 'm1-l2',
        title: '1.2 Driver Types, Carrier Models & Legal Dispatch Boundaries',
        duration: '15 min',
        summary: 'Know the difference between Company Drivers, Lease-On Drivers, and Owner-Operators—and never cross the FMCSA line into illegal brokering.',
        keyTakeaways: [
          'Independent dispatchers must ALWAYS work under a signed Dispatch Agreement representing a specific Carrier, never as an unlicensed middleman.',
          'Never touch broker money directly: Broker pays Carrier (or Factoring) → Carrier pays Dispatcher.',
          'Understanding your driver’s pay structure tells you what motivates them (miles vs. gross % vs. home time).',
        ],
        sections: [
          {
            heading: 'Carrier & Driver Business Models Compared',
            table: {
              headers: ['Driver Type', 'Who Owns Truck & Authority?', 'How They Get Paid', 'What They Care Most About'],
              rows: [
                ['Company Driver (W-2)', 'Trucking Company owns truck, trailer & MC#', '$0.55–$0.75 per mile (or 25%–30% gross)', 'Consistent miles, zero dock delays, predictable home time'],
                ['Owner-Operator (Own Authority)', 'Driver owns truck + own USDOT/MC# & insurance', '100% of Rate Con gross (pays fuel, ins, dispatch %)', 'HIGH True RPM, low deadhead, light loads, reliable brokers'],
                ['Lease-On Owner-Operator', 'Driver owns truck, leases onto another Carrier’s MC#', 'Typically 80%–88% of gross (carrier takes 12%–20%)', 'High gross per week, minimal empty miles, steady lanes'],
                ['Fleet Owner (5–50+ Trucks)', 'Owns multiple trucks & hires company drivers', 'Gross minus driver pay, fuel, dispatch & overhead', 'High weekly gross/truck ($6k+), low driver turnover, clean safety'],
              ],
            },
          },
          {
            heading: 'The FMCSA Bona Fide Agent Rule (Stay 100% Legal!)',
            paragraphs: [
              'Under federal law (49 U.S.C. § 13102 & FMCSA 2023 guidance), a Freight Broker must hold Broker Authority and a $75,000 surety bond. A Truck Dispatcher does NOT need a broker license ONLY when operating legally as a bona fide agent of a motor carrier.',
            ],
            callout: {
              variant: 'warning',
              title: '5 Golden Legal Rules for Independent Dispatchers',
              body: 'Break any of these and FMCSA can classify you as an illegal unlicensed broker (fines up to $10,000+ per violation):',
              bullets: [
                'Always have a written Dispatch-Carrier Agreement & Limited Power of Attorney (POA) signed BEFORE booking a single load.',
                'Always book loads strictly under the Carrier’s MC# and company name—never your own dispatch LLC name.',
                'NEVER collect freight payment from brokers or shippers and split it with carriers.',
                'NEVER allocate one broker’s load between competing unrelated carriers to pocket a rate spread (that is Double Brokering).',
                'Invoice the Carrier directly for your agreed service fee (e.g., 5%–10% weekly or flat fee).',
              ],
            },
          },
        ],
      },
      {
        id: 'm1-l3',
        title: '1.3 Essential Freight Terminology & Industry Lingo',
        duration: '15 min',
        summary: 'Brokers judge your experience within the first 10 seconds of a phone call. Master the exact shorthand every veteran US dispatcher uses daily.',
        keyTakeaways: [
          'Always distinguish Loaded RPM from True RPM (including deadhead miles).',
          'Accessorials (Detention, Layover, TONU, Lumper) are free revenue protection—memorize the rules for all four.',
          'Use the built-in Glossary button in the top bar anytime you want to search 35+ freight terms.',
        ],
        sections: [
          {
            heading: 'Must-Know Dispatch Vocabulary',
            cards: [
              {
                title: 'Financial & Rate Terms',
                badge: 'Money',
                points: [
                  'RPM (Rate Per Mile): Total Gross ÷ (Loaded + Deadhead Miles)',
                  'Linehaul: Base freight rate before accessorials',
                  'CPM (Cost Per Mile): Total fixed + variable cost per mile',
                  'Factoring: Selling invoices for 24-hr cash (1.5%–3.5% fee)',
                ],
              },
              {
                title: 'Accessorial Revenue Terms',
                badge: 'Extra Cash',
                points: [
                  'Detention: $50–$75/hr wait pay after 2 hrs free',
                  'Layover: $250–$400/day overnight delay pay',
                  'TONU: $150–$250 cancelled load fee after dispatch',
                  'Lumper: 3rd-party dock unload fee (broker reimburses)',
                ],
              },
              {
                title: 'Operations & Document Terms',
                badge: 'Paperwork',
                points: [
                  'Rate Con (RC): Binding load contract from broker',
                  'BOL / POD: Bill of Lading → Signed Proof of Delivery',
                  'FCFS vs. Appt: First-Come First-Served vs. strict slot',
                  'Drop & Hook vs. Live Load: Trailer swap vs. dock wait',
                ],
              },
            ],
          },
          {
            heading: 'Real-World Dispatch Call Translation',
            callout: {
              variant: 'example',
              title: 'How Veterans Talk on a 20-Second Broker Call',
              body: '“Hey, calling on your CHI to ATL 53’ Van. I’ve got 20 miles DH, clean MC, ready for FCFS pickup today. What’s the weight, commodity, and is it live or drop? RateView is $2,150—can we lock it at $2,250 all-in with standard detention?” — Notice how confident, fast, and specific that sounds!',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm1-q1',
        moduleId: 'm1',
        question: 'Which party holds a $75,000 federal surety bond and sits financially between the Shipper and the Motor Carrier?',
        options: ['Independent Truck Dispatcher', 'Freight Broker / 3PL', 'Factoring Company', 'Receiver / Consignee'],
        correctIndex: 1,
        explanation: 'Licensed Freight Brokers hold FMCSA Broker Authority and a mandatory $75,000 surety bond (BMC-84/85) to connect shippers with motor carriers.',
      },
      {
        id: 'm1-q2',
        moduleId: 'm1',
        question: 'An independent dispatcher negotiates a $2,400 load for an owner-operator. How MUST payment legally flow under FMCSA rules?',
        options: [
          'Broker pays Dispatcher $2,400, Dispatcher keeps 8% and wires the rest to Carrier',
          'Shipper pays Dispatcher directly via Zelle',
          'Broker pays Carrier (or Carrier’s Factoring) $2,400, and Carrier pays Dispatcher their agreed fee',
          'Broker splits two separate checks: 92% to Carrier and 8% to Dispatcher',
        ],
        correctIndex: 2,
        explanation: 'A legal dispatcher never touches broker freight money. The broker pays the Motor Carrier (or their Factoring company), and the Carrier pays the dispatcher per their Dispatch Agreement.',
      },
      {
        id: 'm1-q3',
        moduleId: 'm1',
        question: 'A driver drives 50 miles empty to pick up a 700-mile load paying $2,250. What is the True RPM?',
        scenario: 'Formula: Gross Revenue ÷ (Loaded Miles + Deadhead Miles)',
        options: ['$3.21 / mile', '$3.00 / mile', '$2.85 / mile', '$3.50 / mile'],
        correctIndex: 1,
        explanation: '$2,250 ÷ (700 loaded + 50 deadhead = 750 total miles) = exactly $3.00 True RPM. Always include deadhead!',
      },
      {
        id: 'm1-q4',
        moduleId: 'm1',
        question: 'Your driver is dispatched and already drove 35 miles toward the shipper when the broker calls and cancels the load. Which accessorial fee should you demand?',
        options: ['Lumper Fee', 'TONU (Truck Order Not Used)', 'Layover Fee', 'IFTA Surcharge'],
        correctIndex: 1,
        explanation: 'TONU (Truck Order Not Used) compensates the carrier ($150–$250 typical) when a booked load is cancelled after dispatch.',
      },
      {
        id: 'm1-q5',
        moduleId: 'm1',
        question: 'Which signed document is strictly REQUIRED by brokers and factoring companies before they release payment for a delivered load?',
        options: ['Unsigned Rate Confirmation', 'Signed Proof of Delivery (POD / signed BOL)', 'Driver’s CDL Photo', 'ELD Pre-Trip Report'],
        correctIndex: 1,
        explanation: 'A clear, complete Proof of Delivery (POD)—the Bill of Lading signed and dated by the receiver—is mandatory to invoice and get funded.',
      },
      {
        id: 'm1-q6',
        moduleId: 'm1',
        question: 'What does "FCFS" mean on a load board or Rate Confirmation?',
        options: [
          'Freight Carrier Financial Service',
          'First Come, First Served within a loading/unloading window',
          'Fixed Cost Fuel Surcharge',
          'Federal Commercial Freight Standard',
        ],
        correctIndex: 1,
        explanation: 'FCFS means trucks are loaded or unloaded in arrival order during an open time window (e.g., 07:00–14:00), rather than at one strict appointment time.',
      },
    ],
  },

  // =========================================================================
  // MODULE 2 — BURNT ORANGE (#F97316)
  // =========================================================================
  {
    id: 'm2',
    number: 2,
    shortTitle: 'Equipment & Weights',
    title: 'Truck Types, Trailers, Dimensions & Weight Laws',
    subtitle: 'Master every US commercial trailer, legal dimensions, 80,000-lb Federal Bridge Laws, axle weights, and equipment accessories that earn higher RPM.',
    estimatedTime: '50 min',
    heroImage: './images/m2-trucks.jpg',
    heroCaption: 'Core US Commercial Equipment: 53’ Dry Van, Reefer, Flatbed, and CDL Hotshot',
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
      'Match any freight commodity to the exact legal trailer type',
      'Calculate legal payload & balance 12k/34k/34k axle limits',
      'Price specialized accessories (tarps, continuous reefer, liftgate, TWIC)',
    ],
    lessons: [
      {
        id: 'm2-l1',
        title: '2.1 Complete US Trailer & Equipment Encyclopedia',
        duration: '20 min',
        summary: 'Know the specs, max payload, typical rates, and hidden nuances of every major US commercial truck so you never book an incompatible load.',
        keyTakeaways: [
          'Dry Vans are easiest to book and have the widest freight volume, while Reefers and Flatbeds earn +15% to +45% higher RPM.',
          'Reefers have ~2,000 lbs LESS payload capacity than Dry Vans because of the refrigeration unit, fuel tank, and insulated walls.',
          'Hotshots & 26’ Box Trucks are lucrative niches for partial/LTL stacking and expedite freight (Sylectus/DAT).',
        ],
        sections: [
          {
            heading: 'Master Equipment Specifications & Rate Comparison',
            table: {
              headers: ['Equipment', 'Code', 'Interior / Deck Dims', 'Safe Max Payload', 'Typical Spot RPM', 'Best Freight / Notes'],
              rows: [
                ["53' Dry Van", 'V', "53'L × 102\"W × 110\"H (26 std pallets)", '44,000–45,000 lbs', '$2.10–$2.85/mi', 'Retail, packaged goods, auto parts, paper, electronics. Easiest reloads.'],
                ["53' Reefer", 'R', "53'L × 98\"W × 104\"H (chute reduces height)", '42,000–43,500 lbs', '$2.45–$3.45/mi', 'Produce, meat, dairy, pharma. Can also haul dry freight if needed. Watch washouts!'],
                ["48'/53' Flatbed", 'F', "48'–53'L × 102\"W × 8.5'H max freight", '46,000–48,000 lbs', '$2.65–$3.85/mi', 'Steel coils, lumber, machinery, building materials. Needs chains, straps, tarps.'],
                ["53' Step Deck", 'SD', "11' upper + 42' lower (up to 10'2\" tall)", '45,000–47,000 lbs', '$2.85–$4.25/mi', 'Tall machinery, forklifts, tractors without oversize height permits!'],
                ['RGN / Lowboy', 'RGN', "29' well, detachable neck (11'6\"+ tall)", '42,000–150,000+ lbs', '$4.00–$8.00+/mi', 'Excavators, bulldozers, cranes. Heavy-haul permits & pilot cars.'],
                ["40' CDL Hotshot", 'FH/HS', "40'L × 102\"W gooseneck", '15,000–22,000 lbs', '$1.85–$3.20/mi', 'Partial/LTL stacking king! Combine 2–3 partials for $3.50–$5.00/mi.'],
                ["26' Box Truck", 'SB', "26'L × 96\"W × 96\"H (Non-CDL ≤ 26k GVW)", '9,000–10,000 lbs', '$1.75–$2.80/mi', 'Must have liftgate + pallet jack + E-track. Amazon Relay, Sylectus, local expedite.'],
                ['Power Only', 'PO', 'Tractor only — pulls broker/shipper trailer', 'Depends on trailer', '$2.00–$2.90/mi', 'Zero trailer cost! Huge volume on Amazon Relay, JB Hunt 360, UPS/FedEx.'],
              ],
            },
          },
          {
            heading: 'High-Value Niche Insights (Reefer vs. Flatbed vs. Box Truck)',
            cards: [
              {
                title: 'Reefer Gold Rules',
                badge: 'Temperature',
                points: [
                  'ALWAYS confirm exact temp (e.g., -10°F frozen vs. +34°F fresh) AND mode: Continuous vs. Start-Stop!',
                  'Pre-cool the trailer BEFORE arriving at the shipper—some food plants reject warm trailers.',
                  'Factor in $45–$75 trailer washouts after meat/produce loads.',
                ],
              },
              {
                title: 'Flatbed Securement & Tarps',
                badge: 'Open Deck',
                points: [
                  'Confirm tarp size BEFORE booking: 4ft Steel, 6ft Machinery, or 8ft Lumber tarps.',
                  'Always charge $75–$200 EXTRA for tarping—it takes 1.5–2 hours of hard physical work!',
                  'Check if coils need coil racks, chains, binders, or pipe stakes.',
                ],
              },
              {
                title: 'Box Truck & Hotshot Profits',
                badge: 'Agile Freight',
                points: [
                  'Non-CDL trucks must stay at or under 26,000 lbs Gross Combined Weight Rating (GCWR).',
                  'Never book dock-high-only loads for a box truck without confirming dock height or liftgate.',
                  'Best money: short-haul expedite + multi-partial LTL stacking!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'm2-l2',
        title: '2.2 US Federal Weight Limits, Axle Math & Bridge Laws',
        duration: '20 min',
        summary: 'Overweight fines can cost $500 to $5,000+ AND trigger out-of-service CSA violations. Practice balancing axles in the interactive simulator below.',
        keyTakeaways: [
          'Standard US Interstate Gross Vehicle Weight (GVW) limit is 80,000 lbs total (tractor + trailer + fuel + driver + cargo).',
          'Individual Axle Limits: 12,000 lbs Steer Axle, 34,000 lbs Drive Tandems, 34,000 lbs Trailer Tandems.',
          'Always scale heavy loads (>35,000 lbs) at a CAT Scale right after pickup so the driver can slide tandems or return for rework.',
        ],
        sections: [
          {
            heading: 'Interactive Payload & Axle Distribution Simulator',
            paragraphs: [
              'Adjust the equipment type, broker-declared cargo weight, and weight balance below to see how an 80,000-lb truck can STILL be illegal if weight sits too far forward or backward.',
            ],
            labId: 'axle-weight-sim',
          },
          {
            heading: 'Critical Dimension & State Bridge Traps',
            bullets: [
              {
                label: 'Standard Legal Dimensions (No Permit Needed)',
                detail: 'Max Width: 8 ft 6 in (102 inches) · Max Height: 13 ft 6 in (14 ft in some western states) · Max Semi-Trailer Length: 53 ft.',
              },
              {
                label: 'California 40-Foot Kingpin Law',
                detail: 'In California, the distance from the kingpin to the center of the rear trailer axle CANNOT exceed 40 feet (41 ft in several eastern states). Sliding tandems too far back gets instant $300–$700 tickets!',
              },
              {
                label: 'Diesel Fuel Weighs ~7.1 lbs Per Gallon',
                detail: 'Two full 150-gallon fuel tanks add ~2,130 lbs! On a 44,500-lb load, dispatchers advise drivers to arrive with 1/2 tank fuel to stay safely under 80,000 lbs.',
              },
            ],
          },
        ],
      },
      {
        id: 'm2-l3',
        title: '2.3 Trailer Accessories That Unlock Higher-Paying Loads',
        duration: '10 min',
        summary: 'Asking "what gear does your truck carry?" during onboarding lets you unlock restricted, lower-competition freight paying +$0.25–$0.75/mi extra.',
        keyTakeaways: [
          'Keep an exact Equipment Specs Card for every truck you dispatch so you answer broker questions in 2 seconds.',
          'Small investments like load locks, E-track straps, a food-grade swing-door trailer, or a TWIC card pay back 10x in higher rates.',
        ],
        sections: [
          {
            heading: 'Dispatcher Equipment Checklist (Ask Every Carrier)',
            table: {
              headers: ['Accessory / Feature', 'Applies To', 'Why Brokers Demand It'],
              rows: [
                ['Swing Doors vs. Roll-Up Door', 'Dry Van / Reefer', '95% of OTR freight requires Swing Doors (roll-up reduces rear clearance & pallet count).'],
                ['Food-Grade / Clean Wood Floor', 'Dry Van / Reefer', 'Required for beverages, packaging, food & paper rolls (no holes, leaks, or odors).'],
                ['2–4 Load Bars & E-Track Straps', 'Dry Van / Reefer / Box', 'Mandatory at Walmart, Amazon, Costco & high-value shippers.'],
                ['Air-Ride Suspension & Vented Van', 'Dry Van / Flatbed', 'Protects fragile electronics, glass, and produces smoother rides.'],
                ['Chains, Binders, Edge Protectors & Tarps', 'Flatbed / Step Deck', 'Unlocks high-paying steel, lumber & machinery loads (+$100–$200 tarp pay).'],
                ['Liftgate & Pallet Jack', 'Box Truck / Dry Van', 'Essential for commercial deliveries without a loading dock (+$100–$175 fee).'],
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
        question: 'What are the standard federal maximum axle weight limits for a 5-axle semi-truck on US Interstates?',
        options: [
          '10,000 Steer / 35,000 Drive / 35,000 Tandem (80,000 GVW)',
          '12,000 Steer / 34,000 Drive / 34,000 Tandem (80,000 GVW)',
          '15,000 Steer / 32,500 Drive / 32,500 Tandem (80,000 GVW)',
          '12,000 Steer / 40,000 Drive / 40,000 Tandem (92,000 GVW)',
        ],
        correctIndex: 1,
        explanation: 'US federal Interstate limits are 12,000 lbs Steer Axle, 34,000 lbs Drive Tandems, 34,000 lbs Trailer Tandems, and 80,000 lbs maximum Gross Vehicle Weight.',
      },
      {
        id: 'm2-q2',
        moduleId: 'm2',
        question: 'Why does a 53’ Reefer normally haul 1,500–2,500 lbs LESS cargo than a 53’ Dry Van?',
        options: [
          'Reefers are only 48 feet long',
          'Reefers have lower federal speed limits',
          'The refrigeration unit, reefer fuel tank, and heavy insulated walls increase empty tare weight',
          'FMCSA limits reefers to 75,000 lbs GVW',
        ],
        correctIndex: 2,
        explanation: 'Because the cooling unit, reefer diesel tank, and thick foam insulation add ~2,000 lbs to the empty trailer, safe max cargo weight is usually 42,000–43,500 lbs.',
      },
      {
        id: 'm2-q3',
        moduleId: 'm2',
        question: 'A broker offers a 45,500 lb bottled-water load for your 53’ Reefer (empty tare weight 36,500 lbs). What should you do?',
        options: [
          'Book it immediately and tell the driver to avoid weigh stations',
          'Reject it or confirm the shipper can cut weight to ≤ 43,000 lbs because 36,500 + 45,500 = 82,000 lbs (illegal)',
          'Tell the driver to slide the tandems to make it legal',
          'Buy a standard $20 overweight permit online',
        ],
        correctIndex: 1,
        explanation: '36,500 + 45,500 = 82,000 lbs, which exceeds the 80,000 lb federal GVW limit. Sliding tandems only shifts axle balance—it never reduces total gross weight, and divisible freight (bottled water) cannot get overweight permits!',
      },
      {
        id: 'm2-q4',
        moduleId: 'm2',
        question: 'A shipper needs to move a 10-foot-tall piece of industrial machinery without paying for an over-height permit. Which trailer solves this?',
        options: ["53' Dry Van", "48' Standard Flatbed (5 ft deck height)", "53' Step Deck / Drop Deck (3.5 ft lower deck height)", "26' Box Truck"],
        correctIndex: 2,
        explanation: 'Max legal height is 13’6”. A standard flatbed deck is ~5 ft high (max 8’6” cargo), whereas a Step Deck lower deck is ~3’6” high—legally carrying cargo up to ~10’0”–10’2” tall without permits!',
      },
      {
        id: 'm2-q5',
        moduleId: 'm2',
        question: 'On a Reefer Rate Con for fresh strawberries reading "34°F Continuous", what happens if the driver sets the unit to "Start-Stop / Cycle" mode?',
        options: [
          'It saves fuel with zero risk',
          'Temperature swings can ruin the produce and trigger a $50,000+ cargo claim/rejection',
          'It cools the trailer faster',
          'Nothing—Continuous and Start-Stop are identical',
        ],
        correctIndex: 1,
        explanation: 'Fresh produce requires constant airflow (Continuous) to prevent freezing near the chute and spoiling in the back. Running Cycle/Start-Stop violates the Rate Con and can void insurance coverage on a rejected load!',
      },
      {
        id: 'm2-q6',
        moduleId: 'm2',
        question: 'A driver weighs at a CAT Scale after pickup: Gross = 78,200 lbs (legal), Steer = 11,400 lbs (legal), Drive = 35,400 lbs (OVER), Trailer = 31,400 lbs (legal). What is the fix?',
        options: [
          'Slide the trailer tandems FORWARD (toward the heavy drives) to shift weight onto the trailer axles',
          'Slide the trailer tandems BACKWARD',
          'Drive at night when scales are closed',
          'Dump 200 gallons of diesel',
        ],
        correctIndex: 0,
        explanation: 'Move tandems TOWARD the heavy end! Sliding trailer tandems forward brings the trailer axles closer to the center, taking weight off the Drive axles and placing it onto the Trailer tandems (~250–400 lbs per hole).',
      },
    ],
  },

  // =========================================================================
  // MODULE 3 — CRIMSON RED (#EF4444)
  // =========================================================================
  {
    id: 'm3',
    number: 3,
    shortTitle: 'FMCSA, HOS & ELD',
    title: 'US Regulations, Compliance, HOS & ELD Mastery',
    subtitle: 'Master FMCSA authority, SAFER lookups, insurance certificates, Hours of Service (11/14/70), and the Split Sleeper technique that saves delayed loads.',
    estimatedTime: '55 min',
    heroImage: './images/m3-compliance.jpg',
    heroCaption: 'FMCSA Compliance, Weigh Stations, and Real-Time Electronic Logging Device (ELD) Management',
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
      'Audit any carrier or broker on FMCSA SAFER in 30 seconds',
      'Decode COI insurance limits and handle new-authority broker blocks',
      'Plan 100% legal multi-day trips using 11/14/70 & 7/3–8/2 Split Sleeper',
    ],
    lessons: [
      {
        id: 'm3-l1',
        title: '3.1 FMCSA Authority, SAFER Snapshots & CSA Safety Scores',
        duration: '15 min',
        summary: 'Every carrier and broker has a public federal report card on FMCSA SAFER. Learning how to read it keeps your fleet compliant and protects you from fraud.',
        keyTakeaways: [
          'USDOT = safety tracking ID; MC Number = federal interstate for-hire operating authority.',
          'Before onboarding a carrier or booking with a broker, verify "AUTHORIZED FOR PROPERTY" (or BROKER) on FMCSA SAFER.',
          'High CSA scores or Out-of-Service (OOS) rates cause top brokers (TQL, CHR, Amazon) to automatically block a carrier.',
        ],
        sections: [
          {
            heading: 'Core Carrier Compliance Filings Explained',
            table: {
              headers: ['Credential / Filing', 'What It Is', 'Why a Dispatcher Cares'],
              rows: [
                ['USDOT Number', 'Federal safety & inspection ID', 'Required on all carrier packets, Highway, RMIS & Rate Cons.'],
                ['MC Number', 'Interstate for-hire Operating Authority', 'Must be ACTIVE ≥ 90–180 days for many top brokers (new MCs need specific broker lists!).'],
                ['BOC-3', 'Process agent designation in all 50 states', 'Mandatory one-time filing to activate MC authority.'],
                ['UCR (Annual)', 'Unified Carrier Registration fee', 'Must be renewed annually or truck can be put Out-of-Service at weigh stations.'],
                ['IRP & IFTA', 'Apportioned plates & quarterly interstate fuel tax', 'TMS/ELD tracks miles per state so carrier stays legal across all 48 states.'],
                ['CSA / SMS Score', 'FMCSA safety percentile across 7 BASICs', 'HOS & Vehicle Maintenance violations hurt CSA and cause broker rejections.'],
              ],
            },
          },
          {
            heading: 'Handling New Authority Carriers (< 90 / 180 Days Old)',
            callout: {
              variant: 'tip',
              title: 'Pro Trick for Dispatching Brand-New MC Numbers',
              body: 'Many mega-brokers (like Coyote or JB Hunt) require 90–180 days of active MC authority. Do NOT panic! Focus on New-Authority-Friendly brokers first: TQL, CH Robinson (often works with new MCs after inspection), Landstar, Uber Freight, Amazon Relay (after initial waiting period), RXO, and smaller regional brokers on DAT. Always get a clean Level I–III DOT inspection ASAP—brokers love seeing an active inspection on SAFER!',
            },
          },
        ],
      },
      {
        id: 'm3-l2',
        title: '3.2 Trucking Insurance & Certificate of Insurance (COI) Workflow',
        duration: '15 min',
        summary: 'No load moves without verified insurance. Know exact coverage limits, exclusions, and how to get a Broker added as Certificate Holder in minutes.',
        keyTakeaways: [
          'Industry standard minimums: $1,000,000 Auto (Primary) Liability + $100,000 Motor Truck Cargo.',
          'Reefer carriers MUST carry "Reefer Breakdown" coverage on their Cargo policy.',
          'Never book high-value cargo ($150k–$250k electronics/meat/pharma) if your carrier only has $100k Cargo insurance!',
        ],
        sections: [
          {
            heading: 'Insurance Policies Every Dispatcher Must Recognize',
            cards: [
              {
                title: 'Primary Auto Liability',
                badge: '$1,000,000 Min',
                points: [
                  'Covers bodily injury & property damage to others in an accident.',
                  'FMCSA minimum is $750k, but 99% of US brokers strictly demand $1,000,000.',
                ],
              },
              {
                title: 'Motor Truck Cargo',
                badge: '$100k–$250k',
                points: [
                  'Covers freight inside the trailer against theft, crash, fire, or water.',
                  'Watch exclusions: copper, alcohol, electronics, and unattended trailer theft!',
                ],
              },
              {
                title: 'Reefer Breakdown & General Liability',
                badge: 'Specialty',
                points: [
                  'Reefer Breakdown covers spoiled food if the cooling unit fails mechanically.',
                  'General Liability ($1M) covers non-driving premises incidents at shipper docks.',
                ],
              },
            ],
          },
          {
            heading: 'The 2-Minute COI Certificate Holder Workflow',
            paragraphs: [
              'When setting up with a new broker via RMIS or Highway, the broker will ask to be listed as the "Certificate Holder" on the carrier’s COI. As a dispatcher, you simply email the carrier’s insurance agent (using the agency’s certificate email from your onboarding folder) with the broker’s name, address, and email. Pro tip: Ask the carrier’s insurance agent if they have a self-service 24/7 COI portal (like NowCerts or Certificial)—that lets you issue COIs in 30 seconds at 7 PM on a Friday!',
            ],
          },
        ],
      },
      {
        id: 'm3-l3',
        title: '3.3 Hours of Service (HOS) & Split Sleeper Berth Mastery',
        duration: '25 min',
        summary: 'HOS math is the #1 skill separating amateur dispatchers from elite pros. Test real scenarios in the interactive ELD Trip Planner below.',
        keyTakeaways: [
          'The Golden 4 Numbers: 11 hrs driving · 14-hr total window · 30-min break at 8 hrs driving · 70 hrs in 8 days (reset via 34-hr restart).',
          'Realistic OTR solo planning speed: ~55–58 mph average (NOT 70 mph!) = ~550 to 630 legal miles per day.',
          'Mastering 7/3 and 8/2 Split Sleeper pauses the 14-hour clock during long shipper delays—legally saving appointments that rookies miss!',
        ],
        sections: [
          {
            heading: 'Interactive ELD & Split Sleeper (7/3 & 8/2) Simulator',
            paragraphs: [
              'Experiment with the sliders below! Try setting Leg 1 = 5 hrs, Shipper Dock Wait = 3.5 hrs, Leg 2 = 5.5 hrs—then toggle Split Sleeper OFF vs. ON to watch how elite dispatchers legally rescue delayed loads.',
            ],
            labId: 'hos-simulator',
          },
          {
            heading: 'Personal Conveyance (PC) & Yard Move — Know the Rules',
            bullets: [
              {
                label: 'Personal Conveyance (PC)',
                detail: 'Off-duty driving for strictly personal reasons (e.g., bobtailing to a restaurant, or moving to the nearest safe parking spot ONLY when kicked off a shipper/receiver property after hours). NEVER tell a driver to use PC to advance closer to the next load—that is illegal ELD falsification!',
              },
              {
                label: 'Yard Move (YM)',
                detail: 'On-duty (not driving) movement inside a private shipper/receiver yard with restricted public access. Saves the 11-hr driving clock while backing into docks!',
              },
              {
                label: 'Adverse Driving Conditions Exception',
                detail: 'Allows up to +2 extra hours of driving AND +2 extra hours on the 14-hr window ONLY for unexpected weather/accidents that could NOT be known before dispatch (NOT normal rush-hour traffic).',
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm3-q1',
        moduleId: 'm3',
        question: 'Under FMCSA HOS rules for property-carrying drivers, after how many cumulative hours of DRIVING must a driver take a 30-minute break?',
        options: ['6 hours', '8 hours', '10 hours', '11 hours'],
        correctIndex: 1,
        explanation: 'Drivers must take at least a 30-minute non-driving break (Off-Duty, Sleeper, or On-Duty Not Driving) before driving beyond 8 cumulative driving hours.',
      },
      {
        id: 'm3-q2',
        moduleId: 'm3',
        question: 'What is the superpower of the FMCSA Split Sleeper Berth rule (7/3 or 8/2)?',
        options: [
          'It lets drivers drive 15 hours per day',
          'Neither qualifying split rest period counts against the 14-hour driving window, effectively pausing the 14-hr clock',
          'It removes the need for an ELD',
          'It doubles the 70-hour weekly cycle',
        ],
        correctIndex: 1,
        explanation: 'When properly paired (at least 7 hrs in Sleeper Berth + at least 2 hrs Off-Duty/Sleeper totaling 10+ hrs), neither split segment burns the 14-hour on-duty window!',
      },
      {
        id: 'm3-q3',
        moduleId: 'm3',
        question: 'A solo driver has a full fresh 11/14 HOS clock. Roughly how many miles can you safely plan for them to cover in ONE legal driving shift?',
        options: ['900–1,000 miles', '550–630 miles', '300–350 miles', '780–850 miles'],
        correctIndex: 1,
        explanation: 'Factoring speed limits (55–65 mph), fuel stops, traffic, and weigh stations, realistic solo OTR average speed is ~55–58 mph → ~550–630 legal miles per 11-hour shift.',
      },
      {
        id: 'm3-q4',
        moduleId: 'm3',
        question: 'Your driver has used 68 hours of their 70-hour/8-day cycle and needs a full reset. How many consecutive hours off-duty/sleeper resets the 70-hour clock to zero?',
        options: ['10 hours', '24 hours', '34 hours', '48 hours'],
        correctIndex: 2,
        explanation: 'A 34-hour consecutive off-duty/sleeper restart resets the 60-hour/7-day or 70-hour/8-day cycle back to full hours.',
      },
      {
        id: 'm3-q5',
        moduleId: 'm3',
        question: 'What are the standard minimum insurance limits required by 99% of US Freight Brokers?',
        options: [
          '$250,000 Liability and $25,000 Cargo',
          '$750,000 Liability and $50,000 Cargo',
          '$1,000,000 Auto Liability and $100,000 Cargo',
          '$5,000,000 Liability and $500,000 Cargo',
        ],
        correctIndex: 2,
        explanation: 'Although FMCSA legal minimum liability is $750k, virtually all commercial US freight brokers require $1,000,000 Auto Liability and at least $100,000 Motor Truck Cargo.',
      },
      {
        id: 'm3-q6',
        moduleId: 'm3',
        question: 'A shipper delays your driver 4 hours, and the driver now only has 20 minutes left on their 14-hr clock with 80 miles still left to deliver. Can you instruct them to use Personal Conveyance (PC) to finish delivering the load?',
        options: [
          'Yes, PC is allowed whenever a shipper causes a delay',
          'No! Using PC to advance freight toward a receiver is illegal HOS falsification and triggers massive FMCSA fines',
          'Yes, as long as the distance is under 100 miles',
          'Yes, if the broker approves it by email',
        ],
        correctIndex: 1,
        explanation: 'PC can NEVER be used to advance a commercial load toward a shipper or receiver. Reschedule the appointment or check if a Split Sleeper pause applies.',
      },
      {
        id: 'm3-q7',
        moduleId: 'm3',
        question: 'Which additional insurance endorsement is essential before dispatching a 53’ Reefer on fresh produce or frozen meat loads?',
        options: ['Gap Insurance', 'Reefer Breakdown Coverage', 'Bobtail Only', 'Uninsured Motorist'],
        correctIndex: 1,
        explanation: 'Reefer Breakdown coverage pays for spoiled temperature-controlled cargo if the refrigeration unit suffers a mechanical failure in transit.',
      },
      {
        id: 'm3-q8',
        moduleId: 'm3',
        question: 'Where do dispatchers verify whether a carrier or broker has active federal operating authority and check their safety/inspection history for free?',
        options: ['Instagram', 'FMCSA SAFER System (safer.fmcsa.dot.gov)', 'Google Maps', 'LinkedIn'],
        correctIndex: 1,
        explanation: 'FMCSA SAFER (safer.fmcsa.dot.gov) is the official US government database for verifying USDOT/MC authority status, address, phone number, fleet size, and inspections.',
      },
    ],
  },

  // =========================================================================
  // MODULE 4 — EMERALD GREEN (#10B981)
  // =========================================================================
  {
    id: 'm4',
    number: 4,
    shortTitle: 'Geography & Markets',
    title: 'US Freight Geography, Lanes, Seasons & Market Economics',
    subtitle: 'Master US freight regions, spot dead-zone traps before booking, ride seasonal produce & Q4 peaks, and price tolls and mountain grades like a veteran.',
    estimatedTime: '45 min',
    heroImage: './images/m4-corridors.jpg',
    heroCaption: 'Major US Interstate Freight Corridors, Regional Hubs, and High-Yield Markets',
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
      'Identify Headhaul hubs vs. profit-killing Dead Zones instantly',
      'Time seasonal produce, construction, and Q4 retail rate surges',
      'Price Northeast tolls, NYC congestion, and mountain fuel/chain penalties',
    ],
    lessons: [
      {
        id: 'm4-l1',
        title: '4.1 US Freight Regions, Headhauls & Dead-Zone Traps',
        duration: '20 min',
        summary: 'A $3.20/mi load into a dead zone can make LESS weekly profit than a $2.45/mi load into a strong hub. Always think TWO loads ahead!',
        keyTakeaways: [
          'NEVER evaluate a load in isolation—always check the outbound Load-to-Truck Ratio (LTR) of the DESTINATION city BEFORE booking!',
          'The Midwest–Southeast "Golden Freight Corridor" (IL, IN, OH, KY, TN, GA, NC) delivers the most consistent year-round reloads.',
          'Dead zones (FL, CO, ME, MT, ID off-season) require a high inbound rate that covers the weak outbound exit.',
        ],
        sections: [
          {
            heading: 'Interactive US Freight Market Map & Seasonal Rate Waves',
            paragraphs: [
              'Click through the 6 major US freight regions below to inspect Load-to-Truck Ratios, top hubs, commodities, and dispatcher tactics—then study the 12-month seasonal spot rate chart.',
            ],
            labId: 'us-market-map',
          },
          {
            heading: 'Real Math: Why the "$3.20/mi Into Miami" Trap Loses Money',
            callout: {
              variant: 'example',
              title: 'Two-Load Comparison (2,000 Miles Total)',
              body: 'Option A (Trap): Atlanta → Miami (660 mi @ $3.20 = $2,112) + Miami → Atlanta backhaul (660 mi @ $1.25 = $825). Round-trip total = $2,937 for 1,320 mi ($2.22/mi avg!).\nOption B (Pro Hub-to-Hub): Atlanta → Indianapolis (535 mi @ $2.65 = $1,418) + Indianapolis → Atlanta (535 mi @ $2.85 = $1,525). Round-trip total = $2,943 in 250 FEWER miles ($2.75/mi avg = +$0.53/mi higher profit AND saves $160 in diesel!)',
            },
          },
        ],
      },
      {
        id: 'm4-l2',
        title: '4.2 Seasonal Calendar, Roadcheck Week & Spot vs. Contract',
        duration: '15 min',
        summary: 'Freight rates are not static—they move in predictable seasonal waves every single year. Knowing the calendar tells you when to push rates aggressively.',
        keyTakeaways: [
          'Q1 (Jan–Mar) is the slowest freight quarter—focus on broker relationships, short-hauls, and tight deadhead.',
          'May–June brings Produce Season (FL, GA, CA, TX) + CVSA International Roadcheck Week (rates spike 15%–30% as thousands of trucks park!).',
          'Q4 (Oct–Dec) drives peak retail/e-commerce Dry Van & Reefer surges—especially the 2 weeks before Thanksgiving and Christmas.',
        ],
        sections: [
          {
            heading: 'The US Freight Seasonal Playbook',
            table: {
              headers: ['Season / Event', 'Months', 'Hottest Equipment', 'Dispatcher Profit Strategy'],
              rows: [
                ['Q1 Post-Holiday Slump', 'Jan – Mid Mar', 'Contract / Dedicated', 'Keep deadhead <50 mi, favor short-haul hubs, avoid dead zones strictly.'],
                ['Spring Construction & Produce Kickoff', 'Late Mar – Apr', 'Flatbed & Reefer (FL/TX)', 'Move flatbeds to Southeast/Midwest lumber & steel; send reefers to South FL & Laredo TX.'],
                ['Peak Produce + Roadcheck Week', 'May – Jun', 'Reefer, Flatbed & Van', 'HIGHEST leverage of spring! Push rates +20% during CVSA 72-hr Roadcheck (mid-May) & Memorial Day/July 4th.'],
                ['Back-to-School & Fall Harvest', 'Aug – Sep', 'Dry Van & Reefer (PNW/ID)', 'Northwest apples/potatoes wake up WA/ID; Midwest & West Coast retail ramps up.'],
                ['Q4 Peak Retail Holiday Surge', 'Oct – Dec', 'Dry Van, Reefer & Power Only', 'Maximum rates of the year! Charge holiday/weekend premiums and book repeat brokers early.'],
              ],
            },
          },
        ],
      },
      {
        id: 'm4-l3',
        title: '4.3 Tolls, Mountains, Winter Chain Laws & Fuel-Burn Math',
        duration: '10 min',
        summary: 'A 700-mile run across flat Indiana costs far less than a 700-mile run over the Colorado Rockies or through New Jersey tolls. Price terrain and tolls into every quote!',
        keyTakeaways: [
          'Northeast tolls (PA Turnpike I-76, NJ Turnpike, NY Thruway I-90, George Washington Bridge) can easily add $150–$280 on ONE load!',
          'Heavy mountain pulls (I-70 Colorado, I-80 Donner Pass CA, I-84 Cabbage Hill OR, I-40/I-26 Blue Ridge) slash truck MPG from 7.2 down to 4.8–5.5 mpg.',
          'Always ask drivers in winter (Oct–Apr) whether they carry tire chains before sending them through CO, WY, UT, WA, OR, or CA mountains.',
        ],
        sections: [
          {
            heading: 'High-Cost Corridors Where You MUST Quote Higher',
            bullets: [
              {
                label: 'New York City 5 Boroughs & Long Island',
                detail: 'GW Bridge + Cross Bronx traffic + tight docks + zero truck parking. Add $300–$500 NYC surcharge (and confirm your driver even goes to NYC—many refuse!).',
              },
              {
                label: 'Pennsylvania Turnpike (I-76) & Ohio/Indiana Toll Roads',
                detail: 'Crossing PA on I-76 alone costs ~$140–$200+ for a 5-axle semi without E-ZPass (I-80 across northern PA is toll-free!).',
              },
              {
                label: 'Rocky Mountains (I-70 West of Denver) & Donner Pass (I-80 CA)',
                detail: 'Mandatory chain laws from Sept/Oct through May. Heavy 42k lb loads crawl at 25 mph uphill and risk multi-hour highway closures.',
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
        question: 'Before booking a high-paying load into a city you rarely run, what is the FIRST market metric you should check on DAT?',
        options: [
          'Local restaurant ratings',
          'The destination city’s outbound Load-to-Truck Ratio (LTR) and outbound RateView average',
          'The shipper’s stock price',
          'Whether the city has a football team',
        ],
        correctIndex: 1,
        explanation: 'Always check outbound demand at the DESTINATION before accepting! A strong inbound rate into a dead zone can trap your truck and ruin weekly RPM.',
      },
      {
        id: 'm4-q2',
        moduleId: 'm4',
        question: 'Which US region is widely known as a classic year-round "Dead Zone" for outbound Dry Van freight (except brief spring produce peaks)?',
        options: ['Chicago, IL', 'Atlanta, GA', 'South Florida (Miami/Ft. Lauderdale)', 'Columbus, OH'],
        correctIndex: 2,
        explanation: 'Florida is a heavy consumer state with massive inbound freight and very little dry manufacturing outbound—outbound dry van rates frequently drop to $1.10–$1.50/mi.',
      },
      {
        id: 'm4-q3',
        moduleId: 'm4',
        question: 'During which annual 72-hour May enforcement event do spot freight rates typically spike 15%–30% nationwide?',
        options: ['Super Bowl Week', 'CVSA International Roadcheck Week', 'Tax Day', 'Black Friday'],
        correctIndex: 1,
        explanation: 'During CVSA International Roadcheck Week (mid-May), thousands of carriers park their trucks to avoid roadside inspections, tightening capacity and driving spot rates up sharply!',
      },
      {
        id: 'm4-q4',
        moduleId: 'm4',
        question: 'Why must a dispatcher quote $200–$400 higher on a load going into Newark, NJ / NYC compared to the same mileage going into Indianapolis, IN?',
        options: [
          'Diesel is illegal in New Jersey',
          'Massive bridge/turnpike tolls ($150–$250+), heavy congestion delays, scarce parking, and weaker outbound rates',
          'Trucks have to drive in reverse',
          'Brokers don’t use Rate Cons in the Northeast',
        ],
        correctIndex: 1,
        explanation: 'Northeast loads carry huge hidden costs: PA/NJ/NY tolls (GW Bridge alone is $100+), intense traffic that burns HOS clocks, and tough outbound pricing.',
      },
      {
        id: 'm4-q5',
        moduleId: 'm4',
        question: 'What special operating rules must you factor in when dispatching a truck into California?',
        options: [
          'CARB emissions compliance, 55 mph truck speed limit (slower transit!), and 40-ft kingpin-to-rear-axle bridge law',
          'Trucks can weigh 100,000 lbs without permits',
          'ELDs are not required in California',
          'Zero tolls and 80 mph truck speed limits',
        ],
        correctIndex: 0,
        explanation: 'California strictly enforces CARB truck age/emissions rules, a 55 mph statewide truck speed limit (reducing daily miles!), and a 40-ft kingpin law.',
      },
      {
        id: 'm4-q6',
        moduleId: 'm4',
        question: 'How does sending a heavy 43,000 lb load over steep mountain grades like I-70 Colorado affect load profitability?',
        options: [
          'It improves fuel economy',
          'It severely cuts MPG (higher fuel cost), slows transit speed (more HOS used), and adds winter chain-law delay risk',
          'It has zero impact on operating costs',
          'It eliminates the need for a 30-minute break',
        ],
        correctIndex: 1,
        explanation: 'Heavy mountain pulls can drop MPG from 7.0 to ~5.0 (adding $100+ in extra fuel), slow average speed, and trigger winter chain requirements—always price that into your quote!',
      },
    ],
  },
];
