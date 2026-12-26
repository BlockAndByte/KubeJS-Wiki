---
title: Recognize honey delivery
check_scope: Direct event dispatch
topic_id: addon.productivebeesjs.productivebees-release-handler
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-release-handler.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Log the bee ID when a hive reports a honey delivery.

## Syntax

`ProductiveBeesEvents.beeRelease(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ProductiveBeesEvents.beeRelease` fires. |

In `ProductiveBeesEvents.beeRelease`, check `event.honeyDelivered` before logging `event.beeId`.

## Example

```javascript
// Log the bee ID when a hive reports a honey delivery.
ProductiveBeesEvents.beeRelease(event => {
	if (!event.honeyDelivered) return
	console.info('Honey from ' + event.beeId)
})
```

## What it does

A manually posted honey delivery logged the full diamond bee ID. An ordinary release did not count as a honey delivery.
