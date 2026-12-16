window.MINI = window.MINI || {};
(function(){
function M(t,hk,h,p,q,a,c,w){return {title:t,hook:hk,steps:[{h:h,p:p,try:{q:q,a:a},cue:c}],wrap:w?[w]:[]};}
Object.assign(window.MINI,{
lin:[
 M('Solving multi-step equations','Clean up first, then isolate.','Simplify each side','Distribute and combine like terms, move variables to one side, constants to the other, then divide.','Solve 3(x − 2) + 4 = 2x + 7.','x = 9 (3x − 2 = 2x + 7).',['khan','Watch: multi-step equations','solving multi-step equations'],['think','Which step do you most often skip?']),
 M('Keep it balanced','An equation is a scale.','Same move, both sides','Whatever you add, subtract, multiply or divide on one side, do to the other.','Solve 5x − 8 = 17.','x = 5.',['experiment','Model x + 3 = 7 with a balance and cups.'],null),
 M('Inequalities','Mostly like equations, with one twist.','Flip on negatives','Multiplying or dividing by a negative flips the sign. −2x > 6 → x < −3.','Solve −4x ≤ 20.','x ≥ −5.',['think','Test x = 0 in −2x > 6. Why must the sign flip?'],null),
 M('Literal equations','Solve for any letter.','Treat other letters as numbers','A = ½bh → multiply by 2: 2A = bh → h = 2A/b.','Solve d = rt for t.','t = d/r.',['real','Rearrange the temperature formula F = 1.8C + 32 for C.'],null),
 M('Equation word problems','Name it, write it, solve it, check it.','Fixed + rate × variable = total','A gym costs $25 to join plus $15/month. Total $130: 25 + 15m = 130 → m = 7.','A taxi charges $3 + $2/mile. Fare $21. Miles?','9 miles.',['write','Write your own word problem using a phone plan.'],null)
],
func:[
 M('Function notation','f(x) is a machine.','Plug in','f(3) means replace every x with 3. If f(x) = 2x² − 1, f(3) = 17.','f(x) = 4x − 5. Find f(−2).','−13.',['khan','Watch: evaluating functions','function notation'],null),
 M('What is a function?','One input, one output.','Vertical line test','If any x has two y-values, it is not a function. On a graph, a vertical line hits it twice.','Is {(1,2),(1,5),(3,4)} a function?','No: x = 1 has two outputs.',['think','Is "person → birthday" a function? Is "birthday → person"?'],null),
 M('Domain and range','Allowed in, possible out.','Use context','Domain = inputs; range = outputs. Tickets can\'t be negative or fractions.','Domain of cost for t tickets?','Whole numbers 0, 1, 2, ...',['discuss','What is a sensible domain for a person\'s height over age?'],null),
 M('Transformations','Moving graphs around.','Inside vs. outside','f(x) + k shifts up k. f(x − h) shifts RIGHT h (the opposite of the sign).','How does y = (x + 3)² move from y = x²?','Left 3.',['app','Try sliders on Desmos: y = (x − h)² + k.'],null),
 M('Reading graphs','Graphs tell stories.','Key features','Look for where it rises, falls, peaks, and crosses the axes.','A ball\'s height graph peaks at (2, 64). Meaning?','Max height 64 ft at 2 seconds.',['real','Sketch your heart rate over a run.'],null),
 M('Functions in context','Translate the math into words.','Units matter','h(2) = 64: input 2 seconds, output 64 feet.','C(5) = 40 for a cost function in hours. Meaning?','5 hours costs $40.',['write','Write a sentence explaining f(10) = 250 for a savings account.'],null)
],
slope:[
 M('Slope formula','Rise over run.','Two points','m = (y₂ − y₁)/(x₂ − x₁). Keep the order consistent.','Slope through (1, 3) and (4, 9)?','2.',['experiment','Measure a ramp: rise and run. Compute its slope.'],null),
 M('Slope types','Read the direction.','Four kinds','Positive up, negative down, zero flat, undefined vertical.','Slope of x = 4?','Undefined (vertical).',['think','Why is a vertical slope undefined?'],null),
 M('Slope in context','Rate and start.','Units tell the story','In h = 2w + 10, a plant grows 2 cm per week from 10 cm.','In C = 15h + 40, what is 15?','$15 per hour.',['real','Write an equation for your savings: start + weekly amount.'],null),
 M('Parallel and perpendicular','Slopes reveal relationships.','Equal or flip-and-negate','Parallel: same slope. Perpendicular: negative reciprocal (2 ↔ −½).','Slope perpendicular to 3/4?','−4/3.',['experiment','Draw a + sign on graph paper and find both slopes.'],null),
 M('Intercepts','Where the line meets the axes.','Set the other to zero','x-intercept: y = 0. y-intercept: x = 0.','Intercepts of 2x + 3y = 12?','x = 6, y = 4.',['app','Graph it on Desmos to check.'],null)
],
sys:[
 M('Substitution','Plug one into the other.','Solve, substitute, solve','y = 2x + 1 and 3x + y = 11 → 3x + 2x + 1 = 11 → x = 2, y = 5.','y = x − 3, x + y = 9.','x = 6, y = 3.',['khan','Watch: substitution method','systems substitution'],null),
 M('Elimination','Make a variable vanish.','Add or subtract','x + y = 10, x − y = 2: add → 2x = 12 → x = 6, y = 4.','2x + y = 7, x − y = 2.','x = 3, y = 1.',['think','When is elimination faster than substitution?'],null),
 M('Graphing systems','Where lines cross.','Intersection','Graph both lines; the crossing point solves both.','Where do y = x and y = −x + 4 cross?','(2, 2).',['app','Graph both on Desmos and click the intersection.'],null),
 M('Number of solutions','Lines can cross, never meet, or overlap.','Compare slopes and intercepts','Different slopes: one solution. Same slope, different intercept: none. Same line: infinite.','y = 3x + 1 and y = 3x − 2?','No solution (parallel).',['discuss','What would "no solution" mean for two phone plans?'],null),
 M('System word problems','Two facts, two equations.','Count and value','Adult tickets $8, child $5, 20 tickets, $130: a + c = 20, 8a + 5c = 130 → a = 10.','Same setup but $139?','a = 13, c = 7.',['real','Compare two gym plans and find the break-even month.'],null)
],
exp:[
 M('Exponent rules','Shortcuts for repeated multiplication.','Add, multiply, subtract','xᵃ·xᵇ = xᵃ⁺ᵇ; (xᵃ)ᵇ = xᵃᵇ; xᵃ/xᵇ = xᵃ⁻ᵇ.','Simplify (x³)² · x.','x⁷.',['think','Write out x²·x³ in full. Why add the exponents?'],null),
 M('Zero and negative exponents','Patterns explain the rules.','Keep dividing by x','x³, x², x¹, x⁰ = 1, x⁻¹ = 1/x.','2⁻³ = ?','1/8.',['write','Continue the pattern 2³=8, 2²=4... down to 2⁻².'],null),
 M('Growth and decay','Percent change as a multiplier.','1 + r or 1 − r','3% growth → ×1.03 each step. 15% decay → ×0.85.','$500 grows 4% yearly. Formula?','y = 500(1.04)^t.',['real','Compound interest: how much is $100 at 5% after 10 years?'],null),
 M('Linear vs. exponential','Adding vs. multiplying.','Look at the differences','Linear: +3, +3, +3. Exponential: ×2, ×2, ×2.','2, 6, 18, 54 — linear or exponential?','Exponential (×3).',['experiment','Fold a paper in half repeatedly. Count layers each fold.'],['discuss','Would you take $1,000,000 now or 1¢ doubled daily for 30 days?']),
 M('Simplifying radicals','Pull out perfect squares.','Factor','√50 = √25·√2 = 5√2.','Simplify √72.','6√2.',['think','Why is √50 not equal to 25?'],null)
],
quad:[
 M('Adding polynomials','Like terms only.','Watch the minus','(3x² + 2x) − (x² − 5x) = 2x² + 7x.','(4x − 3) − (2x − 7) = ?','2x + 4.',['think','Why does −(−7) become +7?'],null),
 M('Multiplying binomials','Every term meets every term.','FOIL','(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15.','(x − 2)(x + 6) = ?','x² + 4x − 12.',['experiment','Use an area box model to multiply.'],null),
 M('Factoring trinomials','Reverse FOIL.','Multiply to c, add to b','x² + 7x + 12: 3 and 4 → (x + 3)(x + 4).','Factor x² − x − 20.','(x − 5)(x + 4).',['khan','Watch: factoring quadratics','factoring quadratics'],null),
 M('Zero product property','If a product is zero, a factor is zero.','Set each factor = 0','(x − 2)(x + 7) = 0 → x = 2 or x = −7.','Solve x² − 9 = 0.','x = 3 or −3.',['think','Why must the equation equal 0 first?'],null),
 M('Quadratic formula','Works every time.','Plug a, b, c','x = [−b ± √(b² − 4ac)]/2a. The discriminant b² − 4ac tells how many real solutions.','Solve x² + 2x − 3 = 0.','x = 1 or −3.',['app','Sing it to "Pop Goes the Weasel."'],null),
 M('Vertex form','Read the turning point.','(h, k)','y = a(x − h)² + k has vertex (h, k). It sits midway between the zeros.','Vertex of y = 2(x − 3)² + 1?','(3, 1).',['real','A fountain\'s arc is a parabola. Where is its peak?'],null)
],
stat:[
 M('Correlation direction','Do they rise together?','Positive or negative','Positive: both up. Negative: one up, the other down. None: no pattern.','Hours of TV vs. test score usually?','Negative.',['real','Make a scatter plot of height vs. shoe size in your family.'],null),
 M('Correlation coefficient','r measures strength.','−1 to 1','Near ±1 strong, near 0 weak.','Which is stronger: r = −0.9 or 0.6?','−0.9.',['think','Can r = 1.2? Why not?'],null),
 M('Correlation ≠ causation','Linked is not caused.','Look for hidden factors','Ice cream sales and drownings rise together because of summer heat.','Why might shoe size correlate with reading level in kids?','Age causes both.',['search','Learn more: search "spurious correlations"','spurious correlations examples'],['discuss','Find a news headline that confuses correlation and causation.']),
 M('Line of best fit','Predict from the trend.','Plug in x','y = 3x + 20: for x = 10, y = 50.','y = 6x + 50 at x = 5?','80.',['app','Fit a line on Desmos with y₁ ~ mx₁ + b.'],null),
 M('Center and spread','Typical value and variety.','Pick the right measure','Mean/standard deviation for symmetric data; median/IQR for skewed or outliers.','House prices with one mansion: mean or median?','Median.',['real','Compare the mean and median of your class\'s commute times.'],null),
 M('Two-way tables','Organize two categories.','Part ÷ correct total','Of 40 students who play sports, 10 play piano → 10/40 = 25%.','30 of 120 students like jazz. Relative frequency?','0.25.',['write','Survey 10 people on two yes/no questions and build a table.'],null)
],
cell:[
 M('Organelles','Each part has a job.','Cell as a city','Nucleus = city hall (DNA), mitochondria = power plant, ribosomes = factories, membrane = gate.','Which organelle makes proteins?','Ribosomes.',['experiment','Build a cell model from food (jello + candy).'],null),
 M('Plant cells','Extra equipment.','Wall, chloroplast, vacuole','Cell wall for support, chloroplasts for photosynthesis, large vacuole stores water.','Why do plants wilt?','The vacuole loses water.',['experiment','Look at onion skin under a microscope.'],null),
 M('Levels of organization','From small to whole.','Cell → organism','Cell → tissue → organ → system → organism.','Heart is which level?','Organ.',['write','Trace a muscle cell up to the whole body.'],null),
 M('Homeostasis','Staying balanced.','Feedback loops','Too hot → sweat. Too cold → shiver. Blood sugar is managed by insulin.','How does the body cool down?','Sweating.',['experiment','Take your pulse before and after jumping jacks.'],null),
 M('Mitosis vs. meiosis','Copying vs. mixing.','Two and four','Mitosis: 2 identical cells (growth). Meiosis: 4 sex cells, half the chromosomes.','Human body cell: 46 chromosomes. Sperm cell?','23.',['khan','Watch: mitosis vs meiosis','mitosis vs meiosis'],null),
 M('Systems working together','The body is a team.','O₂ in, CO₂ out','Lungs load oxygen; the heart and blood carry it to cells and remove CO₂.','Which two systems handle gas exchange?','Respiratory and circulatory.',['discuss','What happens to these systems when you exercise?'],null)
],
mol:[
 M('Four macromolecules','Life\'s building blocks.','Carbs, lipids, proteins, nucleic acids','Carbs: quick energy. Lipids: stored energy, membranes. Proteins: structure, enzymes. Nucleic acids: DNA/RNA.','Which makes up enzymes?','Proteins.',['real','Read a nutrition label and find each macromolecule.'],null),
 M('Enzymes','Biological speed-up.','Shape matters','Enzymes are proteins that speed reactions. Heat or pH can denature them.','Why does a high fever harm the body?','It can denature enzymes.',['experiment','Put fresh vs. boiled pineapple in Jell-O. Which sets?'],null),
 M('Photosynthesis','Making sugar from light.','The equation','CO₂ + H₂O + light → glucose + O₂, in chloroplasts.','Where does photosynthesis happen?','Chloroplasts.',['experiment','Float leaf disks in baking soda water under light.'],null),
 M('Cellular respiration','Releasing energy.','Opposite of photosynthesis','Glucose + O₂ → CO₂ + H₂O + ATP, in mitochondria.','What gas do you exhale from respiration?','CO₂.',['experiment','Blow through a straw into bromothymol blue and watch it change.'],null),
 M('ATP','Energy currency.','Spend and recharge','Cells break ATP to release energy for work, then rebuild it.','Why is ATP called currency?','It\'s spent to pay for cell work.',['think','Compare ATP to a rechargeable battery.'],null)
],
gen:[
 M('Base pairing','DNA\'s alphabet.','A–T, G–C','RNA swaps T for U.','Complement of ATGC?','TACG.',['experiment','Extract DNA from strawberries with soap and salt.'],null),
 M('Protein synthesis','From code to protein.','Transcription → translation','DNA → mRNA in the nucleus; mRNA → protein at the ribosome.','Where does translation happen?','The ribosome.',['khan','Watch: transcription and translation','transcription translation'],null),
 M('Genotype and phenotype','Letters vs. looks.','Dominant hides recessive','Bb looks dominant; bb shows the recessive trait.','Bb with B = brown. Phenotype?','Brown.',['discuss','Can two brown-eyed parents have a blue-eyed child?'],null),
 M('Punnett squares','Predict offspring.','Cross the letters','Bb × Bb → 1 BB : 2 Bb : 1 bb → 3/4 dominant.','Bb × bb: chance of bb?','1/2.',['experiment','Flip two coins as parents\' alleles 20 times.'],null),
 M('Genetic variation','Why siblings differ.','Meiosis + crossing over','Chromosomes swap pieces and sort randomly.','What causes sibling differences?','Crossing over and independent assortment.',['think','Why aren\'t siblings identical (except twins)?'],null),
 M('Mutations','Changes in the code.','Harmful, helpful, silent','Some change the protein, some don\'t. Traits also depend on environment.','Can a mutation have no effect?','Yes, a silent mutation.',['search','Learn more: search "sickle cell mutation"','sickle cell mutation malaria'],null)
],
evo:[
 M('Natural selection','Survival of the fit.','Four ingredients','Variation, inheritance, overproduction, differential survival.','Which isn\'t needed: variation, inheritance, intention?','Intention.',['experiment','Hide colored paper "bugs" on newspaper. Which survive "predators"?'],null),
 M('Populations evolve','Not individuals.','Over generations','Individuals can\'t change genes; survivors pass on traits.','Does a giraffe stretch its neck to evolve?','No, longer-necked giraffes survive and reproduce.',['think','Why is "trying hard" not evolution?'],null),
 M('Evidence for evolution','Many lines agree.','DNA, fossils, anatomy','Similar DNA, fossil sequences, homologous bones, similar embryos.','Human arm and bat wing are?','Homologous structures.',['search','Learn more: search "Tiktaalik fossil"','Tiktaalik fossil'],null),
 M('Speciation','New species form.','Isolation','Barriers like rivers split populations; they change until they can\'t interbreed.','What can split a population?','A mountain, river, or canyon.',['discuss','Darwin\'s finches: why are their beaks different?'],null),
 M('Antibiotic resistance','Evolution in action.','Finish the prescription','Surviving bacteria pass on resistance.','Why finish antibiotics?','To kill resistant survivors.',['real','Ask a pharmacist why antibiotics don\'t treat colds.'],null)
],
eco:[
 M('Energy pyramid','Energy shrinks upward.','10% rule','Each level keeps ~10% of the energy.','1,000 J in plants. Hawks 2 levels up get?','10 J.',['write','Draw a pyramid for a pond ecosystem.'],null),
 M('Carbon cycle','Carbon moves around.','In and out of air','Photosynthesis removes CO₂; respiration and burning add it.','Name one process that adds CO₂.','Burning fuel (or respiration).',['discuss','How do forests affect climate?'],null),
 M('Carrying capacity','Limits on growth.','Resources cap populations','Food, water and space set the max.','What happens if a population passes carrying capacity?','It declines.',['real','Look up deer populations in Massachusetts.'],null),
 M('Species relationships','Who helps whom?','Mutualism, parasitism, commensalism','Bees and flowers both benefit; ticks harm hosts; barnacles ride whales.','Tick on a dog?','Parasitism.',['write','Find one example of each relationship near you.'],null),
 M('Biodiversity','Variety is strength.','Stable ecosystems','More species = more resilience. Invasive species can disrupt.','Name an invasive species in MA.','Green crab, Asian longhorned beetle, etc.',['search','Learn more: search "invasive species Massachusetts"','invasive species Massachusetts'],null)
],
mot:[
 M('Speed and velocity','How fast, and which way.','Scalar vs. vector','Speed = d/t. Velocity adds direction.','100 m in 20 s?','5 m/s.',['experiment','Time yourself walking 10 m.'],null),
 M('Acceleration','Changing velocity.','Δv / t','From 0 to 20 m/s in 4 s → 5 m/s².','From 10 to 30 m/s in 5 s?','4 m/s².',['think','Is turning a corner at constant speed acceleration?'],null),
 M('Position–time graphs','Slope = velocity.','Read the slope','Steeper = faster; flat = stopped.','A flat line means?','Not moving.',['experiment','Walk in front of a motion sensor app to draw graphs.'],null),
 M('Velocity–time graphs','Slope = acceleration.','Area = displacement','Flat line: constant velocity. Rising: speeding up.','Constant 10 m/s for 5 s. Displacement?','50 m.',['write','Sketch a v–t graph for a car at a stoplight.'],null),
 M('Free fall','Gravity accelerates everything equally.','g ≈ 10 m/s²','v = g·t. After 3 s: 30 m/s.','Velocity after 2 s of free fall?','About 20 m/s.',['experiment','Drop a coin and paper together, then crumple the paper.'],null)
],
force:[
 M('Inertia','Objects resist change.','Newton\'s 1st law','Moving objects keep moving; resting ones stay at rest, unless a net force acts.','Why wear seat belts?','Your body keeps moving when the car stops.',['experiment','Pull a tablecloth from under a cup quickly.'],null),
 M('F = ma','Force, mass, acceleration.','Newton\'s 2nd law','More force → more acceleration; more mass → less.','10 N on 2 kg?','5 m/s².',['experiment','Push an empty and a full cart with the same force.'],null),
 M('Action–reaction','Forces come in pairs.','Newton\'s 3rd law','You push the wall; it pushes you back equally.','How does a rocket move?','It pushes gas down; gas pushes it up.',['experiment','Release a balloon and watch it fly.'],null),
 M('Net force','Add them up.','Opposite directions subtract','20 N right, 5 N left → 15 N right.','Balanced forces mean?','No acceleration.',['discuss','Tug of war: when does the rope not move?'],null),
 M('Weight and gravity','Mass vs. weight.','W = mg','A 50 kg person weighs ~500 N. Double distance → ¼ force.','What is your weight on the Moon compared to Earth?','About 1/6.',['search','Learn more: search "weight on other planets"','your weight on other planets'],null)
],
mom:[
 M('Momentum','Mass in motion.','p = mv','A 1,000 kg car at 20 m/s: 20,000 kg·m/s.','2 kg at 3 m/s?','6 kg·m/s.',['think','Which is harder to stop: a truck or a bike at the same speed?'],null),
 M('Conservation of momentum','Total stays the same.','Before = after','In collisions, momentum transfers but isn\'t lost.','Two skaters push apart. Total momentum after?','Zero, same as before.',['experiment','Use Newton\'s cradle or marbles on a ruler track.'],null),
 M('Sticking collisions','Objects join.','m₁v₁ + m₂v₂ = (m₁+m₂)v','2 kg at 6 m/s hits a still 1 kg → v = 4 m/s.','1 kg at 4 m/s hits still 1 kg, sticks?','2 m/s.',['experiment','Roll clay balls into each other.'],null),
 M('Impulse','Stretch the stop.','F × t = Δp','Longer stopping time means smaller force.','Why bend knees when landing?','Longer time, smaller force.',['experiment','Egg drop: design padding to increase stopping time.'],['discuss','How do airbags and helmets use impulse?'])
],
energy:[
 M('KE and PE','Moving and stored energy.','Formulas','KE = ½mv². PE = mgh.','2 kg at 3 m/s. KE?','9 J.',['experiment','Drop a ball from two heights and compare bounces.'],null),
 M('Speed squared','Speed matters most.','Double v → 4× KE','KE grows with the square of speed.','Triple speed → ?× KE','9×.',['discuss','Why are high-speed crashes so much worse?'],null),
 M('Work and power','Force over distance, per time.','W = Fd, P = W/t','10 N over 5 m = 50 J. In 10 s → 5 W.','100 J in 4 s?','25 W.',['experiment','Time yourself climbing stairs and calculate your power.'],null),
 M('Energy conservation','Energy changes form.','PE ↔ KE + heat','A roller coaster trades height for speed; friction makes heat.','Why can\'t a coaster hill exceed the first?','Energy is lost to friction.',['search','Learn more: search "roller coaster energy simulation PhET"','PhET energy skate park'],null)
],
waves:[
 M('Wave equation','Speed, frequency, wavelength.','v = fλ','A 2 Hz wave with 3 m wavelength moves 6 m/s.','f = 5 Hz, λ = 4 m. v?','20 m/s.',['experiment','Make waves on a Slinky; change frequency.'],null),
 M('Mechanical vs. EM','Does it need a medium?','Sound vs. light','Sound needs matter; light travels through space.','Why is space silent?','No medium for sound.',['discuss','How do astronauts talk in space?'],null),
 M('Transverse vs. longitudinal','Wiggle direction.','Perpendicular or parallel','Light: transverse. Sound: longitudinal.','Slinky pushed back and forth?','Longitudinal.',['experiment','Make both wave types on a Slinky.'],null),
 M('EM spectrum','Radio to gamma.','Low to high frequency','Radio, microwave, infrared, visible, UV, X-ray, gamma.','Which has the highest energy?','Gamma.',['search','Learn more: search "NASA electromagnetic spectrum"','NASA tour of the electromagnetic spectrum'],null),
 M('Reflection and refraction','Bounce or bend.','Changing speed bends light','Mirrors reflect; water and lenses refract.','Why does a straw look bent in water?','Refraction.',['experiment','Put a pencil in a glass of water and look from the side.'],null)
],
elec:[
 M('Electric charge','Opposites attract.','Like repel','Positive and negative attract; same charges push apart.','Why does a balloon stick to a wall after rubbing hair?','It gains charge and attracts.',['experiment','Rub a balloon on hair and bend a water stream.'],null),
 M('Ohm\'s law','Voltage, current, resistance.','V = IR','12 V across 4 Ω → 3 A.','9 V, 3 A. Resistance?','3 Ω.',['app','Try the PhET circuit construction kit.'],null),
 M('Series circuits','One path.','Resistances add','One break turns everything off.','Two 5 Ω resistors in series?','10 Ω.',['experiment','Build a battery-bulb series circuit and remove one bulb.'],null),
 M('Parallel circuits','Many paths.','Full voltage each','Homes use parallel so one off doesn\'t kill all.','Why are homes wired in parallel?','Each device works independently with full voltage.',['discuss','What happens to total current as you add branches?'],null),
 M('Electromagnetism','Magnets and current are linked.','Generators and electromagnets','Moving magnets make current; current makes magnetic fields.','How does a generator work?','Spinning magnets near coils create current.',['experiment','Wrap wire around a nail, connect a battery, pick up paper clips.'],null)
],
voc:[
 M('Context clues','Let the sentence teach you.','Four clue types','Definition, example, contrast, cause/effect.','"Unlike her gregarious sister, Mia was quiet." Gregarious?','Outgoing, social.',['write','Find an unknown word in your reading and use clues.'],null),
 M('Greek and Latin roots','Unlock big words.','Learn the roots','bene good, mal bad, chron time, ambi both, verb word.','Meaning of "malevolent"?','Wishing harm.',['app','Make flashcards for 10 roots.'],null),
 M('Tone words','How the author feels.','Precise labels','sarcastic, sincere, nostalgic, critical, admiring, ominous.','"Oh great, another Monday." Tone?','Sarcastic.',['write','Rewrite one sentence in three different tones.'],null),
 M('Figurative language and tone','Comparisons carry feeling.','Connect device to mood','"The fog crept like a thief" builds an ominous tone.','Tone of "her laugh was sunshine"?','Warm, joyful.',['discuss','Find a song lyric metaphor and name its tone.'],null)
],
idea:[
 M('Theme statements','A sentence, not a word.','Topic → message','"Friendship" is a topic. "True friends accept your flaws" is a theme.','Turn "courage" into a theme.','"Courage means acting despite fear."',['write','Write a theme statement for a movie you love.'],null),
 M('Character change','Change reveals theme.','Before and after','Compare the character at the start and end; ask what caused the change.','Scrooge\'s change reveals?','Generosity brings joy.',['discuss','How has a character in your book changed?'],null),
 M('Developing central ideas','Ideas grow.','Beginning, turning point, end','Note how the idea is introduced, challenged and resolved.','Where do turning points often appear?','The climax or a key decision.',['write','Chart a central idea across three parts of a text.'],null),
 M('Objective summary','Just the facts.','No opinions','Cover the whole text briefly without "I think" or judgments.','What doesn\'t belong: "The great story shows..."?','"great" (an opinion).',['write','Summarize an article in 4 objective sentences.'],null)
],
evid:[
 M('Strong inferences','Clues + reasoning.','Supported, not possible','An inference must be backed by text details.','A character slams the door. Inference?','She\'s angry or upset.',['think','What\'s the difference between possible and supported?'],null),
 M('Part A / Part B','Evidence proves the answer.','Match them','Choose B that directly supports A.','How to check Part B?','Ask: does this quote prove my A answer?',['real','Practice with a released MCAS item.'],null),
 M('Direct quotes','Specific beats general.','Quote precisely','Exact words are stronger than vague summaries.','Stronger: "She was sad" or "tears soaked her sleeve"?','The quote.',['write','Replace a vague claim with a quote.'],null),
 M('Meaningful silence','What\'s unsaid matters.','Read between the lines','A character avoiding a question can reveal guilt or pain.','A friend changes the subject when asked about home. Inference?','Something is wrong at home.',['discuss','Why might authors leave things unsaid?'],null)
],
craft:[
 M('Author\'s choices','Every detail has a reason.','Ask why','What effect does this detail have on the reader?','Why describe a storm at a funeral scene?','To mirror grief.',['write','Find one detail and explain its purpose.'],null),
 M('Imagery and mood','Words create feelings.','Sensory language','Dark, cold, creaking words build suspense.','"Sunlight spilled over the meadow." Mood?','Peaceful, hopeful.',['write','Describe your room in a spooky mood, then a cozy one.'],null),
 M('Structure choices','How the story is built.','Flashback, foreshadowing','Structure controls suspense and meaning.','What does foreshadowing do?','Hints at future events, building suspense.',['discuss','Which movie uses a flashback well?'],null),
 M('Analogies','Make ideas concrete.','Compare unfamiliar to familiar','"The heart is a pump."','Why use analogies in arguments?','They make abstract ideas easier to understand.',['write','Create an analogy explaining the internet.'],null)
],
arg:[
 M('Claims and support','The backbone of argument.','Claim → reasons → evidence','A claim is arguable; evidence proves it.','Is "Dogs are animals" a claim?','No, it\'s a fact.',['write','Write an arguable claim about school phones.'],null),
 M('Counterclaims and rebuttals','Face the other side.','Acknowledge, then answer','"Some say..., however..."','Why include a counterclaim?','It shows fairness and strengthens your argument.',['discuss','Debate a school rule, with each side giving a rebuttal.'],null),
 M('Rhetorical appeals','Logos, ethos, pathos.','Logic, credibility, emotion','Data, experts, feelings.','"9 out of 10 dentists agree" uses?','Ethos (and logos).',['real','Analyze one TV ad\'s appeals.'],null),
 M('Logical fallacies','Spot weak reasoning.','Common ones','Bandwagon, false dilemma, ad hominem, hasty generalization.','"Everyone has this phone, so you should." Fallacy?','Bandwagon.',['search','Learn more: search "logical fallacies examples"','logical fallacies for students'],null)
],
gram:[
 M('Semicolons','Join closely related sentences.','Two complete thoughts','"It rained; we stayed in." Both sides must stand alone.','Correct? "Because it rained; we stayed in."','No, the first part isn\'t complete.',['write','Write two sentences joined with a semicolon.'],null),
 M('Colons','Introduce what follows.','After a complete sentence','"Bring three things: water, snacks, a map."','Fix: "We need: eggs and milk."','"We need two things: eggs and milk."',['write','Write a colon sentence introducing a list.'],null),
 M('Parallel structure','Match the forms.','Same pattern','"I like hiking, swimming, and biking," not "to bike."','Fix: "She likes reading, to write, and art."','"reading, writing, and painting."',['write','Write a list sentence with three -ing verbs.'],null),
 M('Misplaced modifiers','Keep describers close.','Place it next to its target','"I saw a dog running in my pajamas" → "In my pajamas, I saw a dog running."','Fix: "She almost drove her kids to school every day."','"She drove her kids to school almost every day."',['discuss','Find funny misplaced modifiers online.'],null),
 M('Neither/nor agreement','The closer subject wins.','Look at the nearer noun','"Neither the coach nor the players ARE ready."','"Either the dogs or the cat (is/are) hungry."','Is.',['think','Why does the closer subject decide?'],null)
]
});
})();

