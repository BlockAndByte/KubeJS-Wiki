---
title: "List event names in a group"
topic_id: core.server.list-event-names
kind: guide
folders:
  - server_scripts
examples:
  - core.server.list-event-names.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/list-event-names.js`

```javascript
// List event names in a group.
ServerEvents.loaded(event => {
	const names = x => Object.keys(x).sort().join(',')
	console.info('CORE1201 BlockEvents ' + [names(BlockEvents)].join('/') + ' END')
	console.info('CORE1201 EntityEvents ' + [names(EntityEvents)].join('/') + ' END')
	console.info('CORE1201 ItemEvents ' + [names(ItemEvents)].join('/') + ' END')
	console.info('CORE1201 LevelEvents ' + [names(LevelEvents)].join('/') + ' END')
	console.info('CORE1201 NetworkEvents ' + [names(NetworkEvents)].join('/') + ' END')
	console.info('CORE1201 PlayerEvents ' + [names(PlayerEvents)].join('/') + ' END')
	console.info('CORE1201 ServerEvents ' + [names(ServerEvents)].join('/') + ' END')
	console.info('CORE1201 WorldgenEvents ' + [names(WorldgenEvents)].join('/') + ' END')
})
```

## What it does

`Object.keys(ServerEvents).sort()` returned 19 names. The same approach listed the block, item, entity, level, player, network and world generation events. A name can appear in this list even when the event requires a different script folder.
