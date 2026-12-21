---
title: "Set the color of an item bar"
topic_id: core.startup.bar-color
kind: reference
folders:
  - startup_scripts
---

In `ItemEvents.modification`, pass a callback to `item.barColor`. It receives the stack and returns a KubeJS color.

The tested callback `s => Color.rgba(34, 68, 102, 255)` supplies red, green, blue and alpha in that order. The stack reported the RGB value `#224466`. The check reads the color property. It does not establish whether the bar is visible.

## Issues

> Returning the raw number `0x224466` caused a Java type error when reading the bar color. Return a color object instead.
