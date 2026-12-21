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

`kubejs/client_scripts/text-pixels.js`

## Syntax

`event.text(text, x, y, color, shadow)`

Compare the component with its visual order text passed to `rawText`. The final flag turns the shadow on or off.

## Example

```javascript
// Compare formatted and raw text.
let t = 0,
	done = false
// Sample a HUD frame after the tick delay.
ClientEvents.paintScreen(event => {
	if (done || event.inventory || t < 26) return
	done = true
	// Load the screenshot helper.
	const Shot = Java.loadClass('net.minecraft.client.Screenshot')
	event.graphics.flush()
	// Enable blending for the background.
	event.blend(true)
	// Select the solid color shader.
	event.setPositionColorShader()
	event['beginQuads(boolean)'](false)
	try {
		// Compare formatted and raw text.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		// Finish the background quad buffer.
		event.end()
	}
	// Disable blending after the background.
	event.blend(false)
	// Compare formatted and raw text.
	event.text(Text.of('Oak'), 12, 12, -1, false)
	// Compare formatted and raw text.
	event.rawText(Text.of('Oak').visualOrderText, 12, 32, -1, false)
	// Compare formatted and raw text.
	event.text(Text.of('Oak'), 50, 12, -1, true)
	event.graphics.flush()
	// Capture the rendered frame for pixel sampling.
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
			'letters ' + [a > 0, b > 0, match, extra > 0].join('/')
		)
	} finally {
		img.close()
	}
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	++t
})
```

## What it does

text() and rawText() produced identical sampled pixels for Oak when given the same white color with shadow disabled. Turning the shadow on added pixels beside the letters.
