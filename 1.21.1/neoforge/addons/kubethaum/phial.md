---
title: "Check how much a phial accepts"
topic_id: addon.kubethaum.phial
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.phial.example1
---

Check the amount actually moved when the request exceeds the capacity of a phial.

Save this in `kubejs/server_scripts/phial.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Essentia.fillItem(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `phial` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |
| `amount` | `20` | Maximum units to add. |

`Essentia.drainItem(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `fill.resultingStack()` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |
| `amount` | `5` | Maximum units to remove. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let phial = Item.of('thaumaturge:phial')
  // Request 20 units of Aer.
  let fill = Essentia.fillItem(phial, 'thaumaturge:aer', 20)
  // Try to take only half the contents.
  let drain = Essentia.drainItem(fill.resultingStack(), 'thaumaturge:aer', 5)
  console.info('Phial ' + fill.amountMoved() + ' ' + drain.amountMoved())
})
```

## What it does

The phial accepted 10 units. The request to drain 5 moved zero. Check `amountMoved()` before crediting a destination.
