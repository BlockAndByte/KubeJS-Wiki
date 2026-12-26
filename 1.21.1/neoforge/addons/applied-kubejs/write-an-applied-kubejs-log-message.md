---
title: "Write an Applied KubeJS log message"
topic_id: addon.applied-kubejs.write-an-applied-kubejs-log-message
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.write-an-applied-kubejs-log-message.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_write-an-applied-kubejs-log-message.js`. Restart Minecraft.

## Syntax

`AE2Utils.info(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Applied KubeJS is ready'` | Text to display. |

`AE2Utils.info(message)` writes an informational message. `warn` and `error` select the corresponding log levels.

## Example

```javascript
// Write a diagnostic message when the server loads.
ServerEvents.loaded(event => {
	AE2Utils.info('Applied KubeJS is ready')
})
```

## What it does

The server log included the message with the AE2KJS prefix. The warning and error helpers wrote at their respective levels.
