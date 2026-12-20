// Grade 6 Literature section: lessons, mini-lessons and practice questions.
(function(){
var B = window.BANK, CC = 'https://thecrashcourse.com/courses/';
// Insert after the last core (non-readiness) section. Optional = not part of the placement check.
var at = B.sections.findIndex(function(S){ return S.readiness; }); if (at < 0) at = B.sections.length;
B.sections.splice(at, 0, { id:'lit', name:'Literature', emoji:'📚', optional:true, skills:{
  lit_myth:'Greek myths & the hero\'s journey', lit_folk:'Fables, folktales & legends', lit_poem:'Poetry',
  lit_novel:'Reading a novel', lit_drama:'Plays & drama' } });

B.items.push(
// ---- Myths ----
{ s:'lit_myth', t:'mc', q:'In Greek myth, Persephone must spend part of each year in the Underworld. What does this myth explain?', c:['Why we have seasons','Why the ocean has waves','Where fire came from','Why the sun rises'], a:0, e:'Her mother Demeter, goddess of the harvest, grieves while Persephone is away, so crops stop growing: winter.' },
{ s:'lit_myth', t:'mc', q:'Icarus flies too close to the sun, and his wax wings melt. What lesson does the myth teach?', c:['Overconfidence and ignoring advice can lead to disaster','Always fly at night','Inventions never work','Fathers should not build things'], a:0, e:'His father Daedalus warned him about the sun. The myth warns against hubris (too much pride).' },
{ s:'lit_myth', t:'mc', q:'In the hero\'s journey, what usually happens right after the "call to adventure"?', c:['The hero hesitates or refuses at first','The hero returns home','The hero wins the final battle','The story ends'], a:0, e:'Many heroes first refuse the call, then a mentor or event pushes them to cross into the unknown.' },
{ s:'lit_myth', t:'mc', q:'Prometheus is punished by Zeus. Why?', c:['He gave fire to humans','He stole Zeus\'s throne','He opened a forbidden box','He flew too high'], a:0, e:'Prometheus took fire from the gods to help humans. Pandora is the one who opened the jar (or box).' },
// ---- Folktales ----
{ s:'lit_folk', t:'mc', q:'Which feature makes "The Tortoise and the Hare" a fable?', c:['Animal characters and a stated moral','It is very long','It has a real historical hero','It rhymes'], a:0, e:'Fables are short stories, usually with talking animals, that end with a lesson (moral).' },
{ s:'lit_folk', t:'mc', q:'A trickster character, like Anansi the spider, usually wins by...', c:['Being clever','Being the strongest','Using magic weapons','Waiting for help'], a:0, e:'Tricksters outwit bigger, stronger characters with cleverness (and sometimes get caught by their own tricks).' },
{ s:'lit_folk', t:'mc', q:'Many cultures have a "Cinderella" story. What does this tell us?', c:['People everywhere share similar hopes and themes','All stories were copied from one book','Folktales are always true','Only Europe has folktales'], a:0, e:'Similar tales appear in China, Egypt, Native American traditions and more, showing universal themes like kindness rewarded.' },
{ s:'lit_folk', t:'mc', q:'How is a legend different from a myth?', c:['A legend is often based on a real person or place, exaggerated over time','A legend is always about gods','A legend has talking animals','A legend has no hero'], a:0, e:'Legends (King Arthur, Johnny Appleseed) grow from real people or events. Myths explain the world, often with gods.' },
// ---- Poetry ----
{ s:'lit_poem', t:'mc', q:'"The wind whispered through the trees." Which device is this?', c:['Personification','Simile','Rhyme','Alliteration'], a:0, e:'Giving a human action (whispering) to something non-human (wind) is personification.' },
{ s:'lit_poem', t:'mc', q:'A group of lines in a poem, like a paragraph, is called a...', c:['Stanza','Verse chapter','Meter','Couplet only'], a:0, e:'A stanza is a group of lines. Two rhyming lines together are a couplet.' },
{ s:'lit_poem', t:'mc', q:'"Silly snakes slither slowly." What sound device is used?', c:['Alliteration','Onomatopoeia','Free verse','Metaphor'], a:0, e:'Repeating the starting consonant sound (s) is alliteration.' },
{ s:'lit_poem', t:'mc', q:'In "The Road Not Taken," Robert Frost writes about choosing between two paths. The roads mostly stand for...', c:['Choices in life','Real hiking trails only','A map of New England','Two friends'], a:0, e:'The roads are a metaphor for life decisions and how we look back on them.' },
// ---- Novel ----
{ s:'lit_novel', t:'mc', q:'In Hatchet, Brian survives alone in the wilderness. What is the main type of conflict?', c:['Character vs. nature','Character vs. society','Character vs. technology','No conflict'], a:0, e:'Brian struggles against hunger, weather, animals and the wild itself: character vs. nature (plus inner conflict about his parents).' },
{ s:'lit_novel', t:'mc', q:'Wonder is told by Auggie and several other characters. Why might an author use multiple narrators?', c:['To show how different people see the same events','To make the book shorter','Because one narrator got tired','To hide the plot'], a:0, e:'Seeing Via, Jack and others\' views builds empathy and shows that everyone has struggles.' },
{ s:'lit_novel', t:'mc', q:'In Number the Stars, Annemarie hides her friend Ellen\'s Star of David necklace. What theme does this show?', c:['Courage and loyalty in dangerous times','Jewelry is valuable','Friends should keep secrets from parents','War is exciting'], a:0, e:'Annemarie risks danger to protect Ellen from the Nazis, showing everyday courage.' },
{ s:'lit_novel', t:'mc', q:'A character who changes a lot during a novel is called...', c:['Dynamic','Static','Flat','Minor'], a:0, e:'Dynamic characters change. Static characters stay the same.' },
// ---- Drama ----
{ s:'lit_drama', t:'mc', q:'In a play script, the italic notes like (She slams the door.) are called...', c:['Stage directions','Dialogue','Narration','Footnotes'], a:0, e:'Stage directions tell actors how to move and speak, and describe the set.' },
{ s:'lit_drama', t:'mc', q:'Plays are divided into large parts called...', c:['Acts','Chapters','Stanzas','Paragraphs'], a:0, e:'Plays have acts, which are split into scenes.' },
{ s:'lit_drama', t:'mc', q:'The list of characters at the start of a play is the...', c:['Cast of characters','Glossary','Prologue only','Index'], a:0, e:'The cast list (dramatis personae) names who appears in the play.' },
{ s:'lit_drama', t:'mc', q:'How is reading a play different from reading a novel?', c:['You learn about characters mostly through dialogue and action','Plays have no characters','Plays are always funny','Plays never have conflict'], a:0, e:'Plays usually have no narrator, so you infer feelings from what characters say and do.' }
);

Object.assign(window.LEARN = window.LEARN || {}, {
lit_myth:{ what:'**Myths** are ancient stories that explain nature, teach lessons, and celebrate heroes. Greek myths are full of gods, monsters and heroes, and many follow the **hero\'s journey**.',
  keys:['Myths often explain something in nature: Persephone explains the seasons.','Myths teach lessons: Icarus warns against **hubris**, too much pride.','The **hero\'s journey**: ordinary world → call to adventure → trials and helpers → the big ordeal → return home changed.','Greek gods act like people: they get jealous, angry and proud. Zeus rules from Mount Olympus.'],
  ex:{ q:'Is Harry Potter a hero\'s journey?', steps:['Ordinary world: living under the stairs.','Call to adventure: the Hogwarts letter. Mentor: Dumbledore.','Trials, allies (Ron, Hermione) and an ordeal, then he returns home changed. Yes!'] },
  watch:'Pandora opened a jar (often called a box). Prometheus gave fire. Don\'t mix them up.',
  plan:['Read D\'Aulaires\' Book of Greek Myths or Rick Riordan\'s Percy Jackson\'s Greek Gods.','Map a favorite movie onto the hero\'s journey.','Find Greek words in brands and space: Nike, Apollo, Atlas.'],
  links:[['Crash Course: The Hero\'s Journey',CC+'the-heros-journey-and-the-monomyth-crash-course-world-mythology-25/']], search:'Greek mythology hero\'s journey' },
lit_folk:{ what:'**Folktales** are stories passed down by word of mouth. **Fables** are short tales with a moral, **legends** grow from real people, and **tricksters** win with brains.',
  keys:['A **fable** is short, often has talking animals, and ends with a moral (Aesop\'s fables).','**Tricksters** like Anansi, Coyote and Br\'er Rabbit outsmart stronger characters.','Many cultures tell similar tales (Cinderella stories worldwide), showing **universal themes**.','A **legend** is based on a real person or place, exaggerated over time (King Arthur, Paul Bunyan).'],
  ex:{ q:'"The Lion and the Mouse": a mouse frees a trapped lion. Moral?', steps:['The lion once spared the tiny mouse.','Later, the mouse chews the net to save the lion.','Moral: little friends may prove great friends; kindness is never wasted.'] },
  watch:'A moral is the lesson, not a summary. "A mouse saves a lion" is a summary.',
  plan:['Read Cinderella stories from three cultures and compare.','Write your own fable with a moral.','Ask a grandparent for a story they heard as a kid.'],
  links:[['Crash Course: Tricksters',CC+'tricksters-an-introduction-crash-course-world-mythology-20/']], search:'fables folktales legends' },
lit_poem:{ what:'**Poetry** packs big feelings into few words, using sound, images and comparisons. Read it aloud!',
  keys:['Poems are built from **lines** and **stanzas**. Some rhyme; **free verse** doesn\'t.','**Sound devices**: rhyme, rhythm, alliteration (silly snakes), onomatopoeia (buzz).','**Figurative language**: simile (like/as), metaphor, personification.','Find the **speaker\'s** feeling and the poem\'s message: what changes from beginning to end?'],
  ex:{ q:'Robert Frost, "Stopping by Woods on a Snowy Evening" ends: "And miles to go before I sleep." What does it mean?', steps:['Literally, the speaker has far to travel.','Figuratively, he has many responsibilities left in life.','Repeating the line twice makes it feel heavier and more thoughtful.'] },
  watch:'The speaker is not always the poet. Say "the speaker."',
  plan:['Read one poem aloud each day for a week.','Memorize a short poem (Frost or Dickinson).','Write a poem using one simile and one example of alliteration.'],
  links:[['Crash Course: Emily Dickinson',CC+'before-i-got-my-eye-put-out-the-poetry-of-emily-dickinson-crash-course-english-lit-8/']], search:'poetry for middle school' },
lit_novel:{ what:'A **novel** is a long story with characters who change, conflicts that build, and themes that develop. Sixth graders often read books like Hatchet, Wonder and Number the Stars.',
  keys:['**Conflict** drives the plot: vs. nature, vs. person, vs. society, vs. self.','**Dynamic** characters change; **static** ones don\'t. Track the main character from start to end.','**Point of view** shapes what we know: first person ("I") or third person.','**Theme** grows across the whole book. Look at what the character learns.'],
  ex:{ q:'Hatchet: how does Brian change?', steps:['At first he is scared, hungry and feels sorry for himself.','He learns to make fire, fish and build shelter through trial and error.','By the end he is patient and self-reliant. Theme: hardship can reveal strength.'] },
  watch:'Theme is a sentence about life, not one word like "survival."',
  plan:['Keep a reading journal: one sentence about the character each chapter.','Read Hatchet, Wonder or Number the Stars together and discuss.','Draw a plot mountain for the book.'],
  links:[['Crash Course: How and Why We Read',CC+'how-and-why-we-read-crash-course-english-literature-1/']], search:'reading a novel middle school' },
lit_drama:{ what:'A **play** is a story written to be performed. It uses dialogue and stage directions instead of narration.',
  keys:['Plays are divided into **acts** and **scenes**.','**Stage directions** (in italics or parentheses) describe actions, settings and tone.','**Dialogue** carries the story. Each line starts with the speaker\'s name.','Without a narrator, you **infer** characters\' feelings from their words and actions.'],
  ex:{ q:'(MAYA crosses her arms and turns away.) MAYA: Fine. Whatever. How does Maya feel?', steps:['Stage direction: crossed arms, turning away.','Dialogue: short, dismissive words.','She is upset or hurt, even though she says "fine."'] },
  watch:'Don\'t read stage directions aloud as dialogue when acting a scene.',
  plan:['Read a short play aloud as a family, each person taking a role.','Turn a page of a favorite novel into a script.','See a local theater or school play.'],
  links:[['Crash Course: What Is Theater?',CC+'what-is-theater-crash-course-theater-1/']], search:'reading drama plays' }
});

window.MINI = window.MINI || {};
function M(t,hk,h,p,q,a,c,w){return {title:t,hook:hk,steps:[{h:h,p:p,try:{q:q,a:a},cue:c}],wrap:w||[]};}
Object.assign(window.MINI, {
lit_myth:[
 M('Myths explain nature','Before science, people told stories.','Explanation myths','Persephone eats pomegranate seeds in the Underworld and must return each year. Her mother Demeter grieves, causing winter.','What natural event does the Persephone myth explain?','The seasons.',['write','Invent a myth explaining why the moon changes shape.'],[['cc','Watch the Crash Course video: What Is Myth?',CC+'what-is-myth-crash-course-world-mythology-1/']]),
 M('Myths teach lessons','Pride comes before a fall.','Hubris','Icarus ignored his father\'s warning and flew too high. His wings melted.','What is hubris?','Too much pride or overconfidence.',['discuss','When has overconfidence gotten someone in trouble?'],[]),
 M('The hero\'s journey','Most adventure stories share one shape.','Stages','Ordinary world → call → refusal → mentor → trials → ordeal → reward → return changed.','Name the mentor in Star Wars (A New Hope).','Obi-Wan Kenobi.',['write','Map your favorite movie onto the hero\'s journey.'],[['cc','Watch the Crash Course video: The Hero\'s Journey',CC+'the-heros-journey-and-the-monomyth-crash-course-world-mythology-25/']]),
 M('Gods with human flaws','Greek gods were powerful and moody.','Olympians','Zeus (sky), Poseidon (sea), Athena (wisdom), Hades (Underworld). They feel jealousy, anger and pride.','Who is the goddess of wisdom?','Athena.',['search','Learn more: search "Greek gods family tree"','Greek gods family tree'],[['cc','Watch the Crash Course video: Greek and Roman Pantheons',CC+'the-greeks-and-romans-pantheons-part-3-crash-course-world-mythology-9/']])
],
lit_folk:[
 M('Fables','Short stories with a lesson.','Find the moral','Aesop\'s fables use animals to teach. The tortoise wins by steady effort.','Moral of "The Boy Who Cried Wolf"?','Liars aren\'t believed, even when they tell the truth.',['write','Write a 5-sentence fable with a moral.'],[]),
 M('Tricksters','Brains beat brawn.','Clever heroes','Anansi (West Africa), Coyote (Native American), Br\'er Rabbit (African American folklore).','How do tricksters usually win?','By being clever.',['discuss','Which modern characters are tricksters? (Bugs Bunny?)'],[['cc','Watch the Crash Course video: Tricksters',CC+'tricksters-an-introduction-crash-course-world-mythology-20/']]),
 M('Universal themes','The same story, around the world.','Compare versions','Cinderella-like tales: Yeh-Shen (China), Rhodopis (Egypt), Sootface (Ojibwe).','What theme do Cinderella stories share?','Kindness and goodness are rewarded.',['search','Learn more: search "Cinderella stories around the world"','Cinderella stories around the world'],[]),
 M('Legends','Real roots, tall branches.','Legend vs. myth','Legends grow from real people (Johnny Appleseed was real). Myths explain the world.','Was King Arthur a myth or legend?','A legend (possibly based on a real leader).',['real','Look up a Plymouth or Massachusetts legend.'],[])
],
lit_poem:[
 M('Lines and stanzas','Poems are shaped on purpose.','Structure','A line is one row; a stanza is a group of lines. Free verse doesn\'t rhyme or follow a beat.','Two rhyming lines together?','A couplet.',['experiment','Rearrange a short poem\'s lines. Does the meaning change?'],[]),
 M('Sound devices','Poems are made to be heard.','Hear it','Rhyme, rhythm, alliteration, onomatopoeia.','"Buzz," "pop," "sizzle" are examples of?','Onomatopoeia.',['experiment','Read a poem aloud and clap the rhythm.'],[]),
 M('Figurative language','Comparisons create pictures.','Simile, metaphor, personification','"Snow is a blanket." "The sun smiled."','"The sun smiled" is?','Personification.',['write','Write a metaphor about your best friend.'],[['cc','Watch the Crash Course video: The Poetry of Emily Dickinson',CC+'before-i-got-my-eye-put-out-the-poetry-of-emily-dickinson-crash-course-english-lit-8/']]),
 M('Speaker and message','Who is talking, and what changes?','Find the shift','Look for a turn: words like "but" or "yet," or a new stanza mood.','Why say "speaker" not "poet"?','The voice in a poem may not be the poet\'s own.',['discuss','Read "The Road Not Taken." What choice is the speaker thinking about?'],[])
],
lit_novel:[
 M('Conflict','No problem, no story.','Four types','vs. nature (Hatchet), vs. person, vs. society (Number the Stars), vs. self.','Annemarie vs. Nazi soldiers is?','Character vs. society (and person).',['write','Name the main conflict in the book you\'re reading.'],[]),
 M('Character change','Watch who grows.','Dynamic vs. static','Auggie grows more confident; classmates like Jack learn kindness.','A character who stays the same?','Static.',['write','Describe your main character at the start vs. end.'],[]),
 M('Point of view','Who tells the story matters.','First vs. third','Hatchet is third person, close to Brian. Wonder is first person, with multiple narrators.','Why use several narrators?','To show different perspectives.',['write','Retell a scene from another character\'s view.'],[]),
 M('Theme across a book','Big lessons build slowly.','Track it','Note moments when a character learns something.','One theme of Wonder?','"Choose kind," or kindness matters.',['discuss','What theme stays with you from a favorite book?'],[['cc','Watch the Crash Course video: How and Why We Read',CC+'how-and-why-we-read-crash-course-english-literature-1/']])
],
lit_drama:[
 M('Acts and scenes','Plays have chapters too.','Structure','Acts are big sections; scenes change place or time.','What usually starts a new scene?','A change in place or time.',['experiment','Act out one scene with family.'],[['cc','Watch the Crash Course video: What Is Theater?',CC+'what-is-theater-crash-course-theater-1/']]),
 M('Stage directions','Hidden instructions.','Read the italics','(whispering) tells how to say a line; (Lights fade.) sets the mood.','Are stage directions spoken aloud?','No.',['write','Add stage directions to a short dialogue.'],[]),
 M('Dialogue','Talk drives the story.','Script format','NAME: line. No quotation marks.','How do you know who\'s speaking in a script?','The name before the line.',['write','Write a 6-line script of a funny argument.'],[]),
 M('Inferring feelings','No narrator to explain.','Words + actions','Combine what characters say with what they do.','"(Smiling) I\'m fine." vs. "(Tearing up) I\'m fine." Difference?','The first is likely fine; the second is upset.',['discuss','Watch a short scene with the sound off. What can you tell?'],[])
]
});
})();

