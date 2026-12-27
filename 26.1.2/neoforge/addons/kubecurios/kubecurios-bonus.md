---
title: Increase outgoing damage
topic_id: addon.kubecurios.kubecurios-bonus
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-bonus.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).damageBonusPercent(damageBonusPercent)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:power_ring'` | The registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `damageBonusPercent` | `50` | Percentage adjustment to the damage bonus. |

## Example

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Increase outgoing damage
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:power_ring', 'kubecurios:curio')
		.slot('ring')
		.damageBonusPercent(50)
})
```

## What it does

The ring increases outgoing damage by 50 percent. A hit that normally deals four points of damage deals six.
