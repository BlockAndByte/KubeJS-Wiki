---
title: Arrange lists and panels
topic_id: addon.kubeui.layout
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Use these calls on the builder from [the workshop form](kubeui-screens.md). For repeated rows, supply a renderer that adds the controls for each entry. Repeating three entries produced three elements. A true condition included its label.

| What you want to do | Calls in argument order |
| --- | --- |
| Separate groups of fields | `divider()`, `spacer(height)`, `panelBackground(texture)` |
| Divide a panel into columns or panes | `grid(columns, children)`, `splitPane(width, height, initialRatio, first, second)` |
| Keep long content in a scrolling area | `scrollPanel(maxHeight, children)` |
| Include or repeat content | `when(condition, then)`, `repeat(count, body)` |
| Build a list or table | `list(id, items, renderer)`, `table(id, columnLabels, columnWidths, rows)`, `table(id, columnLabels, columnWidths, rows, onSort)` |
| Allow selection or reordering | `reorderableList(id, items, renderer, onReorder)`, `selectableList(id, items, renderer, onSelectionChange)` |
| Group rows or split them across pages | `groupedList(id, items, groupOf, renderer)`, `paginatedList(id, items, onLoadMore, renderer)` |
| Show a hierarchy | `tree(id, rootNodes, childrenOf, renderer)` |
| Add a chart or map | `chart(id, kind, values)`, `chart(id, kind, values, labels)`, `map(id, radius)` |
| Divide a form into sections | `tab(name, children)`, `accordion(title, children)`, `accordion(title, initiallyExpanded, children)` |
| Guide the user through steps | `breadcrumb(steps, onSelect)`, `wizard(stepNames, renderer)`, `wizard(stepNames, renderer, canAdvance)` |



## Compare visual displays

A line chart connected three values with marked points. The bar chart drew one labeled bar per value. A map over flat sandstone showed the terrain, north marker and player position. A six-row scroll panel showed four rows and a scrollbar at the tested height.

## Navigate a wizard and a list

Next opened step 2 of 2. Previous returned to the first step. Finish stayed disabled in this example. Expanding Details revealed the extra content. Load more added one emerald entry with one callback. The world map accepted a scroll event.
