
export interface ParticipantData {
  name: string;
  category: ArtCategory;
  motto: string;
}

export enum ArtCategory {
  VISUAL = 'Visual Arts',
  PERFORMING = 'Performing Arts',
  LITERARY = 'Literary Arts',
  DIGITAL = 'Digital Media',
  GENERAL = 'Participant'
}

export interface CardStyle {
  primary: string;
  secondary: string;
  accent: string;
  gradient: string;
}
