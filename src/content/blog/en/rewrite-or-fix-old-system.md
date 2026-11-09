---
title: 'Rewrite or fix the old system?'
description: 'When a software rewrite from scratch really pays off, when fixing and extending the old system is enough, and how to change it piece by piece. With a checklist.'
lang: en
translationKey: rewrite-or-fix
service: refaktor
pubDate: 2026-11-09
draft: false
---

The old system is slow to change, it breaks, and nobody wants to touch it. The vendor proposes a fix: throw it away and write a new one. On paper that sounds reasonable. In practice, a rewrite from scratch is one of the most expensive and risky decisions a company makes about its software.

This article is for a business owner or operations lead who has a rewrite quote on the desk and is not sure whether to accept it. We show what a rewrite costs beyond the quote, when it really pays off, when fixing the system is enough, and how to change it piece by piece. At the end there is a checklist you can use to decide for yourself.

## Why a rewrite is tempting

A new system promises a clean start. Modern technology, none of the old bugs, code someone understands. Developers would rather write new code than read someone else's, and an old system looks worse than it is precisely because nobody enjoys reading it.

But an old system is not just bad code. It holds years of your company's experience: exceptions for specific customers, fixes for bugs nobody remembers, rules that are written down nowhere else.

## What a rewrite costs that the quote does not show

- **Months with nothing to use.** The new system is not usable until it does everything important the old one does. Until then you pay for development and get nothing new.
- **Two systems at once.** The old one has to keep running, and the business still needs changes in it. Every change gets made twice or postponed.
- **A moving target.** While the new system is being written, the old one changes. The spec from month one no longer holds at the end.
- **Forgotten rules.** The new system does not know about the exception someone added to the old code years ago. You find out when an invoice or an order breaks on it.
- **Data migration.** Years of data in the old format have to move over without loss. That is often a project of its own.

That is why rewrites run over time and budget more often than they fit the original quote.

## When a rewrite really pays off

Sometimes a new system is the right call:

- **The technology is dead and there is no gradual way out.** No security updates, it does not run on current servers, and it cannot be replaced part by part.
- **The system is small and you know it well.** Rewriting a simple tool whose rules you can list is different from rewriting the core of the business.
- **The business has changed so much that the old logic no longer applies.** If you would change most of the rules anyway, there is little to save.
- **The source code does not exist.** If you do not have it and cannot get it, there is nothing to fix.

Even then, it pays to rewrite in parts, not all at once.

## When fixing and extending is enough

The problem is more often somewhere else than it seems. The system does the right things; it just cannot be changed safely. Typical signs:

- **The rules in the system are right;** the problem is how slowly it changes and the bugs after every edit.
- **There are no tests,** so every change is a leap in the dark.
- **One person knows the system,** or nobody does, because the developer left.
- **The technology is old but has a way forward,** such as a newer version of the language or framework.

All of this can be solved without a rewrite: with tests, documentation, upgrades and cleaning up the parts that hurt most.

## The third way: piece by piece

Between "leave it" and "rewrite everything" there is a path that works most often:

1. **Understand it first.** An audit of the code, the data and the infrastructure. Today AI helps here: it reads and summarises unfamiliar code faster than a person, old technology included.
2. **Then tests.** Automated tests capture what the system does today, including the exceptions everyone forgot. From then on, you notice when something breaks.
3. **Upgrade the foundation.** A newer version of the language, libraries and server, step by step, under tests.
4. **Clean up what hurts most.** The screen your team fights with every day, the slowest report, the module that changes most often.
5. **Replace only what cannot be saved.** One part at a time, while the rest keeps running.

Each step ships to production on its own and the business benefits right away. If something goes wrong, it is a small change that can be rolled back.

## Checklist before you decide

- I know exactly what bothers me about the system: speed of change, bugs, performance, security, or really the technology.
- I have the source code and access to the servers and the data.
- I know whether the technology still gets security updates and has a path to a newer version.
- Someone who did not build the system has gone through it and told me what state it is in.
- The rewrite quote accounts for running two systems at once and for data migration.
- I know what I get after the first month, not just at the end of the project.

If the fourth point does not hold yet, do not decide yet. Have the system reviewed first.

## How to start

1. Write down what bothers you most about the system and what you would change first.
2. Go through the checklist and mark the points that do not hold yet.
3. Tell us about your system. In a free 30-minute call we tell you whether we can change it without a rewrite, and after an audit you get a step-by-step plan with a price for each step. More on how we do it: [Legacy modernisation without a rewrite](/services/legacy-modernisation/).
