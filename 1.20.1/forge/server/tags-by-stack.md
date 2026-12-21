---
title: "Read tag keys from a stack"
topic_id: core.server.tags-by-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-by-stack.example1
---

Look for `tags-by-stack` in the log.

Save this in `kubejs/server_scripts/tags-by-stack.js`. Start the server.

## Syntax

`Tags.byItemStack(stack)` looks up item tags for the supplied stack.

## Example

```javascript
// Read tag keys from a stack.
ServerEvents.loaded(event => {
	// Load tag helpers.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	// Access built-in registries.
	const Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	// Prepare a log stack.
	const stack = Item.of('minecraft:oak_log')
	// Create the logs item tag key.
	const logs = Tags.item(Utils.id('minecraft:logs'))
	console.info(
		'tags-by-stack items ' +
			[
				Tags.byItemStack(stack).toList().contains(logs),
				Tags.byItem(stack.item).toList().contains(logs),
				// Read tag keys from a stack.
				Tags.forType(stack.item, Reg.ITEM).toList().contains(logs)
			].join('/')
	)
})
```

## What it does

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Calling `Tags.byItemStack(stack).toList()` on an oak log included the logs item tag. Passing its item to `Tags.byItem()` or passing that item and its registry to `Tags.forType()` gave the same match. For a stack, `stack.tags` returned a Java stream. Use `stack.hasTag('minecraft:logs')` for a direct check. An oak log matched, and a stick did not. `stack.getTags()` also returned a stream. To check for logs, use `stack.tags.anyMatch(tag => String(tag.location()) === 'minecraft:logs')`.
