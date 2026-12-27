---
title: Assign and validate the ring slot
topic_id: addon.kubecurios.assign-and-validate-the-ring-slot
kind: guide
addon_id: kubecurios
folders:
  - server_scripts
examples:
  - addon.kubecurios.assign-and-validate-the-ring-slot.example
section: Addons
---

Put this example in `kubejs/server_scripts/` alongside the [startup item](register-a-ring-item.md). It sets the whitelist validator and assigns the ring slot to players.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.json(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'curios:curios/slots/ring'` | Resource identifier that determines where the JSON is written. |
| `data` | `{ order: 160, icon: 'curios:slot/empty_ring_slot', validators: ['kubecurios:whitelist'] }` | JSON contents of the resource. |

The first `event.json` defines the ring slot and its validator. The second assigns that slot to players.

`event.json('curios:curios/slots/ring', { order: 160, icon: 'curios:slot/empty_ring_slot', validators: ['kubecurios:whitelist'] })` ID, data.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('curios:curios/slots/ring', {
		order: 160,
		icon: 'curios:slot/empty_ring_slot',
		validators: ['kubecurios:whitelist']
	})
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:curios/entities/audit_player_ring', {
		entities: ['minecraft:player'],
		slots: ['ring']
	})
})
```

## What it does

The player slot lookup returns the ring slot. The validator accepts the scripted ring and rejects a stick. The administrative `/curios replace` command could still put a stick in the slot. Use normal inventory interaction when testing the validator. Adding `.attribute('minecraft:armor', 2, 'add_value')` to the startup builder supplies a +2 armor modifier when Curios queries the item.
