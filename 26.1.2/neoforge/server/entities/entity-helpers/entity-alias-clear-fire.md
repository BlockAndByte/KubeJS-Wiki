---
title: Clear an entity fire timer
topic_id: core.server.entity-alias-clear-fire
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-clear-fire.example
section: Server scripts
related:
  - core.server.entity-motion
  - core.server.entity-undead
  - core.server.read-custom-mob-name
  - core.server.entity-alias-same-team
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.extinguish()`

Set `remainingFireTicks` to start a timer, then call `extinguish()` to clear it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.remainingFireTicks = 80
	mob.extinguish()
	console.info('entity-alias-clear-fire ' + mob.remainingFireTicks)
})
```

## What it does

This example uses an unspawned chicken. The fire timer went from 80 ticks to zero.
