---
title: Read tags by item stack
topic_id: core.server.tag-stream-byitemstack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-stream-byitemstack.example
section: Server scripts
related:
  - core.server.tag-stream-byfluid
  - core.server.tag-stream-byitem
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.byItemStack(value)` returns a stream of tag keys. `anyMatch` checks whether any key has the requested location.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byitemstack ' +
			Tags.byItemStack(Item.of('minecraft:oak_planks')).anyMatch(
				key => String(key.location()) === 'minecraft:planks'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:planks`. The example found the tag and logged `true`.
