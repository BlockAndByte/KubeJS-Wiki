---
title: "Craft clay with Ignis from coal"
topic_id: addon.kubethaum.crucible-coal
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-coal.example1
---

Heat a water-filled crucible until it boils. Drop in one coal and then one gravel. Try a second boiling crucible with gravel alone as a comparison.

Save this in `kubejs/server_scripts/crucible-coal.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:gravel' }, aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }], result: { id: 'minecraft:clay_ball', count: 2 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:gravel' },
    aspects: [{ aspect: 'thaumaturge:ignis', amount: 4 }],
    result: { id: 'minecraft:clay_ball', count: 2 }
  }).id('kubejs:crucible/coal_clay')
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. Only the crucible supplied with coal produced two clay balls. The recipe accepts any source of four Ignis.
