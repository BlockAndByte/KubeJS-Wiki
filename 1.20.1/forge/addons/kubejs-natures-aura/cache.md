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

`event.create(id, type).setMaxAura(capacity).texture(resource)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'spare_cache'` | The registry name for the new entry. |
| `type` | `'naturesaura:aura_cache'` | Selects the builder type. |
| `capacity` | `12000` | Limits how much aura the cache stores. |
| `resource` | `'naturesaura:item/aura_cache'` | Uses the existing aura cache texture. |

## Example

```javascript
// Register a new aura cache item.
StartupEvents.registry('item', event => {
	// Use spare_cache for the ID and naturesaura:aura_cache for the builder.
	event.create('spare_cache', 'naturesaura:aura_cache')
		.setMaxAura(12000)
		.texture('naturesaura:item/aura_cache')
})
```

## What it does

The cache accepted 12,000 of the 20,000 aura offered. Draining 450 left 11,550. Without `.setMaxAura(12000)` the item registered but stored zero.

For a smaller cache, use `.setMaxAura(4000)`. The same test left 3,550 after draining. On a fresh empty stack, `AuraItem.getMaxAura(stack)` reported zero for both sizes. Check the stored amount after filling the cache.
