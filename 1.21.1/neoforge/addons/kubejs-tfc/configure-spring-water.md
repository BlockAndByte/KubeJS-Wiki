---
title: "Configure spring water"
topic_id: addon.kubejs-tfc.configure-spring-water
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.configure-spring-water.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_configure-spring-water.js`. Restart Minecraft.

## Syntax

`pool.healingAmount(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `2` | Health points restored. |

`pool.bubbleParticle(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:bubble'` | Identifies the entry. |

`pool.steamParticle(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:cloud'` | Identifies the entry. |

`healingAmount(amount)` sets the healing value. `bubbleParticle(id)` and `steamParticle(id)` accept particle IDs.

## Example

```javascript
// Register spring water with two particle settings.
StartupEvents.registry('fluid', event => {
	// Supply the fluid ID and spring builder.
	const pool = event.create('kubejs:warm_pool', 'tfc:spring')
	pool.healingAmount(2)
	pool.bubbleParticle('minecraft:bubble')
	pool.steamParticle('minecraft:cloud')
})
```

## What it does

Two spring fluids registered with distinct IDs. The second used particle suppliers. This check covers registration only. Healing and visible effects remain unverified.
