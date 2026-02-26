export interface Victory {
    id: number;
    name: string;
    category: 'war_ops' | 'internal_security' | 'peace_missions' | 'special';
    year: number;
    location: string;
    description: string;
    medal: string;
    colonelId: number;
    casualties: string;
    duration: string;
}

export const victories: Victory[] = [
    {
        id: 1,
        name: "Operation Rakshak",
        category: "internal_security",
        year: 1990,
        location: "Kashmir Valley, J&K",
        description: "Deployed as part of Operation Rakshak in the Kashmir Valley. The regiment conducted sustained counter-insurgency operations across multiple districts, neutralizing militant hideouts and restoring civil administration in key areas. Demonstrated exceptional restraint and professionalism in urban operations.",
        medal: "Ati Vishisht Seva Medal",
        colonelId: 3,
        casualties: "4 KIA, 12 WIA",
        duration: "18 months"
    },
    {
        id: 2,
        name: "Operation Vijay (Kargil War)",
        category: "war_ops",
        year: 1999,
        location: "Dras-Kargil Sector, J&K",
        description: "The regiment's finest hour. Tasked with recapturing strategic heights in the Dras sector at altitudes exceeding 16,000 feet. Under withering enemy fire, the regiment launched multiple assaults over 45 days, culminating in the capture of Point 4875. The operation demonstrated extraordinary courage, tactical brilliance, and indomitable spirit.",
        medal: "Vir Chakra, Battle Honour",
        colonelId: 6,
        casualties: "11 KIA, 28 WIA",
        duration: "45 days"
    },
    {
        id: 3,
        name: "Operation Parakram",
        category: "war_ops",
        year: 2002,
        location: "International Border, Rajasthan",
        description: "Mobilized as part of India's largest military deployment post-Parliament attack. The regiment occupied forward positions along the International Border, maintaining combat readiness for 10 months under Operation Parakram. Demonstrated sustained operational capability and logistical excellence during the prolonged standoff.",
        medal: "Sena Medal",
        colonelId: 7,
        casualties: "2 KIA (mine accidents)",
        duration: "10 months"
    },
    {
        id: 4,
        name: "UN Mission - MONUSCO",
        category: "peace_missions",
        year: 2004,
        location: "Democratic Republic of Congo",
        description: "Deployed under the United Nations Organization Stabilization Mission. The regiment was responsible for protecting civilian populations in the volatile Ituri province. Conducted extensive patrols, disarmed militia groups, and established safe zones for displaced populations. Earned commendation from the UN Force Commander.",
        medal: "United Nations Medal",
        colonelId: 8,
        casualties: "1 KIA, 3 WIA",
        duration: "12 months"
    },
    {
        id: 5,
        name: "Operation Hifazat",
        category: "internal_security",
        year: 2007,
        location: "Kupwara-Handwara, J&K",
        description: "Counter-infiltration and area domination operations in the dense forests of Kupwara district. The regiment intercepted and neutralized multiple infiltration attempts along the Line of Control, recovering significant quantities of arms and ammunition. Intelligence-led operations resulted in the capture of key militant operatives.",
        medal: "Sena Medal (Gallantry)",
        colonelId: 9,
        casualties: "3 KIA, 8 WIA",
        duration: "24 months"
    },
    {
        id: 6,
        name: "Siachen Deployment",
        category: "special",
        year: 2010,
        location: "Siachen Glacier, Ladakh",
        description: "One of the most challenging deployments in the regiment's history. Manned posts at altitudes above 20,000 feet on the Siachen Glacier, the world's highest battlefield. Maintained operational readiness in temperatures dropping to -60°C with wind chill factor. Every soldier demonstrated superhuman endurance and unwavering commitment to duty.",
        medal: "High Altitude Service Medal, COAS Commendation",
        colonelId: 10,
        casualties: "2 KIA (weather-related)",
        duration: "3 months rotation"
    },
    {
        id: 7,
        name: "Operation Randori Behak",
        category: "internal_security",
        year: 2013,
        location: "Keran Sector, J&K",
        description: "Major anti-infiltration operation in the Keran sector following intelligence inputs of a large-scale infiltration attempt. The regiment executed a brilliant area domination plan, setting up layered ambushes that intercepted and neutralized the entire infiltrating group. The operation was hailed as a textbook example of counter-infiltration success.",
        medal: "Sena Medal (Gallantry), GOC-in-C Commendation",
        colonelId: 11,
        casualties: "1 KIA, 5 WIA",
        duration: "21 days"
    },
    {
        id: 8,
        name: "Cross-Border Surgical Strike",
        category: "special",
        year: 2016,
        location: "Along LoC, J&K",
        description: "Participated in the historic cross-border surgical strikes following the Uri attack. The regiment's special operations teams crossed the Line of Control under cover of darkness and struck multiple militant launch pads. The precision operation delivered a powerful message and marked a paradigm shift in India's counter-terrorism strategy.",
        medal: "Kirti Chakra, Mentioned in Despatches",
        colonelId: 12,
        casualties: "0 KIA, 2 WIA",
        duration: "Single night operation"
    },
    {
        id: 9,
        name: "Operation Snow Leopard",
        category: "special",
        year: 2020,
        location: "Eastern Ladakh",
        description: "Rapid deployment to Eastern Ladakh during the standoff with Chinese forces. The regiment was among the first units to reach the contested areas, occupying dominant heights and establishing defensive positions. Their swift deployment and firm posture contributed significantly to the eventual disengagement process.",
        medal: "Sena Medal, GOC-in-C Commendation",
        colonelId: 14,
        casualties: "0 KIA, 4 WIA",
        duration: "8 months"
    },
    {
        id: 10,
        name: "Operation Desert Shield",
        category: "war_ops",
        year: 2023,
        location: "Thar Desert, Rajasthan",
        description: "Major integrated warfare exercise simulating full-spectrum operations in the desert theater. The regiment demonstrated exceptional capability in mechanized warfare, drone integration, and cyber-enabled operations. Declared the best performing unit in the exercise by the Exercise Director.",
        medal: "COAS Unit Citation, Best Unit Award",
        colonelId: 14,
        casualties: "N/A (Exercise)",
        duration: "30 days"
    }
];

export const categoryLabels: Record<string, string> = {
    war_ops: 'War Operations',
    internal_security: 'Internal Security',
    peace_missions: 'Peace Missions',
    special: 'Special Operations'
};

export const categoryColors: Record<string, string> = {
    war_ops: 'text-accent-red',
    internal_security: 'text-accent-amber',
    peace_missions: 'text-accent-blue',
    special: 'text-accent-cyan'
};
