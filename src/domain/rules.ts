import { type CardRule, type UserInput } from './types';

const always = () => true;

const incomeAtLeast = (min: number) => (u: UserInput) => (u.annualIncome ?? 0) >= min;

const isStudent = (u: UserInput) => u.employmentStatus === 'Student';


export const CARD_RULES: CardRule[] = [
  { cardId: 'anywhere', rule: always },
  { cardId: 'liquid', rule: incomeAtLeast(16000) },
  { cardId: 'student', rule: isStudent },
];


export function eligibleCardIds(user: UserInput): string[] {
  return CARD_RULES.filter(cr => cr.rule(user)).map(cr => cr.cardId);
}
