---
title: "Locate the crucible that dissolved a stick"
topic_id: addon.kubethaum.pot-source
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.pot-source.example1
---

Drop a stick into each of two water-filled crucibles. Heat only one to boiling. Compare the logged coordinates with the two blocks.

Save this in `kubejs/server_scripts/pot-source.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleDecompose(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleDecompose(event => {
  if (event.getItem().id !== 'minecraft:stick') return
  let pos = event.getPos()
  console.info('Dissolved at ' + pos.x + ' ' + pos.y + ' ' + pos.z)
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. Only the heated crucible at 4, −60, 2 logged the stick and received essentia. The cold crucible at 2, −60, 2 stayed empty.
