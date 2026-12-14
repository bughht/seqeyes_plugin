import type { rfResponseInput } from '../pulseq/decoder';
import { analyzeRfResponse } from '../pulseq/rfResponse';
import { packRfResponse } from './blockTransport';

export function analyzeRfDetail(input: ReturnType<typeof rfResponseInput>) {
    const { rf, sequence, use, gradient } = input;
    return packRfResponse(analyzeRfResponse(rf, sequence, use, gradient));
}
