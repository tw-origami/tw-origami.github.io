// Grade 6 MCAS-style practice bank. Original items modeled on the MA Grade 6 Math & ELA standards
// (6.RP, 6.NS, 6.EE, 6.G, 6.SP; RL/RI.6, L.6). Index answers refer to the order written here; the engine shuffles.
window.BANK = {
  key: 'g6', title: 'Grade 6 Test Prep', emoji: '📝', placementSize: 'About 25',
  blurb: 'Practice the kinds of questions on the Grade 6 MCAS in Math and English Language Arts. Start with the placement check to find your strengths and weak spots.',
  sections: [
    { id:'math', name:'Math', emoji:'➗', skills:{
      rp:'Ratios & rates', ns:'Fractions, decimals & division', neg:'Negative numbers & the coordinate plane',
      ee:'Expressions', eq:'Equations & inequalities', geo:'Area & volume', sp:'Statistics' } },
    { id:'ela', name:'Reading & Language', emoji:'📚', skills:{
      voc:'Word meaning in context', idea:'Central idea & theme', evid:'Finding evidence', char:'Characters & events',
      craft:'Structure & word choice', purp:'Author\'s purpose & point of view', gram:'Grammar & punctuation' } }
  ],
  items: [
  // ---------- RATIOS & RATES (6.RP) ----------
  { s:'rp', t:'mc', q:'A recipe uses 3 cups of flour for every 2 cups of sugar. What is the ratio of sugar to flour?', c:['2:3','3:2','2:5','3:5'], a:0, e:'Sugar comes first: 2 cups sugar to 3 cups flour, so 2:3.' },
  { s:'rp', t:'num', q:'A 12-pack of juice boxes costs $4.20. What is the cost of one juice box, in dollars?', a:['0.35','.35'], e:'$4.20 ÷ 12 = $0.35 per box.' },
  { s:'rp', t:'mc', q:'Which is the better buy?', c:['8 ounces for $2.00','5 ounces for $1.50','10 ounces for $3.20','4 ounces for $1.40'], a:0, e:'Unit prices: $0.25, $0.30, $0.32 and $0.35 per ounce. $0.25 per ounce is cheapest.' },
  { s:'rp', t:'num', q:'A car travels 150 miles in 3 hours at a constant speed. How many miles will it travel in 5 hours?', a:'250', e:'150 ÷ 3 = 50 miles per hour. 50 × 5 = 250 miles.' },
  { s:'rp', t:'ms', q:'A class has 12 girls and 18 boys. Which ratios are correct?', c:['girls to boys is 2:3','boys to all students is 3:5','girls to all students is 2:5','girls to boys is 3:2','boys to girls is 2:3'], a:[0,1,2], e:'12:18 simplifies to 2:3. There are 30 students in all: 18:30 = 3:5 and 12:30 = 2:5. Girls to all students is a part-to-whole ratio.' },
  { s:'rp', t:'num', q:'What is 30% of 80?', a:'24', e:'30% = 0.30, and 0.30 × 80 = 24.' },
  { s:'rp', t:'num', q:'Maya has read 45 pages, which is 60% of her book. How many pages are in the whole book?', a:'75', e:'If 60% is 45 pages, then 1% is 0.75 pages, and 100% is 75 pages.' },
  { s:'rp', t:'mc', q:'The table shows a constant rate.\nHours worked: 2, 4, 6\nDollars earned: 30, 60, ?\nWhat is the missing number?', c:['90','75','80','120'], a:0, e:'The rate is $15 per hour, and 15 × 6 = 90.' },
  { s:'rp', t:'num', q:'How many centimeters are in 3.5 meters? (1 meter = 100 centimeters)', a:'350', e:'3.5 × 100 = 350 centimeters.' },
  { s:'rp', t:'mc', q:'A pet store has 4 cats for every 10 dogs. If the store has 25 dogs, how many cats does it have?', c:['10','8','12','16'], a:0, e:'4:10 = 2:5. If there are 25 dogs, that is 5 × 5, so there are 2 × 5 = 10 cats.' },

  // ---------- FRACTIONS, DECIMALS, DIVISION (6.NS.A–B) ----------
  { s:'ns', t:'num', q:'What is 3/4 ÷ 1/8?', a:'6', e:'Dividing by 1/8 is the same as multiplying by 8: 3/4 × 8 = 6. Six eighths fit in 3/4.' },
  { s:'ns', t:'mc', q:'A ribbon is 2/3 of a yard long. It is cut into pieces that are each 1/6 of a yard. How many pieces are there?', c:['4','3','6','1/9'], a:0, e:'2/3 ÷ 1/6 = 2/3 × 6 = 4 pieces.' },
  { s:'ns', t:'num', q:'What is 1 1/2 ÷ 3/4?', a:'2', e:'1 1/2 = 3/2. Then 3/2 ÷ 3/4 = 3/2 × 4/3 = 2.' },
  { s:'ns', t:'num', q:'A school orders 1,512 pencils packed in boxes of 24. How many boxes is that?', a:'63', e:'1,512 ÷ 24 = 63.' },
  { s:'ns', t:'num', q:'What is 6.25 × 0.4?', a:'2.5', e:'625 × 4 = 2,500. There are 3 decimal places in all, so the answer is 2.500 = 2.5.' },
  { s:'ns', t:'num', q:'What is 8.4 ÷ 0.12?', a:'70', e:'Multiply both numbers by 100: 840 ÷ 12 = 70.' },
  { s:'ns', t:'mc', q:'What is the greatest common factor (GCF) of 24 and 36?', c:['12','6','4','72'], a:0, e:'The factors of 24 and 36 that they share are 1, 2, 3, 4, 6 and 12. The greatest is 12.' },
  { s:'ns', t:'num', q:'What is the least common multiple (LCM) of 6 and 8?', a:'24', e:'Multiples of 6: 6, 12, 18, 24. Multiples of 8: 8, 16, 24. The first one they share is 24.' },
  { s:'ns', t:'mc', q:'Which expression is equal to 36 + 48 and uses the greatest common factor?', c:['12(3 + 4)','6(6 + 8)','4(9 + 12)','2(18 + 24)'], a:0, e:'The GCF of 36 and 48 is 12. 36 = 12 × 3 and 48 = 12 × 4, so 36 + 48 = 12(3 + 4).' },
  { s:'ns', t:'mc', q:'Hot dogs come in packs of 10 and buns in packs of 8. What is the fewest hot dogs you can buy to have the same number of hot dogs and buns?', c:['40','80','18','20'], a:0, e:'You need the least common multiple of 10 and 8, which is 40.' },

  // ---------- NEGATIVE NUMBERS & COORDINATE PLANE (6.NS.C) ----------
  { s:'neg', t:'mc', q:'Which list is in order from least to greatest?', c:['−5, −2, 0, 3','0, −2, 3, −5','−2, −5, 0, 3','3, 0, −2, −5'], a:0, e:'On a number line, numbers farther left are smaller. −5 is left of −2.' },
  { s:'neg', t:'num', q:'What is |−14|?', a:'14', e:'Absolute value is the distance from 0, so |−14| = 14.' },
  { s:'neg', t:'mc', q:'The temperature in Boston is −3°F and in Worcester it is −8°F. Which statement is true?', c:['Boston is warmer, because −3 > −8','Worcester is warmer, because 8 > 3','Both cities have the same temperature','Worcester is warmer, because −8 > −3'], a:0, e:'−3 is to the right of −8 on a number line, so −3 is greater. That means Boston is warmer.' },
  { s:'neg', t:'mc', q:'A diver is at −25 feet and a bird is at 40 feet (0 is sea level). How far apart are they?', c:['65 feet','15 feet','40 feet','25 feet'], a:0, e:'From −25 up to 0 is 25 feet, and from 0 up to 40 is 40 feet. 25 + 40 = 65 feet.' },
  { s:'neg', t:'num', q:'Point A is at (3, 5) and point B is at (3, −2). What is the distance between A and B?', a:'7', e:'They have the same x-value, so count the vertical distance: from 5 down to −2 is 5 + 2 = 7 units.' },
  { s:'neg', t:'mc', q:'In which quadrant is the point (−4, 6)?', c:['Quadrant II','Quadrant I','Quadrant III','Quadrant IV'], a:0, e:'A negative x and a positive y put the point in Quadrant II, the upper left.' },
  { s:'neg', t:'mc', q:'The point (5, 2) is reflected across the x-axis. Where does it land?', c:['(5, −2)','(−5, 2)','(−5, −2)','(2, 5)'], a:0, e:'Reflecting across the x-axis changes the sign of the y-value.' },
  { s:'neg', t:'mc', q:'What is the opposite of the opposite of −9?', c:['−9','9','0','1/9'], a:0, e:'The opposite of −9 is 9, and the opposite of 9 is −9.' },
  { s:'neg', t:'ms', q:'Which statements are true?', c:['|−6| > |4|','−6 < −4','−6 > −4','|−6| < |4|'], a:[0,1], e:'|−6| = 6, which is more than 4. But −6 is left of −4 on a number line, so −6 < −4.' },

  // ---------- EXPRESSIONS (6.EE.A) ----------
  { s:'ee', t:'mc', q:'Which expression means "5 less than a number n"?', c:['n − 5','5 − n','5n','n ÷ 5'], a:0, e:'"5 less than n" starts with n and subtracts 5.' },
  { s:'ee', t:'num', q:'Evaluate 3x² − 4 when x = 5.', a:'71', e:'x² = 25 comes first, then 3 × 25 = 75, and 75 − 4 = 71.' },
  { s:'ee', t:'num', q:'What is 2³ + 4 × 3?', a:'20', e:'2³ = 8 and 4 × 3 = 12, so 8 + 12 = 20.' },
  { s:'ee', t:'ms', q:'Which expressions are equivalent to 4(2x + 3)?', c:['8x + 12','2(4x + 6)','8x + 3','6x + 7','4x + 8x'], a:[0,1], e:'Distribute: 4 × 2x + 4 × 3 = 8x + 12. And 2(4x + 6) also equals 8x + 12.' },
  { s:'ee', t:'mc', q:'Which expression is equivalent to 3y + 5y − 2?', c:['8y − 2','6y','15y − 2','8y + 2'], a:0, e:'Combine like terms: 3y + 5y = 8y. The −2 stays.' },
  { s:'ee', t:'mc', q:'In the expression 7m + 4, what is the coefficient?', c:['7','4','m','11'], a:0, e:'The coefficient is the number multiplied by the variable: 7.' },
  { s:'ee', t:'mc', q:'Tickets cost $9 each plus a $3 fee for the whole order. Which expression shows the total cost of t tickets?', c:['9t + 3','3t + 9','12t','9(t + 3)'], a:0, e:'Each ticket costs $9, so t tickets cost 9t. The $3 fee is added once.' },
  { s:'ee', t:'mc', q:'Which expression is equivalent to 18a + 12?', c:['6(3a + 2)','6(3a + 12)','3(6a + 2)','2(9a + 12)'], a:0, e:'Factor out the GCF, which is 6: 18a = 6 × 3a and 12 = 6 × 2.' },

  // ---------- EQUATIONS & INEQUALITIES (6.EE.B–C) ----------
  { s:'eq', t:'num', q:'Solve: x + 17 = 42', a:'25', e:'Subtract 17 from both sides: x = 25.' },
  { s:'eq', t:'num', q:'Solve: 6y = 4.8', a:'0.8', e:'Divide both sides by 6: y = 0.8.' },
  { s:'eq', t:'num', q:'Solve: n ÷ 4 = 13', a:'52', e:'Multiply both sides by 4: n = 52.' },
  { s:'eq', t:'mc', q:'Leo had some baseball cards. He bought 15 more and now has 62. Which equation could find c, the number he started with?', c:['c + 15 = 62','15c = 62','c − 15 = 62','c + 62 = 15'], a:0, e:'He started with c and added 15 to get 62.' },
  { s:'eq', t:'ms', q:'Which numbers are solutions of x > 4.5?', c:['5','10','4.6','4.5','−6'], a:[0,1,2], e:'A solution must be greater than 4.5. Since 4.5 is not greater than itself, it is not a solution.' },
  { s:'eq', t:'mc', q:'A ride requires riders to be at least 48 inches tall. Which inequality shows the allowed heights h?', c:['h ≥ 48','h > 48','h ≤ 48','h < 48'], a:0, e:'"At least 48" includes 48, so use ≥.' },
  { s:'eq', t:'mc', q:'In the equation d = 55t, d is distance and t is time in hours. Which is the independent variable?', c:['t, the time','d, the distance','55, the speed','There is none'], a:0, e:'The distance depends on how much time passes, so time is the independent variable.' },
  { s:'eq', t:'mc', q:'Which value makes 3x + 2 = 20 true?', c:['6','7','5','18'], a:0, e:'3 × 6 + 2 = 20.' },

  // ---------- AREA, SURFACE AREA, VOLUME (6.G) ----------
  { s:'geo', t:'num', q:'A triangle has a base of 10 cm and a height of 7 cm. What is its area in square centimeters?', a:'35', e:'Area = ½ × base × height = ½ × 10 × 7 = 35 cm².' },
  { s:'geo', t:'num', q:'A parallelogram has a base of 9 m and a height of 4 m. What is its area in square meters?', a:'36', e:'Area = base × height = 9 × 4 = 36 m².' },
  { s:'geo', t:'num', q:'A rectangular prism is 4 in. long, 3 in. wide and 2 1/2 in. tall. What is its volume in cubic inches?', a:'30', e:'V = 4 × 3 × 2.5 = 30 in³.' },
  { s:'geo', t:'mc', q:'A cube has edges that are 1 1/2 feet long. What is its volume?', c:['3 3/8 cubic feet','4 1/2 cubic feet','2 1/4 cubic feet','6 cubic feet'], a:0, e:'(3/2)³ = 27/8 = 3 3/8 cubic feet.' },
  { s:'geo', t:'num', q:'What is the surface area of a cube with edges 5 cm long, in square centimeters?', a:'150', e:'A cube has 6 faces, each 5 × 5 = 25 cm². 6 × 25 = 150 cm².' },
  { s:'geo', t:'mc', q:'A trapezoid has bases of 6 ft and 10 ft and a height of 4 ft. What is its area?', c:['32 sq ft','64 sq ft','40 sq ft','24 sq ft'], a:0, e:'Area = ½ × (6 + 10) × 4 = 32 sq ft.' },
  { s:'geo', t:'mc', q:'An L-shaped garden is made of a 6 m × 4 m rectangle and a 2 m × 3 m rectangle that do not overlap. What is the total area?', c:['30 square meters','24 square meters','15 square meters','36 square meters'], a:0, e:'24 + 6 = 30 m². Break composite shapes into rectangles and add their areas.' },
  { s:'geo', t:'mc', q:'A polygon has vertices at (1, 1), (1, 5), (6, 5) and (6, 1). What is its perimeter?', c:['18 units','20 units','9 units','16 units'], a:0, e:'It is a rectangle 5 units wide and 4 units tall, so the perimeter is 5 + 4 + 5 + 4 = 18.' },

  // ---------- STATISTICS (6.SP) ----------
  { s:'sp', t:'ms', q:'Which are statistical questions (questions that expect varied answers)?', c:['How many hours do students in my class sleep on school nights?','How tall are the trees in the park?','How tall is the flagpole at my school?','What is 15 × 4?'], a:[0,1], e:'A statistical question expects answers that vary. One flagpole has only one height.' },
  { s:'sp', t:'num', q:'Find the mean of these quiz scores: 8, 10, 7, 9, 6', a:'8', e:'8 + 10 + 7 + 9 + 6 = 40, and 40 ÷ 5 = 8.' },
  { s:'sp', t:'num', q:'Find the median: 12, 4, 9, 15, 7, 10', a:'9.5', e:'In order: 4, 7, 9, 10, 12, 15. The middle two numbers are 9 and 10, so the median is 9.5.' },
  { s:'sp', t:'num', q:'Find the range: 23, 41, 17, 35, 29', a:'24', e:'Greatest minus least: 41 − 17 = 24.' },
  { s:'sp', t:'mc', q:'Data: 2, 3, 3, 4, 5, 30. Which measure best describes a typical value?', c:['The median, because 30 is an outlier','The mean, because it uses every value','The range, because it is largest','The mode, because it is the highest number'], a:0, e:'The outlier 30 pulls the mean up to about 7.8. The median, 3.5, describes a typical value better.' },
  { s:'sp', t:'mc', q:'A dot plot shows pets owned by students: 0 pets (4 dots), 1 pet (6 dots), 2 pets (3 dots), 3 pets (1 dot). What is the mode?', c:['1 pet','0 pets','6 pets','14 pets'], a:0, e:'The mode is the most common value. 1 pet has the most dots (6).' },
  { s:'sp', t:'mc', q:'A histogram shows minutes spent reading: 0–9 (3 students), 10–19 (7), 20–29 (5), 30–39 (2). How many students read for at least 20 minutes?', c:['7','5','2','17'], a:0, e:'20–29 has 5 students and 30–39 has 2, for 7 in all.' },
  { s:'sp', t:'mc', q:'In a box plot, the box goes from 20 to 35 and the median line is at 28. What is the interquartile range (IQR)?', c:['15','8','28','55'], a:0, e:'IQR = Q3 − Q1 = 35 − 20 = 15.' },

  // ---------- VOCAB (standalone) ----------
  { s:'voc', t:'mc', q:'"The hikers were weary after climbing for six hours, so they rested by the stream."\nWhat does "weary" mean?', c:['very tired','excited','lost','hungry'], a:0, e:'Climbing for six hours and then resting are clues that "weary" means tired.' },
  { s:'voc', t:'mc', q:'The prefix "mis-" in "misunderstand" and "misplace" means —', c:['wrongly or badly','again','before','not able'], a:0, e:'To misplace something is to put it in the wrong place.' },
  { s:'voc', t:'mc', q:'"Unlike her talkative brother, Priya was reticent and rarely shared her opinions."\nWhat does "reticent" mean?', c:['quiet and reserved','rude','forgetful','cheerful'], a:0, e:'"Unlike her talkative brother" signals a contrast: reticent is the opposite of talkative.' },
  { s:'voc', t:'mc', q:'Which word has the most negative connotation?', c:['scrawny','slim','slender','lean'], a:0, e:'All four mean thin, but "scrawny" suggests weak or unhealthy.' },
  { s:'voc', t:'mc', q:'The root "bio" in "biology" and "biography" means —', c:['life','earth','write','study'], a:0, e:'Bio means life. Biology is the study of life, and a biography is the story of a life.' },

  // ---------- GRAMMAR & PUNCTUATION (L.6.1–2) ----------
  { s:'gram', t:'mc', q:'Which sentence uses commas correctly to set off extra information?', c:['My aunt, who lives in Maine, raises goats.','My aunt who lives, in Maine raises goats.','My aunt, who lives in Maine raises goats.','My aunt who lives in Maine, raises goats.'], a:0, e:'Extra (nonrestrictive) information needs a comma on both sides.' },
  { s:'gram', t:'mc', q:'Which sentence uses a pronoun correctly?', c:['Jamal and I finished the project.','Jamal and me finished the project.','Me and Jamal finished the project.','Him and I finished the project.'], a:0, e:'Use the subject pronoun "I" when it is part of the subject. Try it alone: "I finished," not "me finished."' },
  { s:'gram', t:'mc', q:'Which sentence has a vague pronoun that should be fixed?', c:['When Ana talked to Maria, she was upset.','Ana was upset, so she talked to Maria.','Maria listened while Ana explained her idea.','Ana and Maria shared their lunch.'], a:0, e:'In "she was upset," we can\'t tell whether "she" means Ana or Maria.' },
  { s:'gram', t:'mc', q:'Why are dashes used in this sentence?\n"The storm — the worst in fifty years — knocked out power across the state."', c:['To set off extra information about the storm','To show a list','To connect two complete sentences','To show someone speaking'], a:0, e:'Dashes, like commas or parentheses, can set off extra information that interrupts a sentence.' },
  { s:'gram', t:'mc', q:'Which word correctly completes the sentence?\n"Each of the players ___ a water bottle."', c:['has','have','are having','were having'], a:0, e:'"Each" is singular, so it takes "has."' },
  { s:'gram', t:'mc', q:'Which sentence is spelled correctly?', c:['They\'re going to bring their dog over there.','There going to bring they\'re dog over their.','Their going to bring there dog over they\'re.','They\'re going to bring there dog over their.'], a:0, e:'they\'re = they are, their = belonging to them, there = a place.' },
  { s:'gram', t:'mc', q:'Which is a complete sentence?', c:['The library closes early on Fridays.','Because the library closes early.','Closing early on Fridays.','The library that closes early on Fridays.'], a:0, e:'A complete sentence has a subject and verb and expresses a complete thought.' },
  { s:'gram', t:'mc', q:'Which sentence uses parentheses correctly?', c:['The museum (open since 1909) has a new dinosaur hall.','The museum open (since 1909 has) a new dinosaur hall.','(The museum open since) 1909 has a new dinosaur hall.','The museum open since 1909 has (a new dinosaur hall.'], a:0, e:'Parentheses go around the whole piece of extra information.' }
  ],

  passages: [
  { id:'p6a', sec:'ela', genre:'Story', title:'The Last Kite', text:
`Ellie had spent all week building the kite. She had split the bamboo herself, glued the tissue paper panel by panel, and painted a red fox across the middle with its tail curling toward the corner. Now, standing at the top of Pickett Hill, she held it up to the wind and felt it tug like something alive.

"It's going to fall apart," said her cousin Theo, who was eleven and therefore an expert on everything. He had a store-bought kite, a shiny triangle with a picture of a superhero. It was already high in the sky, a tiny dot against the clouds.

Ellie said nothing. She let out the string slowly, the way Grandpa had shown her, keeping the line tight. The fox rose, wobbled, dipped toward the grass — and then caught a gust and climbed.

For a while, both kites flew. Then the wind changed. Theo's kite spun in circles, and its string wrapped around the branches of the old oak at the bottom of the hill. He yanked and yanked. The string snapped.

Theo stared at the empty sky. His face turned red, and Ellie could tell he was trying hard not to cry.

Ellie looked up at her fox, steady and bright. Then she reeled it in, hand over hand, until it lay in the grass between them.

"Want to fly it?" she asked. "You have to keep the line tight. Grandpa says the wind does the work if you let it."

Theo hesitated. Then he took the string. As the fox climbed again, he laughed — a real laugh, not his know-it-all one — and Ellie thought that a kite was a lot like a good idea. It was better when someone else could hold it too.`,
    qs: [
      { s:'voc', t:'mc', q:'In paragraph 1, the phrase "felt it tug like something alive" suggests that the kite —', c:['pulled strongly, as if it wanted to fly','was too heavy to lift','was about to tear apart','was moving very slowly'], a:0, e:'The simile compares the kite\'s pull to a living thing eager to move.' },
      { s:'char', t:'mc', q:'What does the phrase "eleven and therefore an expert on everything" in paragraph 2 show about Theo?', c:['He acts like he knows more than everyone else.','He is very smart about kites.','He is older than Grandpa.','He is friendly and helpful.'], a:0, e:'The narrator is being playful: Theo only acts like an expert.' },
      { s:'evid', t:'ab', q:'How does Ellie feel when Theo loses his kite?', c:['She feels sympathy for him.','She is glad he lost.','She is worried about her own kite.','She is angry at Theo.'], a:0,
        q2:'Which detail from the story best supports the answer to Part A?', c2:['She reeled her kite in and offered to let him fly it.','She let out the string slowly.','She had painted a red fox.','She said nothing when he teased her.'], a2:0, e:'Ellie gives up her own flying time to share with Theo, which shows sympathy.' },
      { s:'char', t:'mc', q:'How does Theo change from the beginning of the story to the end?', c:['He goes from teasing Ellie to genuinely enjoying her kite.','He goes from happy to angry.','He goes from shy to bossy.','He does not change.'], a:0, e:'He starts by saying her kite will fall apart, and he ends with "a real laugh" while flying it.' },
      { s:'idea', t:'mc', q:'Which sentence best states a theme of the story?', c:['Sharing something you care about can bring people together.','Store-bought things are always worse than homemade things.','You should never fly a kite near trees.','Older cousins are always right.'], a:0, e:'The last line compares the kite to a good idea that is "better when someone else could hold it too."' },
      { s:'craft', t:'mc', q:'Why does the author include Grandpa\'s advice in both paragraph 3 and paragraph 7?', c:['To show Ellie learned from Grandpa and is now passing the lesson on','To show Grandpa is at the hill','To explain how to build a kite','To make Theo look foolish'], a:0, e:'Ellie uses Grandpa\'s method and then teaches it to Theo, which connects the beginning and the end.' },
      { s:'craft', t:'mc', q:'In the last paragraph, the author compares a kite to —', c:['a good idea','a red fox','a superhero','the wind'], a:0, e:'"A kite was a lot like a good idea."' }
    ] },

  { id:'p6b', sec:'ela', genre:'Article', title:'The Bees That Came Back', text:
`For years, farmers in parts of Massachusetts noticed something worrying: fewer bees were visiting their crops. Bees matter far more than most people realize. As they move from flower to flower collecting nectar, they carry pollen, which plants need to make fruit and seeds. About one out of every three bites of food we eat depends on pollinators like bees.

Scientists have found several reasons bees have struggled. Some chemicals used to kill pests also harm bees. Diseases and tiny parasites called mites can wipe out a hive. But one of the biggest problems is simple: bees are running out of food. Lawns and parking lots have replaced many of the wildflower meadows bees depend on.

The good news is that this last problem is one that almost anyone can help solve. In one town, a group of middle school students asked the town council for permission to turn a strip of unused land behind their school into a pollinator garden. They planted native flowers such as purple coneflower, bee balm and goldenrod, which bloom at different times so bees have food from spring through fall.

The results surprised even the students. Within two summers, they counted more than a dozen kinds of bees in the garden, along with butterflies and hummingbirds. Neighbors started asking for seeds. Some stopped mowing part of their lawns.

"We used to think you had to be a scientist to help the environment," one student said. "Now we know you just need a shovel and a plan."

Bees still face serious challenges, and one garden cannot solve them all. But every patch of flowers is like a rest stop on a highway. The more stops there are, the farther bees can travel and the healthier they can be.`,
    qs: [
      { s:'idea', t:'mc', q:'What is the central idea of the article?', c:['Bees are important and struggling, but ordinary people can help them.','Scientists have solved the problem of disappearing bees.','Lawns are more useful than meadows.','Hummingbirds are the most important pollinators.'], a:0, e:'The article explains why bees matter and why they struggle, and then shows how people helped.' },
      { s:'evid', t:'mc', q:'Which detail best supports the idea that bees are important to people?', c:['About one out of every three bites of food depends on pollinators.','Lawns have replaced many meadows.','Neighbors started asking for seeds.','Mites can wipe out a hive.'], a:0, e:'This detail connects bees directly to our food.' },
      { s:'voc', t:'mc', q:'In paragraph 3, what does "native" most likely mean?', c:['growing naturally in that area','rare and expensive','brightly colored','grown in a greenhouse'], a:0, e:'Native plants are ones that naturally grow in a region. Local bees depend on them.' },
      { s:'craft', t:'mc', q:'How is paragraph 2 mainly organized?', c:['It explains causes of a problem.','It tells events in time order.','It compares two kinds of bees.','It gives steps to follow.'], a:0, e:'It lists reasons, or causes, why bees have struggled.' },
      { s:'craft', t:'mc', q:'In the last paragraph, why does the author compare a patch of flowers to "a rest stop on a highway"?', c:['To show that many small gardens help bees travel and survive','To warn that bees are dangerous to drivers','To suggest gardens should be built near roads','To explain how highways hurt bees'], a:0, e:'Rest stops let travelers refuel. Gardens let bees refuel so they can travel farther.' },
      { s:'purp', t:'mc', q:'What is the author\'s main purpose?', c:['To inform readers about a problem and encourage them that they can help','To entertain readers with a funny story about bees','To persuade readers to become scientists','To describe how honey is made'], a:0, e:'The article informs readers and ends on a hopeful, encouraging note.' },
      { s:'purp', t:'ms', q:'Which two sentences show the author\'s point of view that the problem is serious but can be improved?', c:['"Bees still face serious challenges, and one garden cannot solve them all."','"The good news is that this last problem is one that almost anyone can help solve."','"They planted native flowers such as purple coneflower."','"Neighbors started asking for seeds."'], a:[0,1], e:'These two sentences show both sides of the author\'s view: the problem is serious, and people can help.' }
    ] },

  { id:'p6c', sec:'ela', genre:'Poem', title:'Snow Day', text:
`The morning wakes up quiet,
no buses grumbling by —
just the hush of falling feathers
from a pillow in the sky.

The street has lost its edges,
the cars wear coats of white,
and every fence post sleeps beneath
a hat put on last night.

I press my nose against the glass
and count the flakes that fall;
the world has hit its pause button,
and I don't mind at all.`,
    qs: [
      { s:'craft', t:'mc', q:'How is the poem organized?', c:['Three stanzas of four lines each, with rhyme','One long stanza with no rhyme','Two stanzas that ask and answer a question','A list of steps in order'], a:0, e:'There are three four-line stanzas, and the 2nd and 4th lines rhyme (by/sky, white/night, fall/all).' },
      { s:'voc', t:'mc', q:'In stanza 1, "falling feathers / from a pillow in the sky" describes —', c:['snowflakes','birds','rain clouds','a pillow fight'], a:0, e:'This metaphor compares soft snowflakes to feathers falling from a pillow.' },
      { s:'craft', t:'ms', q:'Which lines use personification (giving human qualities to things)?', c:['"The morning wakes up quiet"','"the cars wear coats of white"','"I press my nose against the glass"','"and count the flakes that fall"'], a:[0,1], e:'Mornings don\'t wake up and cars don\'t wear coats. Those are human actions.' },
      { s:'idea', t:'mc', q:'What mood does the speaker feel at the end of the poem?', c:['peaceful and content','bored and restless','scared of the storm','sad about missing school'], a:0, e:'"I don\'t mind at all" shows the speaker is happy with the quiet pause.' }
    ] }
  ]
};
