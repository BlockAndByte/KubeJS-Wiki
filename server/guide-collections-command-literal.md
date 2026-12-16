---
layout: wiki
title: "Read a command literal"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log during command registration.

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info('Read a command literal = ' + event.getCommands().literal('example').getLiteral())
})
```

## What it does

Creates a literal builder for `example` and reads that name back. This snippet does not register the command.
