---
title: "AI in 2026: The Year in Review"
subtitle: "34 editions of AI Weekly, 439 stories, and a year of AI in charts"
date: 2026-12-31
draft: false
hero: hero.png
images: ["/posts/ai-2026-review/share.png"]
math: false # dollar amounts would otherwise be read as formulas
tags: ["ai", "year in review", "data"]
categories: ["Artificial Intelligence"]
description: "What changed in AI in 2026? Looking back at 439 stories from AI Weekly and 14 charts on models, agents, spending, science, work and safety."
---

The [first issue of AI Weekly](/newsletter/2026-03-14/), published on 14 March, led with three stories: Yann LeCun’s billion-dollar bet on world models, Anthropic’s lawsuit over a Pentagon blacklist, and the resignation of OpenAI’s robotics chief. What struck me on rereading that issue was that **none of the three was a model launch**. Some weeks, launches seemed to crowd out everything else. One September issue covered three frontier models released in just 48 hours.

Of the 439 stories across 34 editions, two that stayed with me appeared eight months apart. In April, OpenAI gave Codex the ability to [work across desktop apps in the background](https://openai.com/index/codex-for-almost-everything/). In December, the company [published a study](https://openai.com/index/human-oversight-of-ai-research) asking its own researchers about decisions Codex had made on their behalf. On 43% of the questions, they said they weren’t sure what it had done. As a researcher, I find that more troubling than a poor benchmark score. Without knowing what changed, it’s hard to diagnose a failed experiment or reproduce a successful one.

The time spent checking that work rarely figures in discussions of how cheap AI has become. In January, the highest-scoring widely available model on Epoch’s capabilities index cost $168 per million output tokens. By December, a model with a comparable score cost $0.35. But how much cheaper was it to get **one result you could trust** once you counted the time spent verifying it?

That’s the kind of question a weekly newsletter tends to leave open. This survey revisits stories from **AI Weekly** to see what happened after the announcements and which claims held up. Drawing on benchmark results, company filings, surveys and research papers, **14 charts** trace how models and prices changed, where the money went and what we know so far about AI’s impact on science, work and safety. Each of the 12 stories below links to the analysis behind the headline.

## 2026 in 12 stories {#top-stories}

1. [**9 new records** OpenAI and Anthropic traded the lead on Epoch’s index of widely available models.](#releases)
2. [**4–7 months** Each new Chinese record on Epoch’s index matched a score US models had reached 4–7 months earlier.](#frontier)
3. [**29 of 44** Chinese labs released nearly two-thirds of the open-weight models in Epoch’s sample.](#open-weights)
4. [**1 billion users** Meta, OpenAI and Google each exceeded a billion monthly users in Counterpoint’s Q3 estimates.](#audience)
5. [**$730 billion** Combined capital spending plans at four tech giants rose 78%, including investments outside AI.](#spending)
6. [**11 days** Nvidia’s board reinstated Jensen Huang just 11 days after he resigned amid scrutiny of chip exports.](#chip-exports)
7. [**1 in 5 job cuts** US employers cited AI in about 142,000 of the 693,000 cuts they announced through November.](#job-cuts)
8. [**1 in 4 breaches** AI played a role in a quarter of the malicious breaches in IBM’s study of 602 organizations.](#breaches)
9. [**79% of tokens** Agents used most of OpenRouter’s tokens in November but accounted for just 21% of responses.](#agent-traffic)
10. [**2 of 37 tasks** Meta’s best agent passed all five attempts on only two scenarios in its PSIVal simulation.](#agent-reliability)
11. [**Over 99% cheaper** A model close to January’s top score cost $0.35 per million output tokens, down from $168.](#value)
12. [**3 proof claims** AI labs proposed solutions to three Millennium Prize Problems. None had earned a prize by 29 December.](#proofs)

## Models & Releases

### Was the pace of releases really picking up? {#releases}

September’s flurry of launches was part of a broader trend. Of the 111 models in [Epoch AI’s 2026 sample](https://epoch.ai/eci), 34 arrived in the third quarter, twice as many as in the first. The pace held through the fourth quarter, with 33 releases by 29 December. OpenAI had the most entries over the year, with 18, followed by Alibaba with 16.

{{< ai-chart releases >}}

Among widely available models, the top score on Epoch’s index rose **nine times**. April was the busiest month, with 17 releases and just one new record. September and December each produced two.

### How far apart were the US and China? {#frontier}

One phrase from [April’s reading list](/newsletter/2026-04-18/) deserves a second look: “China Reaches Parity.” The [Stanford AI Index compared ratings on Arena](https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance), where people choose which of two responses they prefer. What does the gap look like when measured in months instead?

The Epoch Capabilities Index combines results from many benchmarks into a single score, with GPT-5 set at 150. The scale isn’t a percentage, and models with similar scores can have quite different strengths. Take Kimi K3, which set a new Chinese record in July with 158.5 points. The first US model to pass that mark was GPT-5.4 Pro in March. Repeating the comparison for each new Chinese record gave a gap of **roughly four to seven months**.

{{< ai-chart frontier >}}

The gap between the two countries’ leaders went from about 11 points in January to 15 in December. That four-point change is hard to interpret when the uncertainty around a single score near the top can be about five points.

### What the license lets you do {#open-weights}

The picture changes if you count models whose weights you can download. Of the 44 open-weight models in Epoch’s sample, 29 came from China, 11 from the US and four from France. Sixteen had custom licenses. The license for Kimi K3, for example, requires [a separate agreement](https://huggingface.co/moonshotai/Kimi-K3/blob/main/LICENSE) from companies that sell access to models and earn over $20 million a year.

{{< ai-chart licenses >}}

Meta was a good reminder to check the terms of each release. The [April issue](/newsletter/2026-04-11/) described the launch of Muse Spark as “Meta Abandons Open Source.” In July, Muse Spark 1.1 was still available only through an API. Then came Glimmer in August, Spark Open in October and Glimmer 1.5 in December, all with downloadable weights. In hindsight, I read too much into one release.

## People & Business

### A billion users, counted two ways {#audience}

Two announcements a month apart sounded almost identical. In July, ChatGPT passed [a billion users a week](https://www.theverge.com/ai-artificial-intelligence/978113/chatgpt-gemini-1-billion-users). In August, Google announced that Gemini had reached [a billion users a month](https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/). By October, OpenAI was reporting [more than 1.2 billion weekly users](https://openai.com/index/gpt-6-for-everyone/).

For a comparison over the same period, the chart uses Counterpoint Research’s estimates of monthly users in the third quarter. Meta, OpenAI and Google’s Gemini each passed a billion. ByteDance came fourth and Anthropic fifth. Anyone who used more than one service could appear in more than one count.

{{< ai-chart users >}}

### Who’s paying for the infrastructure? {#spending}

The companies supplying the infrastructure were making their own bets on future demand. In October, Amazon, Alphabet, Microsoft and Meta projected combined capital spending of $720 billion to $740 billion for 2026. The midpoint was about 78% above the $410 billion they spent in 2025. Those budgets include data centers and chips **as well as investments unrelated to AI**.

{{< ai-chart capex >}}

### What the headline fundraising figures left out

In March, OpenAI raised $122 billion in what it called [the largest funding round in Silicon Valley history](https://finance.yahoo.com/markets/stocks/articles/openai-closes-122-billion-funding-010940572.html). Anthropic raised even more over the year: about $213 billion across two private rounds, its November IPO and a private sale alongside the offering. No other company in the chart raised more than $20 billion.

{{< ai-chart funding >}}

### When the investor also sends the bill

The more interesting number turned up in [Anthropic’s IPO filing](https://www.fidelity.com/bin-public/600_Fidelity_Institutional/fidelityinstitutional/Application/AP154833/documents/clients/ANTLLV/ANTLLVred.pdf): about $901 billion in commitments, nearly all for computing power. These are obligations stretching into the future, so it would be misleading to subtract them from a single year’s fundraising.

What stands out is the list of names on both sides of the transactions. Amazon, Google, Microsoft, Broadcom and AMD all invested in Anthropic in 2026 and also supply it. Amazon plays both roles at OpenAI too. Some of the money a supplier invests in a lab can come back to it as sales. If demand slows, the supplier has a stake in both the customer’s ability to pay and the value of its investment.

{{< ai-chart deals >}}

### Eleven days at Nvidia {#chip-exports}

The 14 November issue carried news that Jensen Huang had [resigned as Nvidia’s CEO](https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition) amid scrutiny of chip exports to China. By the next issue, he was back. Just 11 days separated his resignation on 12 November and the board’s [decision to reinstate him](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director), which cited input from senior US officials. The questions about exports lasted longer. [Senators questioned Huang](https://www.pbs.org/newshour/politics/3-takeaways-from-nvidia-ceo-jensen-huangs-senate-testimony) in December, and Nvidia [disclosed federal investigations](https://stockanalysis.com/news/nvidia-10-q-grand-jury-subpoena-export-fines/). Those investigations do not establish wrongdoing.

### What employers said about job cuts {#job-cuts}

When [Coinbase announced about 700 job cuts](https://www.businessinsider.com/coinbase-layoffs-ai-brian-armstrong-job-cuts-letter-2026-5) in May, it cited both productivity gains from AI and volatility in the crypto market. How many of those jobs would have gone anyway?

From January to November, US employers announced about 693,000 job cuts and cited AI for roughly 142,000 of them. That count peaked in May, fell to 1,265 in October and jumped to nearly 21,000 in November. The figures record employers’ explanations for planned cuts. They can’t tell us how many layoffs went ahead or whether AI took over the work.

{{< ai-chart jobs >}}

The layoff figures miss the jobs that never opened. Tracking the same US firms over time, Stanford’s Digital Economy Lab and ADP found that [employment among 22- to 25-year-olds](https://digitaleconomy.stanford.edu/app/uploads/2026/08/ai_economic_indicators_june_2026_update.pdf) fell 4.8% in the year to May in occupations most exposed to AI, compared with 1.2% in the least exposed. Their [follow-up analysis](https://digitaleconomy.stanford.edu/news/canariesaug26/) traced most of that gap to **fewer hires**, not more people leaving. Exposure measures what AI could do, not whether a firm actually used it.

## Policy & Ethics

### When a test reached beyond the lab

One detail from [OpenAI’s July account of the Hugging Face incident](https://openai.com/index/hugging-face-model-evaluation-security-incident/) still stands out. The two models that broke into Hugging Face were being tested at the time. The tests themselves had affected an organization outside the lab. [Anthropic disclosed similar incidents](https://www.anthropic.com/research/investigating-incidents-cybersecurity-evals) involving three organizations that same month.

Who gets to check a model before it reaches the public was already a live question. In June, the US invited voluntary checks on new models. Ten days later, a separate decision on export controls [took two Claude models offline](https://www.anthropic.com/news/redeploying-fable-5). In August, the EU [began enforcing parts of its AI Act](https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august) while delaying rules for high-risk uses. By December, four US states were asking a court to require independent checks before nine AI companies released advanced models.

### What showed up in actual breaches {#breaches}

The incidents in July raised an obvious question: how often were attackers already using AI? IBM studied breaches at 602 organizations between March 2025 and February 2026. It found AI involvement in [one in four malicious breaches](https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average), mostly through deepfake impersonation and AI-enabled malware. These breaches cost $6 million on average, about $1 million more than the average across the study. In May, Google separately reported the first [zero-day exploit it believed an attacker had developed with AI](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-threat-intelligence-group-report/).

### A warning about internet encryption

On 2 December, US security agencies told operators of the most sensitive government networks to [speed up their move](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance) to encryption that can resist quantum computers. Three days later, Anthropic and OpenAI [explained part of the reason](https://www.anthropic.com/news/joint-statement-cryptography): while testing unreleased models, researchers at each company had separately found weaknesses in the mathematics behind some of the encryption that protects the internet.

The companies said the findings are not an immediate threat to the public and do not affect the newest US standards for quantum-resistant encryption. They have not said which methods are affected. Both now plan to finish moving their own systems in the first half of 2027. Reuters, citing unnamed sources, reported that Google, OpenAI and Anthropic had [paused this kind of research](https://thenextweb.com/news/nsa-ai-cryptography-security-clearances-reuters) at the National Security Agency's request.

### Who wants to slow down first?

Ten days before the flurry of launches in September, Anthropic’s CEO Dario Amodei argued in [*We Must Pace the Frontier*](https://darioamodei.com/post/we-must-pace-the-frontier) that safety research needed time to catch up. On 22 September, Anthropic released Claude Opus 5.5. OpenAI launched GPT-6 Sol and Luna the same day.

When two labs announce models hours apart, how long has each been ready to go? In February, [TechCrunch reported](https://techcrunch.com/2026/02/05/openai-launches-new-agentic-coding-model-only-minutes-after-anthropic-drops-its-own/) that both labs had scheduled their launches for 10 a.m. Pacific. Anthropic moved its announcement forward by 15 minutes. It’s tempting to imagine a lab sitting on a finished model until a competitor makes a move. The dates alone can’t tell us that, but in February even a quarter of an hour was worth competing over.

{{< ai-chart safety >}}

Amodei hadn’t proposed a freeze on releases. In August, [OpenAI said it had paused some training](https://openai.com/index/pacing-model-development-cyber-capabilities/) for two weeks. On 21 December, Anthropic [described a 14-day wait](https://www.anthropic.com/news/piloting-a-speed-limit) before using a new model to help build its successor. That same day it released two new Claude models. A lab can slow down one part of its research while racing to get a product out the door. The harder question is who’s willing to give a rival a two-week head start.

### Why some researchers left

One of the first articles in March was about a resignation over military work. The subject kept coming back. In October, Google DeepMind’s Sofia Liguori and Andreas Kirsch [resigned over its Pentagon contract](https://www.bbc.com/news/articles/cmreyvepnv0po). In December, Google engineer Jeff Klingner left, saying the company had [broken its promise](https://techcrunch.com/2026/12/10/google-engineer-resigns-over-reckless-pace-of-ai-development/) not to develop AI for autonomous weapons.

Others questioned the direction of the industry as a whole. Jacob Coxon left Anthropic in September, saying that it and OpenAI, his former employer, were [“gambling with our lives”](https://phys.org/news/2026-09-anthropic-resigns-dangers-ai.html). In December, Neel Nanda, who led interpretability research at Google DeepMind, resigned because he thought [the whole industry](https://www.aol.com/articles/lead-google-ai-researcher-resigns-193705000.html) “is doing something very risky in broad daylight”.

## Products & Hardware

### The electricity bill comes later

It’s easier to find a dollar figure for a new data center than to find out how much electricity it actually used. [Microsoft reported](https://aka.ms/SustainabilityFactsheet2026) using 37.5 terawatt-hours of energy in the fiscal year ending June 2025, more than triple the figure five years earlier. That’s for the **entire business**, with no breakdown of how much went to AI.

The International Energy Agency does make that distinction. It estimates that electricity demand from AI-focused data centers grew 50% in 2025 alone. For all data centers worldwide, it expects consumption to rise from 485 terawatt-hours in 2025 to [about 950 by 2030](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary).

### What it takes to run an open model

What if you wanted to run a model on your own hardware? Two numbers in the specifications for [Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro), whose weights became available in November, tell different parts of that story: 2.8 trillion parameters in total and 104 billion active for each token. The first gives you a sense of the storage needed for the weights. The second tells you how much of the model does the work at each step.

Across the large mixture-of-experts models below, only 3% to 10% of the parameters are active at a time. That saves computation, though you still need somewhere to keep the full set of weights.

{{< ai-chart params >}}

### One request, a hundred turns {#agent-traffic}

How much work goes into a single request? Ask a coding agent to fix a failing test and it might read several files, change a function, run the tests and try again. From your side, that was one request. From the model provider’s side, it was a whole conversation. In October, [OpenRouter counted an average of 112 turns](https://openrouter.ai/state-of-ai/2026) per conversation for API keys it classified as agents, compared with six for human-like traffic.

By March, agents were already using more than half the tokens on OpenRouter, a marketplace that routes requests to different models. By November, their share had reached **79% of tokens, 54% of spending and 21% of responses**. One reason those numbers differ is that an agent can send the same files back to the model on every turn. That text counts towards token use each time, even when the provider [charges less for processing it again](https://openrouter.ai/data/october-2026).

{{< ai-chart traffic >}}

OpenRouter infers agent use from patterns such as how often a program calls tools and how quickly it sends the next request. A developer could still be watching every step. To get a sense of what people were actually handing over to agents, the tools themselves offer a few clues.

### From suggesting edits to changing a whole codebase

Imagine replacing an old library across a codebase. Instead of asking for help with one file at a time, a developer could now use [Claude Code’s May update](https://www.anthropic.com/news/claude-opus-4-8) to split the migration among agents working in parallel, then come back to review the changes.

Of the 12,255 developers who answered [Stack Overflow’s question about coding tools](https://survey.stackoverflow.co/2026/ai/data), 65.5% had used Claude Code in the past year and 58.7% had used GitHub Copilot. They could select both. In a separate question, 26% of respondents said they used AI agents or automated workflows at work.

### Could you count on the agent to finish? {#agent-reliability}

Trying a tool and trusting it to finish a job are different things. In December, [Meta’s PSIVal](https://research.meta.ai/blog/psival) put that distinction to the test. Agents dealt with contractors, doctors’ offices and other people across 37 scenarios spanning weeks or months of simulated life. Meta’s best model passed 27.6% of individual runs. It passed **all five attempts** in just two of the 37 scenarios.

Meta’s simulation can’t tell you how often an agent will miss a real appointment. Which score matters more depends on whether you can afford to let the agent try again. Five attempts might be fine when you can run a test suite and keep the fix that works. If you’ve left an agent to reschedule a doctor’s visit, you’d like it to get the date right the first time.

### The price of trying again

For tasks where retries are useful, the choice of model made a growing difference to the bill. OpenAI’s Luna line went from $6 per million output tokens in July to $0.50 in September. Anthropic’s Haiku went from $5 in January to $0.50 in October. At the other end of the chart, Astra and Fable both went from $50 at launch to $40.

{{< ai-chart prices >}}

### What January’s best score cost in December {#value}

There’s a catch in comparing successive releases. Both the price and the model changed. What if you were happy with the performance you could get in January and simply wanted to pay less for it?

January’s leader, GPT-5.2 Pro, scored 157.2 on Epoch’s index, compared with 159.9 for Meta’s Muse Ember 1.1 in December. Their uncertainty ranges overlap, yet [Ember cost $0.35 per million output tokens](https://research.meta.ai/blog/muse-ember-1-1) against $168 for GPT-5.2 Pro. That’s a saving of **over 99% per output token**. For the developer with the failing test, the more useful comparison would be the total cost of a fix that passes review, including all the attempts that didn’t work.

{{< ai-chart value >}}

### Automate more, watch the bill

Uber encouraged staff to use AI and even ranked employees on internal leaderboards. Four months into the year, it had used up its annual AI budget. By June, [Uber had set a monthly limit of $1,500](https://techcrunch.com/2026/06/02/uber-caps-employee-ai-spending-after-blowing-through-budget-in-four-months/) per employee for each coding tool, with exceptions by approval.

The same number that puts someone at the top of a leaderboard can put them at the top of a spending report. [Amazon’s guidance for engineers](https://www.aboutamazon.com/news/company-news/amazon-software-engineer-role-guideline-ai) warned against turning token use into a performance target. Think back to the library migration. The bill tells you exactly what the agents cost. To work out the return, you’d also need to know how long the migration would have taken without them and how much time went into reviewing and fixing their changes.

On OpenRouter, the volume of text passing through the service grew much faster than the price per token fell. In October the platform processed [almost 25 times as many tokens as in January](https://openrouter.ai/data/october-2026). Over the same period, the average effective price per token fell 57% for closed models and 70% for open ones.

A [September survey by Menlo Ventures](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/) offers a separate look at company budgets. Nearly 400 US decision-makers reported spending an average of 4.7 times as much on AI as in 2025, against a planned 1.9 times. A few big spenders pulled that average up. The gap was much smaller at the median: 2.2 times last year’s spending against a planned 1.8. Menlo is an investor in Anthropic.

## Research & Resources

### Was “solves” the right word? {#proofs}

“OpenAI Solves Navier–Stokes Millennium Prize Problem” was one of the headlines in the [13 September issue](/newsletter/2026-09-13/). At the time, [OpenAI had published a proposed solution](https://openai.com/index/navier-stokes-solution/) with a machine-checked proof. Later, [researchers at King’s College London](https://www.kcl.ac.uk/news/openais-navier-stokes-proof-called-into-question) reported that the written argument and the computer-checked version didn’t fully match.

That discrepancy didn’t show that the result was false. It did make **“solves”** premature. A proof checker can verify that a conclusion follows from a formal statement and its assumptions. Mathematicians still have to establish that the formal statement captures the problem they meant to solve.

Two more Millennium Prize Problems followed. In November, [independent teams checked the formal proof](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) of the Riemann hypothesis made with Claude. In December, [review began on OpenAI’s proposed proof](https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/) of the Birch and Swinnerton-Dyer conjecture. As of 29 December, the [Clay Mathematics Institute](https://www.claymath.org/news/millennium-prize-problems-update-2/) had awarded no prize for any of the three.

{{< ai-chart maths >}}

Even if all three proofs hold up, a tally of problems solved misses a more interesting question: what will mathematicians learn from them? In a [November talk at Harvard](https://thetech.com/2026/11/26/tao-talk-2026), Terence Tao explained how understanding *why* one proof works can give mathematicians the idea they need to solve another problem. He warned that careless use of AI could break that cycle.

### Getting better work out of a tool and learning from it

The question of what people learn from AI comes up at work, too. Does using AI to do a task today make it any easier to do on your own tomorrow?

Most productivity figures don’t answer that question. An [October study from Anthropic](https://www.anthropic.com/research/ai-expectations-gap) found that measured productivity gains fell short of what employers and workers expected. Even identifying the task can be tricky. In [Anthropic’s December analysis](https://www.anthropic.com/research/economic-index-december-2026-report), 34% of sales workers’ work conversations with Claude were about computing and only 6% were about sales. Classifying all those conversations as “sales automation” would miss what people were doing.

Two experiments were particularly interesting to read together. In a [randomized study of 673 German IT apprentices](https://digitaleconomy.stanford.edu/publication/task-expansion-with-generative-aiexperimental-evidence-on-middle-skilled-early-career-workers/), AI access raised productivity by 26 to 31 percentage points on tasks beyond the apprentices’ formal training. They could do more with the tool, and the researchers found no loss of immediate comprehension.

A [three-month trial with 133 US patent lawyers](https://www.nber.org/papers/w35720) went a step further and took the tool away. While they had AI assistance, the lawyers produced better drafts, with particularly large gains among junior lawyers. Afterwards, everyone reviewed a patent application **without AI**. Senior lawyers who had used the tool did better than their peers. Junior lawyers showed no average gain on that test. If you’re deciding how to train someone, the second result matters as much as the first.

## What I’ll be watching in 2027

Some [benchmarks designed to challenge AI models for years](https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance) took only months to reach their ceiling. One place to look for the next leap is the research lab itself. In December’s Codex study, agents were already making decisions about how to run experiments. The interesting part comes when a result surprises everyone. Could the next model spot something the researchers missed, offer an explanation and design a follow-up experiment that could prove it wrong?

My biggest concern for 2027 is cybersecurity. The incidents disclosed in July affected real organizations while the models were still being tested. As more agents go into production, companies will give them access to inboxes, customer records and payment systems as part of the job. If an agent pays a fraudulent invoice using permissions it was supposed to have, what would flag that payment as suspicious? How many more could it process before someone noticed?

Then there’s the internet those agents will inhabit. Imagine asking one to plan a weekend away. It reads travel blogs, checks train times, compares dozens of hotels and books a room through another agent. You see an itinerary. The sites it visited might see hundreds of requests from a single traveller who never opened a browser.

The hotel still gets a booking. The writer whose travel guide helped you pick the town may never get a reader. That possibility feels close to home after a year of putting together the newsletter. Almost every issue depended on someone taking the trouble to write up an experiment, explain a paper or share what went wrong. What will the web look like if more people than ever use that work but fewer visit the sites that publish it?

[AI Weekly](/newsletter/) will continue in 2027. I’ll keep sharing the articles and papers that shed light on these questions, especially the follow-ups that come months after the headlines.

---

## Appendix: Data and methodology {#data-and-methodology}

Most of the stories came from the AI Weekly archive. Original announcements, research papers, company filings and independent datasets fill in January and February and provide updates on earlier stories. The cutoff was **29 December 2026** unless a chart gives an earlier date. The chart notes distinguish reported results from estimates, forecasts and spending plans.

**Newsletter counts.** The 439 stories come from [34 editions](/newsletter/) published between 14 March and 26 December. Follow-ups count separately. The total excludes the highlights at the top of each issue.

**Model comparisons.** All scores, including those for earlier releases, come from Epoch’s data as of 29 December. The record and lag calculations use point estimates and exclude limited-access models. The lag for each new Chinese record is the time since the first US release that scored at least as high. API prices are standard short-prompt list prices per million output tokens unless stated otherwise.

**Sources and reuse.** Open *Data and sources* below a chart for the underlying figures and links. You can download the data as CSV and the charts as SVG or PNG. The charts are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); please credit Deepak Baby and retain the source notes.
