---
title: Recipe modifiers by type
topic_id: core.server.recipe-modifier-guide
kind: reference
folders:
  - server_scripts
section: Server scripts
related:
  - core.server.merge-recipe-json
  - core.server.modify-a-crafting-result
  - core.server.return-an-item-from-crafting
  - core.server.set-a-recipe-category
---

**Folder** [`kubejs/server_scripts/`](index.md)

Choose the recipe’s `type` to find a complete script and its modifiers. The same type controls which fields work when you use `event.custom()`. Each example replaces a vanilla recipe. Run one example per recipe ID.

## Crafting

Both forms support ingredient actions and result callbacks. Only shaped recipes have a pattern, mirroring and a notification switch.

- [Shaped crafting](add-shaped-recipe.md) `crafting_shaped`
- [Shapeless crafting](add-shapeless-recipe.md) `crafting_shapeless`

## Cooking

All four accept ingredient, result, category, group, experience and duration changes. Use `.time()` or `.cookingTime()` for ticks and `.experience()` or `.xp()` for the recipe’s XP field.

- [Blasting](add-blasting-recipe.md) `blasting`
- [Campfire cooking](add-campfire-recipe.md) `campfire_cooking`
- [Smelting](add-smelting-recipe.md) `smelting`
- [Smoking](add-smoking-recipe.md) `smoking`

## Stonecutting and smithing

Set the input and output for stonecutting. For smithing, select a template, base and addition. Only transforms take an explicit result. These three recipes discard group names.

- [Smithing transforms](add-smithing-recipe.md) `smithing_transform`
- [Smithing trims](add-a-smithing-trim.md) `smithing_trim`
- [Stonecutting](add-stonecutting-recipe.md) `stonecutting`

## Dyeing, imbuing and transmutation

Use `.merge()` for serializer fields, including the category. These types also retain `.group()`.

- [Craft tipped arrows](recipe-tipped-arrow.md) `crafting_imbue`
- [Dye a bundle](recipe-black-bundle.md) `crafting_transmute`
- [Dye leather boots](recipe-leather-boots-dyed.md) `crafting_dye`

## Special crafting

Use `.id()` for identity and `.merge()` for the fields shown on each page. Repair has no extra JSON fields. These types kept the default category and an empty group.

- [Add a fade color to a firework star](recipe-firework-star-fade.md) `crafting_special_firework_star_fade`
- [Clone a written book](recipe-book-cloning.md) `crafting_special_bookcloning`
- [Craft a decorated pot](recipe-decorated-pot.md) `crafting_decorated_pot`
- [Craft a firework star](recipe-firework-star.md) `crafting_special_firework_star`
- [Craft firework rockets](recipe-firework-rocket.md) `crafting_special_firework_rocket`
- [Decorate a shield](recipe-shield-decoration.md) `crafting_special_shielddecoration`
- [Duplicate a black banner](recipe-black-banner-duplicate.md) `crafting_special_bannerduplicate`
- [Extend a map](recipe-map-extending.md) `crafting_special_mapextending`
- [Repair items by crafting](recipe-repair-item.md) `crafting_special_repairitem`

## Other workstations

Brewing uses NeoForge’s `RegisterBrewingRecipesEvent` and `builder.addMix()`. The recipe modifiers above apply to `ServerEvents.recipes` builders. They do not apply to brewing mixes or workstation menu events.
