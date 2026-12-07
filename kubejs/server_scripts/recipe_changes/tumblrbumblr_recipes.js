ServerEvents.recipes(event => {
    event.shapeless(Item.of("minecraft:string",1),[
        "minecraft:cobweb"
    ])
    event.shaped(Item.of('tumblrbumblr:inscribed_tablet', 2), [
    'SSS',
    'STS',
    'SSS'
  ],
  {
    T: 'tumblrbumblr:inscribed_tablet',
    S: 'minecraft:blackstone'
  })
})