---
title: "Measure temporary warp after using sanity soap"
topic_id: addon.kubethaum.soap-warp
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.soap-warp.example1
---

Start with temporary warp and a single bar of sanity soap. Try using it for one second and wait for the log. Then hold Use until the bar is consumed. Leave at least six seconds between attempts.

Save this in `kubejs/server_scripts/soap-warp.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'thaumaturge:sanity_soap'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`Warp.getWarp(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

`warp.get(warpType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `warpType` | `'temporary'` | Kind of warp to read from the player’s warp data. |

`event.server.scheduleInTicks(waitTicks, delayedCheck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `waitTicks` | `110` | Delay in server ticks. |
| `delayedCheck` | `() => { ... }` | Read the new value after the delay. |

## Example

```javascript
// Check the player before using sanity soap.
ItemEvents.rightClicked('thaumaturge:sanity_soap', event => {
  let player = event.player
  let before = Warp.getWarp(player).get('temporary')
  // Wait until the full scrub has had time to finish.
  event.server.scheduleInTicks(110, () => {
    let after = Warp.getWarp(player).get('temporary')
    console.info('Temporary warp ' + before + ' to ' + after)
  })
})
```

## What it does

The Survival player began with six temporary points. Actual warp read zero before and after both attempts. The short use left the soap and all six temporary points intact. A full scrub used the bar and cleared all six points.
