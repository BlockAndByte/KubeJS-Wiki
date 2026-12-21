---
title: "Register an aura cache"
topic_id: addon.kubejs-natures-aura.cache
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-natures-aura.cache.example1
---

Requires [KubeJS Nature’s Aura 1.0.2](https://modrinth.com/mod/kubejs-natures-aura/version/2lP5cCFP).

`kubejs/startup_scripts/kubejs-natures-aura_cache.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'spare_cache'` | The registry name for the new entry. |
| `type` | `'naturesaura:aura_cache'` | Selects the builder type. |

## Example

```javascript
// Register a new aura cache item.
StartupEvents.registry('item', event => {
	// Use spare_cache for the ID and naturesaura:aura_cache for the builder.
	event.create('spare_cache', 'naturesaura:aura_cache')
})
```

## What it does

Registers `kubejs:spare_cache` on the integrated server. Storage capacity was not measured.
