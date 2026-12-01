# Archived homepage redesign verification

These measurements apply to the earlier glass-keycap design. See [DESIGN.md](../DESIGN.md) for the current interface.

Screenshots and interaction measurements use Chromium on localhost:3000. Performance figures use the static export, served locally with compression. Timing numbers are local measurements.

| Viewport | Header target before → after | Hero bottom before → after | Horizontal overflow before → after |
|---|---:|---:|---:|
| 1440 × 900 | 32 → 44 px | 733 → 900 px | 0 → 0 px |
| 1024 × 768 | 32 → 44 px | 655 → 768 px | 0 → 0 px |
| 820 × 1180 | 32 → 44 px | 626 → 1180 px | 0 → 0 px |
| 768 × 1024 | 32 → 44 px | 620 → 1024 px | 0 → 0 px |
| 390 × 844 | 28 → 44 px | 804 → 844 px | 0 → 0 px |
| 320 × 670 | 30 → 44 px | 829 → 714 px | 0 → 0 px |

| Performance metric | Before | After |
|---|---:|---:|
| 1440px · total transfer | 387.4 KiB | 377 KiB |
| 1440px · JS parsed | 480 KiB | 555.5 KiB |
| 1440px · LCP (CPU, relative) | 60 ms | 116 ms |
| 1440px · layout shift | 0.000 | 0.000 |
| 390px · total transfer | 387.4 KiB | 286.2 KiB |
| 390px · JS parsed | 480 KiB | 555.5 KiB |
| 390px · LCP (CPU, relative) | 40 ms | 80 ms |
| 390px · layout shift | 0.000 | 0.000 |

All nine links, four skill disclosures, two language options, and three appearance modes were exercised before and after. The page has zero submission forms. Vietnamese fallback, reload persistence, and live system color changes passed.

The public copy contains anonymous professional examples. Onest and JetBrains Mono are self-hosted. The hero artwork is a generated illustration of three smoked-glass JavaScript keycaps. The existing logo is retained.

The [final gate log](after/gate-final.txt) lists each open finding and its viewport. No waivers were applied.
