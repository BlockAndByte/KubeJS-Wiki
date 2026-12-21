---
title: Register a mesh without an automatic recipe
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-mesh
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - startup_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-mesh.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use the ExDeorumKJS mesh builder to register an item and leave its recipe to a separate script.

## Syntax

`ExDeorumEvents.registry('mesh', callback)` Set the material and binder on the builder. Use `.noRecipe()` to disable automatic recipe generation.

## Example

```javascript
// Register a new mesh after restarting Minecraft.
// Target the mesh registry and use the callback to register entries.
ExDeorumEvents.registry('mesh', event => {
	// Skip the automatic recipe for this mesh.
	event.create('kubejs:flint_mesh')
		.material('minecraft:flint')
		.binder('minecraft:string')
		.noRecipe()
		.texture('minecraft:item/flint')
})
```

## What it does

The mesh appeared in the item registry without an automatically generated recipe.

## Issues

> With automatic recipe generation enabled, Minecraft 26.1.2 rejected the ingredient objects generated for the mesh. A separate shaped recipe with plain item IDs registered successfully.
