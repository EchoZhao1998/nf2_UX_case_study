# PwC Inclusive Future Lab (Cohort 6) — Project Final Report

## MediPort — A Patient-Owned Disease Timeline and Consultation Communication Tool for People with NF2

**Team:** CareLink Lab · **Period:** 20 July – 30 August 2026
**Members:** Zhao Wanting (Echo Zhao), Project Lead · Sun Yiran · Zhang Shengxuan

---

# Part I — Project Information

## 1. Background

### 1.1 Context and rationale

Neurofibromatosis Type 2 (NF2) is a rare autosomal-dominant disorder with a reported incidence of roughly 1 in 25,000–33,000 births, characterised by bilateral vestibular schwannomas and associated tumours of the brain and spine. Management is lifelong and irreducibly multidisciplinary, governed by serial MRI surveillance in which the clinically decisive variable is change over time rather than any single result.

Two structural conditions shape how the disease is experienced in China. First, no specialist NF2 centre exists, so care is distributed across institutions in different provinces while each hospital's information system terminates at its own boundary; the patient becomes the only continuous record-holder in their own pathway, transporting paper reports and degrading MRI films between appointments. Second, the consultation alway intense, and a patient must reconstruct a multi-year history, respond to questioning, and receive a decision that may entail surgery, surveillance, or referral to a distant province.

A third condition intersects both: progressive sensorineural hearing loss is a defining feature of NF2. Masks, clinic noise, and time pressure therefore degrade the patient's remaining communication channel precisely at the point of highest clinical consequence.

### 1.2 Problem definition

The project's central analytical move was to reclassify the problem. Cloud storage is universally available, yet records remain unusable at the point of care; the deficiency is not storage but **transmission**. The information a clinician needs in the first minute exists, but sits in formats — paper, film, unaided recall — that cannot survive a five-minute exchange conducted through a failing auditory channel.

> **Problem statement.** People with NF2 in China must compress a longitudinal, multi-institutional medical history into a five-minute consultation, through a communication channel the disease itself is removing. The information exists; no artefact exists that can carry it into that conversation.

> **Design question.** How can a patient own, carry, and transmit a longitudinal medical history across institutions — within seconds, and without dependence on hearing?

This framing determines scope: it makes the consultation event, not the record archive, the object of design, and makes accessibility a determinant of the core function rather than an adaptation applied to it.

### 1.3 Research findings

We conduct a survey during 28 June to 06 July within Chinese NF2 patient WeChat community, got 38 valid replies. and then executed four semi-structured asynchronous interviews with two patients and two caregivers. Full analyses: Appendices 2 and 3.

**1. lack of digital solution.** No respondent (0 of 38) used any structured digital tool to manage their medical history. 65.8% relied on paper and films; the remaining 34.2% maintained no system at all. As 89.5% were three or more years post-diagnosis, these are settled practices, not transitional improvisation.

**2. information sccater.** 71.1% reported difficulty when consulting a new doctor or seeking cross-hospital care — principally because history was too fragmented to explain in a short consultation (36.8%) or because time was insufficient for a clinician to absorb years of progression (28.9%). The deficit is not medical knowledge but the absence of a presentable format.

**3. accessible communication pattern during medical consultation** 86.8% live with at least one impairment affecting device use: hearing loss 76.3%, motor difficulty and balance difficulty 39.5% each, vision impairment 28.9%.

**5.Imformation asysmmetry** In all four interviews a hearing relative had been drafted as interpreter, interrupting the patient's direct channel to their clinician; one participant reported that clinicians appeared unwilling to address him directly. Unelicited by the protocol, this redefined the summary as an accessibility device rather than a time-saving one.

### 1.4 Revisions to the original application

| As submitted | As executed | Rationale |
|---|---|---|
| AI record ingestion as core innovation | Roadmap capability; not built as an interface | Extraction accuracy could not be validated against real records in six weeks, and an invisible process demonstrates no design outcome |
| Community, research digest, health-record modules | Static concept cards and roadmap items | Scope constrained to the core pathway to preserve depth |
| Five core screens | 31 high-fidelity frames | Required for a realistic end-to-end pathway: language selection, accessibility onboarding, role selection, registration, capture routes, three-tab summary |

---

## 2. Implementation Process

### 2.1 Collaboration

- **Weekly stand-up (flexible):** scheduled according to work progress.
- **Asynchronous coordination:** daily communication and shared working documents via Feishu.

