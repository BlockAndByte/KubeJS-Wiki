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

```javascript
// Register a command during command setup.
ServerEvents.commandRegistry(event => {
	// Run the callback when the command is entered.
	event.register(event.commands.literal('probecheck').executes(ctx => {
		console.info('CORE1201 executed 17 END')
		return 17
	}))
})
```

## What it does

Running `probecheck` from the console triggered the filtered command listener and reached the registered executor. The executor returned 17.
