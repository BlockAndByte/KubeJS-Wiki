---
title: "Check the creative tab permission flag"
topic_id: core.startup.creative-tab-restrictions
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.creative-tab-restrictions.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/creative-tab-restrictions.js`

## Syntax

`event.showRestrictedItems` exposes the current visibility setting during tab modification.

## Example

```javascript
// Check the creative tab permission flag.
global.tabFlags = ''
// The first argument selects the creative tab. The function handles matching events.
StartupEvents.modifyCreativeTab('minecraft:combat', event => {
	global.tabFlags +=
		(event.showRestrictedItems ? 'yes' : 'no') +
		':' +
		(event.tab === Utils.findCreativeTab('minecraft:combat')) +
		'/'
})
```

## What it does

Inside `StartupEvents.modifyCreativeTab`, `event.tab` matched the Combat tab returned by `Utils.findCreativeTab('minecraft:combat')`. `event.showRestrictedItems` was true when rebuilding with restricted items enabled and false on the next rebuild with them disabled.
