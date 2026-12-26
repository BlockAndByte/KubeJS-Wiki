---
title: Add a right debug line
topic_id: core.client.right-debug
kind: guide
folders:
  - client_scripts
examples:
  - core.client.right-debug.example
section: Client scripts
related:
  - core.client.left-debug
  - core.client.add-an-item-tooltip-line
  - core.client.post-shader
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.rightDebugInfo(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.rightDebugInfo` fires. |

`event.lines.add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Example right'` | Entry to add to the current collection. |

## Example

```javascript
// Handle ClientEvents.rightDebugInfo with the callback below.
ClientEvents.rightDebugInfo(event => {
	if (event.showDebug) event.lines.add('Example right')
})
```

## What it does

Adds **Example right** to the right list while the debug screen is open.
