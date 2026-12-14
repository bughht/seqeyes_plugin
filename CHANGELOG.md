# SeqEyes update notes

## 0.4.4

- **Overview strip** — The strip above the waveforms now places RF, gradient and ADC events at their actual times, including delays. Short events remain visible in long sequences. Dense TR lines no longer obscure part of the strip, and the selection stays aligned with the waveform when dragging or zooming at fractional display scaling.
- **CEST loading** — Long RF trains open without waiting for every pulse response. Hover over a pulse to calculate its response. When the sequence starts with a long delay, the initial view shows the first active block.
- **Saved ASC profiles** — Fixed a freeze at “Ready 100%”. For sequences exceeding 12 million gradient raster samples, zoom in to view local PNS estimates. SeqEyes performs no full-sequence PNS check in this mode.
- **File opening** — Dropping a file onto the start screen now loads it once.
