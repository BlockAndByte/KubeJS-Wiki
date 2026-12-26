---
title: Get the argument type helpers
topic_id: core.server.guide-collections-command-arguments
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-command-arguments.example
section: Server scripts
related:
  - core.server.guide-commands-effects
  - core.server.guide-commands-lazy
  - core.server.guide-collections-command-suggest
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log during command registration.

## Syntax

`ServerEvents.commandRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.commandRegistry` fires. |

In `ServerEvents.commandRegistry(callback)`, `event.arguments` exposes argument types during registration. This check only tests availability.

## Example

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info('Get the argument type helpers = ' + (event.arguments != null))
})
```

## What it does

The event exposes a wrapper for command argument types.
