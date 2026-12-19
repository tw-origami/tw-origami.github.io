// Grade 9 Literature section: lessons, mini-lessons and practice questions.
(function(){
var B = window.BANK, CC = 'https://thecrashcourse.com/courses/';
var at = B.sections.findIndex(function(S){ return S.readiness; }); if (at < 0) at = B.sections.length;
B.sections.splice(at, 0, { id:'lit', name:'Literature', emoji:'📚', optional:true, skills:{
  lit_short:'Short stories', lit_poem:'Poetry & sonnets', lit_rj:'Romeo and Juliet', lit_ody:'The Odyssey', lit_novel:'Classic novels' } });

B.items.push(
// ---- Short stories ----
{ s:'lit_short', t:'mc', q:'In "The Gift of the Magi," Della sells her hair to buy Jim a watch chain, while Jim sells his watch to buy her combs. This is an example of...', c:['Situational irony','Foreshadowing','Flashback','Personification'], a:0, e:'The outcome is the opposite of what the characters (and readers) expect: situational irony.' },
{ s:'lit_short', t:'mc', q:'The narrator of "The Tell-Tale Heart" insists he is not mad while describing a crime. He is best described as...', c:['An unreliable narrator','An objective narrator','A third-person omniscient narrator','A minor character'], a:0, e:'His claims of sanity clash with his actions, so readers can\'t trust his account.' },
{ s:'lit_short', t:'mc', q:'In "The Most Dangerous Game," Rainsford becomes the hunted on General Zaroff\'s island. The main conflict is...', c:['Character vs. character (and nature)','Character vs. technology','Character vs. society only','There is no conflict'], a:0, e:'Rainsford fights Zaroff and survives the island\'s dangers.' },
{ s:'lit_short', t:'mc', q:'In Maupassant\'s "The Necklace," Mathilde spends ten years repaying a lost necklace, then learns it was fake. The theme is mainly about...', c:['The cost of pride and appearances','The joy of jewelry','Honesty always being rewarded quickly','City life'], a:0, e:'Her desire to look wealthy, and pride in not admitting the loss, ruin her life.' },
// ---- Poetry ----
{ s:'lit_poem', t:'mc', q:'A Shakespearean sonnet has...', c:['14 lines ending in a rhyming couplet','10 lines of free verse','3 lines of 5-7-5 syllables','No set pattern'], a:0, e:'Three quatrains (ABAB CDCD EFEF) and a final couplet (GG), usually in iambic pentameter.' },
{ s:'lit_poem', t:'mc', q:'Iambic pentameter is a line of...', c:['Five da-DUM beats (10 syllables)','Five rhyming words','Five stanzas','Any 5 words'], a:0, e:'An iamb is unstressed-stressed (da-DUM). Pentameter means five of them.' },
{ s:'lit_poem', t:'mc', q:'The "volta" in a sonnet is...', c:['A turn or shift in thought','The title','The rhyme scheme','The last word'], a:0, e:'In Shakespearean sonnets, the turn often comes in the final couplet.' },
{ s:'lit_poem', t:'mc', q:'Emily Dickinson\'s poems are known for...', c:['Dashes, slant rhyme and short lines','Very long epic stories','No punctuation at all','Being written as plays'], a:0, e:'Dickinson used dashes, unusual capitalization and slant (near) rhyme.' },
// ---- Romeo and Juliet ----
{ s:'lit_rj', t:'mc', q:'The Prologue tells the audience the lovers will die. Knowing this while the characters don\'t creates...', c:['Dramatic irony','Comic relief','A soliloquy','An aside'], a:0, e:'Dramatic irony: the audience knows more than the characters.' },
{ s:'lit_rj', t:'mc', q:'Which event is the major turning point that leads to Romeo\'s banishment?', c:['Mercutio\'s death and Romeo killing Tybalt','The Capulet party','The balcony scene','The Prince\'s first speech'], a:0, e:'After Tybalt kills Mercutio, Romeo kills Tybalt and is banished from Verona.' },
{ s:'lit_rj', t:'mc', q:'Why does Friar Laurence\'s plan fail?', c:['His letter to Romeo is never delivered','Juliet refuses the potion','The Nurse tells Lord Capulet','Romeo returns to Mantua'], a:0, e:'Friar John is quarantined, so Romeo never learns Juliet is only sleeping.' },
{ s:'lit_rj', t:'mc', q:'A speech a character gives alone on stage, revealing thoughts, is a...', c:['Soliloquy','Dialogue','Prologue','Stage direction'], a:0, e:'Juliet\'s "O Romeo, Romeo, wherefore art thou Romeo?" is spoken as she thinks she is alone.' },
// ---- Odyssey ----
{ s:'lit_ody', t:'mc', q:'The Odyssey begins in the middle of the story, years after Troy. This technique is called...', c:['In medias res','Foreshadowing','Denouement','Allusion'], a:0, e:'Latin for "in the middle of things." Odysseus\'s earlier adventures are told in flashback.' },
{ s:'lit_ody', t:'mc', q:'Odysseus tells the Cyclops his name is "Nobody." Why is this clever?', c:['When Polyphemus calls for help, he says "Nobody" is hurting him','It scares the Cyclops','It is his real name','It makes him invisible'], a:0, e:'The other Cyclopes think nothing is wrong. (Odysseus later brags his real name, angering Poseidon.)' },
{ s:'lit_ody', t:'mc', q:'Phrases like "gray-eyed Athena" and "rosy-fingered Dawn" are called...', c:['Epithets','Similes','Puns','Oxymorons'], a:0, e:'Epithets are repeated descriptive phrases that helped oral storytellers.' },
{ s:'lit_ody', t:'mc', q:'Penelope tests suitors with Odysseus\'s bow. What value does her character best show?', c:['Loyalty and cleverness','Greed','Impatience','Cowardice'], a:0, e:'She delays the suitors for years (like unweaving her loom at night) while staying faithful.' },
// ---- Novels ----
{ s:'lit_novel', t:'mc', q:'In To Kill a Mockingbird, Atticus says it\'s a sin to kill a mockingbird. The mockingbird symbolizes...', c:['Innocent people who do no harm','Danger in the South','Freedom of speech','Atticus\'s childhood'], a:0, e:'Tom Robinson and Boo Radley are "mockingbirds": innocent people harmed by others.' },
{ s:'lit_novel', t:'mc', q:'To Kill a Mockingbird is narrated by Scout as an adult looking back. This lets the reader...', c:['See events through a child\'s eyes with adult reflection','Know every character\'s thoughts','Hear only Atticus\'s view','Skip the trial'], a:0, e:'Scout\'s first-person retrospective voice mixes childhood innocence with adult understanding.' },
{ s:'lit_novel', t:'mc', q:'In Lord of the Flies, the conch shell represents...', c:['Order and democracy','Hunting and violence','Rescue','Fear of the beast'], a:0, e:'Holding the conch gives the right to speak. When it shatters, order collapses.' },
{ s:'lit_novel', t:'mc', q:'In Of Mice and Men, George and Lennie dream of owning a small farm. The dream represents...', c:['Hope and the American Dream','Their real farm','Lennie\'s fear','Curley\'s plan'], a:0, e:'The farm symbolizes independence and belonging, a hope that proves hard to reach.' }
);

Object.assign(window.LEARN = window.LEARN || {}, {
lit_short:{ what:'**Short stories** pack a whole plot, character and theme into a few pages. Ninth graders often read classics by O. Henry, Poe, Richard Connell and Guy de Maupassant.',
  keys:['**Irony**: situational (the opposite of what\'s expected), dramatic (readers know more) and verbal (saying the opposite of what you mean).','An **unreliable narrator** can\'t be trusted (Poe\'s "The Tell-Tale Heart").','**Suspense** builds through pacing, foreshadowing and setting ("The Most Dangerous Game").','A **twist ending** often reveals the theme ("The Necklace," "The Gift of the Magi").'],
  ex:{ q:'"The Gift of the Magi": what is the theme?', steps:['Each spouse sacrifices their most treasured possession for the other.','The gifts become useless, which is ironic.','Theme: true love is shown through selfless sacrifice, not things.'] },
  watch:'Coincidence is not always irony. Irony needs a contrast between expectation and reality.',
  plan:['Read one classic short story a week (most are free online).','Discuss the ending: was it fair? Surprising?','Write a 1-page story with a twist ending.'],
  links:[['Crash Course: How and Why We Read',CC+'how-and-why-we-read-crash-course-english-literature-1/']], search:'short story analysis irony' },
lit_poem:{ what:'High school poetry adds **form** (sonnets, meter) to the tools you know (imagery, figurative language).',
  keys:['A **sonnet** has 14 lines. Shakespearean: three quatrains + a couplet (ABAB CDCD EFEF GG).','**Iambic pentameter**: five da-DUM beats per line ("But SOFT, what LIGHT through YONder WINdow BREAKS").','The **volta** is the turn, a shift in thought or tone.','**Tone** and **imagery** carry meaning. Ask: how does the speaker feel, and how do we know?'],
  ex:{ q:'Shakespeare\'s Sonnet 18 begins "Shall I compare thee to a summer\'s day?" What is the volta?', steps:['Lines 1–8 list how summer is imperfect (too short, too hot).','Line 9 turns: "But thy eternal summer shall not fade."','The couplet says the poem itself will keep the beloved alive forever.'] },
  watch:'Don\'t stop reading at the end of each line. Follow the punctuation.',
  plan:['Clap out iambic pentameter in a famous line.','Read one Dickinson and one Frost poem; compare tone.','Write a sonnet about something ordinary (your dog, pizza).'],
  links:[['Crash Course: Shakespeare\'s Sonnets',CC+'shakespeares-sonnets-crash-course-literature-304/']], search:'sonnet iambic pentameter' },
lit_rj:{ what:'**Romeo and Juliet** (Shakespeare, c. 1595) is a tragedy about two young lovers from feuding families in Verona.',
  keys:['The **Prologue** (a sonnet) reveals the ending, creating **dramatic irony**.','Mercutio\'s death in Act 3 is the **turning point**; Romeo kills Tybalt and is banished.','**Soliloquies** and **asides** reveal private thoughts.','Themes: haste and impulsiveness, fate vs. choice, love vs. hate.'],
  ex:{ q:'Who is responsible for the tragedy?', steps:['Fate: "star-crossed lovers" suggests destiny.','Choices: the lovers rush; parents feud; the Friar\'s risky plan.','A strong answer argues one side with evidence from the text.'] },
  watch:'"Wherefore art thou Romeo?" means "WHY are you Romeo (a Montague)?", not "where."',
  plan:['Watch a film version after reading each act.','Act out the balcony scene.','Debate: fate or bad choices?'],
  links:[['Crash Course: Romeo and Juliet, Part I',CC+'of-pentameter-bear-baiting-romeo-juliet-part-i-crash-course-english-literature-2/']], search:'Romeo and Juliet analysis' },
lit_ody:{ what:'**The Odyssey**, the epic poem attributed to Homer, follows Odysseus\'s ten-year journey home after the Trojan War.',
  keys:['An **epic** is a long narrative poem about a hero, with gods, monsters and a long journey.','It begins **in medias res**; earlier adventures are told in flashback.','**Epithets** ("gray-eyed Athena," "rosy-fingered Dawn") helped oral storytellers.','Key values: **xenia** (hospitality), loyalty (Penelope) and cleverness over strength.'],
  ex:{ q:'Is Odysseus a good leader?', steps:['Yes: clever escapes (the Cyclops, the Trojan Horse).','No: his pride (shouting his name to Polyphemus) brings Poseidon\'s anger.','He is a complex hero: brilliant but flawed.'] },
  watch:'The Iliad is about the Trojan War; The Odyssey is about the trip home.',
  plan:['Read a modern translation (Emily Wilson\'s is very readable).','Make a map of Odysseus\'s stops.','Compare Odysseus to a modern hero.'],
  links:[['Crash Course: The Odyssey',CC+'a-long-and-difficult-journey-or-the-odyssey-crash-course-literature-201/']], search:'The Odyssey summary analysis' },
lit_novel:{ what:'Ninth graders often read **To Kill a Mockingbird**, **Of Mice and Men** and **Lord of the Flies**, novels about justice, friendship and human nature.',
  keys:['**Symbols** stand for bigger ideas: the mockingbird (innocence), the conch (order).','**Narration** shapes meaning: adult Scout looks back on childhood.','**Setting** matters: 1930s Alabama, Depression-era California, a deserted island.','**Theme**: justice and prejudice, loneliness and dreams, civilization vs. savagery.'],
  ex:{ q:'Why does Golding put boys on an island with no adults?', steps:['Removing society tests what people are like without rules.','Ralph (order) and Jack (power) split the group.','Theme: civilization is fragile; anyone can turn cruel.'] },
  watch:'A symbol has a literal meaning too. The conch is a real shell before it means order.',
  plan:['Read one novel together and keep a symbol log.','Compare the book with its film.','Write a thesis about one symbol.'],
  links:[['Crash Course: To Kill a Mockingbird',CC+'to-kill-a-mockingbird-part-i-crash-course-literature-210/']], search:'To Kill a Mockingbird themes' }
});

window.MINI = window.MINI || {};
function M(t,hk,h,p,q,a,c,w){return {title:t,hook:hk,steps:[{h:h,p:p,try:{q:q,a:a},cue:c}],wrap:w||[]};}
Object.assign(window.MINI, {
lit_short:[
 M('Three kinds of irony','Expect one thing, get another.','Situational, dramatic, verbal','Situational: a fire station burns. Dramatic: the audience knows the killer. Verbal: "Lovely weather" in a storm.','Della\'s haircut in "Gift of the Magi" is?','Situational irony.',['write','Write one example of each type of irony.'],[]),
 M('Unreliable narrators','Don\'t believe everything you read.','Look for contradictions','Poe\'s narrator says he\'s calm while his actions are frantic.','Clue that a narrator is unreliable?','Their claims don\'t match their actions.',['discuss','Can you think of a movie with an unreliable narrator?'],[]),
 M('Building suspense','Keep readers on edge.','Tools of suspense','Foreshadowing, short sentences, a dangerous setting, a ticking clock.','How does Connell open "The Most Dangerous Game" with suspense?','Talk of a mysterious island sailors fear.',['write','Write a suspenseful paragraph using short sentences.'],[]),
 M('Twist endings','The last line changes everything.','Reread with new eyes','"The Necklace": the jewels were fake, so ten years of work were for nothing.','What does the twist in "The Necklace" reveal?','The cost of pride and appearances.',['discuss','Was the ending fair to Mathilde?'],[['cc','Watch the Crash Course video: How and Why We Read',CC+'how-and-why-we-read-crash-course-english-literature-1/']])
],
lit_poem:[
 M('Sonnets','14 lines of argument.','Shakespearean form','ABAB CDCD EFEF GG: three quatrains + couplet.','How many lines in a sonnet?','14.',['write','Mark the rhyme scheme of Sonnet 18.'],[['cc','Watch the Crash Course video: Shakespeare\'s Sonnets',CC+'shakespeares-sonnets-crash-course-literature-304/']]),
 M('Iambic pentameter','The heartbeat of English poetry.','da-DUM ×5','"If MUsic BE the FOOD of LOVE, play ON."','How many syllables in a line?','10.',['experiment','Tap the beat of your name: is it an iamb?'],[]),
 M('The volta','Poems change direction.','Find the turn','Look for "but," "yet," or a new stanza.','Where\'s the volta in a Shakespearean sonnet usually?','The final couplet (or line 9).',['write','Find the turn in a poem you like.'],[]),
 M('Tone and imagery','Words create mood.','Name the feeling','Dickinson\'s dashes create pauses and tension.','Tone words: name three.','Somber, joyful, ironic (and more).',['discuss','Read a Dickinson poem aloud. What\'s the tone?'],[['cc','Watch the Crash Course video: Emily Dickinson',CC+'before-i-got-my-eye-put-out-the-poetry-of-emily-dickinson-crash-course-english-lit-8/']])
],
lit_rj:[
 M('The Prologue','Spoilers on purpose.','Dramatic irony','The Chorus says "a pair of star-crossed lovers take their life," so we watch with dread.','Why reveal the ending?','To create dramatic irony and focus on how it happens.',['discuss','Does knowing the ending ruin a story?'],[['cc','Watch the Crash Course video: Romeo and Juliet, Part I',CC+'of-pentameter-bear-baiting-romeo-juliet-part-i-crash-course-english-literature-2/']]),
 M('The turning point','From comedy to tragedy.','Act 3, Scene 1','Tybalt kills Mercutio; Romeo kills Tybalt; Romeo is banished.','What does Mercutio curse?','"A plague o\' both your houses!"',['write','Explain how Act 3 changes the play\'s mood.'],[]),
 M('Soliloquies and asides','Hearing private thoughts.','Alone vs. aside','Soliloquy: alone on stage. Aside: a quick remark to the audience others can\'t hear.','Juliet on her balcony, thinking she\'s alone?','Soliloquy.',['experiment','Perform a soliloquy aloud.'],[]),
 M('Themes','Why the story lasts.','Haste, fate, love vs. hate','They marry within a day of meeting; Friar warns, "Wisely and slow."','Who warns about haste?','Friar Laurence.',['discuss','Fate or choices: who is to blame?'],[['cc','Watch the Crash Course video: Romeo and Juliet, Part II',CC+'love-or-lust-romeo-and-juliet-part-ii-crash-course-english-literature-3/']])
],
lit_ody:[
 M('Epic poems','Big heroes, big journeys.','Features','Long poem, heroic figure, gods intervene, vast setting.','Name another epic.','The Iliad (or Gilgamesh, Beowulf).',['search','Learn more: search "Epic of Gilgamesh"','Epic of Gilgamesh'],[['cc','Watch the Crash Course video: The Odyssey',CC+'a-long-and-difficult-journey-or-the-odyssey-crash-course-literature-201/']]),
 M('In medias res','Start in the middle.','Flashback structure','We meet Telemachus and Odysseus near the end; Odysseus tells his adventures to the Phaeacians.','What does in medias res mean?','In the middle of things.',['write','Name a movie that starts in the middle.'],[]),
 M('Epithets','Repeated labels.','Oral tradition','"Wily Odysseus," "gray-eyed Athena," "wine-dark sea."','Why did epithets help storytellers?','They helped them remember and fill out the rhythm.',['write','Give epithets to three family members.'],[]),
 M('Greek values','What the story celebrates.','Xenia, loyalty, cleverness','Guests must be welcomed; the suitors break xenia, Penelope stays loyal.','Why are the suitors punished?','They abuse hospitality in Odysseus\'s home.',['discuss','How do we show hospitality today?'],[['cc','Watch the Crash Course video: The Hero\'s Journey',CC+'the-heros-journey-and-the-monomyth-crash-course-world-mythology-25/']])
],
lit_novel:[
 M('Symbols','Things that mean more.','Literal + figurative','Mockingbird = innocence. Conch = order. Piggy\'s glasses = reason and science.','What do Piggy\'s glasses represent?','Intelligence and reason (they also make fire).',['write','Pick an object from your life and explain what it symbolizes.'],[['cc','Watch the Crash Course video: Lord of the Flies',CC+'lord-of-the-flies-crash-course-literature-305/']]),
 M('Narration','Whose eyes do we see through?','Retrospective narrator','Adult Scout recalls childhood, mixing innocence and insight.','Advantage of a child narrator?','Shows injustice plainly, without excuses.',['discuss','How would the story change told by Atticus?'],[['cc','Watch the Crash Course video: To Kill a Mockingbird',CC+'to-kill-a-mockingbird-part-i-crash-course-literature-210/']]),
 M('Setting','When and where shape everything.','Historical context','Maycomb in the 1930s: segregation and the Great Depression shape the trial.','Why does the 1930s setting matter in Mockingbird?','Racism and poverty shape how Tom Robinson is treated.',['search','Learn more: search "Great Depression for students"','Great Depression for students'],[['cc','Watch the Crash Course video: Race, Class and Gender in To Kill a Mockingbird',CC+'race-class-and-gender-in-to-kill-a-mockingbird-crash-course-literature-211/']]),
 M('Themes in novels','Big ideas about people.','Find the message','Justice and prejudice; loneliness and dreams; civilization vs. savagery.','Theme of Of Mice and Men?','Loneliness, and how fragile dreams can be.',['write','Write a thesis about one theme with two pieces of evidence.'],[])
]
});
})();

