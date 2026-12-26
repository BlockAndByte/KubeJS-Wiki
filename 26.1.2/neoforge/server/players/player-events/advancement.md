---
title: Log a player advancement
topic_id: core.server.advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.advancement.example
section: Server scripts
related:
  - core.server.stage-added
  - core.server.stage-removed
  - core.server.login
  - core.server.logout
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.advancement(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.advancement` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Handle PlayerEvents.advancement with the callback below.
PlayerEvents.advancement(event => {
	console.info(
		'advancement ' + event.player.name.string + ' ' + event.advancement.id
	)
})
```

## What it does

Prints the player name and advancement ID. Earning the vanilla husbandry root logged `minecraft:husbandry/root`. Read `id` as a property.
