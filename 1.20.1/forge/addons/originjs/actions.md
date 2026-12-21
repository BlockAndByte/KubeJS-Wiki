---
title: "Inspect OriginJS action registries"
topic_id: addon.originjs.actions
kind: guide
addon_id: originjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.originjs.actions.example1
---

Requires [OriginJS 1.20.1-2.2](https://www.curseforge.com/minecraft/mc-mods/originjs/files/8031556).

`kubejs/server_scripts/originjs_actions.js`

## Syntax

Read `entries.size()` on each registry in `OriginjsRegisters` to count the available actions by type.

## Example

```javascript
// Inspect the action registries after the server starts.
ServerEvents.loaded(event => {
	// Load the OriginJS registry holder.
	const registries = Java.loadClass('org.xszb.originjs.register.OriginjsRegisters')
	console.info(registries.ENTITY_ACTIONS.entries.size())
	console.info(registries.ITEM_ACTIONS.entries.size())
	console.info(registries.BLOCK_ACTIONS.entries.size())
})
```

## What it does

The entity, item and block action registries each contained a registered entry with Origins and Caelus installed. The example prints their sizes.
