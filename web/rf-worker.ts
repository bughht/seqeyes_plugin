import { analyzeRfDetail } from '../src/editor/rfDetail';

self.onmessage = ({ data }) => {
    const { key, input } = data;
    try {
        self.postMessage({ key, response: analyzeRfDetail(input) });
    } catch {
        self.postMessage({ key, response: null });
    }
};