// Full-length lessons, shown as buttons on the skill page. `ideas` limits which mini-lesson pop-ups show one.
window.DEEP = Object.assign(window.DEEP || {}, {
  lit_poem:[{ title:'Sonnets: read Shakespeare\'s Sonnet 18', href:'lessons/sonnets.html' }],
  lit_rj:[{ title:'Romeo and Juliet: why tell us the ending first?', href:'lessons/romeo-and-juliet.html' }],
  mol:[{ title:'Enzymes: the pineapple mystery', href:'lessons/enzymes.html', ideas:[1] },
       { title:'Photosynthesis: where does a tree get its wood?', href:'lessons/photosynthesis.html', ideas:[2,3,4] }] });
Object.assign(window.DEEP, {
  lit_ody:[{ title:'The Odyssey: would you tell the giant your name?', href:'lessons/odyssey.html' }],
  force:[{ title:'Newton\'s laws: who pushed you forward?', href:'lessons/newtons-laws.html' }] });
Object.assign(window.DEEP, {
  gen:[{ title:'DNA and heredity: Can two brown-eyed parents have a blue-eyed child?', href:'lessons/heredity.html' }],
  lin:[{ title:'Linear equations: Which phone plan is cheaper?', href:'lessons/linear-equations.html' }],
  evo:[{ title:'Evolution: Why do some germs stop responding to medicine?', href:'lessons/evolution.html' }],
  slope:[{ title:'Slope: How steep is too steep for a wheelchair ramp?', href:'lessons/slope.html' }],
  eco:[{ title:'Ecology: What happens if the hawks disappear?', href:'lessons/ecology.html' }],
  energy:[{ title:'Energy and power: Where does a roller coaster get its speed?', href:'lessons/energy.html' }],
  cell:[{ title:'Cells and body systems: Why do you breathe harder when you run?', href:'lessons/cells.html' }],
  exp:[{ title:'Exponents: Would you take $1 million or a penny that doubles?', href:'lessons/exponents.html' }] });
