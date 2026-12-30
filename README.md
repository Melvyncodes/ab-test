# Split Table

An interactive A/B test notebook. Move the sliders to enter fictional booking completions for two versions of a form, with sixteen visitors randomly assigned in two equal groups. Compare booking rates and open the split table to audit a two-sided Fisher exact test. [Open the notebook](./index.html).

## Read the example

With two bookings in A and six in B, the observed rates are 25% and 75%. B leads by 50 percentage points. Under the no-effect assumption, keeping eight total bookings fixed gives 12,870 equally likely arrangements. Exactly 1,698 belong to splits whose probability is at most the observed split's probability. The two-sided p-value is about 0.132. This is a probability computed under that assumption. It does not give the probability that B is better.

The eight-per-arm limit makes every possible split small enough to inspect. Each visitor contributes one binary outcome. Counts are editable teaching inputs held in page memory. Reload resets the example. The tool does not recruit visitors, assign real traffic, collect events, or provide a launch recommendation.

## Run and test

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. Run `node --test` with Node 20 or newer. No package installation or service account is required.

`experiment.mjs` calculates combination counts and the exact test. `app.mjs` reads the controls and renders the table. `experiment.test.mjs` checks all possible booking patterns against an independent enumeration. The statistical convention follows the probability-ordering definition in the [R stats reference for Fisher's exact test](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/fisher.test.html).

## Design references

IBM Carbon uses IBM Plex across its product typography and publishes Purple 70 (#6929c4) as a single-series data color. Here the same purple marks the measured difference and both controls. The local type stacks request IBM Plex Sans and Mono, with Arial and Consolas or monospace as readily available alternatives. No web fonts are requested. [Carbon data palettes](https://carbondesignsystem.com/data-visualization/color-palettes/) · [Carbon typography](https://carbondesignsystem.com/elements/typography/overview/).

The GOV.UK Design System uses function-specific colors, including #0b0c0c for text, #484949 for secondary text and #ffffff for inverse text. Its service typeface is GDS Transport. This notebook uses the two published text colors, white input surfaces, an original lavender canvas (#f4f1fa) and a text label on the observed row. The paired sliders and expandable probability table keep the experiment inputs directly above their explanation. [GOV.UK colors](https://design-system.service.gov.uk/styles/colour/) · [GOV.UK typeface](https://design-system.service.gov.uk/styles/typeface/).
