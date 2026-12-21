---
title: "Read menu background settings"
topic_id: core.client.menu-values
kind: guide
folders:
  - client_scripts
examples:
  - core.client.menu-values.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/menu-values.js`

This script writes sample settings to the client configuration. Use a disposable profile.

## Syntax

`p.getMenuBackgroundBrightness()`

Read the first three `defaults` fields for background brightness, inner brightness and scale.

## Example

```javascript
// Read menu background settings.
let t = 0
// Read the settings once and check the saved integer.
ClientEvents.tick(event => {
	if (++t === 24) {
		var C = Java.loadClass('dev.latvian.mods.kubejs.client.ClientProperties')
		var p = C.get()
		// Read menu background settings.
		var str = p['get(java.lang.String,java.lang.String)']('sampleName', 'oak')
		// Read menu background settings.
		var flag = p['get(java.lang.String,boolean)']('sampleFlag', true)
		// Read menu background settings.
		var n = p['get(java.lang.String,int)']('sampleAmount', 42)
		// Read menu background settings.
		var f = p['get(java.lang.String,double)']('sampleRatio', 0.5)
		console.info(
			'config ' +
				[
					str,
					flag,
					n,
					f,
					p.getShowTagNames(),
					p.getDisableRecipeBook(),
					p.getExportAtlases()
				].join('/')
		)
		var rgb = p.getColor3f(0xff0000)
		console.info(
			'defaults ' +
				[
					p.getMenuBackgroundBrightness(),
					p.getMenuInnerBackgroundBrightness(),
					p.getMenuBackgroundScale(),
					p.getBackgroundColor().isPresent(),
					p.getBarColor(128),
					p.getBarBorderColor(32)
				].join('/')
		)
		console.info(
			'channels ' +
				[
					rgb[0],
					rgb[1],
					rgb[2],
					p.getMemoryColor(rgb)[0],
					p.getLogColor(rgb)[1],
					// Read menu background settings.
					p.getColor('sampleColor', 255)
				].join('/')
		)
		p.save()
		C.reload()
		console.info(
			'saved ' +
				// Read menu background settings.
				C.get()['get(java.lang.String,int)']('sampleAmount', 0)
		)
	}
})
```

## What it does

In a fresh client configuration, getMenuBackgroundBrightness() returned 64, getMenuInnerBackgroundBrightness() returned 32 and getMenuBackgroundScale() returned 32. Color overrides were off, so both bar color methods kept their supplied values.
