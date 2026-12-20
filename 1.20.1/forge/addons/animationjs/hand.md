---
title: "Detect first-person hand rendering"
topic_id: addon.animationjs.hand
kind: guide
addon_id: animationjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.animationjs.hand.example1
---

Requires [AnimationJS 1.20.1-0.1.3](https://modrinth.com/mod/animationjs/version/8xuwG0hi).

`kubejs/client_scripts/animationjs_hand.js`

## What it does

The hand render callback set `global.handRendered` to true in the client. This records the callback without changing how the hand looks.

```javascript
// Record whether the first-person hand render event has fired.
AnimationJS.handRenderer(event => {
	global.handRendered = true
})
```
