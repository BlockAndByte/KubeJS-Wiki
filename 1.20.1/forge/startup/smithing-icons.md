---
title: "Choose template slot icons"
topic_id: core.startup.smithing-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.smithing-icons.example1
---

Save this in `kubejs/startup_scripts/smithing-icons.js`. Restart the server.

```javascript
// Select the item registry and provide the callback.
StartupEvents.registry('item', event => {
	// Give the ID and smithing template type, then set its name.
	event.create('pattern','smithing_template').displayName('Garden')
		.appliesTo('Tools').ingredients('Gems').appliesToSlotDescription('Place a tool').ingredientsSlotDescription('Place a gem')
		.hoeIcon().pickaxeIcon().diamondIcon().emeraldIcon()
})
```

## What it does

The template stored two icons for the base slot and two for the addition. This check counted the entries and did not assess their appearance.
