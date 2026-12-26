---
title: Run a startup lifecycle script
topic_id: core.startup.run-a-startup-lifecycle-script
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.run-a-startup-lifecycle-script.example
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.init(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `StartupEvents.init` fires. |

`StartupEvents.init` sets the shared value. `StartupEvents.postInit` appends to it. Read the result after both callbacks have run.

## Example

```javascript
// Run this handler during startup initialization.
StartupEvents.init(event => {
	global.auditStartupOrder = 'init'
})

// Run this handler after startup initialization.
StartupEvents.postInit(event => {
	global.auditStartupOrder += ',postInit'
})
```

## What it does

Writes the two phases to shared state in order. The server-side test reads init,postInit after startup.
