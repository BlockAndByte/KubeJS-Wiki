---
title: "Change a synced value on an entity"
topic_id: addon.entityjs.change-a-synced-value-on-an-entity
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.change-a-synced-value-on-an-entity.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_change-a-synced-value-on-an-entity.js`. Restart Minecraft.

## Syntax

`pig.addSyncedData(type, key, initialValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'string'` | Data type stored under the new key. |
| `key` | `'stage'` | Name used to read or update the synchronized value. |
| `initialValue` | `'ready'` | Starting value of the synchronized field. |

`pig.setSyncedData(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'stage'` | Name of the synchronized field to change. |
| `value` | `'finished'` | New contents of the synchronized field. |

`addSyncedData(type, key, initialValue)` defines the value. `setSyncedData(key, value)` updates it on the same entity.

## Example

```javascript
// Check a text value on a temporary pig when the server loads.
ServerEvents.loaded(event => {
	// Create a pig without spawning it in the world.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Supply the serializer, data key and initial value.
	pig.addSyncedData('string', 'stage', 'ready')
	// Replace the value stored under this key.
	pig.setSyncedData('stage', 'finished')
	console.info('Stage: ' + pig.getSyncedData('stage'))
})
```

## What it does

The server read `ready` before the update and `finished` afterward. This check used an unspawned pig and did not verify delivery to another client.
