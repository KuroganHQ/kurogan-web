---
title: 'Gyron: Dotypos and WooCommerce stock sync'
h1: 'Gyron: a WooCommerce shop and a Dotypos POS with the same stock, without retyping'
description: 'Gyron’s Dotypos POS and WooCommerce shop share stock, prices and discounts on their own. Order stock deductions alone save 35+ hours a quarter, conservatively estimated.'
lang: en
translationKey: gyron-dotypos
client: Gyron
industry: Farm and garden supplies e-shop
service: integracia
problem: 'Gyron sells poultry and farming supplies, garden goods and feed online, with 688 products in the catalogue. The Dotypos POS held the real stock and prices. The shop admin checked every product’s SKU and price by hand and retyped prices and discounts, but availability slipped through, so customers often ordered items at the wrong price or out of stock. On top of that, every order had to be deducted from the POS stock by hand, at least 5 minutes per order.'
whatWeDid: 'We built a WordPress plugin that connects Dotypos and WooCommerce in both directions. Stock, availability, prices and EAN codes flow from the POS to the shop, and every order deducts its items from the POS stock exactly once.'
result:
  value: '35+ h'
  label: 'a quarter saved on order stock deductions alone'
  points:
    - 'Stock in the shop matches the POS'
    - 'Prices and discounts reach the shop within seconds'
    - 'Every order deducted from POS stock exactly once'
timeline:
  - label: 'Development: two-way sync and product pairing'
    duration: '1 week'
  - label: 'Testing'
    duration: '2 days'
  - label: 'Deployed on gyronshop.sk'
    duration: 'Live'
technologies: ['WordPress', 'WooCommerce', 'PHP', 'Dotypos API', 'Webhooks', 'Action Scheduler']
quote:
  text: 'Before, I had to check the SKU and selling price of every product by hand, but there was no way to keep track of everything, especially availability, so people often ordered items at the wrong price or ones that were out of stock. Since the system went live, I have almost no worries about stock, product codes or pricing. Everything is automatic. The final price was half of the agreed ceiling, and it was done sooner than we agreed.'
  author: Adam Jurik
  role: e-shop management and administration, Gyronshop.sk
consent: true
date: 2026-10-30
updatedDate: 2026-11-03
draft: false
---

The shop runs on WooCommerce at [gyronshop.sk](https://gyronshop.sk). The till runs on Dotypos. Until July 2026 the only link between them was a person retyping numbers.

## What runs on its own now

- **POS to shop.** Stock, availability, regular and sale price, and EAN codes come from Dotypos. A change made at the till reaches the shop within seconds through webhooks, and a full sync every 15 minutes catches anything a webhook missed. Nobody updates stock, prices or discounts in the shop by hand anymore.
- **Shop to POS.** When an order reaches the status the shop chose, its items are deducted from the Dotypos stock. Exactly once, even if the order is saved again. A cancelled or refunded order puts the stock back.
- **Pairing.** The plugin compares each shop product’s SKU with the EAN or PLU code in Dotypos and links the two. Case, separators and leading zeros do not matter, so `0484` still matches `484`. When a match is ambiguous, the plugin does not guess. The pair waits on a review screen, where one click confirms or dismisses it.
- **Checking.** A paired-products view shows shop and POS price and stock side by side and highlights every mismatch. Errors go to the WooCommerce logs.

## What stays in WooCommerce

The plugin does not create products. Names, descriptions, photos, categories and SEO stay in WooCommerce, where the team edits them. Dotypos owns only what changes at the till: stock, price and EAN.

## The numbers

In the last quarter the shop took 416 orders. Before the plugin, staff deducted each one from the POS stock by hand, at least 5 minutes per order by the shop’s own estimate. That is about 35 hours a quarter, and it is a lower bound: those 416 orders held 1,746 products, and an order with several items took longer.

Now nobody does it. The order deducts its own items when it reaches the chosen status.

Prices and discounts used to be retyped into the shop by hand too. Now a price or sale price changed at the till is live in the shop within seconds.

## How it went

We started by writing down what the plugin had to do and agreeing on a price the project would not exceed. The final price was half of that. Development took a week, followed by two days of testing.

## Who this fits

WooCommerce shops on WordPress that keep their stock in Dotypos (Dotykačka). The plugin is available as an annual license. It talks to the Dotypos API directly, so we can fit it to your shop, for example to the way you code SKUs and variants. [Get in touch](/#contact) and tell us what your shop needs.
