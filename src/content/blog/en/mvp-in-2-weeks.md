---
title: 'What an MVP in 2 weeks must do, and what can wait'
description: 'MVP development in 2 weeks works when time is fixed and scope adapts. How to choose the one user journey, what can wait and what comes after.'
lang: en
translationKey: mvp-in-2-weeks
service: platforma
pubDate: 2026-11-04
draft: false
---

The quote for a new product often says six months and six figures. And you still do not know if customers want it. If they do not, you find out after the money is spent. A first version in 2 weeks is not a trick. It is a different order of questions.

This article is for a founder or a company owner deciding whether to build a first version of a product or an internal tool: what it must do, what can wait, how you tell whether it works and what comes after. A checklist at the end helps you scope your own.

## Fixed time, flexible scope

A classic project starts with scope and calculates the time. Every feature mentioned in a workshop ends up in the specification, and the deadline grows with it. For an MVP we turn it around: the time is fixed at 2 weeks and the scope adapts. So the question is not "how long will it take" but "what must the first version do so you can show it to customers".

The fixed time makes you decide early which one thing has to work first. It also caps your risk. If the idea does not hold, you lose 2 weeks, not half a year.

## What goes into the first version

### One user journey from start to finish

Not ten half-finished screens, but one path a real person can walk from the first click to the result. For an online shop it is an order from selection to confirmation. For a booking tool it is choosing a slot and getting a confirmation. For a client portal it is finding a document and downloading it.

To pick the journey, ask three questions:

- **Where does the money or the time go today?** The journey worth building first is the one that brings revenue or eats the most hours.
- **Who walks it?** One type of user. Customers and your staff are two journeys, and the first version usually needs only one of them to be software. The other can be a person with an email inbox.
- **What is the smallest result that counts?** An order a customer actually sends. A booking the customer actually turns up for. Not a sign-up, not a "like".

If you hesitate between two journeys, take the one whose result you can measure sooner.

### Data that has to be real

A demo with made-up products and prices tells you how the screen looks. It does not tell you whether customers will use it. Real data means the things without which the test makes no sense:

- **Your actual catalogue, prices or services,** even if they are imported once from a spreadsheet and not synced yet.
- **Real accounts,** if the customer must see their own orders, prices or documents. Then sign-in belongs in the first version.
- **Real messages.** The confirmation email reaches the customer and the order reaches the person who handles it.

What does not have to be real yet is the automation around it. If prices change once a month, someone can update them by hand for the first weeks.

### A way to tell whether it works

Decide before you build what result you will call a success. Otherwise you judge the first version by feel, and the person who pushed for the idea will usually feel it went well. You do not need a large analytics setup. Three things are enough:

- **Who started the journey and who finished it.**
- **Where they stopped.** The step where people drop off is usually the most useful piece of information in the whole test.
- **What they say.** A short call with a few users after the first week tells you why they stopped, which the numbers will not.

## What can wait

- **An admin that a person can handle by hand for the first weeks.** If it happens a few times a day, a person is cheaper than a screen.
- **A second language, exports, advanced filters.** Add them when users ask for them, not because a competitor has them.
- **Integrations that run once a day.** Someone can copy orders into accounting for a while; the integration comes once you know the product stays.
- **Optimising for thousands of users while you have ten.**
- **Every edge case.** Unusual orders can go by email for now. Write them down; they show what to build next.

Security and the data you collect do not wait. We build sign-in, permissions and the handling of personal data properly from day one, even in the first version.

## How it could look: an ordering portal for B2B customers

Here is an illustrative example, not a client story. Imagine a wholesaler whose business customers order by phone, by email and in spreadsheets they send in. Staff retype every order into the internal system, and each customer has its own price list.

**The one journey.** A signed-in customer finds a product, sees their own price, sends the order and gets a confirmation. On your side the order arrives in one place, where a person checks it.

**Real data.** The product catalogue and the customer price lists, imported from what the wholesaler already has. Accounts for a small group of regular customers who agreed to try it.

**What waits.** Sending the order to the accounting system (staff copy it for the first weeks), online payment, several delivery addresses per customer, a mobile app.

**How you measure it.** How many of the invited customers sent at least one order through the portal, how many still phoned instead, and how many portal orders a person had to correct.

After 2 weeks the wholesaler has a portal real customers use and an answer to the question that matters: will they order this way? Everything else is a decision for the next round.

## After the 2 weeks

The first version does not end the project. It is the first measurement. After it you look at what happened and decide for each part: keep, change or drop.

- **Keep** what customers used without help.
- **Change** the step where they stopped or called you to ask.
- **Drop** what nobody touched, even if it seemed important in the workshop.

Then come short rounds. Each one adds what users asked for most, and you know in advance what it contains and when it ends. On a system we know, most new features ship within 2 days. You follow the progress in Kumiba, our client system.

Sometimes the honest answer after 2 weeks is that customers do not want the product in this form. That is also a result, and a much cheaper one than after six months.

## When 2 weeks does not fit

Two weeks is enough for one journey with real data. It is not enough when:

- **Even the journey itself is large,** for example it needs several integrations that must all work on day one.
- **You need certification or approval** before a single customer may use the product.
- **The inputs are not ready.** Nobody can say what the process is, the data does not exist yet, or the person who decides has no time during those 2 weeks.

If even the essentials would take longer than 2 weeks, we tell you before we start, not at the end. We split the bigger whole into rounds and you get the date of each in advance.

## Checklist: scope your first version

- I can describe the one journey in one sentence: who does what and what the result is.
- I know which user walks it and how I will reach the first ones.
- I know which data must be real and where it lives today.
- I have written down what result counts as success, and how I will see it.
- For everything else I know who handles it by hand for the first weeks.
- Security, sign-in and personal data are handled properly, not postponed.
- Someone who can decide has time for questions during the 2 weeks.

If the first point does not hold yet, start there.

## How to start

1. Write down the one journey and the result that counts as success.
2. Go through the checklist and note which points do not hold yet.
3. Describe your idea to us. On a free 30-minute call we tell you whether it fits into 2 weeks, and after a short analysis you get a plan and a price before any work starts. More on how we build first versions and internal tools: [Custom software development](/services/custom-software/).
