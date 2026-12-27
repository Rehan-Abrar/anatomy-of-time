import { describe, expect, it } from 'vitest';
import { chainRatio, meshRatio } from '../../src/simulation/gearTrain.ts';

describe('meshRatio', () => {
  it('returns the negative inverse tooth ratio for meshing gears', () => {
    expect(meshRatio({ id: 'a', teeth: 20 }, { id: 'b', teeth: 10 })).toBeCloseTo(-2);
    expect(meshRatio({ id: 'a', teeth: 10 }, { id: 'b', teeth: 20 })).toBeCloseTo(-0.5);
  });

  it('rejects non-positive tooth counts', () => {
    expect(() => meshRatio({ id: 'a', teeth: 0 }, { id: 'b', teeth: 10 })).toThrow(RangeError);
  });
});

describe('chainRatio', () => {
  it('multiplies ratios across a chain', () => {
    const ratio = chainRatio([
      { id: 'barrel', teeth: 80 },
      { id: 'centre', teeth: 10 },
      { id: 'third', teeth: 10 },
      { id: 'fourth', teeth: 8 },
    ]);
    // (-80/10) * (-10/10) * (-10/8) = -10
    expect(ratio).toBeCloseTo(-10);
  });

  it('is neutral for a single gear', () => {
    expect(chainRatio([{ id: 'solo', teeth: 12 }])).toBe(1);
  });
});
