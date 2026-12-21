---
title: "Add an item to REI"
topic_id: core.client.rei-add
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rei-add.example1
---

Requires Roughly Enough Items 12.1.785 and Cloth Config 11.1.165. Disable JEI and REI Plugin Compatibilities for this setup.

Save this in `kubejs/client_scripts/rei-add.js`. Restart Minecraft.

## Syntax

`REIEvents.add(type, callback)` adds entries of the selected type. The example first removes the existing barrier from REI so the addition can be observed.

## Example

```javascript
// Select the item entry type and run its registration callback.
REIEvents.add('minecraft:item', event => {
	// Access the current REI entry registry.
	var reg = Java.loadClass('me.shedaniel.rei.api.client.registry.entry.EntryRegistry').getInstance()
	// Identify vanilla item entries.
	var type = Java.loadClass('me.shedaniel.rei.api.common.entry.type.VanillaEntryTypes').ITEM
	// Remove the existing barrier to make the addition observable.
	var cleared = reg.removeEntryIf(e => e.getType().equals(type) && e.getValue().id == 'minecraft:barrier')
	// Restore the barrier to the list.
	event.add('minecraft:barrier')
})
```

## What it does

The barrier is already listed in a normal test world. For a visible change this example removes its existing REI entry before adding it back. The entry was absent immediately after removal and present in both the registry and filtered list afterward.
