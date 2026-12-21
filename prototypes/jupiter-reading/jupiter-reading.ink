// Jupiter Lenormand, private reading prototype.
// Deck and creative direction: Dominique Devereaux / I. B. Loud IVXX.
VAR book_l = false
VAR heart_l = false
VAR key_l = false
VAR lenormand = 0

-> menu

=== opening ===
# intro: yes
What can I share without giving away what needs protecting?
At closing time, a community-room caretaker finds a box of old notebooks. The room is about to close for good. Someone she loves wants to put the whole box online.
* [Pull the first card] -> book

=== book ===
# reveal: 1
# slot: situation
# card: book
# heading: Book · Situation
A program for an old public reading is tucked between sealed envelopes. Before anyone makes a copy, what do you want her to find out?
* [Why those envelopes were kept apart.] 
  ~ book_l = true
  ~ lenormand += 1
  -> after_book
* [What the room has on hand to make copies.]
  -> after_book

=== after_book ===
# heading: The second pull
* [Pull the second card] -> heart

=== heart ===
# reveal: 2
# slot: obstacle
# card: heart
# heading: Heart · Obstacle
Her friend says, “If the room closes, who’s going to remember us?” How should she answer?
* [“I can come Saturday. Help me decide what we can do in an hour.”]
  -> after_heart
* [“Sit with me. Tell me which night you wish you could hear again.”]
  ~ heart_l = true
  ~ lenormand += 1
  -> after_heart

=== after_heart ===
# heading: The third pull
* [Pull the third card] -> key

=== key ===
# reveal: 3
# slot: advice
# card: key
# heading: Key · Advice
The caretaker has the cupboard key and one evening before the room closes. What should she do with it?
* [Unlock it and make space for the writers to open their own notebooks.]
  ~ key_l = true
  ~ lenormand += 1
  -> ending
* [Set up a handoff so someone will look after the notebooks after closing.]
  -> ending

=== ending ===
# ending: yes
# heading: What she leaves in the room
{book_l:
  She lays the sealed envelopes on a separate tray. The public reading program can come out; the letters can wait for the people who wrote them.
- else:
  She finds a working scanner and one spare drive. She sets aside the public program for a trial run and leaves the sealed letters alone.
}
{heart_l:
  Her friend remembers the night somebody read a poem twice so a latecomer could hear it. Now she knows what he’s afraid of losing, and it isn’t a stack of paper.
- else:
  They call Saturday a one-hour job, not a promise to preserve the whole archive. He offers to take the first shift with her.
}
{key_l:
  Before she turns off the lights, she unlocks the cupboard for the writers who have come back. Each can decide whether to leave a page or take it home.
- else:
  Before she turns off the lights, she names a willing keeper and writes down what can be shared and who needs to be asked. The box has somewhere to go without everything inside it going public.
}
{lenormand >= 2:
  Moral: You can keep a place alive without making every memory public.
- else:
  Moral: Care lasts longer when somebody knows what they can give and who will carry it next.
}
{lenormand >= 2:
  This reading leaned Lenormand: {lenormand} of 3 answers.
- else:
  This reading leaned Cardology: {3 - lenormand} of 3 answers.
}
How your answers shaped the story
{book_l:
  Book · Lenormand: what’s hidden or not yet known. You noticed the envelopes before deciding what to share.
- else:
  Ten of Diamonds · Cardology: material resources and what’s available. You checked what the room had to work with.
}
{heart_l:
  Heart · Lenormand: love and affection. You made room for what the friendship and the room meant to him.
- else:
  Jack of Hearts · Cardology: devotion through service and the limits of sacrifice. You chose a way to help that she could keep up.
}
{key_l:
  Key · Lenormand: an opening or access. You used the key to give the writers a way in, not to decide for them.
- else:
  Eight of Diamonds · Cardology: influence over resources and responsibility for them. You chose who would look after what remained.
}
This is a tally of your answers to this question, not a personality score.
-> END

=== menu ===
# heading: What brings you to the cabinet?
Pick the question closest to what’s on your mind.
* [What needs my attention in this relationship?] -> love_intro
* [What should I pay attention to in a new work opportunity?] -> work_intro
* [What am I ready to let go of?] -> change_intro
* [What can I share without giving away what needs protecting?] -> opening

=== love_intro ===
# intro: yes
What needs my attention in this relationship?
Mara and Rae pass each other in the doorway all week. Tonight they’re both home, but they’re so used to saying ‘I’m fine’ that neither knows where to start.
* [Pull the first card] -> love_1

