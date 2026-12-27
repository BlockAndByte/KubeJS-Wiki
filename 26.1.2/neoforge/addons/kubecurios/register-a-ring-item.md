---
title: Register a ring item
topic_id: addon.kubecurios.register-a-ring-item
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.overview.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_ring'` | The registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:audit_ring with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_ring', 'kubecurios:curio').slot('ring')
})
```

## What it does

Registers a scripted Curios item with a ring slot declaration. The item appeared in the player inventory on KubeJS 8.0.8. For an icon and armor bonus, extend the chain after `.slot('ring')` with `.attribute('minecraft:armor', 2, 'add_value').texture('minecraft:item/diamond')`. Equipping this variant raised armor from 0 to 2.

Next, [assign the ring slot to players](assign-and-validate-the-ring-slot.md).

In a separate inventory check, a scripted ring with an emerald texture appeared once in the Curios panel beside the player. After a server reload the panel opened without accessory slots. A fresh launch showed the slots again. If your slots disappear, check them after restarting before changing your script.
