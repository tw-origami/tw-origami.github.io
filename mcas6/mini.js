// Guided mini-lessons for each Key Idea (Grade 6). MINI[skill][keyIndex].
// Cue types: search, khan, experiment, discuss, think, write, real, app, watch. See engine.js openMini().
window.MINI = window.MINI || {};
Object.assign(window.MINI, {
rp: [
  { title:'Ratios compare two amounts', hook:'A recipe says 2 cups of flour for every 1 cup of sugar. That "for every" is a ratio, and it is everywhere: recipes, sports stats, paint colors and maps.',
    steps:[
      { h:'Three ways to write it', p:'2 to 1, 2:1 and 2/1 all mean the same thing: 2 of the first for every 1 of the second.', cue:['real','Look on a juice can or a recipe card for "mix 1 part to 3 parts". That is a ratio.'] },
      { h:'Order matters', p:'"Flour to sugar" is 2:1. "Sugar to flour" is 1:2. Flip the words and you flip the numbers.',
        try:{ q:'A team has 5 wins and 3 losses. What is the ratio of losses to wins?', a:'3:5. Losses come first because the question says "losses to wins".' } },
      { h:'Equivalent ratios', p:'Multiply or divide both numbers by the same amount and the ratio stays the same: 2:1 = 4:2 = 6:3. This is how you double a recipe.',
        cue:['experiment','Make lemonade with 1 scoop of mix to 4 cups of water. Then try 2 scoops to 8 cups. Does it taste the same? (It should!)'] }
    ],
    wrap:[['discuss','Where did you see a ratio today? Think about the score of a game, people at the dinner table or shoes to feet.'], ['khan','Watch a short intro to ratios.','intro to ratios']] },
  { title:'Part-to-part vs. part-to-whole', hook:'In a class of 12 girls and 18 boys, "girls to boys" and "girls to all students" give different answers. Knowing which one the question wants is half the battle.',
    steps:[
      { h:'Part-to-part', p:'Compares one group to another group: girls to boys = 12:18, which simplifies to 2:3.' },
      { h:'Part-to-whole', p:'Compares one group to the total. First find the total: 12 + 18 = 30. Girls to all students = 12:30, which simplifies to 2:5. Part-to-whole ratios are really fractions: 2/5 of the class is girls.',
        try:{ q:'A bag has 4 red marbles and 6 blue marbles. What is the ratio of red to ALL marbles?', a:'4:10, which simplifies to 2:5.' } },
      { h:'Spot the clue words', p:'"Out of", "of all" and "total" signal part-to-whole. Two named groups ("cats to dogs") signal part-to-part.', cue:['watch','On tests, a wrong answer choice is often the part-to-part ratio when the question asked for part-to-whole.'] }
    ],
    wrap:[['experiment','Grab a handful of mixed snacks (or socks, or LEGO). Write one part-to-part and one part-to-whole ratio for it.'], ['discuss','Survey your family: who likes pancakes vs. waffles? Write both kinds of ratio for the results.']] },
  { title:'Unit rates: how much for ONE?', hook:'Stores show "price per ounce" on the shelf tag so you can compare. That is a unit rate, and it is the secret to finding the best deal.',
    steps:[
      { h:'Divide to get "per 1"', p:'$6 for 3 pounds → 6 ÷ 3 = $2 per pound. Always divide by the amount you want to get down to 1.' },
      { h:'Compare deals', p:'8 oz for $2.00 → $0.25 per oz. 5 oz for $1.50 → $0.30 per oz. The lower price per ounce is the better buy.',
        try:{ q:'Runner A goes 12 miles in 2 hours. Runner B goes 15 miles in 3 hours. Who is faster?', a:'A: 12 ÷ 2 = 6 mph. B: 15 ÷ 3 = 5 mph. Runner A is faster.' } },
      { h:'Rates have two units', p:'Miles per hour, dollars per pound, words per minute. Say the units out loud and you will divide the right way.', cue:['experiment','Time how many words you can type or write in 2 minutes, then find your words per minute.'] }
    ],
    wrap:[['real','Next time you shop, find the "unit price" on the shelf tag and compare two sizes of the same thing.'], ['app','Practice with money in Money Smarts.','../money/index.html']] },
  { title:'Percent means "out of 100"', hook:'"Per cent" comes from Latin for "per hundred." 30% literally means 30 out of 100.',
    steps:[
      { h:'Picture a 100 grid', p:'Shade 30 squares out of 100 and you have 30%. As a fraction that is 30/100, and as a decimal it is 0.30.' },
      { h:'Finding a percent of a number', p:'Turn the percent into a decimal and multiply: 30% of 80 = 0.30 × 80 = 24.',
        try:{ q:'What is 25% of 60?', a:'0.25 × 60 = 15. (Or: 25% is one quarter, and 60 ÷ 4 = 15.)' } },
      { h:'Handy shortcuts', p:'50% = half. 25% = a quarter. 10% = move the decimal one place left (10% of 70 = 7). Build other percents from these: 20% = 10% twice.', cue:['real','Restaurant tip trick: find 10% of the bill, then double it for 20%.'] }
    ],
    wrap:[['discuss','A store says "40% off." Is that more or less than half off? How do you know?'], ['search','Learn where the % sign came from.','history of the percent sign']] },
  { title:'Finding the whole from a part', hook:'You know 60% of the class is 45 students. How many students are there in all? Work backward through 1%.',
    steps:[
      { h:'Find 1% first', p:'If 60% is 45, then 1% is 45 ÷ 60 = 0.75.' },
      { h:'Then scale up to 100%', p:'100% = 0.75 × 100 = 75 students. Check it: 60% of 75 = 0.6 × 75 = 45 ✓.',
        try:{ q:'20% of a number is 12. What is the number?', a:'1% = 12 ÷ 20 = 0.6, so 100% = 60. (Or: 20% is 1/5, so the whole is 12 × 5 = 60.)' } },
      { h:'Use a double number line', p:'Draw a line with 0%–100% on top and 0–? below. Mark 60% above 45 and count up. Many students find the picture easier than the math.', cue:['think','Why does the answer have to be bigger than the part you started with?'] }
    ],
    wrap:[['real','Your phone battery shows 25% and the app says 2 hours left. About how long would a full charge last?'], ['khan','More practice finding the whole.','finding the whole from a percent']] }
]
,
ns: [
  { title:'Dividing fractions: keep, change, flip', hook:'Dividing by a fraction feels strange at first. There is a three-step trick, and a reason it works.',
    steps:[
      { h:'Keep, change, flip', p:'Keep the first fraction, change ÷ to ×, and flip the second fraction. 3/4 ÷ 1/8 becomes 3/4 × 8/1 = 24/4 = 6.',
        try:{ q:'What is 2/3 ÷ 1/6?', a:'2/3 × 6/1 = 12/3 = 4.' } },
      { h:'Why flipping works', p:'Dividing by 1/8 asks "how many eighths?" Every whole holds 8 eighths, so dividing by 1/8 is the same as multiplying by 8.', cue:['think','What do you get when you divide by 1/2? Is it the same as doubling?'] },
      { h:'Check your size', p:'Dividing by a fraction smaller than 1 makes the answer BIGGER. If yours got smaller, check your flip.' }
    ],
    wrap:[['khan','Watch dividing fractions explained.','dividing fractions']] },
  { title:'What division really asks', hook:'3/4 ÷ 1/8 is a question: how many 1/8 pieces fit inside 3/4?',
    steps:[
      { h:'Picture the pieces', p:'Draw a bar split into 8 equal parts. Shade 3/4 of it, which is 6 parts. Six eighths fit inside, so the answer is 6.', cue:['experiment','Fold a paper strip into 8 equal parts. Color 3/4 of it, then count the eighths.'] },
      { h:'Story problems', p:'"You have 3/4 of a pizza and each serving is 1/8. How many servings?" That is 3/4 ÷ 1/8.',
        try:{ q:'A ribbon is 2 yards long. Each bow uses 1/3 yard. How many bows?', a:'2 ÷ 1/3 = 2 × 3 = 6 bows.' } }
    ],
    wrap:[['write','Write your own story problem for 1 ÷ 1/4 and solve it.']] },
  { title:'Mixed numbers become improper fractions', hook:'Before you multiply or divide, turn mixed numbers like 1 1/2 into one fraction.',
    steps:[
      { h:'The recipe', p:'Multiply the whole number by the denominator, then add the numerator. 1 1/2 → (1 × 2 + 1)/2 = 3/2.',
        try:{ q:'Change 2 3/4 to an improper fraction.', a:'(2 × 4 + 3)/4 = 11/4.' } },
      { h:'Why bother?', p:'Keep, change, flip only works on single fractions. 1 1/2 ÷ 1/4 = 3/2 × 4 = 6.' }
    ],
    wrap:[['real','In the kitchen, how many 1/4-cup scoops fill 1 1/2 cups? Try it with water.']] },
  { title:'Decimals: multiplying and dividing', hook:'Decimals follow whole-number rules. You just have to place the point correctly.',
    steps:[
      { h:'Multiplying', p:'Multiply like whole numbers, then count the decimal places in both numbers. 0.3 × 0.4: 3 × 4 = 12, two places → 0.12.',
        try:{ q:'1.5 × 0.2 = ?', a:'15 × 2 = 30, two places → 0.30 = 0.3.' } },
      { h:'Dividing by a decimal', p:'Move the decimal in the divisor until it is a whole number, and move the dividend the same number of places. 4.8 ÷ 0.6 → 48 ÷ 6 = 8.' },
      { h:'Estimate first', p:'1.5 × 0.2 should be a little less than half of 1. If you get 3, the point is in the wrong place.', cue:['real','At the store, find the price of 0.5 pounds of something sold per pound.'] }
    ],
    wrap:[['khan','More decimal division practice.','dividing decimals']] },
  { title:'GCF and LCM', hook:'Factors and multiples help you share things evenly and line up schedules.',
    steps:[
      { h:'GCF: the biggest shared factor', p:'Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. The greatest one in both lists is 6.', cue:['real','12 cookies and 18 brownies go into matching bags with nothing left over. The most bags you can fill is the GCF, 6.'] },
      { h:'LCM: the smallest shared multiple', p:'Multiples of 4: 4, 8, 12, 16… Multiples of 6: 6, 12, 18… The first number in both lists is 12.',
        try:{ q:'Hot dogs come in packs of 10 and buns in packs of 8. What is the fewest of each so none are left over?', a:'LCM of 10 and 8 = 40, so 4 packs of hot dogs and 5 packs of buns.' } }
    ],
    wrap:[['discuss','When would you want the GCF, and when the LCM? Think of sharing versus lining up.']] },
  { title:'Factoring with the GCF', hook:'36 + 48 can be rewritten as 12(3 + 4). That is the distributive property in reverse.',
    steps:[
      { h:'Find the GCF', p:'The GCF of 36 and 48 is 12.' },
      { h:'Divide each term', p:'36 ÷ 12 = 3 and 48 ÷ 12 = 4, so 36 + 48 = 12(3 + 4). Check: 12 × 7 = 84 = 36 + 48.',
        try:{ q:'Factor 24 + 40 using the GCF.', a:'GCF is 8: 8(3 + 5).' } }
    ],
    wrap:[['think','Why is 6(6 + 8) also correct for 36 + 48 but not "fully" factored?']] }
],
neg: [
  { title:'Ordering negative numbers', hook:'Is −5 bigger or smaller than −2? A thermometer makes it easy.',
    steps:[
      { h:'Left is less', p:'On a number line, every number to the left is smaller. −5 is left of −2, so −5 < −2.', cue:['real','−5°F is colder than −2°F. Colder means a smaller number.'] },
      { h:'Watch the trap', p:'5 > 2, but −5 < −2. The farther a negative is from 0, the smaller it is.',
        try:{ q:'Order from least to greatest: 3, −7, 0, −1.', a:'−7, −1, 0, 3.' } }
    ],
    wrap:[['khan','Practice ordering negative numbers.','ordering negative numbers']] },
  { title:'Absolute value is distance', hook:'Distance is never negative. You can\'t walk −3 blocks.',
    steps:[
      { h:'What it means', p:'|x| is how far x is from 0. |−14| = 14 and |14| = 14.' },
      { h:'Real-life clue', p:'A diver at −30 feet is 30 feet below sea level. "How far" questions use absolute value.',
        try:{ q:'Which is farther from 0: −9 or 6?', a:'−9, because |−9| = 9 is more than 6.' } }
    ],
    wrap:[['think','Can two different numbers have the same absolute value? Which ones?']] },
  { title:'Opposites', hook:'7 and −7 are mirror images across 0.',
    steps:[
      { h:'Same distance, other side', p:'The opposite of 7 is −7. The opposite of −3 is 3. The opposite of 0 is 0.' },
      { h:'Opposite of an opposite', p:'−(−5) means "the opposite of −5", which is 5.', try:{ q:'What is −(−(−2))?', a:'−2. Each minus flips the side.' } }
    ],
    wrap:[['real','A $20 deposit and a $20 withdrawal are opposites. What happens to the balance if you do both?']] },
  { title:'Plotting points (x, y)', hook:'A coordinate is a little set of directions: across first, then up or down.',
    steps:[
      { h:'Across, then up', p:'(3, −2): start at 0, move 3 right, then 2 down. Remember: you walk to the elevator before you ride it.', cue:['app','Practice maps and grids in World Explorer.','../geography/index.html'] },
      { h:'Negative x', p:'A negative x means move left. (−4, 1) is 4 left, 1 up.',
        try:{ q:'Start at (0, 0). Where is (−2, −5)?', a:'2 left, then 5 down.' } }
    ],
    wrap:[['experiment','Draw a grid on paper and play Battleship with someone using coordinates.']] },
  { title:'The four quadrants', hook:'The axes split the plane into four rooms, numbered counterclockwise.',
    steps:[
      { h:'The signs', p:'I (+,+) top right, II (−,+) top left, III (−,−) bottom left, IV (+,−) bottom right.' },
      { h:'Use the signs', p:'You can name the quadrant from the signs alone.', try:{ q:'Which quadrant is (−6, 2) in?', a:'II: x is negative and y is positive.' } }
    ],
    wrap:[['think','Where does a point like (0, 5) go? (Hint: it sits on an axis, not in a quadrant.)']] },
  { title:'Distance between points', hook:'If two points share an x-value, the distance is just how far apart their y-values are.',
    steps:[
      { h:'Same side', p:'(2, 7) and (2, 3): 7 − 3 = 4 units.' },
      { h:'Across zero', p:'(2, 5) and (2, −3): go 5 down to 0, then 3 more. 5 + 3 = 8 units. Add the absolute values.',
        try:{ q:'How far apart are (−1, −4) and (−1, 6)?', a:'4 + 6 = 10 units.' } }
    ],
    wrap:[['real','An elevator goes from floor 5 to basement level −2. How many floors did it travel?']] }
],
ee: [
  { title:'Turning words into math', hook:'Word problems are a code. Learn the key words and you can crack it.',
    steps:[
      { h:'Key words', p:'Sum or more → +. Difference or less → −. Product or times → ×. Quotient or divided → ÷.' },
      { h:'The "less than" flip', p:'"5 less than n" means start with n and take away 5: n − 5, not 5 − n.',
        try:{ q:'Write "3 more than twice a number".', a:'2n + 3.' } }
    ],
    wrap:[['write','Write a phrase for 4(n + 1) in words.']] },
  { title:'Order of operations', hook:'Everyone has to agree on which step comes first, or 2 + 3 × 4 could be 20 or 14.',
    steps:[
      { h:'The order', p:'Parentheses, exponents, multiply and divide left to right, then add and subtract left to right.' },
      { h:'Left to right matters', p:'12 ÷ 3 × 2: go left to right. 12 ÷ 3 = 4, then 4 × 2 = 8 (not 2).',
        try:{ q:'Evaluate 2 + 3 × (4 − 1)².', a:'(4 − 1) = 3, 3² = 9, 3 × 9 = 27, 2 + 27 = 29.' } }
    ],
    wrap:[['discuss','Make up a sentence to remember the order, like "Please Excuse My Dear Aunt Sally".']] },
  { title:'Exponents mean repeat multiplying', hook:'2³ is not 2 × 3. It is 2 × 2 × 2.',
    steps:[
      { h:'Base and exponent', p:'The base is the number being multiplied; the exponent says how many times. 5² = 5 × 5 = 25.',
        try:{ q:'What is 3⁴?', a:'3 × 3 × 3 × 3 = 81.' } },
      { h:'Fast growth', p:'2¹⁰ = 1,024. Exponents grow very quickly.', cue:['experiment','Fold a sheet of paper in half as many times as you can. Each fold doubles the layers: 2, 4, 8, 16…'] }
    ],
    wrap:[['think','Which is bigger, 2⁵ or 5²?']] },
  { title:'The distributive property', hook:'4(2x + 3) means four groups of (2x + 3).',
    steps:[
      { h:'Share the multiplier', p:'Multiply the outside number by EACH term inside: 4 × 2x = 8x and 4 × 3 = 12, so 8x + 12.',
        try:{ q:'Expand 5(a − 2).', a:'5a − 10.' } },
      { h:'Mental math trick', p:'7 × 23 = 7(20 + 3) = 140 + 21 = 161.', cue:['real','Next time you add up prices in your head, try splitting the numbers this way.'] }
    ],
    wrap:[['khan','More distributive property practice.','distributive property']] },
  { title:'Combining like terms', hook:'You can add apples to apples, but not apples to bananas.',
    steps:[
      { h:'Like terms', p:'Terms with the same variable part can combine: 3y + 5y = 8y.' },
      { h:'Unlike terms stay apart', p:'3y + 5 has a y-term and a number, so it stays 3y + 5.',
        try:{ q:'Simplify 4x + 2 + x + 7.', a:'5x + 9.' } }
    ],
    wrap:[['experiment','Sort a handful of coins: you can count all the dimes together, but a dime and a penny are not "2 dimes".']] },
  { title:'Parts of an expression', hook:'Knowing the names helps you understand test questions.',
    steps:[
      { h:'The names', p:'In 7m + 4: 7 is the coefficient (the number times the variable), m is the variable, 4 is the constant, and 7m and 4 are the terms.',
        try:{ q:'In 3 + 9k, what is the coefficient?', a:'9.' } }
    ],
    wrap:[['real','A taxi charges $3 plus $2 per mile: 2m + 3. Which part changes and which stays the same?']] }
],
eq: [
  { title:'Solving by undoing', hook:'An equation is a balanced scale. Whatever you do to one side, do to the other.',
    steps:[
      { h:'Undo the operation', p:'x + 17 = 42. Undo +17 by subtracting 17 from both sides: x = 25.',
        try:{ q:'Solve n − 8 = 15.', a:'Add 8 to both sides: n = 23.' } },
      { h:'Keep it balanced', p:'If you only change one side, the scale tips and the answer is wrong.', cue:['experiment','Balance a ruler on a pencil with coins on each end. Take one coin off one side and see what happens.'] }
    ],
    wrap:[['khan','One-step equations practice.','one step equations']] },
  { title:'Multiply and divide equations', hook:'6y = 4.8 means 6 times something is 4.8.',
    steps:[
      { h:'Divide both sides', p:'6y ÷ 6 = 4.8 ÷ 6, so y = 0.8.' },
      { h:'Fractions', p:'y/3 = 7: multiply both sides by 3, so y = 21.', try:{ q:'Solve 0.5x = 9.', a:'x = 18.' } }
    ],
    wrap:[['real','6 friends split a $4.80 snack evenly. How much does each pay?']] },
  { title:'Always check your answer', hook:'The best part of equations: you can prove you are right.',
    steps:[
      { h:'Plug it back in', p:'If x = 25 for x + 17 = 42, check: 25 + 17 = 42. ✓' },
      { h:'Catch mistakes', p:'If the check fails, go back one step at a time.', try:{ q:'Someone says 4x = 20 means x = 16. Check it.', a:'4 × 16 = 64, not 20. The real answer is x = 5.' } }
    ],
    wrap:[['think','Why do you think tests include answer choices that come from common mistakes?']] },
  { title:'Inequalities: at least and at most', hook:'Not every answer is one number. Sometimes it is a whole range.',
    steps:[
      { h:'Key words', p:'"At least 13" means 13 or more: x ≥ 13. "At most 5" means 5 or less: x ≤ 5. "More than" is >.' },
      { h:'Graph it', p:'Use a closed dot when the number is included (≥, ≤) and an open dot when it is not (>, <).',
        try:{ q:'You must be at least 48 inches tall to ride. Write an inequality.', a:'h ≥ 48.' } }
    ],
    wrap:[['real','Look for signs with limits, like a speed limit or an elevator weight limit. Write them as inequalities.']] },
  { title:'Independent and dependent variables', hook:'Which thing causes the change, and which thing changes because of it?',
    steps:[
      { h:'Cause and effect', p:'The longer you walk (independent), the farther you go (dependent). Distance depends on time.' },
      { h:'On a graph', p:'The independent variable goes on the x-axis and the dependent variable on the y-axis.',
        try:{ q:'You earn $10 for each lawn you mow. Which is the independent variable?', a:'The number of lawns. Your pay depends on it.' } }
    ],
    wrap:[['experiment','Water a plant different amounts and measure growth for a week. Which variable did you control?']] }
],
geo: [
  { title:'Area of rectangles and parallelograms', hook:'A parallelogram is a pushed-over rectangle, and it has the same area.',
    steps:[
      { h:'Base × height', p:'Rectangle: 6 × 4 = 24 square units. For a parallelogram, use the straight-up height, not the slanted side.' },
      { h:'See why', p:'Cut the triangle off one end of a parallelogram and slide it to the other end. It becomes a rectangle.', cue:['experiment','Cut a parallelogram from paper and rearrange it into a rectangle.'] }
    ],
    wrap:[['real','Measure your bedroom floor. How many square feet is it?']] },
  { title:'Area of a triangle', hook:'Every triangle is half of a parallelogram.',
    steps:[
      { h:'Half of base × height', p:'A = ½ × b × h. A triangle with base 10 and height 6 has area ½ × 60 = 30.',
        try:{ q:'Base 8 cm, height 5 cm. Area?', a:'½ × 8 × 5 = 20 cm².' } },
      { h:'Height is straight up', p:'The height makes a right angle with the base. Sometimes it is drawn outside the triangle.' }
    ],
    wrap:[['experiment','Fold a rectangle of paper along its diagonal. Two matching triangles!']] },
  { title:'Area of a trapezoid', hook:'A trapezoid has two parallel sides of different lengths. Average them.',
    steps:[
      { h:'The formula', p:'A = ½ × (b₁ + b₂) × h. Bases 4 and 10, height 5: ½ × 14 × 5 = 35.',
        try:{ q:'Bases 6 and 8, height 3. Area?', a:'½ × 14 × 3 = 21.' } }
    ],
    wrap:[['think','Why does adding the two bases and halving them make sense?']] },
  { title:'Composite shapes', hook:'Big odd shapes are just smaller simple shapes stuck together.',
    steps:[
      { h:'Break it apart', p:'Split an L-shape into two rectangles, find each area, then add.' },
      { h:'Or subtract', p:'Sometimes it is easier to find a big rectangle and subtract the missing piece.', cue:['real','Look at a floor plan of a house. How would you find the area of an L-shaped room?'] }
    ],
    wrap:[['write','Draw your own composite shape and find its area two different ways.']] },
  { title:'Volume of a box', hook:'Volume counts how many cubes fit inside.',
    steps:[
      { h:'l × w × h', p:'A box 4 by 3 by 2 holds 24 cubes. The units are cubic: cm³.' },
      { h:'Fractions are fine', p:'4 × 3 × 2½ = 12 × 2.5 = 30.', try:{ q:'A box is 5 × 2 × 1½. Volume?', a:'10 × 1.5 = 15 cubic units.' } }
    ],
    wrap:[['experiment','Measure a cereal box and find its volume.']] },
  { title:'Surface area', hook:'Surface area is how much wrapping paper you would need.',
    steps:[
      { h:'Add every face', p:'A box has 6 faces in 3 matching pairs. Find each area and add all six.' },
      { h:'Cubes', p:'A cube with side 3 has 6 faces of 9: 54 square units.', try:{ q:'Surface area of a cube with side 2?', a:'6 × 4 = 24.' } }
    ],
    wrap:[['experiment','Open up an empty box flat (a "net") and measure each face.']] }
],
sp: [
  { title:'Statistical questions', hook:'A statistical question expects different answers from different people.',
    steps:[
      { h:'Spot the difference', p:'"How many pets do kids in my class have?" is statistical. "How many pets do I have?" is not; it has one answer.',
        try:{ q:'Is "How long does my bus ride take today?" statistical?', a:'No. "How long are bus rides for students in my school?" would be.' } }
    ],
    wrap:[['experiment','Ask 10 people a statistical question and record the answers.']] },
  { title:'The mean', hook:'The mean is what everyone would get if you shared evenly.',
    steps:[
      { h:'Add, then divide', p:'Scores 8, 6, 10: sum 24, divide by 3, mean = 8.', try:{ q:'Mean of 4, 7, 7, 10?', a:'28 ÷ 4 = 7.' } },
      { h:'Leveling out', p:'Imagine stacks of 8, 6 and 10 blocks. Move blocks until every stack is the same height: 8.', cue:['experiment','Try it with real blocks or coins.'] }
    ],
    wrap:[['real','Find the mean temperature for this week from a weather app.']] },
  { title:'The median', hook:'The median is the middle value.',
    steps:[
      { h:'Put them in order', p:'3, 9, 4, 7, 5 → 3, 4, 5, 7, 9. The middle is 5.' },
      { h:'Even count', p:'With 4 values, average the middle two: 2, 4, 6, 10 → (4 + 6) ÷ 2 = 5.', try:{ q:'Median of 1, 8, 3, 6?', a:'1, 3, 6, 8 → (3 + 6) ÷ 2 = 4.5.' } }
    ],
    wrap:[['discuss','Line up your family by height. Who is the median?']] },
  { title:'Mode and range', hook:'The mode is the most common value; the range shows how spread out the data is.',
    steps:[
      { h:'Mode', p:'2, 3, 3, 5, 8: the mode is 3.' },
      { h:'Range', p:'Max − min: 8 − 2 = 6.', try:{ q:'Range of 15, 4, 22, 9?', a:'22 − 4 = 18.' } }
    ],
    wrap:[['experiment','Roll a die 20 times and tally the results. What is the mode?']] },
  { title:'IQR and box plots', hook:'The interquartile range tells you how spread out the middle half of the data is.',
    steps:[
      { h:'Find the quartiles', p:'Q1 is the median of the lower half and Q3 is the median of the upper half.' },
      { h:'IQR = Q3 − Q1', p:'If Q1 = 4 and Q3 = 10, the IQR is 6. It is the width of the box in a box plot.', try:{ q:'Q1 = 12, Q3 = 20. IQR?', a:'8.' } }
    ],
    wrap:[['khan','Watch how box plots work.','box and whisker plot']] },
  { title:'Outliers: mean or median?', hook:'One extreme number can drag the mean far away.',
    steps:[
      { h:'See it happen', p:'Allowances: $5, $5, $6, $7, $100. Mean is $24.60, but median is $6. The median describes the group better.' },
      { h:'The rule', p:'With outliers, use the median. Without them, the mean works well.', try:{ q:'Test scores 80, 85, 90, 20. Which describes the class better?', a:'The median (82.5); the 20 pulls the mean down to 68.75.' } }
    ],
    wrap:[['discuss','Why might a news story about house prices report the median instead of the mean?']] }
]
,
voc: [
  { title:'Context clues', hook:'You don\'t need a dictionary for most new words. The sentence around them usually helps.',
    steps:[
      { h:'Four kinds of clues', p:'Definition ("arid, or very dry"), example ("rodents such as mice"), contrast ("unlike his timid brother, Leo was bold") and cause/effect.' },
      { h:'Try it', p:'Swap in your guess and reread. Does the sentence still make sense?',
        try:{ q:'"The hikers were famished after skipping lunch, so they devoured their dinner." What does famished mean?', a:'Very hungry. The clue is that they skipped lunch and devoured dinner.' } }
    ],
    wrap:[['write','Find a word you don\'t know in a book tonight. Write your guess, then check it.']] },
  { title:'Prefixes change meaning', hook:'Learn a few word beginnings and you can unlock hundreds of words.',
    steps:[
      { h:'Common prefixes', p:'un-, in-, dis- = not (unhappy, invisible, dislike). re- = again (redo). pre- = before (preview). mis- = wrongly (misspell).',
        try:{ q:'What does "premature" mean?', a:'Before the right time (pre- = before).' } }
    ],
    wrap:[['discuss','Race someone: who can list more words that start with re- in one minute?']] },
  { title:'Greek and Latin roots', hook:'Many big English words are built from small old pieces.',
    steps:[
      { h:'Roots to know', p:'bio = life, graph = write, port = carry, spect = see, aud = hear.' },
      { h:'Put them together', p:'Biography = writing about a life. Portable = able to be carried. Spectator = someone who watches.',
        try:{ q:'What might "audible" mean?', a:'Able to be heard.' } }
    ],
    wrap:[['search','Look up more Greek and Latin roots.','greek and latin roots']] },
  { title:'Similes and metaphors', hook:'"Her voice was music" doesn\'t mean she was a radio. It compares two things.',
    steps:[
      { h:'Find what they share', p:'"The classroom was a zoo" means it was loud and wild, like a zoo.' },
      { h:'Like or as', p:'A simile uses like or as: "quiet as a mouse." A metaphor just says it is.',
        try:{ q:'What does "His words were daggers" mean?', a:'His words were hurtful and sharp.' } }
    ],
    wrap:[['write','Write a metaphor about your morning.']] },
  { title:'Connotation: the feeling of a word', hook:'"Slim" and "scrawny" mean almost the same thing, but feel very different.',
    steps:[
      { h:'Positive, negative, neutral', p:'Curious (positive) vs. nosy (negative). Confident vs. cocky. Thrifty vs. cheap.',
        try:{ q:'Which sounds more positive: "stubborn" or "determined"?', a:'Determined.' } },
      { h:'Why authors choose', p:'Word choice shows how the author or character feels.', cue:['think','How does an ad make a product sound good with connotation?'] }
    ],
    wrap:[['discuss','Describe a sibling or friend two ways: once kindly, once grumpily, using different words.']] }
],
idea: [
  { title:'Finding the central idea', hook:'The central idea is the big point of the WHOLE text.',
    steps:[
      { h:'Ask the question', p:'"What does the author mostly want me to know?" Your answer should fit every paragraph, not just one.' },
      { h:'Too small vs. just right', p:'"Bees make honey" might be one detail. "Bees are important to farms and food" covers the whole article.',
        cue:['watch','Wrong answer choices are often true details that are too narrow.'] }
    ],
    wrap:[['write','After your next article, write the central idea in one sentence.']] },
  { title:'Theme is a lesson about life', hook:'"Friendship" is a topic. "True friends help each other even when it is hard" is a theme.',
    steps:[
      { h:'Write it as a sentence', p:'A theme is a full sentence that could apply to many stories.', try:{ q:'Turn the topic "courage" into a theme.', a:'Example: "Being brave means doing the right thing even when you are scared."' } }
    ],
    wrap:[['discuss','What is the theme of your favorite movie?']] },
  { title:'Character change points to theme', hook:'What the main character learns is usually what the author wants you to learn.',
    steps:[
      { h:'Before and after', p:'Compare the character at the start and the end. What changed, and what caused it?' },
      { h:'From change to theme', p:'A selfish character who learns to share points to the theme "Sharing brings people together."' }
    ],
    wrap:[['think','Think of a book character who changed. What lesson did they learn?']] },
  { title:'Clues in titles, endings and repetition', hook:'Authors leave hints for the theme in certain spots.',
    steps:[
      { h:'Where to look', p:'The title, the ending and any idea that keeps coming back are strong clues.' },
      { h:'Try it', p:'If a story is called "The Long Way Home" and the hero keeps choosing the harder path, the theme might be about persistence.' }
    ],
    wrap:[['write','Pick a story and list three clues that point to its theme.']] }
],
evid: [
  { title:'Part A, then Part B', hook:'Two-part questions are a team. Part B proves Part A.',
    steps:[
      { h:'Answer A first', p:'Choose the answer to Part A carefully.' },
      { h:'Find the proof', p:'For Part B, pick the quote that best supports YOUR Part A answer.', cue:['watch','If no Part B choice supports your A answer, go back and rethink Part A.'] }
    ],
    wrap:[['discuss','Why do tests ask for evidence and not just the answer?']] },
  { title:'Best evidence vs. related evidence', hook:'A quote can be about the topic and still not prove the point.',
    steps:[
      { h:'Direct support', p:'Claim: "Maya was nervous." Weak: "Maya walked to the stage." Strong: "Maya\'s hands shook as she walked to the stage."',
        try:{ q:'Claim: the dog was loyal. Which is better evidence: "The dog was brown" or "The dog waited by the door every day"?', a:'The dog waited by the door every day.' } }
    ],
    wrap:[['write','Write a claim about a character and find the strongest quote to support it.']] },
  { title:'Making inferences', hook:'An inference is a smart guess: clues plus what you already know.',
    steps:[
      { h:'Clues + knowledge', p:'"She grabbed her umbrella and frowned at the sky." Clues: umbrella, frown. Knowledge: people bring umbrellas when it might rain. Inference: it looks like rain.',
        try:{ q:'"Sam\'s backpack was soaked and his shoes squeaked." What can you infer?', a:'Sam got caught in the rain or walked through water.' } }
    ],
    wrap:[['discuss','Play "Who am I?" by giving clues about a family member without saying their name.']] },
  { title:'Go back to the text', hook:'Memory plays tricks. The answer is on the page.',
    steps:[
      { h:'Reread', p:'Find the paragraph the question is about and reread it before answering.' },
      { h:'Use line numbers', p:'Many questions name a paragraph. Go there and read a little before and after it.' }
    ],
    wrap:[['think','Why might the answer you remember be slightly different from what the text says?']] }
],
char: [
  { title:'How characters show who they are', hook:'Authors rarely say "she was kind." They show it.',
    steps:[
      { h:'Four ways', p:'Words (what they say), actions (what they do), thoughts and how others react to them.',
        try:{ q:'"Jake held the door for the whole class even though it made him late." What trait does this show?', a:'He is kind or thoughtful.' } }
    ],
    wrap:[['write','Show a character is brave without using the word "brave".']] },
  { title:'How characters change', hook:'Most stories are about someone who changes.',
    steps:[
      { h:'Beginning vs. end', p:'How does the character act at the start? At the end? What event caused the change?' }
    ],
    wrap:[['discuss','Have you ever changed your mind about something big? What changed it?']] },
  { title:'Plot structure', hook:'Most stories follow a shape like a mountain.',
    steps:[
      { h:'The parts', p:'Exposition (meet the characters), rising action (problems build), climax (turning point), falling action, resolution (how it ends).' },
      { h:'Find the climax', p:'The climax is the moment of highest tension when things start to change.', cue:['real','Think of a movie you know. What is its climax?'] }
    ],
    wrap:[['write','Draw a plot mountain for a story you read recently.']] },
  { title:'Narrator voice and tone', hook:'How a narrator says something tells you how to feel about it.',
    steps:[
      { h:'Playful or ironic', p:'"My brother, an expert on everything, explained the TV remote to me again." The narrator doesn\'t really think he\'s an expert. That is irony.' }
    ],
    wrap:[['think','How would a story change if a different character told it?']] }
],
craft: [
  { title:'Text structures', hook:'Nonfiction is built in patterns. Spotting the pattern helps you understand it.',
    steps:[
      { h:'Five structures', p:'Cause/effect, problem/solution, compare/contrast, chronological (time order) and description.' },
      { h:'Signal words', p:'Because, so → cause/effect. However, both → compare. First, then → chronological.',
        try:{ q:'"Because the river flooded, the town built a wall." Which structure?', a:'Cause and effect (or problem and solution).' } }
    ],
    wrap:[['real','Read a news story. Which structure does it use?']] },
  { title:'How poems are built', hook:'Poems use stanzas, rhythm and repetition on purpose.',
    steps:[
      { h:'Stanzas', p:'A stanza is a group of lines, like a paragraph.' },
      { h:'Repetition', p:'When a line repeats, the poet wants you to notice it.' }
    ],
    wrap:[['write','Write a four-line poem where the first and last lines are the same.']] },
  { title:'Figurative language', hook:'Figurative language paints a picture with words.',
    steps:[
      { h:'Three types', p:'Simile: "fast like lightning." Metaphor: "the classroom was an oven." Personification: "the wind whispered."',
        try:{ q:'"The trees danced in the storm." Which type?', a:'Personification. Trees can\'t really dance.' } }
    ],
    wrap:[['discuss','Find figurative language in a song you like.']] },
  { title:'Why is this detail here?', hook:'Every part of a text has a job.',
    steps:[
      { h:'Ask why', p:'Does the paragraph add an example, build suspense, give background or change the mood?' }
    ],
    wrap:[['think','What would be lost if the author cut the first paragraph of your book?']] }
],
purp: [
  { title:'Author\'s purpose', hook:'Every writer wants something: to inform, persuade or entertain.',
    steps:[
      { h:'The three purposes', p:'Inform: facts and how-to. Persuade: opinions and "should." Entertain: stories and humor.',
        try:{ q:'A brochure says "You should visit our zoo!" What is the purpose?', a:'To persuade.' } }
    ],
    wrap:[['real','Look at a cereal box. Which parts inform and which persuade?']] },
  { title:'Point of view words', hook:'Small words show what the author thinks.',
    steps:[
      { h:'Opinion clues', p:'Sadly, luckily, must, should, best and worst signal opinions.' }
    ],
    wrap:[['write','Write one sentence about school two ways: neutral and with an opinion.']] },
  { title:'Conclusions reveal opinions', hook:'Authors often save their real view for the ending.',
    steps:[
      { h:'Read the end closely', p:'A last line like "We must protect these birds before it is too late" shows the author\'s viewpoint.' }
    ],
    wrap:[['discuss','Why do you think writers put their strongest point at the end?']] },
  { title:'Images and captions', hook:'Pictures are part of the message.',
    steps:[
      { h:'Ask what the image adds', p:'A photo of a polluted beach next to an article about plastic makes readers care more.' }
    ],
    wrap:[['real','Look at the photos in a Daily Acorn story. How do they support it?']] }
],
gram: [
  { title:'Subject and object pronouns', hook:'"Me and Jamal went" or "Jamal and I went"? There is a quick test.',
    steps:[
      { h:'Drop the other person', p:'Take out "Jamal and" and read it: "I went" sounds right; "me went" doesn\'t.',
        try:{ q:'"The coach gave the ball to Ava and (I/me)."', a:'Me. Test: "gave the ball to me."' } }
    ],
    wrap:[['discuss','Listen for this mistake on TV or in conversation today.']] },
  { title:'Clear pronouns', hook:'"Mia told Lily she won." Who won?',
    steps:[
      { h:'Fix vague pronouns', p:'If "she" could mean two people, use the name: "Mia told Lily, \'You won!\'"' }
    ],
    wrap:[['write','Write a confusing pronoun sentence, then fix it.']] },
  { title:'Setting off extra information', hook:'Commas, dashes and parentheses all hold side information.',
    steps:[
      { h:'Three choices', p:'My dog, a beagle, barks. My dog (a beagle) barks. My dog — a beagle — barks. Dashes feel strongest, parentheses quietest.' }
    ],
    wrap:[['write','Write one sentence three ways using each type.']] },
  { title:'Each and every are singular', hook:'"Each of the players has" or "have"?',
    steps:[
      { h:'Find the real subject', p:'The subject is "each", not "players". Each is one, so use "has".',
        try:{ q:'"Neither of the cats (is/are) hungry."', a:'Is.' } }
    ],
    wrap:[['think','Why do you think "of the players" tricks people?']] },
  { title:'There, their, they\'re; its and it\'s', hook:'They sound the same, but they mean different things.',
    steps:[
      { h:'Tricks', p:'There has "here" inside (a place). Their has "heir" (belongs to). They\'re = they are. It\'s = it is; its belongs to it.',
        try:{ q:'"(Its/It\'s) tail is wagging."', a:'Its, because it shows belonging. Test: "it is tail" doesn\'t work.' } }
    ],
    wrap:[['write','Write one sentence using there, their and they\'re.']] }
]
});

