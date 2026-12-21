---
title: Read tags by item
topic_id: core.server.tag-stream-byitem
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-stream-byitem.example
section: Server scripts
related:
  - core.server.tag-stream-byentitytype
  - core.server.tag-stream-byfluid
  - core.server.tag-stream-byitemstack
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.byItem(value)` returns a stream of tag keys. `anyMatch` checks whether any key has the requested location.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byitem ' +
			Tags.byItem(Item.getItem('minecraft:oak_planks')).anyMatch(
				key => String(key.location()) === 'minecraft:planks'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:planks`. The example found the tag and logged `true`.