=== love_1 ===
# reveal: 1
# slot: situation
# card: book
# heading: Book · Situation
They’ve set aside Sunday together. What would you have Mara find out first?
* [What Rae hasn’t found a way to say.]
  ~ book_l = true
  ~ lenormand += 1
  -> love_after1
* [What time and energy they actually have to give each other.]
  -> love_after1

=== love_after1 ===
* [Pull the second card] -> love_2

=== love_2 ===
# reveal: 2
# slot: obstacle
# card: heart
# heading: Heart · Obstacle
Rae says she misses feeling like they’re on the same side. How should Mara respond?
* [Offer to take one thing off Rae’s plate and ask if it would help.]
  -> love_after2
* [Tell her what she’s missed about being together, too.]
  ~ heart_l = true
  ~ lenormand += 1
  -> love_after2

=== love_after2 ===
* [Pull the third card] -> love_3

=== love_3 ===
# reveal: 3
# slot: advice
# card: key
# heading: Key · Advice
They’ve made a little room for each other. What should they do with it?
* [Leave the conversation open for what they haven’t said yet.]
  ~ key_l = true
  ~ lenormand += 1
  -> love_end
* [Make one agreement about how they’ll keep sharing the effort.]
  -> love_end

=== love_end ===
# ending: yes
# heading: Your reading
{book_l:
  Mara asks what Rae has been leaving out when she says she’s fine. Rae puts down her keys.
- else:
  They look at the week together and find an unclaimed Sunday morning. Neither has to cancel the rest of their life.
}
{heart_l:
  Mara admits she misses laughing over breakfast. Rae thought she was the only one who noticed the silence.
- else:
  Mara offers to handle the groceries this week. Rae tells her what would actually help: not having to plan the whole shop.
}
{key_l:
  They leave the window open and stay at the table. This time there’s no rush to settle everything.
- else:
  They agree to try a new division of the errands for a week and then ask each other how it felt.
}
{lenormand >= 2:
  Moral: Closeness can start with enough room to say what you’ve been holding back.
  This reading leaned Lenormand: {lenormand} of 3 answers.
- else:
  Moral: Care becomes easier to trust when the effort is specific and shared.
  This reading leaned Cardology: {3 - lenormand} of 3 answers.
}
How your answers shaped the story
{book_l:
  Book · Lenormand: what’s hidden or not yet known.
- else:
  Ten of Diamonds · Cardology: material resources and what’s available.
}
{heart_l:
  Heart · Lenormand: love and affection.
- else:
  Jack of Hearts · Cardology: devotion through service and the limits of sacrifice.
}
{key_l:
  Key · Lenormand: an opening or access.
- else:
  Eight of Diamonds · Cardology: influence over resources and responsibility for them.
}
This is a tally of your answers to this question, not a personality score.
-> END

=== work_intro ===
# intro: yes
What should I pay attention to in a new work opportunity?
Jo is offered a lead role at a neighborhood print studio. There’s a key on the table, a team she likes, and a job description that’s only half a page.
* [Pull the first card] -> work_1

=== work_1 ===
# reveal: 1
# slot: situation
# card: book
# heading: Book · Situation
Before the next meeting, what would you have Jo look into?
* [Whether the studio has the staff and budget to support the job.]
  -> work_after1
* [What the role has left unstated.]
  ~ book_l = true
  ~ lenormand += 1
  -> work_after1

=== work_after1 ===
* [Pull the second card] -> work_2

=== work_2 ===
# reveal: 2
# slot: obstacle
# card: heart
# heading: Heart · Obstacle
The team says they trust Jo because she always shows up. What should she say back?
* [Tell them what she loves about working with them.]
  ~ heart_l = true
  ~ lenormand += 1
  -> work_after2
* [Say which parts of the job she can take on without becoming the default backup.]
  -> work_after2

=== work_after2 ===
* [Pull the third card] -> work_3

=== work_3 ===
# reveal: 3
# slot: advice
# card: key
# heading: Key · Advice
The studio offers Jo the key for a trial. What should she ask for alongside it?
* [A written agreement about what she can decide and what the studio will cover.]
  -> work_end
* [A chance to lead one workshop and see what opens up.]
  ~ key_l = true
  ~ lenormand += 1
  -> work_end

