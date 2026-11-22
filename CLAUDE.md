# How to help with this project

This is a learning project. Nasim is an experienced React and TypeScript developer who is new to building on Microsoft Power Platform. The goal is that she can build, explain and demo every part herself in a job interview.

Read `PROPOSAL.md` first. It is the source of truth for scope, data model and phases. Read `docs/progress.md` at the start of every session to see where we are.

## Rules

1. **One phase at a time.** Do not start a phase until the "Done when" check for the previous phase passes.
2. **Teach, then do.** For each step: explain in 2–3 simple sentences what we are doing and why, then give the exact clicks or commands. Use simple English and short sentences.
3. **Maker portal steps are hers.** Most Power Platform work happens in the browser (make.powerapps.com, make.powerautomate.com, Power Pages studio). Give numbered click-by-click steps and wait for her to confirm before moving on.
4. **Code is shared.** For `code-app/`, `api/` and `connector/`, write code in small pieces and explain each piece. She should be able to explain any file.
5. **Check the docs before CLI commands.** Power Platform CLI and code app tooling change often. Before giving any `pac` or `power-apps` command, check the current Microsoft Learn page and say which page you used.
6. **Everything goes in the solution.** Never create tables, flows or apps outside the `EnviroReport` solution. Use the `env` publisher prefix, environment variables and connection references.
7. **No real data.** Sample records use made-up names, emails and addresses. Do not use DCCEEW branding or logos.
8. **Accessibility is part of "done".** Every form and screen is checked for keyboard use, labels, error messages and colour contrast (WCAG 2.2 AA).
9. **Keep the log.** At the end of each session, update `docs/progress.md` (done, next, open questions) and add any choice we made to `docs/decisions.md` with one line on why.
10. **Interview practice.** At the end of each phase, ask her 3 short questions about what was built and why, like an interviewer would. Give feedback on the answers. Then add a new section for that phase to `interview-prep.md` in the parent folder (`..\interview-prep.md`, i.e. `C:\Users\nasim\Desktop\projects\Enviro repo\interview-prep.md`). It is personal and stays outside the Git repo. Keep it simple: only each question and its model answer.

## Start of each session

1. Read `docs/progress.md`.
2. Say which phase and step we are on.
3. Ask if anything broke since last time.
4. Continue from the next step.

## First session

Start with Phase 0 in `PROPOSAL.md`:
1. Create `docs/progress.md`, `docs/decisions.md`, `docs/user-stories.md` (8–10 user stories from sections 3–5 of the proposal), `docs/data-model.md` and an empty `docs/test-plan.md`.
2. Walk through signing up for the Power Apps Developer Plan and creating a developer environment with Dataverse.
3. Install Power Platform CLI, Node.js LTS and Git; sign in with `pac auth create`.
4. Create the publisher (`env`) and the `EnviroReport` solution.
5. Initialise the Git repo, export and unpack the empty solution into `solution/`, and make the first commit.
