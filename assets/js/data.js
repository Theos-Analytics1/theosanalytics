/* Portfolio data. Every finding below comes from the Theos Analytics report summaries.
   Edit this file to add, change or remove an analysis; the portfolio page and the home page both read it. */
window.THEOS_WORK = [
  {
    id: 'asos', name: 'ASOS', sector: 'retail', sectorLabel: 'Retail & e-commerce', kind: 'Digital strategy', region: 'UK',
    scope: 'Full digital strategy audit with customer acquisition benchmarking against Boohoo, Zalando, H&M and SHEIN.',
    frameworks: ['RACE', '7Ps', 'STP'],
    stat: '42', statLabel: 'page executive strategy report with KPI dashboard',
    findings: [
      'Three under-leveraged acquisition channels compared with top-performing competitors.',
      'Retention rate 12% below the Zalando benchmark, mapped and quantified.',
      'A social commerce pivot recommended, backed by Gen Z behaviour data.'
    ],
    viz: { type: 'bars', title: 'Digital performance index', hl: 'ASOS', items: [['SHEIN', 91], ['Zalando', 84], ['ASOS', 72], ['H&M', 68], ['Boohoo', 61]], max: 100 }
  },
  {
    id: 'sainsburys-tesco', name: "Sainsbury's vs Tesco", sector: 'retail', sectorLabel: 'Retail & e-commerce', kind: 'Competitive intelligence', region: 'UK',
    scope: 'Head-to-head benchmarking of pricing, digital UX, loyalty return, supply chain resilience and market share trajectory.',
    frameworks: ["Porter's 5 Forces", 'Value Chain'],
    stat: '8pt', statLabel: 'Tesco Clubcard retention advantage, quantified',
    findings: [
      "Tesco Clubcard's 8-point customer retention advantage quantified.",
      "A digital personalisation gap of £200M+ identified for Sainsbury's.",
      "Three concrete strategic counter-moves surfaced for Sainsbury's."
    ],
    viz: { type: 'bars', title: 'UK grocery market share (%)', hl: "Sainsbury's", items: [['Tesco', 27], ["Sainsbury's", 15], ['Asda', 14], ['Aldi', 11]], max: 30, suffix: '%' }
  },
  {
    id: 'currys', name: 'Currys PLC', sector: 'retail', sectorLabel: 'Retail & e-commerce', kind: 'Retail strategy', region: 'UK',
    scope: 'Omnichannel strategy audit, digital transformation roadmap and competitive pressure analysis from Amazon, AO and John Lewis.',
    frameworks: ['Omnichannel audit', 'Competitor scoring'],
    stat: '4', statLabel: 'operational efficiency gaps across store and digital',
    findings: [
      'Four operational efficiency gaps identified across in-store and digital.',
      'Amazon and AO competitive threat scored and mapped.',
      'Digital-first pivot roadmap delivered with an 18-month timeline.'
    ],
    viz: { type: 'bars', title: 'Omnichannel capability index', hl: 'Loyalty', items: [['In-store CX', 81], ['Fulfilment', 72], ['Digital UX', 58], ['Loyalty', 44]], max: 100 }
  },
  {
    id: 'uniqlo', name: 'Uniqlo', sector: 'retail', sectorLabel: 'Retail & e-commerce', kind: 'Market entry', region: 'UK · EU',
    scope: 'UK and European market entry analysis, consumer segment mapping and brand positioning against Zara and H&M for the British high street.',
    frameworks: ['STP', 'Brand positioning'],
    stat: '2', statLabel: 'high-street rivals benchmarked: Zara and H&M',
    findings: [
      'Consumer segments mapped for the British high street context.',
      'Brand positioning set out against Zara and H&M.'
    ],
    viz: null
  },
  {
    id: 'unilever-pg', name: 'Unilever vs P&G', sector: 'fmcg', sectorLabel: 'FMCG & consumer', kind: 'Global benchmark', region: 'Global',
    scope: 'Comparative strategy analysis across brand portfolio depth, ESG positioning, pricing architecture in emerging markets and innovation pipeline.',
    frameworks: ['Portfolio analysis', 'ESG benchmarking', 'Pricing review'],
    stat: '4', statLabel: 'white-space opportunities in skincare',
    findings: [
      "P&G's premiumisation strategy against Unilever's volume strategy, and the tension between them, mapped.",
      'ESG credibility risk for Unilever in Asia-Pacific flagged.',
      'Four white-space opportunities surfaced in the skincare segment.'
    ],
    viz: { type: 'leaders', title: 'Who leads, by capability', items: [['Brand equity', 'P&G'], ['ESG leadership', 'Unilever'], ['Innovation rate', 'P&G'], ['Emerging-market reach', 'Unilever']] }
  },
  {
    id: 'godrej', name: 'Godrej Group', sector: 'fmcg', sectorLabel: 'FMCG & consumer', kind: 'International expansion', region: 'India · Global',
    scope: 'Multi-division expansion feasibility for East Africa and Southeast Asia, with ESG benchmarking and competitive landscape analysis.',
    frameworks: ['Market attractiveness matrix', 'ESG benchmarking'],
    stat: 'E. Africa', statLabel: 'identified as the highest-ROI expansion corridor',
    findings: [
      'East Africa identified as the highest-ROI expansion corridor.',
      'ESG performance benchmarked against six global FMCG peers.',
      'White space in home care mapped across three high-growth markets.'
    ],
    viz: { type: 'matrix', title: 'Expansion opportunity matrix (illustrative positions)', items: [['East Africa', .8, .82, true], ['SE Asia', .5, .62, false], ['W. Europe', .22, .7, false]] }
  },
  {
    id: 'gore-tex', name: 'Gore-Tex', sector: 'fmcg', sectorLabel: 'FMCG & consumer', kind: 'Consumer behaviour', region: 'US · EU',
    scope: 'Consumer behaviour and positioning analysis of the B2B2C licensing model, covering sustainability premium and brand dilution risk.',
    frameworks: ['Consumer segmentation', 'Licensing risk'],
    stat: '3', statLabel: 'consumer segments studied for willingness to pay',
    findings: [
      'B2B2C licensing risks and brand dilution exposure mapped.',
      'Sustainability premium willingness-to-pay quantified across segments.',
      'Two brand-protection governance mechanisms recommended.'
    ],
    viz: { type: 'segments', title: 'Consumer segments studied (%)', items: [['Premium outdoor', 41], ['Value-conscious', 35], ['Fashion-led buyers', 24]] }
  },
  {
    id: 'vividpay', name: 'VividPay', sector: 'fintech', sectorLabel: 'Fintech', kind: 'Competitive positioning', region: 'UK',
    scope: 'Competitive positioning against Wise and Revolut Business, B2B customer segment profiling and go-to-market strategy analysis.',
    frameworks: ['Competitor scoring', 'GTM analysis'],
    stat: '2', statLabel: 'underserved B2B payment corridors identified',
    findings: [
      'Two underserved B2B payment corridors identified.',
      'Go-to-market strategy analysed against the leading incumbents.'
    ],
    viz: { type: 'levels', title: 'Competitor threat index, B2B payments', items: [['Wise Business', 'HIGH', 'hi'], ['Revolut Business', 'HIGH', 'hi'], ['Airwallex', 'MED', 'md'], ['Currencycloud', 'LOW', 'lo']] }
  },
  {
    id: 'kreditz', name: 'Kreditz', sector: 'fintech', sectorLabel: 'Fintech', kind: 'Market entry', region: 'Sweden · EU',
    scope: 'Market entry feasibility across four EU jurisdictions, with regulatory landscape and open-banking opportunity mapping.',
    frameworks: ['Regulatory mapping', 'Competitor scoring'],
    stat: '8', statLabel: 'direct competitors in the scoring matrix',
    findings: [
      'Regulatory entry pathway mapped across four EU jurisdictions.',
      'Competitor scoring matrix built for eight direct rivals.'
    ],
    viz: null
  },
  {
    id: 'compass', name: 'Compass Group', sector: 'services', sectorLabel: 'Services & consulting', kind: 'Benchmarking', region: 'UK · EU',
    scope: 'Operational strategy analysis and post-pandemic recovery benchmarking, with expansion feasibility for healthcare and education verticals.',
    frameworks: ['Benchmarking', 'Feasibility study'],
    stat: '2', statLabel: 'verticals assessed: healthcare and education',
    findings: [
      'Post-pandemic recovery benchmarked.',
      'Expansion feasibility assessed for healthcare and education across the UK and Europe.'
    ],
    viz: null
  },
  {
    id: 'bestriskcontrol', name: 'BestRiskControl', sector: 'services', sectorLabel: 'Services & consulting', kind: 'International expansion', region: 'Multi-market',
    scope: 'International expansion strategy across four target markets, with competitor mapping, regulatory risk analysis and market sizing.',
    frameworks: ['Market sizing', 'Regulatory risk', 'Competitor mapping'],
    stat: '4', statLabel: 'target markets assessed',
    findings: [
      'Competitors mapped across four target markets.',
      'Regulatory risk analysed and market-entry recommendations set out.'
    ],
    viz: null
  }
];
window.THEOS_SECTORS = [
  ['all', 'All analyses'], ['retail', 'Retail & e-commerce'], ['fmcg', 'FMCG & consumer'], ['fintech', 'Fintech'], ['services', 'Services & consulting']
];
