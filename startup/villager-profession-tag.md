---
layout: wiki
title: "Select job sites by tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_tag with the settings below.
	event.create('kubejs:villager_profession_tag').poiTypeTag('minecraft:acquirable_job_site')
})
```

## What it does

The job site predicate accepts the farmer and librarian job sites and rejects `minecraft:home`.
