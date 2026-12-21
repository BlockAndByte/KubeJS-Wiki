---
title: "Register a helmet with Ars Nouveau"
topic_id: addon.arsjs.hood
kind: guide
addon_id: arsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.arsjs.hood.example1
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

`kubejs/startup_scripts/arsjs_hood.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'scribe_hood'` | The registry name for the new entry. |
| `type` | `'ars_nouveau:helmet'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use scribe_hood as the item ID and ars_nouveau:helmet as the builder type.
	event.create('scribe_hood', 'ars_nouveau:helmet')
})
```

## What it does

The helmet builder registered `kubejs:scribe_hood`. The check covers the item ID only.
