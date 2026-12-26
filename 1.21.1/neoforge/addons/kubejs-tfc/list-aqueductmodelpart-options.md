---
title: "List AqueductModelPart options"
topic_id: addon.kubejs-tfc.list-aqueductmodelpart-options
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.list-aqueductmodelpart-options.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_list-aqueductmodelpart-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('io.github.notenoughmail.kubejstfc.blocks.AqueductBlockBuilder$AqueductModelPart')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `BASE`. The declared options in this build were `BASE`, `NORTH`, `SOUTH`, `EAST`, `WEST`.
