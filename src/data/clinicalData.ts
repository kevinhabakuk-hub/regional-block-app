export interface LocalAnestheticAgent {
  id: string;
  name: string;
  variant: string;
  maxDoseMgPerKg: number;
  concentrationsPercent: number[];
  typicalDuration: 'Short' | 'Medium' | 'Long';
  citation: string;
}

/**
 * Clinical reference data for Local Anesthetic Maximum Doses.
 * Source: Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16: Local Anesthetics, p. 269 (Table 16-3).
 */
export const LOCAL_ANESTHETICS: LocalAnestheticAgent[] = [
  {
    id: 'lidocaine-plain',
    name: 'Lidocaine',
    variant: 'Plain',
    maxDoseMgPerKg: 4.5,
    concentrationsPercent: [0.5, 1, 1.5, 2],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'lidocaine-epi',
    name: 'Lidocaine',
    variant: '+ Epinephrine',
    maxDoseMgPerKg: 7,
    concentrationsPercent: [0.5, 1, 1.5, 2],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'bupivacaine',
    name: 'Bupivacaine',
    variant: 'Plain / + Epi',
    maxDoseMgPerKg: 3,
    concentrationsPercent: [0.25, 0.5, 0.75],
    typicalDuration: 'Long',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'ropivacaine',
    name: 'Ropivacaine',
    variant: 'Plain',
    maxDoseMgPerKg: 3,
    concentrationsPercent: [0.2, 0.5, 0.75, 1],
    typicalDuration: 'Long',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'mepivacaine-plain',
    name: 'Mepivacaine',
    variant: 'Plain',
    maxDoseMgPerKg: 4.5,
    concentrationsPercent: [1, 1.5, 2, 3],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
  {
    id: 'mepivacaine-epi',
    name: 'Mepivacaine',
    variant: '+ Epinephrine',
    maxDoseMgPerKg: 7,
    concentrationsPercent: [1, 1.5, 2, 3],
    typicalDuration: 'Medium',
    citation: "Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 269 (Table 16-3)",
  },
];

export const DOSE_CAVEAT =
  'Maximum safe dose depends on the patient, specific nerve block site, rate of injection, and comorbidities (use lean/ideal body weight in obesity).';
