---
title: "Check an item’s composting chance"
topic_id: core.server.compost-map
kind: reference
folders:
  - server_scripts
---

Get the composting data with `DataMap.of('minecraft:item', 'neoforge:compostables')`. The first argument names the registry. The second names the map.

Use `map.get(item)` with an item from the item registry. Check for `null` before calling `chance()` on the result. Wheat seeds returned a chance of 0.3, or 30%. A diamond hoe had no entry.

## Issues

> Passing the registry object as the first argument to `DataMap.of` or `DataMap.typeOf` produced an ambiguous method error unless the call specified the full Java parameter types. Pass the registry ID string instead. If you already have the registry object, `registry.getDataMap('neoforge:compostables')` also worked.
