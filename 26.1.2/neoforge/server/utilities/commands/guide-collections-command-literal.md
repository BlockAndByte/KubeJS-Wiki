---
title: Read a command literal
topic_id: core.server.guide-collections-command-literal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-command-literal.example
section: Server scripts
related:
  - core.server.guide-commands-player
  - core.server.observe-a-server-command
  - core.server.guide-commands-input
  - core.server.guide-commands-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log during command registration.

## Syntax

`ServerEvents.commandRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.commandRegistry` fires. |

`event.commands.literal(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'example'` | Name used to identify the entry. |

In `ServerEvents.commandRegistry(callback)`, `event.commands.literal(name)` creates a builder for one fixed word. Registration is a separate step.

## Example

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info('Read a command literal = ' + event.commands.literal('example').literal)
})
```

## What it does

Creates a literal builder for `example` and reads that name back. This snippet does not register the command.
