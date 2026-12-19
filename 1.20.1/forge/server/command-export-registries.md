---
title: "Export registry and mod data"
topic_id: core.server.command-export-registries
kind: reference
folders:
  - server_scripts
---

`/kjs export` reloaded the server data and wrote files under `local/kubejs/export`. The index included `mods.json` and `registries/item.json`. The first listed Minecraft and KubeJS, and the second mapped `minecraft:diamond_hoe` to `net.minecraft.world.item.HoeItem`. The export uses the same output directory each time.
