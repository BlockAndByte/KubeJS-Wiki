---
title: "Read and write Curios sync data"
topic_id: addon.kubejs-curios.read-and-write-curios-sync-data
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.read-and-write-curios-sync-data.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_read-and-write-curios-sync-data.js`. Restart Minecraft.

## Syntax

`CurioCapability.create().canSync(callback).writeSyncData(callback).readSyncData(callback).onEquipFromUse(callback).curioBreak(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `canSync.callback` | `() => { … }` | Decides whether this accessory’s data needs synchronization. |
| `writeSyncData.callback` | `(slot, stack) => { … }` | Writes the accessory data that should be synchronized. |
| `readSyncData.callback` | `(slot, data, stack) => { … }` | Applies the synchronized data to the accessory. |
| `onEquipFromUse.callback` | `slot => { … }` | Handles equipping the accessory by using it. |
| `curioBreak.callback` | `(slot, stack) => { … }` | Runs when the accessory breaks. |

`writeSyncData(callback)` supplies a tag for `readSyncData(callback)`. The global variables hold the last callback values on the side receiving them.

## Example

```javascript
// Attach synchronization and equipment callbacks to diamonds.
ItemEvents.modification(event => {
	// Select the item and supply its behavior.
	event.modify('minecraft:diamond', item => {
		// Record the slot and item whenever Curios requests a sync.
		const rules = CurioCapability.create()
			.canSync(() => true)
			// Read the slot and equipped item to build a tag.
			.writeSyncData((slot, stack) => NBT.compoundTag({item: stack.id}))
			// Receive the slot, transferred tag and local stack.
			.readSyncData((slot, data, stack) => {
				global.lastSync = slot.identifier() + ':' + data.getString('item')
			})
			.onEquipFromUse(slot => { global.lastUse = slot.identifier() })
			// Capture the slot and broken item.
			.curioBreak((slot, stack) => { global.lastBreak = stack.id })
		item.setCurioCapability(rules)
	})
})
```

## What it does

Passing the generated tag back into the reader produced `ring:minecraft:diamond`. Direct capability calls also recorded the use and break callbacks. This check did not exercise network delivery.
