---
layout: wiki
title: "Toggle entity glow"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
