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

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`ExDeorumEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'mesh'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when `ExDeorumEvents.registry` fires. |

`event.create(id).material(material).binder(binder).noRecipe().texture(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:flint_mesh'` | Registry name for the new entry. |
| `material` | `'minecraft:flint'` | Material used to build the entry. |
| `binder` | `'minecraft:string'` | Binding material used by the recipe. |
| `texture` | `'minecraft:item/flint'` | Resource location of the texture. |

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

The mesh appeared in the item registry without an automatically generated recipe. Right-clicking an empty oak sieve with it put `kubejs:flint_mesh` in the sieve’s mesh slot.

## Issues

> With automatic recipe generation enabled, Minecraft 26.1.2 rejected the ingredient objects generated for the mesh. A separate shaped recipe with plain item IDs registered successfully.
