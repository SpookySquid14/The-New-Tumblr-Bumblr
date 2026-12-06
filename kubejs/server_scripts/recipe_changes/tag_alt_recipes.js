ServerEvents.recipes(event => {
  //Convert any Chest into Vanilla
  event.shapeless(Item.of('minecraft:chest', 1), [
    '#c:chests/wooden'
  ])

  event.replaceInput(
    {id:'farmersdelight:organic_compost_from_tree_bark'},
    'farmersdelight:tree_bark',
    '#immersive_weathering:bark'
  )

  //Craft vanilla ladders from Sticks
  event.shaped(Item.of('minecraft:ladder', 3), [
    'P P',
    'PPP',
    'P P'
  ],
  {
    P: 'minecraft:stick'
  })
  //Craft chests from ANY planks
  event.shaped(Item.of('minecraft:chest', 1), [
        'PPP',
        'P P',
        'PPP'
  ],
  {
        P: '#minecraft:planks'
  })
  //Craft bookshelves from any planks
  event.shaped(Item.of('minecraft:bookshelf', 1), [
        'PPP',
        'BBB',
        'PPP'
  ],
  {
        P: '#minecraft:planks',
        B: 'minecraft:book'
  })
})
