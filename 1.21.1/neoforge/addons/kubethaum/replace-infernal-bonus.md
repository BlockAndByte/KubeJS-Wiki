---
title: "Replace an Infernal Furnace bonus"
topic_id: addon.kubethaum.replace-infernal-bonus
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.replace-infernal-bonus.example1
---

Replace the beef chunk bonus with a chance to get leather. Use `after_mods` so the original bonus is already present.

Save this in `kubejs/server_scripts/replace-infernal-bonus.js` and open a world.

## Syntax

`Thaumaturge.replaceInfernalBonus(event, input, output, count, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Receives the data map change. |
| `input` | `'minecraft:beef'` | Item whose bonus to replace. |
| `output` | `'minecraft:leather'` | New bonus item. |
| `count` | `2` | Pieces of leather on a successful roll. |
| `chance` | `0.5` | Probability of a successful roll. |

## Example

```javascript
// Apply the replacement after Thaumaturge supplies its bonuses.
ServerEvents.generateData('after_mods', event => {
  // Give raw beef a 50% chance of two extra pieces of leather.
  Thaumaturge.replaceInfernalBonus(event, 'minecraft:beef', 'minecraft:leather', 2, 0.5)
})
```

## What it does

The live server loaded exactly one bonus for raw beef, two leather at a 50% chance. The original beef chunk entry was gone. Raw chicken retained its own bonus. The check read the data map without running individual smelts.
