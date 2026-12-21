---
title: Set a player head’s note block sound
topic_id: core.server.guide-parts-sound
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-sound.example
section: Server scripts
related:
  - core.server.data-component-patch-text
  - core.server.guide-parts-map
  - core.server.guide-parts-cost
  - core.server.guide-parts-stack
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:player_head'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:note_block_sound': 'minecraft:block.note_block.bell' }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:player_head', {
		'minecraft:note_block_sound': 'minecraft:block.note_block.bell'
	})
	console.info(
		'Set a player heads note block sound = ' +
			stack.get('minecraft:note_block_sound').toString()
	)
})
```

## What it does

Reads back `minecraft:block.note_block.bell` from the head. The check reads the sound ID without playing it.
