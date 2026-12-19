---
title: "Read a client setting"
topic_id: core.client.read-config
kind: guide
folders:
  - client_scripts
examples:
  - core.client.read-config.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/read-config.js`

```javascript
// Read a client setting.
let t = 0
ClientEvents.tick(event => {
	if (++t === 24) {
		var C = Java.loadClass('dev.latvian.mods.kubejs.client.ClientProperties')
		var p = C.get()
		// Read a client setting.
		var str = p['get(java.lang.String,java.lang.String)']('sampleName', 'oak')
		// Read a client setting.
		var flag = p['get(java.lang.String,boolean)']('sampleFlag', true)
		// Read a client setting.
		var n = p['get(java.lang.String,int)']('sampleAmount', 42)
		// Read a client setting.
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
					// Read a client setting.
					p.getColor('sampleColor', 255)
				].join('/') +
				' END'
		)
		p.save()
		C.reload()
		console.info(
			'CORE1201 saved ' +
				// Read a client setting.
				C.get()['get(java.lang.String,int)']('sampleAmount', 0) +
				' END'
		)
	}
})
```

## What it does

ClientProperties.get() returned the active client settings. Its two-argument get methods accepted string, boolean, integer and double defaults. After save() and ClientProperties.reload(), the stored integer 42 took precedence over the new default of zero.
