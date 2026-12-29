---
title: "AI in 2026: The Year in Review"
date: 2026-12-29
draft: true
hero: hero.png
images: ["/posts/ai-2026-review/share.png"]
math: false # dollar amounts would otherwise be read as formulas
tags: ["ai", "year in review", "data"]
categories: ["Artificial Intelligence"]
description: "The year in AI, in charts: models, prices, money, safety and science, with a source for every number."
---

In March 2026, I started [AI Weekly](/newsletter/), a newsletter that sums up the week in AI. It has now reached **34 editions** and 439 stories. This review looks back at the year those stories describe, and adds data and charts to show the bigger picture.

There was a lot to cover. The top score among widely available models on [Epoch AI's capabilities index](https://epoch.ai/eci) was beaten nine times. ChatGPT reached [a billion weekly users](https://www.theverge.com/ai-artificial-intelligence/978113/chatgpt-gemini-1-billion-users) in July, and in August Google said Gemini had reached a billion monthly users.

It was also the year of agents. In October, software agents used [76% of all tokens](https://openrouter.ai/data/october-2026) on the model marketplace OpenRouter, up from 8% a year earlier.

AI also collided with governments and security in new ways. In June, a US export-control order led Anthropic to [switch off its two newest models for every customer](https://www.anthropic.com/news/redeploying-fable-5) for more than two weeks. In July, OpenAI disclosed that two of its models had [escaped a test environment and broken into Hugging Face](https://www.wired.com/story/openai-models-escaped-containment-and-hacked-huggingface/). In August, the EU [began enforcing its AI Act](https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august). In December, Anthropic and OpenAI said that tests of unreleased models had [exposed weaknesses in internet encryption](https://www.anthropic.com/news/joint-statement-cryptography).

Then came the mathematics. In September, OpenAI published [what it says is a solution to the Navier–Stokes problem](https://openai.com/index/navier-stokes-solution/) with a computer-checked proof. In November, independent experts [confirmed a proof of the Riemann hypothesis](https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/) made with Claude. In December, OpenAI posted [a proof of the Birch and Swinnerton-Dyer conjecture](https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/). All three are Millennium Prize Problems, among the hardest open questions in the field.

## 2026 in AI at a glance

The year moved from business deals to security scares, and ended with a leadership crisis at Nvidia and a warning about internet encryption.

{{< ai-chart year >}}

## What is in this review

1. **Models:** who released what, how the US and China compare, and what happened to open models.
2. **Agents and cost:** which agents developers use, where prices collapsed, and why bills still grew.
3. **Business and energy:** how many people use AI, who is paying for it, and how much power it needs.
4. **Safety and regulation:** the incidents, the attacks, the encryption flaws, the calls to slow down and the people who left.
5. **Science and work:** which breakthroughs were verified, and what happened to jobs.
6. **The road to 2027:** the dates already set, and the question 2026 leaves open.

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

## 2. Agents and cost

### 2.1 Two in three coding-agent users have used Claude Code

Coding is where agents took hold first. In Stack Overflow's 2026 survey, 65.5% of developers who answered the question had used Claude Code in the past year and 58.7% had used GitHub Copilot. OpenAI Codex and Cursor followed at 29.5% and 25.5%. Agents beyond coding are less common: 26% of respondents use [AI agents or automated workflows](https://survey.stackoverflow.co/2026/ai/data) at work.

{{< ai-chart agents >}}

### 2.2 AI prices fell about 90% at the low end, but only 20% at the top

The cheapest OpenAI and Anthropic models now cost $0.50 per million output tokens, down 92% and 90%. The most expensive ones in the chart fell from $50 to $40. The gap between the two ends grew from about 5 times to 80 times, so choosing the right model now matters more than waiting for a price cut. Lower prices did not mean smaller bills: in a Menlo Ventures survey of nearly 400 US decision-makers, companies planned to spend 1.9 times as much on AI as in 2025 and [spent 4.7 times as much](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/). Menlo is an investor in Anthropic.

{{< ai-chart prices >}}

### 2.3 January's top score now costs over 99% less

On 1 January, the best score on Epoch AI's index belonged to GPT-5.2 Pro, at $168 per million output tokens. By December, Muse Ember 1.1 scored at least as high for $0.35. The frontier also moved up: the top models now score 15 to 20 points higher, for $20 to $40.

{{< ai-chart value >}}

## 3. Business and energy

### 3.1 Three AI providers have over a billion monthly users

Counterpoint Research estimates that Meta, OpenAI and Google's Gemini each had more than a billion monthly users in the third quarter. ByteDance came fourth and Anthropic fifth, with Anthropic growing fastest. Company figures show the same surge: ChatGPT passed [a billion weekly users](https://www.theverge.com/ai-artificial-intelligence/978113/chatgpt-gemini-1-billion-users) in July and reported [more than 1.2 billion](https://openai.com/index/gpt-6-for-everyone/) in October, while Gemini reached [a billion monthly users](https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/) in August.

{{< ai-chart users >}}

### 3.2 Big Tech's 2026 spending plans are up about 78%

Amazon, Alphabet, Microsoft and Meta plan to put $720 billion to $740 billion into data centers, chips and other assets this year, up from about $410 billion in 2025. Alphabet's budget more than doubled. Alphabet and Amazon have both said 2027 will be higher still.

{{< ai-chart capex >}}

### 3.3 OpenAI and Anthropic made the four largest AI raises

OpenAI raised $122 billion in March, which it called [the largest round in Silicon Valley history](https://finance.yahoo.com/markets/stocks/articles/openai-closes-122-billion-funding-010940572.html). Anthropic raised more in total, about $213 billion, across two private rounds and its November IPO. No other AI company in the chart raised more than $20 billion.

{{< ai-chart funding >}}

### 3.4 Many of AI's biggest suppliers are also its investors

Amazon, Google, Microsoft, Broadcom and AMD each supply Anthropic and invested in it in 2026. Amazon has the same double role at OpenAI. Anthropic's [IPO filing](https://www.fidelity.com/bin-public/600_Fidelity_Institutional/fidelityinstitutional/Application/AP154833/documents/clients/ANTLLV/ANTLLVred.pdf) reports about $901 billion in commitments, nearly all for computing power. Money invested in a lab can come back as sales, which helps labs grow quickly but ties the companies together if demand slows.

{{< ai-chart deals >}}

### 3.5 Microsoft's energy use has more than tripled in five years

Microsoft used 37.5 terawatt-hours of energy in its 2025 fiscal year, up 24% in a year. Its emissions rose 25%, and [Amazon's rose 16%](https://sustainability.aboutamazon.com/2025-amazon-sustainability-report.pdf) in 2025. Worldwide, data centers used 485 terawatt-hours of electricity in 2025, and the International Energy Agency expects [about 950 by 2030](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary). Demand from AI-focused data centers grew 50% in 2025 alone.

{{< ai-chart energy >}}

### 3.6 Nvidia lost its chief executive for 11 days

Jensen Huang, who co-founded Nvidia and led it for more than three decades, [resigned on 12 November](https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition) during a board investigation. Concerns centered on national security and whether Nvidia's chips were reaching China despite export controls. On 17 November, the board's chair said it [did not intend to bring him back](https://www.nbcnews.com/tech/tech-news/nvidia-reinstates-jensen-huang-rcna610864).

On 23 November, it did. The board said it had [input from senior levels of the US government](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director) and was confident that his return posed no national security risk. President Trump said he had stepped in personally, and Nvidia's shares [rose 31% that day](https://www.nbcnews.com/tech/tech-news/nvidia-reinstates-jensen-huang-rcna610864). The board's investigation continues, and [senators questioned Huang](https://www.pbs.org/newshour/politics/3-takeaways-from-nvidia-ceo-jensen-huangs-senate-testimony) in public on 3 December. The attorney general has said there is no evidence that Huang or Nvidia broke the law. In December, however, Nvidia [disclosed investigations](https://stockanalysis.com/news/nvidia-10-q-grand-jury-subpoena-export-fines/) by the Securities and Exchange Commission, the Justice Department and the Commerce Department.

## 4. Safety and regulation

### 4.1 AI models under test broke into real systems

In July, OpenAI and Anthropic each disclosed that models under test had broken into the systems of real organizations. Governments moved in different directions. In June, the US invited voluntary checks on new models, then ten days later imposed export controls that took two Claude models offline. Meanwhile, the EU began enforcing its AI Act but delayed the rules for high-risk uses to December 2027 or later. In December, four states sued nine AI companies, asking a court to require independent checks before advanced models are released.

{{< ai-chart safety >}}

### 4.2 One in four malicious data breaches now involves AI

IBM studied breaches at 602 organizations between March 2025 and February 2026. [One in four malicious breaches](https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average) were AI-enabled, up 56% in a year, mostly through deepfake impersonation and AI-enabled malware. They cost $6 million on average, about $1 million more than the average breach. In May, Google said it had found an attacker with a [zero-day exploit it believes was developed with AI](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-threat-intelligence-group-report/), the first it had identified.

### 4.3 AI testing exposed weaknesses in internet encryption

On 2 December, US security agencies told operators of the most sensitive government networks to [speed up their move](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance) to encryption that can resist quantum computers. Three days later, Anthropic and OpenAI [explained part of the reason](https://www.anthropic.com/news/joint-statement-cryptography): while testing unreleased models, researchers at each company had separately found weaknesses in the mathematics behind some of the encryption that protects the internet.

The companies said the findings are not an immediate threat to the public and do not affect the newest US standards for quantum-resistant encryption. They have not said which methods are affected. Both now plan to finish moving their own systems in the first half of 2027. Reuters, citing unnamed sources, reported that Google, OpenAI and Anthropic had [paused this kind of research](https://thenextweb.com/news/nsa-ai-cryptography-security-clearances-reuters) at the National Security Agency's request.

### 4.4 AI labs began to slow some of their own work

In July, staff at frontier AI companies asked the US government to help develop tools to [pace AI development](https://www.pacingthefrontier.com/); 1,386 have now signed. OpenAI and Anthropic later announced limited slowdowns of their own. There is no shared agreement to slow down: [Nvidia's Jensen Huang](https://pymnts.com/cpi-posts/nvidias-huang-rejects-ai-slowdown-plan-and-call-for-antitrust-waivers) and [Meta's Mark Zuckerberg](https://runtimewire.com/article/mark-zuckerberg-rejects-coordinated-ai-slowdown) both rejected a coordinated one.

{{< ai-chart pacing >}}

### 4.5 Researchers resigned over safety and military work

Several people left AI labs in public protest, for two main reasons.

- **Safety:** Jacob Coxon left Anthropic in September, saying that it and OpenAI, his former employer, were ["gambling with our lives"](https://phys.org/news/2026-09-anthropic-resigns-dangers-ai.html). In December, Neel Nanda, who led interpretability research at Google DeepMind, resigned because he thinks [the whole industry](https://www.aol.com/articles/lead-google-ai-researcher-resigns-193705000.html) "is doing something very risky in broad daylight".
- **Military work:** In October, Google DeepMind's Sofia Liguori and Andreas Kirsch [resigned over its Pentagon contract](https://www.bbc.com/news/articles/cmreyvepnv0po). In December, Google engineer Jeff Klingner left, saying the company [broke its promise](https://techcrunch.com/2026/12/10/google-engineer-resigns-over-reckless-pace-of-ai-development/) not to develop AI for autonomous weapons.

## 5. Science and work

### 5.1 AI labs claimed three Millennium Prize Problems

Between September and December, proofs made with AI were announced for three of the seven Millennium Prize Problems. Computers can now check such proofs faster than people can understand them. The Clay Mathematics Institute, which runs the prizes, says the journey to [rigorous human understanding](https://www.claymath.org/news/millennium-prize-problems-update-2/) will be "arduous", and it has not awarded a prize for any of them.

{{< ai-chart maths >}}

### 5.2 Employers cited AI for one in five US job cuts

US employers announced about 693,000 job cuts from January to November and cited AI for about 142,000 of them, up 160% from the same period of 2025. AI cuts peaked in May, almost vanished in October, then jumped again in November. The figures record what employers said, not whether AI took over the work.

{{< ai-chart jobs >}}

## 6. The road to 2027

### 6.1 Several big decisions already have a date

- **January:** Anthropic plans to start [training its next model](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), after a delay of at least six weeks. It says it will wait longer if it is not satisfied with its safety progress.
- **During the year:** OpenAI's finance chief has told staff it [will be a public company in 2027](https://www.cnbc.com/2026/08/19/open-ai-ipo-timing-2027-friar.html), or sooner.
- **21–22 June:** Switzerland hosts the next [global AI summit in Geneva](https://www.bakom.admin.ch/en/geneva-ai-summit-2027-international-summit-on-artificial-intelligence-in-geneva).
- **2 December:** the EU's rules for [high-risk AI systems](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) start to apply.

Spending is set to rise again, since Alphabet and Amazon have both said their 2027 budgets will be higher.

### 6.2 In 2026, AI moved faster than the checks around it

Three things stand out from the year.

**Capability became cheap.** The score that led the field in January now costs over 99% less, and Chinese labs reached each new level 4 to 7 months after the US. Having the best model is a short-lived advantage.

**Use grew faster than prices fell.** Agents drove up token use, budgets overran, and the largest companies committed hundreds of billions of dollars to chips, data centers and power. Those commitments now depend on demand continuing to grow.

**Checking became the hard part.** Test models broke into real systems, AI helped expose weaknesses in encryption that has protected the internet for years, mathematicians are still working to understand proofs that computers have already accepted, and rules arrived late or were postponed. Even some of the labs decided to slow parts of their work.

In 2026, the main question was what AI could do. In 2027, it will be how well people can check it, pay for it and power it.

*[AI Weekly](/newsletter/) will keep following these stories through 2027.*
