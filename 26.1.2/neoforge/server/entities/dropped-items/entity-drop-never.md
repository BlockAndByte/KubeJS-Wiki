---
title: Disable item pickup
topic_id: core.server.entity-drop-never
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-drop-never.example
section: Server scripts
related:
  - core.server.entity-drop-instant
  - core.server.entity-drop-keep
  - core.server.entity-drop-countdown
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`drop.setInfinitePickUpDelay()`

`drop.hasPickUpDelay()`

`drop.setInfinitePickUpDelay()` sets the delay on the item entity. `hasPickUpDelay()` checks whether a delay is active.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.setInfinitePickUpDelay()
	console.info('entity-drop-never ' + drop.hasPickUpDelay())
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The pickup delay check returned `true` immediately after this call. Pickup attempts were not checked.
