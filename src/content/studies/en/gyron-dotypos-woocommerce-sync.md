---
title: 'Gyron: an e-shop and a POS with the same stock, without retyping'
description: 'Gyron’s e-shop and Dotypos POS now share stock and prices on their own. By the shop’s estimate, that covers 170 to 340 hours of manual work across 688 products.'
lang: en
translationKey: gyron-dotypos
client: Gyron
industry: Farm and garden supplies e-shop
service: integracia
problem: 'Gyron sells poultry and farming supplies, garden goods and feed online, with 688 products in the catalogue. The Dotypos POS held the real stock and prices, and staff copied them into the e-shop by hand: 15 to 30 minutes per product, plus at least 5 minutes for every ordered item to deduct it from the POS stock.'
whatWeDid: 'We built a WordPress plugin that connects Dotypos and WooCommerce in both directions. Stock, availability, prices and EAN codes flow from the POS to the shop, and every order deducts its items from the POS stock exactly once.'
result:
  value: '170–340 h'
  label: 'of manual upkeep across 688 products, now done by the sync'
timeline:
  - label: 'Dotypos connection, stock and price sync'
    duration: '1 day'
  - label: 'Automatic and manual product pairing, stock returns'
    duration: '6 days'
  - label: 'Webhooks, EAN sync, deployed'
    duration: '1 week'
technologies: ['WordPress', 'WooCommerce', 'PHP 8.1', 'Dotypos API', 'Webhooks', 'Action Scheduler']
consent: true
date: 2026-10-30
draft: true
---

The shop runs on WooCommerce at [gyronshop.sk](https://gyronshop.sk). The till runs on Dotypos. Until July 2026 the only link between them was a person retyping numbers.

## What runs on its own now

- **POS to shop.** Stock, availability, regular and sale price, and EAN codes come from Dotypos. A full sync runs every 15 minutes, and webhooks bring a change made at the till into the shop within seconds.
- **Shop to POS.** When an order reaches the status the shop chose, its items are deducted from the Dotypos stock. Exactly once, even if the order is saved again. A cancelled or refunded order puts the stock back.
- **Pairing.** The plugin matches each shop product to its Dotypos counterpart by comparing the SKU with the EAN or PLU code. It ignores differences in case, separators and leading zeros, so `0484` still matches `484`. When a match is uncertain, the plugin does not guess. The pair waits on a review screen, where one click confirms or dismisses it.
- **Checking.** A paired-products view shows shop and POS price and stock side by side and highlights every mismatch. Errors go to the WooCommerce logs.

## What stays in WooCommerce

The plugin does not create products. Names, descriptions, photos, categories and SEO stay in WooCommerce, where the team edits them. Dotypos owns only what changes at the till: stock, price and EAN.

## The numbers

By the shop’s own estimate, entering or updating a product by hand took 15 to 30 minutes. Across 688 products that is 170 to 340 hours of work the sync now covers.

Deducting an order from the POS stock took at least 5 minutes for every ordered item. Now nobody does it. The order deducts itself when it reaches the chosen status.
