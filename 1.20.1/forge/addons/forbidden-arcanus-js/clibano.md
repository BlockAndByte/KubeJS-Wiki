---
title: "Find a Clibano recipe by ID"
topic_id: addon.forbidden-arcanus-js.clibano
kind: reference
addon_id: forbidden-arcanus-js
section: Addons
folders:
  - server_scripts
---

Requires [Forbidden Arcanus JS 2001.1.1](https://www.curseforge.com/minecraft/mc-mods/forbidden-arcanus-js/files/7779109).

Use `ServerEvents.recipes` in a server script.

## Syntax

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'forbidden_arcanus:clibano_combustion/arcane_crystal_dust_from_clibano_combusting' }` | Selects the recipes this call applies to. |
| `callback` | `recipe => { … }` | Runs once for each matching recipe. |

## What it does

The filter matched the arcane crystal dust recipe. Use the callback to work with the matching recipe without constructing it yourself.
