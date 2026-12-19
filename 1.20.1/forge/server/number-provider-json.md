---
title: "Serialize a loot number range"
topic_id: core.server.number-provider-json
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.numberProviderJson({min: 2, max: 6})` produced a uniform range with both bounds intact.

## Issues

Passing the uniform generator from `Helpers.numberProviderOf({min: 2, max: 6})` into the same JSON helper produced `0.0`. Pass the range object directly.
