---
title: Set the default pickup delay
topic_id: core.server.entity-drop-delay
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-delay.example
section: Server scripts
related:
  - core.server.entity-drop-countdown
  - core.server.entity-drop-life
  - core.server.entity-drop-remaining
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`drop.setDefaultPickUpDelay()`

`drop.hasPickUpDelay()`

Call `drop.setDefaultPickUpDelay()` and check `drop.hasPickUpDelay()` for an active delay.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.setDefaultPickUpDelay()
	console.info('entity-drop-delay ' + drop.hasPickUpDelay())
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The default pickup delay makes the delay check return `true`. In a separate test, a stone hoe spawned at the player’s feet was still on the ground after three ticks and in the inventory after fifteen ticks.
