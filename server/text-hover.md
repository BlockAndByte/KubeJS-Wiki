---
layout: wiki
title: "Add hover text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'text-hover ' + Text.of('Item').hover(Text.of('Diamond')).getStyle().getHoverEvent()
	)
})
```

## What it does

Attaches a show-text event containing `Diamond` to the label `Item`. The log shows the event stored on the style.
