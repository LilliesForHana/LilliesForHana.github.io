/* Default texts of every room. The admin (Rooms tab) can change any of them; changes are stored in Firestore doc site/rooms.
   Format of a field: [key, label, rows, default text]. */
var ROOMS=[
{id:"window",file:"window.html",name:"The foggy window",style:"Watercolor",desc:"A rainy night. Wipe the fogged glass and find what was written there.",fields:[
 ["title","Title",1,"a rainy night"],
 ["hint","Hint under the glass",1,"wipe the glass with your finger"],
 ["words","Words hidden under the fog (one per line)",9,"I miss you\nاشتقت إليكِ\ncome back\nI'm still here\nevery night, the same window\nwrite to me\nI keep your name warm\nلا تنسيني\ndon't forget me"]]},
{id:"unsent",file:"unsent.html",name:"Unsent messages",style:"ASCII",desc:"Drafts that never got sent, typed and deleted in the dark.",fields:[
 ["title","Title",1,"drafts"],
 ["msgs","Unsent messages (one per line)",8,"Are you awake? I keep looking at the time.\nI saw something today that reminded me of you, and I had no one to tell.\nI'm fine. I say it every day. It gets less true.\nCome home. Or let me come to you. Either.\nاشتقت إليكِ أكثر مما أستطيع قوله\nI wrote you a long message and deleted it. This is the short one: I miss you."]]},
{id:"hold",file:"hold.html",name:"Hold to keep it",style:"Hand-drawn",desc:"A letter that fades the moment you let go.",fields:[
 ["title","Title",1,"a letter"],
 ["hint","Hint",1,"hold your finger on the screen"],
 ["gone","Message when everything has faded",1,"you let go. hold to bring it back."],
 ["letter","The letter (a line break starts a new line)",9,"Hanane, if you are reading this, I am holding on.\nEvery word here fades the moment you let go, so stay a little longer.\nI keep your voice in my head, your laugh in the quiet, your name on my lips.\nSome nights the distance is only a number. Tonight it is the whole sky.\nI am not asking you to fix anything. I am asking you to stay a little longer.\nHold on to me the way I am holding on to you."]]},
{id:"distance",file:"distance.html",name:"The distance",style:"Dots",desc:"Two glowing points, one thin line, and a heartbeat travelling between them.",fields:[
 ["me","Name of the first dot (you)",1,"me"],
 ["her","Name of the second dot (her)",1,"Hanane"],
 ["km","Distance in km (number)",1,"1200"],
 ["since","When you last saw each other (YYYY-MM-DD HH:MM)",1,"2026-11-20 18:00"],
 ["label","Line under the counter",1,"since we last held each other"],
 ["thoughts","Thoughts through the day (one per line, they follow the hour)",7,"You are asleep and I am awake, counting the hours.\nThe sun is up over you. I hope it is kind to you.\nI walked past our place today and slowed down.\nSomewhere between us it is raining.\nI said your name out loud to an empty room.\nGoodnight, wherever you are."]]},
{id:"room",file:"room.html",name:"The empty room",style:"8-bit",desc:"A small pixel room: a lamp, two cups of tea, one empty chair. Tap things.",fields:[
 ["hint","Hint",1,"tap things in the room"],
 ["talk","What each thing says, in this order: lamp, my cup, her cup, her chair, the window, the photo (one per line)",7,"The lamp stays on. I leave it on so the room remembers you.\nMy tea. It is hot, and it still tastes like nothing without you.\nYour cup. I make it every night. I pour it. I watch it go cold.\nYour chair. I never sit in it. It keeps your shape.\nThe rain does not ask where you are. It just keeps falling.\nUs. I look at it, then I look away, then I look again."]]},
{id:"voice",file:"voice.html",name:"Voicemails",style:"Binary",desc:"Voice messages you never sent. Press play and listen.",fields:[
 ["from","From",1,"me"],
 ["list","Voicemails, one per line: Title | file link (upload the files to the voice folder)",6,"The night you left | voice/night.m4a\nSay it again | voice/say-it-again.m4a\nGood morning, wherever you are | voice/morning.m4a"]]},
{id:"stars",file:"stars.html",name:"Constellation of us",style:"Stars",desc:"Every memory is a star. One star far away is you-know-who.",fields:[
 ["hint","Hint",1,"touch a star"],
 ["mem","Memories, one per line: Title | text",9,"The first message | I read it ten times before I replied.\nYour laugh | I could find it in a crowded room with my eyes closed.\nThe long call | We forgot the time. I would forget it again.\nThat song | It still plays inside me.\nYour hands | Always cold in winter. I miss warming them.\nThe last goodbye | I did not know it would last this long.\nTomorrow | I still plan it with you in it."],
 ["far","Text of the far away star (me)",3,"That far star is me. Still shining. Still waiting for you to look up."]]},
{id:"days",file:"days.html",name:"Counting the empty days",style:"Stitch",desc:"Every day apart is stitched with a cross. Tap a day to read it.",fields:[
 ["title","Title",1,"days without you"],
 ["start","First day apart (YYYY-MM-DD)",1,"2026-11-20"],
 ["notes","Notes for days, one per line: day number | text (other days say a default line)",6,"1 | The first day. It still felt like a trip.\n7 | A week. The quiet got louder.\n14 | Two weeks. I stopped saying soon."]]}
];
