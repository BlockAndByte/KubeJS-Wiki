---
title: Customize items and death drops
topic_id: addon.kubejs-curios.items
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
  - server_scripts
section: Addons
---

Checked with KubeJSCurios 2.0.0 and KubeJS 26.1.2-8.0.9.

## Customize an existing item

In `ItemEvents.modification`, use `setCurioCapability` to attach behavior to an item. A second modification using `wrapCurioCapability` preserved the original tick handler. The original tick ran first, followed by its after-tick handler and then the wrapper’s after-tick handler.

The capability’s `canDrop` predicate returned a drop rule of `ALWAYS_DROP` for true and `ALWAYS_KEEP` for false. This tests how the rule is selected. Other handlers can affect the final drops.

## Override a death drop

On a cow with a custom slot, `CuriosJSEvents.change` reported an emerald and then a diamond as the equipment changed. After the emerald was put back, `CuriosJSEvents.dropRules` applied an `always_drop` override to it. The `drops` event followed and one emerald appeared in the world despite the item’s own keep rule.

## Override item behavior

Attaching a new capability with `setCurioCapability` replaced the earlier break handler. Calling the use and break hooks ran only the current handlers. Separate slot and attribute tooltip handlers returned different text. The Fortune and Looting hooks returned 3 and 2 respectively. These are callback results. Actual loot distribution and visible tooltips were outside this check.