// Full-length lessons, shown as buttons on the skill page.
window.DEEP = Object.assign(window.DEEP || {}, { rp:[{ title:'Ratios: whose lemonade is more lemony?', href:'lessons/ratios.html', ideas:[0] },
  { title:'Part-to-part or part-to-whole: can a team win 3/2 of its games?', href:'lessons/part-to-whole.html', ideas:[1] },
  { title:'Unit rates: is the bigger box really the better deal?', href:'lessons/unit-rates.html', ideas:[2] },
  { title:'Percent of a number: how much do you really save at 30% off?', href:'lessons/percent-of-a-number.html', ideas:[3] },
  { title:'Finding the whole: you have read 45 pages. How long is the book?', href:'lessons/percent-find-the-whole.html', ideas:[4] }] });
window.DEEP.evid = [{ title:'Evidence: who ate the last muffin?', href:'lessons/evidence.html' }];
Object.assign(window.DEEP, {
  idea:[{ title:'Central idea and theme: What’s this story really about?', href:'lessons/theme.html' }],
  ns:[{ title:'Fractions and division: How many ¾-cup scoops are in a bag?', href:'lessons/fractions.html' }],
  neg:[{ title:'Negative numbers: How can a place be below zero?', href:'lessons/negative-numbers.html' }],
  gram:[{ title:'Grammar and punctuation: Can a comma save Grandma?', href:'lessons/grammar.html' }],
  eq:[{ title:'Equations and inequalities: What’s the mystery number in the bag?', href:'lessons/equations.html' }],
  purp:[{ title:'Author’s purpose: What does this ad want from you?', href:'lessons/authors-purpose.html' }],
  geo:[{ title:'Area and volume: How much paint does a bedroom need?', href:'lessons/area-volume.html' }],
  lit_myth:[{ title:'Greek myths: Why does the hero always say no at first?', href:'lessons/greek-myths.html' }] });
