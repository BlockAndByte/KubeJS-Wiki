---
title: "Check research progress from a book interaction"
topic_id: addon.kubethaum.scan-progress
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scan-progress.example1
---

Install [Field Notes](field-notes.md) in a fresh test world. Use a book twice without sticks. This example calls the scanning helper directly. Leave other book triggers disabled.

Save this in `kubejs/server_scripts/scan-progress.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'minecraft:book'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`Scanning.progressResearch(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.stage(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
// Test the scanning helper when the player uses a book.
ItemEvents.rightClicked('minecraft:book', event => {
  let player = event.player
  let id = 'kubejs:field_notes'
  // Request progress for this research key.
  let changed = Scanning.progressResearch(player, id)
  // Read the stage independently of the return value.
  let stage = ThaumProgress.stage(player, id)
  console.info('Scan progress ' + changed + ' ' + stage)
})
```

## What it does

The Survival player began at stage -1 with no sticks. The first use returned `true` and opened stage zero. The second returned `false` and left the stage unchanged. The test checked the stored stage after each interaction.
