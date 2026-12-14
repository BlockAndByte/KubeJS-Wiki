---
layout: wiki
title: "Get the argument type helpers"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log during command registration.

```javascript
ServerEvents.commandRegistry(event => {
  console.info('Get the argument type helpers = ' + (event.getArguments() != null))
})
```

## What it does

The event exposes a wrapper for command argument types.
