---
title: "Register a ModifyJS helmet module"
topic_id: addon.modifyjs.register-a-modifyjs-helmet-module
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.modifyjs.register-a-modifyjs-helmet-module.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/startup_scripts/modifyjs_register-a-modifyjs-helmet-module.js`. Restart Minecraft.

## Syntax

`event.create(id, type).setModuleData(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:lamp_unit'` | Registry name for the new entry. |
| `type` | `'modifyjs:mek_unit'` | Selects the builder type. |
| `callback` | `module => { … }` | Defines the data stored on this module. |

Requires **Mekanism 10.7.8.70**. `setModuleData(callback)` configures a Mekanism module. `slot` selects the equipment type and `maxStackSize` caps the installed count.

## Example

```javascript
// Define a module unit for a MekaSuit helmet.
StartupEvents.registry('item', event => {
	// Supply the new item ID and the ModifyJS unit type.
	event.create('kubejs:lamp_unit', 'modifyjs:mek_unit')
		.setModuleData(module => {
			module.slot('mek_suit_helmet')
				.maxStackSize(2)
				.exclusive(0)
				.handlesModeChange(true)
				.modeChangeDisabledByDefault(false)
				.rendersHUD(true)
				.noDisable(false)
				.disabledByDefault(false)
		})
})
```

## What it does

The module registered with an installation limit of two, the option to disable it and no exclusivity flags. The example adds no drawing or lighting behavior.

## Module callbacks on Mekanism 10.7.8.70

Installing one unit in an empty helmet called `onAdded` with the first-install flag set. Removing it called `onRemoved` with the last-unit flag set. Both callbacks received the helmet stack.

In separate direct calls, `changeMode` received the requested shift and display flag, `getModeScrollComponent` returned the configured text, and `addHUDStrings` passed a text component to its consumer. These checks did not test the on-screen display.

## Issues

> On Mekanism 10.7.20.86, this registration fails at startup because the item constructor has changed.
