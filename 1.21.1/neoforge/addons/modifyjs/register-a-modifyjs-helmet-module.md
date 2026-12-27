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

`event.create(id, type).maxStackSize(count).texture(resource).setModuleData(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:lamp_unit'` | Registry name for the new entry. |
| `type` | `'modifyjs:mek_unit'` | Selects the builder type. |
| `count` | `16` | Limits the inventory stack to 16 units. |
| `resource` | `'minecraft:item/redstone'` | Uses the vanilla redstone icon. |
| `callback` | `module => { … }` | Defines the data stored on this module. |

Requires **Mekanism 10.7.8.70**. `setModuleData(callback)` configures a Mekanism module. `slot` selects the equipment type and the inner `module.maxStackSize(2)` caps the installed count. Keep the outer `.maxStackSize(16)` on the item builder. Without it, the give command reported a limit of −100. With it, the inventory accepted two units in one stack and the item reported a stack limit of 16.

## Example

```javascript
// Define a module unit for a MekaSuit helmet.
StartupEvents.registry('item', event => {
	// Supply the new item ID and the ModifyJS unit type.
	event.create('kubejs:lamp_unit', 'modifyjs:mek_unit')
		.maxStackSize(16)
		.texture('minecraft:item/redstone')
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
