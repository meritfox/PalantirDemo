export interface Posting {
    id: number;
    location: string;
    lat: number;
    lng: number;
    year: number;
    yearEnd: number;
    colonelName: string;
    missionType: string;
    description: string;
}

export const postings: Posting[] = [
    {
        id: 1,
        location: "Jodhpur, Rajasthan",
        lat: 26.2389,
        lng: 73.0243,
        year: 1982,
        yearEnd: 1985,
        colonelName: "Col. Rajendra Singh Rathore",
        missionType: "Raising & Establishment",
        description: "Regiment raised and established. Initial training and operational capability development."
    },
    {
        id: 2,
        location: "Pathankot, Punjab",
        lat: 32.2643,
        lng: 75.6421,
        year: 1985,
        yearEnd: 1988,
        colonelName: "Col. Vikram Singh Chauhan",
        missionType: "Border Security",
        description: "Forward deployment along the western border. Surveillance and border patrol operations."
    },
    {
        id: 3,
        location: "Kupwara, J&K",
        lat: 34.5268,
        lng: 74.2541,
        year: 1988,
        yearEnd: 1991,
        colonelName: "Col. Harinder Pal Singh",
        missionType: "Counter Insurgency",
        description: "Deployed for Operation Rakshak. Counter-insurgency operations in the Kashmir Valley."
    },
    {
        id: 4,
        location: "Dimapur, Nagaland",
        lat: 25.9094,
        lng: 93.7270,
        year: 1991,
        yearEnd: 1994,
        colonelName: "Col. Manoj Kumar Sharma",
        missionType: "Counter Insurgency",
        description: "Northeast operations. Tactical modernization and counter-insurgency in Nagaland."
    },
    {
        id: 5,
        location: "Rajouri, J&K",
        lat: 33.3795,
        lng: 74.3117,
        year: 1994,
        yearEnd: 1997,
        colonelName: "Col. Arvind Deshmukh",
        missionType: "Border Defense",
        description: "LoC defense and border fortification. Pre-Kargil preparation phase."
    },
    {
        id: 6,
        location: "Dras, J&K",
        lat: 34.4275,
        lng: 75.7548,
        year: 1997,
        yearEnd: 2000,
        colonelName: "Col. Pradeep Verma",
        missionType: "War Operations",
        description: "Kargil War - Operation Vijay. Battle of Dras sector. Capture of strategic heights."
    },
    {
        id: 7,
        location: "Baramulla, J&K",
        lat: 34.2095,
        lng: 74.3437,
        year: 2000,
        yearEnd: 2003,
        colonelName: "Col. Sanjay Pratap Reddy",
        missionType: "Counter Terrorism",
        description: "Counter-terrorism operations in North Kashmir. Anti-infiltration operations along LoC."
    },
    {
        id: 8,
        location: "Tezpur, Assam",
        lat: 26.6333,
        lng: 92.8000,
        year: 2003,
        yearEnd: 2006,
        colonelName: "Col. Ashok Kumar Nair",
        missionType: "Peace Keeping",
        description: "Pre-deployment training at Tezpur followed by UN Peacekeeping deployment to Congo."
    },
    {
        id: 9,
        location: "Udhampur, J&K",
        lat: 32.9161,
        lng: 75.1322,
        year: 2006,
        yearEnd: 2009,
        colonelName: "Col. Rajat Mehta",
        missionType: "Counter Infiltration",
        description: "Northern Command operations. Digital warfare integration and counter-infiltration."
    },
    {
        id: 10,
        location: "Leh, Ladakh",
        lat: 34.1526,
        lng: 77.5771,
        year: 2009,
        yearEnd: 2012,
        colonelName: "Col. Bhupinder Singh Gill",
        missionType: "High Altitude",
        description: "High altitude deployment including Siachen Glacier. Extreme environment operations."
    },
    {
        id: 11,
        location: "Srinagar, J&K",
        lat: 34.0837,
        lng: 74.7973,
        year: 2012,
        yearEnd: 2015,
        colonelName: "Col. Deepak Choudhary",
        missionType: "Counter Infiltration",
        description: "LoC operations in the Keran sector. Counter-infiltration and area domination."
    },
    {
        id: 12,
        location: "Imphal, Manipur",
        lat: 24.8170,
        lng: 93.9368,
        year: 2015,
        yearEnd: 2018,
        colonelName: "Col. Anil Mathur",
        missionType: "Special Operations",
        description: "Northeast operations. Cross-border surgical strikes and special operations."
    },
    {
        id: 13,
        location: "Ambala, Haryana",
        lat: 30.3752,
        lng: 76.7821,
        year: 2018,
        yearEnd: 2021,
        colonelName: "Col. Vivek Tandon",
        missionType: "Force Transformation",
        description: "Rapid deployment force transformation. Integrated training with Air Force."
    },
    {
        id: 14,
        location: "Tawang, Arunachal Pradesh",
        lat: 27.5860,
        lng: 91.8594,
        year: 2021,
        yearEnd: 2024,
        colonelName: "Col. Suresh Rajan",
        missionType: "LAC Operations",
        description: "Eastern sector deployment. LAC standoff management and border defense."
    },
    {
        id: 15,
        location: "Jaisalmer, Rajasthan",
        lat: 26.9157,
        lng: 70.9083,
        year: 2024,
        yearEnd: 2026,
        colonelName: "Col. Arjun Singh Rathod",
        missionType: "Digital Warfare",
        description: "Current posting. Next-generation warfare integration and digital transformation."
    }
];
