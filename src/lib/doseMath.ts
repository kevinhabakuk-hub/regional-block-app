import { z } from 'zod';

export const PatientWeightSchema = z.number().finite().positive().max(300);
export const PositiveClinicalRateSchema = z.number().finite().positive();
export const CheckedStepsSchema = z.array(z.string());

export interface DoseCalculationResult {
  mgPerMl: number;
  maxDoseMg: number;
  maxVolumeMl: number;
}

/**
 * Parses raw text input for patient weight (kg) using strict Zod bounds (0 < w <= 300).
 * Fails closed to null on empty, non-numeric, zero, negative, or out-of-range values.
 */
export function parseWeightInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') return null;
  const parsed = Number(trimmed);
  const result = PatientWeightSchema.safeParse(parsed);
  return result.success ? result.data : null;
}

/**
 * Parses stored weight from localStorage with fail-closed fallback.
 */
export function parseStoredWeight(raw: string | null, fallback = 60): number | null {
  if (raw === null) return fallback;
  const parsed = Number(raw);
  const result = PatientWeightSchema.safeParse(parsed);
  return result.success ? result.data : fallback;
}

/**
 * Parses stored LAST checklist step IDs from localStorage with fail-closed fallback.
 */
export function parseStoredCheckedSteps(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    const result = CheckedStepsSchema.safeParse(parsed);
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

/**
 * Calculates local anesthetic maximum dose (mg) and volume (mL).
 * Contract:
 * - Preconditions: weightKg in (0, 300], maxDoseMgPerKg > 0, concentrationPercent > 0.
 * - Invariant: 1% solution = 10 mg/mL; fail-closed Error on invalid inputs.
 */
export function calculateLaMaxDose(
  weightKg: number,
  maxDoseMgPerKg: number,
  concentrationPercent: number,
): DoseCalculationResult {
  const validWeight = PatientWeightSchema.parse(weightKg);
  const validRate = PositiveClinicalRateSchema.parse(maxDoseMgPerKg);
  const validConc = PositiveClinicalRateSchema.parse(concentrationPercent);

  const mgPerMl = validConc * 10;
  const maxDoseMg = validWeight * validRate;
  const maxVolumeMl = maxDoseMg / mgPerMl;

  return { mgPerMl, maxDoseMg, maxVolumeMl };
}

/**
 * Calculates initial 20% Lipid Emulsion bolus volume (1.5 mL/kg) for LAST.
 * Source: Morgan & Mikhail's Clinical Anesthesiology, 6th Ed, Ch. 16, p. 270.
 */
export function calculateIntralipidBolusMl(weightKg: number): number {
  const validWeight = PatientWeightSchema.parse(weightKg);
  return validWeight * 1.5;
}
