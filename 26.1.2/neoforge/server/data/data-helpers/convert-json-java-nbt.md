---
title: Convert JSON through Java objects and NBT
topic_id: core.server.convert-json-java-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.convert-json-java-nbt.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`ops.json()` Registry operations, value to decode.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the default conversion helpers.
	const simple = Java.loadClass('dev.latvian.mods.kubejs.util.OpsContainer').DEFAULT
	// Use the current registry context.
	const aware = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer').of()
	// Prepare an object with a number and a list of strings.
	const sample = JsonIO.parseRaw('{"item":"minecraft:diamond_hoe","count":1,"tags":["a","b"]}')
	// Convert the same sample in both contexts.
	const round = ops => {
		// Registry operations, value to decode.
		let obj = ops.json()['convertTo(com.mojang.serialization.DynamicOps,java.lang.Object)'](ops.java(),sample)
		// Registry operations, value to decode.
		let nbt = ops.java()['convertTo(com.mojang.serialization.DynamicOps,java.lang.Object)'](ops.nbt(),obj)
		// Registry operations, value to decode.
		let back = ops.nbt()['convertTo(com.mojang.serialization.DynamicOps,java.lang.Object)'](ops.json(),nbt)
		// Key, fallback.
		return [obj.get('item'),nbt.getIntOr('count',-1),back.equals(sample)].join('/')
	}
	console.info('RESULT opsbridge.plain ' + round(simple))
	console.info('RESULT opsbridge.aware ' + round(aware))
})
```

## What it does

Both conversions preserve the item ID, count and list. Each comparison ends in `true`. This example uses a homogeneous list of strings.
