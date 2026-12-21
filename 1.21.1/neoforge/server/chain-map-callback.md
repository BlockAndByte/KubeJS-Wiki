---
title: "Run a callback after adding a data map entry"
topic_id: core.server.chain-map-callback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chain-map-callback.example1
---

Save this in `kubejs/server_scripts/chain-map-callback.js`. Restart Minecraft and open a world.

## Syntax

`map.andThen(callback)`

The callback receives the same item ID and fuel value as the map. Call `accept(id, fuel)` on the returned consumer to perform both steps.

## Example

```javascript
// Update the fuel map after mods supply their entries.
ServerEvents.generateData('after_mods', event => {
	// Load the fuel map, burn-time value and identifier types.
	const Maps = Java.loadClass('net.neoforged.neoforge.registries.datamaps.builtin.NeoForgeDataMaps')
	// A FurnaceFuel stores a duration in ticks.
	const Fuel = Java.loadClass('net.neoforged.neoforge.registries.datamaps.builtin.FurnaceFuel')
	// ResourceLocation turns the item name into a typed identifier.
	const Id = Java.loadClass('net.minecraft.resources.ResourceLocation')
	// Select the furnace fuel map and supply its editing callback.
	event.dataMap(Maps.FURNACE_FUELS, map => {
		// Log the item ID and fuel value after the map accepts them.
		const record = map.andThen((id, fuel) => {
			console.info(String(id) + ' burns for ' + fuel.burnTime() + ' ticks')
		})
		// Pass the typed stick ID and a burn time of 240 ticks.
		record.accept(Id.parse('minecraft:stick'), new Fuel(240))
	})
})
```

## What it does

The stick burns for 240 ticks. The second step writes `minecraft:stick burns for 240 ticks` to the server log when the data map is generated.

Use `Id.parse` to pass a `ResourceLocation` to the combined consumer. A plain string failed the conversion in this call.
