---
title: "Turn gravel into clay in a crucible"
topic_id: addon.kubethaum.crucible-gravel
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-gravel.example1
---

Add a second way to make clay balls. The new recipe uses gravel and five Aqua and requires stage 2 of Hedge Alchemy.

Save this in `kubejs/server_scripts/crucible-gravel.js` and open a world.

## Syntax

`Thaumaturge.gate(entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry required by the recipe. |
| `stage` | `2` | Required stage within that entry. |

Put the returned condition in the `research` field of `event.custom`. Give the recipe its own ID to keep the original clay recipe.

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:gravel' },
    aspects: [{ aspect: 'thaumaturge:aqua', amount: 5 }],
    // Require stage 2 of Hedge Alchemy.
    research: Thaumaturge.gate('thaumaturge:hedge_alchemy', 2),
    result: { id: 'minecraft:clay_ball', count: 2 }
  }).id('kubejs:crucible/gravel_to_clay')
})
```

## What it does

The live recipe manager accepted gravel for `kubejs:crucible/gravel_to_clay` and reported two clay balls as the result. The original `thaumaturge:crucible/clay_ball` rejected gravel and retained its one-ball output. Both recipes had the same stage 2 requirement. The test checked the loaded recipes without crafting as a player.
