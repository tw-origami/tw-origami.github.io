// Grade 9 MCAS-style practice bank. Original items modeled on MA high school standards:
// Algebra I (Grade 10 MCAS / Algebra I), HS Biology (HS.LS), HS Introductory Physics (HS.PS), Grades 9–10 ELA.
window.BANK = {
  key: 'g9', title: 'Grade 9 Test Prep', emoji: '🎓', placementSize: 'About 35',
  blurb: 'Practice for high school MCAS: Algebra I, Biology, Introductory Physics and grade 9–10 reading. Start with the placement check to see where you stand.',
  sections: [
    { id:'alg', name:'Algebra I', emoji:'📈', skills:{
      lin:'Linear equations & inequalities', func:'Functions & graphs', slope:'Slope & linear models',
      sys:'Systems of equations', exp:'Exponents & exponential models', quad:'Polynomials & quadratics', stat:'Data & statistics' } },
    { id:'bio', name:'Biology', emoji:'🧬', skills:{
      cell:'Cells & body systems', mol:'Molecules, photosynthesis & respiration', gen:'DNA & heredity',
      evo:'Evolution', eco:'Ecology' } },
    { id:'phys', name:'Introductory Physics', emoji:'⚡', skills:{
      mot:'Motion & graphs', force:'Forces & Newton\'s laws', mom:'Momentum & collisions',
      energy:'Energy & power', waves:'Waves & light', elec:'Electricity & magnetism' } },
    { id:'ela', name:'Reading & Language', emoji:'📚', skills:{
      voc:'Word meaning & tone', idea:'Central idea & theme', evid:'Evidence & inference',
      craft:'Structure & author\'s craft', arg:'Argument & rhetoric', gram:'Grammar & usage' } }
  ],
  items: [
  // ===== ALGEBRA I =====
  { s:'lin', t:'num', q:'Solve for x: 5x − 7 = 3x + 9', a:'8', e:'Subtract 3x from both sides: 2x − 7 = 9. Then 2x = 16, so x = 8.' },
  { s:'lin', t:'num', q:'Solve for x: 3(x − 4) = 2x + 5', a:'17', e:'Distribute: 3x − 12 = 2x + 5. Then x = 17.' },
  { s:'lin', t:'num', q:'Solve for x: x/3 + 2 = 7', a:'15', e:'x/3 = 5, so x = 15.' },
  { s:'lin', t:'mc', q:'Solve the inequality: −2x + 5 > 11', c:['x < −3','x > −3','x < 3','x > 3'], a:0, e:'−2x > 6. Dividing by a negative flips the sign, so x < −3.' },
  { s:'lin', t:'mc', q:'Solve A = ½bh for h.', c:['h = 2A / b','h = A / 2b','h = 2Ab','h = A − ½b'], a:0, e:'Multiply both sides by 2 to get 2A = bh, then divide by b.' },
  { s:'lin', t:'mc', q:'A phone plan costs $25 per month plus $0.10 per text. Kim\'s bill was $32.50. Which equation finds t, the number of texts?', c:['25 + 0.10t = 32.50','0.10 + 25t = 32.50','25t = 32.50','25 − 0.10t = 32.50'], a:0, e:'Fixed cost plus the cost per text times t equals the total. (t = 75 texts.)' },
  { s:'lin', t:'mc', q:'Which value of x makes 4x − 3 ≤ 13 FALSE?', c:['5','4','0','−2'], a:0, e:'4x ≤ 16 means x ≤ 4. Since 5 > 4, x = 5 makes it false.' },

  { s:'func', t:'num', q:'If f(x) = 2x² − 3x + 1, what is f(3)?', a:'10', e:'2(9) − 9 + 1 = 18 − 9 + 1 = 10.' },
  { s:'func', t:'mc', q:'Which set of ordered pairs is NOT a function?', c:['(1, 2), (1, 5), (2, 3)','(1, 2), (2, 2), (3, 2)','(0, 4), (1, 5), (2, 6)','(−1, 3), (0, 3), (1, 7)'], a:0, e:'In a function each input has exactly one output. Here x = 1 has two outputs.' },
  { s:'func', t:'mc', q:'What is the domain of the function that gives the cost C(n) = 3n of buying n tickets?', c:['Whole numbers 0, 1, 2, 3, ...','All real numbers','Negative numbers only','Multiples of 3'], a:0, e:'You can\'t buy a negative or fractional number of tickets.' },
  { s:'func', t:'mc', q:'The graph of y = x² is shifted up 4 units. What is the new equation?', c:['y = x² + 4','y = (x + 4)²','y = (x − 4)²','y = 4x²'], a:0, e:'Adding outside the square shifts the graph up.' },
  { s:'func', t:'mc', q:'A ball\'s height is h(t) = −16t² + 64t. What does h(2) = 64 mean?', c:['After 2 seconds the ball is 64 feet high.','After 64 seconds the ball is 2 feet high.','The ball travels 2 feet per second.','The ball lands after 64 seconds.'], a:0, e:'The input t is time, and the output h is height.' },
  { s:'func', t:'mc', q:'Over which interval is f(x) = (x − 2)² decreasing?', c:['x < 2','x > 2','all x','x > 0'], a:0, e:'The vertex is at x = 2. To the left of the vertex, the parabola goes down.' },

  { s:'slope', t:'num', q:'What is the slope of the line through (2, 5) and (6, 13)?', a:'2', e:'(13 − 5) / (6 − 2) = 8/4 = 2.' },
  { s:'slope', t:'mc', q:'Which equation has slope −3 and y-intercept 4?', c:['y = −3x + 4','y = 4x − 3','y = 3x − 4','y = −4x + 3'], a:0, e:'In slope-intercept form, y = mx + b, m is the slope and b is the y-intercept.' },
  { s:'slope', t:'mc', q:'A plant is 6 cm tall and grows 1.5 cm per week. In h = 1.5w + 6, what does 1.5 represent?', c:['The growth per week','The starting height','The number of weeks','The final height'], a:0, e:'The slope is the rate of change: cm per week.' },
  { s:'slope', t:'mc', q:'Which line is parallel to y = 2x − 7?', c:['y = 2x + 3','y = −2x − 7','y = ½x − 7','y = −½x + 3'], a:0, e:'Parallel lines have equal slopes.' },
  { s:'slope', t:'mc', q:'What is the equation of the line through (0, −2) with slope 5?', c:['y = 5x − 2','y = −2x + 5','y = 5x + 2','y = 2x − 5'], a:0, e:'The point (0, −2) is the y-intercept, so b = −2.' },
  { s:'slope', t:'num', q:'Find the x-intercept of 3x + 4y = 24.', a:'8', e:'Set y = 0: 3x = 24, so x = 8.' },

  { s:'sys', t:'mc', q:'Solve the system:\ny = 2x + 1\ny = −x + 7', c:['(2, 5)','(5, 2)','(1, 3)','(3, 4)'], a:0, e:'2x + 1 = −x + 7, so 3x = 6 and x = 2. Then y = 5.' },
  { s:'sys', t:'mc', q:'Solve the system:\nx + y = 10\nx − y = 4', c:['(7, 3)','(3, 7)','(6, 4)','(5, 5)'], a:0, e:'Add the equations: 2x = 14, so x = 7 and y = 3.' },
  { s:'sys', t:'mc', q:'Adult tickets cost $8 and student tickets cost $5. A group bought 12 tickets for $75. How many adult tickets did they buy?', c:['5','7','4','6'], a:0, e:'a + s = 12 and 8a + 5s = 75. Substitute s = 12 − a: 8a + 60 − 5a = 75, so 3a = 15 and a = 5.' },
  { s:'sys', t:'mc', q:'How many solutions does this system have?\ny = 3x + 2\ny = 3x − 5', c:['None','One','Two','Infinitely many'], a:0, e:'The lines have the same slope but different intercepts, so they are parallel and never meet.' },
  { s:'sys', t:'mc', q:'The graphs of two linear equations cross at (−1, 4). What does this tell you?', c:['x = −1, y = 4 makes both equations true','Neither equation has a solution','The slopes are equal','The y-intercepts are −1 and 4'], a:0, e:'The intersection point is the solution to the system.' },

  { s:'exp', t:'mc', q:'Simplify: x³ · x⁵', c:['x⁸','x¹⁵','2x⁸','x²'], a:0, e:'When you multiply powers with the same base, add the exponents.' },
  { s:'exp', t:'mc', q:'Simplify: (2a²)³', c:['8a⁶','6a⁶','8a⁵','2a⁶'], a:0, e:'2³ = 8 and (a²)³ = a⁶.' },
  { s:'exp', t:'num', q:'What is 5⁰ + 2⁻¹? (Give a decimal.)', a:['1.5','3/2'], e:'5⁰ = 1 and 2⁻¹ = 1/2, so the sum is 1.5.' },
  { s:'exp', t:'mc', q:'A town of 20,000 people grows 3% per year. Which function models the population after t years?', c:['P = 20,000(1.03)^t','P = 20,000(0.03)^t','P = 20,000 + 0.03t','P = 20,000(1.3)^t'], a:0, e:'Growing 3% means multiplying by 1.03 each year.' },
  { s:'exp', t:'mc', q:'A car worth $24,000 loses 15% of its value each year. What is the decay factor?', c:['0.85','0.15','1.15','15'], a:0, e:'It keeps 85% of its value each year, so the factor is 0.85.' },
  { s:'exp', t:'mc', q:'Which table shows exponential growth?', c:['x: 0,1,2,3 → y: 3, 6, 12, 24','x: 0,1,2,3 → y: 3, 6, 9, 12','x: 0,1,2,3 → y: 24, 12, 6, 3','x: 0,1,2,3 → y: 3, 4, 7, 12'], a:0, e:'Exponential growth multiplies by the same factor (here ×2) at each step. Adding the same amount each time is linear.' },
  { s:'exp', t:'mc', q:'What is √50 in simplest radical form?', c:['5√2','25√2','2√5','10√5'], a:0, e:'√50 = √25 · √2 = 5√2.' },

  { s:'quad', t:'mc', q:'Factor: x² + 7x + 12', c:['(x + 3)(x + 4)','(x + 2)(x + 6)','(x + 1)(x + 12)','(x − 3)(x − 4)'], a:0, e:'You need two numbers that multiply to 12 and add to 7: 3 and 4.' },
  { s:'quad', t:'ms', q:'What are the solutions of x² − x − 20 = 0?', c:['x = 5','x = −4','x = −5','x = 4','x = 20'], a:[0,1], e:'(x − 5)(x + 4) = 0, so x = 5 or x = −4.' },
  { s:'quad', t:'mc', q:'Multiply: (2x − 3)(x + 5)', c:['2x² + 7x − 15','2x² − 7x − 15','2x² + 10x − 15','2x² + 7x + 15'], a:0, e:'2x² + 10x − 3x − 15 = 2x² + 7x − 15.' },
  { s:'quad', t:'mc', q:'What is the vertex of y = (x − 3)² + 2?', c:['(3, 2)','(−3, 2)','(3, −2)','(2, 3)'], a:0, e:'Vertex form y = (x − h)² + k has its vertex at (h, k).' },
  { s:'quad', t:'mc', q:'Which equation would you solve with the quadratic formula because it does not factor nicely?', c:['x² + 4x − 1 = 0','x² + 5x + 6 = 0','x² − 9 = 0','x² − 2x + 1 = 0'], a:0, e:'The roots are −2 ± √5, which are not whole numbers. The other three factor.' },
  { s:'quad', t:'mc', q:'Simplify: (3x² + 2x − 1) − (x² − 4x + 5)', c:['2x² + 6x − 6','2x² − 2x + 4','4x² − 2x + 4','2x² + 6x + 4'], a:0, e:'Distribute the minus sign: 3x² − x² + 2x + 4x − 1 − 5.' },
  { s:'quad', t:'mc', q:'A parabola opens downward and has zeros at x = 1 and x = 5. What is the x-coordinate of its maximum?', c:['3','1','5','6'], a:0, e:'The vertex is halfway between the zeros: (1 + 5)/2 = 3.' },

  { s:'stat', t:'mc', q:'A scatter plot shows that as hours studied increases, test scores tend to increase. This is —', c:['a positive correlation','a negative correlation','no correlation','proof that studying causes higher scores'], a:0, e:'Both values rise together. Correlation alone does not prove causation.' },
  { s:'stat', t:'mc', q:'The line of best fit for ice cream sales is y = 12x − 300, where x is temperature (°F). How many sales does it predict at 80°F?', c:['660','960','1,260','80'], a:0, e:'12(80) − 300 = 960 − 300 = 660.' },
  { s:'stat', t:'mc', q:'A correlation coefficient of r = −0.92 means —', c:['a strong negative linear relationship','a weak positive relationship','no relationship','a perfect positive relationship'], a:0, e:'r close to −1 means a strong negative relationship.' },
  { s:'stat', t:'mc', q:'Two classes have the same mean score, but class A has a much larger standard deviation. What does that mean?', c:['Class A\'s scores are more spread out.','Class A scored higher overall.','Class A has more students.','Class A\'s median is lower.'], a:0, e:'Standard deviation measures spread, not the center.' },
  { s:'stat', t:'mc', q:'In a survey, 60 of 150 students prefer soccer. What is the relative frequency?', c:['0.40','0.60','0.25','60'], a:0, e:'60 ÷ 150 = 0.40.' },

  // ===== BIOLOGY =====
  { s:'cell', t:'mc', q:'Which organelle releases energy from food through cellular respiration?', c:['Mitochondrion','Ribosome','Cell wall','Vacuole'], a:0, e:'Mitochondria carry out cellular respiration and make ATP.' },
  { s:'cell', t:'mc', q:'What is the main job of ribosomes?', c:['Making proteins','Storing water','Controlling what enters the cell','Capturing sunlight'], a:0, e:'Ribosomes put amino acids together into proteins.' },
  { s:'cell', t:'mc', q:'Which structures are found in plant cells but NOT animal cells?', c:['Cell wall and chloroplasts','Nucleus and ribosomes','Cell membrane and mitochondria','Cytoplasm and DNA'], a:0, e:'Plants have cell walls for support and chloroplasts for photosynthesis.' },
  { s:'cell', t:'mc', q:'When you exercise, your body temperature rises and you sweat. This is an example of —', c:['homeostasis, using a feedback system to keep conditions stable','mutation','natural selection','cell division'], a:0, e:'Sweating cools the body back toward its normal temperature (negative feedback).' },
  { s:'cell', t:'mc', q:'What is the result of mitosis?', c:['Two cells genetically identical to the parent','Four cells with half the chromosomes','One larger cell','Gametes (sperm or egg)'], a:0, e:'Mitosis is for growth and repair. Meiosis makes gametes.' },
  { s:'cell', t:'mc', q:'Which correctly lists levels of organization from smallest to largest?', c:['cell → tissue → organ → organ system','organ → tissue → cell → organ system','tissue → cell → organ → organism','cell → organ → tissue → organ system'], a:0, e:'Cells form tissues, tissues form organs, and organs work together in organ systems.' },
  { s:'cell', t:'mc', q:'The circulatory and respiratory systems work together mainly to —', c:['deliver oxygen to cells and remove carbon dioxide','digest food','send nerve signals','fight infections'], a:0, e:'The lungs exchange gases, and the blood carries them to and from cells.' },

  { s:'mol', t:'mc', q:'Proteins are made of smaller units called —', c:['amino acids','nucleotides','simple sugars','fatty acids'], a:0, e:'Amino acids are the monomers of proteins. Nucleotides build DNA and RNA.' },
  { s:'mol', t:'mc', q:'Which molecule is the main short-term energy carrier in cells?', c:['ATP','DNA','Cellulose','Water'], a:0, e:'ATP releases energy when a phosphate bond is broken.' },
  { s:'mol', t:'mc', q:'What are the products of photosynthesis?', c:['Glucose and oxygen','Carbon dioxide and water','ATP and carbon dioxide','Proteins and fat'], a:0, e:'6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.' },
  { s:'mol', t:'mc', q:'Cellular respiration and photosynthesis are related because —', c:['the products of one are the reactants of the other','both happen only in plants','both release oxygen','both happen only in the dark'], a:0, e:'Photosynthesis makes glucose and O₂, and respiration uses them to make CO₂ and H₂O.' },
  { s:'mol', t:'mc', q:'Enzymes speed up reactions. What usually happens to an enzyme if the temperature gets far too high?', c:['It changes shape and stops working well','It works faster forever','It turns into DNA','It makes more copies of itself'], a:0, e:'High heat denatures the enzyme. Its shape changes, and its active site no longer fits.' },
  { s:'mol', t:'mc', q:'Which elements make up carbohydrates?', c:['Carbon, hydrogen and oxygen','Carbon, nitrogen and sulfur','Hydrogen and helium only','Iron, oxygen and calcium'], a:0, e:'Carbohydrates are made of C, H and O, usually in a 1:2:1 ratio.' },

  { s:'gen', t:'mc', q:'In DNA, adenine (A) always pairs with —', c:['thymine (T)','guanine (G)','cytosine (C)','uracil (U)'], a:0, e:'A pairs with T, and G pairs with C. (In RNA, A pairs with U.)' },
  { s:'gen', t:'mc', q:'What is the correct order of protein synthesis?', c:['DNA → mRNA → protein','protein → mRNA → DNA','mRNA → DNA → protein','DNA → protein → mRNA'], a:0, e:'Transcription makes mRNA from DNA. Translation makes a protein from mRNA.' },
  { s:'gen', t:'mc', q:'Two parents are both Bb (B = brown, dominant; b = blue). What fraction of offspring are expected to have blue eyes?', c:['1/4','1/2','3/4','0'], a:0, e:'The Punnett square gives BB, Bb, Bb, bb. Only bb (1 out of 4) shows blue.' },
  { s:'gen', t:'mc', q:'A cross of Aa × aa is expected to produce what ratio of phenotypes?', c:['1 dominant : 1 recessive','3 dominant : 1 recessive','All dominant','All recessive'], a:0, e:'You get Aa, Aa, aa, aa: half and half.' },
  { s:'gen', t:'mc', q:'Why does meiosis increase genetic variation?', c:['Crossing over and random sorting of chromosomes create new combinations','It copies cells exactly','It removes all mutations','It only happens in bacteria'], a:0, e:'Crossing over and independent assortment shuffle the genes in each gamete.' },
  { s:'gen', t:'mc', q:'A mutation changes one DNA base. Which outcome is possible?', c:['The protein could change, or it might not change at all','The organism always dies','The cell becomes a plant cell','All of the organism\'s DNA is erased'], a:0, e:'Some mutations change an amino acid, and some are silent and change nothing.' },
  { s:'gen', t:'mc', q:'Identical twins raised in different places have different heights. This shows that traits can be influenced by —', c:['both genes and the environment','genes only','mutations only','blood type'], a:0, e:'Same genes but different nutrition or environment can lead to different traits.' },

  { s:'evo', t:'mc', q:'Which is required for natural selection to happen?', c:['Variation in traits that can be inherited','All individuals being identical','Unlimited food','No competition'], a:0, e:'Natural selection needs inherited variation, more offspring than can survive, and differences in survival.' },
  { s:'evo', t:'mc', q:'Bacteria exposed to an antibiotic for years become mostly resistant. The best explanation is —', c:['resistant bacteria survived and reproduced more','bacteria decided to become resistant','the antibiotic created resistance in every bacterium','resistance is learned behavior'], a:0, e:'Individuals don\'t change on purpose. The population changes because survivors pass on their genes.' },
  { s:'evo', t:'mc', q:'Which evidence BEST shows that two species share a recent common ancestor?', c:['Very similar DNA sequences','They live in the same place','They are the same color','They eat the same food'], a:0, e:'DNA and protein similarity is strong evidence of shared ancestry.' },
  { s:'evo', t:'mc', q:'A river splits a population of squirrels into two groups that can no longer interbreed over many generations. This could lead to —', c:['speciation','extinction of both groups immediately','identical populations','photosynthesis'], a:0, e:'Geographic isolation can lead the two groups to become separate species.' },
  { s:'evo', t:'mc', q:'A whale\'s flipper, a bat\'s wing and a human arm have the same bone pattern. These are —', c:['homologous structures','vestigial structures','analogous structures','mutations'], a:0, e:'Homologous structures come from a common ancestor even though they now have different uses.' },

  { s:'eco', t:'mc', q:'In a food chain, about how much energy passes from one level to the next?', c:['About 10%','About 90%','100%','About 50%'], a:0, e:'Most energy is lost as heat. Only about 10% moves up each level.' },
  { s:'eco', t:'mc', q:'An invasive species with no predators is introduced to a lake. What is the most likely effect?', c:['It grows quickly and competes with native species for resources','Native species all increase','Nothing changes','The lake gets more biodiversity right away'], a:0, e:'With no predators, invasive species can crowd out native species.' },
  { s:'eco', t:'mc', q:'Which process removes carbon dioxide from the atmosphere?', c:['Photosynthesis','Burning fossil fuels','Cellular respiration','Decomposition'], a:0, e:'Plants take in CO₂ to build glucose.' },
  { s:'eco', t:'mc', q:'What is a carrying capacity?', c:['The largest population an environment can support over time','The number of species in an area','How far an animal can carry food','The birth rate of a population'], a:0, e:'Limited resources cap how big a population can get.' },
  { s:'eco', t:'mc', q:'A forest with many different species recovers better after a disease outbreak because —', c:['high biodiversity makes ecosystems more stable','diseases can\'t reach forests','fewer species means more food','trees don\'t get sick'], a:0, e:'More variety means other species can fill the gaps.' },
  { s:'eco', t:'mc', q:'Clownfish live in sea anemones and are protected, while the anemone gets cleaned. This relationship is —', c:['mutualism','parasitism','predation','competition'], a:0, e:'Both species benefit.' },

  // ===== PHYSICS =====
  { s:'mot', t:'num', q:'A runner goes 400 m in 80 s. What is her average speed in m/s?', a:'5', e:'speed = distance ÷ time = 400 ÷ 80 = 5 m/s.' },
  { s:'mot', t:'num', q:'A car speeds up from 0 to 24 m/s in 6 s. What is its acceleration in m/s²?', a:'4', e:'a = Δv ÷ t = 24 ÷ 6 = 4 m/s².' },
  { s:'mot', t:'mc', q:'On a position-vs-time graph, a horizontal line means the object is —', c:['not moving','moving at constant speed','speeding up','slowing down'], a:0, e:'The position isn\'t changing.' },
  { s:'mot', t:'mc', q:'On a velocity-vs-time graph, a straight line sloping upward means —', c:['constant acceleration','constant velocity','the object is at rest','the object is moving backward'], a:0, e:'The slope of a velocity-time graph is acceleration.' },
  { s:'mot', t:'mc', q:'Which is a vector quantity?', c:['Velocity','Speed','Mass','Time'], a:0, e:'Velocity has a size and a direction.' },
  { s:'mot', t:'mc', q:'A ball is dropped (ignore air resistance). About how fast is it falling after 2 seconds? (g ≈ 10 m/s²)', c:['20 m/s','10 m/s','5 m/s','40 m/s'], a:0, e:'v = g·t = 10 × 2 = 20 m/s.' },

  { s:'force', t:'num', q:'What net force is needed to accelerate a 5 kg cart at 3 m/s²? (in newtons)', a:'15', e:'F = ma = 5 × 3 = 15 N.' },
  { s:'force', t:'mc', q:'A book rests on a table. Which statement is true?', c:['The net force on it is zero.','Gravity is the only force on it.','The table pushes up harder than gravity pulls down.','It has no forces on it.'], a:0, e:'The normal force balances gravity, so the forces are balanced.' },
  { s:'force', t:'mc', q:'When you push on a wall, the wall —', c:['pushes back on you with an equal force','does nothing','pushes back with a smaller force','pulls you toward it'], a:0, e:'Newton\'s third law: forces come in equal and opposite pairs.' },
  { s:'force', t:'mc', q:'A passenger lurches forward when a bus suddenly stops. This is explained by —', c:['inertia (Newton\'s first law)','gravity','Newton\'s third law','friction from the seat'], a:0, e:'The body keeps moving forward because of inertia.' },
  { s:'force', t:'mc', q:'Forces of 12 N right and 5 N left act on a box. What is the net force?', c:['7 N right','17 N right','7 N left','0 N'], a:0, e:'12 − 5 = 7 N, in the direction of the larger force.' },
  { s:'force', t:'mc', q:'If the same force acts on a 2 kg ball and a 6 kg ball, the 2 kg ball\'s acceleration is —', c:['three times as large','one third as large','the same','six times as large'], a:0, e:'a = F/m, so one third of the mass gives three times the acceleration.' },
  { s:'force', t:'mc', q:'What happens to the gravitational force between two objects if the distance between them doubles?', c:['It becomes 1/4 as strong','It doubles','It is cut in half','It stays the same'], a:0, e:'Gravity follows an inverse-square law: 1/2² = 1/4.' },

  { s:'mom', t:'num', q:'What is the momentum of a 1,000 kg car moving at 20 m/s? (in kg·m/s)', a:['20000','20,000'], e:'p = mv = 1,000 × 20 = 20,000 kg·m/s.' },
  { s:'mom', t:'mc', q:'Two carts stick together after colliding. Which is conserved (with no outside forces)?', c:['Total momentum','Total speed','Each cart\'s velocity','Each cart\'s momentum'], a:0, e:'In any collision without outside forces, total momentum is conserved.' },
  { s:'mom', t:'mc', q:'Why do airbags reduce injuries?', c:['They increase the time of the stop, reducing the force','They reduce the person\'s mass','They increase momentum','They stop the car faster'], a:0, e:'The same change in momentum spread over a longer time means a smaller force.' },
  { s:'mom', t:'mc', q:'A 2 kg cart at 3 m/s hits a still 1 kg cart and they stick. What is their speed after?', c:['2 m/s','3 m/s','1.5 m/s','6 m/s'], a:0, e:'Momentum before = 6 kg·m/s. After, 6 ÷ 3 kg = 2 m/s.' },

  { s:'energy', t:'num', q:'What is the kinetic energy of a 2 kg ball moving at 3 m/s? (in joules)', a:'9', e:'KE = ½mv² = ½ × 2 × 9 = 9 J.' },
  { s:'energy', t:'num', q:'What is the gravitational potential energy of a 10 kg box on a 4 m shelf? (g = 10 m/s², in joules)', a:'400', e:'PE = mgh = 10 × 10 × 4 = 400 J.' },
  { s:'energy', t:'mc', q:'A roller coaster car goes down a hill. Ignoring friction, its —', c:['potential energy turns into kinetic energy','kinetic energy turns into potential energy','total energy increases','mass decreases'], a:0, e:'Height (PE) becomes speed (KE). The total energy stays the same.' },
  { s:'energy', t:'num', q:'A motor does 600 J of work in 4 s. What is its power in watts?', a:'150', e:'P = W/t = 600 ÷ 4 = 150 W.' },
  { s:'energy', t:'mc', q:'When you rub your hands together, they get warm. The energy changes from —', c:['kinetic to thermal','thermal to chemical','nuclear to kinetic','light to sound'], a:0, e:'Friction turns the energy of motion into heat.' },
  { s:'energy', t:'mc', q:'If an object\'s speed doubles, its kinetic energy —', c:['becomes 4 times as large','doubles','stays the same','is cut in half'], a:0, e:'KE depends on v², and 2² = 4.' },

  { s:'waves', t:'num', q:'A wave has a frequency of 5 Hz and a wavelength of 2 m. What is its speed in m/s?', a:'10', e:'v = fλ = 5 × 2 = 10 m/s.' },
  { s:'waves', t:'mc', q:'Which kind of wave can travel through empty space?', c:['Light (electromagnetic waves)','Sound','Ocean waves','Waves on a rope'], a:0, e:'Electromagnetic waves don\'t need a medium, but sound needs matter to travel through.' },
  { s:'waves', t:'mc', q:'Which has the highest frequency?', c:['Gamma rays','Radio waves','Visible light','Microwaves'], a:0, e:'In order of frequency: radio < microwave < infrared < visible < UV < X-ray < gamma.' },
  { s:'waves', t:'mc', q:'In a longitudinal wave like sound, the particles vibrate —', c:['parallel to the direction the wave travels','perpendicular to the wave direction','in circles only','not at all'], a:0, e:'Sound is made of compressions and rarefactions along the direction of travel.' },
  { s:'waves', t:'mc', q:'If the frequency of a sound wave increases while its speed stays the same, its wavelength —', c:['decreases','increases','stays the same','becomes zero'], a:0, e:'λ = v/f. A larger f means a smaller λ.' },
  { s:'waves', t:'mc', q:'A pencil looks bent in a glass of water because light —', c:['refracts (changes direction) entering a new medium','reflects off the pencil','is absorbed by the water','travels faster in water'], a:0, e:'Light slows and bends when it passes between air and water.' },

  { s:'elec', t:'num', q:'A 12 V battery is connected to a 4 Ω resistor. What is the current in amperes?', a:'3', e:'I = V/R = 12 ÷ 4 = 3 A.' },
  { s:'elec', t:'mc', q:'In a series circuit, if one bulb burns out —', c:['all the bulbs go out','only that bulb goes out','the other bulbs get brighter','the battery charges'], a:0, e:'A series circuit has only one path, so a break stops the current everywhere.' },
  { s:'elec', t:'num', q:'What is the total resistance of 3 Ω and 6 Ω resistors in series (in ohms)?', a:'9', e:'In series, resistances add: 3 + 6 = 9 Ω.' },
  { s:'elec', t:'mc', q:'Two balloons both have negative charge. They will —', c:['repel each other','attract each other','not interact','become neutral'], a:0, e:'Like charges repel each other.' },
  { s:'elec', t:'mc', q:'A generator produces electricity by —', c:['moving a magnet and a coil of wire relative to each other','heating a wire','storing charge in a battery','rubbing balloons together'], a:0, e:'A changing magnetic field through a coil induces a current. This is electromagnetic induction.' },
  { s:'elec', t:'mc', q:'Why are homes wired with parallel circuits?', c:['Each device gets full voltage and works independently','It uses less wire','All devices turn off together','It lowers the voltage'], a:0, e:'In parallel, turning off one device doesn\'t affect the others.' },

  // ===== ELA standalone =====
  { s:'voc', t:'mc', q:'"The senator\'s speech was so verbose that many listeners stopped paying attention."\n"Verbose" most nearly means —', c:['using too many words','angry','inspiring','brief'], a:0, e:'People tuning out of a long speech suggests it used too many words.' },
  { s:'voc', t:'mc', q:'Which word best describes the tone of: "Oh, wonderful — another three-hour meeting. Exactly what I hoped for."', c:['sarcastic','sincere','joyful','frightened'], a:0, e:'The speaker says the opposite of what they mean.' },
  { s:'voc', t:'mc', q:'"Benevolent" contains the root "bene," meaning —', c:['good','bad','many','against'], a:0, e:'The same root appears in benefit and beneficial.' },
  { s:'voc', t:'mc', q:'"Her answer was ambiguous; we couldn\'t tell whether she agreed or not." "Ambiguous" means —', c:['unclear; having more than one meaning','rude','enthusiastic','very short'], a:0, e:'Not being able to tell her meaning is the context clue.' },

  { s:'arg', t:'mc', q:'"Nine out of ten dentists recommend Brightsmile toothpaste." This statement mainly appeals to —', c:['authority and statistics (logos/ethos)','pity (pathos)','humor','fear of missing out'], a:0, e:'It relies on experts and numbers.' },
  { s:'arg', t:'mc', q:'Which is an example of a counterclaim in an essay arguing for a later school start?', c:['"Some argue a later start would make after-school sports end too late."','"Teens need 8–10 hours of sleep."','"A later start would improve grades."','"I strongly believe school should start later."'], a:0, e:'A counterclaim states the opposing side so the writer can respond to it.' },
  { s:'arg', t:'mc', q:'"Either we ban phones in school, or students will never learn anything." This is an example of —', c:['a false dilemma (either/or fallacy)','a well-supported claim','an appeal to authority','a statistic'], a:0, e:'It pretends there are only two possible outcomes.' },
  { s:'arg', t:'mc', q:'"Everyone is buying the new sneakers, so you should too." This argument relies on —', c:['the bandwagon fallacy','strong evidence','expert opinion','cause and effect'], a:0, e:'Popularity is not a reason something is good.' },

  { s:'gram', t:'mc', q:'Which sentence uses a semicolon correctly?', c:['The storm was fierce; the power was out for days.','The storm was fierce; and the power was out.','The storm; was fierce for days.','Because the storm was fierce; the power went out.'], a:0, e:'A semicolon joins two complete sentences without a conjunction.' },
  { s:'gram', t:'mc', q:'Which sentence has parallel structure?', c:['She likes hiking, swimming and biking.','She likes hiking, to swim and biking.','She likes to hike, swimming and bikes.','She likes hiking, swims and to bike.'], a:0, e:'All the items in a list should have the same grammatical form.' },
  { s:'gram', t:'mc', q:'Which sentence has a misplaced modifier?', c:['Covered in mud, Maria washed the dog.','Maria washed the dog, which was covered in mud.','Maria washed the muddy dog.','The dog, covered in mud, got a bath from Maria.'], a:0, e:'The sentence says Maria, not the dog, was covered in mud.' },
  { s:'gram', t:'mc', q:'Which sentence correctly uses a colon?', c:['Bring three things: a pencil, a calculator and a snack.','Bring: a pencil, a calculator and a snack.','I need: to finish my essay.','The reason is: I was late.'], a:0, e:'A colon introduces a list after a complete sentence.' },
  { s:'gram', t:'mc', q:'Choose the correct verb: "Neither the coach nor the players ___ ready."', c:['were','was','is','has been'], a:0, e:'With "neither...nor," the verb agrees with the closer subject: "players," which is plural.' }
  ],

  passages: [
  { id:'p9a', sec:'ela', genre:'Story', title:'The Repair', text:
`My father had a rule about broken things: you didn't throw them away until you understood why they broke. Our garage was a museum of this rule — toasters with their bellies open, a lawnmower missing a wheel, three radios that had not played music since before I was born.

When my laptop died the week before finals, I knew better than to tell him. I had already ordered a new one online when he found me in the kitchen, the old laptop under my arm like something I was smuggling out.

"What happened to it?" he asked.

"It's dead. It's old. It doesn't matter."

He held out his hands. I gave it to him the way you'd hand someone a fish you caught that turned out to be too small.

For two nights he sat at the workbench with a tiny screwdriver and a magnifying lamp. I heard him muttering. On the third night he called me out. The laptop lay open, its insides exposed like a map of a city I'd never visited.

"Here," he said, pointing with the screwdriver to a small dark smudge. "Coffee. Months ago, I'd guess. It's been eating this connection slowly." He looked at me over his glasses, but he didn't say anything else about the coffee.

He showed me how to clean the contact, how to replace the cracked part he'd ordered, how to close it all up again. When the screen glowed, I felt something I didn't expect. It wasn't relief exactly. It was more like I'd been let in on a secret that had been sitting in the garage my whole life.

I canceled the order for the new laptop. That spring, I fixed one of the radios. It played a station that was mostly static and old songs, and my father stood in the doorway and listened as if it were a symphony.`,
    qs: [
      { s:'craft', t:'mc', q:'The author describes the garage as "a museum of this rule" mainly to —', c:['show how seriously the father follows his rule about broken things','suggest the family is very wealthy','explain why the narrator dislikes the garage','show that the father collects antiques to sell'], a:0, e:'A museum displays things carefully. The garage is full of broken items kept until they are understood.' },
      { s:'voc', t:'mc', q:'The comparison of handing over the laptop to handing over "a fish you caught that turned out to be too small" suggests the narrator feels —', c:['embarrassed and reluctant','proud and excited','angry and defiant','confused and lost'], a:0, e:'Showing off a too-small fish is a little embarrassing.' },
      { s:'evid', t:'ab', q:'What can the reader infer about the father from paragraph 7?', c:['He chooses not to scold the narrator for the coffee spill.','He is angry about the coffee.','He doesn\'t know what caused the damage.','He wants to buy a new laptop.'], a:0,
        q2:'Which phrase best supports the answer to Part A?', c2:['"but he didn\'t say anything else about the coffee"','"Coffee. Months ago, I\'d guess."','"pointing with the screwdriver"','"It\'s been eating this connection slowly."'], a2:0, e:'He notices the cause but lets it go. That is an act of patience.' },
      { s:'idea', t:'mc', q:'Which statement best expresses a theme of the story?', c:['Taking time to understand something can build connection and new skills.','New technology is always better than old technology.','Parents should never fix their children\'s mistakes.','Coffee and electronics don\'t mix.'], a:0, e:'The repair brings father and narrator together and gives the narrator a new understanding.' },
      { s:'idea', t:'mc', q:'How does the narrator\'s attitude change over the story?', c:['From dismissing old things as worthless to valuing understanding and fixing them','From loving the laptop to hating it','From trusting the father to distrusting him','From wanting to fix things to wanting to buy new ones'], a:0, e:'At first: "It doesn\'t matter." By the end, the narrator cancels the order and fixes a radio.' },
      { s:'craft', t:'mc', q:'Why does the author end with the father listening to the radio "as if it were a symphony"?', c:['To show how much the narrator\'s effort means to him','To suggest the radio plays classical music','To show the father has poor hearing','To criticize the radio station'], a:0, e:'Static and old songs aren\'t a symphony, but the father treasures what the narrator did.' }
    ] },

  { id:'p9b', sec:'ela', genre:'Argument', title:'Let Teenagers Sleep', text:
`Every school morning, millions of American teenagers drag themselves out of bed before the sun rises. Many schools start class before 7:30 a.m. We tell these students to be alert, focused and ready to learn. Then we schedule their day at the exact time their bodies are least able to do so.

The science here is not controversial. During puberty, the body's internal clock shifts. Teenagers naturally begin to feel sleepy later at night — often not until 11 p.m. — and their bodies want to sleep later in the morning. This is not laziness; it is biology. The American Academy of Pediatrics recommends that middle and high schools start no earlier than 8:30 a.m.

When schools have listened, the results have been striking. After one large district pushed its high school start times later, studies found that students slept more, attendance improved and the number of car crashes involving teen drivers dropped. Students reported feeling less depressed and more able to concentrate.

Critics raise fair concerns. Later start times can complicate bus schedules, cost money and push after-school sports and jobs later into the evening. These are real problems. But they are problems of logistics, and logistics can be solved. Districts that have made the change have adjusted bus routes and practice times. The health and safety of students cannot be rescheduled so easily.

We would never ask a student athlete to play a championship game after being awake all night. Yet we ask exhausted teenagers to take tests, learn new material and drive cars every morning. It is time for schools to stop fighting biology — and start working with it.`,
    qs: [
      { s:'arg', t:'mc', q:'What is the author\'s central claim?', c:['Schools should start later so teenagers can get enough sleep.','Teenagers are lazy and should go to bed earlier.','Bus schedules are the most important part of school.','Sports should be canceled to save money.'], a:0, e:'The whole argument builds toward schools "working with" teen biology by starting later.' },
      { s:'evid', t:'ms', q:'Which TWO pieces of evidence does the author use to support the claim?', c:['A recommendation from the American Academy of Pediatrics','Results from a district that started school later','A personal story about the author\'s own child','A survey of bus drivers'], a:[0,1], e:'The author cites an expert organization and real results from one district.' },
      { s:'arg', t:'mc', q:'How does the author respond to the counterclaim in paragraph 4?', c:['Agrees the problems are real but argues they can be solved','Ignores it completely','Admits it proves the argument wrong','Insults the people who disagree'], a:0, e:'"These are real problems. But they are problems of logistics, and logistics can be solved."' },
      { s:'craft', t:'mc', q:'What is the purpose of the comparison to a student athlete in the final paragraph?', c:['To make the unfairness of early start times vivid and relatable','To argue that sports are more important than school','To provide statistical evidence','To introduce a new counterclaim'], a:0, e:'The analogy helps readers feel the problem: we wouldn\'t expect top performance from someone exhausted.' },
      { s:'voc', t:'mc', q:'In paragraph 4, "logistics" most nearly means —', c:['the practical details of organizing something','scientific research','feelings and emotions','laws passed by government'], a:0, e:'Bus routes and practice schedules are practical planning details.' },
      { s:'arg', t:'mc', q:'The sentence "This is not laziness; it is biology" mainly serves to —', c:['refute a common assumption about teenagers','introduce a statistic','admit a weakness in the argument','describe the author\'s own sleep habits'], a:0, e:'It challenges the idea that tired teens are just lazy.' }
    ] }
  ]
};
