---
title: "Advance Field Notes by using a book"
topic_id: addon.kubethaum.book-sticks
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.book-sticks.example1
---

Install [Field Notes](field-notes.md) and unlock it at stage zero. Hold a regular book and right-click the air with one stick in your inventory. Try again with three sticks, then use the book once more. See [Start Field Notes with a dirt scan](dirt-notes.md) for one way to unlock the entry.

Save this in `kubejs/server_scripts/book-sticks.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ItemEvents.rightClicked(usedItem, onUse)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `usedItem` | `'minecraft:book'` | Only listen for this item. |
| `onUse` | `event => { ... }` | Run when a player uses the item. |

`ThaumProgress.stage(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.canAdvance(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.advance(player, entry, consume)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `consume` | `true` | Enable the normal advancement option, which consumed the required sticks in this test. |

## Example

```javascript
// Run only when a player uses a regular book.
ItemEvents.rightClicked('minecraft:book', event => {
  let player = event.player
  let id = 'kubejs:field_notes'
  // Only handle the first page of the entry.
  if (ThaumProgress.stage(player, id) !== 0) return
  // Check the two-stick requirement before spending anything.
  if (!ThaumProgress.canAdvance(player, id)) return
  // Consume the required items when advancing.
  if (ThaumProgress.advance(player, id, true)) console.info('Second page opened')
})
```

## What it does

A Survival player began with Field Notes unlocked. One stick stayed in the inventory and the stage stayed at zero. With three sticks the player reached stage one and kept one stick. Another click left both values unchanged.
