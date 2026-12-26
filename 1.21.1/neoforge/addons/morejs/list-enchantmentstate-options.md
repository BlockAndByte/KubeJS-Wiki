---
title: "List EnchantmentState options"
topic_id: addon.morejs.list-enchantmentstate-options
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.list-enchantmentstate-options.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_list-enchantmentstate-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('com.almostreliable.morejs.features.enchantment.EnchantmentState')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `IDLE`. The declared options in this build were `IDLE`, `STORE_ENCHANTMENTS`, `USE_STORED_ENCHANTMENTS`.
