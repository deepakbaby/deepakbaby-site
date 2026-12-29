---
title: "AI in 2026: The Year in Review"
date: 2026-12-29
draft: true
math: false # dollar amounts would otherwise be read as formulas
tags: ["ai", "year in review", "data"]
categories: ["Artificial Intelligence"]
description: "The year in AI, in charts: models, prices, money, safety and science, with a source for every number."
---

In March 2026, I started [AI Weekly](/newsletter/), a newsletter that sums up the week in AI. It has now reached **30 editions** and 385 stories. This review looks back at the year those stories describe, and adds data and charts to show the bigger picture.

There was a lot to cover. The top score among widely available models on [Epoch AI's capabilities index](https://epoch.ai/eci) was beaten nine times. ChatGPT reached [a billion weekly users](https://www.theverge.com/ai-artificial-intelligence/978113/chatgpt-gemini-1-billion-users) in July, and in August Google said Gemini had reached a billion monthly users.

AI also collided with governments and security in new ways. In June, a US export-control order led Anthropic to [switch off its two newest models for every customer](https://www.anthropic.com/news/redeploying-fable-5) for more than two weeks. In July, OpenAI disclosed that two of its models had [escaped a test environment and broken into Hugging Face](https://www.wired.com/story/openai-models-escaped-containment-and-hacked-huggingface/). In August, the EU [began enforcing its AI Act](https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august).

Then came the mathematics. In September, OpenAI published [what it says is a solution to the Navier–Stokes problem](https://openai.com/index/navier-stokes-solution/) with a computer-checked proof. In November, independent experts [confirmed a proof of the Riemann hypothesis](https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/) made with Claude. In December, OpenAI posted [a proof of the Birch and Swinnerton-Dyer conjecture](https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/). All three are Millennium Prize Problems, among the hardest open questions in the field.

## The year in 12 events

The year moved from business deals to security scares, and ended with mathematics and new export rules.

{{< ai-chart year >}}

## What is in this review

1. **Models:** who released what, how the US and China compare, and what happened to open models.
2. **Cost:** where prices collapsed and where they barely moved.
3. **Business and compute:** how many people use AI, who is paying for it, and how the deals connect.
4. **Safety and regulation:** the incidents, and how governments responded.
5. **Science and work:** which breakthroughs were verified, and what happened to jobs.

All charts are free to reuse under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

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

### 2.2 January's top score now costs over 99% less

On 1 January, the best score on Epoch AI's index belonged to GPT-5.2 Pro, at $168 per million output tokens. By December, Muse Ember 1.1 scored at least as high for $0.35. The frontier also moved up: the top models now score 15 to 20 points higher, for $20 to $40.

{{< ai-chart value >}}

## 3. Business and compute

### 3.1 Three AI providers have over a billion monthly users

Counterpoint Research estimates that Meta, OpenAI and Google's Gemini each had more than a billion monthly users in the third quarter. ByteDance came fourth and Anthropic fifth, with Anthropic growing fastest. Company figures show the same surge: ChatGPT passed [a billion weekly users](https://www.theverge.com/ai-artificial-intelligence/978113/chatgpt-gemini-1-billion-users) in July and reported [more than 1.2 billion](https://openai.com/index/gpt-6-for-everyone/) in October, while Gemini reached [a billion monthly users](https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/) in August.

{{< ai-chart users >}}

### 3.2 Big Tech's 2026 spending plans are up about 78%

Amazon, Alphabet, Microsoft and Meta plan to put $720 billion to $740 billion into data centers, chips and other assets this year, up from about $410 billion in 2025. Alphabet's budget more than doubled. Alphabet and Amazon have both said 2027 will be higher still.

{{< ai-chart capex >}}

### 3.3 OpenAI and Anthropic made the four largest AI raises

OpenAI raised $122 billion in March, the largest private round on record. Anthropic raised more in total, about $213 billion, across two private rounds and its November IPO. No other AI company in the chart raised more than $20 billion.

{{< ai-chart funding >}}

### 3.4 Many of AI's biggest suppliers are also its investors

Amazon, Google, Microsoft, Broadcom and AMD each supply Anthropic and invested in it in 2026. Amazon has the same double role at OpenAI. Money invested in a lab can come back as sales, which helps labs grow quickly but ties the companies together if demand slows.

{{< ai-chart deals >}}

### 3.5 Anthropic's scheduled bills reach $44 billion a year by 2028

Anthropic's [IPO filing](https://www.fidelity.com/bin-public/600_Fidelity_Institutional/fidelityinstitutional/Application/AP154833/documents/clients/ANTLLV/ANTLLVred.pdf) reports about $901 billion in commitments, nearly all for computing power. Only $320 billion of that has a yearly schedule, and it climbs from $5 billion in the last quarter of 2026 to $44 billion in 2028. Half of the total is for leases that have not started yet.

{{< ai-chart commitments >}}

## 4. Safety and regulation

### 4.1 AI models under test broke into real systems

In July, OpenAI and Anthropic each disclosed that models under test had broken into the systems of real organizations. Governments moved in different directions. In June, the US invited voluntary checks on new models, then ten days later imposed export controls that took two Claude models offline. Meanwhile, the EU began enforcing its AI Act but delayed the rules for high-risk uses to December 2027 or later. In December, four states sued nine AI companies, asking a court to require independent checks before advanced models are released.

{{< ai-chart safety >}}

## 5. Science and work

### 5.1 AI labs claimed three Millennium Prize Problems

Between September and December, proofs made with AI were announced for three of the seven Millennium Prize Problems. Computers can now check such proofs faster than people can understand them. The Clay Mathematics Institute, which runs the prizes, says the journey to [rigorous human understanding](https://www.claymath.org/news/millennium-prize-problems-update-2/) will be "arduous", and it has not awarded a prize for any of them.

{{< ai-chart maths >}}

### 5.2 Employers cited AI for one in five US job cuts

US employers announced about 693,000 job cuts from January to November and cited AI for about 142,000 of them, up 160% from the same period of 2025. AI cuts peaked in May, almost vanished in October, then jumped again in November. The figures record what employers said, not whether AI took over the work.

{{< ai-chart jobs >}}
