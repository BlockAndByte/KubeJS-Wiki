---
title: "Start Field Notes with a dirt scan"
topic_id: addon.kubethaum.dirt-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.dirt-notes.example1
---

Install [Field Notes](field-notes.md) and start with a player who has never scanned dirt. Aim at a nearby dirt block with a Thaumometer. Try a brief tap, a one-second scan and a repeat scan. Leave the block in place during each check.

Save this in `kubejs/server_scripts/dirt-notes.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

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

`ThaumProgress.unlock(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `'kubejs:field_notes'` | Research entry ID. |

## Example

```javascript
// Watch the start of a Thaumometer use.
ItemEvents.rightClicked('thaumaturge:thaumometer', event => {
  let player = event.player
  let block = player.rayTrace().block
  if (!block || block.id !== 'minecraft:dirt') return
  let pos = block.pos
  // Ignore dirt that is already ineligible for scanning.
  if (!Scanning.isStillScannable(player, pos)) return
  // Wait for the scan to finish.
  event.server.scheduleInTicks(30, () => {
    if (block.id !== 'minecraft:dirt') return
    // A short tap leaves dirt eligible.
    if (Scanning.isStillScannable(player, pos)) return
    // Open the entry if the player meets its requirements.
    if (ThaumProgress.unlock(player, 'kubejs:field_notes')) console.info('Dirt notes unlocked')
  })
})
```

## What it does

The Survival player started without granted research. The tap left Field Notes locked. The completed scan opened the first page. The repeat attempt produced no second unlock. This checks the change in scan eligibility at the same position.
