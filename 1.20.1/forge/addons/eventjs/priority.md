---
title: "Set a priority for an entity join listener"
topic_id: addon.eventjs.priority
kind: guide
addon_id: eventjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.eventjs.priority.example1
---

Requires [EventJS 1.4.0](https://modrinth.com/mod/eventjs/version/oKpBaHUI).

`kubejs/server_scripts/eventjs_priority.js`

## What it does

The high-priority listener logged the pig entering the level. With all five listener examples installed, `NativeEvents.handlerCount` returned five. Looking up `NativeEvents.type` with `SidedNativeEvents.byType` returned the same server event object. Summoning a pig and a cow produced exactly one pig message with the server-side check. This confirms delivery at the selected priority. Relative ordering was not measured.

```javascript
// Read the Forge event priorities.
const Priority0 = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
// Load the event class.
const EventClass0 = Java.loadClass('net.minecraftforge.event.entity.EntityJoinLevelEvent')
// Pass high priority, false to skip canceled events, the event class, then the callback.
NativeEvents.onEvent(Priority0.HIGH, false, EventClass0, event => {
	// Restrict the check to the server copy of each pig.
	if (!event.entity.level.isClientSide() && event.entity.type === 'minecraft:pig') {
		console.info('CORE1201 priority pig END')
	}
})
```
