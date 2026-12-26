---
title: "Register a gaseous chemical"
topic_id: addon.kubejs-mekanism.register-a-gaseous-chemical
kind: guide
addon_id: kubejs-mekanism
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-mekanism.register-a-gaseous-chemical.example1
---

Requires [KubeJS Mekanism 2101.1.7-build.18](overview.md).

Save this in `kubejs/startup_scripts/kubejs-mekanism_register-a-gaseous-chemical.js`. Restart Minecraft.

## Syntax

`tint(rgb)` accepts a hexadecimal color. `radiation(value)` configures radioactivity. `fuel(ticks, density)` supplies fuel settings.

## Example

```javascript
// Register a Mekanism chemical with the startup callback.
StartupEvents.registry('mekanism:chemical', event => {
	// Define the gas and its appearance.
	event.create('kubejs:amber_gas')
		.texture('mekanism:chemical/hydrogen')
		.gaseous()
		.tint(0xffbb44)
		.radiation(0.25)
		// Supply the burn duration in ticks and energy density.
		.fuel(20, 100)
})
```

## What it does

The registered gas reported its tint, icon and radioactivity. This did not measure energy output in a generator.

## Issues

Set `texture()` before `tint()`. Changing the texture creates a fresh chemical builder. The reverse order left the tint white in a second registration.
