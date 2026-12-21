---
title: "Register sanity boots"
topic_id: addon.kubejs-sanity.quiet-boots
kind: guide
addon_id: kubejs-sanity
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-sanity.quiet-boots.example1
---

Requires [KubeJS Sanity 1.2.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-sanity/files/7859038).

`kubejs/startup_scripts/kubejs-sanity_quiet-boots.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'quiet_boots'` | The registry name for the new entry. |
| `type` | `'sanity_boots'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use quiet_boots as the item ID and sanity_boots as the builder type.
	event.create('quiet_boots', 'sanity_boots')
})
```

## What it does

The client recognized `kubejs:quiet_boots` after startup. This check covers item registration.
