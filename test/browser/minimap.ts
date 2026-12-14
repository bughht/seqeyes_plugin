import { expect, type Page } from '@playwright/test';
import { seqText } from '../sim/helpers/seqBuilder';

// The sole active block is at an odd index, missed by the former stride of
// two. Its events occupy three separate intervals within a one-second block.
export function sparseOverviewSequence() {
  return seqText({
    extraDefinitions: 'TR 0.00001',
    blocks: Array.from({ length: 30000 }, (_, i) =>
      i === 10001 ? { ticks: 100000, rf: 1, gx: 1, adc: 1 } : { ticks: 1 }),
    rf: [{ amplitude: 42, magShape: 1, phaseShape: 2, timeShape: 3,
      centerUs: 25000, delayUs: 100000, use: 's' }],
    shapes: [[1, 1], [0, 0], [0, 50000]],
    traps: [{ amplitude: 1000, riseUs: 1000, flatUs: 48000, fallUs: 1000, delayUs: 400000 }],
    adc: [{ samples: 50, dwellNs: 1000000, delayUs: 800000 }],
  });
}

export async function expectTimedOverview(page: Page) {
  const bands = await page.locator('#mmc').evaluate((canvas: HTMLCanvasElement) => {
    const { width, height } = canvas;
    const pixels = canvas.getContext('2d')!.getImageData(0, 0, width, height).data;
    // Each channel should be tinted during its own event and quiet during
    // the other two. Sample above the lettering on the ADC row.
    return [2, 6, 12].map(y => [0.225, 0.525, 0.925].map(t => {
      const x = Math.floor(t / 1.29999 * width);
      const i = (Math.floor(y * devicePixelRatio) * width + x) * 4;
      const rgb = pixels.slice(i, i + 3);
      return Math.max(...rgb) - Math.min(...rgb);
    }));
  });
  for (const [index, row] of bands.entries()) {
    expect(row[index]).toBeGreaterThan(Math.max(...row.filter((_, i) => i !== index)) + 10);
  }
}
