---
title: "Compare formatted and raw text"
topic_id: core.client.text-pixels
kind: guide
folders:
  - client_scripts
examples:
  - core.client.text-pixels.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/text-pixels.js`

```javascript
// Compare formatted and raw text.
let t = 0,
	done = false
ClientEvents.paintScreen(event => {
	if (done || event.inventory || t < 26) return
	done = true
	const Shot = Java.loadClass('net.minecraft.client.Screenshot')
	event.graphics.flush()
	event.blend(true)
	event.setPositionColorShader()
	event['beginQuads(boolean)'](false)
	try {
		// Compare formatted and raw text.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		event.end()
	}
	event.blend(false)
	// Compare formatted and raw text.
	event.text(Text.of('Oak'), 12, 12, -1, false)
	// Compare formatted and raw text.
	event.rawText(Text.of('Oak').visualOrderText, 12, 32, -1, false)
	// Compare formatted and raw text.
	event.text(Text.of('Oak'), 50, 12, -1, true)
	event.graphics.flush()
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Compare formatted and raw text.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		var a = 0,
			b = 0,
			extra = 0,
			match = true
		for (var y = 0; y < 11; y++)
			for (var x = 0; x < 24; x++) {
				// Compare formatted and raw text.
				var ink = rgb(12 + x, 12 + y)
				// Compare formatted and raw text.
				var raw = rgb(12 + x, 32 + y)
				if (ink !== '0,0,0') a++
				if (raw !== '0,0,0') b++
				if (ink !== raw) match = false
				// Compare formatted and raw text.
				if (ink === '0,0,0' && rgb(50 + x, 12 + y) !== '0,0,0') extra++
			}
		console.info(
			'CORE1201 letters ' + [a > 0, b > 0, match, extra > 0].join('/') + ' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

text() and rawText() produced identical sampled pixels for Oak when given the same white color with shadow disabled. Turning the shadow on added pixels beside the letters.
