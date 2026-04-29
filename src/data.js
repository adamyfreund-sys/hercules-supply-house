export const TEAM = [
  {
    name: 'Dr. Natalia Freund',
    role: 'Principal Investigator',
    bio: 'PhD (2012) from Tel Aviv University. Postdoctoral training at The Rockefeller University, NYC. Joined TAU\'s Department of Clinical Microbiology and Immunology in October 2017.',
    email: 'nfreund@tauex.tau.ac.il',
    avatar: 'pi',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #1a3a6b 50%, #3b82f6 100%)',
  },
  {
    name: 'Dr. Lilach Abramovitz',
    role: 'Lab Manager',
    bio: 'Keeps the lab running smoothly and ensures research operations are efficient and well-coordinated.',
    email: 'lilach2104@gmail.com',
    gradient: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
  },
  {
    name: 'Ron Yefet',
    role: 'MD–PhD Student',
    bio: 'Joined July 2021. Research focus: utilizing naturally developing autoantibodies in cancer to characterize new tumor antigens as biomarkers and therapeutic targets.',
    email: 'ronyefet@mail.tau.ac.il',
    gradient: 'linear-gradient(135deg, #0891b2, #0e7490)',
  },
  {
    name: 'Akanksha',
    role: 'Postdoctoral Researcher',
    bio: 'PhD from IIT Bombay. Prior research on antibiotic resistance. Joined March 2023, studying antibody responses to M. tuberculosis.',
    email: 'akanksha@tauex.tau.ac.il',
    gradient: 'linear-gradient(135deg, #059669, #047857)',
  },
  {
    name: 'Katerina Rakayev',
    role: 'PhD Student',
    bio: 'B.Sc. Biology, Bar-Ilan University. Previous experience at BiomX. Joined October 2024 (direct PhD). Research: antibody responses to Mpox virus.',
    email: 'rakayev@mail.tau.ac.il',
    gradient: 'linear-gradient(135deg, #dc2626, #b91c1c)',
  },
  {
    name: 'Netta Habani',
    role: 'MSc Student',
    bio: 'Graduate student contributing to the lab\'s research on human antibody responses.',
    email: 'nethab97@gmail.com',
    gradient: 'linear-gradient(135deg, #d97706, #b45309)',
  },
  {
    name: 'Hana Nachmani',
    role: 'Administration Manager',
    bio: 'Manages administrative operations for the lab, ensuring seamless coordination and institutional support.',
    email: 'hanan@tauex.tau.ac.il',
    gradient: 'linear-gradient(135deg, #64748b, #475569)',
  },
];

export const RESEARCH = [
  {
    icon: '🦠',
    title: 'SARS-CoV-2 Broadly Neutralizing Antibodies',
    body: 'Isolating anti-SARS-CoV-2 broadly neutralizing antibodies (bNAbs) from convalescent COVID-19 patients to develop next-generation treatments and preventive strategies effective across variants.',
  },
  {
    icon: '🧬',
    title: 'Tuberculosis Antibody Responses',
    body: 'Collaborating with clinical partners to characterize B cell responses to <em>Mycobacterium tuberculosis</em> and isolate inhibiting antibodies — building diagnostics, therapeutics, and vaccine candidates for drug-resistant TB.',
  },
  {
    icon: '🔬',
    title: 'HIV-1 Neutralizing Antibodies',
    body: 'Characterizing novel broadly anti-HIV-1 antibodies from infected patients to identify new antibody-based therapeutics and potential vaccine targets for one of the world\'s most challenging pathogens.',
  },
  {
    icon: '🎗️',
    title: 'Anti-Tumor Antibodies',
    body: 'Leveraging single-cell antibody sequencing to discover new anti-tumor antibodies targeting breast and lung cancer antigens, enabling novel diagnostic tools and clinical immunotherapy applications.',
  },
  {
    icon: '🧠',
    title: 'Vaccination Under Stress',
    body: 'Investigating how stress-induced immune dysregulation impacts antibody production after vaccination — using in vitro models, mouse models, and molecular tools to reveal stress–immunity interactions.',
  },
  {
    icon: '⚗️',
    title: 'Core Methodologies',
    body: 'Single B cell isolation · Single-cell antibody sequencing · Molecular & genetic tools · Computational immunology · In vitro and animal models · Structural characterization',
    dark: true,
  },
];

