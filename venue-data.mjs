// Verified commercial, capacity, AV, security and bar terms for all 9 Sangam Gala 2027 venue options.

export const VENUE_OPTIONS = [
  {
    id: 'greek',
    shortName: 'The Greek Club',
    name: 'The Greek Club',
    suburb: 'South Brisbane',
    space: 'Grand Ballroom',
    photo: 'assets/venue-greek.jpg',
    photoAlt: 'The Greek Club Grand Ballroom set for banquet dinner with dual drop-down screens',
    verdictTag: 'Top Value + Open Dates',
    verdictTone: 'good',
    dates: 'Fri 19, Sun 21, Fri 26, Sat 27 Nov 2027 available',
    minPax: null,
    capWithDF: 500,
    capWithDFNote: '500 w/ 6.09m × 5.00m parquetry dancefloor & 2 stage pcs (510 seats on plan)',
    capNoDF: 620,
    capNoDFNote: '620 w/o stage & DF (650 tables-only in brochure)',
    foodBasePP: 90,
    foodSummary: '$90 pp (Alt Drop)',
    foodDetail: 'Modern Australian 2-course alternate drop (or $90 pp Shared Greek Banquet).',
    bevPolicy: 'unconfirmed',
    bevBadge: 'Cash Bar Unconfirmed',
    bevDetail: 'Requested cash bar with no mandatory package; reply confirmed 4h Non-Alc ($30 pp) and House Alc ($55/3h, $65/4h, $75/5h) but did not confirm cash-bar-only in writing.',
    softPkg: { 3: null, 4: 30, 5: null, name: 'Non-Alcoholic Pkg (4h confirmed)' },
    alcPkg: { 3: 55, 4: 65, 5: 75, name: 'House Package' },
    minSpendText: '$20k wkdy / $25k wknd F&B',
    hirePolicyText: 'Room hire $0 once F&B minimum is met (includes 8-hr hire window incl. bump-in/out; extra hrs TBC).',
    calcNetHire: (fb, day) => Math.max(0, (day === 'wkdy' ? 20000 : 25000) - fb),
    securitySummary: '$90/h/guard (~$2.7k)',
    securityDetail: '$90/hr per guard, 1 guard per 100 guests, required 30 mins before & after (6 hrs total for 6–11pm).',
    calcSecurity: pax => {
      const guards = Math.ceil(pax / 100);
      return { total: guards * 6 * 90, label: `${guards} guards × 6h @ $90`, tbc: false };
    },
    avKnown: 0,
    avTbc: false,
    avSummary: '$0 basic (ext AV extra)',
    avDetail: 'Includes 2 drop-down screens/projectors, handheld mics, lectern, HDMI laptop, dancefloor & 2× (2.4m × 1.8m) stage pcs. External AV permitted/recommended for DJ & lighting.',
    pros: [
      'Best Nov 2027 availability: Fri 19, Sun 21, Fri 26 & Sat 27 Nov all currently open.',
      'Strong true capacity: 500 w/ 6.09m × 5.00m parquetry dancefloor & stage; 620–650 without dancefloor.',
      '$0 room hire once $25k weekend ($20k weekday) F&B min is met — easily cleared at 450–500 pax.',
      'Basic AV (dual screens, mics, lectern, DF, stage) included ($0); external AV allowed.',
      'Clear 4h drink tiers: Non-Alc $30 pp and House Alc $55 (3h) / $65 (4h) / $75 (5h).'
    ],
    cons: [
      'Cash bar requested via enquiry but not yet confirmed in writing.',
      '8-hour total hire cap includes bump-in & bump-out — extra hours quote TBC.',
      'In-house AV covers speeches/slides only; gala lighting & DJ rig require external AV budget.',
      'Mandatory security at $90/hr/guard (1:100 ratio with 30m buffer = $2,700 at 500 pax).'
    ],
    nextAction: 'Obtain written confirmation of cash bar (no mandatory pkg) and extra bump-in hour rate.'
  },
  {
    id: 'voco',
    shortName: 'voco Brisbane',
    name: 'voco Brisbane City Centre',
    suburb: 'North Quay CBD',
    space: 'Grand Chelsea Ballroom',
    photo: 'assets/venue-voco.jpg',
    photoAlt: 'voco Grand Chelsea Ballroom with violet ceiling lighting and dual screens',
    verdictTag: 'Cash Bar Confirmed',
    verdictTone: 'good',
    dates: 'Fri 19 Nov 2027 available (competing interest noted)',
    minPax: null,
    capWithDF: 450,
    capWithDFNote: '450 w/ 3m × 3m corner DF & stage (tight; Chelsea Lane 246m² foyer recommended for dancing)',
    capNoDF: 500,
    capNoDFNote: '500 banquet tables-only (pending final AV/staging)',
    foodBasePP: 84,
    foodSummary: '$84 pp (Alt Drop)',
    foodDetail: '2-course alternate drop $84 pp ($119 Gala Pkg bundles 2-course + 3h Owl bev + DF/stage/linen/vases).',
    bevPolicy: 'flexible',
    bevBadge: 'Cash / Tab Confirmed',
    bevDetail: 'Not compulsory — consumption tab transitioning to cash bar confirmed. Cheapest Alc (Owl): 3h $39 / 4h $46 / 5h $53 pp. No soft-drink pkg ($5/glass consumption).',
    softPkg: { 3: null, 4: null, 5: null, name: 'None in kit ($5/glass on consumption)' },
    alcPkg: { 3: 39, 4: 46, 5: 53, name: 'Owl Package' },
    minSpendText: '$23,000 F&B min',
    hirePolicyText: 'Shortfall under $23,000 F&B min charged as room hire. Up to 2h bump-in included; strict 12am bump-out.',
    calcNetHire: fb => Math.max(0, 23000 - fb),
    securitySummary: 'Not quoted (TBC)',
    securityDetail: 'Security guard requirement and hourly cost not mentioned or quoted yet.',
    calcSecurity: () => ({ total: 0, label: 'Not quoted (TBC)', tbc: true }),
    avKnown: 10316.35,
    avTbc: false,
    avSummary: '$10,316 inc GST',
    avDetail: 'Select AV quote $10,316.35 inc GST ($5,480 equip + $180 freight + $3,307.50 labour + $411 consumables + GST). Tailorable down if needed.',
    pros: [
      'No compulsory beverage package — written email confirms consumption tab & cash bar permitted.',
      'Lowest F&B minimum ($23,000) and sharp $84 pp 2-course food ($119 Gala pkg w/ 3h Owl).',
      'Cheapest alcohol package on shortlist (Owl 3h $39 / 4h $46 / 5h $53 pp).',
      'Full Select AV production already priced ($10,316.35 inc GST) and tailorable.'
    ],
    cons: [
      'Caps at 450 pax with a small 3m × 3m corner dancefloor (500 w/o DF — dancing suggested in 246m² foyer).',
      'No flat-rate soft-drink package ($5/glass on consumption).',
      'Fri 19 Nov 2027 has competing interest; max 2h bump-in included & strict 12am pack-down.',
      'Security guard requirements & whether guest cash-bar spend counts to $23k min are TBC.'
    ],
    nextAction: 'Confirm comfort with 450 pax / foyer dancefloor & request security guard pricing.'
  },
  {
    id: 'ricc',
    shortName: 'Royal ICC',
    name: 'Royal ICC (RNA)',
    suburb: 'Bowen Hills',
    space: 'Hall C (Hall B: 470 w/ DF)',
    photo: 'assets/venue-ricc.jpg',
    photoAlt: 'Royal ICC Hall C banquet room with ceiling truss and dual projection',
    verdictTag: 'Sat 20 Nov Held',
    verdictTone: 'warn',
    dates: 'Sat 20 Nov 2027 tentatively held (expiry 8 Dec 2026)',
    minPax: null,
    capWithDF: 710,
    capWithDFNote: '710 max banquet w/ stage & 9m × 5m dancefloor (Hall B: 470 w/ DF)',
    capNoDF: null,
    capNoDFNote: 'Not separately stated (710 Hall C banquet max)',
    foodBasePP: 84.50,
    foodSummary: '$73.50–$84.50+ pp (2026)',
    foodDetail: 'À la carte dishes (not fixed $99): Mains $41 Veg / $44 Chicken / $49 Fish or Lamb / $52–$72 Beef + $23 Dessert + $9.50 ($4.75/course) alt drop = $73.50–$84.50+ pp (2026; +5% 2027; +10% Sun). Limited South Asian fusion items (Barramundi w/ pakora & curry sauce $49, Veg curry $41, $14 Butter Chicken/Veg Curry bowls).',
    bevPolicy: 'flexible',
    bevBadge: 'Cash / 1h Champ Bar',
    bevDetail: 'No compulsory package. Cash bar ($550 setup/bar + $5k min guest sales). Verified 2026 pkgs: Soft Drink & Juice 4h $30.50 / 5h $33.50; House Alcohol 4h $54 / 5h $59 (+5% 2027). 1-hr Champagne Bar ($16 pp, setup incl.) can absorb F&B shortfall $1-for-$1 before cash bar (confirm standalone rule).',
    softPkg: { 3: 25.50, 4: 30.50, 5: 33.50, name: 'Soft Drink & Juice Pkg (2026)' },
    alcPkg: { 3: 45, 4: 54, 5: 59, name: 'House Package (2026)' },
    minSpendText: '$61,650 min + $6,880 hire',
    hirePolicyText: '$17,200 gross hire discounted to $6,880 net hire once $61,650 F&B min is met. $5,000 refundable bond + $20M PLI required. 0700–2359 access (incl. 600m² Upper Foyer & 40m² Green Room).',
    calcNetHire: fb => 6880 + Math.max(0, 61650 - fb),
    securitySummary: 'Sat $73/h (+5%) • Medic TBC',
    securityDetail: 'Approx 1 guard per 200 pax (4h min): $62 M–F / $73 Sat / $93 Sun per hr (+5% 2027). Medic ($82.50–$126.50/h) & Dock Marshal ($55/h) may apply.',
    calcSecurity: (pax, day, cpi) => {
      const guards = Math.ceil(pax / 200);
      const rate = (day === 'sun' ? 93 : 73) * (cpi ? 1.05 : 1);
      return { total: guards * 5 * rate, label: `${guards} guards × 5h @ $${rate.toFixed(2)}`, tbc: false };
    },
    avKnown: 18500,
    avTbc: true,
    avSummary: '~$17k–$20k est. (Microhire TBC)',
    avDetail: 'Microhire forgot/TBC — budgeting $18,500 ($17k–$20k est.) placeholder. 15-pc stage, 60m draping, lectern & 9m×5m DF included in hire; external AV incurs $110+GST/hr Tech on Duty (min 4h) + reset fees.',
    pros: [
      'Prime Sat 20 Nov 2027 tentatively held — peak weekend night with no Sunday surcharge.',
      'True 500–710 guest capacity (9m×5m DF + 15-pc stage incl.), 07:00–23:59 access, 40m² Green Room & 600m² Upper Foyer.',
      'Cash bar ($550/bar + $5k guest min) or 1-hr Champagne Bar ($16 pp, setup incl.) — every $1 below $61,650 cuts F&B shortfall $1-for-$1.',
      'À la carte 2-course pricing ($73.50–$84.50 pp in 2026) beats flat $99 estimates & includes 4 South-Asian-inspired dishes.'
    ],
    cons: [
      'Mostly Modern Australian menu — no full dedicated South Asian banquet menu listed (external Indian catering unlikely/unconfirmed).',
      'Microhire AV quote still missing ($17k–$20k placeholder budgeted); external AV adds $110+GST/hr Tech fee.',
      'Included DF caps at 9m × 5m — 2–3× larger DF reduces 710 Hall C seating (or needs fee-waived extra stock / Upper Foyer AV).',
      'High fixed commitment: $61,650 F&B min + $6,880 hire + $5k bond + $20M PLI + +5% 2027 escalation & security/medic.'
    ],
    nextAction: 'Extend 8 Dec hold, chase Microhire AV quote, test custom South Asian menu, confirm 1h Champagne + Cash Bar & ask for extra DF tiles.'
  },
  {
    id: 'bcec',
    shortName: 'BCEC Ballroom',
    name: 'BCEC — Plaza Ballroom',
    suburb: 'South Bank',
    space: 'Plaza Ballroom',
    photo: 'assets/venue-bcec-ballroom.jpg',
    photoAlt: 'BCEC Plaza Ballroom black-tie gala dinner setup',
    verdictTag: 'Compulsory 4h Bar',
    verdictTone: 'bad',
    dates: '19–21 Nov booked; Fri 26 Nov waitlisted',
    minPax: 500,
    capWithDF: 900,
    capWithDFNote: '500 min – 900 max w/ 10m × 10m dancefloor (930 on floorplan)',
    capNoDF: null,
    capNoDFNote: 'Not separately stated',
    foodBasePP: 93.60,
    foodSummary: 'From $93.60 (Entrée+Main)',
    foodDetail: 'Proposal quotes 2-course Entrée & Main from $93.60 pp (+3–4% CPI after 30 Jun 2027). Main & Dessert not separately quoted.',
    bevPolicy: 'compulsory',
    bevBadge: 'Compulsory 4h Silver',
    bevDetail: 'Mandatory BCEC policy for all University Balls: max 4-hr beverage pkg only ($57.80 pp Silver). Cash bars & spirits strictly prohibited; 18+ only.',
    softPkg: { 3: null, 4: null, 5: null, name: 'No dry/soft-drink pkg priced (TBC)' },
    alcPkg: { 3: 57.80, 4: 57.80, 5: 57.80, name: '4-hr Silver Package (max 4h)' },
    minSpendText: '$117,520 F&B for full waiver',
    hirePolicyText: '$29,380 gross hire reduced by 25% of F&B spend. At 500 pax ($75,700 F&B), Net Hire = $10,455.',
    calcNetHire: fb => Math.max(0, 29380 - fb * 0.25),
    securitySummary: '$2,661 Mandatory Ops',
    securityDetail: 'Security $1,780 (5 × 4h @ $89) + Paramedic $296.80 (4h @ $74.20) + Cleaning $584 (8h @ $73) = $2,660.80.',
    calcSecurity: () => ({ total: 2660.80, label: 'Security $1,780 + Medic $296.80 + Clean $584', tbc: false }),
    avKnown: 15082,
    avTbc: false,
    avSummary: '$15,082 In-House Excl.',
    avDetail: '$15,082 inc GST (valid to 30 Jun 2027, +4% p.a. thereafter). Includes 20m LED screen, switcher, laptops, PA, lighting, 12.2m × 7.3m stage N/C & 3 operators.',
    pros: [
      'Flagship 500–900 banquet ballroom with 10m × 10m dancefloor & zero crowding.',
      'Turnkey $15,082 AV includes 20m LED screen, lighting, audio, 12.2m stage N/C & 3 techs.',
      'Security, paramedic & post-dinner clean transparently quoted upfront at $2,660.80.',
      'Rebate reduces $29,380 hire by 25% of F&B spend ($10,455 net hire at 500 pax).'
    ],
    cons: [
      'Strictly compulsory 4-hr beverage package ($57.80 pp Silver) — zero cash bar, no spirits, 18+ only.',
      'Core 19–21 Nov 2027 weekend sold out; Fri 26 Nov Ballroom is waitlist only.',
      'Full hire waiver demands $117,520 F&B spend; food, drink & AV face +3–4% CPI after Jun 2027.',
      'Quotes Entrée & Main ($93.60 pp) rather than Main & Dessert.'
    ],
    nextAction: 'Only keep live if compulsory bar policy & late-Nov waitlist dates become acceptable.'
  },
  {
    id: 'bcec_ptr',
    shortName: 'BCEC Terrace',
    name: 'BCEC — Plaza Terrace Room',
    suburb: 'South Bank',
    space: 'Plaza Terrace Room, Terrace & Foyer',
    photo: 'assets/venue-bcec-terrace.jpg',
    photoAlt: 'BCEC Plaza Terrace Room banquet room overlooking outdoor Plaza Terrace',
    verdictTag: 'Likely Reject • No Cash Bar',
    verdictTone: 'bad',
    dates: 'Sat 27 Nov 2027 (07:00–23:59 access)',
    minPax: 300,
    capWithDF: 460,
    capWithDFNote: '300 min – 460 max banquet w/ 8m × 6m dancefloor & 9.7m × 3.6m stage',
    capNoDF: null,
    capNoDFNote: 'Not separately stated',
    foodBasePP: 93.60,
    foodSummary: 'From $93.60 (Entrée+Main)',
    foodDetail: 'Same BCEC 2-course Entrée & Main rate from $93.60 pp ($43,056 @ 460 pax), subject to annual CPI.',
    bevPolicy: 'compulsory',
    bevBadge: 'Compulsory 4h Silver',
    bevDetail: 'Same mandatory BCEC University Ball rule: 4-hr Silver package ($57.80 pp = $26,588 @ 460). Cash bar & spirits strictly prohibited; 18+ only.',
    softPkg: { 3: null, 4: null, 5: null, name: 'No dry/soft-drink pkg priced (TBC)' },
    alcPkg: { 3: 57.80, 4: 57.80, 5: 57.80, name: '4-hr Silver Package (max 4h)' },
    minSpendText: '$53,720 F&B for $0 hire',
    hirePolicyText: '$13,430 gross hire incl. outdoor Plaza Terrace & Foyer ($0). Full waiver at $53,720 F&B ($0 net hire at 460 pax / $69,644 F&B).',
    calcNetHire: fb => Math.max(0, 13430 - fb * 0.25),
    securitySummary: '$2,661 Mandatory Ops',
    securityDetail: 'Security $1,780 (5 × 4h @ $89) + Paramedic $296.80 (4h @ $74.20) + Cleaning $584 (8h @ $73) = $2,660.80.',
    calcSecurity: () => ({ total: 2660.80, label: 'Security $1,780 + Medic $296.80 + Clean $584', tbc: false }),
    avKnown: 10637,
    avTbc: false,
    avSummary: '$10,637 In-House Excl.',
    avDetail: '$10,637 inc GST (valid to 30 Jun 2027, +4% p.a. thereafter). Dual 14ft projection, Barco switcher, PA & lighting, 9.7m × 3.6m stage N/C, 4 operators.',
    pros: [
      'Sat 27 Nov 2027 date with outdoor Plaza Terrace & Foyer included at $0.',
      '$0 net room hire at 460 pax ($13,430 gross hire fully waived past $53,720 F&B).',
      '$4,445 cheaper AV ($10,637) than Plaza Ballroom, lowering total quote to $82,941.80 (~$180.31 pp pre-CPI).'
    ],
    cons: [
      'Same mandatory 4h Silver package ($57.80 pp, no cash bar, no spirits) — conflicts with bar strategy.',
      'Hard 460 ceiling w/ dancefloor leaves zero margin toward 500 guests.',
      'Proposal total ($82,942 pre-CPI) still sits far above voco / Greek Club without cash bar.',
      'Same Entrée+Main basis, mandatory $2,661 ops fees & in-house AV lock-in.'
    ],
    nextAction: 'Politely decline Verda Abandowitz (Verdaa@bcec.com.au) early due to mandatory drink package terms.'
  },
  {
    id: 'hsw',
    shortName: 'HSW Rivershed',
    name: 'Howard Smith Wharves',
    suburb: 'Brisbane Riverfront',
    space: 'Rivershed (Barrel Hall N/A Fri–Sun)',
    photo: 'assets/venue-hsw.jpg',
    photoAlt: 'Howard Smith Wharves Rivershed riverfront heritage venue',
    verdictTag: 'Too Small (310)',
    verdictTone: 'bad',
    dates: 'Sun 21 Nov 2027 available (not held)',
    minPax: null,
    capWithDF: 310,
    capWithDFNote: '310 max banquet w/ dancefloor (tables of 10)',
    capNoDF: 380,
    capNoDFNote: '380 max tables-only (below 450–600 target)',
    foodBasePP: 95,
    foodSummary: '$95 pp (+10% Sun)',
    foodDetail: '2-course plated alt drop $95 pp (2026 menu). Sunday triggers +10% surcharge ($104.50 pp food).',
    bevPolicy: 'flexible',
    bevBadge: 'Cash / Tab w/ Conditions',
    bevDetail: 'Cash bar requires approval + 1 arrival drink pp pre-paid + labour fee (cash sales do NOT count to $32.5k min). Soft 4h $17 / Somewhen Alc 4h $61 (+10% Sun).',
    softPkg: { 3: 15, 4: 17, 5: 19, name: 'Soft Drink Package' },
    alcPkg: { 3: 53, 4: 61, 5: 69, name: 'Somewhen Package' },
    minSpendText: '$32,500 F&B (Sun)',
    hirePolicyText: 'Shortfall under $32,500 min charged as hire. Access 5pm for 6pm start (early bump-in extra); outdoor music off 10pm.',
    calcNetHire: fb => Math.max(0, 32500 - fb),
    securitySummary: 'Not quoted (TBC)',
    securityDetail: 'Not specified or quoted in HSW email or fact sheets.',
    calcSecurity: () => ({ total: 0, label: 'Not quoted (TBC)', tbc: true }),
    avKnown: 0,
    avTbc: true,
    avSummary: 'Extra / TBC',
    avDetail: 'Fact sheet marks AV Options as extra cost ("Y($)") outside minimum spend; quote TBC.',
    pros: [
      'Iconic riverfront heritage aesthetic beneath Story Bridge.',
      'Not locked to an alcohol package — consumption tab ($20 pp min) or conditional cash bar allowed.',
      'Cheapest 4h non-alc tier ($17 pp base) on the shortlist.'
    ],
    cons: [
      'Severely under capacity: max 310 w/ dancefloor (380 w/o) — Felons Barrel Hall N/A Fri–Sun.',
      'Only Sun 21 Nov 2027 quoted, triggering +10% Sunday F&B surcharge ($104.50 pp food).',
      'Cash bar sales do not count toward $32.5k min spend + require pre-paid arrival drinks & labour.',
      '5pm bump-in window, 10pm outdoor music curfew, plus AV & security unquoted.'
    ],
    nextAction: 'Hold only as fallback if coalition cuts target below 310 guests.'
  },
  {
    id: 'sofitel',
    shortName: 'Sofitel Central',
    name: 'Sofitel Brisbane Central',
    suburb: 'Turbot St CBD',
    space: 'Ballroom Le Grand',
    photo: 'assets/venue-sofitel.jpg',
    photoAlt: 'Sofitel Brisbane Central Ballroom Le Grand with crystal chandeliers',
    verdictTag: 'Proposal Pending',
    verdictTone: 'warn',
    dates: 'Nov 2027 dates TBC pending call',
    minPax: null,
    capWithDF: null,
    capWithDFNote: 'Not in supplied email/kit (awaiting customised proposal)',
    capNoDF: null,
    capNoDFNote: 'TBC pending call with Louise Adams',
    foodBasePP: 102,
    foodSummary: '$102 pp ($90 + $12 alt)',
    foodDetail: '2-course plated $90 pp + $6/course alternate serve ($12 for 2 courses) = $102 pp (incl. rolls, tea & coffee).',
    bevPolicy: 'tbc',
    bevBadge: 'Policy TBC',
    bevDetail: 'Soft Drinks 4h $27 pp (3h $23); Superior Alc 4h $65 pp (3h $55 / 5h $75). Consumption menu exists; compulsory/cash bar policy TBC.',
    softPkg: { 3: 23, 4: 27, 5: null, name: 'Soft Drinks & Juice Pkg' },
    alcPkg: { 3: 55, 4: 65, 5: 75, name: 'Superior Package' },
    minSpendText: 'TBC (Awaiting proposal)',
    hirePolicyText: 'Customised proposal pending discovery call with Louise Adams.',
    calcNetHire: () => 0,
    securitySummary: 'TBC',
    securityDetail: 'Not provided yet (awaiting customised proposal).',
    calcSecurity: () => ({ total: 0, label: 'TBC', tbc: true }),
    avKnown: 0,
    avTbc: true,
    avSummary: 'AV quote TBC',
    avDetail: 'Not provided yet (awaiting customised proposal).',
    pros: [
      '5-star CBD hotel ballroom with crystal chandeliers directly above Central Station.',
      'Published catering kit benchmarks 2-course base at $90 pp ($102 w/ alt serve).',
      'Lists both non-alc ($27/4h), Superior alc ($65/4h) and consumption drink pricing.'
    ],
    cons: [
      'No custom quote yet — Nov 2027 dates, Ballroom capacity w/ dancefloor, min spend & hire are TBC.',
      'Whether cash bar is allowed without a compulsory package is unconfirmed.',
      'AV pricing and security fees unquoted; +$6/course ($12 pp) alt-drop surcharge applies.'
    ],
    nextAction: 'Book call with Louise Adams to unlock Le Grand dates, capacity & bar rules.'
  },
  {
    id: 'cloudland',
    shortName: 'Cloudland',
    name: 'Cloudland',
    suburb: 'Fortitude Valley',
    space: 'The Rose Room & Terrace',
    photo: 'assets/venue-cloudland.jpg',
    photoAlt: 'Cloudland Rose Room curved onyx bar and herringbone parquetry',
    verdictTag: 'Quoted 280 • Too Small',
    verdictTone: 'bad',
    dates: 'Fri 19 Nov 2027 quoted (7-day validity from 30 Nov \'26)',
    minPax: null,
    capWithDF: 280,
    capWithDFNote: '280 guests quoted Banquet Style (417m² room + 106m² terrace)',
    capNoDF: null,
    capNoDFNote: 'Too small for 450–600 target',
    foodBasePP: 79,
    foodSummary: '$79 pp (Main+Dessert)',
    foodDetail: '2-course Main & Dessert $79 pp alt drop (Entrée+Main $85, 3-course $95; Eye Fillet/Duck +$5 pp). Valid to Dec 2026.',
    bevPolicy: 'flexible',
    bevBadge: 'Consumption Tab OK',
    bevDetail: 'On-Consumption tab allowed (prepaid; unused excess above min spend refunded). Cheapest Alc (Pearl): 3h $51 / 4h $57 / 5h $63 pp. No soft-drink pkg listed.',
    softPkg: { 3: null, 4: null, 5: null, name: 'Not listed in proposal (TBC)' },
    alcPkg: { 3: 51, 4: 57, 5: 63, name: 'Pearl Selection' },
    minSpendText: '$30,000 F&B ($0 Hire)',
    hirePolicyText: 'Complimentary hire once $30k F&B min reached (40%+ must be food; 20% = $6k deposit). Quoted 6–10pm; Coniston Ln bay shuts 7pm.',
    calcNetHire: fb => Math.max(0, 30000 - fb),
    securitySummary: '1:100 req. (rate TBC)',
    securityDetail: 'University policy mandates 1 guard per 100 guests via Empire Holdings at client expense (rate/hr TBC). No minors at uni functions.',
    calcSecurity: () => ({ total: 0, label: '1 guard/100 pax req. (rate TBC)', tbc: true }),
    avKnown: 0,
    avTbc: true,
    avSummary: 'All AV POA (2025 guide)',
    avDetail: 'Proposal states "All AV POA". 2025 brochure lists 4K 7m×2m LED wall kits: Core from $2,400+GST, Essentials $5,900+GST, Essentials Plus $7,900+GST (expired Aug 2025).',
    pros: [
      'Cheapest 2-course Main & Dessert rate on shortlist ($79.00 pp alt drop; 3-course $95 pp).',
      '$0 room hire past $30,000 F&B min spend; Fri 19 Nov 2027 available.',
      'Prepaid on-consumption bar tab allowed (excess refunded) alongside Pearl 4h $57 pp.',
      '4K 7m × 2m LED wall production packages available in-house.'
    ],
    cons: [
      'Quoted for 280 pax (417m² Rose Room + 106m² Terrace) — well under 450–600 guest target.',
      'Quoted 6–10pm finish; Coniston Ln loading bay closes 7pm (overnight/next-day bump-out).',
      'All AV is POA (brochure expired Aug 2025), menu valid only to Dec 2026, security rate TBC.',
      'Zero minors allowed at uni events; no haze/smoke ($500 fire isolation fee); strict tattoo/door dress rules.'
    ],
    nextAction: 'Exclude for 450–600 target; revisit only if downsizing below 280 guests.'
  },
  {
    id: 'bch',
    shortName: 'Brisbane City Hall',
    name: 'Brisbane City Hall',
    suburb: 'King George Square CBD',
    space: 'Main Auditorium (By Epicure)',
    photo: 'assets/venue-bch.jpg',
    photoAlt: 'Brisbane City Hall Main Auditorium circular rotunda beneath lit dome',
    verdictTag: 'Partial Info • Menu Only',
    verdictTone: 'warn',
    dates: 'Dates & proposal pending (Oct \'26–Mar \'27 menu only)',
    minPax: null,
    capWithDF: null,
    capWithDFNote: 'Not in supplied menu (~800 noted earlier; floorplan w/ DF TBC)',
    capNoDF: null,
    capNoDFNote: 'TBC pending Epicure proposal',
    foodBasePP: 99,
    foodSummary: '$99 pp ($87 + $12 alt)',
    foodDetail: '2-course Main & Dessert $87 pp + $6/course alt serve ($12 pp) = $99 pp (Entrée+Main $94+$12; 3-course $109+$18). Oct \'26–Mar \'27 menu.',
    bevPolicy: 'tbc',
    bevBadge: 'TBC (Menu Only)',
    bevDetail: 'No beverage menu, drink package pricing, or cash-bar rules received yet from events.bch@epicure.com.au.',
    softPkg: { 3: null, 4: null, 5: null, name: 'Not received (TBC)' },
    alcPkg: { 3: null, 4: null, 5: null, name: 'Not received (TBC)' },
    minSpendText: 'TBC (Partial info)',
    hirePolicyText: 'Room hire, minimum F&B spend, and Nov 2027 dates TBC pending formal Epicure proposal.',
    calcNetHire: () => 0,
    securitySummary: 'TBC',
    securityDetail: 'Not received yet (TBC).',
    calcSecurity: () => ({ total: 0, label: 'TBC', tbc: true }),
    avKnown: 0,
    avTbc: true,
    avSummary: 'AV quote TBC',
    avDetail: 'Not received yet (TBC).',
    pros: [
      'Prestigious heritage rotunda Main Auditorium (~800 pax noted earlier) at King George Square.',
      'Published Main & Dessert rate ($87 base / $99 pp alt serve) includes dinner rolls & Fair Trade coffee/tea.',
      'Competitive against Sofitel ($102) and HSW Sunday ($104.50).'
    ],
    cons: [
      'Only Oct 2026–Mar 2027 Dinner Menu received — no venue proposal, hire or Nov 2027 date check.',
      'Beverage pricing, cash-bar rules, minimum spend, AV & security are all TBC.',
      'Menu pricing expires Mar 2027 (+25% late-change fee within 6 working days; no Kosher catering).'
    ],
    nextAction: 'Request full Nov 2027 proposal (hire, min spend, bar, AV & floorplan) from events.bch@epicure.com.au.'
  }
];

