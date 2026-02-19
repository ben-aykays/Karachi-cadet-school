
export interface Achievement {
  label: string;
  value: string;
  suffix: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export enum AdmissionStep {
  PERSONAL_INFO = 0,
  ACADEMIC_RECORD = 1,
  DOCUMENT_UPLOAD = 2,
  REVIEW = 3
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}
