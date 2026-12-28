---
title: "Test research access at a working crucible"
topic_id: addon.kubethaum.crucible-access
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-access.example1
---

Use this recipe alone in a test pack. Drop coal and then gravel into a boiling crucible before and after completing Hedge Alchemy. Start with a fresh crucible each time.

Save this in `kubejs/server_scripts/crucible-access.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`Thaumaturge.gate(entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:gravel' }, aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }], research: Thaumaturge.gate('thaumaturge:hedge_alchemy', 2), result: { id: 'minecraft:clay_ball', count: 2 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:gravel' },
    aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }],
    // Require the second stage of Hedge Alchemy.
    research: Thaumaturge.gate('thaumaturge:hedge_alchemy', 2),
    result: { id: 'minecraft:clay_ball', count: 2 }
  }).id('kubejs:crucible/gated_clay')
})
```

## What it does

The test used prepared crucibles in Survival and granted all research between drops. The server positioned player drops above the water and let them fall into the crucibles. Both crucibles started with the same 20 aspect units from coal. The player received no clay before research and the recipe yielded two clay balls after the research grant. Only the two endpoints were checked.
