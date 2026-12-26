---
title: "List ExtendedWeaponTierEnum options"
topic_id: addon.isskjs.list-extendedweapontierenum-options
kind: guide
addon_id: isskjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.isskjs.list-extendedweapontierenum-options.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/server_scripts/isskjs_list-extendedweapontierenum-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('com.squoshi.irons_spells_js.item.CustomMagicSwordItem$TierBuilder$ExtendedWeaponTierEnum')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `HELLRAZOR`. The declared options in this build were `HELLRAZOR`, `LEGIONNAIRE_FLAMBERGE`, `DECREPIT_FLAMBERGE`, `DECREPIT_SCYTHE`, `DREADSWORD`, `MISERY`, `METAL_MAGEHUNTER`, `CRYSTAL_MAGEHUNTER`, `SPELLBREAKER`, `TRUTHSEEKER`, `CLAYMORE`, `AMETHYST_RAPIER`.
