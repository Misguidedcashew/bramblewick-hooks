"""Fairy Mischief encounters: the source text for the journal and roll table.

Inline markup: **bold**, *italic*. Run build.py to regenerate the pack JSON and the Markdown copy.
"""

TITLE = "Fairy Mischief — Random Encounters"
TABLE_NAME = "Fairy Mischief (d20)"

INTRO = {
    "name": "How to Use & Fairy Rules",
    "sections": [
        ("p", "Twenty non-combat fairy encounters for the wilds of Alderwyn. None of them is a fight. Fairies want attention, a laugh, a bargain or something shiny, and every encounter can be solved by talking, playing along, trading or being clever."),
        ("h", "Using the table"),
        ("p", "Roll on **Fairy Mischief (d20)** whenever a region's encounter table sends you here. Each entry notes the regions it suits best, but most work anywhere outdoors. If a result doesn't fit where the party is (a bridge with no river nearby), reroll or shift the details."),
        ("p", "Each encounter takes 10 to 20 minutes at the table. The DCs are suggestions: **Easy 12, Moderate 15, Hard 18.** Use Group Checks where the whole party is involved."),
        ("h", "What fairies are like"),
        ("ul", [
            "About a hand high, with moth or dragonfly wings. They dress in whatever they can find: acorn caps, thistledown, a beetle shell for a breastplate, a stolen button for a shield.",
            "**They can't be fought.** Swat, stab or shoot one and it bursts into a puff of thistledown, then reappears a moment later somewhere annoying (on your head, in your pack, inside your helmet) and is now offended.",
            "**They never tell a plain lie,** but they love a technicality. Anything a fairy says is true in the most unhelpful way possible.",
            "**Fair is fair.** A gift must be answered with a gift, and a bargain, once struck, is binding. Break one and the fairy lays a Petty Curse (below).",
            "**Cold iron** makes them sneeze and keeps them at arm's length. Holding out an iron horseshoe or a smith's nail makes a fairy back off, but it's very rude, and they remember.",
            "They are dreadful gossips. They know a little about everything and will happily tell you all of it, slightly wrong.",
            "**The Silver Standard:** fairies love to tease about the missing heroes. \"Oh, we know *exactly* where they are,\" says every fairy. \"They're lost.\" That is all they ever say about it.",
        ]),
        ("h", "d6 Petty Curses"),
        ("p", "For breaking a bargain, insulting a fairy, or swatting one. Each lasts until the next dawn, or until the hero apologises out loud to the nearest flower."),
        ("ol", [
            "Your bootlaces come undone every time you stand up.",
            "Everything you say comes out as a question? Even when you're sure?",
            "A small, enthusiastic bird follows you around and sings whenever you try to be quiet (one bane on Stealth checks).",
            "Your food tastes faintly of cabbage. All of it. Even the cake.",
            "Your hair or feathers stand straight up and will not lie flat, whatever you do.",
            "You can't stop humming the same four notes. Everyone else starts humming them too.",
        ]),
        ("h", "d6 Fairy Gifts"),
        ("p", "For winning a game, keeping a bargain, or simply being good company."),
        ("ol", [
            "A thimble of dew that cures a hangover or one bout of hiccups.",
            "An acorn that, planted at a campsite, makes the ground soft and dry for one night (the party wakes well rested).",
            "A tiny silver bell. Ring it and a fairy turns up within the hour to answer one question, truthfully but unhelpfully.",
            "A pocket of the hero's pack that is always slightly warm. Excellent for pies.",
            "A four-leaf clover. Once, the hero may reroll one die on a skill check. Then it wilts.",
            "Directions. The party's next day of travel in this region takes half the usual time, because a fairy shows them all the shortcuts.",
        ]),
        ("h", "GM note"),
        ("p", "*Fairies are new to Alderwyn's canon (added December 2026). Their rules above, and the fairy names in these encounters, are my invention. Change anything you like.*"),
    ],
}

