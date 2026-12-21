---
title: "Provide a default for a missing item component"
topic_id: core.startup.item-component-fallback
kind: reference
folders:
  - startup_scripts
---

Read the component with `item.get(id)` inside `ItemEvents.modification`. Store the result in `value` and use `value == null ? fallback : value` to preserve zero. Alternatively, [read a fallback from the component map](component-default.html). This kept a diamond sword’s repair cost of zero and returned 17 for missing custom model data.

## Issues

> The generated declarations listed `getOrDefault`, but the item modification object did not expose it in this build.