Object.assign(window.DEEP, {
  ee:[{ title:"Expressions: Can one rule price any pizza order?", href:"lessons/expressions.html" }],
  sp:[{ title:"Statistics: How tall is a \u201ctypical\u201d sixth grader?", href:"lessons/statistics.html" }],
  voc:[{ title:"Word meaning in context: Can you crack a word you have never seen?", href:"lessons/word-meaning.html" }],
  char:[{ title:"Characters and events: What does a choice tell you about someone?", href:"lessons/characters.html" }],
  craft:[{ title:"Structure and word choice: Why did the author pick that word?", href:"lessons/word-choice.html" }],
  lit_folk:[{ title:"Fables, folktales and legends: Why do animals do the teaching?", href:"lessons/fables.html" }],
  lit_poem:[{ title:"Poetry: Can a poem paint a picture of something invisible?", href:"lessons/poetry.html" }],
  lit_novel:[{ title:"Reading a novel: Who is telling the story, and can you trust them?", href:"lessons/novels.html" }],
  lit_drama:[{ title:"Plays and drama: How do you know a feeling with no narrator?", href:"lessons/drama.html" }] });
Object.assign(window.DEEP, {
  r_life_science:[{ title:"Life science: Why don\u2019t you fall apart if you\u2019re made of tiny cells?", href:"lessons/life-science.html" }],
  r_earth_science_and_astron:[{ title:"Earth science and astronomy: Why is it summer in Australia during our winter?", href:"lessons/earth-science.html" }],
  r_physical_science:[{ title:"Physical science: Where does a puddle go?", href:"lessons/physical-science.html" }],
  r_scientific_investigation:[{ title:"Scientific investigation and engineering: Which paper towel is really the strongest?", href:"lessons/investigation.html" }],
  r_geography_and_map_skills:[{ title:"Geography and map skills: Why does Greenland look so huge on maps?", href:"lessons/maps.html" }],
  r_colonial_america_and_ame:[{ title:"Colonial America and American Revolution: Why would anyone dump tea in a harbor?", href:"lessons/revolution.html" }],
  r_government_and_civics:[{ title:"Government and civics: Who can tell the President no?", href:"lessons/civics.html" }],
  r_expansion_civil_war_and_:[{ title:"Expansion, Civil War and civil rights: How can one country split in two?", href:"lessons/civil-war.html" }],
  r_opinion_writing:[{ title:"Opinion writing: Can you win the case for a class pet?", href:"lessons/opinion-writing.html" }],
  r_narrative_writing:[{ title:"Narrative writing: How do you make a reader feel they\u2019re there?", href:"lessons/narrative-writing.html" }],
  r_informational_writing:[{ title:"Informational writing: Could an alien make a sandwich from your directions?", href:"lessons/informative-writing.html" }],
  r_evidence_based_writing:[{ title:"Evidence-based writing: How do you prove it with the text?", href:"lessons/evidence-writing.html" }],
  r_editing_and_conventions:[{ title:"Editing and conventions: Can you catch the mistake spellcheck misses?", href:"lessons/editing.html" }] });
