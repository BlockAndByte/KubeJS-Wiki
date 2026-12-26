---
title: "List LootType options"
topic_id: addon.lootjs.list-loottype-options
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.list-loottype-options.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_list-loottype-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('com.almostreliable.lootjs.core.LootType')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `UNKNOWN`. The declared options in this build were `UNKNOWN`, `BLOCK`, `BLOCK_USE`, `CHEST`, `FISHING`, `ENTITY`, `EQUIPMENT`, `ARCHAEOLOGY`, `GIFT`, `VAULT`, `PIGLIN_BARTER`, `ADVANCEMENT_REWARD`, `ADVANCEMENT_ENTITY`, `ADVANCEMENT_LOCATION`, `COMMAND`, `SELECTOR`, `SHEARING`, `GENERIC`.
