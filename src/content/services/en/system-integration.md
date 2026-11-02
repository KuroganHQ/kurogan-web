---
service: integracia
lang: en
translationKey: integracia
title: 'System integration for shops, ERP and invoicing'
description: 'System integration for SMEs: connect your online shop, ERP, invoicing, POS and warehouse so data is entered once. WooCommerce, Shoptet, Pohoda, Money S3.'
h1: 'System integration'
intro: 'Your online shop, invoicing, ERP and warehouse share one set of data, entered once. For Gyron, that alone saves 35+ hours a quarter on stock deductions.'
faq:
  - q: 'What is system integration?'
    a: 'Connecting two or more systems so they exchange data on their own. An order from your online shop becomes an invoice in your accounting and a stock deduction in your warehouse, without anyone retyping it.'
  - q: 'Can you connect WooCommerce or Shoptet with Pohoda, Money S3 or SuperFaktúra?'
    a: 'Usually yes. What matters is what each system lets you read and write: an API, webhooks or XML import and export. In the free 30 min call we look at your systems and tell you which way the data can flow.'
  - q: 'Is a ready-made plugin enough, or do we need a custom integration?'
    a: 'If a plugin covers your flow, use it. A custom integration pays off when you need data to go both ways, when stock must be deducted exactly once, or when your rules do not fit the plugin’s settings.'
  - q: 'What happens when one of the systems is down?'
    a: 'We design for it from the start. For Gyron, changes arrive within seconds through webhooks, and a full sync every 15 minutes catches anything a webhook missed. An order is deducted from stock exactly once, even if it is saved again.'
  - q: 'How long does an integration take?'
    a: 'It depends on the systems and on what has to flow where. The Gyron integration took one week of development and two days of testing. You get a plan and a price after a short analysis, before work starts.'
  - q: 'Who takes care of the integration when one of the systems changes?'
    a: 'If you want, we do. For integrations we maintain, we respond to a reported problem within 30 minutes, 24/7, and fix a critical bug in production within hours, as set in the SLA. A person reviews every fix before it ships.'
---

## Sound familiar?

- **People retype orders from the online shop into invoicing.** Every order, every day, with typos someone has to hunt down later.
- **The shop says in stock, the warehouse says sold out.** The customer finds out after paying, and you spend the afternoon apologising.
- **Prices change at the till but not in the shop.** Someone checks them product by product, and some still slip through.
- **Your CRM, invoicing and warehouse each hold a different version of the truth.** Every report starts with a question: which number is right?

Retyping looks cheap because it is spread over many small moments. At five minutes per order and twenty orders a day, it is more than eight hours a week of someone’s time, before counting the errors.

## What we do

We connect your systems so data is entered once and holds true everywhere.

1. **A free 30 min call.** You describe which systems you use and where data gets retyped. We tell you whether and how they can be connected.
2. **A short analysis.** For each piece of data we decide which system is the source of truth, which way it flows and what happens when one side is down.
3. **The integration.** We build it against the API, webhooks or XML import and export each system offers, and test it on your real data before it goes live.
4. **Care after launch.** Systems change their APIs. If you want, we watch the integration and fix it when something on either side changes.

For example: an online shop on **WooCommerce** or **Shoptet**, accounting and ERP in **Pohoda** or **Money S3**, invoicing in **SuperFaktúra**, a **Dotypos** POS, a CRM or a warehouse system.

## What you get

- **One source of truth instead of three spreadsheets.** Stock, prices and orders match across systems.
- **Hours back every week** and no retyping errors.
- **An integration that survives a bad day**: missed messages are caught up, and an order is never processed twice.
- **The code and the documentation.** They belong to you.

## A real example: Gyron

Gyron sells farm and garden supplies online on WooCommerce and in store on the Dotypos POS. The POS held the real stock and prices; the shop admin copied them by hand, and every order was deducted from POS stock by hand, at least 5 minutes each.

We built a WordPress plugin that connects Dotypos and WooCommerce in both directions. Stock, prices and EAN codes flow from the POS to the shop within seconds, and every order deducts its items from the POS stock exactly once. Order stock deductions alone save 35+ hours a quarter, at a conservative estimate.

## How fast

There is no single number for a new integration: it depends on the systems on both sides. Gyron took one week of development and two days of testing. You get the plan and the price before we start.

Once the integration runs and we maintain it, the usual times apply: a response to a reported problem within 30 minutes, 24/7, and a critical bug in production fixed within hours, as set in the SLA. A person reviews every fix before it ships. Most changes, such as a new field or a new rule, ship within 2 days; we split a bigger one, and its first usable part ships within 2 days.
