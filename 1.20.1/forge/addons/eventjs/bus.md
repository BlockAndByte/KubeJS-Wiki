---
title: "Select the Forge bus for a join listener"
topic_id: addon.eventjs.bus
kind: guide
addon_id: eventjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.eventjs.bus.example1
---

Requires [EventJS 1.4.0](https://modrinth.com/mod/eventjs/version/oKpBaHUI).

`kubejs/server_scripts/eventjs_bus.js`

## Syntax

`NativeEvents.onEventTyped(Priority1.LOW, false, Bus1.FORGE, EventClass1, event => { … })`

`event.entity.level.isClientSide()` Restrict the check to the server copy of each pig.

## Example

```javascript
// Read the Forge event priorities.
const Priority1 = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
// Select the Forge event bus.
const Bus1 = Java.loadClass('zank.mods.eventjs.EventBusSelector')
// Load the event class.
const EventClass1 = Java.loadClass('net.minecraftforge.event.entity.EntityJoinLevelEvent')
// Pass low priority, false to skip canceled events, the Forge bus, the event class, then the callback.
NativeEvents.onEventTyped(Priority1.LOW, false, Bus1.FORGE, EventClass1, event => {
	// Restrict the check to the server copy of each pig.
	if (!event.entity.level.isClientSide() && event.entity.type === 'minecraft:pig') {
		console.info('bus pig')
	}
})
```

## What it does

The listener on the Forge bus logged the pig entering the level at low priority. Summoning a pig and a cow produced exactly one pig message with the server-side check. This confirms delivery at the selected priority. Relative ordering was not measured.
