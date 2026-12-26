---
title: "Stop later custom command listeners"
topic_id: core.server.cancel-custom-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-custom-command.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-custom-command.js`

The excerpt records listener calls in memory. It does not print the array or switch off cancellation.

## Syntax

`ServerEvents.customCommand(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'audit'` | Command name that selects this handler. |
| `callback` | `e => { … }` | Runs when `ServerEvents.customCommand` fires. |

`e.cancel()`

## Example

```javascript
// Stop later custom command listeners.
let block = true
let events = []
// Pass the event filter and callback.
ServerEvents.customCommand('audit', e => {
	events.push('cmd')
	if (block) e.cancel()
})
// Pass the event filter and callback.
ServerEvents.customCommand('audit', e => events.push('last'))
```

## What it does

Canceling ServerEvents.customCommand skipped the next listener for that command. The command still returned 1 in both trials.
