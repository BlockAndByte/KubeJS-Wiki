---
title: "Check an advancement criterion"
topic_id: addon.advancementjs.criterion
kind: reference
addon_id: advancementjs
section: Addons
---

Requires [AdvancementJS 2.9.4](https://modrinth.com/mod/advancementjs/version/VQzrob7v).

## What it does

`AdvHelper.advDone` reported false after revoking `minecraft:story/mine_stone` and true after granting it. The criterion `get_stone` also returned true when checked by resource ID or by advancement object. With the object, the test selected the exact method `advDone(net.minecraft.server.level.ServerPlayer,net.minecraft.advancements.Advancement,java.lang.String)`.
