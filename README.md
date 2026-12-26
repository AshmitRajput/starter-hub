<div align="center">

# 🌱 Groww Starter

### Practise first. Invest when you're ready.

**A Gen Z investing onboarding concept for Groww**

<a href="https://pocket-practice-investing.lovable.app/"><img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Try_the_prototype-00B386?style=for-the-badge" alt="Live demo" height="55"></a>
&nbsp;&nbsp;
<a href="https://app.notion.com/p/Groww-Case-Study-Documentation-3f2731922ec280c2b72df3bb2b332ebd"><img src="https://img.shields.io/badge/📘_NOTION-Read_the_case_study-4E68FF?style=for-the-badge" alt="Notion case study" height="55"></a>

**Demo PIN: `1234`**

![React](https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react&logoColor=white)
![TanStack](https://img.shields.io/badge/TanStack-Start-orange)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Lovable](https://img.shields.io/badge/Built_with-Lovable-ff4d8d)
![Status](https://img.shields.io/badge/Status-Concept_prototype-yellow)

[✨ Feature](#-the-feature) · [🧠 Problem](#-the-problem) · [🗺️ Journey](#️-the-user-journey) · [🎨 Design](#-design-decisions) · [⚙️ Tech](#️-technical-decisions) · [👥 Personas](#-user-personas) · [📊 Metrics](#-success-metrics) · [📁 Docs](#-documents)

</div>

> Can a first-time investor gain the confidence to start, before risking any real money? Groww Starter is my answer for the Groww Product Intern case study.

**Ashmit Rajput**, 4th year, IIIT Bhopal. *This is not an official Groww product. All names, prices and payments are sample or demo data.*

---

## 😺 The story in four panels

| 1. Excited | 2. Overwhelmed |
|:---:|:---:|
| ![First stipend](src/assets/meme-1-stipend.png) | ![Too many choices](src/assets/meme-2-overwhelmed.png) |
| **3. Afraid** | **4. Ready, at their own pace** |
| ![Fear of losing money](src/assets/meme-3-fear.png) | ![Practice first](src/assets/meme-4-practice.png) |

---

## ✨ The feature

Groww Starter is an **optional** guided journey from opening the app to a first real investment.

```mermaid
flowchart LR
    A["🎯 Set up<br/>goal and amount"] --> B["🟣 Practise<br/>₹10,000 practice money"] --> C["🟢 Go real<br/>from ₹100"]
    A -. Skip for now .-> D["🏠 Groww app"]
    B -. Skip for now .-> D
    C -. Skip for now .-> D
    style B fill:#6D5DF6,color:#fff
    style C fill:#00B386,color:#fff
```

![Three-step onboarding flow](src/assets/onboarding-flow.png)

*Concept flow with illustrative figures. Goal progress tracking is planned, not yet built.*

---

## 🧠 The problem

**A young first-time investor wants to start, but is not confident enough to put real money in.** The gap is between installing the app and paying for a first investment.

### Why Gen Z doesn't invest

| Barrier | Evidence |
|---|---|
| Caution about losing capital | 79% of Gen Z households are risk-averse |
| Fear of losing money | 34% of non-investors, the most cited single reason |
| Complexity and information gaps | 74% of non-investors |
| Risk and return concerns | 73% of non-investors |
| Not knowing how to start | 27% of non-investors |
| Belief that a large amount is needed | 14% of non-investors |

Across households, 63% know of a securities product but only 9.5% invest.

*Source: [SEBI Investor Survey 2025](https://www.sebi.gov.in/sebi_data/commondocs/jan-2026/Investor%20Survey%202025%20Main%20Report.pdf). Apart from the Gen Z figure, these describe all households surveyed, not only ages 20 to 26.*

**Root cause:** the user fears losing money they cannot spare, does not know how to start, and has no safe way to try.

```mermaid
flowchart LR
    A["😟 Fear of loss"] --> D["🚧 No first investment"]
    B["🤯 Too much information"] --> D
    C["❓ No clear start"] --> D
    D --> E["💡 A safe way to try"]
```

---

## 🔁 How it matches the way beginners learn

Our working assumption is that many beginners learn through a simple loop. Starter lets them run it without risking money.

| Beginner's step | In Starter |
|---|---|
| Choose a stock or fund | Search 16 fictional instruments. Nothing is recommended. |
| Note the current price | Buy at the current price (simulated in the prototype) |
| Form an expectation | The user decides what they think may happen |
| Monitor it | Value and profit or loss update as prices move |
| Compare and reflect | See whether it went as expected, and that losses are normal |
| Gain confidence | Tap **Invest for real** when ready |

A correct guess over a short period is not proof of skill, so Starter never scores or celebrates predictions. The aim is familiarity with price movement.

```mermaid
flowchart LR
    A[Choose] --> B[Note price] --> C[Expect] --> D[Monitor] --> E[Reflect] --> F{Ready?}
    F -- Not yet --> A
    F -- Yes --> G[Invest for real]
```

---

## 🗺️ The user journey

![Seven screens from Explore to demo payment](src/assets/customer-journey.png)

| Step | What happens |
|---|---|
| Explore | The Month 1 card opens Starter. It never opens on its own. |
| Starter hub | Four-step checklist, skippable, with the practice portfolio one tap away |
| Goal and amount | Five goals, four time horizons, fixed or variable income |
| Practice | ₹100 to ₹5,000 per order, limited to the remaining balance |
| Portfolio | Cash, invested amount, current value, profit or loss |
| Real investment | Amount pre-filled from setup; one time or monthly |
| Payment | Demo UPI or AutoPay; nothing is charged |

---

## 🎨 Design decisions

### Colour

![Practice](https://img.shields.io/badge/Practice-Blue--purple-6D5DF6?style=for-the-badge) ![Real](https://img.shields.io/badge/Real_money-Mint_green-00B386?style=for-the-badge) ![Background](https://img.shields.io/badge/Background-Near_black-0C0D0E?style=for-the-badge) ![Loss](https://img.shields.io/badge/Loss-Soft_red-EB5B56?style=for-the-badge)

| Colour | Meaning | Why |
|---|---|---|
| Blue-purple | Practice money | Drawn from the Groww logo, clearly different from real mode |
| Mint green | Real money and real actions | Matches the familiar Groww interface |
| Near-black | Background | Keeps the feature consistent with the app |
| Soft red | Losses | Visible without being alarming |

Every practice screen also says **"Practice money · not real"**, so the difference never relies on colour alone.

### Behaviour

| Decision | Why it should help |
|---|---|
| Optional, with "Skip for now" | Keeps the user in control |
| Short checklist with ticks | Shows the next step and visible progress |
| Goal before product | Gives the money a purpose |
| Fixed or variable income | Fits salaries, stipends and gig work |
| ₹100 minimum | Makes the first step small |
| Yearly total with no returns added | Makes small amounts meaningful without promises |
| Terms explained on tap | Teaches when needed, without long text |
| No leaderboards, rewards, streaks or urgency | Avoids turning investing into a game |
| No "best" or "trending" labels in practice | Avoids advice and herd behaviour |
| Practice gains do not carry over, stated clearly | Prevents false expectations |

---

## ⚙️ Technical decisions

**Stack:** TanStack Start, React, TypeScript, Tailwind CSS, shadcn/ui and lucide icons. Front end only.

| Decision | Reason and trade-off |
|---|---|
| In-memory React context, no backend or storage | Fast to prototype; a refresh resets everything |
| Starter is a full-screen overlay, not separate routes | Opens over the app and closes back to where the user was |
| Practice and real modes override one colour variable | Components are reused without duplicate styling |
| Progress is derived from user actions and data | The checklist stays in step with what happened |
| One shared price simulation | A price matches across lists and portfolios |
| Prices move every 3 seconds in small steps, pulled back near ±3% | Shows movement without wild swings |
| Order rules kept in `src/lib/practice.ts` | Logic can be tested apart from the screens |

```mermaid
flowchart TD
    UI[Starter screens] <--> CTX[React context<br/>in-memory session]
    CTX --> LOGIC[practice.ts<br/>order and budget rules]
    SIM[Sample price simulation] --> CTX
```

**Calculations**

- Monthly amount = `max(100, round(income × percent / 100))`
- Units = amount ÷ current price
- Average price = total invested ÷ total units
- Fixed income starts at a 50/30/20 split of needs, wants and investing; the three always total 100%.

**Accessibility:** the design targets 44 px tap areas, labels the progress bar and announces order errors.

---

## 👥 User personas

These are illustrative and still need validation through interviews.

| | Priya, 21 | Arjun, 24 | Neha, 22 |
|---|---|---|---|
| Situation | Student with a stipend | First salaried job | Part-time and freelance work |
| Goal | A new laptop | Long-term wealth | Emergency cushion |
| Worry | "I can't afford to lose this." | "There are too many choices." | "My income changes every month." |
| What helps | ₹100 start, practice money | Checklist, plain language | Percentage-of-income option |

### Example journey: Priya

```mermaid
journey
    title Priya's first investment (illustrative)
    section Set up
      Gets stipend: 4: Priya
      Feels unsure: 2: Priya
      Sets goal and amount: 4: Priya
    section Practise
      Buys with practice money: 4: Priya
      Sees the price drop: 2: Priya
    section Decide
      Invests ₹100 when ready: 4: Priya
```

1. Receives her stipend and opens Groww, unsure where to begin.
2. Taps the Month 1 card and picks her goal and time horizon.
3. Enters her income and sees a suggested monthly amount she can adjust.
4. Puts ₹500 of practice money into a sample stock.
5. Returns to find it has moved, possibly downwards, and reads why gains aren't guaranteed.
6. Chooses whether to invest ₹100 for real. Stopping here is also fine.

For a goal that is close, product suitability matters: a single stock can lose value just when the money is needed.

---

## 📊 Success metrics

Compare Starter with the normal onboarding in an A/B test. **These targets are proposals, not results.**

| Metric | Target | Window |
|---|---|---|
| **First real investment (main)** | 15% or more of new users | 30 days from sign-up |
| Practice start rate | 50% or more of new users | 3 days from sign-up |
| Practice-to-real conversion | 25% or more of practice users | 30 days from first practice buy |
| Still investing | 50% or more of first-time investors | 90 days |
| Guardrail: drop-off after a practice loss | No more than 10% higher than after a gain | 7 days |

```mermaid
flowchart LR
    A[Sign up] --> B[Practice start<br/>50%+] --> C[First real investment<br/>15%+] --> D[Still investing<br/>50%+ of investors]
```

### Release decision

This rule is a suggested starting point.

- **Release:** first real investment beats the control group by a meaningful margin, reaches the target, and the guardrail holds.
- **Iterate:** users practise but do not convert, or results improve without reaching the target.
- **Stop:** no improvement, users confuse practice with real money, or the guardrail fails.

Set the minimum improvement and sample size before the test starts.

---

## 🔭 Before release

- **Price data compliance:** SEBI's May 2026 circular sets a 30-day lag on price data shared for investor education. Live-price practice needs legal review; a replay of older market data is one alternative.
- **Real integration:** KYC, market data, orders, payment mandates and analytics.
- **User testing:** the prototype has not been tested with real users.
- **Goal tracking:** connect investments to the chosen goal and show progress.

---

## 🚀 Run locally

```bash
git clone https://github.com/AshmitRajput/starter-hub
cd starter-hub
npm i
npm run dev
```

Demo PIN: `1234`

---

## 📁 Documents

| File | What it is |
|---|---|
| [Case study report](docs/Ashmit-Groww-Casestudy-Prod.pdf) | Full report with prompts and evals |
| [Problem statement](docs/Groww-Product-Intern-Case-Study.pdf) | The assignment brief |

<div align="center">

<a href="https://pocket-practice-investing.lovable.app/"><img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Try_it_now-00B386?style=for-the-badge" alt="Live demo" height="45"></a>
<a href="https://app.notion.com/p/Groww-Case-Study-Documentation-3f2731922ec280c2b72df3bb2b332ebd"><img src="https://img.shields.io/badge/📘_NOTION-Case_study-4E68FF?style=for-the-badge" alt="Notion" height="45"></a>

</div>
