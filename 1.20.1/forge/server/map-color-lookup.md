---
title: "Look up a map color by name"
topic_id: core.server.map-color-lookup
kind: reference
folders:
  - server_scripts
---

With `dev.latvian.mods.kubejs.block.MapColorHelper` loaded as Maps, `Maps.of('COLOR_RED')` resolved to color_red. An unknown name returned none. Calling `Maps.reverse(color).name()` recovered a working lookup name for each of the 16 dye map colors.
