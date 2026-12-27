---
title: Add a button to a menu
topic_id: core.server.player-menu-button
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-button.example
section: Server scripts
related:
  - core.server.player-menu-change-rows
  - core.server.player-menu-lookup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a pink terracotta with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pink_terracotta'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`slot.leftClicked` handles a left click on the named item. Set its custom name when creating the stack.

## Example

```javascript
// Match minecraft:pink_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:pink_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Index, amount, simulate only.
		menu.slot(0, 0, slot => {
			// Item ID, component values.
			slot.item = Item.of('minecraft:diamond_hoe', { 'minecraft:custom_name': { text: 'Harvest' } })
			slot.leftClicked = click => player.tell('Harvest')
		})
	})
	console.info(
		'player-menu-button ' + player.containerMenu.getSlot(0).item.hoverName.string
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Creates a named item in slot zero and registers a left-click handler. The server read back the name `Harvest`.

## Issues

> `menu.button` called a stack name setter that triggered `IncompatibleClassChangeError` in this build. Set the name while creating the item and use a slot click handler instead.
