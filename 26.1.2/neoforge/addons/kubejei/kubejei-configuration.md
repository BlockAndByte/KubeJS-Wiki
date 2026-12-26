---
title: Access the JEI configuration manager
topic_id: addon.kubejei.kubejei-configuration
kind: guide
addon_id: kubejei
folders:
  - client_scripts
examples:
  - addon.kubejei.kubejei-configuration.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Read the configuration manager once JEI has a runtime.

## Syntax

`KubeJEIEvents.onRuntimeAvailable(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `KubeJEIEvents.onRuntimeAvailable` fires. |

Read `event.runtime.configManager` in `KubeJEIEvents.onRuntimeAvailable`. The log checks that the manager is present.

## Example

```javascript
// Wait for JEI to supply its runtime
KubeJEIEvents.onRuntimeAvailable(event => {
	// Get the active configuration manager
	const manager = event.runtime.configManager
	console.info(manager != null)
})
```

## What it does

The script prints `true` when the runtime provides the manager.

## Issues

> With KubeJEI 26.1.2-2.0.0 and JEI 29.54.0.123, JEI sent its configuration manager to KubeJEI before the client script loaded. The script missed `onConfigManagerAvailable`. Read `event.runtime.getConfigManager()` inside `onRuntimeAvailable` as shown above.
