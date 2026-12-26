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

`kubejs/server_scripts/list-event-names.js`

## Syntax

`Object.keys(group).sort().join(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `group` | `x` | Group whose entries are inspected. |
| `value` | `','` | Separator between adjacent entries. |

`Object.keys(group).sort()` lists the names in alphabetical order.

## Example

```javascript
// List event names in a group.
ServerEvents.loaded(event => {
	// Sort the available event names.
	const names = x => Object.keys(x).sort().join(',')
	console.info('BlockEvents ' + [names(BlockEvents)].join('/'))
	console.info('EntityEvents ' + [names(EntityEvents)].join('/'))
	console.info('ItemEvents ' + [names(ItemEvents)].join('/'))
	console.info('LevelEvents ' + [names(LevelEvents)].join('/'))
	console.info('NetworkEvents ' + [names(NetworkEvents)].join('/'))
	console.info('PlayerEvents ' + [names(PlayerEvents)].join('/'))
	console.info('ServerEvents ' + [names(ServerEvents)].join('/'))
	console.info('WorldgenEvents ' + [names(WorldgenEvents)].join('/'))
})
```

## What it does

`Object.keys(ServerEvents).sort()` returned 19 names. The same approach listed the block, item, entity, level, player, network and world generation events. A name can appear in this list even when the event requires a different script folder.
