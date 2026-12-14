import { seqText } from '../sim/helpers/seqBuilder';

export function saturationTrain(count = 41, repeated = false) {
    return seqText({
        extraDefinitions: 'TR 0.05',
        blocks: [{ ticks: 1_200_000 }, ...Array.from({ length: count }, (_, i) =>
            ({ ticks: 5000, rf: repeated ? 1 : i + 1, gz: 1 }))],
        rf: Array.from({ length: count }, (_, i) => ({
            amplitude: 42.576, magShape: 1, phaseShape: 2, timeShape: 3,
            centerUs: 24940, delayUs: 100, freq: -760 + i, phase: i * 0.01, use: 's',
        })),
        traps: [{ amplitude: 1774, riseUs: 100, flatUs: 49880, fallUs: 20 }],
        shapes: [[1, 1], [0, 0], [0, 49880]],
    });
}
