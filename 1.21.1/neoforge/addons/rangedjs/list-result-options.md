---
title: "List Result options"
topic_id: addon.rangedjs.list-result-options
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.list-result-options.example1
---

Requires [RangedJS 1.3.1-neoforge-1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_list-result-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('com.vomiter.rangedjs.item.context.UseContext$Result')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `DEFAULT`. The declared options in this build were `DEFAULT`, `DENY`, `ALLOW`.
