---
title: "Handle a custom command"
topic_id: core.server.custom-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-command.example1
---

Save this in `kubejs/server_scripts/custom-command.js`. Start the server.

## Syntax

`ServerEvents.customCommand(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'pingprobe'` | Command name that selects this handler. |
| `callback` | `event => { … }` | Runs when `ServerEvents.customCommand` fires. |

The example reads `event.id` from the callback parameter.

## Example

```javascript
// Listen for the pingprobe command and log its ID.
ServerEvents.customCommand('pingprobe', event => {
	console.info('Received ' + event.id)
})
```

## What it does

Run `kubejs custom_command pingprobe` in the server console. The listener logs `Received pingprobe`.
