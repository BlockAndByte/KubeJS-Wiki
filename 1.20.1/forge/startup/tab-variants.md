---
title: "Display two variants in a creative tab"
topic_id: core.startup.tab-variants
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tab-variants.example1
---

Save this in `kubejs/startup_scripts/tab-variants.js`. Restart the server.

## Syntax

`.content(callback)` returns two stacks with different rank data.

## Example

```javascript
// Pass the creative tab registry and its callback.
StartupEvents.registry('creative_mode_tab',event=>{
	// Create the Examples tab.
	event.create('examples').displayName('Examples')
		// Use a diamond hoe for the tab icon.
		.icon(()=>Item.of('minecraft:diamond_hoe'))
		// Return two sticks with separate rank tags of one and two.
		.content(()=>[Item.of('minecraft:stick',{rank:1}),Item.of('minecraft:stick',{rank:2})])
})
```

## What it does

The Examples tab contained two sticks with different rank values after the client rebuilt creative tabs.

## Issues

> In a separate item registration, the `subtypes()` callback received zero calls and the creative inventory contained only the plain item. Listing variants explicitly in the tab worked. This test covers the creative inventory only.
