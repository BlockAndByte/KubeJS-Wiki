---
title: Handle an item pickup
check_scope: Direct event and in-world pickup
topic_id: core.server.handle-an-item-pickup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-item-pickup.example
section: Server scripts
related:
  - core.server.handle-a-smelted-item
  - core.server.handle-an-item-entity-interaction
  - core.server.handle-an-item-right-click
  - core.server.eat-apple
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

On build 26.1.2-8.0.8, this listener responded to a directly posted event. Ordinary pickups did not add the tag. See [Issues](#issues).

## Syntax

`ItemEvents.pickedUp(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.pickedUp` fires. |

`event.player.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_stick_picked_up'` | Scoreboard tag added to the entity. |

`event.player.addTag('kubejs_stick_picked_up')` Adds this scoreboard tag to the player.

## Example

```javascript
// Handle ItemEvents.pickedUp with the callback below.
// Filter, event handler.
ItemEvents.pickedUp('minecraft:stick', event => {
	// Player using the values below.
	event.player.addTag('kubejs_stick_picked_up')
})
```

## What it does

Tags the player when the stick pickup event runs.

## Issues

> In KubeJS 26.1.2-8.0.8, the targeted listener ran when the test posted the NeoForge event directly. During complete and partial in-world stick pickups, the inventory gained sticks and the listener did not add the tag.
