---
title: "Read a mob type ID"
topic_id: core.server.mob-type-id
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getMobTypeId()` returned `undead` and `arthropod` for the corresponding vanilla MobType constants. The separate spawn category lookup `Helpers.mobCategoryByName('monster').getName()` returned `monster`.
