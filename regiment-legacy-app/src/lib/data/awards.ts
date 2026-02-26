export interface Award {
    id: number;
    name: string;
    year: number;
    recipient: string;
    description: string;
    category: 'gallantry' | 'distinguished' | 'service' | 'special';
    colonelId: number;
}

export const awards: Award[] = [
    {
        id: 1,
        name: "Vir Chakra",
        year: 1999,
        recipient: "Col. Pradeep Verma",
        description: "Awarded for conspicuous gallantry during Operation Vijay (Kargil War). Led the assault on Point 4875 under heavy enemy fire, personally directing the final assault that captured the strategic position.",
        category: "gallantry",
        colonelId: 6
    },
    {
        id: 2,
        name: "Kirti Chakra",
        year: 2016,
        recipient: "Col. Anil Mathur",
        description: "Awarded for extraordinary bravery during the cross-border surgical strikes. Planned and led the special operations team across the LoC, neutralizing multiple terrorist launch pads with zero friendly casualties.",
        category: "gallantry",
        colonelId: 12
    },
    {
        id: 3,
        name: "Shaurya Chakra",
        year: 2002,
        recipient: "Col. Sanjay Pratap Reddy",
        description: "Awarded for valor in counter-terrorism operations in Baramulla. Personally led an assault on a fortified militant hideout, neutralizing four heavily armed terrorists.",
        category: "gallantry",
        colonelId: 7
    },
    {
        id: 4,
        name: "Ati Vishisht Seva Medal",
        year: 1990,
        recipient: "Col. Harinder Pal Singh",
        description: "Awarded for distinguished service of an exceptional order during Operation Rakshak in the Kashmir Valley. Successfully managed counter-insurgency operations across multiple districts.",
        category: "distinguished",
        colonelId: 3
    },
    {
        id: 5,
        name: "Ati Vishisht Seva Medal",
        year: 2011,
        recipient: "Col. Bhupinder Singh Gill",
        description: "Awarded for distinguished service during the regiment's high-altitude deployment in Ladakh. Ensured operational readiness in extreme conditions at the Siachen Glacier.",
        category: "distinguished",
        colonelId: 10
    },
    {
        id: 6,
        name: "Sena Medal (Gallantry)",
        year: 1996,
        recipient: "Col. Arvind Deshmukh",
        description: "Awarded for gallantry during border operations in Rajouri. Personally led a team that intercepted and neutralized an infiltrating group along the LoC.",
        category: "gallantry",
        colonelId: 5
    },
    {
        id: 7,
        name: "Sena Medal (Gallantry)",
        year: 2013,
        recipient: "Col. Deepak Choudhary",
        description: "Awarded for gallantry during Operation Randori Behak. Planned and executed the successful interception of a major infiltration attempt in the Keran sector.",
        category: "gallantry",
        colonelId: 11
    },
    {
        id: 8,
        name: "Vishisht Seva Medal",
        year: 1984,
        recipient: "Col. Rajendra Singh Rathore",
        description: "Awarded for distinguished service in raising and establishing the regiment. Created the foundational framework for the regiment's operational capability.",
        category: "service",
        colonelId: 1
    },
    {
        id: 9,
        name: "United Nations Medal",
        year: 2005,
        recipient: "Col. Ashok Kumar Nair",
        description: "Awarded by the United Nations for exceptional service during the MONUSCO peacekeeping mission in the Democratic Republic of Congo.",
        category: "special",
        colonelId: 8
    },
    {
        id: 10,
        name: "COAS Unit Citation",
        year: 2020,
        recipient: "Regiment (Col. Vivek Tandon)",
        description: "Unit citation from the Chief of Army Staff for the regiment's outstanding performance in the rapid deployment force transformation exercise.",
        category: "special",
        colonelId: 13
    },
    {
        id: 11,
        name: "Mentioned in Despatches",
        year: 1987,
        recipient: "Col. Vikram Singh Chauhan",
        description: "Mentioned in Despatches for exceptional leadership during critical border operations along the western sector.",
        category: "service",
        colonelId: 2
    },
    {
        id: 12,
        name: "COAS Commendation",
        year: 2025,
        recipient: "Col. Arjun Singh Rathod",
        description: "Commendation from the Chief of Army Staff for pioneering the integration of AI-assisted surveillance and drone warfare capabilities in the regiment.",
        category: "special",
        colonelId: 15
    }
];

export const categoryLabels: Record<string, string> = {
    gallantry: 'Gallantry Awards',
    distinguished: 'Distinguished Service',
    service: 'Service Awards',
    special: 'Special Recognition'
};
