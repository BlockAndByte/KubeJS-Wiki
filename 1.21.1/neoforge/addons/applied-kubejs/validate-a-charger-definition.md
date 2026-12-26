---
title: "Validate a charger definition"
topic_id: addon.applied-kubejs.validate-a-charger-definition
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.validate-a-charger-definition.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_validate-a-charger-definition.js`. Restart Minecraft.

## Syntax

`charger(input, result)` builds JSON. `isValid(recipe)` checks the definition before registration.

## Example

```javascript
// Validate a charger definition without installing it.
ServerEvents.loaded(event => {
	// Create an Applied KJS recipe builder.
	const builder = new (Java.loadClass('com.rollylindenshnizzer.appliedkjs.AppliedKJSRecipeBuilders'))()
	// Supply the uncharged crystal and the charged result.
	const recipe = builder.charger('ae2:certus_quartz_crystal', 'ae2:charged_certus_quartz_crystal')
	console.info('Valid charger: ' + builder.isValid(recipe))
})
```

## What it does

The original Certus Quartz charging pair passed validation. No charger needs to be placed to run the check.
