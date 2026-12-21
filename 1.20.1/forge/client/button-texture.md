---
title: "Identify the recipe book button texture"
topic_id: core.client.button-texture
kind: guide
folders:
  - client_scripts
examples:
  - core.client.button-texture.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/button-texture.js`

## Syntax

`child.kjs$getButtonTexture()`

Inspect inventory buttons with an exposed texture getter. Use `getButtonTexture()` where available. The script toggles debug information and opens and closes the inventory.

## Example

```javascript
// Identify the recipe book button texture.
let ticks = 0
// Find the inventory button textures after opening the screen.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) Client.options.renderDebug = true
	if (ticks === 60) {
		Client.options.renderDebug = false
		var Screen = Java.loadClass(
			'net.minecraft.client.gui.screens.inventory.InventoryScreen'
		)
		Client.setScreen(new Screen(Client.player))
	}
	if (ticks === 75) {
		var textures = []
		Client.screen.children().forEach(child => {
			if (typeof child.kjs$getButtonTexture === 'function')
				textures.push(String(child.kjs$getButtonTexture()))
			else if (typeof child.getButtonTexture === 'function')
				textures.push(String(child.getButtonTexture()))
		})
		console.info('button ' + textures.join(','))
		Client.setScreen(null)
	}
})
```

## What it does

Inspecting the image buttons on the player's inventory screen returned the resource ID `minecraft:textures/gui/recipe_button.png` for the recipe button.