(function(){
function M(t,hk,h,p,q,a,c,w){return {title:t,hook:hk,steps:[{h:h,p:p,try:{q:q,a:a},cue:c}],wrap:w?[w]:[]};}
Object.assign(window.MINI,{
r_rational_numbers_and_fou:[
 M('Adding integers','Signs decide the action.','Same or different','Same signs: add, keep sign. Different: subtract, keep the larger\'s sign.','−7 + 12 − 9 = ?','−4.',['experiment','Walk it on a floor number line.'],null),
 M('Multiplying signs','Negatives pair up.','Count the negatives','Even number of negatives → positive; odd → negative.','(−3)(−4)(−1) = ?','−12.',['think','Why does "the enemy of my enemy is my friend" fit?'],null),
 M('Fraction operations','Each operation has a rule.','Add vs. divide','Add/subtract: common denominators. Divide: multiply by the reciprocal.','2/3 ÷ 4/9 = ?','3/2.',['khan','Watch: fraction operations review','fraction operations'],null),
 M('Percent off','Find what you pay.','Multiply by what remains','15% off → pay 85%: 80 × 0.85 = $68.','$60 shoes, 25% off?','$45.',['real','Calculate a sale price at your favorite store.'],null),
 M('Rates','Per one unit.','Total ÷ time','156 mi ÷ 2.4 h = 65 mph.','210 words in 3.5 min?','60 words per minute.',['experiment','Time your reading and find words per minute.'],null)
],
r_real_numbers_roots_and_e:[
 M('Exponents','Repeated multiplication.','Same base: add','3² × 3⁴ = 3⁶ = 729.','2³ × 2² = ?','2⁵ = 32.',['think','Why can\'t you add exponents for 2³ × 3²?'],null),
 M('Negative exponents','Flip to make positive.','Reciprocal','5⁻² = 1/25.','4⁻¹ = ?','1/4.',['write','Show the pattern 5², 5¹, 5⁰, 5⁻¹.'],null),
 M('Square and cube roots','Undo the power.','Know the perfect ones','√144 = 12; ∛(−125) = −5.','∛64 = ?','4.',['think','Why can a cube root be negative but a square root can\'t?'],null),
 M('Irrational numbers','Never-ending, never-repeating.','Spot them','√2, √30, π are irrational. √49 = 7 is rational.','Is √36 irrational?','No, it equals 6.',['search','Learn more: search "how many digits of pi are known"','digits of pi record'],null),
 M('Estimating roots','Squeeze between squares.','Nearest perfect squares','√70 is between √64 = 8 and √81 = 9, closer to 8.','√40 is between?','6 and 7.',['experiment','Check your estimate with a calculator.'],null),
 M('Scientific notation','Tiny and huge numbers.','a × 10ⁿ, 1 ≤ a < 10','0.000072 = 7.2 × 10⁻⁵.','Write 3,400,000.','3.4 × 10⁶.',['real','Write the distance to the Moon (384,400 km) in scientific notation.'],null)
],
r_expressions_equations_an:[
 M('Distribute and combine','Clean before solving.','Two steps','4(2x − 3) + 5x = 8x − 12 + 5x = 13x − 12.','3(x + 2) − x = ?','2x + 6.',['think','What mistakes happen with the minus sign?'],null),
 M('Special solutions','When x disappears.','True or false','8 = 8: infinitely many. 2 = 5: none.','2x + 3 = 2x + 3?','Infinitely many solutions.',['discuss','What does "no solution" mean in a story?'],null),
 M('Flipping inequalities','Negatives reverse direction.','Divide by negative → flip','−3x > 9 → x < −3.','−x ≤ 4?','x ≥ −4.',['experiment','Test numbers to check the flip.'],null),
 M('Inequality word problems','Limits and budgets.','Fixed + rate × n ≤ limit','$10 + $4 per ride ≤ $30 → n ≤ 5.','$5 + $2n ≤ $25. Max n?','10.',['real','Plan a budget for an arcade trip.'],null)
],
r_linear_relationships_and:[
 M('Slope review','Rise over run.','Between two points','(2, 1) to (6, 9): 8/4 = 2.','(0, 5) to (5, 0)?','−1.',['experiment','Measure stair rise and run at home.'],null),
 M('y = mx + b','Rate and start.','Read the parts','y = 3x + 10: grows 3 per unit from 10.','Phone plan: $20 + $5/GB. Equation?','y = 5x + 20.',['real','Write an equation for your weekly allowance savings.'],null),
 M('Solving systems','Where lines agree.','Crossing point','Use substitution or elimination.','y = x + 1, y = −x + 5?','(2, 3).',['app','Graph both lines on Desmos.'],null),
 M('Parallel = no solution','Lines never meet.','Same slope','y = 2x + 1 and y = 2x − 4 never cross.','How many solutions?','None.',['think','When would two plans never cost the same?'],null)
],
r_functions:[
 M('Function test','Each x gets one y.','Look for repeats','(2, 3) and (2, 5) → not a function.','{(1,1),(2,1),(3,1)} a function?','Yes (different x\'s can share y).',['think','Why are repeated y-values okay?'],null),
 M('Rules from tables','Find slope and start.','Change in y per 1 x','x: 0,1,2; y: 4,7,10 → y = 3x + 4.','x: 0,1,2; y: 10,8,6?','y = −2x + 10.',['write','Make a table from your own rule; trade with a friend.'],null),
 M('Linear vs. nonlinear','Constant or changing rate.','Check differences','y = x²: 0, 1, 4, 9 — differences grow.','Is y = 2x + 1 linear?','Yes.',['app','Graph y = x² and y = 2x on Desmos.'],null),
 M('Comparing rates','Bigger slope = faster.','Find each slope','Plan A: $3/hr; Plan B table: 2h→$8, 4h→$16 = $4/hr.','Which grows faster?','Plan B.',['real','Compare two job pay rates.'],null)
],
r_geometry_and_transformat:[
 M('Translations and reflections','Slide and flip.','Coordinate rules','Translate (x, y) → (x + a, y + b). Reflect over y-axis: (−x, y).','Reflect (3, −2) over the y-axis.','(−3, −2).',['experiment','Trace a shape and flip it over a line.'],null),
 M('Rotations','Turn around the origin.','90° counterclockwise','(x, y) → (−y, x).','Rotate (2, 5) 90° CCW.','(−5, 2).',['experiment','Rotate a paper shape on graph paper with a pin.'],null),
 M('Dilations','Grow or shrink.','Multiply by k','Scale factor 3: (2, 1) → (6, 3).','Dilate (4, 8) by ½.','(2, 4).',['real','Enlarge a photo: what stays the same?'],null),
 M('Congruent vs. similar','Same size or same shape.','Rigid vs. dilation','Slides, flips, turns keep size. Dilations keep shape only.','After a dilation, are figures congruent?','No, similar.',['discuss','Are all squares similar? All rectangles?'],null),
 M('Pythagorean theorem','Right-triangle shortcut.','a² + b² = c²','9² + 12² = 81 + 144 = 225 → c = 15.','Legs 5 and 12. Hypotenuse?','13.',['experiment','Measure a TV diagonal and check with a² + b².'],null),
 M('Angle relationships','Angles follow rules.','180° and parallel lines','Triangle angles sum to 180°. Corresponding angles are equal.','Two angles are 50° and 60°. Third?','70°.',['experiment','Tear the corners off a triangle and line them up.'],null),
 M('Volume formulas','Round solids.','Cylinder, cone, sphere','Cylinder πr²h; cone ⅓ of that; sphere ⁴⁄₃πr³.','Cylinder r = 3, h = 10. Volume (in π)?','90π.',['experiment','Fill a cone with rice and pour into a same-size cylinder. How many times?'],null)
],
r_bivariate_data_and_stati:[
 M('Association','Do variables move together?','Positive or negative','Both rise: positive. One rises, one falls: negative.','Temperature vs. hot cocoa sales?','Negative.',['real','Plot daily temperature vs. your water intake for a week.'],null),
 M('Linear patterns','Points near a line.','Clustered or scattered','Tight around a line = strong linear.','Points spread in a circle?','No association.',['app','Make a scatter plot in Desmos.'],null),
 M('Association ≠ causation','Look for other explanations.','Hidden variables','More firefighters at bigger fires doesn\'t mean they cause damage.','Why do umbrella sales and car crashes correlate?','Rain causes both.',['discuss','Find a misleading headline.'],null),
 M('Predicting with a line','Plug and compute.','Use the equation','y = 6x + 50 at x = 5 → 80.','y = 2x + 3 at x = 10?','23.',['write','Explain why predicting far outside the data is risky.'],null)
],
r_two_way_tables:[
 M('Reading two-way tables','Row or column?','Read the wording','"Of eighth graders" → use the 8th-grade row total.','"Of students who like soccer" uses?','The soccer column total.',['write','Make a two-way table of pets in your class.'],null),
 M('Relative frequency','Part over the right whole.','Choose the total','18 of 60 students → 0.30.','12 of 48?','0.25.',['real','Survey family about two yes/no questions.'],null),
 M('Compare percentages','Groups differ in size.','Use rates, not counts','30 of 100 vs. 20 of 40: 30% vs. 50%.','Which group has more interest?','The group with 50%.',['discuss','Why can raw counts mislead?'],null)
],
r_grammar_and_verbals:[
 M('Gerunds','Verbs acting as nouns.','-ing as a thing','"Swimming improves endurance." Swimming is the subject.','Gerund in "I love baking"?','Baking.',['write','Write a sentence starting with a gerund.'],null),
 M('Participles','Verbs acting as adjectives.','Describe a noun','"Exhausted by the climb, the hikers rested."','Participle in "the broken vase"?','Broken.',['write','Start a sentence with a participial phrase.'],null),
 M('Infinitives','to + verb.','Spot "to"','"She wants to finish."','Infinitive in "We came to help"?','to help.',['write','Write a goal using an infinitive.'],null),
 M('Active vs. passive','Who does the action?','Subject acts or receives','Active: "The storm broke the window." Passive: "The window was broken."','Make active: "The cake was eaten by Sam."','Sam ate the cake.',['think','When might passive voice be useful?'],null),
 M('Verb moods','Statement, command, wish.','Three moods','Indicative: facts. Imperative: commands. Subjunctive: "If I were..."','Mood of "Close the door"?','Imperative.',['write','Write one sentence in each mood.'],null),
 M('Consistency','Stay steady.','Tense and pronouns','Keep one tense; match pronouns: "Students turned in their work."','Fix: "The kids runs and jumped."','The kids ran and jumped.',['write','Edit a paragraph for tense shifts.'],null)
],
r_sentence_structure_and_p:[
 M('Clauses','Stand-alone or not.','Independent vs. dependent','"Although the road was icy" can\'t stand alone.','Independent or dependent: "Because I forgot"?','Dependent.',['write','Turn a dependent clause into a full sentence.'],null),
 M('Sentence types','Simple, compound, complex.','Count clauses','Compound: two independent. Complex: independent + dependent.','"I ran, and she walked." Type?','Compound.',['write','Write one of each type.'],null),
 M('Comma splices','A comma alone can\'t join sentences.','Four fixes','Period, semicolon, comma + conjunction, or subordinate.','Fix: "It\'s late, I\'m tired."','It\'s late; I\'m tired.',['write','Fix a splice four different ways.'],null),
 M('Dangling modifiers','Name the doer.','Who is acting?','"Walking to school, the rain soaked me" → "Walking to school, I got soaked."','Fix: "Running late, the bus left."','Running late, I missed the bus.',['discuss','Why are danglers sometimes funny?'],null),
 M('Nonessential clauses','Extra info gets commas.','Can you remove it?','"My brother, who lives in Boston, is visiting."','Add commas: "Mr. Lee who teaches math is kind."','Mr. Lee, who teaches math, is kind.',['write','Add a nonessential clause to a sentence.'],null),
 M('Possessives and ellipses','Ownership and omission.','Plural possessive; …','students\' projects. Ellipsis marks words left out of a quote.','Plural possessive of "child"?','children\'s.',['write','Shorten a quote with an ellipsis.'],null)
],
r_vocabulary_figurative_la:[
 M('Roots','Word DNA.','Know the core','aud hear, bene good, -ology study, chron time, ambi both.','"Chronology" means?','The order of time.',['app','Make root flashcards.'],null),
 M('Connotation','Words carry feelings.','Positive vs. negative','determined (+) vs. stubborn (−).','Positive word for "cheap"?','Thrifty (or economical).',['write','List three pairs with different connotations.'],null),
 M('Figurative devices','Language beyond literal.','Metaphor, personification, hyperbole','"The wind whispered." "I\'m so hungry I could eat a horse."','"The city never sleeps" is?','Personification.',['write','Write one of each device about your school.'],null),
 M('Irony','The unexpected twist.','Expectation vs. reality','A fire station burns down.','Example of irony?','A traffic cop gets a speeding ticket.',['discuss','Find irony in a story or movie.'],null)
],
r_literary_analysis_and_ev:[
 M('Character change','What changes and why.','Track goals and attitudes','Note the cause of each shift.','What usually causes change?','Conflict or a key event.',['write','Chart a character\'s start, turning point, end.'],null),
 M('Theme','A lesson about life.','Full sentence','"What matters is the people, not the perfect picture."','Theme from a story about a lost race but gained friend?','Friendship matters more than winning.',['discuss','What theme do you see in a recent movie?'],null),
 M('Using details','Specific evidence.','Cite and explain','Quote, then explain HOW it supports your point.','What follows a quote?','Explanation.',['write','Write a quote + explanation pair.'],null),
 M('Symbols and titles','Objects with meaning.','Look for repetition','A lighthouse light might symbolize hope.','What might a storm symbolize?','Conflict or turmoil.',['discuss','Why did the author choose this title?'],null)
],
r_informational_reading_an:[
 M('Central idea','The big point plus support.','Find the core','Ask: what is the author mainly saying?','Where are central ideas often stated?','Introduction or conclusion.',['write','Write a central idea for a news article.'],null),
 M('Claims and evidence','What does each author argue?','Claim, evidence, counter','Identify each part.','What\'s a counterargument?','The opposing view the author addresses.',['real','Read an opinion piece and label its parts.'],null),
 M('Comparing texts','Agreement and difference.','Side by side','Use a Venn diagram for two authors.','What goes in the middle?','Points both agree on.',['write','Compare two articles on the same topic.'],null),
 M('Evaluating evidence','Is it enough and relevant?','Relevant and sufficient','Is the evidence on topic, and is there enough?','One anecdote proving a big claim?','Insufficient.',['discuss','What makes evidence convincing?'],null)
],
r_argumentative_writing:[
 M('Argument intro','Context, then claim.','Arguable thesis','Give background, then a clear position.','Arguable: "Schools should ban phones" or "Phones exist"?','The first.',['write','Write an intro on a school policy.'],null),
 M('Body paragraphs','Reason + evidence + reasoning.','Explain the link','Each paragraph proves one reason.','What\'s missing in "Phones distract. Fact."?','Evidence and reasoning.',['write','Write one full body paragraph.'],null),
 M('Counterclaim and rebuttal','Answer the other side.','Acknowledge and respond','"Some argue..., but..."','Why include it?','It shows strength and fairness.',['discuss','Debate a topic with a partner.'],null),
 M('Strong conclusions','Why it matters.','Significance','End with impact or a call to action.','Weak ending to avoid?','Just repeating the thesis word for word.',['write','Write a conclusion with a call to action.'],null)
],
r_informative_writing:[
 M('Introducing topics','Preview the points.','Roadmap','State the topic and list main points.','What does a preview do?','Tells readers what\'s coming.',['write','Write an intro with a preview.'],null),
 M('Organization','Choose a structure.','Cause/effect, compare, categories','Pick what fits the topic.','Best structure for "dogs vs. cats"?','Compare/contrast.',['write','Outline an essay with one structure.'],null),
 M('Evidence types','Facts, definitions, quotes, examples.','Mix them','Variety makes writing stronger.','What\'s a definition?','Explaining what a term means.',['search','Learn more: research a fact for your essay','reliable sources for students'],null),
 M('Formal tone and conclusion','Sound professional.','Avoid slang; sum up','End with why the topic matters.','Formal: "super cool" or "remarkable"?','Remarkable.',['write','Rewrite an informal paragraph formally.'],null)
],
r_narrative_writing:[
 M('Hooks and POV','Pull readers in.','Choose a narrator','Start with action, dialogue or mystery.','First person uses?','"I."',['write','Write an opening line in first person.'],null),
 M('Tension','Build to a turning point.','Raise the stakes','Add obstacles and time pressure.','How do you build tension?','Add obstacles or a ticking clock.',['write','Add a complication to a story.'],null),
 M('Show, don\'t tell','Let readers see it.','Actions and senses','"Her hands shook" instead of "she was nervous."','Show "He was tired."','"He yawned and his eyelids drooped."',['write','Rewrite three "telling" sentences.'],null),
 M('Endings','Reflect or resolve.','Change and meaning','Show what the character learned.','What makes a strong ending?','Resolution plus reflection.',['discuss','Which ending stayed with you?'],null)
],
r_text_based_literary_anal:[
 M('Thesis statements','Arguable claims about literature.','Not a summary','"The lighthouse symbolizes hope in a dark world."','Is "The story is about a boy" a thesis?','No, it\'s a summary.',['write','Write a thesis about a book.'],null),
 M('Integrating quotes','Introduce, quote, explain.','Sandwich','Set up, quote, then analyze.','What comes after the quote?','Explanation.',['write','Write a quote sandwich.'],null),
 M('Paragraph structure','Topic, evidence, analysis.','TEA','Every paragraph proves part of the thesis.','What does T stand for?','Topic sentence.',['write','Write one TEA paragraph.'],null),
 M('Analysis vs. summary','How and why, not what.','Dig deeper','Explain the effect and meaning.','"Jo runs away" — analysis or summary?','Summary.',['think','Turn a summary sentence into analysis.'],null)
],
r_revision_and_editing:[
 M('Revise then edit','Big picture first.','Ideas, then errors','Fix structure before commas.','Is fixing spelling revising or editing?','Editing.',['write','Revise a paragraph\'s order before editing.'],null),
 M('Cut wordiness','Say more with less.','Trim','"Due to the fact that" → "because."','Shorten "at this point in time."','Now.',['write','Cut 10 words from a paragraph.'],null),
 M('Consistency checks','Tense, pronouns, parallelism.','Scan for shifts','Keep everything matching.','Fix: "She runs and jumped."','She ran and jumped.',['write','Edit a paragraph for consistency.'],null),
 M('Read aloud','Your ears catch errors.','Hear it','Stumbles point to problems.','Why read aloud?','To catch awkward phrasing and mistakes.',['experiment','Read your essay aloud and mark stumbles.'],null)
],
r_matter_and_chemical_reac:[
 M('Atoms and molecules','Everything\'s building blocks.','Atoms bond','H₂O is two hydrogens and one oxygen.','How many atoms in CO₂?','3.',['experiment','Build molecules with marshmallows and toothpicks.'],null),
 M('Physical vs. chemical','Same stuff or new stuff?','Signs of change','Gas, color change, heat, precipitate = chemical.','Melting ice?','Physical.',['experiment','Baking soda + vinegar: list signs of change.'],null),
 M('Reactions rearrange','Atoms aren\'t created.','Reactants → products','Atoms rearrange into new substances.','Are atoms destroyed in burning?','No, rearranged.',['think','Where do the atoms of a burned log go?'],null),
 M('Heat and particles','Energy speeds particles.','Solid → liquid → gas','Heating makes particles move faster.','Why do gases expand when heated?','Particles move faster and spread out.',['experiment','Put a balloon over a bottle in hot water.'],null)
],
r_conservation_of_mass:[
 M('Atoms aren\'t lost','Mass stays the same.','Rearrangement','Mass before = mass after.','10 g + 5 g react. Total after?','15 g.',['experiment','Mix vinegar and baking soda in a sealed bag on a scale.'],null),
 M('Escaping gas','Open containers lose mass.','Gas leaves','Measured mass drops when gas escapes.','Why does an open reaction weigh less?','Gas escaped.',['experiment','Repeat the bag experiment open vs. closed.'],null),
 M('Finding missing mass','Subtract.','Before − after','100 g before, 92 g after → 8 g gas.','50 g before, 46 g after?','4 g.',['write','Write a lab conclusion about missing mass.'],null)
],
r_forces_motion_energy_and:[
 M('Net force','Unbalanced forces accelerate.','F = ma','Balanced forces: no change.','20 N on 4 kg?','5 m/s².',['experiment','Push a cart with different forces.'],null),
 M('Kinetic and potential','Motion and position.','Depends on mass, speed, height','Faster = more KE; higher = more PE.','Where is a swing\'s PE greatest?','At its highest point.',['experiment','Watch a pendulum swing.'],null),
 M('Energy transfer','Never lost.','Changes form','Electrical → light + heat in a bulb.','Energy in a battery?','Chemical.',['discuss','Trace energy from the Sun to your lunch.'],null),
 M('Waves carry energy','Amplitude and frequency.','Bigger = more energy','Amplitude = energy; frequency = pitch or color.','Higher frequency sound?','Higher pitch.',['experiment','Pluck rubber bands of different tightness.'],null)
],
r_interpreting_motion_data:[
 M('Speed','Distance over time.','d ÷ t','200 m in 40 s = 5 m/s.','90 km in 1.5 h?','60 km/h.',['experiment','Time a toy car over 2 m.'],null),
 M('Constant speed','A straight line.','Equal steps','Equal distance each second makes a straight d–t line.','Curved line means?','Changing speed.',['write','Sketch a d–t graph of your walk to school.'],null),
 M('Steeper = faster','Read slope.','Compare lines','The steeper line moves faster.','Which is faster: slope 3 or 5?','5.',['experiment','Race two toy cars and graph both.'],null)
],
r_cells_heredity_and_evolu:[
 M('Cells','Life\'s smallest unit.','Parts and jobs','All living things are cells; organelles have roles.','What controls what enters a cell?','Cell membrane.',['experiment','Look at cheek cells under a microscope.'],null),
 M('Genes and alleles','Traits from parents.','One from each','Offspring get one allele per gene from each parent.','How many alleles from mom per gene?','One.',['discuss','Which traits do you share with relatives?'],null),
 M('Mutations and selection','Variety fuels evolution.','Helpful traits spread','Mutations create variation; selection favors helpful ones.','Do all mutations help?','No, most are neutral or harmful.',['search','Learn more: search "peppered moth evolution"','peppered moth evolution'],null),
 M('Reproduction types','Sexual vs. asexual.','Variety vs. copies','Sexual: variety. Asexual: identical copies.','Bacteria splitting?','Asexual.',['discuss','Why might variety help a species survive?'],null)
],
r_heredity_and_probability:[
 M('Dominant and recessive','One hides the other.','Capital vs. lowercase','T hides t.','Tt shows which trait?','Dominant.',['think','Can a recessive trait skip generations?'],null),
 M('Monohybrid cross','Tt × Tt.','3:1','TT, Tt, Tt, tt → 3/4 dominant.','Chance of tt?','1/4.',['experiment','Use coins for alleles and record 40 crosses.'],null),
 M('Genotype vs. phenotype','Code vs. look.','Letters vs. traits','Tt is the genotype; tall is the phenotype.','TT and Tt: same phenotype?','Yes.',['write','Make a chart of genotypes and phenotypes.'],null),
 M('Probability boxes','Each box = 25%.','Count boxes','2 of 4 boxes Tt → 50%.','3 boxes dominant → ?%','75%.',['think','Does 25% mean exactly 1 in every 4 kids?'],null)
],
r_ecosystems_and_energy_tr:[
 M('Food web arrows','Energy flows to the eater.','Arrow direction','Grass → rabbit means energy goes to the rabbit.','Arrow from mouse to owl means?','The owl eats the mouse.',['write','Draw a food web for a forest.'],null),
 M('Trophic levels','Who eats whom.','Producers up to top predators','Algae → zooplankton → fish → seal.','Algae are?','Producers.',['search','Learn more: search "Gulf of Maine food web"','Gulf of Maine food web'],null),
 M('10% rule','Energy thins out.','Each level ~10%','10,000 J → 1,000 → 100 → 10.','Why few top predators?','Little energy reaches the top.',['think','Why is eating plants more energy-efficient?'],null),
 M('Removing species','Ripple effects.','Connected webs','Losing wolves can boom deer populations.','What if bees disappear?','Many plants can\'t pollinate.',['search','Learn more: search "Yellowstone wolves trophic cascade"','Yellowstone wolves trophic cascade'],null)
],
r_earth_and_space_systems:[
 M('Plate tectonics','Moving Earth.','Boundaries cause events','Plates collide, separate or slide → earthquakes, volcanoes, mountains.','What forms the Himalayas?','Colliding plates.',['experiment','Push two stacks of towels together to model mountains.'],null),
 M('Rock cycle','Rocks transform.','Three types','Igneous (cooled magma), sedimentary (layers), metamorphic (heat and pressure).','Marble is?','Metamorphic.',['experiment','Make "sedimentary rock" with layered crayon shavings.'],null),
 M('Seasons','Tilt, not distance.','23.5° tilt','Direct sunlight in summer, slanted in winter.','Why is it summer in Australia in December?','The Southern Hemisphere tilts toward the Sun.',['experiment','Shine a flashlight straight and slanted on paper.'],null),
 M('Weather vs. climate','Short vs. long term.','Days vs. decades','Weather: today. Climate: 30-year patterns.','"Boston is snowy in winter" is?','Climate.',['real','Compare today\'s weather to Boston\'s average.'],null),
 M('Gravity and orbits','Pulled into paths.','Gravity + motion','Gravity keeps planets orbiting the Sun.','What keeps the Moon in orbit?','Earth\'s gravity.',['experiment','Swing a ball on a string; let go and watch.'],null)
],
r_engineering_and_scientif:[
 M('Variables','What you change and measure.','IV, DV, controls','IV: changed. DV: measured. Controls: same.','Testing fertilizer on growth: DV?','Plant growth.',['experiment','Design a paper airplane test with one IV.'],null),
 M('Trials and controls','Compare and repeat.','Control group','A control gets no treatment for comparison.','Why have a control group?','To compare results fairly.',['write','Plan an experiment with a control.'],null),
 M('Criteria and constraints','Goals and limits.','Success vs. limits','Criteria: hold 1 kg. Constraints: $5, 1 hour.','Cost limit is a?','Constraint.',['experiment','Build a bridge from 20 popsicle sticks to hold weight.'],null),
 M('Iterate','Test, analyze, redesign.','Improve each round','Use data to make the next version better.','Why redesign?','To improve based on test results.',['experiment','Egg drop: redesign after each trial.'],null)
],
r_foundations_of_american_:[
 M('Declaration of Independence','Natural rights.','Consent of the governed','Government gets power from the people.','Three natural rights named?','Life, liberty, pursuit of happiness.',['search','Learn more: read the Declaration at the National Archives','National Archives Declaration of Independence transcript'],null),
 M('Articles of Confederation','A weak first try.','No power to tax','Too weak, replaced by the Constitution in 1787.','Main weakness?','Congress couldn\'t tax.',['discuss','Why might people fear a strong government in 1781?'],null),
 M('Influences','Ideas from the past.','Magna Carta, Locke, Montesquieu','The MA Constitution of 1780 (John Adams) was a model.','Who proposed separation of powers?','Montesquieu.',['real','Visit or read about the Massachusetts State House.'],null),
 M('Compromises','Trade-offs to unite.','Great and Three-Fifths','Great Compromise created House + Senate. Three-Fifths was an unjust deal over slavery.','What did the Great Compromise create?','A two-house Congress.',['discuss','Why was the Three-Fifths Compromise unjust?'],null)
],
r_federal_government_and_c:[
 M('Three branches','Make, enforce, interpret.','Roles','Congress, President, courts.','Who interprets laws?','Courts.',['write','Diagram the branches.'],null),
 M('Checks','Branches limit each other.','Five checks','Veto, override, judicial review, confirmation, impeachment.','Who confirms judges?','The Senate.',['discuss','Which check is most important?'],null),
 M('Federalism','Shared power.','National vs. state','National: money, military. State: schools, licenses.','Who issues driver\'s licenses?','States.',['real','Find one federal and one state service you use.'],null),
 M('Core principles','How democracy holds together.','Three ideas','Popular sovereignty, limited government, rule of law.','Rule of law means?','Everyone, even leaders, must follow laws.',['discuss','Give an example of rule of law in the news.'],null)
],
r_constitutional_rights_an:[
 M('Bill of Rights','Key protections.','1st, 4th, 5th, 6th','Speech; no unreasonable searches; rights of the accused.','Which protects against searches?','4th.',['discuss','Which right affects students most?'],null),
 M('Later amendments','Expanding rights.','13, 14, 15, 19, 26','Ended slavery, equal protection, voting rights, voting age 18.','Which gave women the vote?','19th.',['write','Timeline the voting amendments.'],null),
 M('Limits on rights','Rights can conflict.','Safety and others\' rights','You can\'t falsely shout "fire" in a crowded theater.','Why can schools limit some speech?','To prevent disruption or harm.',['discuss','Where should limits on speech be?'],null),
 M('Key cases','Courts shape rights.','Tinker and Brown','Tinker: students keep free speech. Brown: school segregation unconstitutional.','What did Brown v. Board decide?','Segregated schools are unconstitutional.',['search','Learn more: search "Tinker v. Des Moines armbands"','Tinker v Des Moines'],null)
],
r_massachusetts_state_and_:[
 M('State government','Massachusetts structure.','Three branches','Governor; General Court (House + Senate); Supreme Judicial Court.','MA legislature is called?','The General Court.',['real','Look up your state representative.'],null),
 M('Oldest constitution','MA leads the way.','1780','The oldest written constitution still in use.','Who drafted it?','John Adams.',['search','Learn more: search "Massachusetts Constitution 1780"','Massachusetts Constitution 1780'],null),
 M('Local government','Towns and cities.','Town meetings vs. mayors','Towns: town meeting and select board. Cities: mayor and council.','Plymouth uses?','Town meeting and a select board.',['real','Find the next Plymouth town meeting date.'],null),
 M('Local services','Government nearby.','Schools, police, roads, libraries','Local taxes fund them.','Who runs public libraries?','Local government.',['discuss','Which local service do you use most?'],null)
],
r_civic_participation_and_:[
 M('Ways to participate','Democracy is active.','Many options','Vote, contact officials, comment, volunteer, protest peacefully.','One way to participate before 18?','Volunteer or contact officials.',['real','Write a letter to a local official about an issue.'],null),
 M('Media literacy','Question what you read.','Source, date, evidence, purpose','Watch for bias and missing information.','Red flag in a news post?','No source or date.',['write','Fact-check one social media post.'],null),
 M('Fact vs. opinion','Provable or believed.','Primary vs. secondary','Fact can be checked; opinion is a view. Primary = firsthand.','A diary from 1776 is?','A primary source.',['discuss','Sort headlines into fact or opinion.'],null),
 M('Lateral reading','Check elsewhere.','Leave the page','Open new tabs to see what others say about a source.','Why read laterally?','To verify reliability.',['search','Learn more: search "lateral reading Stanford"','lateral reading civic online reasoning'],null)
],
r_source_evaluation_and_ci:[
 M('Who and why','Question every source.','Author, purpose, evidence','Ask who made it, why, and what it\'s based on.','Why check the author?','To judge expertise and bias.',['write','Evaluate a website with these three questions.'],null),
 M('Reliability limits','Even good sources have gaps.','Official vs. advocacy','Budgets are reliable but incomplete; advocacy is passionate but may be narrow.','What\'s a risk of advocacy data?','Limited samples or bias.',['discuss','Compare a town report and an advocacy flyer.'],null),
 M('Strong decisions','Weigh it all.','Cost, need, evidence','Admit what is unknown.','What makes a decision stronger?','Considering cost, need and evidence honestly.',['discuss','Should your town build a new park? Weigh the factors.'],null),
 M('More information','Know what\'s missing.','Suggest more data','A town-wide survey could help.','What would help decide a new library?','A survey of residents\' needs.',['write','List data you\'d want before a big decision.'],null)
],
r_adv_algebra_i_exte:[
 M('Algebra I core','The big three.','Quadratics, exponentials, systems','These connect much of high school math.','Name the three cores.','Quadratics, exponential functions, systems.',['khan','Explore: Khan Academy Algebra 1','Algebra 1 Khan Academy'],null)
],
r_adv_high_school_sc:[
 M('High school science MCAS','Biology or Physics.','9th grade test','MA students take Biology or Introductory Physics, often in 9th grade.','Which tests are options?','Biology or Introductory Physics.',['search','Learn more: search "MCAS high school science released items"','MCAS high school biology released items'],null)
]
});
})();

