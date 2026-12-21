---
title: "Applied KubeJS"
topic_id: addon.applied-kubejs.overview
kind: addon
addon_id: applied-kubejs
section: Addons
---

Applied KubeJS v1.0.0 for Minecraft 1.20.1 Forge.

[Modrinth](https://modrinth.com/mod/applied-kubejs/version/zQj5KHOz)

## Examples

- [Check AE2 and KubeJS availability](checks.md)
- [Find a network after chunk loading](discover-grid.md)
- [Read the amount in ME storage](storage-snapshot.md)
- [Select an inscriber overload](inscriber-arguments.md)

## Detect a crafting terminal

In startup scripts, use `ForgeEvents.onEvent` for `net.minecraftforge.event.entity.player.PlayerContainerEvent$Open`. Check `event.container` against `appeng.menu.me.items.CraftingTermMenu` with `instanceof`. A powered crafting terminal matched. A vanilla chest did not.

## Issues

> The `AE2Events.terminalOpened` adapter checks for the word `terminal` in the menu class name. In AE2 15.4.12, `CraftingTermMenu` and `MEStorageMenu` both fail that check.
