---
title: "Store aura in a cache"
topic_id: addon.kubejs-natures-aura.store-aura-in-a-cache
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-natures-aura.store-aura-in-a-cache.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/server_scripts/kubejs-natures-aura_store-aura-in-a-cache.js`. Restart Minecraft.

## Syntax

`AuraItem.storeAura(stack, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `cache` | Item stack to use. |
| `amount` | `500` | Aura offered for storage. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

`AuraItem.drainAura(stack, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `cache` | Item stack to use. |
| `amount` | `200` | Amount of aura requested. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

`storeAura(stack, amount, simulate)` adds aura. `drainAura(stack, amount, simulate)` removes it. Use `true` for a dry run.

## Example

```javascript
// Charge a temporary aura cache.
ServerEvents.loaded(event => {
	// Create an empty cache.
	const cache = Item.of('naturesaura:aura_cache')
	// Add 500 aura to the cache with simulation disabled.
	AuraItem.storeAura(cache, 500, false)
	// Drain 200 aura from the same cache with simulation disabled.
	AuraItem.drainAura(cache, 200, false)
	console.info('Stored aura: ' + AuraItem.getStoredAura(cache))
})
```

## What it does

The cache held 300 aura after both changes. Simulated calls left the stored amount alone.
