---
layout: wiki
title: "Check for a command exception"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
ServerEvents.basicPublicCommand('garden_status', event => {})

ServerEvents.command('garden_status', event => {
  console.info('Check for a command exception = ' + (event.getException() == null))
})
```

## What it does

The exception is absent for this successful invocation. The log shows `true`.
