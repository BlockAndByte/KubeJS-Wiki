---
title: "Check whether a Pokémon species exists"
topic_id: addon.cobblemon-kubejs.species-lookup
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.species-lookup.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_species-lookup.js`. Restart Minecraft.

## Syntax

`CobblemonJS.species.exists(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'cobblemon:charizard'` | Identifies the entry. |

`CobblemonJS.species.exists(id)` accepts a short species name or a namespaced ID.

## Example

```javascript
// Check the species registry after the server loads.
ServerEvents.loaded(event => {
	// Look up Charizard by its fully qualified species ID.
	const found = CobblemonJS.species.exists('cobblemon:charizard')
	console.info('Charizard registered: ' + found)
})
```

## What it does

Both `charizard` and `cobblemon:charizard` returned true. An unknown species returned false.
