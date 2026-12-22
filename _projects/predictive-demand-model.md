---
layout: project
rights: true
title: "A predictive model for marketing demand"
headline: "A predictive model for marketing&nbsp;demand"
description: "A forecasting model for how fast demand for a new product will grow, built on the Bass diffusion model. A work in progress by Albina Wrobel."
overview: "A forecast of how fast a new product will be adopted, and where. Built on the Bass diffusion model, with its parameters estimated by nonlinear regression on real demand data, plus seasonal decomposition and geographic diffusion. Every version is backtested against past launches and scored on forecast error, so its accuracy is a number, not a claim."
status: "In progress"
paper: true
order: 2
---

<dl class="paper-meta">
<div><dt>Author</dt><dd>Albina Wrobel</dd></div>
<div><dt>Status</dt><dd>In progress, no results yet</dd></div>
<div><dt>Last updated</dt><dd>December 2026</dd></div>
</dl>

<div class="abstract">
<p><strong>Abstract.</strong> Marketing budgets are set before anyone knows how quickly demand for a new product will grow. This project asks whether the shape of that growth can be forecast from data available around launch. The model is built on the Bass diffusion model, with its parameters estimated by nonlinear regression on real demand data. It is extended with seasonal decomposition and a regional diffusion component, and it will be evaluated by backtesting on past launches against simple baselines. The work is in progress and has no accuracy results yet. Results, including failures, will be added to this page.</p>
</div>

## Background

Most demand forecasts for new products are either a judgment call or a copy of what a similar product did. Both are hard to check. The diffusion literature offers a more structured starting point. Bass (1969) described the adoption of a new product as the result of two forces: people who adopt independently, and people who adopt because others already have. The model has been widely used and extended since, and Mahajan, Muller and Bass (1990) review that work. This project builds on that foundation and tests it openly, by scoring every forecast against what actually happened.

## The model

Let F(t) be the share of the eventual market that has adopted by time t. In the Bass model:

<div class="equation">F(t) = (1 − e<sup>−(p+q)t</sup>) / (1 + (q/p) e<sup>−(p+q)t</sup>)</div>

The time at which adoption is fastest is t* = ln(q/p) / (p + q). The parameters are described in Table 1.

<div class="table-wrap" markdown="1">

| Symbol | Name | Meaning |
|---|---|---|
| p | Innovation coefficient | How readily people adopt on their own, without influence from earlier adopters |
| q | Imitation coefficient | How strongly earlier adopters pull others in, through word of mouth and visibility |
| m | Market potential | The total number of people who will eventually adopt |

</div>
<p class="caption"><strong>Table 1.</strong> Parameters of the Bass model. Each launch is described by its own values of p, q and m.</p>

Together, p and q decide the shape of the curve: a high p with a low q gives early, steady growth, while a low p with a high q gives a slow start followed by a sharp rise. Figure 1 lets you vary both.

{% include curve.html %}
<p class="caption"><strong>Figure 1.</strong> The Bass curve with adjustable p and q. An illustration of the model's core idea, not output from the forecasting model.</p>

## Data

The model learns from the adoption history of past product launches and from demand signals measured over time. The specific sources and how they are combined are not described here. Demand signals are imperfect proxies for adoption, and their limits are discussed below.

## Method

The planned pipeline has four stages.

1. **Assemble launch histories.** Collect demand and adoption series for past launches and align them to the launch date.
2. **Fit the curve.** Estimate p, q and m for each launch by nonlinear regression.
3. **Extend the model.** Separate seasonal patterns from the underlying trend with seasonal decomposition, so that a holiday spike is not mistaken for adoption. Then model how adoption spreads between regions, since a product rarely launches everywhere at once.
4. **Forecast from early data.** Fit the model on the first part of a launch and project the rest.

## Evaluation

Each launch is split in time. The model sees the early part, forecasts the later part, and is scored against what happened. The planned measures are mean absolute percentage error on the forecast and the error in the predicted timing of peak growth. Every forecast is compared against two baselines: a naive extension of the recent trend, and the curve of a similar earlier product. A model that cannot beat those is not useful, however sophisticated it looks.

## Limitations and open questions

- **Demand signals are not sales.** A signal can move for reasons unrelated to adoption, such as news coverage, and it may not track demand equally well in every category.
- **Early forecasts are unstable.** With only a few observations, many combinations of p, q and m fit the data about equally well, so early forecasts can be sensitive to small changes. How much early data is enough is one of the main open questions.
- **The base model has no marketing variable.** The Bass model does not include advertising spend or pricing, so it cannot yet say what a change in budget would do.
- **Market size is fixed.** The model assumes m does not change over time, which many products break.

## Status

The work is in progress. There are no accuracy results yet, and none will be published until the backtests exist. Results will be added to this page when they do, whether or not the model performs well.

## References

- Bass, F. M. (1969). A new product growth model for consumer durables. *Management Science*, 15(5), 215–227.
- Mahajan, V., Muller, E., and Bass, F. M. (1990). New product diffusion models in marketing: a review and directions for research. *Journal of Marketing*, 54(1), 1–26.
