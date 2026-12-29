---
title: "AI in 2026: The Year in Review"
date: 2026-12-29
draft: true
math: false # dollar amounts would otherwise be read as formulas
tags: ["ai", "year in review", "data"]
categories: ["Artificial Intelligence"]
description: "The year in AI, in charts: models, prices, money, safety and science, with a source for every number."
---

*Draft: two pilot sections for design review.*

Every chart here can be downloaded for your own slides, and every number links to its source under "Data and sources". Figures were checked on 29 December 2026.

## Cost: cheap AI got much cheaper

**In short**

- The lowest-priced models from OpenAI and Anthropic now cost **$0.50 per million output tokens**, down 92% and 90%.
- The most expensive models in the chart fell only **20%**, from $50 to $40.
- The gap between the two ends grew from about **5 times to 80 times**.

The chart tracks output token prices, which are higher than input prices for every model shown.

{{< ai-chart prices >}}

**What happened.** OpenAI moved first. Three weeks after launching GPT-5.6, it cut the price of its smallest model, Luna, by 80%, from $6 to $1.20. GPT-6 Luna then arrived in September at $0.50. Anthropic matched that price in October with Claude Haiku 5.5, which replaced a $5 model.

**The top went the other way at first.** In January, the most expensive Anthropic model in this chart was Opus, at $25. Fable 5 opened a new tier above it in June at $50, and OpenAI's GPT-6 Astra launched at the same price in September. Both now cost $40, so the best models cost more than Opus did in January, even after the cuts.

**Why it matters.** Choosing the right model now matters more than waiting for prices to fall. Sending simple, high-volume work to a small model can cut the price per token by a factor of 80.

**Read it with care.** These are list prices, not the cost of finishing a task. A stronger model may need fewer tokens or fewer attempts, and discounts for cached input can change the bill a lot.

## Business and compute: the money goes in circles

**In short**

- Anthropic reported about **$901 billion** in total commitments, nearly all of it for computing power.
- Amazon, Google, Microsoft, Broadcom and AMD each **supply Anthropic and invested in it** in 2026.
- Amazon does both for **both labs**: it sells them computing power and has invested in each.

Training and running AI models takes huge amounts of computing power, and only a few companies can supply it. In 2026, many of those suppliers also became shareholders of their largest AI customers.

{{< ai-chart deals >}}

**How to read it.** Blue is money a lab has agreed to spend with a supplier. Orange is money the supplier has invested in the lab. Wider bands mean more dollars. Some deals were announced in gigawatts (GW), with no dollar value.

**The scale.** Anthropic's filing says about $70.7 billion of its commitments fall due in the 12 months after September 2026. At the end of that month it held about $132 billion in cash and short-term investments, before raising more in its IPO.

**Not all of it is locked in.** About $186 billion of Anthropic's total can still be terminated or depends on conditions such as a supplier securing financing. Either side can cancel the SpaceX AI deals with 90 days' notice from early 2027. On OpenAI's side, $35 billion of Amazon's $50 billion investment depends on conditions being met.

**Why it matters.** When a supplier funds its own customer, some of that money can come back as sales. That helps labs grow quickly, but it also ties the companies together: if demand for AI slows, suppliers could lose both a customer and the value of their investment.

*Anthropic's totals come from its [S-1/A filing of 10 November 2026](https://www.fidelity.com/bin-public/600_Fidelity_Institutional/fidelityinstitutional/Application/AP154833/documents/clients/ANTLLV/ANTLLVred.pdf), pages 190 to 194 of the PDF.*
