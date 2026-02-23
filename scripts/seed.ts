/**
 * seed.ts — Idempotent seed script for the Food Tech Startup Tracker
 *
 * Usage:
 *   npx tsx scripts/seed.ts
 *
 * Prerequisites:
 *   1. Run `scripts/setup-db.sql` in Supabase SQL Editor first.
 *   2. Install dotenv if not already present: npm install dotenv
 *      (Alternatively, export NEXT_PUBLIC_SUPABASE_URL and
 *       SUPABASE_SERVICE_ROLE_KEY before running.)
 *   3. Install @supabase/supabase-js: npm install @supabase/supabase-js
 */

require('dotenv').config({ path: '.env.local' });

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error(
    'Missing env vars. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local'
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const companies = [
  {
    name: 'Edonia',
    country: 'France',
    stage: 'Pre-Seed',
    funding: '~$2.1M',
    funding_num: 2.1,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Bioprocessing',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      "Transforms raw microalgae biomass into a versatile B2B ingredient using proprietary 'Edonization' technology.",
    date_added: '2026-02-10',
  },
  {
    name: 'Farmless',
    country: 'Netherlands',
    stage: 'Seed',
    funding: '€4.8M',
    funding_num: 4.8,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Biomass Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Produces alternative protein via gas fermentation using CO\u2082, hydrogen, nitrogen, and renewable energy.',
    date_added: '2026-02-10',
  },
  {
    name: 'The Mediterranean Food Lab',
    country: 'Spain',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Flavor & Texture Development',
    technology: 'Traditional Fermentation',
    segment: 'Flavor Enhancer',
    industry: 'Food And Beverage',
    description:
      'Next-gen flavour house producing clean B2B flavour ingredients from food waste via fermentation.',
    date_added: '2026-02-10',
  },
  {
    name: 'Dry4Good',
    country: 'Netherlands',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Mechanical Process',
    segment: 'Functional Ingredient',
    industry: 'Food Processing',
    description:
      'Provides a new generation of B2B ingredients that reduce the need for additives in processed foods.',
    date_added: '2026-02-10',
  },
  {
    name: 'InQube',
    country: 'Ireland',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Logistics & Supply Chain',
    technology: 'Software',
    segment: 'Food Traceability',
    industry: 'Sustainability',
    description:
      'B2B SaaS platform for farm-to-table food supply chain sustainability and carbon offset management.',
    date_added: '2026-02-10',
  },
  {
    name: 'The Wonki Collective',
    country: 'United Kingdom',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Sustainability & Waste Management',
    technology: 'Software',
    segment: 'Food Waste Management',
    industry: 'Sustainability',
    description:
      'B2B matchmaking technology for food & drink manufacturers to sell surplus ingredients.',
    date_added: '2026-02-10',
  },
  {
    name: 'Root Global',
    country: 'Denmark',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Sustainability & Waste Management',
    technology: 'AI & Data Technologies',
    segment: 'Food Traceability',
    industry: 'Sustainability',
    description:
      'Next-gen carbon accounting and sourcing platform for the food supply chain.',
    date_added: '2026-02-10',
  },
  {
    name: 'Foodtel',
    country: 'Sweden',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Logistics & Supply Chain',
    technology: 'Software',
    segment: 'Cold Chain Management',
    industry: 'Logistics',
    description:
      'Cloud-based cold chain monitoring platform calculating shelf life in real-time.',
    date_added: '2026-02-10',
  },
  {
    name: 'AiHACCP',
    country: 'Portugal',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Enabler',
    technology: 'AI & Data Technologies',
    segment: 'Food Traceability',
    industry: 'Artificial Intelligence',
    description:
      'Automates HACCP compliance with AI for real-time B2B food safety monitoring.',
    date_added: '2026-02-10',
  },
  {
    name: 'YeastUp',
    country: 'Switzerland',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Sustainability & Waste Management',
    technology: 'Upcycling',
    segment: 'Functional Ingredient',
    industry: 'Biotechnology',
    description:
      "Converts spent brewer's yeast into premium vegan B2B ingredients.",
    date_added: '2026-02-10',
  },
  {
    name: 'Allium Bio',
    country: 'Germany',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Biomass Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Co-culture system growing microalgae and mycelium for functional protein ingredients.',
    date_added: '2026-02-10',
  },
  {
    name: 'Standing Ovation',
    country: 'France',
    stage: 'Seed',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Produces casein through precision fermentation for cheese manufacturers.',
    date_added: '2026-02-10',
  },
  {
    name: 'Arkeon',
    country: 'Austria',
    stage: 'Seed',
    funding: '€10.5M',
    funding_num: 10.5,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Biomass Fermentation',
    segment: 'Functional Ingredient',
    industry: 'Biotechnology',
    description:
      'Uses archaea microorganisms fed with CO\u2082 to produce amino acids as B2B food ingredients.',
    date_added: '2026-02-10',
  },
  {
    name: 'Noahs',
    country: 'Denmark',
    stage: 'Post-Seed',
    funding: '€1.9M',
    funding_num: 1.9,
    ingredient_or_enabler: 'Enabler',
    category: 'Enabler',
    technology: 'Software',
    segment: 'Smart Food Logistics',
    industry: 'Saas',
    description:
      'B2B platform enabling retailers and travel hubs to enter the digital food economy.',
    date_added: '2026-02-10',
  },
  {
    name: 'Bloemteknik',
    country: 'United Kingdom',
    stage: 'Seed',
    funding: '£2.5M',
    funding_num: 2.5,
    ingredient_or_enabler: 'Enabler',
    category: 'AgTech',
    technology: 'Hardware',
    segment: 'AgTech',
    industry: 'Agtech',
    description:
      'Precision LED lighting systems for commercial greenhouses and vertical farms.',
    date_added: '2026-02-10',
  },
  {
    name: 'Fermify',
    country: 'Austria',
    stage: 'Seed',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Fully automated precision fermentation platform producing casein for animal-free cheese at scale.',
    date_added: '2026-02-11',
  },
  {
    name: 'Vivici',
    country: 'Netherlands',
    stage: 'Seed',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Animal-free dairy proteins via precision fermentation, backed by dsm-firmenich and Fonterra.',
    date_added: '2026-02-11',
  },
  {
    name: 'Nutropy',
    country: 'France',
    stage: 'Seed',
    funding: '€7M',
    funding_num: 7,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Produces animal-free casein through precision fermentation for B2B dairy ingredient supply.',
    date_added: '2026-02-11',
  },
  {
    name: '\u00c4io',
    country: 'Estonia',
    stage: 'Pre-Seed',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Biomass Fermentation',
    segment: 'Fats & Oils',
    industry: 'Biotechnology',
    description:
      'Palm oil replacement using fermented lipid-rich yeast biomass, backed by Kost Capital.',
    date_added: '2026-02-11',
  },
  {
    name: 'Revyve',
    country: 'Belgium',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Sustainability & Waste Management',
    technology: 'Upcycling',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      "Upcycles spent brewer's yeast into functional proteins and dietary fibers for B2B food.",
    date_added: '2026-02-11',
  },
  {
    name: 'Endless Food Co.',
    country: 'Denmark',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Upcycling',
    segment: 'Functional Ingredient',
    industry: 'Food And Beverage',
    description:
      'Upcycled cocoa alternatives for confectionery manufacturers amid record cocoa prices.',
    date_added: '2026-02-11',
  },
  {
    name: 'Hyperplan',
    country: 'France',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Logistics & Supply Chain',
    technology: 'AI & Data Technologies',
    segment: 'Smart Food Logistics',
    industry: 'Saas',
    description:
      'SaaS platform for agricultural supply chain volatility management using satellite data.',
    date_added: '2026-02-11',
  },
  {
    name: 'De Novo Foodlabs',
    country: 'Denmark',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Precision fermentation protein ingredients for B2B food applications.',
    date_added: '2026-02-11',
  },
  {
    name: 'Corvera',
    country: 'United Kingdom',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Enabler',
    category: 'Logistics & Supply Chain',
    technology: 'Software',
    segment: 'Food Traceability',
    industry: 'Saas',
    description:
      'Food supply chain management platform for end-to-end traceability and logistics.',
    date_added: '2026-02-11',
  },
  {
    name: 'Those Vegan Cowboys',
    country: 'Belgium',
    stage: 'Seed',
    funding: '€6.25M',
    funding_num: 6.25,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Animal-free casein via precision fermentation for the cheese industry.',
    date_added: '2026-02-11',
  },
  {
    name: 'NPHarvest',
    country: 'Finland',
    stage: 'Early Stage',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Sustainability & Waste Management',
    technology: 'Mechanical Process',
    segment: 'Functional Ingredient',
    industry: 'Environmental Services',
    description:
      'Recovers nitrogen and phosphorus nutrients from waste streams for food-grade applications.',
    date_added: '2026-02-11',
  },
  {
    name: 'Nutrumami',
    country: 'Denmark',
    stage: 'Pre-Seed',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Flavor & Texture Development',
    technology: 'Traditional Fermentation',
    segment: 'Flavor Enhancer',
    industry: 'Food And Beverage',
    description:
      'Novel umami flavour ingredients for B2B food applications, backed by Kost Capital.',
    date_added: '2026-02-11',
  },
  {
    name: 'Verley',
    country: 'France',
    stage: 'Seed',
    funding: 'Undisclosed',
    funding_num: 0,
    ingredient_or_enabler: 'Ingredient',
    category: 'Ingredient Innovation',
    technology: 'Precision Fermentation',
    segment: 'Proteins',
    industry: 'Biotechnology',
    description:
      'Precision fermentation dairy proteins \u2014 first FDA No Questions Letter for PF dairy ingredients.',
    date_added: '2026-02-11',
  },
];

const newsArticles = [
  {
    title: 'EU Commits \u20ac50M to Precision Fermentation and Algae Startups',
    date: '2026-02-11',
    summary:
      'The European Commission has earmarked \u20ac50 million in dedicated funding for precision fermentation and algae startups and SMEs, signaling strong institutional backing for novel food technologies across the bloc.',
    tags: ['funding', 'fermentation', 'regulation'],
    source: 'Vegconomist',
    source_url: 'https://vegconomist.com',
  },
  {
    title: 'Vivici Closes Seed Round for Animal-Free Dairy Proteins',
    date: '2026-02-11',
    summary:
      'Vivici, backed by dsm-firmenich and Fonterra, has closed its seed funding round to advance animal-free dairy proteins produced via precision fermentation.',
    tags: ['funding', 'fermentation'],
    source: 'Vegconomist',
    source_url: 'https://vegconomist.com',
  },
  {
    title:
      'Vitafoods Europe 2026 Startup Challenge Open \u2014 Deadline Feb 20',
    date: '2026-02-11',
    summary:
      'Applications are open for the Vitafoods Europe 2026 Startup Challenge, providing early-stage nutraceutical and food-tech companies a platform to pitch to investors. Deadline is February 20.',
    tags: ['market', 'deals'],
    source: 'Vitafoods Insights',
    source_url: 'https://vitafoodsinsights.com',
  },
  {
    title:
      'Maia Ventures Closes \u20ac55M Debut Fund for European AgriFood Tech',
    date: '2026-02-11',
    summary:
      'Maia Ventures has closed a \u20ac55 million debut fund targeting early-stage European agrifood-tech startups, adding to a wave of new VC capital entering the sector.',
    tags: ['funding', 'market'],
    source: 'Vestbee',
    source_url: 'https://vestbee.com',
  },
  {
    title: 'GLP-1 Adoption in Europe Expected to Accelerate in 2026',
    date: '2026-02-10',
    summary:
      'Analysts expect GLP-1 receptor agonist adoption in Europe to accelerate throughout 2026, creating new opportunities for food and nutraceutical companies developing GLP-1-friendly products.',
    tags: ['glp1', 'market'],
    source: 'FoodNavigator',
    source_url: 'https://foodnavigator.com',
  },
  {
    title:
      'AI in Food & Beverage Market Projected to Reach $179.8B by 2032',
    date: '2026-02-10',
    summary:
      'A new market report projects the global AI in food and beverage market will reach $179.8 billion by 2032, driven by automation, supply chain optimization, and personalized nutrition.',
    tags: ['ai', 'market'],
    source: 'GlobeNewsWire',
    source_url: 'https://globenewswire.com',
  },
  {
    title:
      'BactoLife Raises Over \u20ac30M for Precision-Fermented Functional Proteins',
    date: '2026-02-08',
    summary:
      'BactoLife has raised over \u20ac30 million to scale production of precision-fermented functional proteins targeting both food and pharmaceutical applications.',
    tags: ['funding', 'fermentation'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
  {
    title: 'GLP-1 Friendly Food Wave Arrives in European Retail',
    date: '2026-02-07',
    summary:
      'European retailers are beginning to stock GLP-1-friendly food products as the weight-loss drug trend reshapes consumer dietary preferences and creates a new product category.',
    tags: ['glp1', 'market'],
    source: 'FoodNavigator',
    source_url: 'https://foodnavigator.com',
  },
  {
    title:
      'Verley Receives First FDA No Questions Letter for Precision Fermentation Dairy',
    date: '2026-02-05',
    summary:
      'French startup Verley has received the first-ever FDA No Questions Letter for precision-fermented dairy ingredients, a landmark regulatory milestone for the sector.',
    tags: ['fermentation', 'regulation'],
    source: 'PPTI News',
    source_url: 'https://pptinews.com',
  },
  {
    title: 'Alternative Protein Market Forecast: $76.8B by 2032',
    date: '2026-02-04',
    summary:
      'The global alternative protein market is forecast to reach $76.8 billion by 2032, with precision fermentation and cultivated meat driving the next wave of growth.',
    tags: ['altprotein', 'market'],
    source: 'ResearchAndMarkets',
    source_url: 'https://researchandmarkets.com',
  },
  {
    title:
      'EU Positions Alternative Proteins as Strategic Industrial Sector',
    date: '2026-02-04',
    summary:
      'The European Union has formally positioned alternative proteins as a strategic industrial sector, paving the way for dedicated regulatory frameworks and public investment.',
    tags: ['altprotein', 'regulation'],
    source: 'Food & Drink International',
    source_url: 'https://foodanddrinkinternational.com',
  },
  {
    title: 'Nutri-Score Backlash: Major Brands Drop Labels in Germany',
    date: '2026-02-03',
    summary:
      'Several major food brands have dropped Nutri-Score labels in Germany amid growing industry backlash and consumer confusion over the front-of-pack nutrition rating system.',
    tags: ['regulation', 'market'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
  {
    title:
      'AgriFoodTech Enters \'New Phase\' \u2014 Discipline Over Discipline',
    date: '2026-02-01',
    summary:
      'Industry analysts describe agrifood-tech as entering a new phase where investor discipline, proven unit economics, and clear paths to profitability are replacing hype-driven funding.',
    tags: ['funding', 'market'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
  {
    title:
      'Solar Foods Factory 01 Hits 160 Tons/Year Solein Production',
    date: '2026-01-28',
    summary:
      "Solar Foods' Factory 01 has reached 160 tons per year of Solein production capacity, marking a significant commercial-scale milestone for gas fermentation protein.",
    tags: ['fermentation', 'altprotein'],
    source: 'Vegconomist',
    source_url: 'https://vegconomist.com',
  },
  {
    title:
      'The Protein Brewery Secures \u20ac2.3M EU Grant for Mycoprotein Scaling',
    date: '2026-01-27',
    summary:
      'The Protein Brewery has secured a \u20ac2.3 million EU grant to scale its mycoprotein production, supporting the transition from pilot to commercial-scale manufacturing.',
    tags: ['funding', 'fermentation'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
  {
    title:
      'Novo Nordisk Wegovy Pill Launches at $149/Month \u2014 Food Industry Braces',
    date: '2026-01-25',
    summary:
      "Novo Nordisk's oral Wegovy pill has launched at $149 per month, significantly expanding GLP-1 accessibility and prompting the food industry to prepare for shifting consumer eating patterns.",
    tags: ['glp1', 'market'],
    source: 'NutritionInsight',
    source_url: 'https://nutritioninsight.com',
  },
  {
    title:
      'Mycophyto Raises \u20ac16M for Fungi-Based Agricultural Biosolutions',
    date: '2026-01-22',
    summary:
      'Mycophyto has raised \u20ac16 million to advance its fungi-based biosolutions for agriculture, targeting sustainable crop protection and yield improvement.',
    tags: ['funding', 'sustainability'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
  {
    title: 'Hershey Q4 Profits Collapse 59.9% as Cocoa Prices Soar',
    date: '2026-01-20',
    summary:
      'Hershey reported a 59.9% collapse in Q4 profits driven by soaring cocoa prices, accelerating industry interest in upcycled and alternative cocoa ingredients.',
    tags: ['market', 'deals'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
  {
    title: 'Food Processing Automation Market to Hit $38.6B by 2030',
    date: '2026-01-18',
    summary:
      'The global food processing automation market is projected to reach $38.6 billion by 2030, driven by labor shortages, AI integration, and demand for consistent product quality.',
    tags: ['ai', 'market'],
    source: 'Industry Reports',
    source_url: 'https://industryreports.com',
  },
  {
    title: 'Hydrosat Closes \u20ac51M for Agricultural Satellite Intelligence',
    date: '2026-01-15',
    summary:
      'Hydrosat has closed a \u20ac51 million round to expand its agricultural satellite intelligence platform, providing real-time crop monitoring and yield prediction for the food supply chain.',
    tags: ['funding', 'ai'],
    source: 'DigitalFoodLab',
    source_url: 'https://digitalfoodlab.com',
  },
];

const marketSignals = [
  {
    direction: 'up',
    text: '<strong>EU commits \u20ac50M</strong> specifically to precision fermentation and algae startups and SMEs',
    sort_order: 1,
    active: true,
  },
  {
    direction: 'up',
    text: '<strong>New VC capital deploying</strong>: Maia Ventures (\u20ac55M), Nordic FoodTech (\u20ac40M), Day One Capital (\u20ac45M) all active',
    sort_order: 2,
    active: true,
  },
  {
    direction: 'up',
    text: "<strong>Europe's global share</strong> of foodtech funding rose from 14% (2020) to 30% (2024), cementing hub status",
    sort_order: 3,
    active: true,
  },
  {
    direction: 'up',
    text: '<strong>Precision fermentation</strong> milestone \u2014 Verley receives first FDA No Questions Letter for PF dairy',
    sort_order: 4,
    active: true,
  },
  {
    direction: 'up',
    text: '<strong>GLP-1 food opportunity</strong> expanding to EU; Vitafoods 2026 spotlight on nutraceutical GLP-1 support',
    sort_order: 5,
    active: true,
  },
  {
    direction: 'neutral',
    text: '<strong>Seed funding tightening</strong> \u2014 VCs demand proven unit economics over ambitious narratives',
    sort_order: 6,
    active: true,
  },
  {
    direction: 'down',
    text: '<strong>EU foodtech equity</strong> fell 22.6% YoY ($512M in 2025 vs $662M in 2024 across 59 rounds)',
    sort_order: 7,
    active: true,
  },
  {
    direction: 'up',
    text: '<strong>Cocoa crisis driving innovation</strong>: Hershey Q4 profits down 59.9%, upcycled cocoa alternatives gaining traction',
    sort_order: 8,
    active: true,
  },
];

const seenStartups = companies.map((c) => ({
  name: c.name,
  first_seen_date: c.date_added,
}));

const scanLogEntries = [
  {
    scan_date: '2026-02-10',
    new_companies_found: 15,
    total_companies_after: 15,
    new_articles_found: 0,
    status: 'success',
  },
  {
    scan_date: '2026-02-11',
    new_companies_found: 13,
    total_companies_after: 28,
    new_articles_found: 0,
    status: 'success',
  },
];

// ---------------------------------------------------------------------------
// Seed functions
// ---------------------------------------------------------------------------

async function seedCompanies() {
  const { data, error } = await supabase
    .from('companies')
    .upsert(companies, { onConflict: 'name' })
    .select();

  if (error) {
    console.error('Error seeding companies:', error.message);
    return 0;
  }
  console.log(`Companies: upserted ${data.length} rows`);
  return data.length;
}

async function seedNewsArticles() {
  const rows = newsArticles.map((a) => ({
    ...a,
    slug: slugify(a.title),
  }));

  const { data, error } = await supabase
    .from('news_articles')
    .upsert(rows, { onConflict: 'slug' })
    .select();

  if (error) {
    console.error('Error seeding news_articles:', error.message);
    return 0;
  }
  console.log(`News articles: upserted ${data.length} rows`);
  return data.length;
}

async function seedMarketSignals() {
  // For market signals we delete-then-insert to keep it idempotent,
  // since there is no natural unique key besides the text itself.
  const { error: delError } = await supabase
    .from('market_signals')
    .delete()
    .gte('sort_order', 0); // deletes all rows (sort_order is always >= 0)

  if (delError) {
    console.error('Error clearing market_signals:', delError.message);
    return 0;
  }

  const { data, error } = await supabase
    .from('market_signals')
    .insert(marketSignals)
    .select();

  if (error) {
    console.error('Error seeding market_signals:', error.message);
    return 0;
  }
  console.log(`Market signals: inserted ${data.length} rows`);
  return data.length;
}

async function seedSeenStartups() {
  const { data, error } = await supabase
    .from('seen_startups')
    .upsert(seenStartups, { onConflict: 'name' })
    .select();

  if (error) {
    console.error('Error seeding seen_startups:', error.message);
    return 0;
  }
  console.log(`Seen startups: upserted ${data.length} rows`);
  return data.length;
}

async function seedScanLog() {
  // Delete existing scan_log entries for these dates, then re-insert
  const dates = scanLogEntries.map((e) => e.scan_date);
  const { error: delError } = await supabase
    .from('scan_log')
    .delete()
    .in('scan_date', dates);

  if (delError) {
    console.error('Error clearing scan_log:', delError.message);
    return 0;
  }

  const { data, error } = await supabase
    .from('scan_log')
    .insert(scanLogEntries)
    .select();

  if (error) {
    console.error('Error seeding scan_log:', error.message);
    return 0;
  }
  console.log(`Scan log: inserted ${data.length} rows`);
  return data.length;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  console.log('=== Food Tech Startup Tracker — Seed Script ===\n');
  console.log(`Supabase URL: ${supabaseUrl}\n`);

  await seedCompanies();
  await seedNewsArticles();
  await seedMarketSignals();
  await seedSeenStartups();
  await seedScanLog();

  console.log('\nDone! All tables seeded.');
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
