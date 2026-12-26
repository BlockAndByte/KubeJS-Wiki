---
title: Configure menus and drag targets
topic_id: addon.kubeui.interaction
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Use these calls on the builder from [the workshop form](kubeui-screens.md). Use a list for a fixed menu. For choices that depend on the open form, pass a function that supplies the entries.

| What you want to do | Calls in argument order |
| --- | --- |
| Attach menu choices and a selection callback | `contextMenu(items, onSelect)`, `contextMenu(itemsSupplier, onSelect)` |
| Connect a drag source to a target | `draggableFrom(payload)`, `dropTarget(onDrop)` |
| Register undo, double-click or hover behavior | `undoable()`, `onDoubleClick(onDoubleClick)`, `hoverPreview(delayMs, children)` |

## Choosing the menu overload

A function passed to `contextMenu` can be mistaken for a list. Use the list form for a fixed menu.

## Check what a gesture delivers

Dragging stone delivered the value `stone`. Moving Iron from index 0 to index 2 changed the list to Gold, Diamond, Iron. A double click fired once. The context menu returned Iron, and Ctrl+Z restored the previous value. Hovering over the preview button displayed the preview below it.
