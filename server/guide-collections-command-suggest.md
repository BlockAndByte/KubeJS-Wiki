---
layout: wiki
title: "Get the built-in suggestion helpers"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log during command registration.

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info('Get the built-in suggestion helpers = ' + (event.getBuiltinSuggestions() != null))
})
```

## What it does

The event supplies the built-in suggestion provider wrapper.
