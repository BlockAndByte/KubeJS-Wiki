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
	mob.setGlowing(true)
	// Store the is glowing result in on.
	const on = mob.isGlowing()
	mob.setGlowing(false)
	console.info('entity-alias-glow ' + (on + ' / ' + mob.isGlowing()))
})
```

## What it does

This example uses an unspawned chicken. Enabling and then disabling glow produced `true / false`.
