---
title: "Register leggings with Ars Nouveau"
topic_id: addon.arsjs.leggings
kind: guide
addon_id: arsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.arsjs.leggings.example1
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

`kubejs/startup_scripts/arsjs_leggings.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'scribe_leggings'` | The registry name for the new entry. |
| `type` | `'ars_nouveau:leggings'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use scribe_leggings as the item ID and ars_nouveau:leggings as the builder type.
	event.create('scribe_leggings', 'ars_nouveau:leggings')
})
```

## What it does

The leggings builder registered `kubejs:scribe_leggings`. The check covers the item ID only.
