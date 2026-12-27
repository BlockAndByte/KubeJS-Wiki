---
title: Grant resistance when hurt
topic_id: addon.kubecurios.kubecurios-resistance
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-resistance.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).resistanceOnHurt(durationTicks, cooldownTicks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:ring_five'` | Registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `durationTicks` | `60` | Length of time in ticks. |
| `cooldownTicks` | `16` | Minimum delay in ticks before the resistance effect can trigger again. |

`.resistanceOnHurt(durationTicks, cooldownTicks)` grants 60 ticks of Resistance and sets a 16-tick trigger cooldown.

## Example

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Grant resistance when hurt
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:ring_five', 'kubecurios:curio')
		.slot('ring')
		// Duration ticks, cooldown ticks.
		.resistanceOnHurt(60, 16)
})
```

## What it does

A hit from a zombie granted the wearer Resistance for 60 ticks. The effect had 59 ticks remaining at the next check. A mob attack attributed to a pig also worked. Generic damage without an attacker gave no effect in either test. The second argument sets a separate 16-tick cooldown for the trigger.
