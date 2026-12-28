---
title: "Unlock Field Notes after scanning a cow"
topic_id: addon.kubethaum.research-cow
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.research-cow.example1
---

Install [Field Notes](field-notes.md). Use a Thaumometer on a nearby cow. Try a short tap, then hold Use for a full second. The script checks for a cow scan record after the interaction. This requires a player able to record a cow scan. The test used a player with all other research granted.

Save this in `kubejs/server_scripts/research-cow.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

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

`ThaumProgress.isKnown(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `'thaumaturge:scanned/entity/minecraft/cow'`, `id` | Research entry ID. |

`ThaumProgress.unlock(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
// Allow the scan to finish before checking for a record.
ItemEvents.rightClicked('thaumaturge:thaumometer', event => {
  let player = event.player
  let cow = player.rayTrace().entity
  if (!cow || cow.type !== 'minecraft:cow') return
  let id = 'kubejs:field_notes'
  // Check the scan record after thirty server ticks.
  event.server.scheduleInTicks(30, () => {
    // Look up this player's record for the cow entity type.
    if (!ThaumProgress.isKnown(player, 'thaumaturge:scanned/entity/minecraft/cow')) return
    // Skip entries the player already knows.
    if (ThaumProgress.isKnown(player, id)) return
    // Respect the normal requirements for unlocking this entry.
    if (ThaumProgress.unlock(player, id)) console.info('Cow notes unlocked')
  })
})
```

## What it does

The Survival test granted all research and then revoked Field Notes. A separate player without those grants still lacked a cow record after two long scans and Field Notes stayed locked. The short tap left Field Notes locked. The completed scan recorded the cow and unlocked the entry at stage zero. An existing cow record also satisfies the check.
