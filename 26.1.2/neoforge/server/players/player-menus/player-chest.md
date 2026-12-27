---
title: Open a chest menu by right-clicking a block
topic_id: core.server.player-chest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-chest.example
section: Server scripts
related:
  - core.server.player-menu-thrown
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a magenta concrete with your main hand. Read the result in the server log.

## Syntax

`player.openChestGUI(title, rows, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `Text.of('Garden')` | Title displayed to the player. |
| `rows` | `1` | Number of slot rows in the inventory. |
| `callback` | `menu => { … }` | Configures the slots in the chest menu. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:magenta_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.openChestGUI(title, rows, callback)` sets the caption and number of chest rows. Configure the slots in the callback.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:magenta_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:magenta_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, rows, menu callback.
	player.openChestGUI(Text.of('Garden'), 1, menu => {})
	console.info('player-chest ' + player.containerMenu.slots.size())
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Opens a chest menu with nine slots. The server menu contained 45 slots including the 36 player inventory slots.
