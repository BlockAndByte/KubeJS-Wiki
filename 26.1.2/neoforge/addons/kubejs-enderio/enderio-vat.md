---
title: Set a vat reagent value
topic_id: addon.kubejs-enderio.enderio-vat
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-vat.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Change how Ender IO scores a fire charge in the explosives reagent group.

## Syntax

`event.add(item, group, value)` Pass the reagent ID, an item tag for the group and its numeric value.

## Example

```javascript
// Edit the reagent data when Ender IO loads its vat settings.
EnderIOEvents.vatReagents(event => {
	// Use the existing explosives item tag.
	const registries = Java.loadClass('net.minecraft.core.registries.Registries')
	// Create a typed item tag for the reagent group.
	const tags = Java.loadClass('net.minecraft.tags.TagKey')
	// Pair the item registry with the explosives tag ID.
	// tags.create: registry, resource ID. ID.of: resource name, default to kubejs (true) or minecraft (false).
	const explosives = tags.create(registries.ITEM, ID.of('enderio:explosives', false))
	// Set the fire charge value to three quarters.
	// Item, group tag, modifier.
	event.add('minecraft:fire_charge', explosives, 0.75)
	console.info('Updated fire charge reagent')
})
```

## What it does

The vat data map returned 0.75 for a fire charge in the explosives group. A firework rocket kept its own value.