Object.assign(window.DEEP, {
  func:[{ title:'Functions: can one snack button give two different snacks?', href:'lessons/functions.html' }],
  mot:[{ title:'Motion graphs: who stopped on the way to school?', href:'lessons/motion-graphs.html' }],
  idea:[{ title:'Theme: can two readers both be right?', href:'lessons/theme.html' }],
  arg:[{ title:'Argument: why does this speech make you want to agree?', href:'lessons/argument.html' }] });
Object.assign(window.DEEP, {
  sys:[{ title:"Systems of equations: When does the slower saver catch up?", href:"lessons/systems.html" }],
  stat:[{ title:"Data and statistics: Can an average lie?", href:"lessons/statistics.html" }],
  mom:[{ title:"Momentum and collisions: Why do cars crumple on purpose?", href:"lessons/momentum.html" }],
  waves:[{ title:"Waves and light: Why is the sky blue?", href:"lessons/waves.html" }],
  quad:[{ title:"Polynomials and quadratics: Where will the basketball land?", href:"lessons/quadratics.html" }],
  elec:[{ title:"Electricity and magnetism: Why can one dead bulb darken a whole string?", href:"lessons/electricity.html" }],
  evid:[{ title:"Evidence and inference: What can a messy room tell you?", href:"lessons/evidence.html" }],
  voc:[{ title:"Word meaning and tone: Is \u201ccheap\u201d the same as \u201cinexpensive\u201d?", href:"lessons/word-meaning.html" }],
  craft:[{ title:"Structure and author\u2019s craft: Why would a story start at the end?", href:"lessons/authors-craft.html" }],
  gram:[{ title:"Grammar and usage: Who was wearing the pajamas, you or the bear?", href:"lessons/grammar.html" }],
  lit_short:[{ title:"Short stories: How can a few pages surprise you so much?", href:"lessons/short-stories.html" }],
  lit_novel:[{ title:"Classic novels: Why are people still reading this?", href:"lessons/classic-novels.html" }] });
