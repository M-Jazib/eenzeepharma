export interface CompanyInfo {
  name: string;
  tagline: string;
  slogan: string;
  description: string;
  established: string;
  headquarters: {
    address: string;
    city: string;
    country: string;
    phone: string;
    altPhone: string;
    email: string;
    supportEmail: string;
    workingHours: string;
  };
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
  values: {
    title: string;
    description: string;
    icon: string;
  }[];
  certificationsPlaceholder: string[];
}

export const companyData: CompanyInfo = {
  name: "Eenzee Pharma",
  tagline: "The another name of Quality products",
  slogan: "Advancing Healthcare Through Innovation & Quality",
  description:
    "Eenzee Pharma was established with a singular conviction: that reliable healthcare begins with uncompromised quality. We manufacture and supply dependable veterinary therapeutics, poultry medicines, and healthcare solutions across Pakistan. By combining rigorous cGMP standards with a genuine understanding of local farm challenges, we work side by side with veterinarians, progressive farmers, and healthcare professionals to protect animal health and sustain agricultural livelihoods.",
  established: "Established 2018",
  headquarters: {
    address: "Plot # 42-B, Industrial Estate Phase II",
    city: "Lahore / Karachi Industrial Corridor",
    country: "Pakistan",
    phone: "+92 (42) 3578-9000",
    altPhone: "+92 (300) 845-7890",
    email: "info@eenzeepharma.com",
    supportEmail: "support@eenzeepharma.com",
    workingHours: "Monday – Saturday: 9:00 AM – 6:00 PM (PKT)",
  },
  stats: [
    {
      value: "300+",
      label: "Pharmaceutical Formulations",
      description: "Covering poultry, livestock, and human therapeutics",
    },
    {
      value: "100%",
      label: "Quality Batch Validation",
      description: "Rigorous laboratory testing at every production phase",
    },
    {
      value: "50+",
      label: "Distribution Hubs",
      description: "Reliable cold-chain & logistical reach nationwide",
    },
    {
      value: "24/7",
      label: "Technical Veterinary Support",
      description: "Expert consultation for farms and healthcare providers",
    },
  ],
  values: [
    {
      title: "Uncompromising Quality",
      description:
        "Every batch complies with stringent pharmacopeial specifications (BP/USP) with comprehensive traceability and analytical documentation.",
      icon: "ShieldCheck",
    },
    {
      title: "Scientific Innovation",
      description:
        "Continuously investing in advanced formulation technologies, bio-enhancers, and stabilized therapeutic delivery systems.",
      icon: "FlaskConical",
    },
    {
      title: "Integrity & Responsibility",
      description:
        "Operating with complete transparency, ethical marketing, and dedicated support for animal welfare and human vitality.",
      icon: "HeartHandshake",
    },
  ],
  certificationsPlaceholder: [
    "cGMP Compliance Verified Facility",
    "ISO 9001:2015 Quality Management Systems",
    "ISO 14001:2015 Environmental Systems",
    "DRAP Registered Formulations",
  ],
};
