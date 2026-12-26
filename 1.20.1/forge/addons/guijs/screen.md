---
title: "Build a screen layout"
topic_id: addon.guijs.screen
kind: guide
addon_id: guijs
section: Addons
folders:
  - client_scripts
examples:
  - addon.guijs.screen.example1
---

Requires [GuiJS 1.0](https://www.curseforge.com/minecraft/mc-mods/guijs/files/7894604).

`kubejs/client_scripts/guijs_screen.js`

First [register the screen](register.md) and restart Minecraft.

## Syntax

`GUIEvents.createUI(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:orchard'` | Identifier shared with the code that opens this interface. |
| `callback` | `event => { … }` | Runs when `GUIEvents.createUI` fires. |

`event.label(text, x, y)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Harvest'` | Text to display. |
| `x` | `12` | X coordinate. |
| `y` | `20` | Y coordinate. |

`event.button(text, x, y, width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Apples'` | Text to display. |
| `x` | `12` | X coordinate. |
| `y` | `44` | Y coordinate. |
| `width` | `80` | Horizontal size of the area. |
| `height` | `20` | Vertical size of the area. |

`GUIEvents.createUI(id, callback)` builds the registered screen. Use `event.label(text, x, y)` for the caption and `event.button(text, x, y, width, height)` for the button. The example only lays out the controls.

## Example

```javascript
// Pick the screen ID and define its content.
GUIEvents.createUI('example:orchard', event => {
	// Display Orchard as the screen title.
	event.setTitle('Orchard')
	// Place the label at x 12 and y 20.
	event.label('Harvest', 12, 20)
	// Give the button text, x and y position, width and height.
	event.button('Apples', 12, 44, 80, 20)
	console.info('Built ' + event.title + '/' + event.labels.size() + '/' + event.buttons.size())
})
```

## What it does

Call `GuiJS.open('example:orchard')` in a client script after joining a world. The test built one label and one button and closed the screen with `GuiJS.close()`.

## Recognize an inventory screen

Neither form of `GUIEvents.createInventoryUI` fired when the player inventory or a chest opened.

At a client tick, check `Client.screen` against `InventoryScreen` or `ContainerScreen` with `instanceof`. The player inventory and a chest were distinguishable. This detects screens without creating a custom inventory.
