---
title: "Listen for entity capability attachment"
topic_id: addon.eventjs.capability
kind: guide
addon_id: eventjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.eventjs.capability.example1
---

Requires [EventJS 1.4.0](https://modrinth.com/mod/eventjs/version/oKpBaHUI).

`kubejs/server_scripts/eventjs_capability.js`

## Syntax

`NativeEvents.onGenericEvent(EntityType2, EventClass2, event => { … })`

`event.object.level.isClientSide()` Restrict the check to the server copy of each pig.

## Example

```javascript
// Limit the capability event to entities.
const EntityType2 = Java.loadClass('net.minecraft.world.entity.Entity')
// Load the event class.
const EventClass2 = Java.loadClass('net.minecraftforge.event.AttachCapabilitiesEvent')
// Pass the entity type, the event class, then the callback.
NativeEvents.onGenericEvent(EntityType2, EventClass2, event => {
	// Restrict the check to the server copy of each pig.
	if (!event.object.level.isClientSide() && event.object.type === 'minecraft:pig') {
		console.info('capability pig')
	}
})
```

## What it does

The listener logged the pig when Forge attached entity capabilities. Summoning a pig and a cow produced exactly one pig message with the server-side check.
