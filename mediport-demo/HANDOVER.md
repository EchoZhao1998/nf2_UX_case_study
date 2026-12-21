# MediPort Demo — Handover

_Last updated: 16 Nov 2026 · Owner: Echo Zhao (CareLink Lab)_

## 1. Why this exists
Working web demo of MediPort for the **UNDP × Tencent Youth AI4SDGs Impact Challenge 2027**
(Disability Inclusion track). **Deadline: 31 Dec 2026, 23:59 GMT+7.**
Submission = 6-page form + pitch deck + 2-min video.

Eligibility gaps this demo must close:
- **AI must be core** to how the product delivers value (PwC version left AI ingestion on the roadmap).
- **Beyond idea stage**: functional prototype/MVP **tested with users** → plan 5–8 usability tests.
- **Based in / delivering in a UNDP Asia-Pacific country** → recruiting a Malaysia-based medical teammate; Malaysian pilot framing.
- Open question: does an unregistered student team count as an "organisation"? → email UNDP contacts.

## 2. Source material
- PwC final report: `../collab/PwC/PwC Inclusive Future Lab — Project Final Report_MediPort_Carelink Lab.pdf`
- Figma: 2 pages — **Component** (colours, type, components; not all used) and **Hi-fi** (31 frames).
  - Move file to **MUM_thesis** team (education plan, Full seat ≈ 200 MCP calls/day).
    NF2_MediPort team is Starter/View ≈ 20 calls/month — too few.
- Do **not** use thesis (NF2-SWN interview study) data here — ethics scope.

## 3. Demo scope (build in this order)
1. **Design tokens** from Figma Component page (colour, type, spacing).
2. **Snapshot / Consultation Summary** screen (hero). Order: identity → communication accommodations
   → current concerns → key facts → timeline with source docs → NF2 symptom screen → other history.
3. **Upload → AI extraction**: photo/PDF of a report → LLM returns structured timeline entry → feeds Snapshot.
   Output languages: English / 简体中文 / Bahasa Malaysia.
4. **Live captions** via browser Web Speech API (no key needed).
5. *(If time)* **"Ask MediPort" chatbot** — RAG over 15–30 curated trusted NF2 sources, answers cite sources,
   refuses diagnosis/dosing, says "no trusted source" when nothing matches.

Out of scope: community, Care Hub, archive, AID Card, accounts/database.

## 4. Tech decisions
- Front end: React (Vite) web app, responsive/mobile-first.
- AI: one serverless function (Vercel) holds the API key and calls a vision-capable LLM.
  Never put the key in front-end code.
- Hosting: Vercel free tier (GitHub Pages can't run the function).
- Data: **synthetic NF2 reports only**; process in memory, store nothing.
- Figma is a **reference, not a blueprint** — adapt to clean code.

## 5. Working loop
Echo sends a Figma frame link (right-click → Copy link to selection) → Claude reads design context
→ builds screen in this folder → Echo previews and gives plain-language feedback → iterate.

## 6. Timeline
- 22 Nov — teammate recruited (call via supervisor → Jeffrey Cheah School of Medicine & Health Sciences)
- 10 Dec — demo built
- 20 Dec — 5–8 user tests done
- 28 Dec — deck + 2-min video
- 30 Dec — submit

## 7. Progress log
- [x] Figma file moved to MUM_thesis team (16 Nov)
- [x] Tokens extracted → `src/styles/tokens.css` (16 Nov)
- [x] Snapshot screen — v1 built from Figma 2235:3775 (16 Nov). Symptom + Medical Background tabs are placeholders.
- [ ] Upload → AI extraction
- [ ] Live captions
- [ ] Chatbot
- [ ] Deployed to Vercel
- [ ] User testing
## 8. Running the demo
```
cd NF2_case/mediport-demo
npm install      # first time only
npm run dev      # open the localhost link it prints
```
Structure: `src/styles/tokens.css` (design tokens) · `src/data/patient.js` (synthetic patient — AI extraction will write here)
· `src/components/` (header, tabs, profile, accommodations, timeline card, note) · `src/screens/SnapshotScreen.jsx`.

Known Figma issues: Allergy card on summary-bg repeats the Surgical text; 2025/2026 timeline cards repeat the resection text
(replaced with synthetic follow-up text in code); Neutral/50 is #FAFAF7 in variables but #F8FAFC on the Foundation sheet.
