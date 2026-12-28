---
title: "Compare sanity soap with and without Warp Ward"
topic_id: addon.kubethaum.soap-ward
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.soap-ward.example1
---

Use a disposable Survival player with at least three normal warp. Stay on dry land and finish using one bar of sanity soap. Wait for the log, apply Warp Ward and repeat. To add the effect with permission level 2, replace PLAYER with your player name and run `/effect give PLAYER thaumaturge:warp_ward 30`.

Save this in `kubejs/server_scripts/soap-ward.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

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
| `warpType` | `'normal'` | Kind of warp to read from the player’s warp data. |

`event.server.scheduleInTicks(waitTicks, delayedCheck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `waitTicks` | `110` | Delay in server ticks. |
| `delayedCheck` | `() => { ... }` | Read the new value after the delay. |

## Example

```javascript
// Record normal warp before scrubbing.
ItemEvents.rightClicked('thaumaturge:sanity_soap', event => {
  let player = event.player
  let before = Warp.getWarp(player).get('normal')
  // Compare the normal warp balance after the scrub.
  event.server.scheduleInTicks(110, () => {
    let after = Warp.getWarp(player).get('normal')
    console.info('Normal warp removed ' + (before - after))
  })
})
```

## What it does

The Survival player started with six normal warp and one permanent warp. A separate comparison with Warp Ward active throughout removed two normal points on dry land and three while standing in purifying fluid. A full use removed one normal point without Warp Ward and two with Warp Ward. Each use consumed one bar. The separate permanent warp balance stayed at one.
