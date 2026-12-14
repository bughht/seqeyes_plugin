import { expect, it } from 'vitest';
import { packRfResponse, packSequenceBlocks } from '../../src/editor/blockTransport';
import { analyzeRfDetail } from '../../src/editor/rfDetail';
import { deferRfResponses } from '../../src/pulseq/computeBudget';
import { createDisplayDecodeContext, decodeBlockRange, rfResponseInput } from '../../src/pulseq/decoder';
import { parseSequenceText } from '../../src/pulseq/reader';
import { saturationTrain } from './cestFixture';

it('defers a large library even when each pulse spans very few cells', () => {
    const seq = parseSequenceText(saturationTrain(2001));
    seq.shapes.get(3)!.samples[1] = 2;
    expect(deferRfResponses(seq)).toBe(true);
    seq.blocks.pop();
    expect(deferRfResponses(seq)).toBe(false);
});

it('budgets unique RF and gradient combinations before raster expansion', () => {
    const seq = parseSequenceText(saturationTrain(41));
    expect(deferRfResponses(seq)).toBe(true);
    seq.blocks[41].rfId = 1;
    expect(deferRfResponses(seq)).toBe(false);
    seq.blocks[41].gzId = 0;
    expect(deferRfResponses(seq)).toBe(true);
    const repeated = parseSequenceText(saturationTrain(100, true));
    const context = createDisplayDecodeContext(repeated);
    packSequenceBlocks(repeated, 10, context);
    expect(context.rfResponseCache.size).toBe(1);
});

it('preserves saturation waveforms and computes the same spatial response on demand', () => {
    const seq = parseSequenceText(saturationTrain());
    const context = createDisplayDecodeContext(seq);
    const packed = packSequenceBlocks(seq, 8, context);
    expect(packed.blocks[2]).toMatchObject({ rf: { deferred: true, index: 2, n: 2, fo: -759, po: 0.01 } });
    const rf = decodeBlockRange(seq, 2, 3, context)[0].rf!;
    const eager = decodeBlockRange(seq, 2, 3)[0].rf!;
    expect(rf.duration).toBeCloseTo(0.04988, 10);
    expect({ ...rf, response: eager.response }).toEqual(eager);
    expect(analyzeRfDetail(structuredClone(rfResponseInput(context, 2)))).toEqual(packRfResponse(eager.response));
    expect(context.rfResponseCache.size).toBe(0);
});