export function evaluateVenue(v, state) {
  const pax = state.guests;
  const day = state.day;
  const cpi = state.applyCpi;
  const df = state.dancefloor;
  const dur = state.bevDuration;
  const isBcec = v.id === 'bcec' || v.id === 'bcec_ptr';

  const cap = df ? v.capWithDF : (v.capNoDF || v.capWithDF);
  let capStatus = 'unknown';
  let capLabel = 'Capacity TBC';
  if (cap !== null) {
    if (v.minPax && pax < v.minPax) {
      capStatus = 'bad';
      capLabel = `Below min (${v.minPax})`;
    } else if (pax > cap) {
      capStatus = 'bad';
      capLabel = `Over cap (max ${cap})`;
    } else if (pax >= cap * 0.93) {
      capStatus = 'tight';
      capLabel = `Tight fit (max ${cap})`;
    } else {
      capStatus = 'good';
      capLabel = `Fits (max ${cap})`;
    }
  }

  let foodPP = v.foodBasePP;
  if (isBcec && cpi) foodPP *= 1.04;
  if (v.id === 'ricc' && cpi) foodPP *= 1.05;
  if ((v.id === 'hsw' || v.id === 'ricc') && day === 'sun') foodPP *= 1.10;

  const billedPax = v.minPax ? Math.max(pax, v.minPax) : pax;
  const foodTotal = foodPP * billedPax;

  let bevTotal = 0;
  let bevNote = '';
  let bevTbc = false;

  if (isBcec && state.bcecMandatory) {
    const pp = 57.80 * (cpi ? 1.04 : 1);
    bevTotal = pp * billedPax;
    bevNote = `Compulsory 4h Silver @ $${pp.toFixed(2)} pp`;
  } else if (state.bevMode === 'none') {
    bevTotal = 0;
    if (v.id === 'ricc') bevNote = 'Excluded ($550/bar cash-bar fee)';
    else if (v.id === 'hsw') bevNote = 'Excluded (1 arrival drink/pp req.)';
    else if (v.id === 'greek') bevNote = 'Excluded (cash bar unconfirmed)';
    else if (isBcec) bevNote = 'Excluded (rule overridden)';
    else bevNote = 'Excluded ($0 package)';
  } else if (state.bevMode === 'soft') {
    const raw = v.softPkg[dur];
    if (raw !== null && raw !== undefined) {
      let mult = 1;
      if (v.id === 'ricc' && cpi) mult *= 1.05;
      if (v.id === 'hsw' && day === 'sun') mult *= 1.10;
      const pp = raw * mult;
      bevTotal = pp * billedPax;
      bevNote = `${v.softPkg.name} (${dur}h @ $${pp.toFixed(2)} pp)`;
    } else {
      bevTbc = true;
      bevNote = v.softPkg.name;
    }
  } else {
    const raw = v.alcPkg[dur];
    if (raw !== null && raw !== undefined) {
      let mult = 1;
      if (isBcec && cpi) mult = 1.04;
      if (v.id === 'ricc' && cpi) mult *= 1.05;
      if (v.id === 'hsw' && day === 'sun') mult = 1.10;
      const pp = raw * mult;
      bevTotal = pp * billedPax;
      const usedDur = isBcec ? 4 : dur;
      bevNote = `${v.alcPkg.name} (${usedDur}h @ $${pp.toFixed(2)} pp)`;
    } else {
      bevTbc = true;
      bevNote = v.alcPkg.name;
    }
  }

  const fbTotal = foodTotal + bevTotal;
  const netHire = v.calcNetHire(fbTotal, day);
  const hireTbc = v.id === 'sofitel' || v.id === 'bch';
  const sec = v.calcSecurity(pax, day, cpi);
  let avTotal = v.avKnown;
  if (isBcec && cpi) avTotal *= 1.04;

  const knownTotal = foodTotal + bevTotal + netHire + sec.total + avTotal;
  const hasTbc = bevTbc || hireTbc || sec.tbc || v.avTbc;

  return {
    v,
    billedPax,
    capStatus,
    capLabel,
    foodPP,
    foodTotal,
    bevTotal,
    bevNote,
    bevTbc,
    netHire,
    hireTbc,
    sec,
    avTotal,
    knownTotal,
    perGuestKnown: knownTotal / pax,
    hasTbc
  };
}
