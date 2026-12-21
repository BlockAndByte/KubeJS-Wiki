---
title: Toggle entity glow
topic_id: core.server.entity-alias-glow
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-glow.example
section: Server scripts
related:
  - core.server.entity-swing
  - core.server.entity-offhand-swing
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Write `mob.glowing` twice and store the first result before turning the flag off.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.glowing = true
	// Store the is glowing result in on.
	const on = mob.glowing
	mob.glowing = false
	console.info('entity-alias-glow ' + (on + ' / ' + mob.glowing))
})
```

## What it does

This example uses an unspawned chicken. Enabling and then disabling glow produced `true / false`.
