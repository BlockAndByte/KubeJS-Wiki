---
title: "Select a portal ignition object"
topic_id: addon.portaljs.select-a-portal-ignition-object
kind: guide
addon_id: portaljs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.portaljs.select-a-portal-ignition-object.example1
---

Requires [PortalJS 1.21.1-1.2.0](overview.md).

Save this in `kubejs/startup_scripts/portaljs_select-a-portal-ignition-object.js`. Restart Minecraft.

## Syntax

`customPortalBlock(supplier)` requests a portal block from a callback. `customIgnitionSource(source)` accepts a portal ignition object. Use the explicit signature shown here because the short call with the fire object matched two overloads.

## Example

```javascript
// Compare two frame ignition sources and check a block override.
PortalEvents.register(event => {
	// Read registered portal links from the underlying portal API.
	const links = Java.loadClass('net.kyrptonaught.customportalapi.CustomPortalApiRegistry')
	// Read the fire source object required by the object overload.
	const sources = Java.loadClass('net.kyrptonaught.customportalapi.portal.PortalIgnitionSource')
	// Register the reference frame with water ignition.
	event.create().frameBlock('minecraft:emerald_block')
		.lightWithWater()
		.setDestination('minecraft:the_nether')
	// Request the reference block for an iron frame with fire ignition.
	event.create().frameBlock('minecraft:iron_block')
		['customIgnitionSource(net.kyrptonaught.customportalapi.portal.PortalIgnitionSource)'](sources.FIRE)
		.customPortalBlock(() => links.getPortalLinkFromBase(Blocks.EMERALD_BLOCK).getPortalBlock())
		.setDestination('minecraft:the_nether')
})
```

## What it does

The iron link matched fire and rejected water. This checks the registered link before ignition or travel.

## Issues

> PortalJS replaces the supplied `customPortalBlock` callback during registration. Both frame links returned the same default block. A separate supplier with a call marker never ran when the registered link requested its block. Matching blocks alone cannot confirm that the override worked.
