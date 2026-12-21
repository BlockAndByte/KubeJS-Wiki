---
title: Read tags by fluid
topic_id: core.server.tag-stream-byfluid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-stream-byfluid.example
section: Server scripts
related:
  - core.server.tag-stream-byentity
  - core.server.tag-stream-byentitytype
  - core.server.tag-stream-byitem
  - core.server.tag-stream-byitemstack
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.byFluid(value)` returns a stream of tag keys. `anyMatch` checks whether any key has the requested location.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byfluid ' +
			Tags.byFluid(Fluid.of('minecraft:water').fluid).anyMatch(
				key => String(key.location()) === 'minecraft:water'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:water`. The example found the tag and logged `true`.
