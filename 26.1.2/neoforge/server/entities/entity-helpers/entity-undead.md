---
title: Check the undead entity type tag
topic_id: core.server.entity-undead
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-undead.example
section: Server scripts
related:
  - core.server.entity-alias-add-vector
  - core.server.entity-motion
  - core.server.entity-alias-clear-fire
  - core.server.read-custom-mob-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the values result in undead.
	const undead = Registry.of('minecraft:entity_type').getValues('#minecraft:undead')
	console.info(
		'entity-undead ' +
			(undead.contains('minecraft:chicken') + ' / ' + undead.contains('minecraft:zombie'))
	)
})
```

## What it does

Checks vanilla entity type holders against the undead tag. The chicken returns `false` and the zombie returns `true`.
