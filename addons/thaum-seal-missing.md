---
layout: wiki
title: "Handle an unknown seal"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Check what happens when the requested seal does not exist.

```javascript
// Check what happens when the requested seal does not exist.
PlayerEvents.loggedIn(event => {
	// Test an identifier outside the seal registry.
	const type = Golems.sealType('minecraft:stone')
	// Check whether the returned stack is empty.
	const stack = Golems.getSealStack('minecraft:stone')
	console.info('Missing seal ' + type.present + '/' + stack.empty)
})
```

## What it does

An unknown seal gives an empty optional and an empty item stack.
