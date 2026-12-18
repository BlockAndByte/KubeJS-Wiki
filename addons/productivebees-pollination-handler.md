---
layout: wiki
title: "Cancel diamond bee pollination"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Cancel pollination for the diamond bee only.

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
