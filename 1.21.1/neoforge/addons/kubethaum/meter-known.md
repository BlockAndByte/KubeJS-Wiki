---
title: "Distinguish a recorded cow scan from scan eligibility"
topic_id: addon.kubethaum.meter-known
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.meter-known.example1
---

Point a Thaumometer at a nearby cow and hold Use for a second. The logger ignores block hits and other creatures.

Save this in `kubejs/server_scripts/meter-known.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'thaumaturge:thaumometer'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`event.server.scheduleInTicks(waitTicks, delayedCheck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `waitTicks` | `30` | Delay in server ticks. |
| `delayedCheck` | `() => { ... }` | Read the new value after the delay. |

`Scanning.isStillScannable(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `cow` | Target of the scan. |

`ThaumProgress.isKnown(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `key` | Research key for the cow entity scan. |

## Example

```javascript
// Inspect uses of the Thaumometer.
ItemEvents.rightClicked('thaumaturge:thaumometer', event => {
  let player = event.player
  let cow = player.rayTrace().entity
  if (!cow || cow.type !== 'minecraft:cow') return
  let key = 'thaumaturge:scanned/entity/minecraft/cow'
  // Wait until the scan can finish.
  event.server.scheduleInTicks(30, () => {
    if (!cow.isAlive()) return
    // Check whether this player can scan the cow again.
    let available = Scanning.isStillScannable(player, cow)
    // Check the scan record for the cow entity type.
    let known = ThaumProgress.isKnown(player, key)
    console.info('Cow record ' + known + ' ' + available)
  })
})
```

## What it does

The Survival player had all research granted but initially had no scan record for a cow. The cow was two and a half blocks away. The four-tick tap logged `false true`. After a full scan the log showed `true true`. The player had a scan record and the cow remained scannable. Use the record to check prior scanning. The second flag alone cannot tell you whether a scan succeeded.
