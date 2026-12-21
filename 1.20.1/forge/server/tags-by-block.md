---
title: "Read tag keys from a block state"
topic_id: core.server.tags-by-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-by-block.example1
---

Look for `tags-by-block` in the log.

Save this in `kubejs/server_scripts/tags-by-block.js`. Start the server.

## Syntax

`Tags.byBlock(block)` reads tags on the block. The example compares the block and item registries.

## Example

```javascript
// Read tag keys from a block state.
ServerEvents.loaded(event => {
	// Load tag helpers.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	// Access built-in registries.
	const Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	// Resolve the oak log block.
	const block = Reg.BLOCK.get(Utils.id('minecraft:oak_log'))
	// Create the item tag key.
	const logs = Tags.item(Utils.id('minecraft:logs'))
	// Create the block tag key.
	const wood = Tags.block(Utils.id('minecraft:logs'))
	console.info(
		'tags-by-block blocks ' +
			[
				Tags.byBlock(block).toList().contains(wood),
				Tags.byBlockState(block.defaultBlockState()).toList().contains(wood),
				wood.equals(logs)
			].join('/')
	)
})
```

## What it does

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Both `Tags.byBlockState(state)` and `Tags.byBlock(block)` included the logs block tag for oak logs. The item tag with the same ID did not equal the block tag.
