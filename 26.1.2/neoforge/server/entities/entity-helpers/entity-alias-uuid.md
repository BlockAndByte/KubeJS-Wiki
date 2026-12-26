---
title: Read an entity UUID
topic_id: core.server.entity-alias-uuid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-uuid.example
section: Server scripts
related:
  - core.server.entity-name
  - core.server.entity-script-type
  - core.server.entity-nbt
  - core.server.entity-alias-source-actual
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.uuid.toString()`

Compare `mob.uuid.toString()` with the text in `mob.stringUuid`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	console.info('entity-alias-uuid ' + (mob.uuid.toString() === String(mob.stringUuid)))
})
```

## What it does

This example uses an unspawned chicken. The UUID object and the string UUID agree.
