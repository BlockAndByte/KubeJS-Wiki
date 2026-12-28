---
title: "Freeze ice with a custom blueprint"
topic_id: addon.kubethaum.dust-ice
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.dust-ice.example1
---

Use Salis Mundus on an ice block. The blueprint describes one block and the trigger points to that blueprint. Reopen the world after changing the registry. Wait several seconds for the transformation to finish. Use a fresh blueprint ID to avoid replacing other structures.

Save this in `kubejs/server_scripts/dust-ice.js`. Open a test world to load it.

## Syntax

`ServerEvents.generateData(phase, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `phase` | `'before_mods'` | Generate data before mod data loads. |
| `callback` | `event => { ... }` | Receives the data generation event. |

`ThaumData.registry(event, registry, id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running before mod data loads. |
| `registry` | `'blueprint'` | Thaumaturge registry to populate. |
| `id` | `'kubejs:freeze'` | ID used to look up the blueprint. |
| `data` | `{ x_size: 1, y_size: 1, z_size: 1, pattern: [['I']], keys: { I: { source: { type: 'block', block: 'minecraft:ice' }, target: { type: 'block', block: 'minecraft:blue_ice' } } } }` | Single ice cell and its blue ice replacement. |

`event.recipes.thaumaturge.dust_trigger_multiblock(structure, blueprint)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `structure` | `'minecraft:blue_ice'` | Result shown for the assembled structure. |
| `blueprint` | `'kubejs:freeze'` | Blueprint defining the blocks and their replacements. |

## Example

```javascript
// Generate the blueprint before loading mod data.
ServerEvents.generateData('before_mods', event => {
  // Define one cell with an input and a replacement.
  ThaumData.registry(event, 'blueprint', 'kubejs:freeze', {
    x_size: 1, y_size: 1, z_size: 1,
    pattern: [['I']],
    keys: {
      I: {
        source: { type: 'block', block: 'minecraft:ice' },
        target: { type: 'block', block: 'minecraft:blue_ice' }
      }
    }
  })
})

ServerEvents.recipes(event => {
  // Link the result to the blueprint.
  event.recipes.thaumaturge.dust_trigger_multiblock('minecraft:blue_ice', 'kubejs:freeze')
    .id('kubejs:freeze_ice')
})
```

## What it does

Stone was unchanged. The ice became blue ice and consumed one dust. The Survival player had all research granted. Only the matching block consumed a dose. The client reported success even on stone, so check the block and the stack count.
