---
title: Compare tool material damage bonuses
topic_id: core.server.compare-damage-bonuses
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-damage-bonuses.example
section: Server scripts
related:
  - core.server.util-material-drops
  - core.server.util-material-durability
  - core.server.util-tier-set-speed
  - core.server.util-tier-set-repair
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`m.toToolMaterial()` Save the material with a 3.25 bonus.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the editable tool material.
	const Material = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
	// Load the editable tool tier.
	const Tier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
	// Start from vanilla iron.
	const base = Java.loadClass('net.minecraft.world.item.ToolMaterial').IRON
	// Copy the material.
	const m = new Material(base)
	// Create a separate tier.
	const t = new Tier(base)
	m.attackDamageBonus = 3.25
	t.attackDamageBonus = -0.5
	// Save the material with a 3.25 bonus.
	const a = m.toToolMaterial()
	// Build the tier with a negative bonus.
	const b = t.build()
	console.info('RESULT toolbonus.bonus ' + [m.attackDamageBonus,a.attackDamageBonus(),t.attackDamageBonus,b.attackDamageBonus(),base.attackDamageBonus()].join('/'))
	m.attackDamageBonus = 0
	t.attackDamageBonus = 1
	console.info('RESULT toolbonus.snapshot ' + [a.attackDamageBonus(),b.attackDamageBonus(),m.attackDamageBonus,t.attackDamageBonus].join('/'))
})
```

## What it does

The saved values remain 3.25 and -0.5 after the second edit. Vanilla iron keeps its bonus of 2. These are material values. Final damage depends on the equipped tool and its attributes.
