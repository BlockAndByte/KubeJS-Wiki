---
title: "Rebuild the Infernal Furnace trigger"
topic_id: addon.kubethaum.dust-furnace
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.dust-furnace.example1
---

In a test world, build the Infernal Furnace shown in the Thaumonomicon. Use Salis Mundus on the iron bars. This script replaces the original trigger and omits its research condition. Wait several seconds for the transformation to finish.

Save this in `kubejs/server_scripts/dust-furnace.js`. Open a test world to load it.

## Syntax

`event.remove(filterRecipe)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filterRecipe` | `{ id: 'thaumaturge:dust_trigger/infernal_furnace' }` | Original recipe to remove before adding its replacement. |

`event.recipes.thaumaturge.dust_trigger_multiblock(structure, blueprint)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `structure` | `'thaumaturge:infernal_furnace'` | Result shown for the assembled structure. |
| `blueprint` | `'thaumaturge:infernal_furnace'` | Blueprint defining the blocks and their replacements. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.remove({ id: 'thaumaturge:dust_trigger/infernal_furnace' })
  // Use the furnace item and the existing structure blueprint.
  event.recipes.thaumaturge.dust_trigger_multiblock(
    'thaumaturge:infernal_furnace',
    'thaumaturge:infernal_furnace'
  )
    .id('kubejs:form_furnace')
})
```

## What it does

The incomplete structure stayed unchanged. Completing the top edge and using the dust again replaced the lava with the furnace and consumed one dust. The Survival player had all research granted. The client reported success for both structures. Check the center block and dust count.
