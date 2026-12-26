---
title: Compare entity teams
topic_id: core.server.entity-alias-same-team
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-same-team.example
section: Server scripts
related:
  - core.server.entity-alias-clear-fire
  - core.server.read-custom-mob-name
  - core.server.entity-team
  - core.server.entity-alias-distance-to
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.isOnSameTeam(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `other` | Second value to compare. |

`mob.isOnSameTeam(other)` compares two entities. The example gives neither entity a team.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const other = event.server.overworld().createEntity('minecraft:cow')
	console.info('entity-alias-same-team ' + mob.isOnSameTeam(other))
})
```

## What it does

This example uses an unspawned chicken. Two entities with no team assigned returned `false`.
