---
title: "Show an object only in an open menu"
topic_id: core.client.painter-mode-visibility
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-mode-visibility.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/painter-mode-visibility.js`

## Syntax

`draw: 'gui'`

Compare the three markers with a menu closed, open and closed again at ticks 42, 82 and 118. The script samples the display without opening a menu.

## Example

```javascript
// Show an object only in an open menu.
let t = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	t++
	if (t === 12)
		Painter.paint({
			game: {
				type: 'rectangle',
				x: 10,
				y: 15,
				w: 16,
				h: 16,
				color: '#FF00FF00',
				draw: 'ingame'
			},
			gui: {
				type: 'rectangle',
				x: 35,
				y: 15,
				w: 16,
				h: 16,
				color: '#FFFF0000',
				draw: 'gui'
			},
			both: {
				type: 'rectangle',
				x: 60,
				y: 15,
				w: 16,
				h: 16,
				color: '#FF0000FF',
				draw: 'always'
			}
		})
	if (t === 42 || t === 82 || t === 118) {
		var img = Java.loadClass('net.minecraft.client.Screenshot').takeScreenshot(
			Client.mainRenderTarget
		)
		try {
			var rgb = x => {
				// Show an object only in an open menu.
				var v = img.getPixelRGBA(
					Math.floor((x * img.width) / Client.window.guiScaledWidth),
					Math.floor((22 * img.height) / Client.window.guiScaledHeight)
				)
				return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
			}
			console.info(
				'frame ' +
					[
						t,
						Client.screen != null,
						rgb(17) === '0,255,0',
						rgb(42) === '255,0,0',
						rgb(67) === '0,0,255'
					].join('/')
			)
		} finally {
			img.close()
		}
	}
	if (t === 44) Client.player.sendData('open')
	if (t === 85) Client.player.sendData('close')
})
```

## What it does

Set draw to `gui` for an object that should appear only in the menu. In the chest screen, the `ingame` marker disappeared and the `gui` marker appeared. Closing the menu reversed them. The `always` marker stayed visible throughout.
