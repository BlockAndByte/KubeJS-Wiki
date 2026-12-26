---
title: "List Slots options"
topic_id: addon.modifyjs.list-slots-options
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.list-slots-options.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_list-slots-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('com.anningui.modifyjs.mod_adder.mek.util.UnitItemSlots$Slots')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `ALL`. The declared options in this build were `ALL`, `MEK_TOOL`, `MEK_SUIT_HELMET`, `MEK_SUIT_BODY`, `MEK_SUIT_PANTS`, `MEK_SUIT_BOOTS`.
