---
title: "Choose a fuel map overload"
topic_id: core.server.fuel-map-overloads
kind: reference
folders:
  - server_scripts
---

For a single item use [Change furnace burn time](stick-fuel.html). For a whole item tag, the data map accepts `addTag(tag, value)` and `addTag(tag, value, replace)`. The first argument selects the tag, the second supplies the fuel value and the optional third argument controls replacement. Use `removeTag(tag)` to remove matching entries.

`clear()` discarded pending additions in the test. `replaceAll()` removed earlier fuel entries, including coal and boats, leaving the new pickaxe entry.

## Issues

> On build 381, directly passing a holder set to the two `add` overloads or to `remove` failed during registry conversion. Iterating over the holders and calling `file['add(net.minecraft.core.Holder,java.lang.Object)'](holder, fuel)` worked for both items. The first argument identifies the item. The second supplies its furnace fuel value.
