---
title: Add armor and toughness to a ring
topic_id: addon.kubecurios.kubecurios-armor
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-armor.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).armor(armor).armorToughness(armorToughness)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:guard_ring'` | The registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `armor` | `4` | Armor points provided by the item. |
| `armorToughness` | `1.5` | Toughness supplied while the accessory is equipped. |

## Example

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Add armor and toughness to a ring
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:guard_ring', 'kubecurios:curio')
		.slot('ring')
		.armor(4)
		.armorToughness(1.5)
})
```

## What it does

The ring provides four armor points and 1.5 armor toughness as additive modifiers.
