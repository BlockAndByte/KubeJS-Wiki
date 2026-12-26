---
title: Cancel diamond bee pollination
check_scope: Direct event dispatch
topic_id: addon.productivebeesjs.productivebees-pollination-handler
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-pollination-handler.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Cancel pollination for the diamond bee only.

## Syntax

`event.cancel()`

Match `event.beeId` before calling `event.cancel()` inside `ProductiveBeesEvents.beePollination`.

## Example

```javascript
// Cancel pollination for the diamond bee only.
ProductiveBeesEvents.beePollination(event => {
	if (event.beeId !== 'productivebees:gems/diamond') return
	console.info('Diamond pollination canceled')
	// Stop this pollination event.
	event.cancel()
})
```

## What it does

The handler compares the full bee ID. In a manually posted pollination event the cancellation flag changed to true.