// ---- Grade 6 readiness skills (compact form) ----
(function(){
function M(t,hk,h,p,q,a,c,w){return {title:t,hook:hk,steps:[{h:h,p:p,try:{q:q,a:a},cue:c}],wrap:w?[w]:[]};}
Object.assign(window.MINI,{
r_arithmetic_and_number_fl:[
 M('Times tables by heart','Fast facts free your brain for the hard part.','Use patterns','9s: the digits add to 9 (9×7=63). 11s up to 9: repeat the digit. Learn the hard ones (6×7, 7×8, 8×6) with a rhyme or picture.','What is 7 × 8?','56 (5,6,7,8: 56 = 7 × 8).',['app','Do a 2-minute speed round in the Math Facts app.'],['think','Which fact is your hardest? Make up a trick for it.']),
 M('Multi-digit multiplication','Break a big problem into small ones.','One digit at a time','For 34 × 26: 34 × 6 = 204, then 34 × 20 = 680. Add: 884.','What is 23 × 14?','322 (23 × 4 = 92, 23 × 10 = 230, 92 + 230).',['khan','Watch: multi-digit multiplication','multiply 2-digit by 2-digit'],['real','A school buys 24 boxes of 36 pencils. How many pencils?']),
 M('Long division','Divide, Multiply, Subtract, Bring down. Repeat.','Remember "Does McDonald\'s Sell Burgers?"','For 156 ÷ 6: 15 ÷ 6 = 2, 2×6=12, 15−12=3, bring down 6 → 36 ÷ 6 = 6. Answer 26.','What is 245 ÷ 7?','35.',['khan','Watch: long division','long division'],['real','Split 100 stickers among 8 friends. How many each, and how many left?']),
 M('Factors and multiples','Factors fit inside; multiples grow outward.','Find factor pairs','List pairs that multiply to the number: 24 = 1×24, 2×12, 3×8, 4×6. Multiples are skip-counting: 6, 12, 18...','List all factors of 18.','1, 2, 3, 6, 9, 18.',['experiment','Arrange 24 counters into every rectangle you can. Each rectangle is a factor pair.'],['think','Why does every number have 1 as a factor?']),
 M('Prime numbers','Primes are the building blocks of all numbers.','Test for primes','Try dividing by 2, 3, 5, 7. If nothing works (and it isn\'t 1), it\'s prime. 1 is NOT prime.','Is 51 prime?','No. 51 = 3 × 17.',['search','Learn more: search "Sieve of Eratosthenes"','Sieve of Eratosthenes for kids'],['discuss','Why do you think 2 is the only even prime?'])
],
r_place_value_and_rounding:[
 M('What a digit is worth','Where a digit sits decides its value.','Name the place','Read right to left: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands.','In 582,140, what is the 8 worth?','80,000.',['experiment','Write a 6-digit number on place-value cards and swap two digits. How much did it change?'],['think','Which is worth more: the 3 in 3,000 or the 3 in 300? How many times more?']),
 M('Expanded form','Pull a number apart by place.','Stretch it out','Write each non-zero digit times its place: 4,207 = 4,000 + 200 + 7. Zeros take no part.','Write 30,519 in expanded form.','30,000 + 500 + 10 + 9.',['write','Write your birth year in expanded form.'],null),
 M('Rounding','Look next door to decide.','The neighbor rule','Underline the place you round to. Look one place right: 5–9 rounds up, 0–4 stays. Everything after becomes 0.','Round 6,482 to the nearest hundred.','6,500.',['real','Round the price of something at the store to the nearest dollar.'],['discuss','When is rounding useful in real life?']),
 M('Comparing decimals','More digits does not mean bigger.','Line them up','Write decimals with the same number of places by adding zeros, then compare like whole numbers.','Which is bigger, 0.6 or 0.58?','0.6 (0.60 > 0.58).',['experiment','Use money: is $0.60 or $0.58 more?'],null),
 M('Multiplying by 10, 100, 1,000','The digits slide; the point stays.','Count the zeros','× 10 moves digits one place left; × 1,000 moves three. ÷ moves right.','What is 3.7 × 100?','370.',['think','Why does "add a zero" fail for 3.7 × 10?'],null),
 M('Powers of ten','An exponent counts the tens.','Read exponents','10⁴ means four 10s multiplied: 10,000. The exponent equals the number of zeros.','Write 10⁶ as a number.','1,000,000 (one million).',['search','Learn more: search "Powers of Ten video"','Powers of Ten 1977 film'],null)
],
r_fractions:[
 M('Simplifying fractions','Same amount, smaller numbers.','Divide by the GCF','Find the greatest number that divides both. 12/18: GCF 6 → 2/3.','Simplify 16/24.','2/3 (divide by 8).',['experiment','Fold paper into 6ths and shade 4. Is it the same as 2/3?'],null),
 M('Adding unlike fractions','Pieces must be the same size to add.','Common denominators','Find a common multiple of the bottoms, rename each fraction, then add the tops.','1/3 + 1/4 = ?','7/12 (4/12 + 3/12).',['khan','Watch: adding fractions with unlike denominators','add fractions unlike denominators'],['real','A recipe uses 1/2 cup of flour and 1/3 cup of sugar. How much in all?']),
 M('Mixed and improper numbers','Two ways to write the same amount.','Switch forms','Mixed → improper: whole × bottom + top. Improper → mixed: divide; the remainder is the new top.','Write 17/5 as a mixed number.','3 2/5.',['experiment','Draw 17 fifths of pizza. How many whole pizzas?'],null),
 M('Multiplying fractions','Across the top, across the bottom.','Multiply straight across','Top × top over bottom × bottom, then simplify. You can cancel first to keep numbers small.','3/4 × 2/9 = ?','1/6 (6/36).',['think','Why does multiplying by a fraction less than 1 make the answer smaller?'],null),
 M('Dividing by a unit fraction','How many pieces fit?','Think "how many?"','5 ÷ 1/3 asks how many thirds fit in 5. Each whole has 3, so 15.','4 ÷ 1/2 = ?','8.',['experiment','Cut 3 sandwiches into quarters. How many pieces? That\'s 3 ÷ 1/4.'],null),
 M('Fractions to decimals','The fraction bar means divide.','Divide top by bottom','3/8 = 3 ÷ 8 = 0.375. Learn the common ones: 1/2 = 0.5, 1/4 = 0.25, 1/5 = 0.2.','Write 7/20 as a decimal.','0.35.',['real','A batter hits 3 out of 8. Write the average as a decimal.'],null)
],
r_decimals_and_money:[
 M('Adding and subtracting decimals','Line up the dots.','Stack carefully','Line up decimal points, fill empty places with zeros, then work like whole numbers.','20.00 − 13.68 = ?','6.32.',['real','You pay $20 for a $13.68 lunch. Count the change out loud.'],null),
 M('Multiplying decimals','Multiply first, place the point last.','Count decimal places','2.5 × 1.2: 25 × 12 = 300. There are 2 decimal places in all, so 3.00.','0.4 × 0.3 = ?','0.12.',['think','Estimate first: is 2.5 × 1.2 closer to 2 or 3?'],null),
 M('Dividing by a decimal','Make the divisor whole.','Shift both points','Move the decimal the same number of places in both numbers. 8.4 ÷ 0.7 → 84 ÷ 7 = 12.','1.5 ÷ 0.3 = ?','5.',['khan','Watch: dividing decimals','dividing decimals'],null),
 M('Money word problems','Find the action words.','Each, per, total','"Each" and "per" usually mean multiply (for a total) or divide (to share). "Change" means subtract.','3 notebooks cost $2.75 each. Total?','$8.25.',['real','Plan a $20 snack budget for 4 friends.'],['discuss','Which store deal is better: 3 for $5 or $1.80 each?'])
],
r_expressions_and_patterns:[
 M('Order of operations','Math has rules for who goes first.','PEMDAS','Parentheses, Exponents, then × and ÷ left to right, then + and − left to right.','2 + 3² × 2 = ?','20 (9 × 2 = 18, + 2).',['app','Make a "Please Excuse My Dear Aunt Sally" memory card.'],null),
 M('Multiply before you add','The most common trap.','Spot the trap','6 + 4 × 3: multiply 4 × 3 = 12 first, then 6 + 12 = 18.','10 − 2 × 4 = ?','2.',['discuss','A calculator says 18, a friend says 30. Who is right, and why?'],null),
 M('Words into math','Every phrase becomes symbols.','Key words','Sum = +, difference = −, product = ×, quotient = ÷. "Times" a group needs parentheses.','"Twice the sum of 4 and 6"','2 × (4 + 6) = 20.',['write','Write a word phrase for 3 × (8 − 2).'],null),
 M('Number patterns','Find the rule, then predict.','Test the rule','Check the change between terms. Is it adding, multiplying? Test it on every pair.','3, 7, 11, 15, ... next?','19 (add 4).',['experiment','Build a pattern with blocks: 1, 3, 5... What is step 10?'],null)
],
r_geometry_measurement_and:[
 M('Perimeter and area','Around vs. inside.','Fence or carpet?','Perimeter = add all sides (fence). Area = length × width (carpet), in square units.','A 5 × 3 rectangle: perimeter and area?','Perimeter 16, area 15 square units.',['experiment','Measure your bedroom floor. Find its perimeter and area.'],null),
 M('Volume','How much fits inside.','Layers of cubes','Volume = length × width × height. Think: one layer of cubes, then stack the layers.','A box is 4 × 3 × 2. Volume?','24 cubic units.',['experiment','Fill a small box with sugar cubes and count.'],null),
 M('Classifying shapes','Shapes belong to families.','Use the rules','A square has 4 right angles AND 4 equal sides, so it is also a rectangle. A rectangle need not have equal sides.','Is a square a rhombus?','Yes, it has 4 equal sides.',['discuss','Make a family tree of quadrilaterals.'],null),
 M('Metric conversions','Metric is all about 10s.','Kilo, centi, milli','kilo = 1,000, centi = 1/100, milli = 1/1,000. Bigger to smaller unit: multiply.','2.5 kg = ? g','2,500 g.',['real','Read the mL on a water bottle. How many liters?'],null),
 M('Coordinates','Across the hall, then up the stairs.','(x, y)','Start at (0, 0). The first number moves across, the second up.','Where is (4, 1)?','4 right, 1 up.',['experiment','Play a game of Battleship on graph paper.'],null),
 M('Line plots','A quick picture of data.','One X per value','Draw a number line and stack an X above each value. The tallest stack is the mode.','Data: 2, 3, 3, 5. Which stack is tallest?','3.',['real','Make a line plot of your family\'s shoe sizes.'],null)
],
r_grammar_and_sentence_str:[
 M('Parts of speech','Every word has a job.','Name the job','Noun: thing. Verb: action. Adjective: describes a noun. Adverb: describes a verb.','"The tiny dog barked loudly." Find the adverb.','Loudly.',['write','Write a sentence and label each word\'s part of speech.'],null),
 M('Pronouns and prepositions','Shortcuts and position words.','Replace and place','Pronouns stand in for nouns. Prepositions tell where or when: under, before, between.','"The cat hid ___ the bed." Give a preposition.','Under (or beneath, behind).',['experiment','Hide a toy and describe where it is using 3 prepositions.'],null),
 M('Irregular past tense','Some verbs break the -ed rule.','Memorize the rebels','go → went, teach → taught, begin → began → (had) begun, see → saw → (had) seen.','Past tense of "bring"?','Brought.',['write','List 5 irregular verbs you use every day.'],null),
 M('Subject–verb agreement','Singular with singular, plural with plural.','Find the true subject','One boy WAS. Two boys WERE. Ignore words in between: "The box of toys IS heavy."','"The dogs (runs/run)."','Run.',['think','Why does "The box of toys" use "is"?'],null),
 M('Fragments','A sentence needs three things.','Subject, verb, complete thought','"After the sun went down." leaves you waiting. Add: "After the sun went down, we lit a fire."','Fix: "Because it rained."','"We stayed inside because it rained."',['write','Find a fragment in an old assignment and fix it.'],null),
 M('Conjunctions','Glue for sentences.','FANBOYS + because','Join two complete sentences with a comma and and, but, or, so. "Because" shows a reason.','Join: "I was tired. I kept going."','I was tired, but I kept going.',['write','Write three sentences using but, so and because.'],null)
],
r_punctuation_and_capitali:[
 M('Capital letters','Capitals mark beginnings and names.','What to capitalize','First word, names of people, days, months, cities, states and countries.','Fix: "on friday we went to plymouth."','On Friday we went to Plymouth.',['write','Write your address with correct capitals.'],null),
 M('Commas in lists and places','Commas separate.','Two common jobs','Lists: apples, pears, and plums. Places: Boston, Massachusetts.','Add commas: "We need eggs milk and bread."','We need eggs, milk, and bread.',['write','List three favorite foods with commas.'],null),
 M('Punctuating dialogue','Mark exactly what someone says.','Inside the marks','Sarah said, "I found it." The comma goes before the quote; the period goes inside.','Fix: Mom said "dinner is ready".','Mom said, "Dinner is ready."',['write','Write 3 lines of dialogue between two friends.'],null),
 M('Possessives','The apostrophe shows ownership.','Add \'s','One owner: the dog\'s bowl. Plural ending in s: the dogs\' bowls. Names ending in s: James\'s or James\'.','"The ___ (teachers) lounge" for many teachers.','teachers\'',['think','What\'s the difference between "dogs" and "dog\'s"?'],null),
 M('There, their, they\'re','Sound-alikes trip everyone.','Quick tests','there has "here" (place). their has "heir" (owning). they\'re = they are.','"___ going to ___ house over ___."','They\'re, their, there.',['write','Write one sentence using all three.'],null)
],
r_vocabulary_and_word_mean:[
 M('Synonyms and antonyms','Same and opposite.','Find pairs','Synonyms share meaning (huge, enormous). Antonyms are opposites (ancient, modern).','Antonym for "generous"?','Selfish (or stingy).',['app','Play a synonym chain game: big → huge → giant...'],null),
 M('Prefixes and suffixes','Word parts change meaning.','Take words apart','un-happy = not happy; re-do = do again; care-less = without care; hope-ful = full of hope.','What does "preview" mean?','To view before.',['write','Make 5 new words with re- or un-.'],null),
 M('Greek and Latin roots','Roots unlock hundreds of words.','Build meanings','bio = life, graph = write, tele = far. Biography = writing about a life. Telephone = far sound.','What might "autograph" mean?','Self-writing: your own signature.',['search','Learn more: search "Greek and Latin roots list"','Greek and Latin roots for kids'],null),
 M('Idioms','Don\'t take them literally.','Figure the real meaning','"It\'s raining cats and dogs" = raining hard. Use context to guess.','"Break a leg" means?','Good luck.',['discuss','What idioms does your family use?'],null),
 M('Similes and metaphors','Comparisons paint pictures.','Like/as or is','Simile: "as brave as a lion." Metaphor: "He is a lion in battle."','Simile or metaphor: "Her voice was music."','Metaphor.',['write','Write a simile about your morning.'],null),
 M('Shades of meaning','Words have strength levels.','Order by intensity','annoyed < angry < furious; warm < hot < scorching.','Order: giggle, laugh, howl.','giggle < laugh < howl.',['experiment','Make a word ladder from "cold" to "freezing".'],null)
],
r_literary_reading_compreh:[
 M('Plot','Every story has a problem.','Trace the path','Find the problem, list the key events, then the solution. Ask: what caused the problem?','In "Cinderella," what is the problem?','She can\'t go to the ball.',['write','Map a favorite movie: problem → events → solution.'],null),
 M('Character traits','Show, don\'t tell.','Actions reveal traits','If a character shares lunch with a new kid, she might be kind. Quote the action as proof.','A boy returns a lost wallet. Trait?','Honest.',['discuss','What trait would a friend use for you, and what proof?'],null),
 M('Point of view','Who is telling the story?','Look at pronouns','First person: "I ran." Third person: "She ran."','"I couldn\'t believe my eyes." POV?','First person.',['write','Rewrite a paragraph from another character\'s view.'],null),
 M('Theme','The lesson that lasts.','Turn a topic into a lesson','Topic: friendship. Theme: "Real friends help even when it\'s hard."','Tortoise and Hare theme?','Slow and steady wins the race.',['discuss','What theme do you see in your favorite book?'],null),
 M('Summarizing','Short, in order, the big stuff.','Somebody–Wanted–But–So–Then','Who wanted what, what got in the way, what they did, and how it ended.','Summarize "Goldilocks" in one sentence.','A girl enters the bears\' house, uses their things, and runs away when they find her.',['write','Summarize yesterday in 3 sentences.'],null)
],
r_informational_reading_co:[
 M('Main idea','What is it MOSTLY about?','The umbrella test','The main idea covers all the details like an umbrella. Check the title, first and last paragraphs.','Details: bees make honey, pollinate flowers, live in hives. Main idea?','Bees do important work.',['write','Write the main idea of a news article in one sentence.'],null),
 M('Key details as evidence','Details hold up the main idea.','Quote it','Pick the detail that best proves the point. Use "The text says..."','Which detail best supports "Sleep helps students learn"?','One about test scores improving after more sleep.',['real','Read a Daily Acorn story and pick its best detail.'],null),
 M('Cause and effect','Why, and what happened next.','Signal words','because, so, as a result, therefore. Cause comes first in time.','"It rained, so the game was cancelled." Effect?','The game was cancelled.',['experiment','Drop a ball from two heights. Cause: height. Effect: bounce.'],null),
 M('Context clues','The sentence helps define the word.','Look around the word','"Plants lose water through transpiration, a process like sweating." The comma gives the meaning.','"The arid desert had no water for months." Arid means?','Very dry.',['search','Learn more: search "transpiration experiment plastic bag"','transpiration plastic bag experiment'],null),
 M('Author\'s purpose','Why was it written?','P.I.E.','Persuade (convince), Inform (teach), Entertain (story, fun).','A cereal ad\'s purpose?','Persuade.',['discuss','Find one example of each P.I.E. at home.'],null)
],
r_opinion_writing:[
 M('Strong intro','Hook, then opinion.','Grab and state','Start with a question, fact or quick story. Then say exactly what you believe.','Write a hook for "School should start later."','"Do you ever fall asleep in first period?"',['write','Write a hook and opinion about recess.'],null),
 M('Reason paragraphs','One reason, one paragraph.','Reason + example','Start with the reason, then explain or give an example.','Reason for more recess?','Exercise helps students focus. Example: studies show...',['write','Write one body paragraph for your opinion.'],null),
 M('Transitions','Guide the reader.','Linking words','First, also, in addition, most importantly, for example.','Which transition shows the strongest reason?','Most importantly.',['think','Read your paragraph: where would a transition help?'],null),
 M('Conclusion','Close the case.','Restate, don\'t repeat','Say your opinion in new words and end with a call to action or thought.','Restate "Dogs are the best pets."','"For loyal, fun companionship, nothing beats a dog."',['discuss','Debate a silly topic: is a hot dog a sandwich?'],null)
],
r_narrative_writing:[
 M('Strong beginnings','Drop the reader in.','Who and where','Introduce a character and setting quickly, maybe with action or dialogue.','Improve: "One day I went to the beach."','"Waves crashed over my sneakers before I even reached the sand."',['write','Write an opening line about a snowy day.'],null),
 M('Building conflict','Trouble keeps readers reading.','Raise the stakes','Give the character a problem, then make it harder.','Make it harder: "Max lost his dog."','"...and a storm was coming."',['write','Write the problem for a short story.'],null),
 M('Endings','Solve it and show change.','Resolve + reflect','Show how the problem is solved and how the character feels or grows.','What should an ending show?','The solution and how the character changed.',['discuss','Which book ending surprised you most?'],null),
 M('Dialogue and senses','Bring scenes to life.','Show with senses','Add what characters say plus sights, sounds, smells: "The bread smelled warm and buttery."','Add a sound to "The kitchen was busy."','"Pans clanged and the oven hummed."',['experiment','Sit outside for 2 minutes and list 5 senses details.'],null)
],
r_informational_writing:[
 M('Introducing a topic','Tell readers what\'s coming.','Hook + topic','Start with an interesting fact, then state the topic.','Intro for an essay on owls?','"Owls can turn their heads 270 degrees. These birds are amazing hunters."',['write','Write an intro about your favorite animal.'],null),
 M('Organizing with transitions','Steps make sense in order.','Sequence words','first, next, then, finally. Or use headings for sections.','Put in order: finally, first, next.','First, next, finally.',['write','Explain how to make a sandwich in 4 steps.'],null),
 M('Details and definitions','Teach the reader.','Explain terms','Add facts, examples, and define words: "A habitat, or home, ..."','Define "camouflage" in a sentence.','Camouflage, or blending in with surroundings, helps animals hide.',['search','Learn more: research one fact for your topic','facts for kids'],null),
 M('Concluding sentence','Wrap up clearly.','Sum it up','Restate the main point and why it matters.','Conclude an owl essay.','"Owls\' amazing skills make them some of nature\'s best hunters."',['write','Write a conclusion for your animal paragraph.'],null)
],
r_evidence_based_writing:[
 M('Restate the question','Turn the question into your first words.','RACE: R','Q: Why did Jo leave? A: "Jo left because..."','Restate: "How does the girl feel?"','"The girl feels..."',['write','Restate three questions from a recent quiz.'],null),
 M('Answer clearly','Say your answer directly.','RACE: A','Give one clear claim before evidence.','Is "Maybe it\'s sad" a strong answer?','No, be definite: "The girl feels lonely."',['think','Why do clear answers get more points?'],null),
 M('Cite evidence','Prove it with the text.','RACE: C','Quote: "The passage says, \'...\'" Or paraphrase in your own words.','Start a quote sentence.','"In paragraph 2, the author writes..."',['real','Pick a quote from a Daily Acorn story to support a claim.'],null),
 M('Explain the evidence','Connect the dots.','RACE: E','Tell HOW the quote proves your point: "This shows... because..."','Why explain?','The reader needs to see the link between proof and claim.',['write','Write a full RACE answer about a book you\'re reading.'],null)
],
r_editing_and_conventions:[
 M('Checking capitals','Proofread for capitals first.','Scan beginnings and names','Read each sentence start and every name, place, and day.','Fix: "my friend lives in maine."','My friend lives in Maine.',['write','Proofread a classmate\'s paragraph for capitals.'],null),
 M('End marks and run-ons','Let sentences breathe.','Split or join','A run-on smashes two sentences together. Add a period, or a comma + conjunction.','Fix: "I ran home I was late."','I ran home. I was late.',['experiment','Read your writing aloud; pause where a period belongs.'],null),
 M('Verb checks','Catch the sneaky errors.','Fix common mistakes','goed → went, seen → saw (or had seen), they was → they were.','Fix: "We seen it yesterday."','We saw it yesterday.',['write','List verbs you tend to misspell or misuse.'],null),
 M('Pronoun order and quotes','Be polite and precise.','Others first','Put yourself last: "My brother and I." Test by removing the other person.','Fix: "Me and Sam went."','Sam and I went.',['think','Why does "Me went" sound wrong?'],null)
],
r_life_science:[
 M('Photosynthesis','Plants make their own food.','Light in, oxygen out','Plants use sunlight, water and CO₂ to make sugar, and release oxygen.','What gas do plants give off?','Oxygen.',['experiment','Put a leaf in water in sunlight. Watch for bubbles of oxygen.'],null),
 M('Food chains','Follow the energy.','Arrows show energy flow','Sun → grass → rabbit → fox. Decomposers like mushrooms recycle what\'s left.','Producer in "seaweed → fish → seal"?','Seaweed.',['write','Draw a food chain from your backyard.'],null),
 M('Adaptations','Traits that help survival.','Structure and behavior','Thick fur, camouflage, migration, hibernation.','How does a duck\'s webbed foot help?','It paddles to swim.',['discuss','Invent an animal adapted to a snowy mountain.'],null),
 M('Matter cycles','Nothing is wasted.','Round and round','Plants take nutrients, animals eat plants, decomposers return nutrients to soil.','What returns nutrients to soil?','Decomposers.',['experiment','Start a mini compost jar and watch it change.'],null)
],
r_earth_science_and_astron:[
 M('The water cycle','Earth reuses its water.','Four steps','Evaporation → condensation (clouds) → precipitation → collection.','What forms clouds?','Condensation.',['experiment','Put a bowl of warm water under plastic wrap with ice on top. Watch "rain."'],null),
 M('Earth\'s spheres','Four systems working together.','Rock, water, air, life','Geosphere, hydrosphere, atmosphere, biosphere.','A tree growing in soil touches which spheres?','Biosphere and geosphere (plus air and water).',['discuss','How does a storm affect all four spheres?'],null),
 M('Day, night and years','Spinning vs. orbiting.','Rotation and revolution','Earth rotates once a day (day/night) and revolves around the Sun once a year.','What causes night?','Earth spinning away from the Sun.',['experiment','Use a flashlight and a ball to model day and night.'],null),
 M('The Sun as a star','Distance changes brightness.','Closer looks bigger','The Sun is a medium star, but much closer than others.','Why does the Sun look bigger than other stars?','It\'s much closer to Earth.',['think','How would a car\'s headlight look far away vs. close?'],null)
],
r_physical_science:[
 M('States of matter','Solid, liquid, gas.','Particles behave differently','Solids keep shape; liquids take the container\'s shape; gases spread out.','Steam is which state?','Gas.',['experiment','Watch an ice cube melt and then evaporate.'],null),
 M('Mixtures and changes','Mix or make new?','Physical vs. chemical','Mixtures can be separated (sand + water). Chemical changes make new substances (baking, rusting).','Is rusting physical or chemical?','Chemical.',['experiment','Mix baking soda and vinegar. Bubbles mean a new substance.'],null),
 M('Conservation of mass','Matter doesn\'t vanish.','Weigh before and after','Melting ice: 100 g of ice becomes 100 g of water.','Sugar (10 g) dissolves in water (200 g). Total?','210 g.',['experiment','Weigh water, dissolve salt in it, and weigh again.'],null),
 M('Gravity','The invisible pull.','Pulls toward the center','Everything falls toward Earth\'s center.','Why do people in Australia not fall off?','Gravity pulls toward Earth\'s center everywhere.',['experiment','Science experiment: drop a heavy and light ball together. Which lands first?'],null)
],
r_scientific_investigation:[
 M('Fair tests','Change only one thing.','Variables','Change one variable, measure the result, keep everything else the same.','Testing plant food: what stays the same?','Water, light, pot size, plant type.',['experiment','Egg drop: change only the padding material.'],null),
 M('Hypotheses','A prediction you can test.','If... then...','"If I give plants more light, then they will grow taller."','Write a hypothesis about paper airplanes.','If I fold the wings longer, then it will fly farther.',['write','Write a hypothesis for a question you wonder about.'],null),
 M('Repeated trials','Once is luck; many is science.','Repeat and average','Do 3+ trials and average results.','Why repeat trials?','To make results reliable and catch mistakes.',['experiment','Roll a toy car 3 times down a ramp and average the distance.'],null),
 M('Engineering design','Build, test, improve.','The design cycle','Define → design → build → test → improve.','After a test fails, what next?','Improve the design and test again.',['experiment','Build the tallest paper tower with 10 sheets and tape.'],null)
],
r_geography_and_map_skills:[
 M('Seven continents','The big land masses.','Remember them','North America, South America, Europe, Asia, Africa, Australia, Antarctica.','Largest continent?','Asia.',['experiment','Draw a world map from memory, then check.'],null),
 M('Five oceans','One big connected ocean.','Name them','Pacific, Atlantic, Indian, Arctic, Southern.','Which ocean touches Massachusetts?','Atlantic.',['search','Learn more: search "five oceans map"','five oceans map for kids'],null),
 M('Map tools','Read maps like a pro.','Compass, scale, key','Compass rose shows direction; scale shows distance; key explains symbols; latitude and longitude give exact spots.','What tells distance on a map?','The scale.',['experiment','Make a map of your room with a key and compass rose.'],null),
 M('Where Massachusetts is','Know your place.','New England','Massachusetts is in New England, in the northeastern U.S., on the Atlantic coast.','Name another New England state.','Maine (or NH, VT, RI, CT).',['real','Find Plymouth on a map. What ocean is it near?'],null)
],
r_colonial_america_and_ame:[
 M('Early colonies','Why people came.','Plymouth and Mass. Bay','Pilgrims settled Plymouth in 1620; Puritans founded Massachusetts Bay. Many sought religious freedom.','What year was Plymouth founded?','1620.',['real','Visit or look up Plimoth Patuxet Museums.'],null),
 M('The Wampanoag','People here first.','Thousands of years','The Wampanoag lived in this region long before colonists and still live here today.','Who helped the Pilgrims survive?','The Wampanoag (including Tisquantum/Squanto).',['search','Learn more: search "Wampanoag history today"','Wampanoag tribe today'],null),
 M('Taxes and protest','No taxation without representation.','Why colonists got angry','After the French and Indian War, Britain taxed colonists (Stamp Act, Tea Act) without letting them vote in Parliament.','What did "no taxation without representation" mean?','No taxes unless they had a vote.',['discuss','Would you have protested? Why?'],null),
 M('Massachusetts events','Revolution started here.','Timeline','Boston Massacre 1770, Boston Tea Party 1773, Lexington and Concord 1775.','Which came first?','Boston Massacre (1770).',['experiment','Make a timeline with dates on index cards.'],null),
 M('Declaration of Independence','Breaking away.','July 4, 1776','The colonies declared freedom from Britain. Jefferson wrote most of it.','Who wrote most of the Declaration?','Thomas Jefferson.',['discuss','What does "all men are created equal" mean, and who was left out then?'],null)
],
r_government_and_civics:[
 M('Three branches','Power is shared.','Make, enforce, interpret','Legislative (Congress) makes laws; executive (President) enforces; judicial (courts) interpret.','Which branch is the Supreme Court?','Judicial.',['write','Draw a chart of the three branches.'],null),
 M('Checks and balances','No branch can rule alone.','Examples','The President can veto; Congress can override; courts can strike down laws.','How can Congress check the President?','Override a veto (or impeach).',['discuss','Why might it be dangerous for one branch to have all the power?'],null),
 M('Bill of Rights','The first 10 amendments.','Freedoms','Speech, religion, press, assembly, fair trials.','Which amendment protects free speech?','The First.',['discuss','Which right matters most to you?'],null),
 M('Citizen responsibilities','Democracy needs participation.','What citizens do','Vote, serve on juries, follow laws, stay informed.','How can kids participate now?','Stay informed, volunteer, follow rules, speak up.',['real','Read one local news story about your town.'],null)
],
r_expansion_civil_war_and_:[
 M('Westward expansion','A growing country.','Louisiana Purchase','In 1803 the U.S. bought a huge territory from France. Lewis and Clark explored it. Native nations lost land.','Who explored the Louisiana Purchase?','Lewis and Clark (with Sacagawea\'s help).',['search','Learn more: search "Lewis and Clark map"','Lewis and Clark expedition map'],null),
 M('The Civil War','A nation divided over slavery.','1861–1865','North vs. South. Lincoln\'s Emancipation Proclamation and the 13th Amendment helped end slavery.','Which amendment ended slavery?','The 13th.',['discuss','Why was the Civil War so important to U.S. history?'],null),
 M('Fighting slavery','Brave leaders.','Tubman and Douglass','Harriet Tubman guided people to freedom on the Underground Railroad. Frederick Douglass wrote and spoke against slavery.','What was the Underground Railroad?','A secret network helping enslaved people escape.',['search','Learn more: search "Frederick Douglass for kids"','Frederick Douglass for kids'],null),
 M('Civil rights movement','Fighting for equality.','1950s–60s','Rosa Parks, Dr. King and Ruby Bridges led to the Civil Rights Act of 1964.','What did Rosa Parks do?','Refused to give up her bus seat.',['discuss','What would you have done in Ruby Bridges\' place?'],null)
],
r_adv_percentages_an:[
 M('Percent means per 100','Percents are fractions in disguise.','Convert','25% = 25/100 = 1/4 = 0.25.','Write 40% as a fraction.','2/5.',['real','Find a sale sign. What fraction off is it?'],null),
 M('Ratios','Compare two amounts.','a : b','3 cats to 2 dogs is 3:2. Order matters.','10 boys, 15 girls. Ratio boys to girls?','10:15 = 2:3.',['experiment','Mix juice in a 1:3 ratio. Taste a 1:5 mix. Which is stronger?'],null)
],
r_adv_expressions_an:[
 M('Variables','A letter holds a number.','Plug in','If x = 4, then 3x + 2 = 14.','If n = 5, what is 2n − 1?','9.',['think','Why use letters instead of numbers?'],null),
 M('Solving equations','Undo to find the unknown.','Balance','Do the same thing to both sides. x + 7 = 12 → x = 5.','3x = 21. x = ?','7.',['experiment','Use a balance scale model to solve x + 2 = 5.'],null)
],
r_adv_integers:[
 M('Negative numbers','Below zero is real.','Real-life negatives','Temperatures, debt, below sea level.','What is 5 degrees below zero?','−5.',['real','Look up the coldest temperature ever recorded in Boston.'],null),
 M('Ordering integers','Left is less.','Number line','−8 is less than −2 because it\'s farther left.','Which is greater, −3 or −7?','−3.',['experiment','Make a number line on the floor with tape and walk it.'],null)
],
r_adv_statistics:[
 M('Mean, median, mode','Three ways to describe data.','Each measure','Mean: add and divide. Median: middle when ordered. Mode: most frequent.','Data: 2, 4, 4, 6, 9. Mean, median, mode?','Mean 5, median 4, mode 4.',['real','Find the mean of your last 5 quiz scores.'],null)
],
r_adv_geometry:[
 M('Triangle area','Half a rectangle.','½ × base × height','A triangle is half of a rectangle with the same base and height.','Base 8, height 5. Area?','20 square units.',['experiment','Cut a paper rectangle diagonally. Compare the two triangles.'],null)
],
r_adv_rates_fraction:[
 M('Unit rate','The amount for one.','Divide to one','$12 for 4 notebooks → $3 per notebook.','150 miles in 3 hours. Unit rate?','50 miles per hour.',['real','Compare price per ounce on two cereals.'],null),
 M('Dividing fractions','Keep, change, flip.','Multiply by the reciprocal','2/3 ÷ 1/4 = 2/3 × 4/1 = 8/3.','3/4 ÷ 1/2 = ?','3/2 (1 1/2).',['khan','Watch: dividing fractions','dividing fractions'],null)
]
});
})();
