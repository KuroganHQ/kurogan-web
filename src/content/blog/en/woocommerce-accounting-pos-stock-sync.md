---
title: 'How to connect WooCommerce to your accounting, POS and stock'
description: 'Connecting WooCommerce to accounting, invoicing, a POS and stock: plugins, REST API, XML and webhooks, when a plugin is enough and what breaks. With a real case.'
lang: en
translationKey: woocommerce-integration
service: integracia
pubDate: 2026-11-03
updatedDate: 2026-11-04
---

An order lands in your WooCommerce shop. Someone retypes it into the invoicing tool, deducts it from stock in the accounting system and checks in the evening that the shop's stock still matches. At twenty orders a day and five minutes each, that is more than eight hours a week. One typo is enough for a customer to buy something you no longer have.

Whether your books run on Xero, QuickBooks or a regional tool such as Pohoda, Money S3 or SuperFaktúra, the questions are the same. This article covers what WooCommerce offers for integration, when a ready-made plugin is enough, when a custom integration pays off and where integrations usually break. It ends with a real case: the Gyron shop and its Dotypos POS. Vendor documentation is linked next to each claim and listed at the end.

## Answer three questions first

1. **Where does the truth about stock live?** In the shop, in accounting, or in the POS in your physical store? Each piece of data needs one source of truth. If accounting holds the stock, the shop should take it from there, not count on its own.
2. **Which way does data flow?** Orders usually go from the shop to accounting, stock and prices the other way. A plugin that handles one direction leaves the other half to your staff.
3. **When is stock deducted?** WooCommerce itself reduces stock when an order is "Processing" or "On hold" and returns it when the order is cancelled ([WooCommerce: order statuses](https://woocommerce.com/document/managing-orders/order-statuses/)). If accounting also deducts stock when the invoice is issued, the same item can leave the stock twice.

## Four ways systems talk

- **A ready-made plugin (connector).** The fastest start. It does what its author designed, nothing more.
- **An API.** One system asks the other for data or writes data to it directly. It can follow your process exactly, but someone has to build and maintain it.
- **XML import and export.** One system exports a file or an XML feed, the other reads it. Reliable, but it runs in batches, not instantly.
- **Webhooks.** A system sends a message the moment something changes, such as a new order. Fast, but if the receiver is down, the message may never arrive, so they need a safety net.

## What WooCommerce offers

WooCommerce has a REST API (`wc/v3`), authenticated with a consumer key and secret you generate in the shop. Through it you read orders and set whether a product's stock is managed and how many units are in stock (`manage_stock`, `stock_quantity`) ([WooCommerce REST API](https://woocommerce.github.io/woocommerce-rest-api-docs/)).

WooCommerce sends webhooks when an order or a product is created, updated or deleted, and signs each one so you can check it came from your shop. Remember one rule: after 5 consecutive failed deliveries, WooCommerce disables the webhook and it has to be re-enabled ([WooCommerce REST API, webhooks](https://woocommerce.github.io/woocommerce-rest-api-docs/#webhooks)). If your side is down for a few hours, the integration quietly stops until someone notices.

## The POS: Dotypos as an example

If you also sell in a physical store, the POS often holds the real stock. Dotypos (Dotykačka) has an API; you get a Client ID and Client Secret after registering your application ([Dotypos API](https://docs.api.dotypos.com/getting-started/)). Its webhooks report changes to stock movements, products, orders and customers ([Dotypos API: webhooks](https://docs.api.dotypos.com/others/webhook/)). Dotykačka also has an official WooCommerce plugin that syncs categories, products and stock in both directions, and prices too ([Dotykačka: WooCommerce](https://dotykacka.cz/woocommerce/)). It pairs products by the WooCommerce SKU and the Dotykačka EAN, and the codes must be unique on both sides ([manual: sync settings](https://manual.dotykacka.cz/wc-nastaveni-synchronizace.html)).

The plugin is sold through Dotykačka's Czech site, and the Slovak manual only links to the Czech documentation. When we were building Gyron's integration, Dotykačka's sales team told us it is only available for the Czech market, so check availability for your country before you plan around it. Its documentation covers products, categories, stock and prices; it does not mention deducting web orders from the POS stock.

## When a plugin is enough

- Data flows in one direction, for example an order becomes an invoice.
- Your order statuses and the way you deduct stock match what the plugin expects.
- Product codes are identical on both sides, character for character.

A plugin costs less and its author maintains it. Try it on a copy of your shop first, not on the live one.

## When a custom integration pays off

- **Data flows both ways.** Orders to accounting, stock and prices back to the shop.
- **Stock must be deducted exactly once,** even when you sell online and in store, and even when someone saves an order again.
- **You have your own rules.** Stock leaves at a different order status, product codes differ (`0484` and `484`), or variants pair differently.
- **An outage must not lose anything.** When one side is down, changes must catch up once it is back.

A custom integration costs more up front, but it does exactly what your process needs, and the code is yours.

## Where integrations usually break

- **Stock deducted twice.** The shop reduces stock on the order and accounting does it again on the invoice. Or an order is saved twice and deducted twice.
- **Codes that almost match.** `0484` in one system, `484` in the other. Without a pairing rule the product stays unpaired and its stock never syncs.
- **A webhook switched off without anyone noticing.** WooCommerce disables a webhook after 5 failures. Without a regular full sync you find out from customer complaints.
- **The "sync now" button.** When a person starts the transfer, one day they forget. Schedule it if your system allows that.

## A real case: Gyron, WooCommerce and Dotypos

Gyron sells poultry and farming supplies, garden goods and feed, with 688 products in the catalogue. The shop runs on WooCommerce, while the Dotypos POS held the real stock and prices. The shop admin retyped prices and discounts by hand, and staff deducted every order from the POS stock by hand, at least 5 minutes per order by the shop's own estimate. Last quarter brought 416 orders: roughly 35 hours on stock deductions alone.

Dotykačka's official plugin was not available for the Slovak market, so we built a WordPress plugin that connects Dotypos and WooCommerce in both directions:

- **POS to shop:** stock, availability, regular and sale prices and EAN codes. Changes arrive through webhooks within seconds, and a full sync every 15 minutes catches anything a webhook missed.
- **Shop to POS:** when an order reaches the status the shop chose, it deducts its items from the Dotypos stock. Exactly once, even if the order is saved again. A cancelled or refunded order returns the stock.
- **Pairing** matches the shop's SKU with the EAN or PLU code in the POS, ignoring case, separators and leading zeros, so `0484` pairs with `484`. When a match is ambiguous, the plugin does not guess; a person confirms it.

Development took a week, testing two days. Nobody deducts orders by hand anymore. Details are in the [Gyron case study](/case-studies/gyron-dotypos-woocommerce-sync/).

## How to start

1. Write down which data goes where and which system is the source of truth for each piece.
2. Check whether a ready-made plugin covers all three answers from the start: direction, the moment stock is deducted, and product pairing.
3. If it does not, describe your problem to us. On a free 30-minute call we tell you which route to take, and for a custom integration you get a plan and a price before any work starts. More on how we connect systems: [System integration](/services/system-integration/).

## Sources

Vendor documentation, checked on 3 November 2026. Plugins and prices change, so check the current state before you decide.

- WooCommerce: [REST API and webhooks](https://woocommerce.github.io/woocommerce-rest-api-docs/), [order statuses](https://woocommerce.com/document/managing-orders/order-statuses/)
- Dotypos: [API](https://docs.api.dotypos.com/getting-started/), [webhooks](https://docs.api.dotypos.com/others/webhook/), [WooCommerce plugin](https://dotykacka.cz/woocommerce/), [sync settings](https://manual.dotykacka.cz/wc-nastaveni-synchronizace.html), [Slovak manual](https://manual.dotykacka.sk/woocommerce.html)