export const PUBLICATIONS = [
  {
    year: '2025',
    items: [
      {
        title: 'Potent neutralization by antibodies targeting the A28 Mpox protein',
        authors: 'Yefet R, Battini L, Hubert M, et al.',
        journal: 'BioRxiv',
        badge: { label: 'Preprint', cls: 'badge-preprint' },
        url: 'https://www.biorxiv.org/content/10.1101/2025.05.22.655505v1.abstract',
      },
      {
        title: 'Cellular and humoral immune responses to SARS-CoV-2',
        authors: 'Saiag E, Shalit R, Alcalay Y, et al.',
        journal: 'Vaccine, July 2025',
      },
      {
        title: 'Unique Characteristics of Autoantibodies Targeting MET in Breast and Lung Cancer Patients',
        authors: 'Navon M, Ben-Shalom N, Dadiani M, et al.',
        journal: 'JCI Insight, May 2025',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12129041/',
      },
    ],
  },
  {
    year: '2023',
    items: [
      {
        title: 'Evaluation of the Ability of AlphaFold to Predict the Three-Dimensional Structures of Antibodies and Epitopes',
        authors: 'Polonsky K, Pupko T, Freund NT',
        journal: 'Journal of Immunology, November 2023',
        url: 'https://journals.aai.org/jimmunol/article-abstract/211/10/1578/265948/',
      },
      {
        title: 'β2-Adrenergic Signaling Promotes Higher-Affinity B cells and Antibodies',
        authors: 'Ben-Shalom N, Sandbank E, Abramovitz L, et al.',
        journal: 'Brain, Behavior and Immunity, July 2023',
      },
      {
        title: 'Qualitative monitoring of SARS-CoV-2 mRNA vaccination in humans using droplet microfluidics',
        authors: 'Broketa M, Sokal A, Mor M, et al.',
        journal: 'JCI Insight, June 2023',
      },
      {
        title: 'Monkeypox Infection Elicits Strong Serological and B Cell Response to A35R and H3L Antigens',
        authors: 'Yefet R, Friedel N, Tamir H, et al.',
        journal: 'iScience, February 2023',
      },
    ],
  },
  {
    year: '2022',
    items: [
      {
        title: 'Conformational Flexibility in Neutralization of SARS-CoV-2 by Naturally Elicited Anti-SARS-CoV-2 Antibodies',
        authors: 'Li R, Mor M, Ma B, et al.',
        journal: 'Communications Biology, 2022',
      },
      {
        title: 'Anti-TNFα Treatment Impairs Long-Term Immune Responses to COVID-19 mRNA Vaccine in Patients with Inflammatory Bowel Diseases',
        authors: 'Rabinowitz KM, Navon M, Edelman-Klapper H, et al.',
        journal: 'Vaccines, 2022',
        url: 'https://www.mdpi.com/2076-393X/10/8/1186/htm',
      },
    ],
  },
  {
    year: '2021',
    items: [
      {
        title: 'Lower Serologic Response to COVID-19 mRNA Vaccine in Patients with Inflammatory Bowel Diseases Treated with Anti-TNFα',
        authors: 'Edelman-Klapper H, Zittan E, Bar-Gil Shitrit A, et al.',
        journal: 'Gastroenterology, 2021',
      },
      {
        title: 'Walking down the memory lane with SARS-CoV-2 B cells',
        authors: 'Freund NT, Gerlic M, Croker B',
        journal: 'Immunology and Cell Biology, 2021',
        url: 'https://onlinelibrary.wiley.com/doi/10.1111/imcb.12494',
      },
      {
        title: 'Immunogenicity of Pfizer-BioNTech COVID-19 Vaccine in Patients with Inborn Errors of Immunity',
        authors: 'Hagin D, Freund T, Navon M, et al.',
        journal: 'Journal of Allergy and Clinical Immunology, 2021',
      },
      {
        title: 'Unleashing Antibody Responses Against HIV-1',
        authors: 'Ben-Shalom N, Freund NT',
        journal: 'Cell Host & Microbe, 2021',
        badge: { label: 'Cell', cls: 'badge-cell' },
        url: 'https://www.cell.com/cell-host-microbe/fulltext/S1931-3128(21)00231-6',
      },
      {
        title: 'Human Antibodies Targeting a Mycobacterium Transporter Protein Mediate Protection Against Tuberculosis',
        authors: 'Watson A, Li H, Ma B, et al.',
        journal: 'Nature Communications, 2021',
        badge: { label: 'Nature', cls: 'badge-nature' },
        url: 'https://www.nature.com/articles/s41467-021-20930-0',
      },
      {
        title: 'Multi-clonal SARS-CoV-2 Neutralization by Antibodies Isolated from Severe COVID-19 Convalescent Donors',
        authors: 'Mor M, Werbner M, Alter L, et al.',
        journal: 'PLoS Pathogens, 2021',
      },
      {
        title: 'Rapid Seroconversion and Persistent Functional IgG Antibodies in Severe COVID-19 Patients Correlates with an IL-12p70 and IL-33 Signature',
        authors: 'Munitz A, Edry-Botzer L, Itan M, et al.',
        journal: 'Scientific Reports, 2021',
        badge: { label: 'Nature', cls: 'badge-nature' },
        url: 'https://www.nature.com/articles/s41598-021-83019-0',
      },
    ],
  },
  {
    year: 'older',
    label: '2018 & Earlier (Selected)',
    items: [
      {
        title: 'Structural Characterization of a Highly-Potent V3-Targeting Broadly Neutralizing Antibody Bound to Natively Glycosylated HIV-1 Envelope',
        authors: 'Barnes CO, Gristick HB, Freund NT, et al.',
        journal: 'Nature Communications, 2018',
        badge: { label: 'Nature', cls: 'badge-nature' },
        url: 'https://www.nature.com/articles/s41467-018-03632-y',
      },
      {
        title: 'Co-existence of Potent HIV-1 Broadly Neutralizing Antibodies and Antibody-Sensitive Viruses in a Viremic Controller',
        authors: 'Freund NT, Haoqing H, Scharf L, et al.',
        journal: 'Science Translational Medicine, 2017',
        badge: { label: 'Science', cls: 'badge-science' },
        url: 'https://stm.sciencemag.org/content/9/373/eaal2144',
      },
      {
        title: 'Sequential Immunization Elicits Broadly Neutralizing Anti-HIV-1 Antibodies in Ig Knock-In Mice',
        authors: 'Escolano A, Steichen J, Dosenovic P, et al.',
        journal: 'Cell, 2017',
        badge: { label: 'Cell', cls: 'badge-cell' },
        url: 'https://www.cell.com/cell/fulltext/S0092-8674(16)30976-X',
      },
      {
        title: 'A New Glycan-Dependent CD4-Binding Site Neutralizing Antibody Exerts Pressure on HIV-1 In Vivo',
        authors: 'Freund NT, Horwitz JA, Nogueira L, et al.',
        journal: 'PLoS Pathogens, 2015',
        url: 'https://journals.plos.org/plospathogens/article?id=10.1371/journal.ppat.1005238',
      },
    ],
  },
];
