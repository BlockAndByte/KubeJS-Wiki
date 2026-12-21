---
title: Check painting size limits
topic_id: core.server.validate-painting-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.validate-painting-size.example
section: Server scripts
related:
  - core.server.reg-painting-size
  - core.server.reg-painting-asset
  - core.server.reg-painting-author
  - core.server.reg-painting-title
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the registry builder metadata.
	const Types = Java.loadClass('dev.latvian.mods.kubejs.registry.BuilderTypeRegistryHandler')
	// Load the vanilla registry keys.
	const Keys = Java.loadClass('net.minecraft.core.registries.Registries')
	// Use this level to resolve registry references.
	const ops = event.level.registryAccess().createSerializationContext(Java.loadClass('com.mojang.serialization.JsonOps').INSTANCE)
	// Load the JSON parser.
	const parser = Java.loadClass('com.google.gson.JsonParser')
	// Return one for accepted input and zero for rejected input.
	// Operations, value.
	const valid = (key, data) => Types.info(key).directCodec().parse(ops,parser.parseString(JSON.stringify(data))).success ? 1 : 0
	// Test the fire painting with the supplied dimensions.
	// Key, entry data.
	const art = (w,h) => valid(Keys.PAINTING_VARIANT,{asset_id:'minecraft:fire',width:w,height:h})
	// Width, height.
	console.info('RESULT regbounds.width ' + [0,1,16,17].map(w => art(w,1)).join(''))
	// Width, height.
	console.info('RESULT regbounds.height ' + [0,1,16,17].map(h => art(1,h)).join(''))
})
```

## What it does

Each log line reads `0110`. Width and height each accepted 1 and 16 and rejected 0 and 17. The script checks registry data without displaying a painting.
