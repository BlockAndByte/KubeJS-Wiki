---
title: "Identify the player behind a crucible result"
topic_id: addon.kubethaum.clay-maker
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.clay-maker.example1
---

Install [the coal and gravel recipe](crucible-coal.md). Drop coal into a boiling crucible and follow it with gravel.

Save this in `kubejs/server_scripts/clay-maker.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleCrafted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleCrafted(event => {
  if (event.getResult().id !== 'minecraft:clay_ball') return
  let player = event.getEntity()
  if (player) console.info('Clay made by ' + player.name.string)
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. Only the crucible supplied with coal produced two clay balls. The log identified the player who supplied the catalyst.
