export type CircularCategory =
  | 'Employee Welfare'
  | 'Service Conditions'
  | 'Administrative Notices';

export type CircularFilterTab =
  | 'All Circulars'
  | 'Important'
  | 'Recent'
  | CircularCategory;

export interface CircularDocument {
  id: string;
  circularNumber: string;
  title: string;
  description: string;
  publicationDate: string;
  year: string;
  category: CircularCategory;
  isImportant: boolean;
  isNew: boolean;
  isFeatured?: boolean;
  pdfPath: string;
  fileName: string;
  isPdfAvailable: boolean;
}
