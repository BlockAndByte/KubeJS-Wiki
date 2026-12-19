---
title: Adjust the client theme and scale
topic_id: addon.kubeui.preferences
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Window and font scaling are independent. Each returned 2 for an input of 5 and 0.5 for 0.1. Both kept 1.5 unchanged and returned to 1 after a reset.

| What you want to do | Calls in argument order |
| --- | --- |
| Choose colors or a named theme | `KubeUI.setTheme(titleColor, accentColor, textColor)`, `KubeUI.setTheme(name)`, `KubeUI.setTheme(name, persist)` |
| Define a preset, reset or preview | `KubeUI.registerThemePreset(name, titleColor, accentColor, textColor)`, `KubeUI.resetTheme()`, `KubeUI.previewTheme(name, durationMs)` |
| Change or read the interface scale | `KubeUI.setScale(scale)`, `KubeUI.setScale(scale, persist)`, `KubeUI.resetScale()`, `KubeUI.getScale()` |
| Change or read the font scale | `KubeUI.setFontScale(scale)`, `KubeUI.setFontScale(scale, persist)`, `KubeUI.resetFontScale()`, `KubeUI.getFontScale()` |
| Reserve or release space along an edge | `KubeUI.reserveSafeArea(edge, pixels)`, `KubeUI.clearSafeArea(edge)` |

Previewing `light` returned true. An unknown preset returned false. Reserving 12 on the left changed that margin to 12 and clearing it restored zero.