Object.assign(window.DEEP, {
  r_arithmetic_and_number_fl:[{ title:"Arithmetic and number fluency: How can you multiply 25 \u00d7 36 in your head?", href:"lessons/arithmetic.html" }],
  r_place_value_and_rounding:[{ title:"Place value and rounding: When is \u201cabout a million\u201d good enough?", href:"lessons/place-value.html" }],
  r_fractions:[{ title:"Fractions: Is a third of a big pizza more than half a small one?", href:"lessons/fractions-review.html" }],
  r_decimals_and_money:[{ title:"Decimals and money: Did you get the right change?", href:"lessons/decimals-money.html" }],
  r_expressions_and_patterns:[{ title:"Expressions and patterns: How many toothpicks make 100 squares?", href:"lessons/patterns.html" }],
  r_geometry_measurement_and:[{ title:"Geometry, measurement and data: Will the new couch fit through the door?", href:"lessons/geometry-data.html" }] });
Object.assign(window.DEEP, {
  r_grammar_and_sentence_str:[{ title:"Grammar and sentence structure: When is a sentence not a sentence?", href:"lessons/sentence-structure.html" }],
  r_punctuation_and_capitali:[{ title:"Punctuation and capitalization: Why does one apostrophe change who owns the cookies?", href:"lessons/punctuation.html" }],
  r_vocabulary_and_word_mean:[{ title:"Vocabulary and word meaning: Why do so many words have \u201ctele\u201d in them?", href:"lessons/vocabulary.html" }],
  r_literary_reading_compreh:[{ title:"Literary reading comprehension: What isn\u2019t the story telling you?", href:"lessons/literary-reading.html" }],
  r_informational_reading_co:[{ title:"Informational reading comprehension: How can you find the answer without reading every word twice?", href:"lessons/informational-reading.html" }],
  r_adv_percentages_an:[{ title:"Percentages and ratios: Is 30% off then 20% off the same as half price?", href:"lessons/adv-percentages.html" }],
  r_adv_expressions_an:[{ title:"Expressions and equations: What\u2019s my number?", href:"lessons/adv-expressions.html" }],
  r_adv_integers:[{ title:"Integers: Can you owe more than nothing?", href:"lessons/adv-integers.html" }] });
Object.assign(window.DEEP, {
  r_adv_statistics:[{ title:"Statistics: Can one slow bus change what \u201cusually\u201d means?", href:"lessons/adv-statistics.html" }],
  r_adv_geometry:[{ title:"Geometry: Can the same fence give you a bigger garden?", href:"lessons/adv-geometry.html" }],
  r_adv_rates_fraction:[{ title:"Rates, fraction division and applications: How many drinks can you pour from one pitcher?", href:"lessons/adv-rates.html" }] });
