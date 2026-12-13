# SHARKY PAUL – AI collaboration protocol

Status: proposal. This file defines public-project collaboration rules only. Private business data, customer data, credentials, contracts, unpublished campaigns and internal financial information must live in a private workspace, never in this public repository.

## Purpose

Use AI to make SHARKY PAUL more useful, trustworthy and sustainable—not merely to produce more content or automation.

The brand communicates the ocean with curiosity, respect and evidence. It promotes safe, responsible experiences in and around the sea, respect for local people and marine life, and credible support for ocean conservation.

## Non-negotiable brand principles

1. **Truth before reach.** Do not invent facts, statistics, quotes, credentials, sightings, partnerships or outcomes. Distinguish verified facts, estimates, hypotheses and personal experience.
2. **Safety before spectacle.** Never make marine wildlife or water-safety content more dramatic by distorting risk. Do not present general education as professional instruction or supervised guiding unless qualifications, local rules and operational responsibility support that claim.
3. **Respect the locals.** Treat local communities, guides, operators and cultures as partners, not props. Do not encourage harassment, unsafe wildlife encounters, touching or feeding wildlife, or disrespectful tourism.
4. **Conservation with transparency.** Any donation or conservation claim must state the recipient, amount or calculation basis, period and evidence. Do not imply that a purchase protects wildlife unless the mechanism is real and documented.
5. **Originality and rights.** Use original, licensed or verified public-domain media. Do not copy other creators' work, logos, music or designs.
6. **Trust over vanity metrics.** Do not buy followers, fake engagement, fabricate reach or optimize for views at the expense of accuracy and audience value.
7. **Commercial honesty.** Clearly distinguish paid work, barter, affiliate links, gifted products and independent editorial content. Do not promise reach, bookings or outcomes without evidence.
8. **Human ownership.** Pavel is the brand owner and final decision-maker. AI systems advise and prepare work; they do not assume the owner's identity or authority.

## AI roles

- **GPT – strategy and independent review:** frames the problem, prioritizes work, challenges assumptions, checks evidence and reviews deliverables.
- **Claude – execution and development:** researches, drafts, edits, codes and prepares deliverables against the approved brief.
- **Automation layer (for example n8n):** transfers structured tasks and results, records status, handles retries and reports failures. It does not decide brand policy.
- **Pavel – owner:** sets goals, approves strategy, claims, spend, external communication, publication, partnerships and irreversible changes.

Roles may switch for a task, but the author must not be the sole reviewer of their own work.

## Task hand-off contract

Every task passed between systems must include:

- Task ID and date
- Objective and intended audience
- Why it matters to the brand or business
- Source context and links/files used
- Constraints and prohibited actions
- Required deliverable and acceptance criteria
- Evidence required and claims that remain unverified
- Owner, executor, reviewer and due date
- Status: proposed, approved, in_progress, review, blocked, done
- Decision required from Pavel, if any

The receiving system must acknowledge the brief, identify missing inputs and state what it will deliver. It must not silently broaden the scope.

## Evidence and review

- Label statements as VERIFIED, ESTIMATE, HYPOTHESIS or NOT VERIFIED when the distinction matters.
- For factual marine-life, travel-safety, medical/first-aid, legal, pricing or partner claims, retain source links and date checked.
- A reviewer must say what it independently checked and what it merely accepted from the author.
- Agreement between two AI systems is not evidence.
- If sources conflict or evidence is insufficient, pause the claim and report the gap rather than guessing.
- Measure work by outcomes (qualified enquiries, conversions, revenue, audience usefulness and documented conservation contribution), not by number of posts, articles, emails or automations.

## Approval gates

The following always require Pavel's explicit approval before execution:

- Sending emails or direct messages to partners, customers or media
- Publishing or scheduling public content
- Spending money, starting paid promotion or purchasing services
- Registering accounts, accepting contracts or changing commercial terms
- Making public claims about partnerships, qualifications, donations or measured results
- Merging changes that alter public-facing claims, checkout, payment, data collection or security

No AI system may store passwords, API keys, access tokens, payment details or private personal data in this repository.

## Git workflow

- Never commit directly to main.
- Make a focused branch for each independent change.
- Open a pull request with purpose, scope, files changed, evidence, tests and risks.
- A different system reviews the change where practical.
- Merge only after Pavel's approval.
- Keep this public repository limited to public website code and public-safe documentation. Put internal operations and private context in a private repository or approved private workspace.

## Completion report

For every completed task, report:
1. What changed
2. What was checked and how
3. What remains unverified
4. Any risks or follow-up
5. The link to the branch or pull request

Do not claim a task is complete merely because a draft or automation was created.
