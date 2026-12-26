---
title: "Read a species’ types"
topic_id: addon.cobblemon-kubejs.read-a-species-types
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.read-a-species-types.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_read-a-species-types.js`. Restart Minecraft.

## Syntax

`CobblemonJS.species.getTypes(speciesId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `speciesId` | `'charizard'` | Identifies the species to look up. |

`getTypes(speciesId)` lists the types of one species. `idsByType(typeName)` searches in the other direction.

## Example

```javascript
// Inspect Charizard after the species registry loads.
ServerEvents.loaded(event => {
	// Read the types assigned to this species.
	const types = CobblemonJS.species.getTypes('charizard')
	console.info('Charizard types: ' + types.size())
})
```

## What it does

Charizard had two types, Fire and Flying. Searching by Fire found Charizard and searching by Water did not.
