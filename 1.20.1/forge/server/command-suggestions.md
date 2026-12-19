---
title: "Access built-in command suggestions"
topic_id: core.server.command-suggestions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-suggestions.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-suggestions.js`

```javascript
// Access built-in command suggestions.
ServerEvents.commandRegistry(event => {
	console.info('CORE1201 suggestions ' + (event.builtinSuggestions != null) + ' END')
})
```

## What it does

The command registry callback exposed a non-null `event.builtinSuggestions` wrapper. This check covers access to the wrapper only.
