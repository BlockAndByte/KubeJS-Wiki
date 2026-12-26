---
title: Add an item
topic_id: core.startup.add-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-item.example
section: Startup scripts
related:
  - core.startup.item-tooltip
  - core.startup.item-immune
  - core.startup.item-snow
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

`StartupEvents.registry('item', …)` supplies a registration event. Call `event.create` with a namespaced ID in a startup script.

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:token'` | Registry name for the new entry. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register example:token with the settings below.
	event.create('example:token')
})
```

## What it does

Registers one new item, `example:token`, at startup.
