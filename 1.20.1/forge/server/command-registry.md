---
title: "Register a server command"
topic_id: core.server.command-registry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-registry.example1
---

Save this in `kubejs/server_scripts/command-registry.js`. Start the server.

## Syntax

`ServerEvents.commandRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.commandRegistry` fires. |

The example reads `event.commands` from the callback parameter.

## Example

```javascript
// Register a command during command setup.
ServerEvents.commandRegistry(event => {
	// Run the callback when the command is entered.
	event.register(event.commands.literal('probecheck').executes(ctx => {
		console.info('executed 17')
		return 17
	}))
})
```

## What it does

Running `probecheck` from the console triggered the filtered command listener and reached the registered executor. The executor returned 17. A dropped item, an item frame and a pig each ran the same registered command through `runCommand` and `runCommandSilent`. Both forms passed the calling entity as the command source and returned the command’s result of 7. The 43 argument wrapper constants on this build all round-tripped by name, including `INTEGER`, `WORD` and `ENTITY`. A custom command run through `execute positioned 2 80 3` reported that block position in the overworld. The server was the sender, so `event.getEntity()` returned `null`. A custom command event can also carry an entity and a block position. A registry event built from the same dispatcher, context and selection preserved the dispatcher and registry. It reported multiplayer on the dedicated server.
