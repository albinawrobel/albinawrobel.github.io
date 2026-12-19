---
layout: project
title: "A predictive model for marketing demand"
description: "A forecasting model for how fast demand for a new product will grow, built on the Bass diffusion model and search data. A work in progress by Albina Wrobel."
overview: "A forecast of how fast a new product will be adopted, and where. Built on the Bass diffusion model, with its parameters estimated by nonlinear regression on search-volume time series, plus seasonal decomposition and geographic diffusion. Every version is backtested against past launches and scored on forecast error, so its accuracy is a number, not a claim."
status: "In progress"
order: 1
---

## The problem

Marketing budgets get set before anyone knows how fast demand will grow. Most forecasts are a guess, or a copy of what a similar product did. I want to find out whether the shape of adoption can be predicted from data that exists before launch.

## The idea

The starting point is the Bass diffusion model. It describes adoption as two forces working together: people who find a product on their own (the innovation coefficient, p) and people who adopt because others already have (the imitation coefficient, q). The two forces together with the size of the eventual market (m) set the whole curve.

The widget below is a simple version of that idea. Move the sliders and watch where growth is fastest. It's an illustration, not output from my model.

{% include curve.html %}

## How I'm building it

1. **Collect launch histories.** Adoption data from past launches, and search interest over time as a stand-in for demand.
2. **Fit the curve.** Estimate p, q and m for each launch with nonlinear regression.
3. **Add what the basic model misses.** Seasonal decomposition of search volume, and how adoption spreads from region to region.
4. **Test it honestly.** Hold back the later part of each launch, forecast it from the early part, and score the forecast against what actually happened.

## Where it stands

It's a months-long build and it's still in progress. There are no accuracy numbers yet, and I won't publish any until the backtests exist. When there are results, they'll go on this page, including the misses.

## Why I'm building it

If a forecast like this holds up, a business could see demand coming before it spends on marketing. If it doesn't hold up, I'll learn exactly where it breaks, and I'll write that up too.