Object.assign(window.DEEP, {
  r_matter_and_chemical_reac:[{ title:"Matter and chemical reactions: Why does a cut apple turn brown?", href:"lessons/reactions.html" }],
  r_conservation_of_mass:[{ title:"Conservation of mass: Where does a burned log go?", href:"lessons/conservation-of-mass.html" }],
  r_earth_and_space_systems:[{ title:"Earth and space systems: How do we know what\u2019s inside Earth?", href:"lessons/earth-systems.html" }],
  r_engineering_and_scientif:[{ title:"Engineering and scientific investigations: How do you build a bridge from spaghetti?", href:"lessons/engineering.html" }],
  r_argumentative_writing:[{ title:"Argumentative writing: How do you answer someone who disagrees?", href:"lessons/argument-writing.html" }],
  r_text_based_literary_anal:[{ title:"Text-based literary analysis: How can one object explain a whole story?", href:"lessons/literary-analysis.html" }],
  r_revision_and_editing:[{ title:"Revision and editing: Why is a first draft never the last?", href:"lessons/revision.html" }] });
Object.assign(window.DEEP, {
  r_rational_numbers_and_fou:[{ title:"Rational numbers and foundational fluency: Is 0.999\u2026 really equal to 1?", href:"lessons/rational-numbers.html" }],
  r_real_numbers_roots_and_e:[{ title:"Real numbers, roots and exponents: Can a number go on forever without repeating?", href:"lessons/real-numbers.html" }],
  r_expressions_equations_an:[{ title:"Expressions, equations and inequalities: How long can you stay at the arcade on $20?", href:"lessons/expressions-equations.html" }],
  r_linear_relationships_and:[{ title:"Linear relationships and systems: Which streaming plan wins after a year?", href:"lessons/linear-relationships.html" }],
  r_functions:[{ title:"Functions: What does a machine do to every number you feed it?", href:"lessons/functions-review.html" }],
  r_geometry_and_transformat:[{ title:"Geometry and transformations: How does a video game spin a character?", href:"lessons/transformations.html" }],
  r_bivariate_data_and_stati:[{ title:"Bivariate data and statistics: Do ice cream sales cause sunburns?", href:"lessons/bivariate-data.html" }],
  r_two_way_tables:[{ title:"Two-way tables: Do athletes really sleep less?", href:"lessons/two-way-tables.html" }],
  r_foundations_of_american_:[{ title:"Foundations of American government: Why write the rules down?", href:"lessons/foundations.html" }],
  r_federal_government_and_c:[{ title:"Federal government and constitutional principles: Who gets the final word?", href:"lessons/federal-government.html" }],
  r_constitutional_rights_an:[{ title:"Constitutional rights and amendments: Can your school stop you from protesting?", href:"lessons/rights.html" }],
  r_massachusetts_state_and_:[{ title:"Massachusetts state and local government: Who decides when your street gets plowed?", href:"lessons/ma-government.html" }],
  r_civic_participation_and_:[{ title:"Civic participation and media literacy: What can you change before you can vote?", href:"lessons/civic-participation.html" }],
  r_source_evaluation_and_ci:[{ title:"Source evaluation and civic reasoning: How do you know that post is true?", href:"lessons/source-evaluation.html" }] });
