# ROSEEN execution contract

Read `docs/ROSEEN-MASTER-PROMPT.md` before changing this project. The visual source is the latest ROSEEN_Brandbook_5_0.pdf and the approved original logo masters. Later explicit owner decisions take priority.

- Preserve current functionality. Work from current main in a feature branch; no force-push or blind overwrites.
- Header: approved Cyrillic graphical РОСИН. Footer: approved graphical ROSEEN. Never substitute a typed wordmark. Preserve legitimate brand names in prose, alt, metadata and legal text.
- Preserve SVG geometry and existing masters. No regenerated logos, font files in downloadable brand kits, fake products/prices/stock, fake orders or payments.
- Commerce is gated until seller, data and real providers are verified. `commerce/catalog.mjs` is only an adapter contract; it is not an order/payment backend.
- Household-appliance repair is excluded by the owner (4 October 2026), including offers, forms and metadata. Old URLs may redirect to current directions, not restore the service. Company requisites and cases are excluded from the current technical scope.
- Motion follows the 5 October refinement: 600ms gradual content opacity, no mobile translation; 600ms header-logo opacity, static footer, no effects with reduced motion. Do not restore the old 350ms content timing from the PDF.
- Run `npm run check`, `npm test`, `npm run build`, `node scripts/check-site.mjs dist` and browser QA for UI changes. Report what actually ran.
- Do not publish unfinished checkout, charge money, send customer messages, change DNS/mail, buy services, expose secrets or migrate/delete production data without the required approval.
- Keep `docs/EXECUTION-STATUS.md` honest. A document or an issue is not proof of a running autonomous agent or of a completed store.

## Efficient execution and resource control

- Start with the smallest relevant context: locate the target files, existing implementation, and tests before editing. Read the required master prompt once per task; reload relevant sections only when needed.
- Prefer the simplest maintainable solution using the existing HTML/CSS/JS and Node.js stack. Reuse components and installed dependencies. Add a dependency only when necessary; explain its benefit, compatibility and cost.
- Verify unfamiliar or version-sensitive APIs against official documentation and the installed version. Never invent endpoints, options, commands, or test results.
- Make focused changes; avoid unrelated refactors, repeated identical tool calls, full-repository dumps, and unnecessarily large generated outputs. Batch independent reads/checks when safe. Do not reduce necessary verification to save tokens.
- Respect the approved budget. Do not enable paid tiers, metered services or new billable integrations without explicit owner approval. Estimate material recurring costs before proposing a change.
- Protect existing user changes, validate inputs and server-side permissions, and keep credentials out of source, client bundles and logs. Never disable security controls to make a test pass.
- For implementation changes, run the required checks above and targeted regression tests. For documentation-only changes, verify the diff and file contents; report which checks were not run and why. Never report deployment, successful tests, or token savings without evidence.
- Finish with a concise report: changes, commit/PR, actual checks, blockers and next action. Do not repeat unchanged requirements or promise background work.
