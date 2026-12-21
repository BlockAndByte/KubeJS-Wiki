---
title: "Register boots with Ars Nouveau"
topic_id: addon.arsjs.boots
kind: guide
addon_id: arsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.arsjs.boots.example1
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

`kubejs/startup_scripts/arsjs_boots.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'scribe_boots'` | The registry name for the new entry. |
| `type` | `'ars_nouveau:boots'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use scribe_boots as the item ID and ars_nouveau:boots as the builder type.
	event.create('scribe_boots', 'ars_nouveau:boots')
})
```

## What it does

The boots builder registered `kubejs:scribe_boots`. The check covers the item ID only.
