ServerEvents.recipes(event => {
    [
        'createoreexcavation:drilling/diamond',
        'createoreexcavation:drilling/hardened_diamond'
    ].forEach((recipeID) => event.remove({id: recipeID})),

    event.recipes.createoreexcavation.drilling('tumblrbumblr:dirty_raw_diamond','createoreexcavation:ore_vein_type/diamond',1200).stress(512).id('tumblrbumblr:dirty_raw_diamond_vein'),
    event.recipes.createoreexcavation.drilling(['tumblrbumblr:dirty_raw_diamond',CreateItem.of("createoreexcavation:raw_diamond",0.1)],'createoreexcavation:ore_vein_type/hardened_diamond',400).stress(1024).id('tumblrbumblr:dirty_hardened_diamond_vein'),
    event.recipes.create.crushing(['tumblrbumblr:dirty_diamond_dust', CreateItem.of("tumblrbumblr:crushed_diamond",0.5)],'tumblrbumblr:dirty_raw_diamond'),
    event.recipes.minecraft.blasting("tumblrbumblr:crushed_diamond", "tumblrbumblr:dirty_diamond_dust"),
    event.recipes.minecraft.crafting_shapeless('diamond',["4x tumblrbumblr:crushed_diamond"])
}
)