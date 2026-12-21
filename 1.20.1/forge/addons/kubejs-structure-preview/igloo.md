---
title: "Preview an igloo"
topic_id: addon.kubejs-structure-preview.igloo
kind: guide
addon_id: kubejs-structure-preview
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-structure-preview.igloo.example1
---

Requires [KubeJS Structure Preview 1.0.0](https://modrinth.com/mod/kubejs_structure_preview/version/snT5G9ek).

`kubejs/client_scripts/kubejs-structure-preview_igloo.js`

## Syntax

`StructurePreview.show(id, x, y, z, rotation, opacity)` places the igloo preview at `(0, 80, 0)`, rotated 90 degrees clockwise with 70% opacity.

## Example

```javascript
// Place a temporary igloo preview after the player joins.
ClientEvents.loggedIn(event => {
	// Wait 40 ticks and then request the structure.
	Client.scheduleInTicks(40, () => {
		// Select the igloo roof, x, y, z, rotation and opacity.
		StructurePreview.show('minecraft:igloo/top', 0, 80, 0, 'clockwise_90', 0.7)
	})
})
```

## What it does

The client loads the igloo structure after a 40-tick delay. The renderer reported 114 blocks at the requested position with opacity 0.7. StructurePreview.moveTo moved the preview and StructurePreview.hide deactivated it.
