---
title: "Rename a creative tab"
topic_id: core.startup.tab-title
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-title.example1
---

Save this in `kubejs/startup_scripts/tab-title.js`. Restart the server.

```javascript
// Select the tools and utilities tab and handle its content event.
StartupEvents.modifyCreativeTab('minecraft:tools_and_utilities',event=>{
	// Give the tab a new display name.
	event.displayName=Text.of('Useful Tools')
})
```

## What it does

The tools tab reported the title Useful Tools. The event changed a test tab’s title to Farm and its icon to a diamond hoe.
