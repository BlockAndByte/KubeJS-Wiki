---
title: Detect a first left click
check_scope: Client packet
topic_id: core.server.first-left
kind: guide
folders:
  - server_scripts
examples:
  - core.server.first-left.example
section: Server scripts
related:
  - core.server.cancel-an-item-toss
  - core.server.deny-an-item-pickup
  - core.server.first-right
  - core.server.handle-a-crafted-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.firstLeftClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:feather'` | Item that must be used for this handler to run. |
| `callback` | `event => { … }` | Runs when `ItemEvents.firstLeftClicked` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Handle ItemEvents.firstLeftClicked with the callback below.
// Item filter, click handler.
ItemEvents.firstLeftClicked('minecraft:feather', event => {
	console.info('First left click by ' + event.player.name.string)
})
```

## What it does

Logs the player name on the left-click signal while holding a feather. Verified by sending the corresponding first-click packet from the test client.
