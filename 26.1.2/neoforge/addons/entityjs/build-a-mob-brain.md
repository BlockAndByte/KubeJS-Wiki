---
title: Build a mob brain
topic_id: addon.entityjs.build-a-mob-brain
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.build-a-mob-brain.example
section: Addons
---

Put this example in `kubejs/server_scripts/`. The provider hook supplies the memory and sensor registrations for the replacement brain.

## Syntax

`EntityJSEvents.buildBrainProvider(type, callback)` registers memories and sensors. Use `EntityJSEvents.buildBrain(type, callback)` for the behavior. The idle activity takes a priority and a list of behaviors.

## Example

```javascript
// Handle EntityJSEvents.buildBrainProvider with the callback below.
// Type, configuration callback.
EntityJSEvents.buildBrainProvider('minecraft:pig', event => {
	// Load the MemoryModuleType Java class.
	const $Memory = Java.loadClass('net.minecraft.world.entity.ai.memory.MemoryModuleType')
	// Load the SensorType Java class.
	const $Sensor = Java.loadClass('net.minecraft.world.entity.ai.sensing.SensorType')
	// Add memory using the values below.
	event.addMemory($Memory.LOOK_TARGET)
	// Add memory using the values below.
	event.addMemory($Memory.NEAREST_LIVING_ENTITIES)
	// Add memory using the values below.
	event.addMemory($Memory.NEAREST_VISIBLE_LIVING_ENTITIES)
	// Add sensor using the values below.
	event.addSensor($Sensor.NEAREST_LIVING_ENTITIES)
})
// Handle EntityJSEvents.buildBrain with the callback below.
// Type, configuration callback.
EntityJSEvents.buildBrain('minecraft:pig', event => {
	// Idle activity using the values below.
	// event.idleActivity: priority, behaviors. doNothing: min time, max time.
	event.idleActivity(7, [event.behaviors.doNothing(20, 20)])
})
```

## What it does

The pig's brain registers the look-target memory and nearest-living-entities sensor and stores the idle behavior at priority 7. The behavior starts when the server selects the idle activity and ticks the brain.
