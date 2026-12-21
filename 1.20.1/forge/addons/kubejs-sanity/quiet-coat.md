---
title: "Register a sanity chestplate"
topic_id: addon.kubejs-sanity.quiet-coat
kind: guide
addon_id: kubejs-sanity
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-sanity.quiet-coat.example1
---

Requires [KubeJS Sanity 1.2.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-sanity/files/7859038).

`kubejs/startup_scripts/kubejs-sanity_quiet-coat.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'quiet_coat'` | The registry name for the new entry. |
| `type` | `'sanity_chestplate'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use quiet_coat as the item ID and sanity_chestplate as the builder type.
	event.create('quiet_coat', 'sanity_chestplate')
})
```

## What it does

The client recognized `kubejs:quiet_coat` after startup. This check covers item registration.
