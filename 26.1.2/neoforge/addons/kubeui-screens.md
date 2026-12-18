---
title: Build a form and save settings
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

**Folder** [`kubejs/client_scripts/`](../client/index.md)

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

**Folder** [`kubejs/server_scripts/`](../server/index.md)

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

In a client script, add an element before calling `width` or `height`. These methods size the element you just added. Calling them immediately after `KubeUI.builder` raised an error.

A form with a label in a row, text field, toggle and slider fired `onOpen` once. The context returned the updated text, toggle and slider values. Calling `KubeUI.close()` fired `onClose` once.

With `KubeUISettingsHub`, exporting a profile preserved its original value. After changing that value, importing the profile restored the saved setting. Registering and removing a HUD label, a bar and a sidebar texture also changed their respective entry counts from zero to one and back.

## Read a form when a player clicks a button

In the client test, the form displayed a material dropdown, quantity selector, five-star rating and progress bar. The bar showed 60% for 3 out of 5.

Clicking Apply once ran the handler once. The context’s `getDropdownValue`, `getNumberValue` and `getRatingValue` returned the selected material, quantity and rating respectively. A separate `KubeUISocialHub` check registered tabs in reverse order. The tab list sorted them by their numeric order.

## Issues

> In KubeUI 0.4.0, a form with a text field, button and label accepted text-field focus, but dragging the lower-right handle scrolled the content instead of resizing the panel. The test used `resizable(30, 100)`. The panel stayed at 30 units high. At every point on the 8 by 8 handle, the screen selected a different widget for input. Other layouts may behave differently.