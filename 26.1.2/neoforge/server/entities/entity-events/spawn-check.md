---
title: Track a chicken spawn check
topic_id: core.server.spawn-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.spawn-check.example
section: Server scripts
related:
  - core.server.guide-mobevents-checkspawn-worldgen
  - core.server.guide-mobevents-checkspawn-reason
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chicken'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

`event.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'audit_spawn_checked'` | Scoreboard tag added to the entity. |

`event.entity.addTag('audit_spawn_checked')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	// Entity using the values below.
	event.entity.addTag('audit_spawn_checked')
})
```

## What it does

Tags the chicken during the spawn check. The sheep in the same test did not receive the tag.
