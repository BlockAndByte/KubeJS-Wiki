---
title: Adjust AE2 upgrade slots
topic_id: addon.appliedjs.appliedjs-upgrades
kind: guide
addon_id: appliedjs
folders:
  - startup_scripts
examples:
  - addon.appliedjs.appliedjs-upgrades.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use a stick as a test target for the AE2 upgrade API. Restart Minecraft after saving this startup script.

## Syntax

`event.addSlotSize(target, delta)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Item whose upgrade slot count changes. |
| `delta` | `2` | Change in the number of upgrade slots. |

`event.setMaxInstalledCount(card, target, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `card` | `'ae2:speed_card'` | Upgrade card whose installed count is capped. |
| `target` | `'minecraft:stick'` | Item that accepts the specified upgrade card. |
| `count` | `2` | Maximum number of copies that can be installed. |

In `AE2Events.upgrades`, `addSlotSize(target, delta)` adds slots. `setMaxInstalledCount(card, target, count)` sets the speed card limit for the test target.

## Example

```javascript
// Configure the machine inventory that AE2 builds for this test target.
AE2Events.upgrades(event => {
	// Add two slots and then one more to the base size.
	// ID, delta.
	event.addSlotSize('minecraft:stick', 2)
	// ID, delta.
	event.addSlotSize('minecraft:stick', 1)
	// Limit speed cards to two.
	// Card, machine, delta.
	event.setMaxInstalledCount('ae2:speed_card', 'minecraft:stick', 2)
})
```

## What it does

AE2 built a five-slot inventory from a base size of two. Its speed card limit was two. The apple control kept two slots and a limit of zero. A stick still has no machine screen.
