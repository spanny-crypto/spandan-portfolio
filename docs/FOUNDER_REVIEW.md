# Founder review: what is missing, unverified, or needs your approval

The site follows a strict rule: nothing is invented. Anything not supplied is left out,
and sections that need real content stay hidden until it exists. This file lists every gap.

## 1. Needed to complete the brief (sections currently hidden or thin)

| Brief section | What the site needs from you | Where it goes (`data.ts`) |
|---|---|---|
| Janus screenshots and demo | Screenshots or a recorded demo you are happy to publish. Nothing confidential. | `janus` (add `media`) |
| Janus: problem and vision | The problem and vision paragraphs are **my drafts** from your seven-stage description. Edit or approve them. | `janus.problem`, `janus.vision` |
| Janus: implemented / needs setup / not built | Taken from your Janus status report, kept high-level. Confirm each line is safe to make public. | `janus.implemented`, `.partial`, `.next` |
| Recognition details | For SparkX (IIT Bombay), Hacktoberfest, Kumbhathon, iQOO: organizer, year, category, project, your contribution, certificate or link. Year is shown only for Kumbhathon and iQOO (from the old site). | `achievements[]` fields `organizer, year, category, project, role, proof` |
| Evidence links | No achievement has a proof link yet. The brief requires one per proof point. | `achievements[].proof` |
| Case studies | Each case study shows only what the old site said. Missing: your role, the outcome, screenshots. | `projects[].role`, `.outcome` |
| Founder insight | 3 to 5 ideas tied to real work or published writing. | `insights[]` |
| Leadership and collaboration | Real examples, with permission from anyone named. | `leadership[]` |
| Timeline | Each milestone needs date, your contribution, outcome, evidence. Current entries only have year and a one-line description. | `timeline[]` |
| Research and writing | Real articles (title, date, reading time, summary, link). | `writing[]` |
| Beyond work | A few genuine interests. | `beyondWork[]` |
| Company links | Autono Labs website or other company pages, if any. | `companyLinks[]` |

## 2. Carried over from your old site and NOT independently verified

- Project stages (Shipped / Live / Active development / Prototype / Experiment) come from the old status labels.
- KumbhOS text: "charity work", "given to the government", "Government integration".
- Falcon OS text: "16 custom roles".
- Timeline: years 2017, 2019, 2021, and "Nine years of building" on the home page.
- "1 Year Left" under the $1M challenge. It is dated and probably stale.
- School "Mentors and reading" entry (David Goggins, Naval Ravikant, Paul Graham).

## 3. Links that could not be checked

This environment could not open github.com/priyankanilesh/*, falconos.netlify.app, getglance.netlify.app,
or the Twitter, LinkedIn, YouTube and Instagram links, which all use the handle `priyankanilesh`.
**Please click each one.** If that is not your account, give me the correct URLs.
Your real GitHub account in this workspace is `spanny-crypto` (repos include `kumbhos`, which is public).

## 4. Decisions I made that you may want to reverse

- YC application: you earlier asked me to remove it from the timeline, so it stays removed. The brief says
  YC applications and IdeaBaaz meetings, if shown, must be labelled "professional milestones". Give me dates
  and I will add them with that label.
- "They call it delusional until it ships" banner: I took "delusional" to mean bold and visionary.
- Lighthouse and axe results are from a local build, not the live site.

## 5. Not done

- Live-site audit (the live host was blocked from this environment).
- Manual screen-reader test (automated axe checks pass, no manual test).
- Not deployed. The brief says not to publish without approval.
