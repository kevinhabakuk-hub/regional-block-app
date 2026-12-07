import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateIntralipidBolusMl,
  calculateLaMaxDose,
  parseStoredCheckedSteps,
  parseStoredWeight,
  parseWeightInput,
} from './doseMath.ts';

describe('doseMath — Zod contracts & clinical invariants', () => {
  it('calculates Bupivacaine 0.5% max dose for 60 kg accurately', () => {
    const res = calculateLaMaxDose(60, 3, 0.5);
    assert.equal(res.mgPerMl, 5);
    assert.equal(res.maxDoseMg, 180);
    assert.equal(res.maxVolumeMl, 36);
  });

  it('calculates Lidocaine + Epi (7 mg/kg) 1% for 70 kg accurately', () => {
    const res = calculateLaMaxDose(70, 7, 1);
    assert.equal(res.mgPerMl, 10);
    assert.equal(res.maxDoseMg, 490);
    assert.equal(res.maxVolumeMl, 49);
  });

  it('calculates 20% Lipid Emulsion bolus (1.5 mL/kg) accurately', () => {
    assert.equal(calculateIntralipidBolusMl(60), 90);
    assert.equal(calculateIntralipidBolusMl(80), 120);
  });

  it('fails closed on adversarial weight inputs (0, negative, NaN, >300, Infinity)', () => {
    assert.equal(parseWeightInput(''), null);
    assert.equal(parseWeightInput('0'), null);
    assert.equal(parseWeightInput('-10'), null);
    assert.equal(parseWeightInput('abc'), null);
    assert.equal(parseWeightInput('301'), null);
    assert.equal(parseWeightInput('65.5'), 65.5);

    assert.throws(() => calculateLaMaxDose(0, 3, 0.5));
    assert.throws(() => calculateLaMaxDose(-5, 3, 0.5));
    assert.throws(() => calculateLaMaxDose(Number.NaN, 3, 0.5));
    assert.throws(() => calculateLaMaxDose(60, 3, 0));
    assert.throws(() => calculateIntralipidBolusMl(0));
    assert.throws(() => calculateIntralipidBolusMl(350));
  });

  it('fails closed on corrupted localStorage payloads', () => {
    assert.equal(parseStoredWeight(null), 60);
    assert.equal(parseStoredWeight('corrupt'), 60);
    assert.equal(parseStoredWeight('-50'), 60);
    assert.equal(parseStoredWeight('72'), 72);

    assert.deepEqual(parseStoredCheckedSteps(null), []);
    assert.deepEqual(parseStoredCheckedSteps('{bad json'), []);
    assert.deepEqual(parseStoredCheckedSteps('[123, true]'), []);
    assert.deepEqual(parseStoredCheckedSteps('["stop-call","airway"]'), ['stop-call', 'airway']);
  });
});
