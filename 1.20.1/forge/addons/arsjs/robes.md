---
title: "Register a chestplate with Ars Nouveau"
topic_id: addon.arsjs.robes
kind: guide
addon_id: arsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.arsjs.robes.example1
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

`kubejs/startup_scripts/arsjs_robes.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'scribe_robes'` | The registry name for the new entry. |
| `type` | `'ars_nouveau:chestplate'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use scribe_robes as the item ID and ars_nouveau:chestplate as the builder type.
	event.create('scribe_robes', 'ars_nouveau:chestplate')
})
```

## What it does

The chestplate builder registered `kubejs:scribe_robes`. The check covers the item ID only.
