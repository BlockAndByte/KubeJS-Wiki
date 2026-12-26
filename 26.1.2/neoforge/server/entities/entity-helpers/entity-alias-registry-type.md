---
title: Read the entity type object
topic_id: core.server.entity-alias-registry-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-registry-type.example
section: Server scripts
related:
  - core.server.entity-alias-source-actual
  - core.server.entity-alias-source-direct
  - core.server.entity-alias-face
  - core.server.entity-alias-forge
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Registry.of(value).getId(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:entity_type'` | Registry to look up. |
| `type` | `mob.entityType` | Selects the type to use. |

`Registry.of('minecraft:entity_type').getId(mob.entityType)` resolves the registered type ID.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	console.info(
		'entity-alias-registry-type ' +
			Registry.of('minecraft:entity_type').getId(mob.entityType)
	)
})
```

## What it does

This example uses an unspawned chicken. The registry resolves the entity type to `minecraft:chicken`.
