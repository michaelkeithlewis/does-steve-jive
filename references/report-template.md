# Report template

Write the report in markdown. Keep findings short: the reader should be able to fix each one from its few lines without opening the HIG.

```markdown
# Does Steve Jive? <product or page name>

**Verdict:** Jives | Almost jives | Doesn't jive
**Audited:** <URL or build or file set>, <date>
**Scope:** <target type>; <platforms and inputs>; primary tasks: <task 1>, <task 2>
**Counts:** <n> blockers, <n> major, <n> minor

## Fix these first
1. <one line, the highest-impact fix>
2. ...
3. ...

## Principles scorecard
| Principle | Jives? | Note |
| --- | --- | --- |
| Purpose | yes / mostly / no | <one line> |
| Agency | | |
| Responsibility | | |
| Familiarity | | |
| Flexibility | | |
| Simplicity | | |
| Craft | | |
| Delight | | |

## Blockers
### B1. <short problem statement>
- **Where:** <URL + selector, screen, or screenshot file and region>
- **Saw:** <what is wrong, with the measured value if there is one>
- **Rule:** <RULE-ID>, <HIG page URL>
- **Fix:** <the concrete change>

## Major
### M1. ...

## Minor
### m1. ...

## What already jives
- <short list of things done well, with the principle or rule they satisfy>

## Not checked
- <flows, states, platforms, or measurements this audit did not cover, and why>
```

Notes:

- Number findings B1, M1, m1 so a re-audit can refer to them.
- Put measured values in the finding: "contrast 2.9:1, needs 4.5:1", "32 x 32 px, needs 44 x 44".
- Attach or link the screenshots you cite when the report leaves the machine it was written on.
- In a re-audit, add a status to each heading: `(fixed)`, `(partly fixed)`, `(open)`, and put new findings under their own heading.
