import { describe, expect, it } from 'vitest';

import {
  derivedDetailViewLimitSec,
  estimateDerivedCost,
  estimateKspaceCost,
  estimateKspacePeakMemoryBytes,
  formatMemorySize,
  formatSampleCount,
  INTERACTIVE_COMPUTE_LIMITS,
  KSPACE_CONFIRMATION_MEMORY_BYTES,
  kspaceExceedsInteractiveBudget,
  pnsNeedsWindow,
} from '../../src/pulseq/computeBudget';
import { calculateKspace } from '../../src/pulseq/kspace';
import type { DecodedBlock, DecodedGradWaveform } from '../../src/pulseq/types';

describe('interactive calculation budgets', () => {
  it('bounds the PNS raster work even when a coarse plot would fit in memory', () => {
    const raster = 1e-5;
    expect(pnsNeedsWindow(INTERACTIVE_COMPUTE_LIMITS.pnsOverviewRasterSamples * raster, raster)).toBe(false);
    expect(pnsNeedsWindow(7429.5936, raster)).toBe(true);
    expect(pnsNeedsWindow(60, raster)).toBe(false);
  });

  it('estimates native-raster and ADC work without allocating result arrays', () => {
    const blocks: DecodedBlock[] = [{
      index: 1,
      startTime: 0,
      duration: 1,
      gx: gradient([0.1, 0.9]),
      adc: {
        blockIndex: 1,
        startTime: 0,
        numSamples: 4096,
        dwell: 1e-6,
        delay: 0,
        freqOffset: 0,
        phaseOffset: 0,
      },
    }];

    expect(estimateKspaceCost(blocks, 1e-5, 1)).toEqual({
      rasterSamples: 100_001,
      adcSamples: 4096,
      gridCandidatePoints: 104_101,
    });
    expect(estimateDerivedCost(blocks, 1e-5).rasterSamples).toBe(80_001);
    // 104 K candidates and 4 K ADC samples at the measured 1 and 43 bytes, plus
    // the fixed overhead that dominates at this size. This was above 10 MB when
    // the trajectory was materialised at full raster.
    const smallEstimate = estimateKspacePeakMemoryBytes(estimateKspaceCost(blocks, 1e-5, 1));
    expect(smallEstimate).toBeGreaterThan(2 * 1024 * 1024);
    expect(smallEstimate).toBeLessThan(3 * 1024 * 1024);
    expect(kspaceExceedsInteractiveBudget(estimateKspaceCost(blocks, 1e-5, 1))).toBe(false);
  });

  it('rejects oversized ADC and raster requests before proportional allocations', () => {
    const blocks: DecodedBlock[] = [{
      index: 1,
      startTime: 0,
      duration: 100,
      adc: {
        blockIndex: 1,
        startTime: 0,
        numSamples: 10_000_000,
        dwell: 1e-6,
        delay: 0,
        freqOffset: 0,
        phaseOffset: 0,
      },
    }];

    expect(calculateKspace(blocks, 1e-5, 100, 0, { maxAdcSamples: 1000 })).toBeNull();
    expect(calculateKspace(blocks, 1e-5, 100, 0, {
      maxAdcSamples: 20_000_000,
      maxGridPoints: 1000,
    })).toBeNull();
  });

  it('keeps the interactive thresholds and messages explicit', () => {
    expect(INTERACTIVE_COMPUTE_LIMITS.kspaceRasterSamples).toBeGreaterThan(
      INTERACTIVE_COMPUTE_LIMITS.derivedRasterSamples,
    );
    expect(INTERACTIVE_COMPUTE_LIMITS.kspaceGridCandidates).toBeGreaterThan(
      INTERACTIVE_COMPUTE_LIMITS.kspaceRasterSamples,
    );
    expect(formatSampleCount(9_250_001)).toBe('9.3 million');
    expect(formatMemorySize(2.5 * 1024 ** 3)).toBe('2.5 GiB');
    expect(formatMemorySize(512 * 1024 ** 2)).toBe('512 MiB');
    expect(KSPACE_CONFIRMATION_MEMORY_BYTES).toBe(1024 ** 3);
    expect(kspaceExceedsInteractiveBudget({
      rasterSamples: 8_000_000,
      adcSamples: 0,
      gridCandidatePoints: 8_000_000,
    })).toBe(false);
    // The raster rule, not the memory rule, is what stops this one.
    expect(kspaceExceedsInteractiveBudget({
      rasterSamples: 13_000_000,
      adcSamples: 0,
      gridCandidatePoints: 13_000_000,
    })).toBe(true);
    // Since the estimate was recalibrated the memory rule no longer fires on
    // its own: the largest sequence that passes all three sample limits still
    // estimates well under the confirmation threshold. It stays as a guard for
    // if those limits are ever raised.
    expect(estimateKspacePeakMemoryBytes({
      rasterSamples: INTERACTIVE_COMPUTE_LIMITS.kspaceRasterSamples,
      adcSamples: INTERACTIVE_COMPUTE_LIMITS.kspaceAdcSamples,
      gridCandidatePoints: INTERACTIVE_COMPUTE_LIMITS.kspaceGridCandidates,
    })).toBeLessThan(KSPACE_CONFIRMATION_MEMORY_BYTES);
  });

  it('allows sample-bounded detail without TR metadata and caps long-TR viewports', () => {
    const noTrLimit = derivedDetailViewLimitSec(1e-5, 0);
    const longTrLimit = derivedDetailViewLimitSec(1e-5, 0.26972);
    const shortTrLimit = derivedDetailViewLimitSec(1e-5, 0.002);

    expect(noTrLimit).toBeCloseTo(10, 12);
    expect(longTrLimit).toBeCloseTo(10, 12);
    expect(shortTrLimit).toBeCloseTo(0.201, 12);
    expect(derivedDetailViewLimitSec(0, 0)).toBe(0);
  });
});

function gradient(times: number[]): DecodedGradWaveform {
  return {
    blockIndex: 1,
    startTime: times[0],
    duration: times[times.length - 1] - times[0],
    timePoints: new Float64Array(times),
    waveform: new Float64Array(times.map(() => 1)),
    amplitude: 1,
    type: 'arb',
    channel: 'gx',
  };
}
