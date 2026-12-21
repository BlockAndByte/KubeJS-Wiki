---
title: Block healing spells on pigs
topic_id: addon.kubejs-thaumaturge.thaumaturge-heal-veto
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-heal-veto.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Cancel the healing effect when it targets a pig. Other targets keep their normal healing.

## Syntax

`events.SPELL_EFFECT(callback)`

Runs when `events.SPELL_EFFECT` fires.

`event.cancel()` Prevent healing for this target.

## Example

```javascript
// Select spell effects from KubeJS Thaumaturge.
const events = Java.loadClass('com.leclowndu93150.kubejs_thaumaturge.event.ThaumaturgeEvents')
// Check each target before applying the effect.
events.SPELL_EFFECT(event => {
	if (String(event.part) !== 'thaumaturge:heal') return
	// Block hits and misses can have no entity.
	const target = event.target.entity
	if (target && target.type === 'minecraft:pig') {
		// Prevent healing for this target.
		event.cancel()
	}
})
```

## What it does

A self-healing spell left an injured pig at its starting health. The same spell increased an injured cow’s health.
