# E-Commerce Box Void-Air Tax

**Question:** How many extra delivery trucks run every day simply because e-commerce boxes are mostly empty air?

> Dimensional-weight truck cube-out formula showing truck multiplier = 1 / (1 − void_frac) plus excess corrugated board mass.

Part of the open-calculation Tier 3 series (`#320`, `Supply-chain ghosts & chokepoints`). Parent scaffold: `WarehouseSim`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/cardboard-corrugated-box-void-air-tax/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Heavy dense goods (beverages, dumbbells) hit axle weight limits before cubing out.
- On-demand box cutters incur machine capex and higher glue/tape maintenance.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
