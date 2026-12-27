---
title: Run a command from a ring
topic_id: addon.kubecurios.kubecurios-active
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-active.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use a ring slot configured for KubeCurios. Activate this ring to give the wearer a scoreboard tag.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).onActiveCommand(command, cooldownTicks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:signal_ring'` | Registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `command` | `'tag @s add signal_ring_active'` | Command to run. |
| `cooldownTicks` | `40` | Minimum interval between command activations in ticks. |

`.onActiveCommand(command, cooldownTicks)` runs the tag command with a 40-tick cooldown.

## Example

```javascript
// Register a ring with an active command.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Give the wearer a tag and set a 40 tick cooldown.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:signal_ring', 'kubecurios:curio')
		.slot('ring')
		// Command, cooldown ticks.
		.onActiveCommand('tag @s add signal_ring_active', 40)
})
```

## What it does

The command added `signal_ring_active` to the wearer. After the tag was removed, an immediate second activation did not add it back. The cooldown was 40 ticks. With the ring equipped, pressing **V** again after 55 ticks restored the tag.
