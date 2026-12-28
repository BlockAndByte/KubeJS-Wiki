---
title: "Set an essentia filter on a tube"
topic_id: addon.kubethaum.tube-filter
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.tube-filter.example1
---

Prepare a filter tube stack that selects Aer.

Save this in `kubejs/server_scripts/tube-filter.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Essentia.withAspectFilter(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `tube` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |

`Essentia.aspectFilter(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `tube`, `filtered` | Item stack to inspect or change. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let tube = Item.of('thaumaturge:tube_filter')
  // Set the filter on a copy of the tube.
  let filtered = Essentia.withAspectFilter(tube, 'thaumaturge:aer')
  console.info('Original filter ' + Essentia.aspectFilter(tube))
  console.info('New filter ' + Essentia.aspectFilter(filtered))
})
```

## What it does

The source had no filter and returned `null`. The copy returned `thaumaturge:aer`. The test inspected item stacks before placement.

## Issues

A separate [placement test](tube-terra.md) found that the item filter was lost on placement. Check the block before relying on it to separate aspects.

To set the filter after placement, [use a filled phial on the tube](tube-phial.md).
