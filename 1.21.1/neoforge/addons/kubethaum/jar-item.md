---
title: "Fill and drain a jar item"
topic_id: addon.kubethaum.jar-item
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-item.example1
---

Work with a normal jar as an item stack. Pass each returned stack to the next operation.

Save this in `kubejs/server_scripts/jar-item.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Essentia.itemCapacity(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to inspect or change. |
| `aspect` | `aspect` | Aspect ID to use. |

`Essentia.fillItem(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to inspect or change. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `20` | Maximum units to add. |

`Essentia.drainItem(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `fill.resultingStack()` | Item stack to inspect or change. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `5` | Maximum units to remove. |

`Essentia.itemContents(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `drain.resultingStack()` | Item stack to inspect or change. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let jar = Item.of('thaumaturge:jar_normal')
  let aspect = 'thaumaturge:aer'
  // Read the capacity for Aer.
  let capacity = Essentia.itemCapacity(jar, aspect)
  // Request 20 units of Aer.
  let fill = Essentia.fillItem(jar, aspect, 20)
  // Take five units from the stack returned by the fill.
  let drain = Essentia.drainItem(fill.resultingStack(), aspect, 5)
  let left = Essentia.itemContents(drain.resultingStack()).totalAmount()
  console.info('Capacity ' + capacity + ' moved ' + fill.amountMoved() + ' ' + drain.amountMoved())
  console.info('Remaining ' + left)
})
```

## What it does

The empty jar had room for 250 units. Filling moved 20 and draining moved 5, leaving 15 in the last stack.
