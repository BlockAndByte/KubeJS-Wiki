---
layout: wiki
title: "Access the JEI configuration manager"
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../client/index.md)

Read the configuration manager once JEI has a runtime.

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
