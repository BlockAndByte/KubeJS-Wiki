---
title: "Signal success from a command handler"
topic_id: core.server.event-success
kind: guide
folders:
  - server_scripts
examples:
  - core.server.event-success.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/event-success.js`

Run just one copy of this handler. It intercepts successive `/time` commands. Calls 1 and 2 cancel, 3 and 4 exit, and 5 and 6 report success.

## Syntax

`ServerEvents.command(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'time'` | Command name that selects this handler. |
| `callback` | `event => { … }` | Runs when `ServerEvents.command` fires. |

`event.success()`

`event.success(success)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `success` | `'Success'` | Response passed back to the caller when the event ends. |

## Example

```javascript
// Signal success from a command handler.
let called = 0
let after = 0
// Pass the event filter and callback.
ServerEvents.command('time', event => {
	called++
	if (called === 1) event.cancel()
	if (called === 2) event.cancel('Blocked')
	if (called === 3) event.exit()
	if (called === 4) event.exit('Exit')
	if (called === 5) event.success()
	if (called === 6) event.success('Success')
	after++
})
```

## What it does

The calls `event.success()` and `event.success('Success')` ended the handler immediately. Both underlying time commands still executed.
