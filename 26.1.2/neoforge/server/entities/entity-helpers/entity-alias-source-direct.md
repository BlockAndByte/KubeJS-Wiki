---
title: Read the direct entity
topic_id: core.server.entity-alias-source-direct
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-source-direct.example
section: Server scripts
related:
  - core.server.entity-alias-source-actual
  - core.server.entity-alias-registry-type
  - core.server.entity-alias-face
  - core.server.entity-alias-forge
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.damageSources().mobAttack(mob)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mob` | `mob` | Mob responsible for the attack. |

`mob.damageSources().mobAttack(mob)` builds a damage source. Read `source.immediate` for the entity that directly caused the damage.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Store the mob attack result in source.
	const source = mob.damageSources().mobAttack(mob)
	console.info('entity-alias-source-direct ' + (source.immediate === mob))
})
```

## What it does

This example uses an unspawned chicken. The immediate entity of this direct damage source is the chicken. The script applies no damage.
