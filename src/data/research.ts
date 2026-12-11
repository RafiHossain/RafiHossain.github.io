// ---------------------------------------------------------------------------
// Research themes and current research on the home and R&D pages.
// `publications` lists ids from src/content/publications.yaml; those papers are
// shown under the theme automatically.
// ---------------------------------------------------------------------------

// Current and recent research shown in the "Research" section of the home page
// and at the top of the R&D page. `description` accepts Markdown links.
export const ongoing = [
  {
    title: 'UAV-based geospatial modeling to detect species in Texas and assess the effects of urban development',
    description: 'M.S. research, [Department of Natural Resources Management, Texas Tech University](https://www.depts.ttu.edu/nrm/) (Advisor: [Dr. A. H. M. Ali Reza](https://www.depts.ttu.edu/nrm/people/faculty/reza-ali/reza-ali.php))',
    role: 'Graduate Research Assistant',
    period: 'Spring 2027 – present',
  },
  {
    title: 'Optimized geohazard monitoring: A DInSAR, InSAR, and explainable machine learning approach for land subsidence quantification in the deltaic metropolis of Bangladesh',
    description: 'Undergraduate thesis, Department of Urban and Regional Planning, KUET (Supervisor: Mafrid Haydar). [Preprint on SSRN](https://doi.org/10.2139/ssrn.6625860); related paper in [*Natural Hazards Research*](https://doi.org/10.1016/j.nhres.2026.11.013).',
    role: 'B.URP Thesis',
    period: '2025',
  },
];

// Research themes on the R&D page; `publications` lists ids from publications.yaml.
export const themes = [
  {
    title: 'Land subsidence and InSAR',
    text: 'Measuring ground deformation in the deltaic city of Khulna with DInSAR and InSAR time series, and explaining its drivers and spatial susceptibility with interpretable machine learning. This was the focus of my undergraduate thesis.',
    publications: ['insar-xai-nhr-2026', 'thesis-burp', 'sub-dinsar-subsidence'],
  },
  {
    title: 'Climate-related hazard susceptibility',
    text: 'Data-driven susceptibility mapping of forest fire, coastal erosion, floods, drought and thunderstorms in Bangladesh, including projections under future climate scenarios, using remote sensing predictors and ensemble machine learning.',
    publications: ['drought-pce-2027', 'forest-fire-climate-2025', 'coastal-erosion-2025', 'forest-fire-2024', 'sub-coastal-flood', 'sub-flood-backscatter', 'sub-drought-sar', 'sub-thunderstorm'],
  },
  {
    title: 'Urban growth, land transformation and urban climate',
    text: 'Modeling where cities expand, how land use and urban functions change, and how urban heat and humidity respond, by combining night-time lights, thermal and spectral imagery with machine learning, graph neural networks and geostatistics.',
    publications: ['dhaka-urban-expansion-2026', 'urban-functional-zones-2026', 'wet-bulb-scirep-2026', 'uhi-peccii-2026', 'urban-expansion-jum-2025'],
  },
  {
    title: 'Hydrology, water resources and ecosystems',
    text: 'Satellite-driven streamflow modeling, natural spring-based water potential, crop production and soil erosion impacts on ecosystem services, linked to my interest in computational hydrology and groundwater.',
    publications: ['streamflow-hydrology-2026', 'spring-water-potential-2026', 'crop-production-2025', 'sub-soil-erosion', 'iccesd-deforestation-2024', 'iccesd-resource-management-2024'],
  },
  {
    title: 'Transportation, public health and AI for health',
    text: 'Field-based studies of traffic congestion, intersection performance and road-side pollution, together with explainable and deep learning methods for clinical prediction and medical imaging.',
    publications: ['diabetes-xai-qpain-2026', 'brain-tumor-qpain-2026', 'skin-cancer-ssrn-2026', 'sub-od-traffic-congestion', 'prep-intersection-signalization', 'prep-road-pollutants'],
  },
];

// Collaborators, as listed on the previous portfolio.
export const collaborators = [
  { name: 'Mafrid Haydar', role: 'Assistant Professor, Department of URP, KUET; Founder, Geospatial Matrix' },
  { name: 'Sakib Hosan', role: 'Research Assistant, Geospatial Matrix; Graduate student, URP, KUET' },
  { name: 'Reshma Afroz Rimi', role: 'MSc in Community Planning, Alabama A&M University' },
  { name: 'Mahin Rahman', role: 'MSc in Urban and Environmental Planning, Arizona State University' },
];
