---
title: "Register chemical and ME conduits"
topic_id: addon.kubejs-enderio.register-chemical-and-me-conduits
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.register-chemical-and-me-conduits.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_register-chemical-and-me-conduits.js`. Restart Minecraft.

## Syntax

`event.registerChemicalConduit(id, name, rate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'chemical_sample'` | Identifier for the new conduit type. |
| `name` | `'Sample Chemical Conduit'` | Name used to identify the entry. |
| `rate` | `320` | Amount of chemical moved per transfer interval. |

`event.registerMeConduit(id, name, color, dense)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'blue_dense'` | Identifier for the new conduit type. |
| `name` | `'Blue Dense Conduit'` | Name used to identify the entry. |
| `color` | `'blue'` | Colour used for rendering. |
| `dense` | `true` | Controls whether the conduit uses the dense variant. |

`registerChemicalConduit(id, name, rate)` requires Mekanism. `registerMeConduit(id, name, color, dense)` requires Applied Energistics 2.

## Example

```javascript
// Register conduits with Ender IO, Mekanism and Applied Energistics 2 installed.
EnderIOEvents.conduits(event => {
	// Supply the ID, display name and chemical transfer rate per tick.
	event.registerChemicalConduit('chemical_sample', 'Sample Chemical Conduit', 320)
	// Supply the ID, display name, cable color and dense flag.
	event.registerMeConduit('blue_dense', 'Blue Dense Conduit', 'blue', true)
	// Use a second ID and name, red coloring and standard density.
	event.registerMeConduit('red_standard', 'Red Conduit', 'red', false)
})
```

## What it does

The registry stored a chemical transfer rate of 320 per tick. The blue ME conduit was dense and the red conduit was standard. This checks registration only.
