---
title: "Identify an integrated command registry"
topic_id: core.server.command-selection
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-selection.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-selection.js`

## Syntax

`ServerEvents.commandRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.commandRegistry` fires. |

The example reads `event.selection` from the callback parameter.

## Example

```javascript
// Identify an integrated command registry.
ServerEvents.commandRegistry(event =>
	console.info('mode ' + event.selection)
)
```

## What it does

Read event.selection during ServerEvents.commandRegistry. It reported INTEGRATED when the player opened a single-player world. On the dedicated server, `isForMultiPlayer()` returned true and `isForSinglePlayer()` returned false. The event supplied commands, arguments, a registry context and built-in suggestions.
