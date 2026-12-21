---
title: 'How to verify an online store fix before signing off'
description: 'Use a test order and a fill-in checklist to compare stock in your online store and POS before you sign off on a fix.'
lang: en
translationKey: verify-online-store-fix
service: podpora
pubDate: 2026-12-21
draft: true
---

Before signing off on an online store fix, repeat the steps that caused the original problem in a safe test environment and make sure every required check gives the agreed result. For a stock fix, placing an order is not enough. Check that the right item comes out of stock once, saving the order again changes nothing, and cancelling it puts the item back if that is what you agreed.

## What should you agree before placing a test order?

1. **Which problem will you reproduce?** If stock used to drop a second time when someone saved the same order again, repeat that save.
2. **What should change, and when?** Write down the order status that triggers the deduction and agree what a cancellation should do to stock. Decide where to look in the POS and online store and how long the update should take to reach both. If you are unsure where the stock figure comes from, see [how online stores sync stock with other systems](/blog/woocommerce-accounting-pos-stock-sync/).
3. **Where can you test without affecting live operations?** Ask your supplier for a test environment and test data. Make sure the check cannot change live stock, take a payment, trigger fulfilment or message a customer. If you cannot run a step safely, mark it **not verified**.

## What does the Gyron case study actually show?

In the [Gyron case study: WooCommerce and Dotypos](/case-studies/gyron-dotypos-woocommerce-sync/) (checked 21 December 2026), we describe an integration that deducts stock from Dotypos once when the order reaches the chosen status, even if the order is saved again. A cancellation or refund restores stock. The matched-products view shows prices and stock from the store and POS side by side and highlights differences.

Testing took two days after development. That is what happened on this project, not a recommended duration or a guarantee. The public case study does not include a test protocol or say which steps the team tested separately. The table below is not a record from Gyron.

## What should you see after placing, saving and cancelling the order?

**Illustrative example:** Track the same matched product in the POS and online store. In this example, both systems start with 10 in stock before the order, and cancelling it returns the ordered unit to stock. Agree separately what a refund should do if refunds are part of the fix.

Fill in before creating the order: **product or SKU:** ___ · **status that triggers deduction:** ___ · **where to check in the POS and store:** ___ · **agreed time for stock to sync:** ___. Leave **test order ID:** ___ blank until you create the order. Do not use customer data.

| Step | Expected: POS / store | Actual: order status, time checked, POS / store | Pass / fail / not verified |
| --- | --- | --- | --- |
| Read and record stock in both systems before creating the order. | 10 / 10 | ___ | ___ |
| Create a test order for one unit and record its assigned ID. If the initial status does not trigger the deduction, move the order to the agreed status. | 9 / 9 | ___ | ___ |
| Save the same order again. Do not create another order. | 9 / 9 | ___ | ___ |
| Cancel the same order. | 10 / 10 | ___ | ___ |

After every step where stock should match, wait the agreed time and compare the same product in the agreed views. Write down what you see in both systems, even if the figures differ. If none of the rows covers the original problem, add a separate required step for it.

## When should you sign off, and what should you send back?

**Decision: sign off / do not sign off yet** ___ · **reason:** ___

Sign off on the agreed scope if every required step passes, including the check for the original problem. If the POS shows 8 instead of 9 after saving the order again, the figures still disagree after the agreed time, or a required step is not verified, do not sign off yet.

Send your supplier the relevant row with the expected and actual results and the test order ID. Ask for a fix or, for an unverified step, evidence from a safe test. Then repeat the check. If the problem only shows up occasionally, see [how to report an intermittent bug](/blog/how-to-report-an-intermittent-bug/). Signing off confirms the agreed fix, not that the whole store is bug-free.

Dealing with a store repair? [Tell us what's wrong.](/services/software-maintenance/)
