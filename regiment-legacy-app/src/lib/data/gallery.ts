export interface GalleryItem {
    id: number;
    title: string;
    year: number;
    event: 'parade' | 'operations' | 'ceremony' | 'training' | 'heritage';
    description: string;
    imageUrl: string;
}

export const galleryItems: GalleryItem[] = [
    { id: 1, title: "Regiment Raising Day Parade", year: 1982, event: "parade", description: "The inaugural raising day ceremony marking the birth of the regiment.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 2, title: "First Operational Deployment", year: 1985, event: "operations", description: "Troops deploying to the western border for the first operational assignment.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 3, title: "Award Ceremony 1988", year: 1988, event: "ceremony", description: "Award ceremony recognizing exemplary service during border operations.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 4, title: "Operation Rakshak Deployment", year: 1990, event: "operations", description: "Regiment deploying for counter-insurgency operations in the Kashmir Valley.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 5, title: "Jungle Warfare Training", year: 1992, event: "training", description: "Specialized jungle warfare training in Northeast India.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 6, title: "Republic Day Parade 1995", year: 1995, event: "parade", description: "Regiment contingent marching at the Republic Day Parade, New Delhi.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 7, title: "Operation Vijay - Dras Sector", year: 1999, event: "operations", description: "Troops in action during the Kargil War in the Dras sector.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 8, title: "Kargil Victory Celebration", year: 1999, event: "ceremony", description: "Victory celebration after the successful completion of Operation Vijay.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 9, title: "Gallantry Awards Ceremony", year: 2000, event: "ceremony", description: "President presenting gallantry awards to regiment personnel for Kargil bravery.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 10, title: "UN Peacekeeping - Congo", year: 2004, event: "operations", description: "Regiment personnel during UN peacekeeping mission in the Democratic Republic of Congo.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 11, title: "High Altitude Training Camp", year: 2009, event: "training", description: "Pre-induction training for Siachen Glacier deployment.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 12, title: "Siachen Glacier Post", year: 2010, event: "operations", description: "Life at the world's highest battlefield - Siachen Glacier at 20,000 feet.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 13, title: "Regiment Silver Jubilee", year: 2007, event: "heritage", description: "Silver Jubilee celebrations marking 25 years of the regiment.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 14, title: "Cross-Border Operations 2016", year: 2016, event: "operations", description: "Preparation for surgical strikes across the LoC.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 15, title: "Drone Integration Training", year: 2024, event: "training", description: "Modern warfare training with integrated drone systems.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 16, title: "Regiment's 40th Anniversary", year: 2022, event: "heritage", description: "Grand celebration of 40 years of distinguished service to the nation.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 17, title: "Digital Warfare Lab", year: 2025, event: "training", description: "State-of-the-art digital warfare laboratory for next-gen capability building.", imageUrl: "/gallery/placeholder.jpg" },
    { id: 18, title: "Annual Day Parade 2026", year: 2026, event: "parade", description: "Current year's Raising Day parade showcasing the regiment's strength.", imageUrl: "/gallery/placeholder.jpg" },
];

export const eventLabels: Record<string, string> = {
    parade: 'Parades',
    operations: 'Operations',
    ceremony: 'Ceremonies',
    training: 'Training',
    heritage: 'Heritage'
};
