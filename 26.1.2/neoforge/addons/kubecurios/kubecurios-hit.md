---
title: Read a hit from an equipped ring
topic_id: addon.kubecurios.kubecurios-hit
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-hit.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use a ring slot configured for KubeCurios. Equip the ring and hit a living target to log the attack.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`CurioScripts.define(id, callbacks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:hit_log'` | Identifies the entry. |
| `callbacks` | <details class="argument-value"><summary>View object</summary><code>{&#10;  onHit(context) {&#10;    const wearerAttacked = context.attacker() === context.entity()&#10;    const target = context.target().type&#10;    console.info([wearerAttacked, target, context.damageSource(), context.damage()].join(' &#124; '))&#10;  }&#10;}</code></details> | Functions to run for the accessory’s supported events. |

`event.create(id, type).slot(slot).script(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:hit_ring'` | Registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `script.id` | `'kubejs:hit_log'` | Identifies the entry. |

`CurioScripts.define(id, callbacks)` registers the hit handler. Pass that same ID to `.script(id)` on the ring.

## Example

```javascript
// Read the wearer, target, damage source and amount on a hit.
// Script ID, event handlers.
CurioScripts.define('kubejs:hit_log', {
	onHit(context) {
		// Check whether the wearer made the attack.
		const wearerAttacked = context.attacker() === context.entity()
		// Read the target entity type.
		const target = context.target().type
		console.info([wearerAttacked, target, context.damageSource(), context.damage()].join(' | '))
	}
})

// Attach the hit callback to a ring.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Use the same script ID as the definition above.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:hit_ring', 'kubecurios:curio')
		.slot('ring')
		.script('kubejs:hit_log')
})
```

## What it does

The callback identified the wearer as the attacker, a cow as the target and a player attack as the damage source. The reported amount was 3.

## KubeCurios 1.4.1 and duplicate equipment

Chain `.slot('ring').slot('charm').distinctBySlot()` on the item builder to apply the effect once per slot type. With one ring and two charms of the same item, `onTick`, `onHit` and `onKill` each used charm 0 and ring 0. Charm 1 did not add another effect. `equipmentModifiers` supplied two armor from the ring and three from the charms. Removing the items returned armor from five to zero.

In a hit callback, `ctx.slot()` gives the slot name and `ctx.slotIndex()` gives the position. Use stack data to track the individual item.

| Write during the hit | Read on the same stack | Result |
| --- | --- | --- |
| `ctx.setInt('hits', 3)` | `ctx.getInt('hits', 0)` | 3 |
| `ctx.setDouble('level', 1.25)` | `ctx.getDouble('level', 0)` | 1.25 |
| `ctx.setString('label', ctx.slot())` | `ctx.getString('label', 'none')` | The matching slot name |
| `ctx.setBoolean('lit', true)` | `ctx.getBoolean('lit', false)` | `true` |

The kill callback read the slot label written during the hit. `ctx.setString('label', null)` removed it. The next read returned the supplied fallback. An empty key and a nonfinite double were rejected.

`ctx.replaceCurio('kubejs:blue_ring')` replaced the triggering ring. `ctx.consumeCurio()` emptied the triggering charm position. After either change, another write through the old context returned `false`. An unknown replacement ID also returned `false`.