### 2.2 Weekly plan and execution

Status follows the execution tracker (Appendix 8), reconciled to actual delivery at close. 13 of 27 tracked tasks are complete.

**Week 1 (20–26 Jul) — Define.** 
- Kickoff walkthrough of survey insights and empathise assets. 
- Convergence from four personas to one primary and two secondary with written rationale: **Xiao Li** (newly diagnosed, progressive hearing loss, treated across three provinces), **Mother Chan** (keeper of a deaf daughter's ten years of films), **Father Wang** (56-year-old low-tech caregiver, deaf-blind son). 
- Create Problem statement FigJam canvas.
- Figma structure and design tokens begun.

**Week 2 (27 Jul – 2 Aug) — Ideate.** 
- Crazy Eights workshop; ~30 solution items categorised into five buckets, each 
- Clustering items, determine the design plan
- Competitor audit.
- Information architecture and user flow building
- Low-fidelity wireframe drafting
- Accessibility standard research 

**Week 3 (3–9 Aug) — High fidelity, interim submission.** 
- Interim deliverable submitted to PwC by email: 
- High-fidelity design system and initial screens begun.
- finetune IA and UF
- Drafting One-page medical summary.

**Week 4 (10–16 Aug) — High fidelity.** 
- Finish AI medical summary doc.
- Finalize all pages should live in High fidelity pototype.
- refine each hi-fi screen
- Start to build clickable prototype
- Create accessible usability-test script 

**Week 5 (17–23 Aug) — Validation and iteration.** 
- Finish Hi-fi and clickable pototype.
- Check and score the first design draft against accessibility cheaklist. Fix unpassed issue in screen. Export the final design.

**Week 6 (24–30 Aug) — Finalise.** 
- Edit Report 
- Prepare final presentation deck

---

## 3. Outcomes

### 3.1 High-fidelity interactive prototype — 31 frames (Appendix 1)

**Entry.** 

Language selection (Simplified Chinese / English), a three-screen value proposition, registration and verification.

**Accessibility-profile onboarding.** 

P1: The second stage of first launch captures a profile across four dimensions:
- Vision (larger text, higher contrast) - For low-vison users, 
- Hearing (captions, flash and vibration alerts) - For deaf/hard of hearing users, 
- Touch (larger targets, tremor tolerance) - for weak movbility users, 
- Simplicity (fewer steps, clearer guidance) - For low tech user, e.g. aged users

P2: Role selection follows: patient or caregiver. 
In concept, the app could push targeted information and service base on the users role.

P3: General infomation for register. 

Highlight: 
1. Different with general app register process. We put the accessible setting ahead as our audiences are highly possible in need of accommadation.
2. we disigned a AID card entry, considering first aid scenerio, which medical partitioners could aware the user's condition in the first time base on the information on device.

**Home** 
Explicity area is "Upload", which let user to upload medical record either capture by camera or device import. Each with save confirmation and AI summary operations options.
Three primary actions lie in middle column."log symptoms, my notebook, AI summary"
at the bottom of home page, displaying dynamic health-resource cards; capture by camera or device import, each with save confirmation.

**Consultation summary — the central screen.** Three tabs (Snapshot, Symptom, Medical Background). Snapshot presents, in order: 

patient identity; 

**communication accommodations** Indicating the patient communicating preference and best practice of communication for clinicians (e.g. "face the patient when speaking", "confirm important information in writing"); 

current concern(this base on assumtion that before generating summary, user is planning for a medical visit and do a small self check list provide by app); 

key clinical facts; 

a **medical timeline** in which every consultation, examination, and treatment event carries its source report and films, openable from the entry; NF2 symptom screening; and past, surgical, medication, allergy, and family history.

**Concept cards and roadmap.** 
Patient community (Q&A structure, prior answers surfaced first, privacy masking with user confirmation before posting), 
care hub (disease information, mental health support, caregiving skills, trial opportunities), and a documents archive by year.

### 3.2 Supporting assets

Function detailed design from information archtecture, where can find well-rounded design concept. 

---

## 4. Innovation

The problem statement identifies three failure points — the artefact, the channel, and the trust required to act on either. The innovations correspond to those points.

### 4.1 Accessibility in the first place
- Setting
- Thanks to the initial accessibility standard research, we consider all components must against the design rules.
  
### 4.2 Filling market gap
- Hospitial manage system untransparence among each other. this becomes a wall stuck bewteen patients and clinicians. There is no digital solution in china solve this issue best.
- focus on minor group. less researcher or business entities notice minor group and their demands.


### 4.3 A channel that easy HL patient

Because the markhall symptom of this NF2 is late-deafness, our design especially AI summary featurn is mianly for reducing communication frication between patients and providers. The consulting would base a clear text clue.

While the summary is established from real clinicians view - what data they need, what kind of struacture they prefer, if these information could either enhance patients' experience of exlarating doctors making decisions.

---

## 5. Social Impact

**Individual.** The first effect is on the patient's position within their own consultation. Where a hearing relative currently interprets in every household interviewed, an artefact that answers by being read restores a direct channel to the clinician. Accessibility is delivered not as an accommodation granted to the patient, but as information the clinician can act on.

**Community.** The mechanisms are not specific to NF2. Longitudinal cross-institutional care describes oncology follow-up, diabetes, and older patients with several conditions; unreliable spoken consultation describes people with hearing, speech, or cognitive impairment, and any patient whose appointment is mediated by a relative. Only content templates differ.

### 6. Limitations

The project is at concept-validation stage: no release, no usage data, formal testing outstanding. The impact claim is confined to two levels — the problem documented and quantified, and the response validated as workable and clinically credible.

---

## 6. Future Outlook



This design can be regerd as a digital solution for rare disease, chornic diseases, which require a long-term self-care health management. base on the survey and interview there lies another demand like remote-consultation preparation; plain-language treatment intelligence and trial alerts, etc. along with the home-care mode is thriving, we believe there is a huge market of digital healthcare tool.  

in the future, I want to enhance the research, explore the the challenges. demands of rare disease patients. finding a general solution for their health management. 

---

# Part II — Team Roles and Member Contributions

| Member | Role |
|---|---|
| Zhao Wanting (Echo) | Project lead; product and experience design; user research |
| Sun Yiran | Product design; accessibility review; documentation |
| Zhang Shengxuan | Medical content; user research |

## 1. Zhao Wanting (Echo) — Project Lead

**Responsibilities.** 

Planning, scheduling, and risk management; survey design, distribution, and analysis; four interviews and both research reports; facilitation of the point-of-view workshop, persona reduction, problem statements, solution categorisation, and goal statement; co-work on information architecture, user flows, the design system, Low-fidelity wireframe and all high-fidelity clickable portotype; final reporting.

**Capability development.**

*Data analysis to design decision-making.* An AI tool produced an initial survey draft that appeared complete. On review the lead applied one test to each item — which design decision would this answer change? — and found the draft largely failed it, producing questions reflecting survey convention rather than decision needs. The instrument was rebuilt from the intended conclusions backwards, and the test retained as a standing criterion for accepting AI-generated work.

*Design mindset* 
Apply what learned from UX design certification course on real world problem.
Wear others shoes from beginning to end, design each small component with carefully thinking

*Figma skills* 

During the design, either low-fidelity wireframe and high-fidelity prototype, once encounter problem, ask help from my lecturer and self learning how to use.

*Project management and risk mitigate* 
(ChatGPT complete)

## 2. Sun Yiran — Product Design, Accessibility Review, Documentation

*[To be completed by herself]*

## 3. Zhang Shengxuan — Medical Content and User Research

*[To be completed by herself]*

---

# Appendices

| No. | Title | Format |
|---|---|---|
| Appendix 1 | High-fidelity interactive prototype, 31 frames | PDF |
| Appendix 2 | Survey findings report (n = 38), notebook, charts | MD / PDF |
| Appendix 3 | Interview findings report (n = 4), transcripts | MD / PDF |
| Appendix 4 | Personas, journey maps, empathy map, user stories | PNG |
| Appendix 5 | Problem statements (EN/CN), POV board, red lines | MD / PDF |
| Appendix 6 | Ideation, categorisation, sketches | MD + PNG |
| Appendix 7 | Clinical Communication Brief | MD / PDF |
| Appendix 8 | Six-week plan and execution tracker | MD + XLSX |
| Appendix 9 | Concept cards and product roadmap | PNG |
| Appendix 10 | NF2 public-information cards | PNG (5) |
| Appendix 11 | Milestone reflection log | MD |

---

*Prepared by CareLink Lab. All figures cited are traceable to the primary materials in the appendices. Incomplete items are stated as such.*
