---
title: "Register a package item"
topic_id: addon.createjs.parcel
kind: guide
addon_id: createjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.createjs.parcel.example1
---

Requires [CreateJS 1.1.0](https://www.curseforge.com/minecraft/mc-mods/createjs/files/10268737).

`kubejs/startup_scripts/createjs_parcel.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'parcel'` | The registry name for the new entry. |
| `type` | `'create:package'` | Selects the builder type. |

## Example

```javascript
// Register a package item at startup.
StartupEvents.registry('item', event => {
	// Use parcel for the ID and create:package for the item type.
	event.create('parcel', 'create:package')
})
```

## What it does

The client recognizes `kubejs:parcel` as an item after startup with Create 6.0.8. The check covers registration only.
