---
title: "Spend two aspects in one crucible craft"
topic_id: addon.kubethaum.crucible-pair
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-pair.example1
---

Drop a piece of coal into a boiling crucible and then add one gravel. Use this recipe alone to avoid collisions with other gravel recipes.

Save this in `kubejs/server_scripts/crucible-pair.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`event.custom(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'thaumaturge:crucible', catalyst: { item: 'minecraft:gravel' }, aspects: [ { aspect: 'thaumaturge:ignis', amount: 6 }, { aspect: 'thaumaturge:potentia', amount: 10 } ], result: { id: 'minecraft:clay_ball', count: 3 } }` | Recipe definition, including its type and output. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'thaumaturge:crucible',
    catalyst: { item: 'minecraft:gravel' },
    aspects: [
      { aspect: 'thaumaturge:ignis', amount: 6 },
      { aspect: 'thaumaturge:potentia', amount: 10 }
    ],
    result: { id: 'minecraft:clay_ball', count: 3 }
  }).id('kubejs:crucible/two_aspects')
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. Coal supplied 20 aspect units and the craft spent 16. The crucible ejected three clay balls. Gravel alone produced none.
