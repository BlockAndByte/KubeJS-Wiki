---
title: "Register a fictional element"
topic_id: addon.kubejs-alchemistry-chemlib.element
kind: guide
addon_id: kubejs-alchemistry-chemlib
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-alchemistry-chemlib.element.example1
---

Requires [KubeJS Alchemistry and ChemLib 1.20.1-1.0-R](https://modrinth.com/mod/kubejs-alchemistry-chemlib/version/3TRpqoUM).

`kubejs/startup_scripts/kubejs-alchemistry-chemlib_element.js`

## What it does

The item registry contains `kubejs:sample_element`. The example sets a hexadecimal color, abbreviation and atomic number and marks the fictional element as artificial.

```javascript
// Add an element to the item registry.
StartupEvents.registry('item', event => {
	// Use sample_element as the item ID and chemlib:element as its builder type.
	event.create('sample_element', 'chemlib:element')
		.elementColor('33AAFF')
		.abbreviation('Ex')
		.atomicNumber(130)
		.artificial()
})
```
