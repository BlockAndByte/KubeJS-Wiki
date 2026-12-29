---
title: "TooltipJS"
topic_id: addon.tooltipjs.overview
kind: addon
addon_id: tooltipjs
section: Addons
---

TooltipJS 1.0.1 for Minecraft 1.20.1 Forge.

[CurseForge](https://www.curseforge.com/minecraft/mc-mods/tooltipjs/files/7453582)

Start with [a crafting hint and an icon](stick.md) to see a change in the inventory. Each example runs in `kubejs/client_scripts/`. Save the script and restart the client. The first guide logs a height at login. For the others, hover over the item named in the guide.

## Choose an event

- `TooltipJSEvents.itemToolTip` edits text lines before the tooltip is assembled.
- `TooltipJSEvents.gatherComponents` inserts or removes text, icons and custom drawings.
- `TooltipJSEvents.renderToolTip` inspects the assembled components before Minecraft draws them.

Use `tjs$TooltipUtil` to build components and `tjs$KeyMappingUtil` to read key bindings. TooltipJS provides both names directly.

## Examples

- [Build an item tooltip](item.md)
- [Add a crafting hint and an icon](stick.md)
- [Edit tooltip lines in advanced mode](paper.md)
- [Group icons and translated text](book.md)
- [Size and offset a tooltip texture](apple.md)
- [Display player heads in a tooltip](heads.md)
- [Draw a custom tooltip meter](bar.md)
- [Insert and remove tooltip components](coal.md)
- [Read key bindings and modifiers](keys.md)
- [Trace a tooltip through all three events](inspect.md)
