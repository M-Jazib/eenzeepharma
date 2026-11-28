export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  imageUrl: string;
  author: string;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "eenzee-pharma-expands-sterile-manufacturing-unit",
    title: "Eenzee Pharma Unveils Expanded High-Tech Sterile Injectable Facility",
    category: "Corporate Expansion",
    date: "November 14, 2026",
    readTime: "4 min read",
    summary: "New state-of-the-art Class A/B cleanroom suites commissioned to boost parenteral capacity for both livestock infusions and human therapeutics.",
    content: [
      "Eenzee Pharma has formally inaugurated its newly expanded sterile injectable manufacturing suite, doubling production capacity for parenteral livestock infusions and essential human healthcare therapeutics.",
      "The newly commissioned facility incorporates automated German vial washing, depyrogenation tunnels, and laminar airflow filling stations designed in strict accordance with the latest cGMP standards.",
      "Speaking at the commissioning event, the Chief Operating Officer emphasized that this strategic capital investment reinforces Eenzee Pharma's commitment to delivering reliable, contamination-free medicine for both veterinary and human wellness.",
      "Commercial batches of large-volume calcium borogluconate infusions and paracetamol intravenous solutions will begin dispatches this quarter to fulfill rising clinical demand."
    ],
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    author: "Corporate Communications Team"
  },
  {
    slug: "advances-in-poultry-gut-health-and-biosecurity",
    title: "Advancing Poultry Gut Health: Next-Generation Water-Soluble Formulations",
    category: "Veterinary Science",
    date: "October 28, 2026",
    readTime: "5 min read",
    summary: "R&D team presents findings on micro-encapsulated organic acids and targeted polypeptide antimicrobials for managing necrotic enteritis without compromising bird growth.",
    content: [
      "In commercial broiler production, maintaining intestinal integrity remains the cornerstone of flock health, feed conversion efficiency, and flock uniformity.",
      "Eenzee Pharma's veterinary scientific division recently hosted an insightful symposium discussing modern nutritional interventions and targeted antimicrobial strategies to mitigate necrotic enteritis in broilers.",
      "The presentation underscored the efficacy of combined targeted therapies such as Colist-Max alongside water acidification and biosecurity protocols.",
      "Over 120 leading commercial poultry producers, farm managers, and veterinary consultants attended the symposium, praising Eenzee Pharma's evidence-based technical support."
    ],
    imageUrl: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=80",
    author: "Dr. Tariq Mahmood (Head of Veterinary Science)"
  },
  {
    slug: "annual-dairy-livestock-expo-participation",
    title: "Eenzee Pharma Showcases Bovine Therapeutics at National Dairy & Livestock Expo",
    category: "Exhibitions & Events",
    date: "September 15, 2026",
    readTime: "3 min read",
    summary: "Presenting innovative metabolic therapies and sustained-release antimicrobials to progressive dairy farmers and cattle breeders.",
    content: [
      "At the annual National Dairy & Livestock Exhibition, Eenzee Pharma’s corporate stall drew overwhelming interest from dairy farmers, progressive livestock owners, and veterinary professionals.",
      "The spotlight was on Eenzee's advanced metabolic portfolio, specifically Calci-Gold Borogluconate Infusions and Rumen-Boost digestive stabilizers designed to combat milk fever and ruminal acidosis during peak lactation.",
      "Visitors engaged with our field veterinary team for on-spot consultations regarding transitional cow management, dry cow therapy, and mastitis prevention programs.",
      "We express our gratitude to all delegates and partners who visited our booth and reaffirmed their trust in Eenzee Pharma as 'The another name of Quality products'."
    ],
    imageUrl: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1000&q=80",
    author: "Livestock Division Marketing"
  },
  {
    slug: "enhancing-batch-quality-assurance-analytical-testing",
    title: "Upgrading In-House Analytical Testing with Advanced HPLC Instrumentation",
    category: "Quality Assurance",
    date: "August 20, 2026",
    readTime: "4 min read",
    summary: "Investment in multi-detector High Performance Liquid Chromatography equipment deepens Eenzee Pharma's analytical precision and assay validation.",
    content: [
      "Upholding our motto 'The another name of Quality products', Eenzee Pharma has integrated cutting-edge HPLC chromatography systems with photo-diode array detection into its central Quality Control laboratory.",
      "This upgrade allows for ultra-sensitive impurity profiling, simultaneous multi-component active ingredient assays, and accelerated real-time stability verification.",
      "Our quality management team continuously raises the benchmark for pharmaceutical validation, ensuring that every batch leaving the facility fulfills the highest international pharmacopeial criteria.",
      "Continued investments in analytical capabilities safeguard clinical efficacy and foster long-term customer confidence."
    ],
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
    author: "Quality Assurance Directorate"
  }
];
