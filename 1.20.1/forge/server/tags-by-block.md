---
title: "Read tag keys from a block state"
topic_id: core.server.tags-by-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-by-block.example1
---

Look for `CORE1201 tags-by-block` in the log.

Save this in `kubejs/server_scripts/tags-by-block.js`. Start the server.

```javascript
// Read tag keys from a block state.
ServerEvents.loaded(event => {
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	const Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	const block = Reg.BLOCK.get(Utils.id('minecraft:oak_log'))
	const logs = Tags.item(Utils.id('minecraft:logs'))
	const wood = Tags.block(Utils.id('minecraft:logs'))
	console.info(
		'CORE1201 tags-by-block blocks ' +
			[
				Tags.byBlock(block).toList().contains(wood),
				Tags.byBlockState(block.defaultBlockState()).toList().contains(wood),
				wood.equals(logs)
			].join('/') +
			' END'
	)
})
```

## What it does

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Both `Tags.byBlockState(state)` and `Tags.byBlock(block)` included the logs block tag for oak logs. The item tag with the same ID did not equal the block tag.
