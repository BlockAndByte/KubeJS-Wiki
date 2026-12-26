---
title: Open a KubeUI form and read the selection
check_scope: In-world form
topic_id: addon.kubeui.screens
kind: guide
custom_run: true
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
  - server_scripts
section: Addons
examples:
  - addon.kubeui.screens.example
---

Install KubeUI 0.4.0 on both sides. Save both files, restart Minecraft and the server, then run `/workshop` as a player.

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

## Syntax

`KubeUIRemoteScreens.register(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:workshop'` | The screen ID used when opening it from the server. |
| `callback` | `data => { … }` | Builds the screen from the supplied data. |

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'workshop'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when someone enters this command. The example requires a player. |

`KubeUIActions.openRemote(player, screen, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `screen` | `'example:workshop'` | Screen identifier shared by the server and client. |
| `data` | `{}` | Initial data passed to the remote screen. |

`KubeUIActions.openRemote(event.player, 'example:workshop', {})` Send the player a screen ID and an empty data object.

## Examples

```javascript
// Match the server’s screen ID and build the form when it arrives.
KubeUIRemoteScreens.register('example:workshop', data => {
	KubeUI.builder('Workshop')
		// Set the field ID, choices, initial material and change handler.
		.dropdown('material', ['Stone', 'Gold'], 'Stone', (ctx, value) => {})
		// Set the field ID, minimum, maximum, initial count and change handler.
		.number('amount', 1, 10, 3, (ctx, value) => {})
		// Set the button label and the action to run on click.
		.button('Apply', ctx => {
			console.info('Order: ' + ctx.getNumberValue('amount') + ' ' + ctx.getDropdownValue('material'))
			KubeUI.close()
		})
		.open()
})
```

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

```javascript
// Register /workshop and run this handler for each command.
ServerEvents.basicCommand('workshop', event => {
	if (!event.player) return
	// Send the player a screen ID and an empty data object.
	KubeUIActions.openRemote(event.player, 'example:workshop', {})
})
```

## What it does

Leave the defaults selected and click **Apply**. The client logs `Order: 3 Stone`. The form only records your selection. It does not grant items or save an order on the server.

## Client screens and settings

Add an element before calling `width` or `height`. These methods resize the most recent element. Calling either directly after `KubeUI.builder` raises an error.

For forms with editable fields, read the current values from the context. In a form with a row label, text field, toggle and slider, `onOpen` ran once and `KubeUI.close()` called `onClose` once.

## Read a form when a player clicks a button

The **Apply** handler ran once for a single click. Read the quantity with `getNumberValue('amount')` and the material with `getDropdownValue('material')`. The field IDs must match those used when building the form.

For a form that also includes a rating, use `getRatingValue`. In a separate form with a five-star control and a progress bar, a progress value of 3 out of 5 displayed as 60%.

## Issues

> In KubeUI 0.4.0, dragging the lower-right corner scrolled a form containing a text field, button and label. The field accepted focus, but the panel stayed at its minimum height of 30 with `resizable(30, 100)`. Other widgets intercepted input across the entire 8 × 8 handle. At the center, the scroll container received the click first. Calling the resize handler directly changed the height from 30 to 60 and back to 30. This finding applies to that layout.
