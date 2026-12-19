---
title: Choose inputs for a form
topic_id: addon.kubeui.controls
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Use these calls on the builder from [the workshop form](kubeui-screens.md). The calls below created controls. For a working form, give each field its own ID so you can [read its value](kubeui-values.md).

| What you want to do | Calls in argument order |
| --- | --- |
| Show translated text with a fallback | `buttonKey(langKey, fallbackText, onClick)`, `labelKey(id, langKey, fallbackText)`, `toggleKey(id, langKey, fallbackText, initial, onChange)`, `textFieldKey(id, initialValue, hintLangKey, hintFallback, onChange)`, `textAreaKey(id, initialValue, hintLangKey, hintFallback, height, onChange)`, `badgeKey(langKey, fallbackText, color)` |
| Choose one option or several | `radioGroup(id, options, initial, onChange)`, `checkboxGroup(id, options, initialSelected, onChange)`, `searchableDropdown(id, options, initial, onChange)`, `multiSelectDropdown(id, options, initialSelected, onChange)` |
| Enter notes or search | `textArea(id, initialValue, hint, height, onChange)`, `searchBox(id, onQueryChange)` |
| Pick a color, date or resource | `colorPicker(id, initial, onChange)`, `datePicker(id, initialYear, initialMonth, initialDay, onChange)`, `resourcePicker(id, kind, initial, onChange)` |
| Select a range or move in increments | `rangeSlider(id, min, max, initialLow, initialHigh, onChange)`, `steppedSlider(id, steps, initial, onChange)` |
| Capture a key | `keybindCapture(id, initial, onChange)`, `hotkey(key, onTrigger)` |
| Display text or status | `richText(id, text)`, `richText(id, text, onClick)`, `badge(text, color)`, `spinner(id)` |
| Draw an image or provide a custom control | `image(texture, width, height)`, `custom(type, args)` |
| Preview an entity or block | `entityPreview(entityType)`, `blockPreview(block, count)` |
| Show an item or recipe ingredient | `item(item, count)`, `item(item, count, onClick)`, `recipeSlot(id, itemIds)`, `recipeSlot(id, itemIds, onClick)` |

## When to build previews

Build item and block previews after joining a world. Both item overloads and the block preview created item elements there. At the title screen the item components were still unbound.

## Read the rendered controls

The radio group marked the selected option with an arrow. The checkbox group showed a separate check for each choice. A range of 3 to 7 displayed both handles. The color picker showed white as `#FFFFFF`. The block preview displayed a stone item with a stack count of 2. The cow preview clipped the top of the head at the tested size.
