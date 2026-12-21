---
title: Read tags by block
topic_id: core.server.tag-stream-byblock
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-stream-byblock.example
section: Server scripts
related:
  - core.server.guide-collections-holder-item-keys
  - core.server.guide-collections-holder-fluid-keys
  - core.server.tag-stream-byblockstate
  - core.server.tag-stream-byentity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.byBlock(value)` returns a stream of tag keys. `anyMatch` checks whether any key has the requested location.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byblock ' +
			Tags.byBlock(Block.getBlock('minecraft:oak_log')).anyMatch(
				key => String(key.location()) === 'minecraft:logs'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:logs`. The example found the tag and logged `true`.
