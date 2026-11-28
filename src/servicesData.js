// 21 Cleaning Services Data & SVG Icons
// Paleta Clean / Azul Bebê do site NC ProCleaning:
// Fundo dos ícones: #E8F5F7 com borda #C9E8EE (azul bebê / gelo refinado)
// Traços das ilustrações: #237D86 (teal elegante da identidade visual)
// Título: centralizado abaixo do ícone, navy profundo #1C3543
// Modal com botão WhatsApp para +1 (951) 219-9248 (link: https://wa.me/19512199248?text=...)

export const servicesList = [
  {
    id: 'deep-cleaning',
    titleLines: ['Deep', 'Cleaning'],
    name: 'Deep Cleaning',
    subtitle: 'A Thorough, Top-to-Bottom Refresh for Your Facility',
    description: 'Our deep cleaning service reaches every corner, removing accumulated dust, grime, and buildup in hard-to-reach areas to restore an exceptional standard of cleanliness.',
    features: [
      'Comprehensive hand-wiping of baseboards, ledges, and frames',
      'Intensive disinfection of restrooms, fixtures, and tile grout',
      'Detail scrubbing of high-traffic commercial touchpoints',
      'Customized scope based on facility size and prior maintenance'
    ],
    // Borrifador + balde + vassoura
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Spray Bottle -->
      <path d="M16 26h8v16a4 4 0 01-4 4h0a4 4 0 01-4-4V26z"/>
      <path d="M19 26v-4h3l2 2"/>
      <path d="M16 22h6"/>
      <path d="M15 22l-3 3"/>
      <!-- Broom -->
      <path d="M44 14l-8 24"/>
      <path d="M33 38l6-2 7 8-8 3-5-9z"/>
      <path d="M36 43l4-1"/>
      <!-- Bucket -->
      <path d="M42 34l3 12a3 3 0 01-3 3H26a3 3 0 01-3-3l3-12"/>
      <path d="M22 34h26"/>
      <!-- Suds / Bubbles -->
      <circle cx="34" cy="30" r="2.5"/>
      <circle cx="28" cy="28" r="1.5"/>
    </svg>`
  },
  {
    id: 'one-time-cleaning',
    titleLines: ['One Time', 'Cleaning'],
    name: 'One Time Cleaning',
    subtitle: 'Immediate Professional Care When You Need It Most',
    description: 'Perfect for events, quarterly resets, seasonal check-ins, or immediate cleaning requirements without any ongoing contract obligations.',
    features: [
      'Flexible scheduling suited for corporate events or facility resets',
      'Full surface dusting, vacuuming, and complete trash removal',
      'Sanitized common areas, reception suites, and restrooms',
      'Transparent estimates delivered promptly'
    ],
    // Profissional de limpeza com avental e vassoura / espanador
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Person Head & Hair -->
      <circle cx="26" cy="22" r="6"/>
      <path d="M20 22c0-4 3-7 7-7s7 3 7 7"/>
      <path d="M20 23c-1 3-1 6 1 8"/>
      <path d="M32 23c1 3 1 6-1 8"/>
      <!-- Body & Apron -->
      <path d="M16 48v-8a6 6 0 016-6h8a6 6 0 016 6v8"/>
      <path d="M22 34l2 14h8l2-14"/>
      <path d="M24 38h4"/>
      <!-- Broom in hand -->
      <path d="M44 18v30"/>
      <path d="M38 42c2-3 8-6 12-4l-2 10h-8l-2-6z"/>
      <path d="M40 46h8"/>
    </svg>`
  },
  {
    id: 'spring-or-fall-cleaning',
    titleLines: ['Spring Or', 'Fall', 'Cleaning'],
    name: 'Spring Or Fall Cleaning',
    subtitle: 'Seasonal Transition Care for Maximum Facility Health',
    description: 'Clear away winter salt, seasonal dust, pollen, and debris with our thorough seasonal cleaning program designed to refresh your entire commercial property.',
    features: [
      'Comprehensive floor scrubbing and seasonal debris extraction',
      'Air vent, diffuser, and high-register dusting',
      'Intensive glass, window sill, and entryway rehabilitation',
      'Restores hygiene before peak operational seasons'
    ],
    // Carrinho com produtos e baldes de limpeza + rodinhas
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Cart Frame -->
      <path d="M18 24h6v22h24"/>
      <path d="M24 34h24"/>
      <path d="M48 28v20"/>
      <!-- Wheels -->
      <circle cx="26" cy="49" r="3"/>
      <circle cx="46" cy="49" r="3"/>
      <!-- Handle -->
      <path d="M18 24l-3-6h-3"/>
      <!-- Bucket / Spray on Cart -->
      <path d="M27 34l1-8h8l1 8"/>
      <rect x="39" y="24" width="7" height="10" rx="1"/>
      <path d="M41 24v-3h3v3"/>
      <!-- Sparkle -->
      <path d="M52 18l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/>
    </svg>`
  },
  {
    id: 'same-day-cleaning',
    titleLines: ['Same', 'Day', 'Cleaning'],
    name: 'Same Day Cleaning',
    subtitle: 'Rapid Response Cleaning for Urgent Needs',
    description: 'When unexpected spills, last-minute VIP visits, or urgent inspections arise, our team is equipped to mobilize rapidly across the Greater Boston area.',
    features: [
      'Priority team dispatch for urgent commercial requests',
      'Rapid turnaround on high-priority reception and conference zones',
      'Emergency spill cleanup and surface sanitization',
      'Direct WhatsApp communication for immediate coordination'
    ],
    // Aspirador de pó vertical / canister com mangueira
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Vacuum Base & Nozzle -->
      <path d="M14 46h16l-3-4h-10l-3 4z"/>
      <path d="M22 42V18"/>
      <!-- Handle / Hose curve -->
      <path d="M22 18c0-4 4-6 8-4s6 4 6 10v18"/>
      <!-- Vacuum Body -->
      <rect x="32" y="34" width="16" height="14" rx="3"/>
      <circle cx="44" cy="48" r="2"/>
      <path d="M36 38h4"/>
      <!-- Motion lines -->
      <path d="M18 50h8"/>
    </svg>`
  },
  {
    id: 'move-out-cleaning',
    titleLines: ['Move-Out', 'Cleaning'],
    name: 'Move-Out Cleaning',
    subtitle: 'Turnkey Handover Solutions for Leased Spaces',
    description: 'Leave leased commercial properties and office suites in pristine condition, fulfilling lease handover terms and ensuring complete deposit security.',
    features: [
      'Deep wall spot-cleaning, cabinet interior wipes, and trash removal',
      'Floor sweeping, scrubbing, and adhesive residue removal',
      'Restroom and kitchenette sanitization ready for inspection',
      'Checklist tailored to commercial property manager requirements'
    ],
    // Sofá / caixa com aspirador / materiais de mudança
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Furniture / Box -->
      <path d="M16 28h22v18H16z"/>
      <path d="M16 34h22"/>
      <path d="M27 28v18"/>
      <!-- Cleaning Vacuum / Tools next to it -->
      <path d="M42 46V24l4-4h4"/>
      <rect x="42" y="32" width="10" height="14" rx="2"/>
      <circle cx="47" cy="46" r="2"/>
    </svg>`
  },
  {
    id: 'recurring-cleaning',
    titleLines: ['Recurring', 'Cleaning'],
    name: 'Recurring Cleaning',
    subtitle: 'Scheduled Consistency to Keep Standards High',
    description: 'Custom daily, multi-day, weekly, or bi-weekly cleaning programs tailored to keep your workplace impeccably clean with zero management friction.',
    features: [
      'Dedicated cleaning crew assigned to your facility',
      'Regular quality inspections and inventory restocking support',
      'Consistent schedule customized around business operating hours',
      'Flexible agreements adapted as your square footage grows'
    ],
    // Mão com esponja e brilhos
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Hand holding sponge -->
      <path d="M14 38h14l4-4h6a4 4 0 014 4v2a4 4 0 01-4 4h-4l-4 4H14v-10z"/>
      <!-- Sponge -->
      <path d="M30 26h14a6 6 0 016 6v4a6 6 0 01-6 6H32a6 6 0 01-6-6v-6a4 4 0 014-4z"/>
      <circle cx="34" cy="32" r="1.5"/>
      <circle cx="42" cy="34" r="1.5"/>
      <circle cx="38" cy="38" r="1.5"/>
      <!-- Sparkles -->
      <path d="M52 20l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/>
      <path d="M50 38l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
    </svg>`
  },
  {
    id: 'small-business-cleaning',
    titleLines: ['Small', 'Business', 'Cleaning'],
    name: 'Small Business Cleaning',
    subtitle: 'First-Class Cleanliness for Local Boutiques & Studios',
    description: 'Designed specifically for independent storefronts, studios, private clinics, and local offices that demand pristine presentations for their clients.',
    features: [
      'Tailored cleaning scopes suited for modest square footages',
      'Front-of-house storefront window and entrance detailing',
      'Trash removal, floor care, and guest restroom hygiene',
      'Reliable, discrete after-hours or pre-opening service'
    ],
    // Fachada de pequena loja com toldo e porta
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Store Awning -->
      <path d="M16 28l4-10h24l4 10z"/>
      <path d="M16 28c0 3 3 4 5 4s5-1 5-4c0 3 3 4 5 4s5-1 5-4c0 3 3 4 5 4s5-1 5-4"/>
      <!-- Storefront Building -->
      <path d="M18 32v18h28V32"/>
      <!-- Door & Window -->
      <rect x="34" y="38" width="8" height="12"/>
      <rect x="22" y="38" width="8" height="6"/>
    </svg>`
  },
  {
    id: 'holiday-cleaning',
    titleLines: ['Holiday', 'Cleaning'],
    name: 'Holiday Cleaning',
    subtitle: 'Flawless Spaces for Corporate Parties & Celebrations',
    description: 'Prepare your venue for annual holiday galas or restore order the next morning with dedicated pre-event and post-event commercial cleaning.',
    features: [
      'Pre-event deep dusting, floor polishing, and glass shine',
      'Restroom restocking and high-frequency guest sanitization',
      'Post-celebration breakdown, trash haul, and floor restoration',
      'Quick turnaround to resume normal business by Monday morning'
    ],
    // Caixa de presente com fita e laço
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Gift Box Lid -->
      <rect x="16" y="24" width="32" height="7" rx="1.5"/>
      <!-- Gift Box Body -->
      <rect x="19" y="31" width="26" height="18" rx="1"/>
      <!-- Vertical Ribbon -->
      <path d="M32 24v25"/>
      <!-- Ribbon Bow -->
      <path d="M32 24c-3-6-9-6-9-2s6 4 9 2c3 2 9 0 9-2s-6-4-9 2z"/>
    </svg>`
  },
  {
    id: 'apartment-cleaning',
    titleLines: ['Apartment', 'Cleaning'],
    name: 'Apartment Cleaning',
    subtitle: 'Multi-Family Common Areas & Residential Buildings',
    description: 'Specialized maintenance for apartment community clubhouses, residential corridors, fitness rooms, and multi-tenant common spaces.',
    features: [
      'Corridor vacuuming, baseboard detailing, and scuff removal',
      'Elevator cab disinfection, mirrors, and stainless steel polishing',
      'Clubhouse, mail room, and shared lounge maintenance',
      'Building entrance glass cleaning and exterior mat care'
    ],
    // Prédio residencial / comercial com janelas em grade
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Main High-rise Building -->
      <rect x="24" y="16" width="22" height="34" rx="1"/>
      <!-- Windows Grid -->
      <rect x="28" y="20" width="4" height="4"/>
      <rect x="36" y="20" width="4" height="4"/>
      <rect x="28" y="28" width="4" height="4"/>
      <rect x="36" y="28" width="4" height="4"/>
      <rect x="28" y="36" width="4" height="4"/>
      <rect x="36" y="36" width="4" height="4"/>
      <!-- Small Side Wing -->
      <path d="M24 30h-6v20h6"/>
      <rect x="20" y="36" width="3" height="4"/>
    </svg>`
  },
  {
    id: 'move-in-cleaning',
    titleLines: ['Move-In', 'Cleaning'],
    name: 'Move-In Cleaning',
    subtitle: 'Start Fresh in a Fully Sanitized, Spotless Property',
    description: 'Before opening your new branch or moving your team into new executive headquarters, ensure every surface is fully sanitized and ready for day one.',
    features: [
      'Complete sanitization of desks, kitchen areas, and bathrooms',
      'Air duct register dusting and deep floor vacuuming',
      'Removal of lingering dust and packaging residues',
      'Ready-to-work hygiene standard from the first business hour'
    ],
    // Imóvel / casa com brilhos ao redor
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Roof & House -->
      <path d="M18 32l14-12 14 12"/>
      <path d="M22 30v18h20V30"/>
      <!-- Window & Door -->
      <rect x="28" y="34" width="8" height="6"/>
      <path d="M32 48v-4"/>
      <!-- Sparkles around -->
      <path d="M14 24l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/>
      <path d="M48 22l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/>
      <path d="M48 38l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
    </svg>`
  },
  {
    id: 'window-cleaning-services',
    titleLines: ['Window', 'Cleaning', 'Services'],
    name: 'Window Cleaning Services',
    subtitle: 'Crystal Clear Views & Enhanced Natural Illumination',
    description: 'Commercial interior glass, partitions, entrance doors, and accessible exterior windows cleaned streak-free to maximize natural light and professionalism.',
    features: [
      'Streak-free squeegee cleaning with commercial-grade solutions',
      'Window frame, track, and sill wiping',
      'Conference room glass partition and fingerprint removal',
      'Entrance door glass polished for high-impact curb appeal'
    ],
    // Janela com rodo de limpeza e brilhos
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Window Frame -->
      <rect x="18" y="18" width="28" height="30" rx="1.5"/>
      <!-- Squeegee Cleaning Tool -->
      <path d="M26 28h12l-2 4h-8l-2-4z"/>
      <path d="M32 32v12"/>
      <!-- Water Squeegee wipe effect -->
      <path d="M22 24c4-3 12-2 16 2"/>
      <!-- Sparkles -->
      <path d="M44 14l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
    </svg>`
  },
  {
    id: 'carpet-cleaning-services',
    titleLines: ['Carpet', 'Cleaning', 'Services'],
    name: 'Carpet Cleaning Services',
    subtitle: 'Deep Fiber Extraction & High-Traffic Restoration',
    description: 'Commercial carpet cleaning and spot treatment that removes embedded dirt, allergens, and coffee stains, extending the lifespan of your flooring.',
    features: [
      'Hot water extraction and commercial fiber deep cleaning',
      'Targeted stain treatment for coffee, mud, and ink',
      'High-traffic corridor restoration and deodorization',
      'Fast-drying methods to avoid business interruption'
    ],
    // Aspirador / extratora profissional com mangueira vertical
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Floor Head -->
      <path d="M16 48h14l-3-4h-8l-3 4z"/>
      <path d="M23 44V22"/>
      <!-- Hose arched -->
      <path d="M23 22c0-5 5-7 9-4s6 4 6 10v16"/>
      <!-- Canister unit with gauge -->
      <rect x="33" y="32" width="15" height="16" rx="3"/>
      <circle cx="43" cy="46" r="2.5"/>
      <circle cx="41" cy="38" r="2"/>
    </svg>`
  },
  {
    id: 'special-cleaning-services',
    titleLines: ['Special', 'Cleaning', 'Services'],
    name: 'Special Cleaning Services',
    subtitle: 'Custom Tailored Solutions for Unique Commercial Tasks',
    description: 'From sanitization audits to delicate surface restoration, we configure custom equipment and protocols to solve unusual facility cleaning challenges.',
    features: [
      'Specialized care for sensitive commercial materials and fixtures',
      'Custom frequency and chemical requirements accommodated',
      'Executive boardroom white-glove treatment',
      'Direct consultation to outline exact deliverables'
    ],
    // Pano de microfibra com mão limpando superfície
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Microfiber Cloth outline -->
      <path d="M20 24c4-2 16-2 22 2s4 14 0 18-18 4-22 0-4-16 0-20z"/>
      <!-- Hand over cloth -->
      <path d="M26 44v-8a3 3 0 016 0v-4a3 3 0 016 0v2a3 3 0 016 0v4c0 6-5 10-10 10h-4"/>
    </svg>`
  },
  {
    id: 'housekeeping-services',
    titleLines: ['Housekeeping', 'Services'],
    name: 'Housekeeping Services',
    subtitle: 'Routine Tidy-Up & Organization for High-End Suites',
    description: 'Keep residential-style offices, corporate guest accommodations, and executive suites organized, tidy, and stocked daily.',
    features: [
      'Daily surface wipe-down, bed or lounge resetting, and tidying',
      'Kitchenette dishwashing, coffee station wipe, and restocking',
      'Linen changes for executive retreat suites and day rooms',
      'Discrete, professional personnel with background verification'
    ],
    // Casa / chalé com vassoura e estrelas
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- House -->
      <path d="M18 30l10-8 10 8"/>
      <path d="M20 28v16h16V28"/>
      <!-- Broom leaning -->
      <path d="M42 22l-6 24"/>
      <path d="M34 44c2-2 6-3 10-2l-2 8h-6l-2-6z"/>
      <!-- Sparkles -->
      <path d="M16 22l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
      <path d="M46 26l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
    </svg>`
  },
  {
    id: 'post-renovation-cleaning-services',
    titleLines: ['Post-Renovation', 'Cleaning', 'Services'],
    name: 'Post-Renovation Cleaning Services',
    subtitle: 'Removing Fine Drywall Dust & Construction Residue',
    description: 'Turn construction zones into turnkey operational spaces by eradicating fine drywall dust, paint splatters, caulking residues, and trade debris.',
    features: [
      'Multi-pass HEPA vacuuming to trap microscopic drywall particles',
      'Detailed wipe-down of all light fixtures, switches, and millwork',
      'Paint overspray and sticker removal from new glass and hardware',
      'Ready for immediate occupancy and official municipal inspections'
    ],
    // Casa com ferramentas cruzadas (chave de fenda + chave inglesa)
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- House Outline -->
      <path d="M20 30l12-10 12 10"/>
      <path d="M22 28v20h20V28"/>
      <!-- Crossed Tools in center -->
      <path d="M27 43l10-10"/>
      <path d="M37 43l-10-10"/>
      <circle cx="26" cy="44" r="1.5"/>
      <circle cx="38" cy="44" r="1.5"/>
      <!-- Roof small detail -->
      <path d="M30 18h4"/>
    </svg>`
  },
  {
    id: 'airbnb-cleaning-services',
    titleLines: ['Airbnb', 'Cleaning', 'Services'],
    name: 'Airbnb Cleaning Services',
    subtitle: '5-Star Turnover Cleaning for Short-Term Rentals',
    description: 'Keep your Greater Boston short-term rental properties earning 5-star reviews with reliable, rapid same-day guest turnovers and spotless hygiene.',
    features: [
      'Punctual turnover between guest checkout and next check-in',
      'Fresh linen arrangement, towel folding, and toiletry staging',
      'Oven, refrigerator, and microwave hygiene inspection',
      'Photo documentation of any guest damage or unusual issues'
    ],
    // Sofá / cama sendo limpo com escova
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Sofa / Bed Frame -->
      <rect x="16" y="32" width="32" height="14" rx="3"/>
      <path d="M16 38h32"/>
      <path d="M18 46v4"/>
      <path d="M46 46v4"/>
      <path d="M20 32v-6a4 4 0 014-4h16a4 4 0 014 4v6"/>
      <!-- Cleaning brush / duster above -->
      <path d="M34 16l-4 8"/>
      <path d="M27 22l6-2 2 4-6 2z"/>
      <path d="M26 21l-2 2"/>
    </svg>`
  },
  {
    id: 'bathroom-cleaning-services',
    titleLines: ['Bathroom', 'Cleaning', 'Services'],
    name: 'Bathroom Cleaning Services',
    subtitle: 'Hospital-Grade Sanitization for Restrooms',
    description: 'Commercial restroom sanitation targeting bacteria, scale, odors, and mineral deposits, ensuring clean, fresh facilities for clients and staff.',
    features: [
      'Deep disinfection of toilets, urinals, sinks, and partitions',
      'Tile grout scrubbing, mineral stain removal, and chrome polishing',
      'Dispenser restocking and touchpoint sanitization (handles, locks)',
      'Odor neutralization leaving a crisp, clean scent'
    ],
    // Vaso sanitário + escova sanitária com bolhas
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Toilet Tank & Bowl -->
      <rect x="20" y="18" width="14" height="12" rx="1.5"/>
      <path d="M22 30h10v6c0 6-4 10-8 10h-2"/>
      <path d="M24 46v4h6"/>
      <path d="M18 34h14"/>
      <!-- Toilet Brush next to it -->
      <path d="M42 20v24"/>
      <path d="M39 36h6v8h-6z"/>
      <path d="M40 20h4"/>
      <!-- Sparkles / Bubbles -->
      <circle cx="34" cy="24" r="1.5"/>
      <circle cx="38" cy="30" r="1.5"/>
    </svg>`
  },
  {
    id: 'green-cleaning-services',
    titleLines: ['Green', 'Cleaning', 'Services'],
    name: 'Green Cleaning Services',
    subtitle: 'Eco-Friendly, Non-Toxic & Hypoallergenic Care',
    description: 'Protect your indoor air quality and reduce environmental footprint using certified eco-friendly, non-toxic cleaning agents and sustainable practices.',
    features: [
      'Biodegradable, non-toxic, and fragrance-free cleaning products',
      'Improves indoor air quality for sensitive employees and children',
      'Microfiber reusable system reducing chemical and water usage',
      'Ideal for LEED-certified facilities and eco-conscious businesses'
    ],
    // Borrifador com folha natural gravada
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Spray Bottle -->
      <rect x="22" y="26" width="18" height="24" rx="4"/>
      <path d="M28 26v-6h6l3 3"/>
      <path d="M24 20h10"/>
      <path d="M23 20l-4 4"/>
      <!-- Leaf on bottle -->
      <path d="M27 42c0-6 6-8 8-8 0 6-4 10-8 8z"/>
      <path d="M27 42l5-5"/>
    </svg>`
  },
  {
    id: 'appliance-cleaning-services',
    titleLines: ['Appliance', 'Cleaning', 'Services'],
    name: 'Appliance Cleaning Services',
    subtitle: 'Degreasing & Sanitization for Breakroom Equipment',
    description: 'Thorough cleaning and degreasing for commercial kitchen appliances, breakroom refrigerators, microwaves, and coffee equipment.',
    features: [
      'Interior refrigerator defrosting, shelving wipe, and deodorization',
      'Microwave steam sanitization and food splatter removal',
      'Commercial dishwasher scale clean and exterior stainless polish',
      'Helps appliances run efficiently and prevents mold or odors'
    ],
    // Forno / micro-ondas / fogão com vassourinha
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Range Hood above -->
      <path d="M24 16h16"/>
      <path d="M20 20h24l-3-4H23l-3 4z"/>
      <!-- Oven Appliance -->
      <rect x="20" y="24" width="24" height="24" rx="2"/>
      <circle cx="26" cy="28" r="1.5"/>
      <circle cx="32" cy="28" r="1.5"/>
      <circle cx="38" cy="28" r="1.5"/>
      <!-- Window with brush cleaning -->
      <rect x="24" y="32" width="16" height="12" rx="1"/>
      <path d="M34 35l-3 5"/>
      <path d="M30 40h4"/>
    </svg>`
  },
  {
    id: 'cleaning-for-pet-owners',
    titleLines: ['Cleaning', 'For Pet', 'Owners'],
    name: 'Cleaning For Pet Owners',
    subtitle: 'Pet Dander, Fur & Odor Removal for Pet-Friendly Spaces',
    description: 'Keep veterinary clinics, pet grooming facilities, and pet-friendly modern offices free of pet fur, dander, paw tracks, and lingering odors.',
    features: [
      'Specialized fur extraction from upholstery and carpet fibers',
      'Enzymatic sanitization for paw tracks and occasional accidents',
      'Pet-safe, non-toxic sanitizing solutions gentle on animals',
      'High-efficiency filtration to capture microscopic pet dander'
    ],
    // Pata de animal (paw print) com pequenos brilhos
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Main Paw Pad -->
      <path d="M32 46c-6 0-10-4-10-8 0-3 3-6 6-6s4 2 4 2 1-2 4-2 6 3 6 6c0 4-4 8-10 8z"/>
      <!-- 4 Toe Pads -->
      <ellipse cx="21" cy="27" rx="3" ry="4"/>
      <ellipse cx="28" cy="22" rx="3" ry="4.5"/>
      <ellipse cx="36" cy="22" rx="3" ry="4.5"/>
      <ellipse cx="43" cy="27" rx="3" ry="4"/>
      <!-- Sparkles -->
      <path d="M49 18l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
      <path d="M15 38l1 1 1 1-1 1-1 1-1-1-1-1 1-1 1-1z"/>
    </svg>`
  },
  {
    id: 'restaurant-cleaning',
    titleLines: ['Restaurant', 'Cleaning'],
    name: 'Restaurant Cleaning',
    subtitle: 'A Cleaner Space for Every Guest & Dining Experience',
    description: 'Professional commercial cleaning solutions for restaurant environments, helping maintain a clean, organized, and welcoming space for customers and staff.',
    features: [
      'Front-of-house dining area floor care, table sanitization, and lobby presentation',
      'Restroom hygiene and trash management tailored for evening or early morning schedules',
      'Service scope discussed according to your restaurant facility requirements',
      'Flexible night or morning turnover windows to fit hospitality operations'
    ],
    // Restaurante / Talheres e prato com brilho de limpeza
    iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#237D86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12">
      <!-- Dining Plate -->
      <circle cx="32" cy="34" r="12"/>
      <circle cx="32" cy="34" r="8"/>
      <!-- Fork on left -->
      <path d="M15 22v10a3 3 0 003 3v13"/>
      <path d="M13 22v6"/>
      <path d="M17 22v6"/>
      <!-- Knife on right -->
      <path d="M49 22v14c0 2-2 3-2 3v9"/>
      <path d="M49 22c-2 4-2 10-2 14"/>
      <!-- Sparkles of cleanliness -->
      <path d="M38 18l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
      <path d="M26 48l1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1 1-1.5z"/>
    </svg>`
  }
];
