---
title: "Set a priority for capability attachment"
topic_id: addon.eventjs.genericpriority
kind: guide
addon_id: eventjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.eventjs.genericpriority.example1
---

Requires [EventJS 1.4.0](https://modrinth.com/mod/eventjs/version/oKpBaHUI).

`kubejs/server_scripts/eventjs_genericpriority.js`

## Syntax

`NativeEvents.onGenericEvent(EntityType3, Priority3.HIGH, false, EventClass3, event => { … })`

`event.object.level.isClientSide()` Restrict the check to the server copy of each pig.

## Example

```javascript
// Limit the capability event to entities.
const EntityType3 = Java.loadClass('net.minecraft.world.entity.Entity')
// Read the Forge event priorities.
const Priority3 = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
// Load the event class.
const EventClass3 = Java.loadClass('net.minecraftforge.event.AttachCapabilitiesEvent')
// Pass the entity type, high priority, false to skip canceled events, the event class, then the callback.
NativeEvents.onGenericEvent(EntityType3, Priority3.HIGH, false, EventClass3, event => {
	// Restrict the check to the server copy of each pig.
	if (!event.object.level.isClientSide() && event.object.type === 'minecraft:pig') {
		console.info('genericpriority pig')
	}
})
```

## What it does

The high-priority listener logged the pig during capability attachment. Summoning a pig and a cow produced exactly one pig message with the server-side check. This confirms delivery at the selected priority. Relative ordering was not measured.
