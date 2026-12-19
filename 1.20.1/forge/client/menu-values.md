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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/menu-values.js`

```javascript
// Read menu background settings.
let t = 0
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
			'CORE1201 config ' +
				[
					str,
					flag,
					n,
					f,
					p.getShowTagNames(),
					p.getDisableRecipeBook(),
					p.getExportAtlases()
				].join('/') +
				' END'
		)
		var rgb = p.getColor3f(0xff0000)
		console.info(
			'CORE1201 defaults ' +
				[
					p.getMenuBackgroundBrightness(),
					p.getMenuInnerBackgroundBrightness(),
					p.getMenuBackgroundScale(),
					p.getBackgroundColor().isPresent(),
					p.getBarColor(128),
					p.getBarBorderColor(32)
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 channels ' +
				[
					rgb[0],
					rgb[1],
					rgb[2],
					p.getMemoryColor(rgb)[0],
					p.getLogColor(rgb)[1],
					// Read menu background settings.
					p.getColor('sampleColor', 255)
				].join('/') +
				' END'
		)
		p.save()
		C.reload()
		console.info(
			'CORE1201 saved ' +
				// Read menu background settings.
				C.get()['get(java.lang.String,int)']('sampleAmount', 0) +
				' END'
		)
	}
})
```

## What it does

In a fresh client configuration, getMenuBackgroundBrightness() returned 64, getMenuInnerBackgroundBrightness() returned 32 and getMenuBackgroundScale() returned 32. Color overrides were off, so both bar color methods kept their supplied values.
