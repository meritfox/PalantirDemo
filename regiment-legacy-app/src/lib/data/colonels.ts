export interface Colonel {
  id: number;
  name: string;
  year: number;
  yearEnd: number;
  photo: string;
  posting: string;
  achievement: string;
  awards: string[];
  description: string;
}

export const colonels: Colonel[] = [
  {
    id: 1,
    name: "Col. Rajendra Singh Rathore",
    year: 1982,
    yearEnd: 1985,
    photo: "/colonels/placeholder.jpg",
    posting: "Jodhpur, Rajasthan",
    achievement: "Raised and established the regiment's operational capability",
    awards: ["Vishisht Seva Medal"],
    description: "Founding Commanding Officer who laid the foundation of the regiment's ethos and combat readiness. Established the regiment's training doctrine and operational protocols during the formative years."
  },
  {
    id: 2,
    name: "Col. Vikram Singh Chauhan",
    year: 1985,
    yearEnd: 1988,
    photo: "/colonels/placeholder.jpg",
    posting: "Pathankot, Punjab",
    achievement: "Led regiment through critical border operations",
    awards: ["Sena Medal", "Mentioned in Despatches"],
    description: "Commanded the regiment during a critical period of border tensions. Implemented advanced surveillance techniques and strengthened the regiment's operational preparedness along the western sector."
  },
  {
    id: 3,
    name: "Col. Harinder Pal Singh",
    year: 1988,
    yearEnd: 1991,
    photo: "/colonels/placeholder.jpg",
    posting: "Kupwara, J&K",
    achievement: "Distinguished service in Operation Rakshak",
    awards: ["Ati Vishisht Seva Medal"],
    description: "Successfully led counter-insurgency operations in the Kashmir Valley. Under his leadership, the regiment achieved significant operational success while maintaining exemplary civil-military relations."
  },
  {
    id: 4,
    name: "Col. Manoj Kumar Sharma",
    year: 1991,
    yearEnd: 1994,
    photo: "/colonels/placeholder.jpg",
    posting: "Dimapur, Nagaland",
    achievement: "Modernized regiment with new tactical doctrine",
    awards: ["Vishisht Seva Medal", "COAS Commendation"],
    description: "Spearheaded the modernization of the regiment's tactical capabilities in the Northeast. Introduced new counter-insurgency tactics that became a model for other units operating in similar terrain."
  },
  {
    id: 5,
    name: "Col. Arvind Deshmukh",
    year: 1994,
    yearEnd: 1997,
    photo: "/colonels/placeholder.jpg",
    posting: "Rajouri, J&K",
    achievement: "Operation Vijay preparation & border fortification",
    awards: ["Sena Medal (Gallantry)"],
    description: "Strengthened border defenses and prepared the regiment for high-altitude warfare. His strategic vision during this period laid the groundwork for the regiment's exemplary performance in subsequent operations."
  },
  {
    id: 6,
    name: "Col. Pradeep Verma",
    year: 1997,
    yearEnd: 2000,
    photo: "/colonels/placeholder.jpg",
    posting: "Dras, J&K",
    achievement: "Led regiment heroically during Operation Vijay (Kargil)",
    awards: ["Vir Chakra", "Mentioned in Despatches"],
    description: "Commanded the regiment during the Kargil War with extraordinary valor. Under his leadership, the regiment captured strategic enemy positions at extreme altitudes, earning lasting glory for the unit."
  },
  {
    id: 7,
    name: "Col. Sanjay Pratap Reddy",
    year: 2000,
    yearEnd: 2003,
    photo: "/colonels/placeholder.jpg",
    posting: "Baramulla, J&K",
    achievement: "Excellence in counter-terrorism operations",
    awards: ["Shaurya Chakra", "Sena Medal"],
    description: "Achieved outstanding results in counter-terrorism operations in North Kashmir. Neutralized multiple high-value targets while ensuring minimal civilian casualties, earning wide recognition for the regiment."
  },
  {
    id: 8,
    name: "Col. Ashok Kumar Nair",
    year: 2003,
    yearEnd: 2006,
    photo: "/colonels/placeholder.jpg",
    posting: "Tezpur, Assam",
    achievement: "Successful UN Peacekeeping Mission deployment",
    awards: ["UN Medal", "Vishisht Seva Medal"],
    description: "Led the regiment in its first UN Peacekeeping deployment. The regiment earned praise from the UN command for professionalism, discipline, and effective peace enforcement in challenging conditions."
  },
  {
    id: 9,
    name: "Col. Rajat Mehta",
    year: 2006,
    yearEnd: 2009,
    photo: "/colonels/placeholder.jpg",
    posting: "Udhampur, J&K",
    achievement: "Introduced advanced digital warfare systems",
    awards: ["COAS Commendation", "Sena Medal"],
    description: "Pioneered the adoption of digital communication and surveillance systems in the regiment. Created a technology-first approach to operations that significantly enhanced the unit's intelligence capabilities."
  },
  {
    id: 10,
    name: "Col. Bhupinder Singh Gill",
    year: 2009,
    yearEnd: 2012,
    photo: "/colonels/placeholder.jpg",
    posting: "Leh, Ladakh",
    achievement: "Highest altitude deployment excellence",
    awards: ["Ati Vishisht Seva Medal", "High Altitude Service Medal"],
    description: "Commanded the regiment during its challenging deployment at extreme altitudes in Ladakh. Implemented innovative logistics and welfare measures that ensured combat readiness in one of the world's harshest environments."
  },
  {
    id: 11,
    name: "Col. Deepak Choudhary",
    year: 2012,
    yearEnd: 2015,
    photo: "/colonels/placeholder.jpg",
    posting: "Srinagar, J&K",
    achievement: "Counter-infiltration operations along the LoC",
    awards: ["Sena Medal (Gallantry)", "GOC-in-C Commendation"],
    description: "Led highly successful counter-infiltration operations along the Line of Control. Under his command, the regiment achieved a record number of successful interceptions, significantly reducing infiltration in its area of responsibility."
  },
  {
    id: 12,
    name: "Col. Anil Mathur",
    year: 2015,
    yearEnd: 2018,
    photo: "/colonels/placeholder.jpg",
    posting: "Imphal, Manipur",
    achievement: "Surgical strikes and cross-border operations",
    awards: ["Kirti Chakra", "Mentioned in Despatches"],
    description: "Planned and executed precision cross-border operations that demonstrated the regiment's offensive capability. His leadership during surgical strikes earned the regiment national recognition and multiple commendations."
  },
  {
    id: 13,
    name: "Col. Vivek Tandon",
    year: 2018,
    yearEnd: 2021,
    photo: "/colonels/placeholder.jpg",
    posting: "Ambala, Haryana",
    achievement: "Rapid deployment force transformation",
    awards: ["Vishisht Seva Medal", "COAS Unit Citation"],
    description: "Transformed the regiment into a rapid deployment force with enhanced mobility and firepower. Introduced joint operations training with the Air Force, creating a new paradigm for integrated battle operations."
  },
  {
    id: 14,
    name: "Col. Suresh Rajan",
    year: 2021,
    yearEnd: 2024,
    photo: "/colonels/placeholder.jpg",
    posting: "Tawang, Arunachal Pradesh",
    achievement: "Standoff management along the LAC",
    awards: ["Sena Medal", "GOC-in-C Commendation"],
    description: "Demonstrated exceptional leadership during the eastern sector standoff. His measured yet firm approach to border management earned him praise from the highest echelons of the military command."
  },
  {
    id: 15,
    name: "Col. Arjun Singh Rathod",
    year: 2024,
    yearEnd: 2026,
    photo: "/colonels/placeholder.jpg",
    posting: "Jaisalmer, Rajasthan",
    achievement: "Next-gen warfare integration & digital transformation",
    awards: ["COAS Commendation"],
    description: "Currently leading the regiment through its most ambitious digital transformation. Integrating drone warfare, AI-assisted surveillance, and cyber defense capabilities to prepare the unit for future battlefield challenges."
  }
];
