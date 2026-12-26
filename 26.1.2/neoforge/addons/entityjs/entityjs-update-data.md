---
title: Update a mob’s synced value
topic_id: addon.entityjs.entityjs-update-data
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.entityjs-update-data.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use this helper to initialize a score once and increase it on each call.

## Syntax

`mob.addSyncedData(type, key, initialValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'int'` | Data type stored under the new key. |
| `key` | `'example_points'` | Name used to read or update the synchronized value. |
| `initialValue` | `0` | Starting value of the synchronized field. |

`mob.getSyncedData(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example_points'` | Name of the synchronized field to read. |

`mob.setSyncedData(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example_points'` | Name of the synchronized field to change. |
| `value` | `points + 1` | New contents of the synchronized field. |

Declare the field with `mob.addSyncedData(type, key, initialValue)`. Read it with `getSyncedData(key)` and update it with `setSyncedData(key, value)`. The example defines a helper. It runs when called with a mob.

## Example

```javascript
// Set a starting value for a new counter, then add one point.
function addMobPoint(mob) {
	// Type, key, initial value.
	mob.addSyncedData('int', 'example_points', 0)
	// Read the current score before changing it.
	const points = mob.getSyncedData('example_points')
	// Key, value.
	mob.setSyncedData('example_points', points + 1)
	return mob.getSyncedData('example_points')
}
```

## What it does

Calling the helper twice on one cow returned 1 and then 2. A second cow began at 1. Declaring an existing key with the same type kept its value. Changing the declared type replaced the value with the new default. In a separate singleplayer check, the client read a cow’s initial integer value of 3 and then its updated value of 9. It also received changes to a boolean, a string and a decimal, plus a new key added after tracking began. This checks delivery to the integrated client. It does not establish that the data survives a restart.
