ServerEvents.recipes(event => {
    [
        'createoreexcavation:drilling/emerald'
    ].forEach((recipeID) => event.remove({id: recipeID})),

    event.recipes.createoreexcavation.drilling('tumblrbumblr:dirty_raw_emerald','createoreexcavation:ore_vein_type/emerald',1200).stress(512).id('tumblrbumblr:dirty_raw_emerald_vein'),
    event.recipes.create.crushing(['tumblrbumblr:dirty_emerald_dust', CreateItem.of("tumblrbumblr:crushed_emerald",0.5)],'tumblrbumblr:dirty_raw_emerald'),
    event.recipes.minecraft.blasting("tumblrbumblr:crushed_emerald", "tumblrbumblr:dirty_emerald_dust"),
    event.recipes.minecraft.crafting_shapeless('emerald',["4x tumblrbumblr:crushed_emerald"])
}
)