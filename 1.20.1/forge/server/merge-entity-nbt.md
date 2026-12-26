---
title: "Merge a name into entity NBT"
topic_id: core.server.merge-entity-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.merge-entity-nbt.example1
---

Save this in `kubejs/server_scripts/merge-entity-nbt.js`. Start the server.

## Syntax

`event.entity.mergeNbt(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ CustomName: '"Truffles"', CustomNameVisible: 1 }` | NBT fields to merge with the existing contents. |

Supply the name as JSON text and enable its visibility. The listener skips pigs that already have a name.

## Example

```javascript
// Name newly spawned pigs that have no custom name.
EntityEvents.spawned('minecraft:pig', event => {
	if (event.entity.customName != null) return

	// Keep the existing entity data and add a visible name.
	event.entity.mergeNbt({
		CustomName: '"Truffles"',
		CustomNameVisible: 1
	})
})
```

## What it does

A pig spawned without a custom name received the name Truffles with visibility enabled and kept its existing silent flag. A cow received no name. The name uses a JSON string inside the NBT string. The outer single quotes belong to JavaScript. Reading `entity.nbt` gives a snapshot. Editing it took effect only after assigning it back. Merging the name on a pig, an item frame and a dropped item preserved the UUID and persistent data. The same distinction applies to a connected player. Changing `Silent` in a copy of `player.nbt` had no effect until the copy was assigned back. `player.mergeNbt` restored the flag and returned the player with the same UUID. The client and server were checked separately. This does not establish synchronization between them.
