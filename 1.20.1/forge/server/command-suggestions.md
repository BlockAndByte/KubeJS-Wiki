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

`kubejs/server_scripts/command-suggestions.js`

```javascript
// Access built-in command suggestions.
ServerEvents.commandRegistry(event => {
	console.info('suggestions ' + (event.builtinSuggestions != null))
})
```

## What it does

The command registry callback exposed a non-null `event.builtinSuggestions` wrapper. This check covers access to the wrapper only.
