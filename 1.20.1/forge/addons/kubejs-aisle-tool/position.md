---
title: "Read a stored selection corner"
topic_id: addon.kubejs-aisle-tool.position
kind: reference
addon_id: kubejs-aisle-tool
section: Addons
---

Requires [KubeJS Aisle Tool 1.0.3](https://www.curseforge.com/minecraft/mc-mods/kubejs-aisle-tool/files/7543948).

## What it does

The selection tool has the item ID `structuretokubejsaisles:copy_tool`. For a tool stack, `CopyToolItem.getPosFromStack(stack, "copytool_pos1")` reads its first corner. The first argument is the tool stack and the second is the position key. The test read height 64 and received `null` for an unset `copytool_pos2`. The class is `net.oktawia.structruretokubejsaisles.items.CopyToolItem`.
