---
title: Get the entity drop list
topic_id: core.server.guide-mobevents-drops-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-drops-list.example
section: Server scripts
related:
  - core.server.guide-mobevents-drops-recent
  - core.server.guide-mobevents-checkspawn-level
  - core.server.handle-an-entity-death
  - core.server.handle-an-entity-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

The example reads `event.drops` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	console.info('Get the entity drop list = ' + (event.drops != null))
})
```

## What it does

Checks that the drops callback supplies a list. The result confirms the list exists even if its contents vary.
