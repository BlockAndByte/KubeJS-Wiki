---
title: Add a left debug line
topic_id: core.client.left-debug
kind: guide
folders:
  - client_scripts
examples:
  - core.client.left-debug.example
section: Client scripts
related:
  - core.client.right-debug
  - core.client.add-an-item-tooltip-line
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.leftDebugInfo(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.leftDebugInfo` fires. |

`event.lines.add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Example left'` | Entry to add to the current collection. |

## Example

```javascript
// Handle ClientEvents.leftDebugInfo with the callback below.
ClientEvents.leftDebugInfo(event => {
	if (event.showDebug) event.lines.add('Example left')
})
```

## What it does

Adds **Example left** to the left list while the debug screen is open.
