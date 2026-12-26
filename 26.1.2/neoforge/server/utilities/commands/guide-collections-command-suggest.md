---
title: Get the built-in suggestion helpers
topic_id: core.server.guide-collections-command-suggest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-command-suggest.example
section: Server scripts
related:
  - core.server.guide-commands-lazy
  - core.server.guide-collections-command-arguments
  - core.server.guide-commands-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log during command registration.

## Syntax

`ServerEvents.commandRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.commandRegistry` fires. |

In `ServerEvents.commandRegistry(callback)`, `event.builtinSuggestions` provides access to suggestion helpers. The null check does not attach suggestions.

## Example

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info('Get the built-in suggestion helpers = ' + (event.builtinSuggestions != null))
})
```

## What it does

The event supplies the built-in suggestion provider wrapper.