Object.assign(window.DEEP, {
  r_grammar_and_verbals:[{ title:"Grammar and verbals: When does a verb stop acting like a verb?", href:"lessons/verbals.html" }],
  r_sentence_structure_and_p:[{ title:"Sentence structure and punctuation: What can a semicolon do that a comma can\u2019t?", href:"lessons/semicolons.html" }],
  r_vocabulary_figurative_la:[{ title:"Vocabulary, figurative language and nuance: Why say \u201ctime is a thief\u201d?", href:"lessons/figurative-language.html" }],
  r_literary_analysis_and_ev:[{ title:"Literary analysis and evidence: Which line proves it best?", href:"lessons/literary-evidence.html" }],
  r_informational_reading_an:[{ title:"Informational reading and comparing arguments: Two experts disagree, so who do you believe?", href:"lessons/comparing-arguments.html" }],
  r_informative_writing:[{ title:"Informative writing: Can you explain it to someone who knows nothing?", href:"lessons/informative-writing.html" }],
  r_narrative_writing:[{ title:"Narrative writing: How do you stretch ten seconds into a page?", href:"lessons/narrative-writing.html" }],
  r_forces_motion_energy_and:[{ title:"Forces, motion, energy and waves: What is really happening when you catch a ball?", href:"lessons/forces-energy.html" }],
  r_interpreting_motion_data:[{ title:"Interpreting motion data: What story does a zigzag graph tell?", href:"lessons/motion-data.html" }],
  r_cells_heredity_and_evolu:[{ title:"Cells, heredity and evolution: How did one cell become all of you?", href:"lessons/cells-heredity.html" }],
  r_heredity_and_probability:[{ title:"Heredity and probability: If you flip four heads, is tails due?", href:"lessons/probability-heredity.html" }],
  r_ecosystems_and_energy_tr:[{ title:"Ecosystems and energy transfer: Why are there so few lions and so much grass?", href:"lessons/ecosystems.html" }] });
Object.assign(window.DEEP, {
  r_adv_algebra_i_exte:[{ title:"Algebra I extension: Can one area puzzle have two algebra answers?", href:"lessons/adv-algebra.html" }],
  r_adv_high_school_sc:[{ title:"High school science extension: Can a shadow reveal a planet you can\u2019t see?", href:"lessons/adv-science.html" }] });
