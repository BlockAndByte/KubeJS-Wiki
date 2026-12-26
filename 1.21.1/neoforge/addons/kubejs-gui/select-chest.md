---
title: "Select a recipe chest with bedrock"
topic_id: addon.kubejs-gui.select-chest
kind: guide
addon_id: kubejs-gui
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-gui.select-chest.example1
---

Requires [KubeJS GUI Overhauled 2.0.1](overview.md).

Save this in `kubejs/server_scripts/kubejs-gui_select-chest.js`. Restart Minecraft.

## Syntax

`event.player.give(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `'minecraft:bedrock'` | Item given to the player on login. |

In an isolated creative test world, hold the bedrock in your main hand and use a normal chest. The login handler supplies one block each time a player joins.

## Example

```javascript
// Give the player the item used to select a recipe chest.
PlayerEvents.loggedIn(event => {
	// Hold this block in the main hand when using a chest.
	event.player.give('minecraft:bedrock')
})
```

## What it does

The test player held bedrock and used a chest. KubeJS GUI changed from having no selected chest to tracking one.
