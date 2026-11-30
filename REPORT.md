# Stage 3 Final Report: Price Range Filter (Toolshop)

## 1. Goal
I tested the price range filter. I used agents to explore the feature, write test scripts, and find risks and possible bugs, which I then confirmed myself.

## 2. Oracle (requirements)
PR1–PR6 + general rules, written by me before any agent ran.
The requirements are the limits the agents work inside. They follow the business rules and my general rules (for example, never invent locators) instead of acting on their own.

## 3. Agents used
- Planner: generated the test plan. I reviewed it twice (removed out-of-scope tests and numbers copied from the page) and approved 10 core tests.
- Generator: wrote the tests. Review found a useless PR3 mock, which was replaced. Result: 9/9 passing.
- Healer: fixed a broken locator ✅, refused to change an assertion ✅. I made the final call.

## 4. CI/CD
GitHub Actions, 2 parallel shards, merged HTML report (traces, screenshots, videos), PR flow, main branch protected.

## 5. Triage
| Type | Example | Evidence |
|---|---|---|
| Environment | Bot check in CI | Passed locally; CI screenshot showed a bot-check page |
| Flaky | PR2 timing | Failed once, passed on rerun with no code change; trace showed the assertion ran before the list updated |
| Broken test | Locator | Locator no longer matched; accessibility tree showed the new name; healer updated it |

## 6. Governance & audit
Governance checklist + JSON logger (run_id per run). Audit 30 Nov: Run A failed 4 tests, Run B passed 10/10 with no code change → environment.

## 7. Lessons learned
- The planner planned the test cases well from the oracle, but it over-explored into other features. Next time I'll state the scope more clearly.
- The generator needed a human review: it wrote a useless PR3 mock that I caught.
- The healer did great: it fixed the broken locator and correctly refused to change an assertion.
- I'd run CI against a test environment we control (or allowlist the CI runner), so bot protection doesn't block it.