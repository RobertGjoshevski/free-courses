import { CheatSheet } from '../../types/course';

export const CHEAT_SHEETS_MK: CheatSheet[] = [
  {
    id: 'rate-con-checklist',
    title: 'Ревизија на Rate Confirmation во 15 точки (Red-Flag Audit)',
    subtitle: 'Провери ја секоја точка ПРЕД да потпишеш и да го вратиш документот кај брокерот.',
    colorHex: '#8B5CF6',
    badge: 'Дневни операции',
    sections: [
      {
        heading: 'Проверка на идентитет, цена и услови за исплата',
        items: [
          'Правното име на брокерот и MC# се совпаѓаат со FMCSA SAFER и со кредитното одобрение од Factoring.',
          'Вкупната договорена цена се совпаѓа до цент со она што си го договорил на телефон/email (вклучувајќи Tarp и Extra Stop надоместоци).',
          'MC#, USDOT# и името на компанијата на превозникот се напишани без грешка.',
          'Условите за исплата (Net 30, QuickPay %) и email адресата за фактурирање се јасно наведени.',
        ],
      },
      {
        heading: 'Детали за турата и оперативни замки',
        items: [
          'Точни адреси за товарење и истовар (провери ги на Google Maps Satellite дали има пристап за камион!).',
          'Вид на стока и точна тежина (внимавај на сè над 44,000 lbs за Dry Van или 42,500 lbs за Reefer).',
          'Температура и режим за Reefer (Continuous наспроти Start-Stop) + барање за претходно ладење (precooling).',
          'Фиксен термин (Strict Appointment) наспроти FCFS — потврди дека HOS часовите на возачот легално ги стигнуваат ДВАТА термина.',
          'Нема скриен „Driver Assist / Driver Unload“, освен ако не е експлицитно доплатен.',
        ],
      },
      {
        heading: 'Казни и заштита за Accessorials',
        items: [
          'Јасно напишана политика за Detention (пр. $50–$75/час по 2 часа гратис, со потпишани времиња на влез/излез на BOL).',
          'Наведени услови за Layover ($250–$400/ден) и TONU ($150–$250).',
          'Правила за рефундација на Lumper (EFS/Comchek код или рефундација со приложена сметка).',
          'Клаузули за казни при MacroPoint / ELD tracking (казни од $150–$250 ако не се прифати навреме!).',
          'Ограничување на казните за доцнење — прецртај ги или реагирај на апсурдни замки од типот „$500/час казна за доцнење“.',
          'Внимавај на „Blind Shipment“ или различни имиња на Shipper/Broker (силен знак за Double Brokering!).',
        ],
      },
    ],
  },
  {
    id: 'broker-scripts',
    title: 'Готови скрипти за преговарање со брокери (збор по збор)',
    subtitle: 'Проверени телефонски и email скрипти што носат $150–$500+ повеќе по тура.',
    colorHex: '#EAB308',
    badge: 'Поголема заработка',
    sections: [
      {
        heading: '1. Отворање повик со авторитет',
        items: [
          'Звучи смирено, подготвено и зафатено — никогаш очајно.',
          'Имај ги запишани MC#, локацијата на возачот, кога е празен и целната цена ПРЕД да завртиш.',
        ],
        codeBlock: `"Hi [Name], this is [Your Name] calling from [Carrier Name], MC# 123456.
I’m calling about your [Origin] to [Destination] posting for [Date].
Before we talk rate, can you give me the exact weight, commodity, and pickup/delivery times?"`,
      },
      {
        heading: '2. Поставување „сидро“ (Anchor) и скала на контрапонуда',
        items: [
          'НИКОГАШ не ја прифаќај првата бројка. Брокерите обично чуваат 10%–25% маржа во резерва.',
          'Почни 15%–25% НАД твојата реална целна цена со конкретни аргументи (тежина, Deadhead, слаб излезен пазар, петочен притисок).',
        ],
        codeBlock: `Broker: "I’ve got $1,800 on it."
You: "I appreciate that, [Name]. Look, my driver is empty right now 35 miles away, clean safety record, ready to roll immediately and accept MacroPoint. That load is 43,000 lbs going into a tough outbound market with heavy tolls. To make the round-trip math work for my truck, I need $2,250."
Broker: "Whoa, I can’t get close to $2,250. Best I can do is $1,950."
You: "I hear you — let’s meet in the middle and get this off your desk right now. Send it over at $2,100 and my driver is heading to the shipper in 10 minutes."`,
      },
      {
        heading: '3. Брз email шаблон за понуда (Email Quote)',
        items: [
          'Насловот (Subject) нека биде прегледен на прв поглед: Рута + Опрема + Датум + MC#.',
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
    title: 'FMCSA Hours of Service (HOS) — брз потсетник',
    subtitle: 'Држи го секој возач 100% легален и спасувај тесни тури со Split Sleeper.',
    colorHex: '#EF4444',
    badge: 'Регулатива',
    sections: [
      {
        heading: '5-те основни HOS правила за товарни возила',
        items: [
          '11-часовен лимит за возење: Максимум 11 часа возење по 10 последователни часа одмор (Off-Duty).',
          '14-часовен работен прозорец (On-Duty): Не смее да се вози по 14-тиот час од почетокот на смената (паузите НЕ го стопираат 14-часовниот часовник, освен со Split Sleeper).',
          'Пауза од 30 минути: Задолжителна по 8 кумулативни часа ВОЗЕЊЕ (може да биде Off-Duty, Sleeper или On-Duty Not Driving).',
          'Циклус од 60/70 часа: Максимум 60 часа во 7 дена или 70 часа во 8 дена (повеќето OTR флоти работат на 70 часа / 8 дена).',
          '34-часовен рестарт: 34 последователни часа Off-Duty/Sleeper го враќаат циклусот од 60/70 часа на нула.',
        ],
      },
      {
        heading: 'Правила за Split Sleeper Berth (7/3 или 8/2)',
        items: [
          'Подели го задолжителниот 10-часовен одмор на ДВА квалификувани дела: најмалку 7 часа во Sleeper Berth + најмалку 2 часа (Off-Duty или Sleeper), вкупно минимум 10 часа (пр. 7/3 или 8/2).',
          'ГЛАВНА ПРЕДНОСТ: Ниту еден од двата квалификувани периоди не се брои во 14-часовниот прозорец!',
          'Практичен пример: Возачот чека 3 часа кај спор Shipper во Sleeper/Off-Duty → подоцна зема 7 часа во Sleeper → си ги враќа неискористените саати за возење и 14-часовната смена за да стигне легално на истовар.',
        ],
      },
    ],
  },
  {
    id: 'carrier-onboarding',
    title: 'Чек-листа за 30-минутен Carrier Onboarding пакет',
    subtitle: 'Собери ги овие 8 документи еднаш и букирај со секој брокер за помалку од 3 минути.',
    colorHex: '#D97706',
    badge: 'Независен диспечер и агенција',
    sections: [
      {
        heading: 'Задолжителна папка со документи на превозникот',
        items: [
          '1. Потпишан Dispatch-Carrier Agreement + Limited Power of Attorney (POA).',
          '2. MC Authority Letter (FMCSA сертификат за оперативна лиценца).',
          '3. Пополнет и потпишан W-9 формулар.',
          '4. Certificate of Insurance (COI) со $1M Auto Liability и $100k+ Cargo + email контакт од агентот за осигурување.',
          '5. Notice of Assignment (NOA) од Factoring компанијата (или Voided Check за директен ACH трансфер).',
          '6. Предна и задна страна од CDL дозволата и Medical Card на возачот (чувај ги строго доверливо, сподели само кога е неопходно).',
          '7. Листа со спецификации на опремата (Truck #, Trailer #, димензии, каиши/церади/liftgate, ELD провајдер).',
          '8. Профил со преференци на возачот (матичен град, колку дена останува на пат, минимален RPM, држави што ги избегнува како NYC/CA, посакувани стоки).',
        ],
      },
    ],
  },
  {
    id: 'accessorial-rates',
    title: 'Стандардни US пазарни цени за Accessorials',
    subtitle: 'Никогаш не оставај пари на маса — знај точно колку да побараш.',
    colorHex: '#10B981',
    badge: 'Поврат на профит',
    sections: [
      {
        heading: 'Вообичаени договорени Accessorial надоместоци (2025–2026)',
        items: [
          'Detention: $50–$75/час по 2 часа гратис (за Reefer често $65–$85/час; обавезно извести го брокерот на 1 час и 45 минути!).',
          'Layover: $250–$350/ден (Dry Van), $350–$450/ден (Reefer/Flatbed).',
          'TONU (Truck Order Not Used): $150–$250 (повеќе ако веќе е извозен долг Deadhead).',
          'Extra Pick / Extra Drop: $75–$150 по дополнителна станица (плус вонредни милји).',
          'Flatbed Tarping: $75–$150 (4ft/6ft церади) или $150–$200 (8ft целосни церади).',
          'TWIC / Пристанишен влез / Hazmat: $100–$300 премиум по тура.',
          'Driver Assist / Tailgate: $100–$200+ (секогаш потврди пред букирање!).',
          'NYC 5-Boroughs / Long Island патарини и метеж премиум: $250–$450 дополнително.',
        ],
      },
    ],
  },
  {
    id: 'hiring-outreach',
    title: 'Вработување: Cold Outreach и моќни CV точки',
    subtitle: 'Издвој се од 95% од кандидатите кога аплицираш кај US превозници и диспечерски компании.',
    colorHex: '#EC4899',
    badge: 'Кариера и вработување',
    sections: [
      {
        heading: 'Силни CV точки (дури и без претходно платено искуство)',
        items: [
          'Обучен за целосен US freight dispatching процес со DAT One, Truckstop, AscendTMS и FMCSA SAFER кредитна и регулаторна проверка.',
          'Одлично познавање на FMCSA Hours of Service (11/14/70 и 7/3–8/2 Split Sleeper) планирање рути за одржување 98%+ навремена испорака без HOS прекршоци.',
          'Вешт во пресметка на True RPM, Cost-Per-Mile (CPM), минимизирање Deadhead, Tri-Haul планирање и наплата на Accessorials (Detention, Layover, TONU).',
          'Искусен во ревизија на Rate Confirmation, RMIS/Highway onboarding, MacroPoint tracking контрола и препознавање Double Brokering измами.',
        ],
      },
      {
        heading: 'Директен Cold Email до помали транспортни флоти (5–40 камиони)',
        items: [
          'Наоѓај помали превозници со сопствени камиони преку FMCSA SAFER / LinkedIn — 70% од вработувањата за диспечери се случуваат тука без јавен оглас.',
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
