---
title: Add a fluid tag
topic_id: core.startup.fluid-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-tag.example
section: Startup scripts
related:
  - core.startup.fluid-source
  - core.startup.fluid-description
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).tag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_tag'` | Registry name for the new entry. |
| `tag` | `'kubejs:sample_fluids'` | Identifies the tag. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_tag with the settings below.
	event.create('kubejs:fluid_tag').tag('kubejs:sample_fluids')
})
```

### Example with optional settings

Replace `event.create('kubejs:fluid_tag')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:fluid_tag').translucent().noBucket()`

- `.translucent()` Enables translucent fluid rendering.
- `.noBucket()` Skips automatic bucket registration.

## What it does

The source fluid’s tags include `kubejs:sample_fluids`.
