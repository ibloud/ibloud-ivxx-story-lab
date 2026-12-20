// FICTIONALIZED reflection prototype, The Signal Between Us.
// Creative direction: Dominique Devereaux / IBLoud IVXX. Drafting: Dix (OpenAI).
VAR deck = 0
VAR question = 0
VAR solo_1 = false
VAR solo_2 = false
VAR solo_3 = false
VAR features_1 = false
VAR features_2 = false
VAR features_3 = false
-> entry

=== entry ===
The lights are on over one table. Someone tried to sell you odds on a dream nobody could see. Here, no money changes hands. The cards offer questions, not predictions.
One three-card spread per deck for this visit. Turn any card first, ask for a clarifier without drawing another, or keep your question to yourself.
-> choose_question

=== choose_question ===
Pick a lens, or think of your own question. Nothing you think has to be entered here.
+ [What is worth trying?]
  ~ question = 0
  -> resume
+ [What limit would let me try safely?]
  ~ question = 1
  -> resume
+ [Who could help without taking over?]
  ~ question = 2
  -> resume
+ [Keep my question to myself]
  ~ question = 3
  -> resume
+ [Leave the table]
  -> leave

=== resume ===
{ deck == 1: -> solo_table }
{ deck == 2: -> features_table }
-> select_deck

=== select_deck ===
Two books are waiting. One asks how to read what you see; the other remembers who was there.
+ [Choose Solo Deck: The Little Black Book]
  ~ deck = 1
  -> solo_table
+ [Choose Features Deck: The Scrapbook]
  ~ deck = 2
  -> features_table
+ [Ask a new question]
  -> choose_question
+ [Leave the table]
  -> leave

=== lens ===
{ question == 0: Your lens: What is worth trying? }
{ question == 1: Your lens: What limit would let me try safely? }
{ question == 2: Your lens: Who could help without taking over? }
{ question == 3: Your question stays yours. }
->->

=== leave ===
Write one sentence in your own words. Fold it small enough to carry. Keep it if it helps you remember what you can do, not what the world owes you.
You leave the table. No bet, no debt.
-> END

=== solo_table ===
Solo Deck · The Little Black Book
-> lens ->
+ {not solo_1} [Turn over the left card]
  ~ solo_1 = true
  -> solo_1_read
+ {solo_1} [Revisit the left card: 10 of clubs · The Mirror]
  -> solo_1_read
+ {not solo_2} [Turn over the middle card]
  ~ solo_2 = true
  -> solo_2_read
+ {solo_2} [Revisit the middle card: 5 of diamonds · The Cost]
  -> solo_2_read
+ {not solo_3} [Turn over the right card]
  ~ solo_3 = true
  -> solo_3_read
+ {solo_3} [Revisit the right card: King of diamonds · The Believer]
  -> solo_3_read
+ [Ask a new question without redrawing]
  -> choose_question
+ [Switch to Features Deck · The Scrapbook]
  ~ deck = 2
  -> features_table
+ [Leave the table]
  -> leave

=== solo_1_read ===
10 of clubs · The Mirror
A scratch gives the tile away: it is the same work under a different name.
What is already yours, even if nobody has called it valuable?
-> lens ->
+ [Ask for a clarifier on this card]
  -> solo_1_clarify
+ [Choose the next card or revisit a card]
  -> solo_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== solo_1_clarify ===
Clarifier · 10 of clubs · The Mirror
Name something you made or learned that would still matter without a witness.
{ question == 0: What version could you try before anyone has to say yes? }
{ question == 1: What limit makes this a choice you could reverse? }
{ question == 2: What exactly would you ask for, and what would you keep? }
{ question == 3: You do not have to share your answer. }
+ [Choose the next card or revisit a card]
  -> solo_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== solo_2_read ===
5 of diamonds · The Cost
A blank line in the little book has room for one cost, not an unlimited debt.
What can you risk without giving away your rent, your rest, or your rights?
-> lens ->
+ [Ask for a clarifier on this card]
  -> solo_2_clarify
+ [Choose the next card or revisit a card]
  -> solo_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== solo_2_clarify ===