=== work_end ===
# ending: yes
# heading: Your reading
{book_l:
  Jo asks what happened the last time someone held the role. It turns out several responsibilities never made it onto the page.
- else:
  Jo asks to see the staffing and materials budget. The opportunity is real, but so are the hours the studio can fund.
}
{heart_l:
  She tells them she loves watching somebody pull their first good print. The team is quiet for a moment; that’s why they still come in, too.
- else:
  She names the evenings she can cover, and the evenings she can’t. The team makes a rota instead of leaving a blank space with her name on it.
}
{key_l:
  Jo leads one workshop before she commits to the role. She gets to find out whether she wants it by doing it, not by imagining it.
- else:
  Jo asks them to put the paid hours and decision-making responsibilities in writing before she accepts the key.
}
{lenormand >= 2:
  Moral: Find out what a door actually opens onto before you decide it’s your door.
  This reading leaned Lenormand: {lenormand} of 3 answers.
- else:
  Moral: An opportunity is stronger when the responsibility comes with time, resources, and authority.
  This reading leaned Cardology: {3 - lenormand} of 3 answers.
}
How your answers shaped the story
{book_l:
  Book · Lenormand: what’s hidden or not yet known.
- else:
  Ten of Diamonds · Cardology: material resources and what’s available.
}
{heart_l:
  Heart · Lenormand: love and affection.
- else:
  Jack of Hearts · Cardology: devotion through service and the limits of sacrifice.
}
{key_l:
  Key · Lenormand: an opening or access.
- else:
  Eight of Diamonds · Cardology: influence over resources and responsibility for them.
}
This is a tally of your answers to this question, not a personality score.
-> END

=== change_intro ===
# intro: yes
What am I ready to let go of?
Nia closes the shutters on a rehearsal room she no longer uses. She’s kept the deposit paid for months because taking her name off the door feels like saying that part of her life didn’t count.
* [Pull the first card] -> change_1

=== change_1 ===
# reveal: 1
# slot: situation
# card: book
# heading: Book · Situation
Nia opens the drawer where she kept the rehearsal books. What should she pay attention to?
* [The reason she’s been keeping the door closed but the room paid for.]
  ~ book_l = true
  ~ lenormand += 1
  -> change_after1
* [The things she still uses and the costs she keeps paying out of habit.]
  -> change_after1

=== change_after1 ===
* [Pull the second card] -> change_2

=== change_2 ===
# reveal: 2
# slot: obstacle
# card: heart
# heading: Heart · Obstacle
A friend offers to help with the final evening. What would you have Nia ask for?
* [Help me pack for an hour, then let’s call it a night.]
  -> change_after2
* [Stay and listen to one song we made here.]
  ~ heart_l = true
  ~ lenormand += 1
  -> change_after2

=== change_after2 ===
* [Pull the third card] -> change_3

=== change_3 ===
# reveal: 3
# slot: advice
# card: key
# heading: Key · Advice
The new tenant arrives to collect the key. What should Nia do before she leaves?
* [Step outside and take the long way home to see what she notices.]
  ~ key_l = true
  ~ lenormand += 1
  -> change_end
* [Decide what she’ll do with the time and money she’s just freed up.]
  -> change_end

=== change_end ===
# ending: yes
# heading: Your reading
{book_l:
  She reads the date of the last rehearsal. The room has been empty longer than she’s been willing to admit.
- else:
  She makes two lists: what still earns its place in her life and what she pays for because she always has.
}
{heart_l:
  They listen to a rough recording from the first winter. Nia laughs at a missed entrance she can still hear coming.
- else:
  They pack what she’s keeping and label the borrowed things that need to go home. An hour is enough for tonight.
}
{key_l:
  Nia walks home past a cafe she’s only ever seen with the shutters down. Tonight, someone inside is setting up a piano.
- else:
  Nia sets aside part of the money for shared rehearsal time when she needs it. She can still make music without keeping the whole room.
}
{lenormand >= 2:
  Moral: Something can be over without taking what it meant away from you.
  This reading leaned Lenormand: {lenormand} of 3 answers.
- else:
  Moral: Letting go gives you something back. Decide what you want to do with it.
  This reading leaned Cardology: {3 - lenormand} of 3 answers.
}
How your answers shaped the story
{book_l:
  Book · Lenormand: what’s hidden or not yet known.
- else:
  Ten of Diamonds · Cardology: material resources and what’s available.
}
{heart_l:
  Heart · Lenormand: love and affection.
- else:
  Jack of Hearts · Cardology: devotion through service and the limits of sacrifice.
}
{key_l:
  Key · Lenormand: an opening or access.
- else:
  Eight of Diamonds · Cardology: influence over resources and responsibility for them.
}
This is a tally of your answers to this question, not a personality score.
-> END
