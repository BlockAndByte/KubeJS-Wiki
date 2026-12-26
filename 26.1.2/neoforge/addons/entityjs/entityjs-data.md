---
title: Define data for individual cows
topic_id: addon.entityjs.entityjs-data
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.entityjs-data.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Give each cow its own set of starting values with EntityJS.

## Syntax

`mob.addSyncedData(type, key, initialValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'string'` | Data type stored under the new key. |
| `key` | `'note'` | Name used to read or update the synchronized value. |
| `initialValue` | `'fresh'` | Starting value of the synchronized field. |

In `builder.defineSyncedData`, call `mob.addSyncedData(type, key, initialValue)` for each field. The example checks initial values on the server.

## Example

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Define data for individual cows
	// Select minecraft:cow and apply the changes in the callback.
	event.modify('minecraft:cow', builder => {
		builder.defineSyncedData(mob => {
			// Type, key, initial value.
			mob.addSyncedData('string', 'note', 'fresh')
			// Type, key, initial value.
			mob.addSyncedData('int', 'points', 3)
			// Type, key, initial value.
			mob.addSyncedData('boolean', 'active', false)
		})
	})
})
```

## What it does

Each new cow starts with the note `fresh`, three points and an inactive flag. Changing these values on one cow leaves another cow’s values alone. This example covers server data only.