// ---- Specific Crash Course video pages (thecrashcourse.com only) ----
(function(){
var B='https://thecrashcourse.com/courses/';
var CC={
 stat:['correlation-doesnt-equal-causation-crash-course-statistics-8','regression-crash-course-statistics-32','correlation-doesnt-equal-causation-crash-course-statistics-8','regression-crash-course-statistics-32','measures-of-spread-crash-course-statistics-4','probability-part-1-rules-and-patterns-crash-course-statistics-13'],
 cell:['eukaryopolis-the-city-of-animal-cells-crash-course-biology-4','plant-cells-crash-course-biology-6','how-life-is-organized-crash-course-biology-4','what-really-happens-when-you-step-on-a-lego-nervous-endocrine-systems-crash-course-biology-46','mitosis-and-the-cell-cycle-crash-course-biology-29','circulatory-respiratory-systems-crashcourse-biology-27'],
 mol:['biological-molecules-you-are-what-you-eat-crash-course-biology-3','how-do-we-get-energy-chemical-reactions-crash-course-biology-26','photosynthesis-the-original-solar-power-crash-course-biology-28','how-do-cells-get-their-energy-electron-transport-chain-crash-course-biology-27','atp-respiration-crash-course-biology-7'],
 gen:['our-instruction-manual-for-existing-dna-structure-replication-crash-course-biology-33','how-rna-gets-translated-into-protein-power-crash-course-biology-35','why-your-cat-looks-like-that-genetics-crash-course-biology-31','heredity-crash-course-biology-9','why-are-all-humans-unique-meiosis-crash-course-biology-30','is-drinking-milk-a-superpower-genetic-mutations-crash-course-biology-37'],
 evo:['natural-selection-crash-course-biology-14','population-genetics-when-darwin-met-mendel-crash-course-biology-18','what-a-weirdly-long-giraffe-nerve-can-teach-us-about-evolution-crash-course-biology-11','where-do-species-come-from-speciation-crash-course-biology-15','natural-selection-crash-course-biology-14'],
 eco:['ecosystem-ecology-links-in-the-chain-crash-course-ecology-7','the-hydrologic-and-carbon-cycles-always-recycle-crash-course-ecology-8','population-ecology-crash-course-biology-7','community-ecology-crash-course-biology-6','conservation-biology-crash-course-biology-10'],
 mot:['motion-in-a-straight-line-crash-course-physics-1','motion-in-a-straight-line-crash-course-physics-1','derivatives-crash-course-physics-2','integrals-crash-course-physics-3','motion-in-a-straight-line-crash-course-physics-1'],
 force:['newtons-laws-crash-course-physics-5','newtons-laws-crash-course-physics-5','newtons-laws-crash-course-physics-5','friction-crash-course-physics-6','newtonian-gravity-crash-course-physics-8'],
 mom:['collisions-crash-course-physics-10','collisions-crash-course-physics-10','collisions-crash-course-physics-10','collisions-crash-course-physics-10'],
 energy:['work-energy-and-power-crash-course-physics-9','work-energy-and-power-crash-course-physics-9','work-energy-and-power-crash-course-physics-9','work-energy-and-power-crash-course-physics-9'],
 waves:['traveling-waves-crash-course-physics-17','sound-crash-course-physics-18','traveling-waves-crash-course-physics-17','light-is-waves-crash-course-physics-39','geometric-optics-crash-course-physics-38'],
 elec:['electric-charge-crash-course-physics-25','electric-current-crash-course-physics-28','circuit-analysis-crash-course-physics-30','circuit-analysis-crash-course-physics-30','induction-an-introduction-crash-course-physics-34'],
 r_bivariate_data_and_stati:['correlation-doesnt-equal-causation-crash-course-statistics-8','regression-crash-course-statistics-32','correlation-doesnt-equal-causation-crash-course-statistics-8','regression-crash-course-statistics-32'],
 r_two_way_tables:['probability-part-1-rules-and-patterns-crash-course-statistics-13','probability-part-1-rules-and-patterns-crash-course-statistics-13','probability-part-1-rules-and-patterns-crash-course-statistics-13'],
 r_matter_and_chemical_reac:['the-creation-of-chemistry-the-fundamental-laws-crash-course-chemistry-3','precipitation-reactions-crash-course-chemistry-9','stoichiometry-chemistry-for-massive-creatures-crash-course-chemistry-6','kinetic-theory-and-phase-changes-crash-course-physics-21'],
 r_conservation_of_mass:['the-creation-of-chemistry-the-fundamental-laws-crash-course-chemistry-3','the-creation-of-chemistry-the-fundamental-laws-crash-course-chemistry-3','stoichiometry-chemistry-for-massive-creatures-crash-course-chemistry-6'],
 r_forces_motion_energy_and:['newtons-laws-crash-course-physics-5','work-energy-and-power-crash-course-physics-9','work-energy-and-power-crash-course-physics-9','traveling-waves-crash-course-physics-17'],
 r_interpreting_motion_data:['motion-in-a-straight-line-crash-course-physics-1','motion-in-a-straight-line-crash-course-physics-1','motion-in-a-straight-line-crash-course-physics-1'],
 r_cells_heredity_and_evolu:['eukaryopolis-the-city-of-animal-cells-crash-course-biology-4','heredity-crash-course-biology-9','natural-selection-crash-course-biology-14','how-animals-do-it-sexual-asexual-reproduction-crash-course-biology-47'],
 r_heredity_and_probability:['heredity-crash-course-biology-9','heredity-crash-course-biology-9','why-your-cat-looks-like-that-genetics-crash-course-biology-31','heredity-crash-course-biology-9'],
 r_ecosystems_and_energy_tr:['ecosystem-ecology-links-in-the-chain-crash-course-ecology-7','ecosystem-ecology-links-in-the-chain-crash-course-ecology-7','ecosystem-ecology-links-in-the-chain-crash-course-ecology-7','community-ecology-ii-predators-crash-course-ecology-5'],
 r_earth_and_space_systems:[null,null,null,'what-is-climate-change-crash-course-biology-8','newtonian-gravity-crash-course-physics-8'],
 r_engineering_and_scientif:['controlled-experiments-crash-course-statistics-9','controlled-experiments-crash-course-statistics-9','the-scientific-method-crash-course-biology-2','the-scientific-method-crash-course-biology-2']
};
for (var s in CC) (window.MINI[s]||[]).forEach(function(m,i){ var slug=CC[s][i]; if(!slug) return;
  var name=slug.replace(/-crash-?course-.*$/,'').replace(/-/g,' ');
  m.wrap=(m.wrap||[]).concat([['cc','Watch the Crash Course video: '+name.charAt(0).toUpperCase()+name.slice(1)+'.', B+slug+'/']]); });
})();
