---
title: "Name a stack"
topic_id: core.server.name-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.name-stack.example1
---

Look for `name-stack` in the log.

Save this in `kubejs/server_scripts/name-stack.js`. Start the server.

## Syntax

`tool.withName(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Garden'` | Text to display. |

`tool.withName(text)` returns the renamed stack. Read the hover name on that result.

## Example

```javascript
// Name a stack.
ServerEvents.loaded(event => {
	// Start with an unenchanted hoe.
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	// Set the display name.
	const named = tool.withName('Garden')
	// Attach two lines of lore.
	const lore = named.withLore(['First', 'Second'])
	console.info(
		'name-stack name ' +
			[
				named.hoverName.string,
				tool.hasCustomHoverName(),
				lore.hoverName.string,
				lore.nbt.display.Lore.size()
			].join('/')
	)
})
```

## What it does

The stack returned from `tool.withName('Garden')` showed Garden as its hover name. The original tool still had no custom name.
