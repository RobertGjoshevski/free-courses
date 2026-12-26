import { CheatSheet } from '../../types/course';

export const CHEAT_SHEETS_MK: CheatSheet[] = [
  {
    id: 'tia-shortcuts',
    title: 'TIA Portal кратенки на тастатура и брза навигација',
    subtitle: 'Движете се низ огромни фабрички проекти со 500+ блокови 5× побрзо без бесконечно барање со глувчето.',
    colorHex: '#0EA5E9',
    badge: 'Брзина и навигација',
    sections: [
      {
        heading: 'Најважни дневни кратенки (научете ги први)',
        items: [
          'F11 — Отвора Cross-Reference за селектираниот таг, I/O адреса, DB поле или блок (алатка #1 за дефекти!).',
          'Ctrl + Shift + G — Go To Definition: скокнете директно од таг или FB повик до местото каде е деклариран.',
          'Shift + F2 / Shift + F3 — Вметнува Normally Open (NO) / Normally Closed (NC) контакт во LAD.',
          'Shift + F7 — Вметнува излезен калем —( )— во LAD; Shift + F5 отвора празен Box (TON, MOVE, FC/FB).',
          'Ctrl + K — Go Online со избраниот CPU; Ctrl + M — Веднаш Go Offline.',
          'Ctrl + L — Download на софтверски промени во PLC (секогаш внимателно проверете го Load Preview!).',
          'Ctrl + Shift + B — Compile на софтвер (само измени); секогаш компајлирајте чисто пред Download.',
          'F4 — Отвора/затвора долниот Inspector Window (Properties, Info, Diagnostics, Cross-references).',
        ],
      },
      {
        heading: 'Професионални трикови за навигација и Monitor',
        items: [
          'Ctrl + 1 / Ctrl + 2 / Ctrl + 3 — Вклучете/исклучете Project Tree, Inspector и Task Card за целосен екран LAD/SCL.',
          'Ctrl + Alt + F — Глобално пребарување низ проектот (наоѓа текст во коментари, SCL код, HMI екрани и аларми).',
          'Десен клик на FB повик → "Open and monitor" — Автоматски го заклучува Call Environment на ТОЧНО таа Instance DB!',
          'Двоен клик на која било Compile грешка во Info табот ве носи директно на проблематичната линија.',
        ],
        codeBlock: `БРЗ ТЕК НА ТРАГАЊЕ (30-СЕКУНДНА ДИЈАГНОСТИКА):
1. Кликнете на запрениот излез / HMI аларм -->  Притиснете [F11] (Cross-Reference)
2. Филтрирајте Access = "Write"            -->  Двоен клик на единствениот Write
3. Вклучете "Monitor On" (очила икона)     -->  Најдете го првиот испрекинат син (FALSE) услов
4. Кликнете на тој FALSE таг               -->  Повторно [F11] до вистинскиот сензор!`,
      },
    ],
  },
  {
    id: 'dev-to-tia-map',
    title: 'C / C++ / Python / Arduino → Siemens TIA Portal мапа',
    subtitle: 'Брз ментален превод за софтверски и embedded програмери кои влегуваат во фабричка автоматизација.',
    colorHex: '#8B5CF6',
    badge: 'Мост за програмери',
    sections: [
      {
        heading: 'Превод на архитектура и концепти',
        items: [
          'main() / Arduino loop()  →  OB1 (Main): ОС го повикува циклично засекогаш; НИКОГАШ блокирачки delay() или бесконечен while()!',
          'Arduino setup()  →  OB100 (Startup OB): се извршува точно еднаш при премин STOP → RUN.',
          'Hardware Timer ISR  →  OB30 (Cyclic Interrupt): детерминистички прекин на фиксно време (пр. 100 ms за PID).',
          'Pure / Static функција  →  FC (Function): логика без меморија, локалните Temp променливи исчезнуваат секој циклус.',
          'Class + Object Instance  →  FB (Function Block) + Instance DB (iDB): код + трајни Static променливи.',
          'C struct / TypeScript interface  →  UDT (PLC Data Type): дефинирајте еднаш, користете во DB, FB и HMI Faceplates.',
          'Глобална состојба (Singleton)  →  Global DB (Data Block) со Optimized Block Access.',
          'digitalRead() / digitalWrite()  →  Process Image тагови %I0.0 / %Q0.0 (чисто ажурирани еднаш по циклус!).',
        ],
      },
      {
        heading: 'SCL синтакса потсетник (наспроти C / Python)',
        items: [
          'Доделување е := (не =), споредба за еднаквост е = (не ==), различно е <> (не !=).',
          'Логички оператори се AND, OR, NOT, XOR; секоја наредба завршува со точка-запирка (;).',
          'Никогаш не блокирајте со sleep() — користете неблокирачки IEC TON тајмери во CASE машина на состојби.',
        ],
        codeBlock: `// Неблокирачка SCL машина на состојби (замена за delay() од C/Arduino)
#tFillTimer(IN := (#statState = 20), PT := T#5s);

CASE #statState OF
  0:  // IDLE (МИРУВАЊЕ)
      #qValveOpen := FALSE;
      IF #iStart AND NOT #iFault THEN
          #statState := 10;
      END_IF;

  10: // ПРОВЕРКА НА НИВО ВО РЕЗЕРВОАР
      IF #iLevelSensor THEN
          #statState := 20;
      END_IF;

  20: // ПОЛНЕЊЕ 5 СЕКУНДИ (НЕБЛОКИРАЧКИ!)
      #qValveOpen := TRUE;
      IF #tFillTimer.Q THEN
          #qValveOpen := FALSE;
          #statState := 0;
      END_IF;
END_CASE;`,
      },
    ],
  },
  {
    id: 'addressing-datatypes',
    title: 'Siemens адресирање, мемориски зони и типови податоци',
    subtitle: 'Брзо декодирање на %I, %Q, %M, DB адреси, преклопување на бајти/зборови и S7-1500 типови.',
    colorHex: '#6366F1',
    badge: 'Меморија и типови',
    sections: [
      {
        heading: 'Мемориски префикси и опасност од преклопување',
        items: [
          '%I (Input Process Image) / %Q (Output Process Image) — Физички I/O; додајте :P (%IW64:P) за моментално периферно читање.',
          '%M (Bit Memory / Merker) — Постара глобална меморија; внимавајте на преклопувања! Претпочитајте Optimized DB.',
          'Букви за големина: X или без буква = Bit (1b), B = Byte (8b), W = Word (16b), D = Double Word (32b).',
          'ЗАМКА ЗА ПРЕКЛОПУВАЊЕ: %MD10 ги зафаќа бајтите 10, 11, 12 И 13 — се судира со %MW10, %MW12, %MB10..%MB13 и %M10.0..%M13.7!',
        ],
      },
      {
        heading: 'Клучни TIA Portal типови на податоци',
        items: [
          'BOOL (1 бит): TRUE / FALSE — сензори, калеми, знаменца.',
          'BYTE (8b) / WORD (16b) / DWORD (32b): Бит-маски, SINAMICS STW1/ZSW1 статусни зборови (hex: 16#047F).',
          'INT (16-битен со знак, -32768..32767): Аналогни сурови вредности (0–27648), мали броеви на чекори.',
          'DINT (32-битен со знак, ±2.14B): Производни бројачи по смена, импулси од енкодер, вкупни количини.',
          'REAL (32-битен float) / LREAL (64-битен float): Скалирани bar, °C, RPM, PID математика (не користете REAL за големи бројачи!).',
          'TIME (32-битни ms, пр. T#2s500ms) / STRING[n] (макс 254 знаци; без должина зафаќа цели 256 бајти!).',
        ],
        codeBlock: `ШЕМА НА ПРЕКЛОПУВАЊЕ (ЗОШТО DB Е ПОДОБАР ОД M-МЕМОРИЈА):
  %MD10  = [ %MB10  |  %MB11  |  %MB12  |  %MB13  ]
  %MW10  = [ %MB10  |  %MB11  ]
  %MW12  =                    [ %MB12  |  %MB13  ]
  %MB10  = [ %M10.7 %M10.6 %M10.5 %M10.4 %M10.3 %M10.2 %M10.1 %M10.0 ]

ДОБРА ПРАКТИКА НА АДРЕСИРАЊЕ:
  Физички I/O   : "i_Conveyor1_JamSensor"   (%I4.2)
  Внатрешни DB  : "DB_Line1".Conveyor[1].SpeedSetpoint  (Optimized DB — нула преклопување!)`,
      },
    ],
  },
  {
    id: 'safe-online-download',
    title: 'Безбеден Online Download и DB Snapshot протокол без застој',
    subtitle: 'Поминете ги овие 7 чекори ПРЕД да кликнете Load на активен фабрички PLC — спречете стопирање и бришење рецепти.',
    colorHex: '#10B981',
    badge: 'Без застој',
    sections: [
      {
        heading: 'Безбедносни порти и копии пред Download',
        items: [
          '1. ПРВО архива: Project → Archive → зачувајте .zap копија со датум ПРЕД да смените една линија код.',
          '2. Направете Offline/Online Compare: проверете сите блокови да се Зелени за да не пребришете туѓа неодамнешна измена.',
          '3. Координирајте со операторот: проверете во која состојба е машината (Мирува, Меѓу серии или Работи) и дали има влијание на Safety.',
          '4. Проверете Memory Reserve: ако додавате тагови во Optimized DB/FB, проверете дали "Download without reinitialization" има доволно бајти.',
          '5. Направете DB Snapshot: ако Reinitialization НЕ може да се избегне, прво кликнете "Snapshot of actual values" → "Copy snapshots to start values"!',
        ],
      },
      {
        heading: 'Црвени знаменца во Load Preview (НИКОГАШ не кликнувајте на слепо!)',
        items: [
          'СТОП ЗНАК 1 — "Stop modules" / "Stop all": Хардверска измена или Safety F-Program измена ЌЕ го запре CPU и производството!',
          'СТОП ЗНАК 2 — "Reinitialize" на активен Data Block: Потврдете дека сте зачувале Snapshot во Start Values или одложете до безбеден стоп.',
          'ЗЕЛЕНО СВЕТЛО — "Consistent download" со Action = "Continue" / "No action" на CPU значи чист Download без застој на линијата.',
        ],
        codeBlock: `ЧЕКЛИСТА ПРЕД DOWNLOAD (ИСПЕЧАТЕТЕ И ЗАЛЕПЕТЕ НА ЛАПТОП):
[ ] 1. Зачувана .zap архива пред измена? (пр. Line2_2026-04-12_Before.zap18)
[ ] 2. Offline/Online Compare 100% Зелен пред уредување?
[ ] 3. Нема Safety (жолти F-блокови) или HW Config измена додека машината работи?
[ ] 4. Направен DB Snapshot и копиран во Start Values (ако е сменета DB структура)?
[ ] 5. Компајлирано со 0 Errors и проверени сите Warnings?
[ ] 6. Проверен СЕКОЈ ред во Load Preview (БЕЗ неочекуван STOP или Reinit)?
[ ] 7. Следена машината во живо по Load + зачувана Post-Change .zap архива?`,
      },
    ],
  },
  {
    id: 'machine-stopped-runbook',
    title: '10-чекорен фабрички Runbook: „Машината застана!“',
    subtitle: 'Останете смирени кога линијата ќе запре во 2 часот наутро — најдете ја вистинската причина за минути.',
    colorHex: '#F97316',
    badge: 'Фабрички водич',
    sections: [
      {
        heading: 'Чекори 1–5: Набљудувајте пред да го отворите лаптопот',
        items: [
          '1. Прашајте го операторот (30 сек): Што правеше машината? Запре среде циклус или не сака да тргне? Кој аларм се појави ПРВ?',
          '2. Проверете HMI Alarm History (не само активни аларми): ПРВИОТ аларм по време е обично коренот; останатите 12 се последици.',
          '3. Погледнете го орманот и CPU LED диодите: Дали RUN е зелена? Дали ERROR/BF е црвена? MAINT портокалова? Проверете 24V DC и осигурувачи.',
          '4. Проверете физичка безбедност и пневматика: Извлечен E-Stop? Затворени сигурносни врати? Манометар на 6 bar? Притиснат Safety Reset?',
          '5. Проверете LED на сензорите на терен: Погледнете ја диодата на самиот индуктивен/фото сензор и каналот на DI картичката пред да се сомневате во кодот.',
        ],
      },
      {
        heading: 'Чекори 6–10: Прецизна TIA Portal дијагностика',
        items: [
          '6. Вклучете Go Online (Ctrl+K) и ПРВО читајте Diagnostics Buffer: веднаш ќе видите пад на PROFINET станица, прекината жица или CPU грешка со точно време.',
          '7. Проверете Topology / Online & Diagnostics дрво: Има ли црвени клучеви на ET 200SP рекови, SINAMICS драјвови или IO-Link мастери?',
          '8. Трагајте наназад со F11 (Cross-Reference): Почнете од запрениот излез или HMI "Ready" бит → скокнете на Write калемот → вклучете Monitor.',
          '9. Заклучете Call Environment кај Multi-Instance FB: никогаш не читајте податоци од погрешна станица кај заеднички FB.',
          '10. Фатете повремени прекини со TIA Traces: ако грешката исчезнува пред да погледнете, поставете Trace со тригер на алармниот бит.',
        ],
        codeBlock: `ЗЛАТНО ПРАВИЛО ЗА ДИЈАГНОСТИКА:
90% од „PLC грешките“ на машина што вчера работела добро НЕ се грешки во кодот!
Секогаш проверувајте по овој точен редослед:
  1. Механика / Заглавен производ / Воздушен притисок / Поместен држач
  2. Теренски сензор / Прекината жица / Лабава клема / Изгорен 24V осигурувач
  3. Safety коло / E-Stop / Врата / Грешка на VFD регулатор
  4. PROFINET кабел / Свич / Device Name
  5. PLC логика (САМО ако имало неодамнешен Download или редок граничен случај!)`,
      },
    ],
  },
  {
    id: 'analog-scaling-faults',
    title: 'Аналогни кодови 0–27648 / 4–20mA и NORM_X / SCALE_X',
    subtitle: 'Брза табела за Siemens аналогни цели броеви плус готов SCL блок со заштита од прекината жица.',
    colorHex: '#06B6D4',
    badge: 'Аналогни сигнали',
    sections: [
      {
        heading: 'Референтна табела за Siemens 4–20mA / 0–10V сурови вредности',
        items: [
          '32767 (16#7FFF) — Overflow / Пречекорување (> 22.81 mA): Краток спој во јамката или сензорот е далеку над опсег.',
          '27649 до 32511 — Overshoot зона (20.00–22.81 mA): Сензорот е малку над номинални 100%; валидна зона за предупредување.',
          '27648 (16#6C00) — Номинални 100% Full Scale (20.0 mA или 10.0 V).',
          '13824 (16#3600) — Точно 50% средина на опсег (12.0 mA или 5.0 V).',
          '0 (16#0000) — Номинални 0% Zero Scale (4.0 mA или 0.0 V).',
          '-1 до -4864 — Undershoot зона (3.99 до 1.185 mA): Мало отстапување на нулата кај 4–20 mA сензор.',
          '-32768 (16#8000) или < -4864 — Underflow / WIRE BREAK (< 1.185 mA): Прекинат кабел, осигурувач или без 24V напојување!',
        ],
      },
      {
        heading: 'Фабрички безбеден SCL блок за скалирање (FC)',
        items: [
          'Секогаш проверете прекината жица (< -1000) и overflow (> 30000) ПРЕД да ја пратите вредноста во PID регулатор!',
          'При грешка на сензор, поставете безбедна резервна вредност за прекината жица да не го пушти грејачот на 100%.',
        ],
        codeBlock: `// FC_ScaleAnalog_4_20mA (SCL) — Готов фабрички стандард
#oWireBreak := (#iRawInt < -1000);       // < ~3.4 mA или -32768 underflow
#oOverflow  := (#iRawInt > 30000);       // > ~21.4 mA или +32767 overflow
#oFault     := #oWireBreak OR #oOverflow;

IF NOT #oFault THEN
    #tNorm := NORM_X(MIN := 0, VALUE := #iRawInt, MAX := 27648);
    #oScaledValue := SCALE_X(MIN := #iEngMin, VALUE := #tNorm, MAX := #iEngMax);
ELSE
    #oScaledValue := #iSafeFallback;     // Спречи дива PID/вентил реакција!
END_IF;`,
      },
    ],
  },
  {
    id: 'diagnostics-led-decoder',
    title: 'Декодер за Diagnostics Buffer и CPU / PROFINET LED диоди',
    subtitle: 'Прочитајте ги предните LED индикатори на S7-1500 / S7-1200 / ET 200SP и најчестите грешки за секунди.',
    colorHex: '#EAB308',
    badge: 'Дијагностика',
    sections: [
      {
        heading: 'Матрица на предни LED индикатори кај S7-1500 / S7-1200',
        items: [
          'RUN/STOP постојано зелена — CPU нормално го извршува OB1. Постојано жолта — CPU е во STOP (излезите се исклучени!).',
          'RUN/STOP трепка зелено/жолто — CPU се стартува (OB100) или тече ажурирање на фирмвер.',
          'ERROR (SF) трепка црвено — Активна хардверска, PROFINET, I/O модулска или програмска/OB грешка. Отворете Diagnostics Buffer!',
          'MAINT постојано портокалова — Активен Force Table, прекинат MRP прстен, предупредување за мемориска картичка или сервис.',
          'BF (Bus Fault) трепка црвено — Изгубена PROFINET комуникација (погрешно Device Name, откачен кабел, без напојување ET 200SP).',
          'ET 200SP канална LED црвена — Краток спој кон маса, прекината жица или недостига 24V L+ напојување на базата.',
        ],
      },
      {
        heading: 'Топ 5 пораки во Diagnostics Buffer и брзи решенија',
        items: [
          '"IO device failure / Station return failed" → Проверете 24V на далечинскиот рек, Ethernet кабел, свич порт и PROFINET Device Name преку DCP.',
          '"Temporary CPU error: Area length error in FB/FC" → Индекс надвор од граници на низа (пр. Valve[25] во Array[1..24])! Проверете граници во SCL.',
          '"Maximum cycle time exceeded" → Бесконечна WHILE/REPEAT јамка или премногу вгнездени повици го активирале Watchdog Timer.',
          '"Hardware component not available due to type mismatch" → MLFB бројот или фирмверот на резервната картичка не се совпаѓа со Device Configuration.',
          '"Safety program: F-I/O passivated" → Отстранете го теренскиот дефект/жица, па дајте импулс на ACK_GL / ACK_REI за реинтеграција.',
        ],
        codeBlock: `БРЗА ПРОЦЕДУРА ЗА ЗАМЕНА НА PROFINET УРЕД (НОВ ET 200SP / ДРАЈВ):
1. Проверете точен MLFB број и поврзете Ethernet + 24V DC.
2. TIA Portal -> Online Access -> Изберете PC Ethernet картичка -> Update accessible devices.
3. Кликнете "Flash LED" на новиот уред за потврда дека е точно физичкиот модул!
4. Online & Diagnostics -> Functions -> Assign PROFINET device name (точно совпаѓање!).
5. Потврдете дека црвената CPU ERROR / BF диода се гаси и има зелена штикла во Topology.`,
      },
    ],
  },
  {
    id: 'safety-drive-gmp',
    title: 'Safety F-PLC (PROFIsafe), SINAMICS 047E→047F и GMP чеклиста',
    subtitle: 'Критичен индустриски потсетник за Fail-Safe ресет, управување фреквентни регулатори и валидирани измени.',
    colorHex: '#EF4444',
    badge: 'Безбедност и GMP',
    sections: [
      {
        heading: 'SINAMICS G120 / S120 Telegram 1 (STW1) брз преглед',
        items: [
          '16#047E (0000 0100 0111 1110) — Подготвен / Enabled (Бит 10 PLC Control = 1, OFF2 = 1, OFF3 = 1, Бит 0 ON = 0).',
          '16#047F (0000 0100 0111 1111) — RUN команда! Драјвот бара 0→1 растечки раб на Бит 0 (047E → 047F) за да тргне.',
          '16#04FE — Импулс за ресет на грешка (Бит 7 = 1) откако ќе се отстрани причината за испад.',
          'Збор за зададена брзина (NSOLL_A): 0 до 16384 (16#4000) се мапира линеарно на 0%–100% од референтната брзина (p2000).',
        ],
      },
      {
        heading: 'Safety F-PLC и GMP / 21 CFR Part 11 дисциплина',
        items: [
          '1oo2 двоканална безбедност: Двата NC контакти мора да се отворат/затворат во рамки на discrepancy времето; еден заварен контакт безбедно блокира рестарт.',
          'Враќање од пасивација: Физички отстранете го дефектот на E-Stop/врата/жица → проверете исправни F-DI битови → притиснете Safety Reset кон ACK_GL (ACK_REI).',
          'НИКОГАШ не менувајте жолти Safety F-блокови без формална проценка на ризик, проверка на Safety Signature и целосно запрена машина.',
          'GMP Change Control: Одобрен тикет + .zap пред измена + Offline/Online Compare + Документиран IQ/OQ тест + QA потпис + .zap по измена.',
        ],
        codeBlock: `// Минимална SINAMICS Telegram 1 Control Word (STW1) секвенца во SCL
IF #iResetFault THEN
    #qSTW1 := 16#04FE;               // Бит 7 = Fault Acknowledge (Ресет грешка)
ELSIF #iEnable AND #iRunCmd AND NOT #iDriveFault THEN
    #qSTW1 := 16#047F;               // Бит 0 = ON (по 047E состојба на подготвеност!)
    #qSpeedRaw := REAL_TO_INT((#iTargetHz / 50.0) * 16384.0);
ELSE
    #qSTW1 := 16#047E;               // Подготвен / Стоп (Бит 10 PLC Control ON)
    #qSpeedRaw := 0;
END_IF;`,
      },
    ],
  },
];
