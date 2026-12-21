---
title: Register a golem arm
topic_id: addon.kubejs-thaumaturge.thaum-signal-arm
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - startup_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-signal-arm.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft to register a golem arm with melee and ranged callbacks.

## Syntax

`.rangedTiming(minTicks, maxTicks, range)` sets the timing bounds and range. Both attack callbacks receive the golem and target. The ranged callback also receives power.

## Example

```javascript
// Register a golem arm with a custom attack interval.
// Target the thaumaturge:golem_arm registry and use the callback to register entries.
StartupEvents.registry('thaumaturge:golem_arm', event => {
	// Set the ingredients, traits and callbacks for the arm.
	event.create('kubejs:signal_arm')
		.partName('Signal Arm')
		.partText('Reports golem attacks')
		.materialBase()
		.component('minecraft:iron_ingot')
		.traits(['thaumaturge:fighter', 'thaumaturge:ranged'])
		.onMeleeHit((golem, target) => console.info('Signal melee ' + target.type))
		.onRangedAttack((golem, target, power) => console.info('Signal ranged ' + power))
		// Min interval, max interval, range.
		.rangedTiming(12, 35, 9)
})
```

## What it does

The registered arm contains two components and two traits. Its ranged settings are 12 and 35 ticks with a range of nine. Calling the registered callbacks directly logged the target type and ranged power. Natural combat and rendering remain untested.
