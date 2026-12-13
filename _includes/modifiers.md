| Modifier | What it does |
| --- | --- |
| [`.id(id)`](set-a-recipe-id.html) | Assign the recipe ID. Remove the old recipe first when reusing its ID. |
{% if include.type == 'shaped' or include.type == 'shapeless' or include.type == 'cooking' or include.type == 'component' %}| [`.group(name)`](group-recipes.html) | Give related recipes the same recipe book group. |
{% endif %}{% if include.type == 'shaped' %}| [`.noMirror()`](disable-recipe-mirroring.html) or [`.kjsMirror(false)`](disable-recipe-mirroring.html) | Require the written orientation of an asymmetric pattern. |
{% endif %}{% if include.type == 'shaped' %}| [`.noShrink()`](disable-recipe-mirroring.html#issues) or [`.kjsShrink(false)`](disable-recipe-mirroring.html#issues) | Both still trimmed a blank outer column in this version. |
{% endif %}{% if include.type == 'shaped' %}| [`.noNotification()`](hide-recipe-notifications.html) or [`.showNotification(false)`](hide-recipe-notifications.html) | Suppress the recipe unlock notification. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.buildingCategory()`](set-a-recipe-category.html) or [`.equipmentCategory()`](set-a-recipe-category.html) or [`.redstoneCategory()`](set-a-recipe-category.html) | Choose Building, Equipment or Redstone. Use just one category. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.category(name)`](set-a-recipe-category.html) | Set the crafting category by name, for example 'equipment'. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.consumeIngredient(filter)`](consume-a-crafting-ingredient.html) | Use up a matching ingredient, including its container. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.customIngredientAction(filter, id)`](customize-a-crafting-remainder.html) | Call a named handler to choose the remainder. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.damageIngredient(filter, amount)`](damage-a-crafting-ingredient.html) | Return a tool with durability used. Omitting the amount costs one point. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.ingredientAction(filter, action)`](keep-a-crafting-ingredient.html#java-action) | Supply an ingredient action object from Java. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.keepIngredient(filter)`](keep-a-crafting-ingredient.html) | Return the matching ingredient unchanged. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.modifyResult(id)`](modify-a-crafting-result.html) | Call a named handler to choose the crafted output. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' %}| [`.replaceIngredient(filter, stack)`](return-an-item-from-crafting.html) | Leave a different stack in the matching slot. |
{% endif %}{% if include.type == 'shaped' %}| [`.pattern(rows)`](change-recipe-ingredients.html#shaped) or [`.key(symbols)`](change-recipe-ingredients.html#shaped) | Replace the rows or the ingredients assigned to their symbols. |
{% endif %}{% if include.type == 'shaped' %}| [`.result(stack)`](change-recipe-ingredients.html#shaped) | Replace the output stack. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' or include.type == 'cooking' or include.type == 'cutting' or include.type == 'smithing' %}| [`.set(key, value)`](set-a-recipe-field.html) | Set one field supported by the recipe schema. |
{% endif %}{% if include.type == 'shaped' or include.type == 'shapeless' or include.type == 'cooking' or include.type == 'cutting' or include.type == 'smithing' %}| [`.merge(fields)`](merge-recipe-json.html) | Merge top-level recipe JSON fields. |
{% endif %}{% if include.type == 'shapeless' %}| [`.ingredients(list)`](change-recipe-ingredients.html#shapeless) | Replace the list of ingredients. |
{% endif %}{% if include.type == 'shapeless' %}| [`.result(stack)`](change-recipe-ingredients.html#shapeless) | Replace the output stack. |
{% endif %}{% if include.type == 'cooking' %}| [`.cookingTime(ticks)`](set-cooking-time.html) or [`.time(ticks)`](set-cooking-time.html) | Set the duration in game ticks. At normal speed, 20 ticks take one second. |
{% endif %}{% if include.type == 'cooking' %}| [`.xp(amount)`](set-cooking-experience.html) or [`.experience(amount)`](set-cooking-experience.html) | Set the recipe’s experience value. |
{% endif %}{% if include.type == 'cooking' %}| [`.category(name)`](set-a-recipe-category.html#cooking) | Set the recipe category to 'food', 'blocks' or 'misc'. |
{% endif %}{% if include.type == 'cooking' %}| [`.ingredient(input)`](change-recipe-ingredients.html#cooking) | Replace the item or tag to cook. |
{% endif %}{% if include.type == 'cooking' %}| [`.result(stack)`](change-recipe-ingredients.html#cooking) | Replace the output stack. |
{% endif %}{% if include.type == 'cutting' %}| [`.ingredient(input)`](change-recipe-ingredients.html#cutting) | Replace the item or tag to cut. |
{% endif %}{% if include.type == 'cutting' %}| [`.result(stack)`](change-recipe-ingredients.html#cutting) | Replace the output stack. |
{% endif %}{% if include.type == 'smithing' %}| [`.template(item)`](change-recipe-ingredients.html#smithing) or [`.base(item)`](change-recipe-ingredients.html#smithing) or [`.addition(item)`](change-recipe-ingredients.html#smithing) | Change the template, the item being upgraded or the upgrade material. |
{% endif %}{% if include.type == 'smithing' %}| [`.result(stack)`](change-recipe-ingredients.html#smithing) | Replace the output stack. |
{% endif %}{% if include.type == 'trim' %}| [`.template(item)`](change-recipe-ingredients.html#trim) or [`.base(item)`](change-recipe-ingredients.html#trim) or [`.addition(item)`](change-recipe-ingredients.html#trim) | Select the trim template, armor and trim material. |
{% endif %}{% if include.type == 'trim' %}| [`.set(key, value)`](add-a-smithing-trim.html#merge-first) | Set a trim ingredient by its schema key, such as 'base' or 'addition'. |
{% endif %}{% if include.type == 'trim' %}| [`.merge(fields)`](add-a-smithing-trim.html#merge-first) | Merge trim fields before calling .set() to preserve both changes. |
{% endif %}{% if include.type == 'component' or include.type == 'special' %}| [`.merge(fields)`](merge-recipe-json.html#specialized) | Supply the JSON fields used by this recipe type. The example above shows the vanilla values. |
{% endif %}{% if include.type == 'component' %}| [`.merge({ category: 'equipment' })`](merge-recipe-json.html#specialized) | Set the recipe book category in the JSON. |
{% endif %}
