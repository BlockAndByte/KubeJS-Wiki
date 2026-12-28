---
title: "Read and copy the aspect filter on a tube item"
topic_id: addon.kubethaum.tube-filter
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.tube-filter.example1
---

Compare the filter on two item stacks in the server log. This example only reads and changes item data.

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

The original stack returned `null`. The copy returned `thaumaturge:aer`. This checks the item in memory only. For a placed tube, see [Set a filter with a filled phial](tube-phial.md).
