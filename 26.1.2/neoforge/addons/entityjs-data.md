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

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Give each cow its own set of starting values with EntityJS.

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Define data for individual cows
	event.modify('minecraft:cow', builder => {
		builder.defineSyncedData(mob => {
			mob.addSyncedData('string', 'note', 'fresh')
			mob.addSyncedData('int', 'points', 3)
			mob.addSyncedData('boolean', 'active', false)
		})
	})
})
```

## What it does

Each new cow starts with the note `fresh`, three points and an inactive flag. Changing these values on one cow leaves another cow’s values alone. This example covers server data only.
