ItemEvents.modifyTooltips(event => {
    event.add('tumblrbumblr:sunken_eye_shard_1',Text.of('This shard of the Sunken Eye was found within the Leviathan\'s bottomless stomach. Its sibling calls from the clouds of Acropolis'))
    event.add('tumblrbumblr:sunken_eye_shard_2',Text.of('This shard of the Sunken Eye was guarded by Scylla. Its sibling cries from the abyss of The Sunken City'))
    event.add('tumblrbumblr:inscribed_tablet',Text.of('A tablet found in the remains of the golem\'s creator. Its inscription bears instructions on nether travel.'))
    event.modify('tumblrbumblr:dragonsteel_upgrade_template', {ctrl: false, shift: false}, tooltip => { // Default Tooltip
    tooltip.insert(1, Text.of('§7Dragonsteel Upgrade'))
    tooltip.insert(2, Text.of(''))
    tooltip.insert(3, Text.of('§7Applies to:'))
    tooltip.insert(4, Text.of(' §9Dragonscale and Dragonbone Equipment'))
    tooltip.insert(5, Text.of('§7Ingredients:'))
    tooltip.insert(6, Text.of(' §9Dragonsteel Ingot'))
  })
    //         Text.of('A crude totem of wilted branches held together by resin. It feels wrong just looking at it.')
})