---
title: "Build a positioned message"
topic_id: addon.pops.message
kind: guide
addon_id: pops
section: Addons
folders:
  - client_scripts
examples:
  - addon.pops.message.example1
---

Requires [Pop 20.1.0](https://modrinth.com/mod/pops/version/fOm3bCGF).

`kubejs/client_scripts/pops_message.js`

## Syntax

Set the duration, content and position on `Pop.create()`. Select `placement(java.lang.String)` explicitly for `middle_left`, then call `build()` to construct the message.

## Example

```javascript
// Build a message when the player enters a world.
ClientEvents.loggedIn(event => {
	// Load the Pop message builder.
	const Pop = Java.loadClass('pro.mikey.mods.pop.PopBuilder')
	// Use five seconds and the middle-left position.
	const message = Pop.create().duration(5).content(Text.of('Harvest'))['placement(java.lang.String)']('middle_left').build()
	console.info(message.content().string + '/' + message.placement().name())
})
```

## What it does

The message contains Harvest and uses the middle-left position. The script prints the message data without displaying it.

## Issues

> Calling placement directly with a string or an enum produced an ambiguous method error. The example selects the String overload explicitly.
