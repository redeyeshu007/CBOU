export interface UnionLeader {
  id: string;
  slug: string;
  name: string;
  organisation: string;
  publicationDate?: string;
  excerpt: string;
  portraitSrc: string;
  portraitAlt: string;
  portraitAvailable: boolean;
}

export type OfficeBearerCategory =
  | 'Principal'
  | 'Vice Presidents'
  | 'Secretaries'
  | 'Finance & Admin';

export interface OfficeBearer {
  id: string;
  name: string;
  designation: string;
  category: OfficeBearerCategory;
  isPrincipal?: boolean;
  unitOrCommittee?: string;
  portraitSrc: string;
  portraitAlt: string;
  portraitAvailable: boolean;
  isPlaceholder: boolean;
}

