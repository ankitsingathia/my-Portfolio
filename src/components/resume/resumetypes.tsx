export interface ResumeEntry {
    title: string;
    company: string;
    dates: string;
    bulletPoints?: string[];
    /** Views this entry is shown in. Omitted means both. */
    tracks?: string[];
}

export interface ResumeSection {
    title: string;
    entries: ResumeEntry[];
}

export interface ResumeData {
    sections: ResumeSection[];
}