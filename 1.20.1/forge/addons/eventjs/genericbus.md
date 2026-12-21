---
title: "Select the bus for capability attachment"
topic_id: addon.eventjs.genericbus
kind: guide
addon_id: eventjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.eventjs.genericbus.example1
---

Requires [EventJS 1.4.0](https://modrinth.com/mod/eventjs/version/oKpBaHUI).

`kubejs/server_scripts/eventjs_genericbus.js`

## Syntax

`NativeEvents.onGenericEventTyped(EntityType4, Priority4.LOW, false, Bus4.FORGE, EventClass4, event => { … })`

`event.object.level.isClientSide()` Restrict the check to the server copy of each pig.

## Example

```javascript
// Limit the capability event to entities.
const EntityType4 = Java.loadClass('net.minecraft.world.entity.Entity')
// Read the Forge event priorities.
const Priority4 = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
// Select the Forge event bus.
const Bus4 = Java.loadClass('zank.mods.eventjs.EventBusSelector')
// Load the event class.
const EventClass4 = Java.loadClass('net.minecraftforge.event.AttachCapabilitiesEvent')
// Pass the entity type, low priority, false to skip canceled events, the Forge bus, the event class, then the callback.
NativeEvents.onGenericEventTyped(EntityType4, Priority4.LOW, false, Bus4.FORGE, EventClass4, event => {
	// Restrict the check to the server copy of each pig.
	if (!event.object.level.isClientSide() && event.object.type === 'minecraft:pig') {
		console.info('genericbus pig')
	}
})
```

## What it does

The low-priority listener on the Forge bus logged the pig during capability attachment. Summoning a pig and a cow produced exactly one pig message with the server-side check. This confirms delivery at the selected priority. Relative ordering was not measured.
