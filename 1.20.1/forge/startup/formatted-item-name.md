---
title: "Give an item a formatted name"
topic_id: core.startup.formatted-item-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.formatted-item-name.example1
---

Save this in `kubejs/startup_scripts/formatted-item-name.js`. Restart the server.

## Syntax

`.formattedDisplayName(text)` supplies styled text directly. The lantern uses the no-argument form followed by `displayName`.

## Example

```javascript
// Register items at startup.
StartupEvents.registry('item',event=>{
	// Create a lamp with a formatted text component for its name.
	const lamp=event.create('lamp').formattedDisplayName(Text.gold('Brass Lamp'))
	// Enable the override first and then give the lantern a name.
	event.create('lantern').formattedDisplayName().displayName('Old Lantern')
})
```

## What it does

The client showed Brass Lamp and Old Lantern even with language entries naming them Language Lamp and Language Lantern. Both forms took precedence.
