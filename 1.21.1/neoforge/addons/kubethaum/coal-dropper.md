---
title: "Identify the player who dropped coal into a crucible"
topic_id: addon.kubethaum.coal-dropper
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.coal-dropper.example1
---

Drop coal into boiling water in a crucible. Check the player name in the server log. Other ingredients are ignored.

Save this in `kubejs/server_scripts/coal-dropper.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleDecompose(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleDecompose(event => {
  if (event.getItem().id !== 'minecraft:coal') return
  let player = event.getEntity()
  if (player) console.info('Coal from ' + player.name.string)
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. The log identified the player whose coal supplied essentia. A gravel drop in another crucible produced no coal message.
