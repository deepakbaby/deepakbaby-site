---
title: "AI in 2026: The Year in Review"
date: 2026-12-29
draft: true
math: false # dollar amounts would otherwise be read as formulas
tags: ["ai", "year in review", "data"]
categories: ["Artificial Intelligence"]
description: "The year in AI, in charts: models, prices, money, safety and science, with a source for every number."
---

*Draft: the introduction and parts 1 to 3 are in progress. Parts 4 and 5 are still to come.*

In March 2026, I started [AI Weekly](/newsletter/), a newsletter that sums up the week in AI. It has now reached **30 editions** and 385 stories. This review looks back at the year those stories describe, and adds data and charts to show the bigger picture.

There was a lot to cover. The top score among widely available models on [Epoch AI's capabilities index](https://epoch.ai/eci) was beaten nine times. ChatGPT reached [a billion weekly users](https://www.theverge.com/ai-artificial-intelligence/978113/chatgpt-gemini-1-billion-users) in July, and in August Google said Gemini had reached a billion monthly users.

AI also collided with governments and security in new ways. In June, a US export-control order led Anthropic to [switch off its two newest models for every customer](https://www.anthropic.com/news/redeploying-fable-5) for more than two weeks. In July, OpenAI disclosed that two of its models had [escaped a test environment and broken into Hugging Face](https://www.wired.com/story/openai-models-escaped-containment-and-hacked-huggingface/). In August, the EU [began enforcing its AI Act](https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august).

Then came the mathematics. In September, OpenAI published [a solution to the Navier–Stokes problem](https://openai.com/index/navier-stokes-solution/) with a computer-checked proof. In November, independent experts [confirmed a proof of the Riemann hypothesis](https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/) made with Claude. Both are Millennium Prize Problems, among the hardest open questions in the field.

## What is in this review

1. **Models:** who released what, how the US and China compare, and what happened to open models.
2. **Cost:** where prices collapsed and where they barely moved.
3. **Business and compute:** who is paying for all of this, and how the deals connect.
4. **Safety and regulation:** the incidents, and how governments responded.
5. **Science and work:** which breakthroughs were verified, and what happened to jobs.

Each finding has a headline, a short explanation and a chart. You can download every chart for your own slides under a CC BY 4.0 license, and "Data and sources" below it links each number to its source. Figures were checked on 29 December 2026.

## 1. Models

### 1.1 AI labs released twice as many models in Q3 as in Q1

Epoch AI's index lists 17 models from the first quarter, 34 from the third and 33 so far from the fourth. OpenAI released the most, with 18, followed by Alibaba with 16. About 40% of the year's models came with open weights.

{{< ai-chart releases >}}

### 1.2 China's best models arrived 4 to 7 months behind the US

Each time a Chinese lab set a new national best in 2026, a US model had already reached that score 4 to 7 months earlier. The delay did not clearly shrink. In points, the gap grew from about 11 in January to 15 in December, as US labs sped up after August.

{{< ai-chart frontier >}}

### 1.3 The biggest open models run just 3% to 10% of their parameters

The two largest open models here have more than two trillion parameters, but only a small part of each one works on any given token. Kimi K3.1 Pro has 2.8 trillion parameters and uses 104 billion at a time. That keeps computing costs down, although all the weights still have to be held in memory.

{{< ai-chart params >}}

### 1.4 China released two-thirds of the year's open-weight models

Of the 44 open-weight models in Epoch AI's index, 29 came from China, 11 from the US and 4 from France. Open does not always mean unrestricted: 16 of them use custom licenses. Kimi K3's, for example, requires [a separate agreement](https://huggingface.co/moonshotai/Kimi-K3/blob/main/LICENSE) from companies that sell access to models and earn over $20 million a year.

{{< ai-chart licenses >}}

## 2. Cost

### 2.1 AI prices fell about 90% at the low end, but only 20% at the top

The cheapest OpenAI and Anthropic models now cost $0.50 per million output tokens, down 92% and 90%. The most expensive ones in the chart fell from $50 to $40. The gap between the two ends grew from about 5 times to 80 times, so choosing the right model now matters more than waiting for a price cut.

{{< ai-chart prices >}}

## 3. Business and compute

### 3.1 Many of AI's biggest suppliers are also its investors

Amazon, Google, Microsoft, Broadcom and AMD each supply Anthropic and invested in it in 2026. Amazon has the same double role at OpenAI. Money invested in a lab can come back as sales, which helps labs grow quickly but ties the companies together if demand slows.

Anthropic alone reported about $901 billion in total commitments, nearly all for computing power. About $186 billion of that can still be terminated or depends on conditions. The figures come from its [S-1/A filing of 10 November 2026](https://www.fidelity.com/bin-public/600_Fidelity_Institutional/fidelityinstitutional/Application/AP154833/documents/clients/ANTLLV/ANTLLVred.pdf), pages 190 to 194 of the PDF.

{{< ai-chart deals >}}
