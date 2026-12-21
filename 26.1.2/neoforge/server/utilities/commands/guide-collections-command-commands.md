---
title: Get the command builder class
topic_id: core.server.guide-collections-command-commands
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-command-commands.example
section: Server scripts
related:
  - core.server.guide-collections-command-arguments
  - core.server.guide-collections-command-suggest
  - core.server.guide-commands-level
  - core.server.guide-commands-player
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log during command registration.

## Syntax

In `ServerEvents.commandRegistry(callback)`, `event.commands` supplies the builder methods used to construct a command tree.

## Example

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info('Get the command builder class = ' + (event.commands != null))
})
```

## What it does

The command registration event supplies a non-null wrapper for the commands class.
