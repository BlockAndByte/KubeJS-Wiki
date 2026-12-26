---
title: "List Operation options"
topic_id: addon.kubejs-curios.list-operation-options
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.list-operation-options.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_list-operation-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('net.zhaiji.kubejscurios.kubejs.CurioSlotBuilder$Operation')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `SET`. The declared options in this build were `SET`, `ADD`, `REMOVE`.
