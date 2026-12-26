---
title: Check the command registration environment
topic_id: core.server.guide-collections-command-single
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-command-single.example
section: Server scripts
related:
  - core.server.guide-commands-equipment
  - core.server.guide-commands-undead
  - core.server.guide-commands-entity
  - core.server.guide-commands-node
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log during command registration.

## Syntax

`ServerEvents.commandRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.commandRegistry` fires. |

In `ServerEvents.commandRegistry(callback)`, `event.forSinglePlayer` and `event.forMultiPlayer` describe the registration environment.

## Example

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info(
		'Check the command registration environment (command single) = ' + event.forSinglePlayer
	)
})

// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info(
		'Check the command registration environment (command multi) = ' + event.forMultiPlayer
	)
})
```

## What it does

The isolated server reported `false` for single-player and `true` for multiplayer. Check both flags in the environment where you register commands.
