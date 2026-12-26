---
title: Edit a hive upgrade list
topic_id: addon.productivebeesjs.productivebees-upgrades-handler
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-upgrades-handler.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Add a diamond to the valid upgrade list for a vanilla beehive event.

## Syntax

`event.add(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:diamond'` | Item identifier to register. |

Check `event.blockId` and use `event.add(itemId)` to add an entry to `event.validUpgradeIds`.

## Example

```javascript
// Add a diamond to the valid upgrade list for a vanilla beehive event.
ProductiveBeesEvents.validUpgrades(event => {
	if (event.blockId !== 'minecraft:beehive') return
	// Add the item ID to the event list.
	event.add('minecraft:diamond')
	console.info('Diamond listed ' + event.validUpgradeIds.contains('minecraft:diamond'))
})
```

## What it does

The event list contained the diamond after manual dispatch. This does not give the diamond an upgrade effect or establish that vanilla hives trigger the event.
