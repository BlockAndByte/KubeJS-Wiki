---
title: "Register a hatchet"
topic_id: addon.garnished-kubejs.hatchet
kind: guide
addon_id: garnished-kubejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.garnished-kubejs.hatchet.example1
---

Requires [Garnished KubeJS 0.2.2-neoforged](https://modrinth.com/mod/garnished-kubejs/version/dd9cSCss).

`kubejs/startup_scripts/garnished-kubejs_hatchet.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'wood_hatchet'` | The registry name for the new entry. |
| `type` | `'garnished:hatchet'` | Selects the builder type. |

## Example

```javascript
// Add a hatchet to the item registry.
StartupEvents.registry('item', event => {
	// Use wood_hatchet for the ID and garnished:hatchet as the builder type.
	event.create('wood_hatchet', 'garnished:hatchet')
})
```

## What it does

The client recognized `kubejs:wood_hatchet` after startup.
