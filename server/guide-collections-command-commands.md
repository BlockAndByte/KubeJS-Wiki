---
layout: wiki
title: "Get the command builder class"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log during command registration.

```javascript
ServerEvents.commandRegistry(event => {
  console.info('Get the command builder class = ' + (event.getCommands() != null))
})
```

## What it does

The command registration event supplies a non-null wrapper for the commands class.
