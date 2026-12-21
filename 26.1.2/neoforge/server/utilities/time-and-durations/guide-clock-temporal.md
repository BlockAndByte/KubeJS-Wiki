---
title: Convert text to a temporal amount with wrapTemporalAmount()
check_scope: Server log
topic_id: core.server.guide-clock-temporal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-temporal.example
section: Server scripts
related:
  - core.server.guide-clock-units
  - core.server.guide-clock-count
  - core.server.guide-clock-integer
  - core.server.util-time
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use this form for a temporal amount. To get a millisecond count instead, see [wrapDuration()](guide-clock-wrap.md).

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Time.wrapTemporalAmount('2s')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info('Read a temporal amount = ' + Time.wrapTemporalAmount('2s').toString())
})
```

## What it does

The temporal amount for `2s` prints as `PT2S`, the ISO duration for two seconds.
