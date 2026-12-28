---
title: "Inspect a chest selection flag"
topic_id: addon.kubejs-gui.inspect-a-chest-selection-flag
kind: guide
addon_id: kubejs-gui
section: Advanced Hackery
folders:
  - server_scripts
examples:
  - addon.kubejs-gui.inspect-a-chest-selection-flag.example1
---

Requires [KubeJS GUI Overhauled 2.0.1](overview.md).

Save this in `kubejs/server_scripts/kubejs-gui_inspect-a-chest-selection-flag.js`. Restart Minecraft.

## Syntax

`event.block.entity.streetskubegui$isTagged()`

`streetskubegui$isTagged()` reads an internal field on a chest block entity. This is specific to the tested build.

## Example

```javascript
// Read the editor flag when a player uses a chest.
BlockEvents.rightClicked('minecraft:chest', event => {
	// Read the internal flag from this chest's block entity.
	let tagged = event.block.entity.streetskubegui$isTagged()
	console.info('Chest selected: ' + tagged)
})
```

## What it does

A fresh chest reported false. Changing the internal flag to true and back produced the expected values. Use the bedrock interaction to select a chest in normal play.

The tested chest exposed no `isTagged()`, `getTagged()` or `tagged` shortcut. The flag belongs to the GUI editor and is separate from Minecraft block tags.