Clarifier · 5 of diamonds · The Cost
Make the experiment smaller. Name one hour, one page, or one conversation, then name where you stop.
{ question == 0: What version could you try before anyone has to say yes? }
{ question == 1: What limit makes this a choice you could reverse? }
{ question == 2: What exactly would you ask for, and what would you keep? }
{ question == 3: You do not have to share your answer. }
+ [Choose the next card or revisit a card]
  -> solo_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== solo_3_read ===
King of diamonds · The Believer
A lamp is still on over a workbench that no customer has seen.
What could you make before you have proof anyone will want it?
-> lens ->
+ [Ask for a clarifier on this card]
  -> solo_3_clarify
+ [Choose the next card or revisit a card]
  -> solo_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== solo_3_clarify ===
Clarifier · King of diamonds · The Believer
The next step can be one rough page. The dream does not have to be finished to deserve evidence.
{ question == 0: What version could you try before anyone has to say yes? }
{ question == 1: What limit makes this a choice you could reverse? }
{ question == 2: What exactly would you ask for, and what would you keep? }
{ question == 3: You do not have to share your answer. }
+ [Choose the next card or revisit a card]
  -> solo_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== features_table ===
Features Deck · The Scrapbook
-> lens ->
+ {not features_1} [Turn over the left card]
  ~ features_1 = true
  -> features_1_read
+ {features_1} [Revisit the left card: Ace of clubs · The Ambassador]
  -> features_1_read
+ {not features_2} [Turn over the middle card]
  ~ features_2 = true
  -> features_2_read
+ {features_2} [Revisit the middle card: 4 of clubs · The Pivot]
  -> features_2_read
+ {not features_3} [Turn over the right card]
  ~ features_3 = true
  -> features_3_read
+ {features_3} [Revisit the right card: 5 of hearts · The Declaration]
  -> features_3_read
+ [Ask a new question without redrawing]
  -> choose_question
+ [Switch to Solo Deck · The Little Black Book]
  ~ deck = 1
  -> solo_table
+ [Leave the table]
  -> leave

=== features_1_read ===
Ace of clubs · The Ambassador
A mock playtest stub has two names on it: the maker's and the first person who showed up.
Who could see a rough version without needing to own it?
-> lens ->
+ [Ask for a clarifier on this card]
  -> features_1_clarify
+ [Choose the next card or revisit a card]
  -> features_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== features_1_clarify ===
Clarifier · Ace of clubs · The Ambassador
Pick one person and a small invitation. They can decline, and the project can still move.
{ question == 0: What version could you try before anyone has to say yes? }
{ question == 1: What limit makes this a choice you could reverse? }
{ question == 2: What exactly would you ask for, and what would you keep? }
{ question == 3: You do not have to share your answer. }
+ [Choose the next card or revisit a card]
  -> features_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== features_2_read ===
4 of clubs · The Pivot
A staged photo shows a paper arrow taped over the original route. Both marks are still visible.
What could change about your route without changing why you started?
-> lens ->
+ [Ask for a clarifier on this card]
  -> features_2_clarify
+ [Choose the next card or revisit a card]
  -> features_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== features_2_clarify ===
Clarifier · 4 of clubs · The Pivot
Name the thing you want to keep, then choose one part of the plan you would let go.
{ question == 0: What version could you try before anyone has to say yes? }
{ question == 1: What limit makes this a choice you could reverse? }
{ question == 2: What exactly would you ask for, and what would you keep? }
{ question == 3: You do not have to share your answer. }
+ [Choose the next card or revisit a card]
  -> features_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== features_3_read ===
5 of hearts · The Declaration
A rubbing of the maker's mark sits under an empty caption, waiting for the right name.
What would you want credited, paid for, or protected before the handoff?
-> lens ->
+ [Ask for a clarifier on this card]
  -> features_3_clarify
+ [Choose the next card or revisit a card]
  -> features_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave

=== features_3_clarify ===
Clarifier · 5 of hearts · The Declaration
Write down the one term you would need to say yes. Keeping the work private can also be a choice.
{ question == 0: What version could you try before anyone has to say yes? }
{ question == 1: What limit makes this a choice you could reverse? }
{ question == 2: What exactly would you ask for, and what would you keep? }
{ question == 3: You do not have to share your answer. }
+ [Choose the next card or revisit a card]
  -> features_table
+ [Ask a new question without redrawing]
  -> choose_question
+ [Leave the table]
  -> leave
