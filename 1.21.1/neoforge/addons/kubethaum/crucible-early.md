---
title: "Retire a crucible recipe after research"
topic_id: addon.kubethaum.crucible-early
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-early.example1
---

Use this recipe alone. Before reaching stage two of Hedge Alchemy, drop coal and then gravel into a boiling crucible. Repeat with a fresh crucible after completing the research.

Save this in `kubejs/server_scripts/crucible-early.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`Thaumaturge.gate(entry, stage, negate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |
| `negate` | `true` | True reverses the research condition. |

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:gravel' }, aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }], research: Thaumaturge.gate('thaumaturge:hedge_alchemy', 2, true), result: { id: 'minecraft:clay_ball', count: 2 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:gravel' },
    aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }],
    // Disable this recipe after reaching stage two.
    research: Thaumaturge.gate('thaumaturge:hedge_alchemy', 2, true),
    result: { id: 'minecraft:clay_ball', count: 2 }
  }).id('kubejs:crucible/early_clay')
})
```

## What it does

The test used prepared crucibles in Survival and granted all research between drops. The server positioned player drops above the water and let them fall into the crucibles. The first crucible yielded two clay balls. After the research grant the second crucible yielded none. The test compared a new player with a fully researched player.
