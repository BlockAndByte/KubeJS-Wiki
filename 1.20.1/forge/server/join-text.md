---
title: "Join text components"
topic_id: core.server.join-text
kind: reference
folders:
  - server_scripts
---

Calling `Text.join` with three components joined their contents directly. Using a dash as the separator produced A-B.

## Issues

A separator and JavaScript array matched two overloads. The explicit form `Text['join(net.minecraft.network.chat.MutableComponent,java.lang.Iterable)'](Text.literal('-'), [a,b])` selected the separator version.