# Each encounter: title, fairy, where, read (read-aloud paragraphs), dialogue [(speaker, line)], running [paragraphs or ("ul", [...])], hooks (optional list of PC notes)
ENCOUNTERS = [
    {
        "title": "The Toll Toadstool",
        "where": "Any woodland: the Thornwood, the Whisperwood, the Tinker's Weald, the Pink Acre.",
        "read": [
            "The path ahead runs straight through a ring of white-spotted toadstools, each about knee high. They're too neat to be natural, spaced like the posts of a fence. On the biggest one sits a fairy no taller than your hand, wearing an acorn cap and holding a pine needle like a pike. She bangs the butt of it on the toadstool three times.",
        ],
        "dialogue": [
            ("Bramble Tollwick", "Halt! This is a toll ring, by order of me. Nobody passes without paying the toll."),
            ("Bramble Tollwick", "Gold? Pfah. What would I do with gold? It's heavier than I am. The toll is one compliment each. A *good* one. To me."),
            ("Bramble Tollwick", "\"Nice hat\"? That's it? I made this hat. Out of an acorn. With my *teeth*. Try again."),
            ("Bramble Tollwick", "Oh, that's lovely. Say it again, slower, so I can remember it."),
            ("Bramble Tollwick (if they try to walk round)", "Walk round, then. It's a big ring. It goes all the way round the wood. You'll be back here by teatime."),
        ],
        "running": [
            "Each hero must pay the toll with a compliment. Let the players actually say them. A good one passes; a lazy one gets sent back to try again. A hero who struggles can roll **Performance or Diplomacy (DC 12)** to come up with something flowery.",
            "If the party tries to go around the ring, they find themselves walking back into it from the other side, however they go. Stepping over it gives the same result.",
            "**If everyone pays:** Bramble bows and waves them through, and gives the hero with the best compliment a **Fairy Gift** (roll d6).",
            "**If anyone is rude:** that hero gets a **Petty Curse** and Bramble lets them pass anyway, \"so everyone can see.\"",
        ],
    },
    {
        "title": "The Boots in the Tree",
        "where": "Any overnight camp, anywhere.",
        "read": [
            "You wake to find that everyone's boots are gone. After a short and grumpy search you spot them hanging from the branches of a tree at the edge of camp, tied together by the laces in one long string, like bunting. There's a smell of fresh bread. Someone has left a neat row of tiny, very well-made shoes on a flat stone by the fire, each about the size of a thumbnail.",
        ],
        "dialogue": [
            ("Pip Laceleaf (from the branches)", "Morning! We swapped. Fair's fair. Those are excellent shoes, those are. Best stitching in the wood."),
            ("Pip Laceleaf", "Too small? Well, *yours* were too big for us, and you don't hear us complaining. We had to wear them six to a boot."),
            ("Pip Laceleaf", "I'll swap back, but it's got to be a swap. Something for something. That's the rule."),
            ("Pip Laceleaf (on getting something good)", "Ooh! Done. Down they come. Mind your heads."),
        ],
        "running": [
            "The boots hang about twenty feet up. A hero can climb for them (**Athletics, DC 15**), but each boot is tied to the next in a long knotted chain, and untangling the whole lot takes an hour (**Athletics or Stealth, DC 12**, to do it in half the time).",
            "The easy way is to trade. Pip wants something small and interesting: a button, a ribbon, a song, a spoon, a piece of pie. Anything given freely works. The fairy shoes go back on the stone.",
            "**If the party trade:** the boots come down, each laced a little more neatly than before. Pip leaves one tiny shoe behind as a keepsake.",
            "**If the party take the boots back without trading:** the hero who climbed gets a **Petty Curse** (roll d6; the bootlaces one is especially fitting).",
        ],
    },
    {
        "title": "The Riddle on the Stile",
        "where": "Farmland and lanes: the Larkspire Vale, the Buttercombe Downs, the Clovermere Lowlands, the Bluehollow Wolds.",
        "read": [
            "The lane crosses a field wall by way of a wooden stile. Sitting on the top step, swinging his legs, is a fairy in a coat made from a single red leaf. He has a reed pipe tucked behind one ear and a smug look. As you get close he stands up on the stile and spreads his arms to block it, which doesn't block very much.",
        ],
        "dialogue": [
            ("Tumble Hayseed", "Stop! You may not cross until you answer my riddle. That's the law. I'm not sure whose, but it is."),
            ("Tumble Hayseed", "Here it is. \"I have a face but never smile. I have hands but never wave. I live in the hall of the Muddy Boot and I tell you when it's time to go home, and you never listen.\" What am I?"),
            ("Tumble Hayseed (on the right answer, a clock)", "Hmph. Somebody's been in a tavern. All right, here's a harder one."),
            ("Tumble Hayseed", "\"The more of me you take, the more of me you leave behind.\" What am I?"),
            ("Tumble Hayseed (on the right answer, footsteps)", "Yes, yes, footsteps. Fine. Go on, cross. You're very clever and I don't like it."),
            ("Tumble Hayseed (on a wrong answer)", "Wrong! Ha! Now you have to ask *me* one. If I get it, you go round by the gate. It's a mile."),
        ],
        "running": [
            "Let the players answer the riddles themselves. If they're stuck, a hero can roll **Society or Awareness (DC 15)** for a hint.",
            "If they get one wrong, they must ask Tumble a riddle back. He's dreadful at riddles. Any riddle the players ask stumps him, and he gets crosser and crosser guessing (\"Is it a goat? It's a goat. It's *always* a goat.\")",
            "**If the party win:** Tumble lets them over the stile and, sulking, gives them a **Fairy Gift** (roll d6).",
            "**If they climb over the wall instead:** that's allowed, technically. Tumble follows them for the rest of the day asking riddles.",
        ],
    },
    {
        "title": "The Pie Thieves",
        "where": "Anywhere the party is carrying food. Best when someone has packed something nice.",
        "hooks": ["**Diesa:** she packs one more day of food than anyone expects. It's her extra day of food that's gone."],
        "read": [
            "When you stop to eat, the food bag is lighter than it should be. A whole pie is gone, and so is a wedge of cheese and the good bread. In their place someone has left a neat line of crumbs leading off into the long grass, and next to the bag is a slip of birch bark with writing on it in very small, very careful letters. It reads: IOU.",
        ],
        "dialogue": [
            ("A tiny voice from the grass", "Shh! They're coming! Look busy!"),
            ("Mossy Crumblewing (mouth full)", "Ah. Hello. This isn't what it looks like. It's *exactly* what it looks like, but it isn't."),
            ("Mossy Crumblewing", "We left an IOU! That's proper. That's how the big folk do it. We saw a man in Mistlewade do it and nobody hit him at all."),
            ("Mossy Crumblewing", "Whoever made this pie, we would like to speak to them about a position as cook to the Midsummer Court. The pay is dew and compliments."),
            ("Mossy Crumblewing", "What do we owe you? We owe you a favour. A proper one. Say \"Mossy, I'm calling in the pie\" and we'll come."),
        ],
        "running": [
            "The crumbs lead fifty yards into the grass, to where a dozen fairies are holding a feast on an upturned flowerpot. The pie is mostly gone. They are very full and very happy.",
            "The fairies can't pay in coin, but they'll owe a **Pie Favour**: once, the party can call Mossy by name and the fairies will do one small job (fetch something small, carry a message, distract a guard, untie a knot).",
            "If the cook is praised, the fairies insist on a recipe. If the cook gives one, Mossy throws in a **Fairy Gift** as well.",
            "**If the party are angry:** the fairies apologise, sincerely and at great length, and leave a pile of wild strawberries the next morning. No curse; they know they were in the wrong.",
        ],
    },
    {
        "title": "The Wrong Signpost",
        "where": "Any road with a signpost or milestone, especially busy roads like the ones round Larkspire and Mistlewade.",
        "read": [
            "At a crossroads, a wooden signpost points four ways. The arms say: LARKSPIRE, MISTLEWADE, THIS WAY, and NOT THAT WAY. You follow the road you wanted. An hour later you come to a crossroads with a wooden signpost. The arms say: LARKSPIRE, MISTLEWADE, THIS WAY, and NOT THAT WAY. There is a fairy sitting on top of it now, eating a blackberry.",
        ],
        "dialogue": [
            ("Whirligig Fern", "Lost? Everyone's lost round here. It's very popular. A whole troop of shiny heroes came through months ago. Never seen anybody so lost."),
            ("Whirligig Fern", "I didn't *move* the signpost. I moved the road. Different thing entirely."),
            ("Whirligig Fern", "I'll put it back if you play a game with me. It's called \"Which Way\". I point, you guess if I'm telling the truth. Fairies never lie, you know. Not ever. Hardly."),
            ("Whirligig Fern (pointing)", "Larkspire is that way. (She's pointing at the sky.) Well, it *is*. If you go far enough. Round the world."),
        ],
        "running": [
            "The party is walking in a small loop. Leaving the road doesn't help: the wood bends them back to the same signpost. A hero who studies the loop can work out how it's done (**Arcana, DC 15**): the fairy has tied the two ends of the road together with a long braid of grass by the ditch. Cutting the braid breaks the loop, and Whirligig is furious that they found it.",
            "Or play \"Which Way\". Whirligig points and makes a statement that is always technically true and completely unhelpful. The party must find the useful truth in it (**Awareness or Wilderness, DC 15**, or let the players puzzle it out). Three right answers and she unties the road.",
            "**However it ends,** the party has lost about two hours (move the World Weave clock on).",
            "**If they win the game:** a **Fairy Gift**. Roll, or just give result 6 (shortcuts).",
        ],
    },
    {
        "title": "The Talking Cow",
        "where": "Farmland: the Buttercombe Downs, the Clovermere Lowlands, the Larkspire Vale, Linnet Isle.",
        "read": [
            "A farmer in a straw hat is standing at the edge of her field, holding a pitchfork and staring at one of her cows. The cow is staring back at her. It's a brown and white cow, a perfectly ordinary cow, except that as you get close you hear it speak, in the deep, slow, booming voice of a very important man.",
        ],
        "dialogue": [
            ("The cow", "IT HAS BEEN DECREED. That this field. Is now. The property. Of the cow."),
            ("Farmer Hettie Burrcombe", "She's been like this since breakfast. Started with \"good morning\" in a lovely little voice. Now it's all decrees. She's taxed the hens."),
            ("The cow", "THE HENS WILL PAY. ONE EGG. EACH. TO THE COW."),
            ("Farmer Hettie Burrcombe", "If the Duke's men hear her, I'll be hanged for treason, or the cow will. Can you sort it out? I can pay you in butter."),
            ("A tiny voice from the cow's ear (once found)", "Oh, rats. Hello. I was only practising my Duke. Isn't it good? Do it again, Clover. Go on. Moo the bit about the tax."),
        ],
        "running": [
            "The voice is a fairy, Dandle Wickthrop, lying in the cow's ear and doing impressions. Spotting him takes **Awareness (DC 15)**, or anyone who checks the cow's ears finds him. Chasing him off the cow without hurting her takes a bit of care.",
            "Dandle does impressions of anyone. He's seen the Duke's heralds and does a good Duke Pomfrey. If the party has met him before, he'll do one of them too.",
            "**The fix:** ask nicely, trade, or persuade (**Diplomacy, DC 12**). Dandle agrees to stop if someone gives him a new voice to learn. Let a player do their best accent.",
            "**Reward:** Hettie gives the party a crock of butter, a wheel of cheese and her undying gratitude. The cow occasionally says \"decreed\" for the rest of her life.",
            "*The \"It Has Been Decreed\" line is the motto of the Crown of Larkspire.*",
        ],
    },
    {
        "title": "The Fairy With Hiccups",
        "where": "Anywhere. Good for quiet moments in woods or meadows.",
        "hooks": ["**Krip:** he can tell straight away that the colour changes are real magic, not a trick. The fairies are delighted by a bird-man and keep asking if he can lay eggs."],
        "read": [
            "A fairy in a dress made of a single foxglove flower comes zigzagging through the air towards you, clearly not in control of where she's going. Every few seconds she gives a loud hiccup, and every time she does, something nearby changes colour. A patch of grass turns bright orange. A stone turns lilac. Then she hiccups again, and one of you turns green.",
        ],
        "dialogue": [
            ("Fennelope Twitch", "Oh no! Oh no, I'm so sorry. *Hic.* Sorry! I've had them since Thimbleday. *Hic.*"),
            ("Fennelope Twitch", "I've tried holding my breath. I've tried standing on my head. I tried drinking a raindrop upside down and I nearly drowned."),
            ("Fennelope Twitch", "Can you help? Please? Before I turn the whole wood purple? The Queen will be furious. *Hic.* She likes green."),
            ("Fennelope Twitch (cured)", "...Oh! It's stopped! It's stopped! You lovely enormous lumps! Hold still, I'll turn you back."),
        ],
        "running": [
            "Each hiccup turns one random thing a new colour: a hero's hair, someone's cloak, a horse, a pack. Roll for who it hits every minute or so. The colours last until Fennelope's cured, then she can undo them.",
            "Let the players come up with cures. Any sensible or silly idea can work with a roll: giving her a fright (**Intimidation or Deception, DC 15**), a spoonful of honey or sugar, getting her to drink from the far side of a cup, or tickling (**Performance, DC 12**). Two failed attempts and a hero is stuck bright blue until dawn.",
            "**If they cure her:** Fennelope turns everything back, except one thing she thinks looks better in its new colour (the GM picks), and gives a **Fairy Gift**.",
            "**If they give up:** she bobs off, still hiccuping. Everything changed stays changed until dawn.",
        ],
    },
    {
        "title": "What's Your Name?",
        "where": "Anywhere quiet: a woodland path, a riverbank, a meadow at dusk.",
        "read": [
            "A small voice calls out to you from a dog rose bush by the path. Peering in, you see a fairy sitting on a rosehip with a tiny notebook made of leaves bound with spider silk, and a quill made from a single feather barb. She looks at you with great interest and licks the tip of her quill.",
        ],
        "dialogue": [
            ("Wisp Underbriar", "Hello! I'm making a list. Of names. I collect them. What's yours? Your *whole* name. The real one."),
            ("Wisp Underbriar", "I've got a goblin, three millers, a duke's cousin and a very sad bear. I haven't got any of you yet."),
            ("Wisp Underbriar (if given a true full name)", "Lovely! I'll write that down. I'll call it sometimes, when I'm bored. Just to see you jump."),
            ("Wisp Underbriar (if given a nickname or false name)", "Hmm. That's not your real name, is it? It's a *nice* one. I'll keep it anyway."),
            ("Wisp Underbriar (when a hero wants their name back)", "Back? Names aren't for giving *back*. Well... I *might* swap it. For a better one. A secret one. Something nobody else knows about you."),
        ],
        "running": [
            "Anyone who knows the old stories (**Arcana or Society, DC 12**) knows not to give a fairy your true name. Nicknames, titles and made-up names are all fine, and Wisp accepts them happily.",
            "**If a hero gives their full true name:** for the next week, they hear it whispered at odd moments: when they're trying to sneak, when they're about to fall asleep, in the middle of a speech. It's harmless but maddening. Once per session the GM may use it to give that hero one bane on a Stealth check.",
            "**Getting it back:** trade Wisp a secret. The player should say something true about their character that the rest of the party doesn't know. Wisp crosses out the name and gives them a **Fairy Gift** (result 3, the silver bell, is a good fit).",
        ],
    },
    {
        "title": "The Magpie Market",
        "where": "Woodlands and hedgerows anywhere. Good if a hero carries something shiny or treasured.",
        "hooks": ["**Kleeia:** if she has a family ring, a seal or a noble trinket, that's what goes missing."],
        "read": [
            "You don't notice anything's wrong until one of you goes to check their belongings. Something is missing: the shiniest thing they own. A trail of glitter, no wider than a thread, leads off the path to an old hollow log. Inside the log, lit by glow-worms in jars, is a market. Dozens of fairies are haggling over a hundred stolen things laid out on leaves: buttons, keys, spoons, rings, a monocle, and right in the middle, on a velvet cushion made from a mouse's ear, your missing thing.",
        ],
        "dialogue": [
            ("Glint Silverspoon (the stallholder)", "Welcome, welcome! Big customers! Lovely. Everything you see is for sale. Everything was very honestly found."),
            ("Glint Silverspoon", "That? Ah, sir has a good eye. That is a rare piece. Very rare. Only one in the world. I couldn't let it go for less than... three spoons, a song, and a lock of your hair."),
            ("Glint Silverspoon (if told it's theirs)", "Yours? Was it? Well, it was. Now it's mine. That's how finding works. I found it. In your pack. It's a very good place to find things."),
            ("Glint Silverspoon (when the haggling's done)", "A pleasure doing business! Come back any time. Bring more shiny things. Bring them *loosely*."),
        ],
        "running": [
            "The item can be haggled back (**Diplomacy or Deception, DC 15**). The opening price is silly: three spoons, a song and a lock of hair. A good haggle brings it down to just one of those. A great one gets Glint to throw in something extra from the stall (roll a **Fairy Gift**).",
            "Snatching it back is easy, but every fairy in the market screams \"THIEF!\" at the top of its tiny voice, and the snatcher gets a **Petty Curse**.",
            "**Shopping:** the stall has odd things for sale if the party wants to browse: a key to an unknown door, a single fine glass earring, a brass button from a Silver Standard uniform (the fairies don't know where they got it and swear it was \"lying about\"), and a silver thimble worth a few coins.",
            "*The Silver Standard button is a red herring and a nice jolt for the players. Fairies find buttons everywhere.*",
        ],
    },
    {
        "title": "The Fairy Wedding",
        "where": "Woodland clearings and meadows, at dusk: the Whisperwood, the Thornwood, the Pink Acre, the Clovermere Lowlands.",
        "hooks": [
            "**Krip:** the bride's mother wants the bird-man to sing at the reception, and won't take no for an answer.",
            "**Diesa:** the wedding cake is a single blackberry. If she offers to bake a proper one, she's guest of honour.",
        ],
        "read": [
            "As the light starts to go, you hear music: tiny fiddles and pipes, and a lot of laughing. In a clearing ahead, ringed with glow-worms and hung with bunting made from petals, about a hundred fairies are holding a wedding. There's a long table made from a fallen branch, a cake made from a single blackberry, and a band of crickets. The music stops dead when they see you. A hundred tiny faces turn your way. Then a very old fairy in a cobweb shawl flies straight up to you, beaming.",
        ],
        "dialogue": [
            ("Granny Rosehip (the bride's grandmother)", "Guests! Big guests! Oh, it's good luck, big guests at a wedding. Come in, come in, mind the table."),
            ("Granny Rosehip", "Now. Every guest brings a present and every guest dances. That's the rule. You've not brought a present? Well. You'll have to sing one, then."),
            ("Thistle, the bride", "Don't let Gran bully you. Just one dance. Maybe two. Do you know the Hedgehog Hop?"),
            ("Burdock, the groom", "Have you got any cake? Proper cake? Gran made this one and I'm scared to cut it."),
            ("Granny Rosehip (as they leave)", "Don't look back on your way out! It's bad luck. And mind the time."),
        ],
        "running": [
            "**A present:** a small gift, a song, or a toast. Let the players say the toast or sing the song. The fairies cheer anything heartfelt and boo anything dull.",
            "**The dance:** a **Group Check (Performance or Athletics, DC 12)**. On a success, the fairies carry the party around on their shoulders (as best they can) and give each hero a **Fairy Gift**. On a failure, the party is laughed at, kindly, and given cake anyway.",
            "**Mind the time:** the party feels they danced for an hour. When they leave, it's dawn. Move the World Weave clock forward by a night, and the party counts as having had a short, cheerful rest, not a full one.",
            "**If a hero refuses to join in:** a **Petty Curse**, laid with great sorrow by the bride's grandmother.",
        ],
    },
    {
        "title": "The Bridge Troll",
        "where": "Any bridge or ford: the Ferrow River, Bramble Brook, the streams of the Tinker's Weald, the Burrowdowns.",
        "read": [
            "At the bridge, a troll is waiting. At least, it's wearing a troll's coat. It's a huge, patched, mouldy brown coat with a hood, and the hood has a turnip in it with a face carved on, and two holes for eyes with something glinting behind them. The troll is about four feet tall and sways from side to side. It holds out one long sleeve, and from somewhere inside it comes a very deep voice that keeps going squeaky in the middle.",
        ],
        "dialogue": [
            ("The troll", "HALT. I am a TROLL. A very big troll. Pay the troll toll or the troll will... *(whispers inside the coat: \"what will we do?\" \"eat them!\" \"we're not eating them, they're huge\")* ...the troll will be very DISAPPOINTED."),
            ("The troll", "The toll is... ONE SHINY THING. Each. *(\"and a biscuit\")* And a BISCUIT."),
            ("The troll (if poked, questioned or laughed at)", "Stop it! Trolls don't like being poked! *(\"Nettle, you're standing on my head!\" \"Well, you're wobbling!\")*"),
            ("Nettle Underbridge (once the coat falls apart)", "All right, all right. We're not a troll. We're nine fairies. Is it really obvious? We practised all week."),
        ],
        "running": [
            "The 'troll' is nine fairies standing on each other's shoulders inside an old coat. Anyone who looks carefully can tell (**Awareness, DC 12**). Poke it, tickle it, or shout \"BOO!\" and it falls apart in a heap of coat, turnip and complaining fairies.",
            "**The nice option:** play along. Pay the shiny thing and the biscuit, be very scared, and the fairies are so thrilled that they show the party a dry, hidden ford upstream that saves time (treat as a **Fairy Gift**, result 6).",
            "**The clever option:** an Intimidation or Deception check (**DC 15**) to persuade the 'troll' that a *bigger* troll is coming. The coat bolts, screaming.",
            "**If the party just knock the coat over:** the fairies are embarrassed but not cursing. They will, however, follow at a distance doing troll voices all day.",
        ],
    },
    {
        "title": "The Overnight Improvements",
        "where": "Any overnight camp.",
        "read": [
            "In the morning, something is different about your gear. It takes a moment to work out what. Somebody's sword has a daisy chain wound neatly round the hilt. A pack has grown an extra pocket, beautifully stitched. Someone's hat has primroses growing out of the brim, real ones, with roots. A cooking pot has been polished so hard you can see your face in it. Sitting on a log by the dead fire, three fairies are watching you very closely, with hopeful faces.",
        ],
        "dialogue": [
            ("Tansy Bindweed", "Well? Well? Do you like them? We worked *all night*."),
            ("Tansy Bindweed", "The pocket's my favourite. It's for keeping nothing in. It's always empty, however much you put in. Isn't that clever?"),
            ("Old Hob Thimblecap", "The sword was humming flat. Very rude. I've had a word with it. It hums in tune now."),
            ("Tansy Bindweed (if the party seem unhappy)", "Oh. *Oh.* You don't like them. That's... that's fine. We'll just... go and cry in a hedge."),
        ],
        "running": [
            "Every hero finds one 'improvement'. Make them up, or use: the sword hums quietly in tune when drawn; the empty pocket (anything put in it falls out the bottom, cleaner); the flower hat; shoes that squeak in a pleasant tune; a cloak that smells of roses forever; a shield with a portrait of a fairy painted on the inside.",
            "The fairies want praise. Specific praise. Let the players give it. A hero who's cross about it can be talked round, or roll **Diplomacy (DC 12)** to say thanks without sounding sarcastic.",
            "**If the party are gracious:** the fairies offer to undo anything the party doesn't like, and give the most gushing hero a **Fairy Gift**.",
            "**If the party are rude:** the improvements stay, and one hero gets a **Petty Curse**. The fairies don't do it on purpose; they're just very upset.",
        ],
    },
    {
        "title": "The Wishing Well",
        "where": "Roadside wells, village greens, farmyards, the wells of the Larkspire Vale and the Honeywell March.",
        "read": [
            "By the road there's an old stone well with a little roof and a bucket on a chain. Someone has painted a sign and nailed it to the post: WISHING WELL. ONE COIN, ONE WISH. ALL WISHES GRANTED. NO REFUNDS. When you look down, a fairy is sitting in the bucket at the bottom, on the surface of the water, with a fishing rod made from a bulrush, and a pile of coins next to her.",
        ],
        "dialogue": [
            ("Merrin Deepwell (calling up the well)", "Customers! Coin in the well, please, then wish. Out loud and clear. I'm a bit hard of hearing down here."),
            ("Merrin Deepwell", "All wishes granted. Exactly as wished. Not a hair different. I'm very professional."),
            ("Merrin Deepwell (to a wish for gold)", "One gold! There you go. (A single gold-painted acorn shoots out of the well.) What? You said \"gold\". That's gold. Paint."),
            ("Merrin Deepwell (to a well-worded wish)", "Oh, that's *annoyingly* specific. Fine. Fine! I'll have to do it properly."),
        ],
        "running": [
            "Each wish costs one coin. Merrin grants it exactly as worded, in the most unhelpful way she can find. Let the players word their wishes and enjoy twisting them. A wish for \"a horse\" brings a horse made of straw. A wish for \"more food\" fills a hero's pack with turnips. A wish to \"find the Silver Standard\" brings a tarnished silver button and a laugh.",
            "If a hero words a small, sensible wish very carefully (the players can do this themselves, or roll **Arcana or Society, DC 18**), Merrin grants it properly, sulking: a meal, a dry night's sleep, a lost thing found, a blister healed.",
            "**Nothing big:** Merrin can't grant anything that matters to the campaign. A wish that's too big just bounces back out of the well as a coin with \"NO\" scratched on it.",
            "**If someone climbs down to grab her coin pile:** she hops out of the bucket, and the hero gets very wet and a **Petty Curse**.",
        ],
    },
    {
        "title": "Hide and Seek",
        "where": "Woods, orchards, hay meadows: anywhere with lots of places to hide.",
        "read": [
            "Something keeps tugging at your sleeves. When you turn round, there's no one there, just a snort of tiny giggling from a bush. Then a round, freckled fairy, smaller than most, with dandelion fluff for hair, drops out of a tree in front of you and lands on his bottom. He scrambles up, very excited, and points at each of you in turn.",
        ],
        "dialogue": [
            ("Puck Pennyroyal", "You're it! And you! And you're all it! Count to a hundred! No peeking!"),
            ("Puck Pennyroyal", "If you find all of us before the sun goes behind that cloud, you win. If you don't, we win, and we get your hats."),
            ("Puck Pennyroyal (from somewhere)", "Cold! Colder! Freezing! You're in the *snow*, you are!"),
            ("Puck Pennyroyal (when found)", "Aww! How did you see me? I was being a mushroom! That was my best mushroom!"),
        ],
        "running": [
            "Five fairy children hide. Each round, a hero searches one place and rolls **Awareness (DC 15)**, or the players say exactly where they look and the GM decides. Clever hiding spots for fairies: inside a hero's hood, disguised as a mushroom, in a bird's nest, inside a sock, under a hat.",
            "Give the party about eight searches before the cloud covers the sun. The fairies giggle and shout \"warmer\" and \"colder\" to be helpful (and lie about it).",
            "**Then it's the party's turn to hide:** a **Group Check (Stealth, DC 12)**. The fairies are very good seekers but easily distracted by food.",
            "**If the party win:** each fairy found gives one tiny treasure (a shiny pebble, a snail shell, a coin, a feather, a thimble), and the best seeker gets a **Fairy Gift**.",
            "**If the party lose:** the fairies take one hat each, for one day. Then they bring them back, full of blackberries.",
        ],
    },
    {
        "title": "The Terror of the Thicket",
        "where": "Deep woods and dark places: the Thornwood, the Whisperwood, the Gloaming Hills, near Snaggle Hollow.",
        "hooks": ["**Ronan:** a real monster hunter at last! The players may notice how very like one of his parents' staged hunts this is. Play it straight; don't let anyone say so out loud unless the players do."],
        "read": [
            "There's a deep, rumbling growl from the trees ahead. Two great yellow eyes, each as big as a plate, open in the darkness between the trunks, and the branches crack and shake. Something huge is coming. Then the growl stops halfway, as if someone ran out of breath, and starts again a bit higher. You hear a tiny voice say \"sorry, sorry, go on\" and a tiny voice answer \"shush!\"",
        ],
        "dialogue": [
            ("The monster (several fairies, growling together)", "GRRRAAAAH. I AM THE TERROR OF THE THICKET. I EAT ADVENTURERS FOR BREAKFAST. AND LUNCH. AND... *(\"say supper!\")* ...AND SUPPER."),
            ("The monster", "TURN BACK, OR I WILL... *(\"what do monsters do?\" \"munch?\")* ...MUNCH YOU."),
            ("Bracken Hollowmoon (caught)", "Oh, don't tell anyone. We were practising. We've got a goblin coming through on Restday and we want to scare his trousers off."),
            ("Bracken Hollowmoon", "Was it scary, though? Honestly? Be honest. Not even a bit?"),
        ],
        "running": [
            "The monster is an illusion: two glow-worm lanterns for eyes, a lot of fairies shaking branches, and some growling. Seeing through it takes **Arcana or Awareness (DC 15)**. Heroes who don't see through it may want to run, hide or charge.",
            "**If a hero charges:** they crash through the branches into a heap of startled fairies and two upturned glow-worm jars. Nobody is hurt.",
            "**If the party play along and run, screaming:** the fairies are ecstatic. They catch up later to say sorry and give a **Fairy Gift** \"for being such a good audience.\"",
            "**If the party help them practise:** let a player coach the fairies on being scarier. They will try the new monster on the next person who comes along, and the party may hear about it later.",
        ],
    },
    {
        "title": "Painting the Flowers",
        "where": "The Pink Acre and the Bluehollow Wolds, though it works in any meadow.",
        "read": [
            "Every flower in this meadow is the wrong colour. The buttercups are pink. The daisies are pink. A patch of nettles is pink, and so is a sleeping sheep. As you watch, a team of fairies with buckets of something that smells of crushed berries and tiny brushes made from squirrel hair flies down onto a clump of bluebells and starts painting them pink, very carefully, one petal at a time. One of them is up a ladder made of grass stalks.",
        ],
        "dialogue": [
            ("Madder Brushwing (the foreman)", "Mind the wet paint! Mind it! That sheep's not dry yet!"),
            ("Madder Brushwing", "It's for the Queen's visit. She likes pink. She's coming on Fairday. Or the Fairday after. Or some Fairday. We've been at it since last summer and we're only on this field."),
            ("Madder Brushwing", "Want to help? We're two buckets behind. You've got lovely big hands. You could do a whole daisy in one go."),
            ("A fairy (with paint on her face)", "Don't let him boss you, he's not even a proper foreman, he just has the biggest brush."),
        ],
        "running": [
            "The party can help paint (an hour of their time). Any hero who helps rolls **Performance (DC 12)**: success means neat work, and Madder pins a tiny pink rosette on them that lasts for days. Failure means paint everywhere; the hero is pink until they wash in running water.",
            "**The sheep:** it belongs to a farmer nearby, who's going to be confused. Washing it off takes a bucket and some patience.",
            "**If the party help:** the whole crew gives a cheer, and the party gets a **Fairy Gift** \"from the Queen, probably, when she gets here.\"",
            "*This gives one silly reason for the pink woods. It's entirely optional; the region doesn't need an explanation.*",
        ],
    },
    {
        "title": "The Odd Pedlar",
        "where": "Roads and crossroads: the Larkspire Vale, the Ferrow River, the roads near Mistlewade and Tinkerdell.",
        "read": [
            "Coming the other way along the road is a pedlar's cart about the size of a shoebox, pulled by a large, bored-looking toad on a ribbon. The cart is stacked with tiny jars, bundles and boxes, and there's a painted sign on the side: FENNICK'S FABULOUS GOODS. FAIR PRICES. FAIRER THAN YOU'D THINK. The fairy driving it, in a coat with far too many pockets, pulls the toad to a stop and tips his hat.",
        ],
        "dialogue": [
            ("Fennick Halfpenny", "Good day! Fine day! Are you in the market for marvels? I have marvels. Small ones. But many."),
            ("Fennick Halfpenny", "Prices? Oh, I don't take coin. Coin is so... *heavy*. I take other things. A sneeze. A favourite colour. Your second-best memory of breakfast."),
            ("Fennick Halfpenny", "No, you'll get it back. Probably. Things usually come back. Mostly in the right order."),
            ("Fennick Halfpenny (if they haggle well)", "You're a hard one. Hard as a walnut. Fine! I'll throw in the toad. No, I won't, I need the toad."),
        ],
        "running": [
            "Fennick has six things for sale. Let the players browse and haggle (**Diplomacy, DC 15** to knock a price down to something harmless, like a song or a joke).",
            ("ol", [
                "**A jar of birdsong.** Opened, it fills the area with dawn chorus for a minute. *Price: your voice for one hour (you can only whistle).*",
                "**A bottled sneeze.** Uncork it near someone and they sneeze, loudly. Excellent distraction. *Price: one of your sneezes. You'll find out when.*",
                "**A compass that points to the nearest pie.** *Price: your sense of direction for a day (one bane on Wilderness).*",
                "**A pair of mouse-skin gloves** that let you pick up something very hot without it burning you. *Price: the colour of your eyes for a week.*",
                "**A map of somewhere.** It's beautifully drawn. Nobody knows where. *Price: your second-best memory of breakfast.*",
                "**A silver acorn.** Planted, it grows into a sapling overnight. *Price: your name, for an hour. Nobody can remember what you're called.*",
            ]),
            "The prices are real. Whatever a hero pays, they really lose (and get back later, like Fennick says). Make it funny, not harmful.",
            "**If a hero tries to steal from the cart:** the toad eats their hand. Gently. It just holds it in its mouth, sadly, until they give the item back.",
        ],
    },
    {
        "title": "Lantern Lights",
        "where": "Marshes, rivers and lakesides at dusk: Ferrow Mere, the Ferrow River, the Clovermere Lowlands, Wishbone Isle.",
        "read": [
            "As the light fades, small lanterns appear in the reeds off to one side of the path. There are three or four of them, soft yellow lights about knee height, bobbing gently as if someone were carrying them. They move slowly away from the path, then stop, as if waiting. When nobody follows, one of the lights comes closer and you can hear a faint, tinkling voice singing a little rhyme.",
            "*\"Follow the lantern, follow the light,*\n*Something is waiting, something is bright.*\n*Over the reeds and under the moon,*\n*Hurry up, hurry up, it'll be gone soon.\"*",
        ],
        "dialogue": [
            ("Lull Marshglow (from the lantern)", "Coming? It's ever so nice. Ever so worth it. Only a little way."),
            ("Lull Marshglow (as someone steps in a bog)", "Mind the soft bit! Oh. Too late. Never mind, that's the soft bit done."),
            ("Lull Marshglow (at the end)", "Ta-daa! Isn't it lovely? We found it. We wanted *somebody* to see it."),
            ("Lull Marshglow (if someone is cross about the bog)", "Well, you weren't going to see it from the path, were you? Nothing good is ever right next to the path."),
        ],
        "running": [
            "The lights are fairies carrying glow-worm lanterns. Following them is a muddy walk: a **Group Check (Athletics or Wilderness, DC 12)**. On a failure, everyone ends up wet to the knees and a pack is soaked.",
            "**What they want to show the party:** roll d4. **1** a rare night-blooming waterlily, worth a few silver to an alchemist or apothecary; **2** a rowing boat sunk in the shallows, still sound, with an oar and a lost fishing creel (good for crossing the Mere); **3** a pool full of shining fish that leap in the moonlight (no reward, just very beautiful; Lull is moved to tears); **4** an old traveller's pack half-sunk in the reeds, with a few coins and a dry, rolled-up map of the river.",
            "**If the party refuses to follow:** the lights sulk and go out. Later that night, a lantern lands on someone's chest and wakes them by singing the rhyme again, louder.",
        ],
    },
    {
        "title": "Caught in Iron",
        "where": "Farmland, gardens and orchards near any village or farm.",
        "hooks": ["**Dax:** raised by Dobbs the smith, he'll know at once how to open the trap. The fairy is horrified by his iron-dust smell, and then very, very grateful."],
        "read": [
            "There's a high, furious buzzing from a vegetable patch beside the lane, like a wasp in a jar. Someone has put an old horseshoe on top of a cabbage and wired an upturned iron pail over a patch of strawberries. Under the pail, glowing faintly and kicking at the sides, is a very cross fairy. Painted on the pail in big letters are the words: GOT YOU, YOU LITTLE THIEF.",
        ],
        "dialogue": [
            ("Sorrel Quickthorn (muffled, from inside)", "Let me out! Let me out let me out let me out! It *stings*! It's IRON!"),
            ("Sorrel Quickthorn", "I only had three strawberries. Four. Small ones. And a pea. Peas don't count."),
            ("Farmer Goss Pottle (arriving, red-faced)", "Don't you let it out. That one's had every strawberry I've grown since Seedwhistle. It's eaten the peas off the vine. It took my *teeth* out of the glass one night and hid them in the hen house."),
            ("Sorrel Quickthorn (once freed)", "You helped me. I owe you. I *hate* owing. Here. (She plucks a single shining hair from her head.) Burn this and say my name, and I'll come. Once. Don't waste it."),
        ],
        "running": [
            "The iron pail burns the fairy, and the iron horseshoe keeps her from flying off. Whether to let her out is the party's choice. The farmer has a point.",
            "**Making peace:** a hero can broker a deal between Sorrel and Goss (**Diplomacy, DC 15**). For example, Sorrel keeps the slugs off his cabbages, and in return he leaves her one strawberry a day on the fence post. Both grumble; both agree.",
            "**If they just free her:** Goss is livid and won't sell to the party. Sorrel gives them her **Fairy Favour** (the hair): once, she'll come and do one small, quick, magical thing.",
            "**If they leave her in the pail:** that's allowed. Goss gives them a basket of vegetables. That night every hero gets a **Petty Curse**, laid by Sorrel's very angry sisters.",
        ],
    },
    {
        "title": "The Changeling Hen",
        "where": "Farms and villages: Bramblewick's outlying farms, Buttercombe, Clovermere, Hazeldew.",
        "read": [
            "A small girl is sitting on a fence, holding a chicken and crying. The chicken is a bit odd. It's a fat brown hen, but it's sitting the wrong way round in her arms, with its legs in the air, and it's eating a biscuit with its feet. When it sees you looking, it stops and says \"Cluck\" very clearly, in a high, posh voice.",
        ],
        "dialogue": [
            ("Elsie Dunwiddle (aged seven)", "This isn't Mrs Puddleby. Mrs Puddleby is my *best hen*. She won Best Hen at the Clovermere show. This one can't even lay an egg. It laid a *conker*."),
            ("The 'hen'", "Cluck. Cluck cluck. Bawk. *(aside)* Is that right? Is it bawk?"),
            ("The 'hen'", "Fine! FINE. I'm not a hen. I'm Lady Cobwebba Fennelfrond of the Midsummer Court. It was a *bet*. I bet my sister I could be a hen for a week. Do you know how hard it is? You have to eat *grit*."),
            ("Lady Cobwebba Fennelfrond", "Your hen's perfectly fine. She's having a lovely holiday at my sister's. In the hollow oak. Swapping back now would mean I *lose*, and I simply can't."),
        ],
        "running": [
            "Spotting the fake hen is easy for anyone who knows fairies or chickens (**Wilderness or Arcana, DC 12**). Getting Lady Cobwebba to admit it is easier: she's a terrible hen and knows it.",
            "**Getting Mrs Puddleby back:** the hollow oak is half a mile off, full of fairies throwing a party for a very confused, very happy hen. The party can persuade Cobwebba to give up the bet (**Diplomacy, DC 15**), help her win it (keep everyone fooled for the rest of the day while Cobwebba is 'just a hen', a **Deception, DC 15** check when the farmer comes by), or go to the oak and bargain with the sister.",
            "**Reward:** Elsie's family gives the party a dozen eggs and a seat at supper. Mrs Puddleby, back home, lays a golden-yolked egg every morning for a week. If Cobwebba won her bet thanks to the party, she gives each of them a **Fairy Gift**.",
            "**If the party try to take the real hen by force:** a **Petty Curse** each (the cabbage one) and a very long, very loud complaint from both fairies.",
        ],
    },
]
