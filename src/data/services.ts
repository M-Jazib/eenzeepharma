export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: string;
  capabilities: string[];
  imageUrl: string;
}

export const servicesData: Service[] = [
  {
    id: "manufacturing",
    title: "Pharmaceutical Manufacturing",
    shortDescription: "State-of-the-art cGMP certified facilities producing oral liquids, tablets, sterile injectables, and water-soluble powders.",
    description: "Our modern manufacturing complex operates with dedicated production zones designed to eliminate cross-contamination. Utilizing high-speed automated filling lines, precision blenders, and cleanrooms adhering to Class 100/10,000 standards, Eenzee Pharma ensures every batch meets international pharmacopeial criteria.",
    iconName: "Factory",
    capabilities: [
      "Sterile Large & Small Volume Parenterals (LVP/SVP)",
      "Oral Powders & Feed Supplements Blending",
      "Liquid Oral Suspensions & Solutions Formulation",
      "Tablet Compression & Film/Enteric Coating",
      "Automated High-Speed Blister & Strip Packaging"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "quality-assurance",
    title: "Quality Assurance & Control",
    shortDescription: "Exhaustive physicochemical and microbiological analysis from raw material quarantine to finished product release.",
    description: "Quality is embedded at every stage of the lifecycle at Eenzee Pharma. Our analytical testing laboratories are equipped with validated High-Performance Liquid Chromatography (HPLC), UV-Vis Spectrophotometers, FTIR, dissolution testers, and environmental stability chambers running continuous climatic stress tests.",
    iconName: "ShieldCheck",
    capabilities: [
      "Comprehensive Raw Material & Excipient Assay",
      "In-Process Quality Controls (IPQC) at every stage",
      "ICH-compliant Long-Term & Accelerated Stability Testing",
      "Sterility, Endotoxin, and Microbial Limit Testing",
      "Total Batch Traceability & Certificate of Analysis (CoA) Generation"
    ],
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "research-development",
    title: "Research & Development (R&D)",
    shortDescription: "Innovating customized delivery systems, enhanced bioavailability matrices, and stabilized veterinary solutions.",
    description: "Our dedicated pharmaceutical scientists and veterinary pharmacologists focus on developing next-generation therapeutic solutions. We research innovative carrier technologies that enhance the shelf-life, solubility, and therapeutic efficacy of vital active pharmaceutical ingredients (APIs).",
    iconName: "FlaskConical",
    capabilities: [
      "Novel Drug Delivery & Controlled-Release Systems",
      "Palatability & Solubility Optimization for Poultry Water Lines",
      "Synergistic Combination Formulations Development",
      "Pre-formulation Studies & Excipient Compatibility",
      "Technology Transfer & Continuous Process Verification"
    ],
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "distribution",
    title: "Cold-Chain Logistics & Distribution",
    shortDescription: "A resilient national distribution network guaranteeing thermal integrity and prompt delivery across healthcare and farming sectors.",
    description: "Maintaining drug efficacy requires uncompromised logistics. Eenzee Pharma maintains dedicated warehousing and transit infrastructure with real-time digital temperature monitoring to guarantee that vaccines, antibiotics, and biologicals arrive in optimal condition.",
    iconName: "Truck",
    capabilities: [
      "2°C to 8°C Monitored Cold Chain Storage & Transit",
      "Extensive Distribution Footprint across Farming Belts & Urban Centers",
      "Automated Inventory Batch Tracking & First-Expiry-First-Out (FEFO)",
      "Tamper-Evident Packaging & Rapid Dispatch Protocols"
    ],
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "technical-support",
    title: "Veterinary Technical Support",
    shortDescription: "Expert veterinary advisory services, flock health diagnostic audits, and customized farm biosecurity programs.",
    description: "We partner directly with farmers, livestock managers, and veterinarians. Our team of qualified veterinarians provides on-site diagnostics, post-mortem audits, water sanitation reviews, and tailored preventive health regimens to maximize flock and herd productivity.",
    iconName: "Stethoscope",
    capabilities: [
      "On-farm Clinical Disease Assessment & Post-Mortem Support",
      "Farm Biosecurity & Disinfection Advisory Programs",
      "Water Quality Testing & Medication Delivery Optimization",
      "Farmer Education Workshops & Technical Training Seminars"
    ],
    imageUrl: "https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=1000&q=80"
  }
];
