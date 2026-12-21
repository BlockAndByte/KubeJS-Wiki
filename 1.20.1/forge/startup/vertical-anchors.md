---
title: "Resolve a world generation height"
topic_id: core.startup.vertical-anchors
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.vertical-anchors.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/vertical-anchors.js`

## Syntax

`event.anchors` supplies height references. The script stores them on `global` for later inspection.

## Example

```javascript
// Resolve a world generation height.
WorldgenEvents.add(event => {
	// Read the height anchor helpers.
	const a = event.anchors
	global.anchors = [a.bottom(), a.aboveBottom(5), a.absolute(17), a.belowTop(7), a.top()]
})
```

## What it does

WorldgenEvents.add exposes event.anchors. In the tested flat world the generation context started at 0 and had a depth of 384. bottom() resolved to 0, aboveBottom(5) to 5, absolute(17) to 17, belowTop(7) to 376 and top() to 383. The world build limits differed. Read the generation context before assuming a height.
