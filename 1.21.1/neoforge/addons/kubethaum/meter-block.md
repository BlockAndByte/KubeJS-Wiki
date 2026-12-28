---
title: "Check a block after a Thaumometer scan"
topic_id: addon.kubethaum.meter-block
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.meter-block.example1
---

Aim at a nearby diamond block that the player has not scanned. Tap Use briefly, then hold Use on the same block for a second.

Save this in `kubejs/server_scripts/meter-block.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'thaumaturge:thaumometer'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`Scanning.isStillScannable(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `pos` | Block position captured at the start of the scan. |

`event.server.scheduleInTicks(waitTicks, delayedCheck)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `waitTicks` | `30` | Delay in server ticks. |
| `delayedCheck` | `() => { ... }` | Read the new value after the delay. |

## Example

```javascript
// Inspect uses of the Thaumometer.
ItemEvents.rightClicked('thaumaturge:thaumometer', event => {
  let player = event.player
  let block = player.rayTrace().block
  if (!block) return
  let pos = block.pos
  // Check the targeted block before scanning.
  let before = Scanning.isStillScannable(player, pos)
  // Give the scan time to finish.
  event.server.scheduleInTicks(30, () => {
    // Recheck the same block position.
    let after = Scanning.isStillScannable(player, pos)
    console.info('Scan state ' + before + ' ' + after)
  })
})
```

## What it does

The Survival player had all research granted and used a Thaumometer for four ticks and then 18 ticks on the same diamond block. A second player without granted research showed the same change on dirt after holding Use for 20 client ticks. The short tap left the block scannable. The completed scan changed its eligibility from true to false.
