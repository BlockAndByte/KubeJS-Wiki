---
title: "Read a fallback from the component map"
topic_id: core.startup.component-default
kind: reference
folders:
  - startup_scripts
---

In the callback passed to `event.modify`, use `item.componentMap.getOrDefault(type, fallback)`. This method belongs to the component map. For a direct item lookup, use [a null check on the item](item-component-fallback.html). The first argument is a component ID. The second is the value to use if the component is absent.

Reading `minecraft:repair_cost` returned the configured 23 instead of the fallback 8. The missing custom model data returned the supplied fallback.

## Issues

> The modification object had no `getOrDefault` method directly. Use the component map. The `componentString` value was `[]` even with a repair cost and custom name present.
