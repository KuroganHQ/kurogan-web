---
title: 'Do we need a PHP developer or an external maintenance service?'
description: 'Use your actual workload to decide whether external PHP maintenance is enough or you need a developer working directly with your product team.'
lang: en
translationKey: php-developer-or-maintenance
service: podpora
pubDate: 2026-12-11
draft: true
---

If your PHP system is running and you mainly need bug fixes and small changes, external maintenance may be enough. If a developer needs to work with your product team every day to decide what to change and in what order, make dedicated development time available within the team. Decide based on the work, not the type of contract.

## When is external maintenance enough?

Imagine a PHP admin system for an online shop. Every so often, the order export needs fixing or a report needs a new column. You can specify which orders the export should include or what the new column should display. Once the provider finishes, you can check the result without having to make decisions with them along the way.

Even an occasional bug can stop orders from shipping. Agree on what counts as critical, when support is available, how soon the provider must respond, and how soon they must fix the issue. A response means they have picked up the report and started work. It does not mean the system is back to normal.

## When do you need a developer on the team?

In a second example using the same admin system, the team changes shipping rules and the warehouse interface daily. When warehouse staff try a change, they find that orders split across multiple shipments need a separate workflow. The product team and developer decide whether to handle that now or change the warehouse screen first. The developer does more than take on clearly defined tasks. They help shape the work and change the order when the team learns something new.

| What to compare | External maintenance | Developer on the product team |
| --- | --- | --- |
| Typical work | Fix an export or add a column. | Keep developing shipping rules and the interface. |
| How work is defined | Describe a standalone task and how you will check the result. | Refine the requirements and order of work as feedback comes in. |
| What you agree on | Maintenance scope and response and repair terms. | Dedicated development time and participation in team decisions. |

A developer on the team does not have to be an employee. One option is a B2B agreement with Matej Černý to join the team as a contractor, invoiced through Cerny Systems s.r.o. Under that arrangement, you agree on development time, not operational support deadlines. If you combine the two arrangements, decide who takes incident reports, who deploys fixes, and who decides whether a bug takes priority over planned work.

## Checklist before you decide

Before opening or filling a role, review your recent requests and those you already have planned:

- **Standalone tasks:** Can we describe the result and check it without making decisions with the developer along the way?
- **Development plan:** Are these separate tasks, or do the changes depend on one another and need sustained development?
- **Daily decisions:** Which tasks need the developer to help decide what to do and what to defer?
- **Impact of waiting:** Does shipping stop, or can a less important change wait? What response and repair times do we need?
- **Responsibility for fixes:** Who takes the report and owns deployment of the fix, even while the team is building a new feature?

Do not set a cutoff based on the number of tasks. If the main problem is that nobody picks up bugs, assign responsibility for operations. If development stalls until the team can agree on the next step with a developer, give the team dedicated development time.

## How does external maintenance work at Kurogan?

1. **Audit.** If the system is new to us, we start with a [system audit](/services/code-audit/). We review the code, infrastructure and access before agreeing on timelines.
2. **Handover.** During [software takeover](/services/software-takeover/), we take over the code, access and deployment process. We agree on the scope of support and the service-level agreement (SLA).
3. **Requests in Kumiba.** In our client portal, you can report a bug or request a change and see what is new, what is in progress and what has shipped.

Under our [software maintenance and support service](/services/software-maintenance/), we fix critical production bugs within a few hours under the agreed SLA. For systems we know and maintain, we deliver most new features within two days. We split larger features, such as a new warehouse interface, into parts and deliver the first usable part within two days, not the entire interface. These timelines do not apply to a system we do not yet know or maintain.
