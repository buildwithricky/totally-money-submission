export type EmploymentStatus = 'Full time' | 'Part time' | 'Student' | 'Unemployed';

export interface UserInput {
  fullName: string;
  dateOfBirth: string; // ISO yyyy-mm-dd
  employmentStatus: EmploymentStatus;
  annualIncome: number;
  houseNumber?: string;
  postcode?: string;
}

export interface Card {
  id: string;
  name: string;
  apr: number;
  creditAvailaible: number;
  balanceTransferOfferDuration: number; // months
  purchaseOfferDuration: number; // months
}

export type Rule = (ctx: UserInput) => boolean;

export interface CardRule {
  cardId: string;
  rule: Rule;
}
