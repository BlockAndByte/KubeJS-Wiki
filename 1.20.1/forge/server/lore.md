---
title: "Set item lore"
topic_id: core.server.lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lore.example1
---

Look for `lore` in the log.

Save this in `kubejs/server_scripts/lore.js`. Start the server.

## Syntax

`named.withLore(lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `lines` | `['First', 'Second']` | Text lines to display. |

`named.withLore(lines)` returns a stack with the supplied lore lines in order.

## Example

```javascript
// Set item lore.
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
		'lore name ' +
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

Calling `named.withLore(['First', 'Second'])` stored two lore lines under `display.Lore` and retained the custom name.
