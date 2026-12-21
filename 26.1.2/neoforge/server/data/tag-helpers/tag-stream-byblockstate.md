---
title: Read tags by block state
topic_id: core.server.tag-stream-byblockstate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-stream-byblockstate.example
section: Server scripts
related:
  - core.server.guide-collections-holder-fluid-keys
  - core.server.tag-stream-byblock
  - core.server.tag-stream-byentity
  - core.server.tag-stream-byentitytype
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.byBlockState(value)` returns a stream of tag keys. `anyMatch` checks whether any key has the requested location.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byblockstate ' +
			Tags.byBlockState(Block.getBlock('minecraft:oak_log').defaultBlockState()).anyMatch(
				key => String(key.location()) === 'minecraft:logs'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:logs`. The example found the tag and logged `true`.
