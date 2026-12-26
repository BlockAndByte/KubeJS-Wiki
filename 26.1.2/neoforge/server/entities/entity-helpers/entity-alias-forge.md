---
title: Read the NeoForge entity data compound
topic_id: core.server.entity-alias-forge
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-forge.example
section: Server scripts
related:
  - core.server.entity-alias-registry-type
  - core.server.entity-alias-face
  - core.server.entity-alias-vector
  - core.server.entity-gear
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.forgePersistentData.getIntOr(key, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'garden'` | Key to look up before using the fallback. |
| `fallback` | `0` | Value used when the requested entry is missing. |

Use `mob.forgePersistentData` to access the NeoForge compound. `getIntOr(key, fallback)` reads the stored number or the fallback.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Store the forge persistent data result in data.
	const data = mob.forgePersistentData
	// Key, value.
	data.putInt('garden', 3)
	// Key, fallback.
	console.info('entity-alias-forge ' + mob.forgePersistentData.getIntOr('garden', 0))
})
```

## What it does

Writes an integer to the NeoForge data compound on an unspawned chicken, then reads 3 from the same entity. The test does not cover saving or reloading a world.
