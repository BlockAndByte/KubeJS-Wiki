---
title: Read tags by entity
topic_id: core.server.tag-stream-byentity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-stream-byentity.example
section: Server scripts
related:
  - core.server.tag-stream-byblock
  - core.server.tag-stream-byblockstate
  - core.server.tag-stream-byentitytype
  - core.server.tag-stream-byfluid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.byEntity(value)` returns a stream of tag keys. `anyMatch` checks whether any key has the requested location.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byentity ' +
			Tags.byEntity(event.server.overworld().createEntity('minecraft:zombie')).anyMatch(
				key => String(key.location()) === 'minecraft:undead'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:undead`. The example found the tag and logged `true`.
