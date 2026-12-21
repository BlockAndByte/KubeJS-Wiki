---
title: "Register a controller and ports"
topic_id: addon.machineryjs.ports
kind: guide
addon_id: machineryjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.machineryjs.ports.example1
---

Requires [MachineryJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/machineryjs/files/10209358).

`kubejs/startup_scripts/machineryjs_ports.js`

The example was checked with HPSLib 1.8.0 installed.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:controller'` | The registry name for the new entry. |
| `type` | `'machineryjs:controller'` | Selects the builder type. |

## Example

```javascript
// Create a controller and dedicated ports for three resources.
StartupEvents.registry('block', event => {
	// Register the controller ID with its MachineryJS builder.
	event.create('example:controller', 'machineryjs:controller')
	// Register the item input port ID with its MachineryJS builder.
	event.create('example:item_input_port', 'machineryjs:item_input_port')
	// Register the item output port ID with its MachineryJS builder.
	event.create('example:item_output_port', 'machineryjs:item_output_port')
	// Register the fluid input port ID with its MachineryJS builder.
	event.create('example:fluid_input_port', 'machineryjs:fluid_input_port')
	// Register the fluid output port ID with its MachineryJS builder.
	event.create('example:fluid_output_port', 'machineryjs:fluid_output_port')
	// Register the energy input port ID with its MachineryJS builder.
	event.create('example:energy_input_port', 'machineryjs:energy_input_port')
	// Register the energy output port ID with its MachineryJS builder.
	event.create('example:energy_output_port', 'machineryjs:energy_output_port')
})
```

## What it does

These seven blocks each store block entity data. The input and output ports cover items, fluids and energy. Registering the blocks does not assemble a machine.
