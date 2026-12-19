---
title: Control item capability callbacks
topic_id: addon.kubejs-curios.callbacks
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
section: Addons
---

On a capability created with `CurioCapability.create()`, choose when the capability applies and which callbacks it should run.

| What you want to do | Calls in argument order |
| --- | --- |
| Check the stack before enabling the capability | `hasCurioCapability(enabled)` |
| Handle a change of state | `onStateChange(onStateChange)` |
| Modify attributes or remove them | `modifyAttribute(modifyAttribute)`, `clearAttributes()` |
| Choose an equip sound or a drop rule | `modifyEquipSound(modifyEquipSound)`, `dropRule(dropRule)` |
| Remove a previously registered callback | `clearCurioTick()`, `clearOnEquip()`, `clearOnStateChange()`, `clearOnUnequip()` |

## Older attachment scripts

The legacy `attachCuriosCapability` call returned the builder when registering a new item. On an existing item inside `ItemEvents.modification`, the return value was `undefined`, so end the chain there. On a cow with one slot, the new item supplied 3 armor, the modified emerald supplied 4 and clearing the slot restored 0.

## Check the stack count

Inside the capability predicate, use `stack.getCount()`. In this callback `stack.count` resolved to a function. The single-item condition rejected a stack of two.

## Read the attribute context

The attribute callback received `slotContext`, `identifier`, `stack` and `modifiers` as properties. The context came from the addon. You do not need to construct it.

Direct calls to the capability ran the equip, tick, state-change and unequip handlers. Clearing them removed those callbacks and clearing attributes left zero modifiers. The sound and drop checks used Java return types. They do not show that a plain JavaScript object works as a replacement.
