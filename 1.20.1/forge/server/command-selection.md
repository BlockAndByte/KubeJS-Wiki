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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-selection.js`

```javascript
// Identify an integrated command registry.
ServerEvents.commandRegistry(event =>
	console.info('CORE1201 mode ' + event.selection + ' END')
)
```

## What it does

Read event.selection during ServerEvents.commandRegistry. It reported INTEGRATED when the player opened a single-player world. On the dedicated server, `isForMultiPlayer()` returned true and `isForSinglePlayer()` returned false. The event supplied commands, arguments, a registry context and built-in suggestions.
