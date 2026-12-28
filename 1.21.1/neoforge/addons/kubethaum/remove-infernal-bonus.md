---
title: "Remove an Infernal Furnace bonus"
topic_id: addon.kubethaum.remove-infernal-bonus
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.remove-infernal-bonus.example1
---

Stop the Infernal Furnace from awarding a fish chunk for raw cod. The `after_mods` phase runs after Thaumaturge adds its bonuses.

Save this in `kubejs/server_scripts/remove-infernal-bonus.js` and open a world.

## Syntax

`Thaumaturge.removeInfernalBonus(event, input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Receives the data map change. |
| `input` | `'minecraft:cod'` | Item whose bonus to remove. |

## Example

```javascript
// Remove the bonus after Thaumaturge supplies its data.
ServerEvents.generateData('after_mods', event => {
  // Target raw cod in the Infernal Furnace.
  Thaumaturge.removeInfernalBonus(event, 'minecraft:cod')
})
```

## What it does

The live server had no bonus entry for raw cod. Raw chicken retained its 33% chance of one chicken chunk. This changes the bonus data and leaves the cooking recipe alone.
