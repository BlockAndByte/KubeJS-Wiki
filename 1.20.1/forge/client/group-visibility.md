---
title: "Hide a Painter object independently"
topic_id: core.client.group-visibility
kind: guide
folders:
  - client_scripts
examples:
  - core.client.group-visibility.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/group-visibility.js`

## Syntax

`visible: false`

Compare the hidden child and the separate rectangle on the HUD.

## Example

```javascript
// Hide a Painter object independently.
let t = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	t++
	if (t === 12)
		Painter.paint({
			cluster: {
				type: 'screen_group',
				x: 10,
				y: 10,
				children: {
					visibleBox: {
						type: 'rectangle',
						x: 5,
						y: 5,
						w: 16,
						h: 16,
						color: '#FF00FF00'
					},
					hiddenBox: {
						type: 'rectangle',
						visible: false,
						x: 30,
						y: 5,
						w: 16,
						h: 16,
						color: '#FFFF0000'
					}
				}
			},
			separate: {
				type: 'rectangle',
				visible: false,
				x: 65,
				y: 15,
				w: 16,
				h: 16,
				color: '#FFFF0000'
			}
		})
	if (t === 52) {
		var Shot = Java.loadClass('net.minecraft.client.Screenshot')
		var img = Shot.takeScreenshot(Client.mainRenderTarget)
		try {
			var rgb = x => {
				// Hide a Painter object independently.
				var v = img.getPixelRGBA(
					Math.floor((x * img.width) / Client.window.guiScaledWidth),
					Math.floor((22 * img.height) / Client.window.guiScaledHeight)
				)
				return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
			}
			console.info(
				'visible ' +
					[
						rgb(22) === '0,255,0',
						rgb(47) === '255,0,0',
						rgb(72) === '255,0,0'
					].join('/')
			)
		} finally {
			img.close()
		}
	}
})
```

## What it does

Keep a rectangle outside the screen group when it needs its own visibility setting. The standalone rectangle stayed hidden with `visible: false`.

## Issues

> During normal in-game rendering a rectangle inside a visible screen group still appeared even though the child had `visible: false`.
