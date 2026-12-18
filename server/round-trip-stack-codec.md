---
layout: wiki
title: "Rebuild a diamond hoe with a stack codec"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click tuff with your main hand and check the server log.

```javascript
// Run the example when a player right-clicks tuff.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Use the current registry context.
	const aware = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer').of()
	// Create a diamond hoe.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Get the stack codec.
	const codec = hoe.codec
	// Encode the stack as a Java value.
	const data = codec.encodeStart(aware.java(),hoe).orThrow
	console.info('RESULT opsbridge.stack ' + codec.parse(aware.java(),data).orThrow.id)
})
```

## What it does

Decoding the saved value returns a stack with the diamond hoe ID. The example uses an unmodified item and leaves the inventory alone.
