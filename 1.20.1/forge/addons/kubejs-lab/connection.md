---
title: "Check a player\u2019s editor connection"
topic_id: addon.kubejs-lab.connection
kind: reference
addon_id: kubejs-lab
section: Addons
---

Requires [KubeJS Lab 1.0.0-1.20.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-lab/files/10173061).

## What it does

The server can call `Java.loadClass('net.bananemdnsa.kjslab.net.EditorNetwork').canOpen(player)` with the connected server player. It returned `true` with the addon on both sides. This checks availability only. It does not confirm that the browser opened.
