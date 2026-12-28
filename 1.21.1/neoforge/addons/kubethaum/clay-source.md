---
title: "Find the crucible that produced clay"
topic_id: addon.kubethaum.clay-source
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.clay-source.example1
---

Install [the coal and gravel recipe](crucible-coal.md) and perform it in a boiling crucible. Compare the logged block position with the output location.

Save this in `kubejs/server_scripts/clay-source.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleCrafted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleCrafted(event => {
  if (event.getResult().id !== 'minecraft:clay_ball') return
  let pos = event.getPos()
  console.info('Clay source ' + pos.x + ' ' + pos.y + ' ' + pos.z)
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. The handler reported the position of the crucible that produced two clay balls.
