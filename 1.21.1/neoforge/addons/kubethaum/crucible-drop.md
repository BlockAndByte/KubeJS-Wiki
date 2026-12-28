---
title: "Watch a stick dissolve in a boiling crucible"
topic_id: addon.kubethaum.crucible-drop
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-drop.example1
---

Drop a stick into a heated crucible filled with water. Inspect the server log for the amount of essentia offered by the item.

Save this in `kubejs/server_scripts/crucible-drop.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleDecompose(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleDecompose(event => {
  if (event.getItem().id !== 'minecraft:stick') return
  console.info('Stick aspects ' + event.getAspects().totalAmount())
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. The hot crucible gained one aspect unit. The crucible accepted the dropped stick and its stored aspect total increased. The same drop into unheated water left the crucible empty.
