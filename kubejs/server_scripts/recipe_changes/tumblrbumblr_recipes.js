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
    S: 'tumblrbumblr:inscribed_tablet',
    T: 'minecraft:blackstone'
  })
})