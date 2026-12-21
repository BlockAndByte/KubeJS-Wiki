---
title: Listen to a NeoForge event
topic_id: core.server.listen-to-a-neoforge-event
kind: guide
folders:
  - server_scripts
examples:
  - core.server.listen-to-a-neoforge-event.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `Java.loadClass()` for the NeoForge event type and `NativeEvents.onEvent()` to subscribe.

## Syntax

`NativeEvents.onEvent(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `$Smelted` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `NativeEvents.onEvent` fires. |

`event.entity.addTag('smelted_an_item')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Load the PlayerEvent$ItemSmeltedEvent Java class.
const $Smelted = Java.loadClass(
	'net.neoforged.neoforge.event.entity.player.PlayerEvent$ItemSmeltedEvent'
)

// Handle NativeEvents.onEvent with the callback below.
// Class, event handler.
NativeEvents.onEvent($Smelted, event => {
	// Entity using the values below.
	event.entity.addTag('smelted_an_item')
})
```

## What it does

Tags the player when NeoForge posts an item-smelted event. The headless test posts the event for a baked potato and checks the player tag.
