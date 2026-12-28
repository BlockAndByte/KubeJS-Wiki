---
title: "Compare adjacent research stages at a crucible"
topic_id: addon.kubethaum.crucible-stages
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-stages.example1
---

Use this recipe alone. Try coal followed by gravel in a boiling crucible at stage one and again at stage two of Hedge Alchemy.

Save this in `kubejs/server_scripts/crucible-stages.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:gravel' }, aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }], result: { id: 'minecraft:clay_ball', count: 2 } }` | Recipe definition, including its type and output. |

`Thaumaturge.requireResearch(recipe, entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `recipe` | Recipe receiving the condition. |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

## Example

```javascript
ServerEvents.recipes(event => {
  let recipe = event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:gravel' },
    aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }],
    result: { id: 'minecraft:clay_ball', count: 2 }
  }).id('kubejs:crucible/staged_clay')
  // Gate this recipe on stage two of Hedge Alchemy.
  Thaumaturge.requireResearch(recipe, 'thaumaturge:hedge_alchemy', 2)
})
```

## What it does

The test used prepared crucibles in Survival with the research stage set for each attempt. The server positioned player drops above the water and let them fall into the crucibles. Stage one yielded no clay. Stage two yielded two clay balls. The test set the stages directly on the same player and used a fresh crucible for each attempt.
