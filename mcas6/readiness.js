// Grade 5→6 Readiness bank — converted from grade6_question_bank.json (original home-practice items
// informed by MA curriculum; not official MCAS). Open-response items are self-checked against a reference answer.
(function(){ const B = window.BANK;
B.readinessTitle = 'Grade 5 → 6 Readiness';
B.readinessBlurb = 'Review the end-of-grade-5 skills 6th grade builds on, plus writing, science and history. Open-answer questions show a sample answer so you can check yourself, or save them for a parent.';
B.sections.push(...[
{
"id": "r_math",
"name": "Readiness: Math review",
"emoji": "🔢",
"skills": {
"r_arithmetic_and_number_fl": "Arithmetic and number fluency",
"r_place_value_and_rounding": "Place value and rounding",
"r_fractions": "Fractions",
"r_decimals_and_money": "Decimals and money",
"r_expressions_and_patterns": "Expressions and patterns",
"r_geometry_measurement_and": "Geometry, measurement and data"
},
"readiness": true,
"optional": false
},
{
"id": "r_ela",
"name": "Readiness: Language",
"emoji": "✏️",
"skills": {
"r_grammar_and_sentence_str": "Grammar and sentence structure",
"r_punctuation_and_capitali": "Punctuation and capitalization",
"r_vocabulary_and_word_mean": "Vocabulary and word meaning"
},
"readiness": true,
"optional": false
},
{
"id": "r_read",
"name": "Readiness: Reading",
"emoji": "📖",
"skills": {
"r_literary_reading_compreh": "Literary reading comprehension",
"r_informational_reading_co": "Informational reading comprehension"
},
"readiness": true,
"optional": false
},
{
"id": "r_write",
"name": "Writing",
"emoji": "📝",
"skills": {
"r_opinion_writing": "Opinion writing",
"r_narrative_writing": "Narrative writing",
"r_informational_writing": "Informational writing",
"r_evidence_based_writing": "Evidence-based writing",
"r_editing_and_conventions": "Editing and conventions"
},
"readiness": true,
"optional": false
},
{
"id": "r_sci",
"name": "Science",
"emoji": "🔬",
"skills": {
"r_life_science": "Life science",
"r_earth_science_and_astron": "Earth science and astronomy",
"r_physical_science": "Physical science",
"r_scientific_investigation": "Scientific investigation and engineering"
},
"readiness": true,
"optional": false
},
{
"id": "r_hist",
"name": "History & Social Studies",
"emoji": "🗺️",
"skills": {
"r_geography_and_map_skills": "Geography and map skills",
"r_colonial_america_and_ame": "Colonial America and American Revolution",
"r_government_and_civics": "Government and civics",
"r_expansion_civil_war_and_": "Expansion, Civil War and civil rights"
},
"readiness": true,
"optional": false
},
{
"id": "r_adv",
"name": "Grade 6 Preview (optional)",
"emoji": "🚀",
"skills": {
"r_adv_percentages_an": "Percentages and ratios",
"r_adv_expressions_an": "Expressions and equations",
"r_adv_integers": "Integers",
"r_adv_statistics": "Statistics",
"r_adv_geometry": "Geometry",
"r_adv_rates_fraction": "Rates, fraction division and applications"
},
"readiness": true,
"optional": true
}
]);
B.items.push(...[
{
"s": "r_arithmetic_and_number_fl",
"id": "q001",
"q": "What is 8 × 7?",
"t": "num",
"a": [
"56",
"56"
],
"e": "Answer: 56"
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q002",
"q": "What is 144 ÷ 12?",
"t": "num",
"a": [
"12",
"12"
],
"e": "Answer: 12"
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q003",
"q": "What is 4,785 + 2,936?",
"t": "num",
"a": [
"7721",
"7,721"
],
"e": "Answer: 7,721"
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q004",
"q": "What is 9,002 − 4,687?",
"t": "num",
"a": [
"4315",
"4,315"
],
"e": "Answer: 4,315"
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q005",
"q": "What is 348 × 26?",
"t": "num",
"a": [
"9048",
"9,048"
],
"e": "Answer: 9,048"
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q006",
"q": "What is 4,536 ÷ 12?",
"t": "num",
"a": [
"378",
"378"
],
"e": "Answer: 378"
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q007",
"q": "What is 7,843 ÷ 6? Include the remainder.",
"t": "open",
"a": "1,307 remainder 1",
"essay": false
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q008",
"q": "What are all the factors of 24?",
"t": "open",
"a": "1, 2, 3, 4, 6, 8, 12, 24",
"essay": false
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q009",
"q": "What are the first five positive multiples of 8?",
"t": "open",
"a": "8, 16, 24, 32, 40",
"essay": false
},
{
"s": "r_arithmetic_and_number_fl",
"id": "q010",
"q": "Which of these numbers are prime: 9, 11, 15, 17, 21?",
"t": "open",
"a": "11 and 17",
"essay": false
},
{
"s": "r_place_value_and_rounding",
"id": "q011",
"q": "What is the value of the digit 7 in 374,291?",
"t": "num",
"a": [
"70000",
"70,000"
],
"e": "Answer: 70,000"
},
{
"s": "r_place_value_and_rounding",
"id": "q012",
"q": "Write 56,308 in expanded form.",
"t": "open",
"a": "50,000 + 6,000 + 300 + 8",
"essay": false
},
{
"s": "r_place_value_and_rounding",
"id": "q013",
"q": "Round 48,762 to the nearest thousand.",
"t": "num",
"a": [
"49000",
"49,000"
],
"e": "Answer: 49,000"
},
{
"s": "r_place_value_and_rounding",
"id": "q014",
"q": "Round 8.746 to the nearest hundredth.",
"t": "num",
"a": [
"8.75",
"8.75"
],
"e": "Answer: 8.75"
},
{
"s": "r_place_value_and_rounding",
"id": "q015",
"q": "Which is greater: 0.75 or 0.705?",
"t": "mc",
"c": [
"0.75",
"0.705"
],
"a": 0,
"keepOrder": true,
"e": "Answer: 0.75"
},
{
"s": "r_place_value_and_rounding",
"id": "q016",
"q": "Put these numbers in order from smallest to largest: 0.8, 0.08, 0.88, 0.808.",
"t": "open",
"a": "0.08, 0.8, 0.808, 0.88",
"essay": false
},
{
"s": "r_place_value_and_rounding",
"id": "q017",
"q": "What is 4.36 × 100?",
"t": "num",
"a": [
"436",
"436"
],
"e": "Answer: 436"
},
{
"s": "r_place_value_and_rounding",
"id": "q018",
"q": "What is 572 ÷ 1,000?",
"t": "num",
"a": [
"0.572",
"0.572"
],
"e": "Answer: 0.572"
},
{
"s": "r_place_value_and_rounding",
"id": "q019",
"q": "Write 10³ as a whole number.",
"t": "num",
"a": [
"1000",
"1,000"
],
"e": "Answer: 1,000"
},
{
"s": "r_place_value_and_rounding",
"id": "q020",
"q": "In 4.583, what digit is in the thousandths place?",
"t": "num",
"a": [
"3",
"3"
],
"e": "Answer: 3"
},
{
"s": "r_fractions",
"id": "q021",
"q": "Simplify 12/18 to lowest terms.",
"t": "num",
"a": [
"2/3"
],
"strict": true,
"e": "Answer: 2/3"
},
{
"s": "r_fractions",
"id": "q022",
"q": "Which is greater: 3/4 or 5/8?",
"t": "mc",
"c": [
"3/4",
"5/8"
],
"a": 0,
"keepOrder": true,
"e": "Answer: 3/4"
},
{
"s": "r_fractions",
"id": "q023",
"q": "Convert 11/4 into a mixed number.",
"t": "num",
"a": [
"2 3/4"
],
"strict": true,
"e": "Answer: 2 3/4"
},
{
"s": "r_fractions",
"id": "q024",
"q": "Convert 2 2/3 into an improper fraction.",
"t": "num",
"a": [
"8/3"
],
"strict": true,
"e": "Answer: 8/3"
},
{
"s": "r_fractions",
"id": "q025",
"q": "What is 1/4 + 2/3?",
"t": "num",
"a": [
"11/12",
"11/12"
],
"e": "Answer: 11/12"
},
{
"s": "r_fractions",
"id": "q026",
"q": "What is 7/8 − 1/4?",
"t": "num",
"a": [
"5/8",
"5/8"
],
"e": "Answer: 5/8"
},
{
"s": "r_fractions",
"id": "q027",
"q": "What is 2 1/2 + 1 3/4?",
"t": "num",
"a": [
"4 1/4",
"17/4"
],
"e": "Answer: 4 1/4"
},
{
"s": "r_fractions",
"id": "q028",
"q": "What is 3 1/3 − 1 2/3?",
"t": "num",
"a": [
"1 2/3",
"5/3"
],
"e": "Answer: 1 2/3"
},
{
"s": "r_fractions",
"id": "q029",
"q": "What is 2/3 × 3/5?",
"t": "num",
"a": [
"2/5",
"2/5"
],
"e": "Answer: 2/5"
},
{
"s": "r_fractions",
"id": "q030",
"q": "What is 4/5 × 10?",
"t": "num",
"a": [
"8",
"8"
],
"e": "Answer: 8"
},
{
"s": "r_fractions",
"id": "q031",
"q": "What is 5 ÷ 1/3?",
"t": "num",
"a": [
"15",
"15"
],
"e": "Answer: 15"
},
{
"s": "r_fractions",
"id": "q032",
"q": "What is 1/4 ÷ 3?",
"t": "num",
"a": [
"1/12",
"1/12"
],
"e": "Answer: 1/12"
},
{
"s": "r_fractions",
"id": "q033",
"q": "Write 3/5 as a decimal.",
"t": "num",
"a": [
"0.6",
"0.6"
],
"e": "Answer: 0.6"
},
{
"s": "r_fractions",
"id": "q034",
"q": "If you eat 3/8 of a pizza and your brother eats 1/4, what fraction remains?",
"t": "num",
"a": [
"3/8",
"3/8"
],
"e": "Answer: 3/8"
},
{
"s": "r_decimals_and_money",
"id": "q035",
"q": "What is 12.75 + 8.49?",
"t": "num",
"a": [
"21.24",
"21.24"
],
"e": "Answer: 21.24"
},
{
"s": "r_decimals_and_money",
"id": "q036",
"q": "What is 20.00 − 13.68?",
"t": "num",
"a": [
"6.32",
"6.32"
],
"e": "Answer: 6.32"
},
{
"s": "r_decimals_and_money",
"id": "q037",
"q": "What is 3.6 × 2.4?",
"t": "num",
"a": [
"8.64",
"8.64"
],
"e": "Answer: 8.64"
},
{
"s": "r_decimals_and_money",
"id": "q038",
"q": "What is 8.4 ÷ 0.7?",
"t": "num",
"a": [
"12",
"12"
],
"e": "Answer: 12"
},
{
"s": "r_decimals_and_money",
"id": "q039",
"q": "A notebook costs $3.75. How much do six notebooks cost?",
"t": "num",
"a": [
"22.5",
"$22.50"
],
"e": "Answer: $22.50"
},
{
"s": "r_decimals_and_money",
"id": "q040",
"q": "Four friends split a $37.80 bill equally. How much does each person pay?",
"t": "num",
"a": [
"9.45",
"$9.45"
],
"e": "Answer: $9.45"
},
{
"s": "r_expressions_and_patterns",
"id": "q041",
"q": "Solve: 6 + 4 × 3.",
"t": "num",
"a": [
"18",
"18"
],
"e": "Answer: 18"
},
{
"s": "r_expressions_and_patterns",
"id": "q042",
"q": "Solve: (12 + 8) ÷ 4 × 3.",
"t": "num",
"a": [
"15",
"15"
],
"e": "Answer: 15"
},
{
"s": "r_expressions_and_patterns",
"id": "q043",
"q": "Write a mathematical expression for “multiply the sum of 7 and 5 by 3.”",
"t": "open",
"a": "(7 + 5) × 3",
"essay": false
},
{
"s": "r_expressions_and_patterns",
"id": "q044",
"q": "What are the next two numbers in this pattern: 3, 7, 11, 15, ___, ___? Assume the same difference continues.",
"t": "open",
"a": "19, 23",
"essay": false
},
{
"s": "r_geometry_measurement_and",
"id": "q045",
"q": "A rectangular garden is 12 feet long and 8 feet wide. Find its area and perimeter.",
"t": "open",
"a": "Area: 96 square feet; perimeter: 40 feet.",
"essay": false
},
{
"s": "r_geometry_measurement_and",
"id": "q046",
"q": "A rectangular box is 8 inches long, 5 inches wide and 4 inches tall. What is its volume?",
"t": "num",
"a": [
"160",
"160 cubic inches"
],
"e": "Answer: 160 cubic inches"
},
{
"s": "r_geometry_measurement_and",
"id": "q047",
"q": "Are all squares rectangles? Are all rectangles squares? Explain.",
"t": "open",
"a": "All squares are rectangles because they have four right angles. Not all rectangles are squares because their sides need not all be equal.",
"essay": false
},
{
"s": "r_geometry_measurement_and",
"id": "q048",
"q": "Convert 3.5 kilograms into grams.",
"t": "num",
"a": [
"3500",
"3,500 grams"
],
"e": "Answer: 3,500 grams"
},
{
"s": "r_geometry_measurement_and",
"id": "q049",
"q": "Plot the points (2, 3), (2, 6), (5, 6) and (5, 3) on the grid. Connect them in order and then connect the last point to the first. What shape do they form?",
"t": "open",
"a": "A square. All four points must be plotted and connected correctly.",
"essay": false,
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 320\" role=\"img\" aria-label=\"Blank first-quadrant coordinate grid, axes zero to eight\"><path d=\"M40 30V270 M40 270H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"40\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">0</text><path d=\"M70 30V270 M40 240H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"70\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">1</text><text x=\"29\" y=\"244\" font-size=\"12\" text-anchor=\"end\">1</text><path d=\"M100 30V270 M40 210H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"100\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">2</text><text x=\"29\" y=\"214\" font-size=\"12\" text-anchor=\"end\">2</text><path d=\"M130 30V270 M40 180H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"130\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">3</text><text x=\"29\" y=\"184\" font-size=\"12\" text-anchor=\"end\">3</text><path d=\"M160 30V270 M40 150H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"160\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">4</text><text x=\"29\" y=\"154\" font-size=\"12\" text-anchor=\"end\">4</text><path d=\"M190 30V270 M40 120H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"190\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">5</text><text x=\"29\" y=\"124\" font-size=\"12\" text-anchor=\"end\">5</text><path d=\"M220 30V270 M40 90H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"220\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">6</text><text x=\"29\" y=\"94\" font-size=\"12\" text-anchor=\"end\">6</text><path d=\"M250 30V270 M40 60H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"250\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">7</text><text x=\"29\" y=\"64\" font-size=\"12\" text-anchor=\"end\">7</text><path d=\"M280 30V270 M40 30H280\" stroke=\"#bcc5ce\" fill=\"none\"/><text x=\"280\" y=\"288\" font-size=\"12\" text-anchor=\"middle\">8</text><text x=\"29\" y=\"34\" font-size=\"12\" text-anchor=\"end\">8</text><path d=\"M40 20V270H294\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><text x=\"300\" y=\"274\">x</text><text x=\"30\" y=\"17\">y</text></svg><figcaption>Coordinate grid</figcaption></figure>"
},
{
"s": "r_geometry_measurement_and",
"id": "q050",
"q": "Five students measured lengths of string. Create a line plot of their measurements. How long are the five strings altogether?",
"t": "open",
"a": "13 inches; two marks at 2 1/4, one at 2 1/2, and two at 3.",
"essay": false,
"fig": "<table class=\"ftab\"><tr><th>Student</th><th>Length (inches)</th></tr><tr><td>A</td><td>2 1/4</td></tr><tr><td>B</td><td>3</td></tr><tr><td>C</td><td>2 1/2</td></tr><tr><td>D</td><td>2 1/4</td></tr><tr><td>E</td><td>3</td></tr></table>"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q051",
"q": "Identify the noun and verb in: “The dog barked loudly.”",
"t": "open",
"a": "Noun: dog; verb: barked.",
"essay": false
},
{
"s": "r_grammar_and_sentence_str",
"id": "q052",
"q": "Identify the adjective in: “The enormous elephant crossed the road.”",
"t": "num",
"a": [
"enormous"
],
"e": "Answer: enormous"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q053",
"q": "Identify the adverb in: “She carefully opened the package.”",
"t": "num",
"a": [
"carefully"
],
"e": "Answer: carefully"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q054",
"q": "Identify the pronoun in: “Michael said he was hungry.”",
"t": "num",
"a": [
"he"
],
"e": "Answer: he"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q055",
"q": "What is the past tense of the word teach?",
"t": "num",
"a": [
"taught"
],
"e": "Answer: taught"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q056",
"q": "What is the plural form of child?",
"t": "num",
"a": [
"children"
],
"e": "Answer: children"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q057",
"q": "Correct this sentence: “The boys was playing outside.”",
"t": "open",
"a": "The boys were playing outside.",
"essay": false
},
{
"s": "r_grammar_and_sentence_str",
"id": "q058",
"q": "Correct this sentence: “me and my friend went to the store.”",
"t": "open",
"a": "My friend and I went to the store.",
"essay": false
},
{
"s": "r_grammar_and_sentence_str",
"id": "q059",
"q": "Is this a complete sentence or a fragment? “After the sun went down.”",
"t": "mc",
"c": [
"Complete sentence",
"Fragment"
],
"a": 1,
"keepOrder": true,
"e": "Answer: Fragment"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q060",
"q": "Combine these sentences using a conjunction: “I wanted to play outside. It was raining.”",
"t": "open",
"a": "I wanted to play outside, but it was raining. Accept other grammatically correct combinations preserving meaning.",
"essay": false
},
{
"s": "r_grammar_and_sentence_str",
"id": "q061",
"q": "Identify the preposition in: “The book is under the table.”",
"t": "num",
"a": [
"under"
],
"e": "Answer: under"
},
{
"s": "r_grammar_and_sentence_str",
"id": "q062",
"q": "Correct the verb tense: “Yesterday, we walk to the park.”",
"t": "open",
"a": "Yesterday, we walked to the park.",
"essay": false
},
{
"s": "r_grammar_and_sentence_str",
"id": "q063",
"q": "Complete the sentence using the correct word: “By the time we arrived, the movie had ___.” (begin, began, begun)",
"t": "mc",
"c": [
"begin",
"began",
"begun"
],
"a": 2,
"keepOrder": true,
"e": "Answer: begun"
},
{
"s": "r_punctuation_and_capitali",
"id": "q064",
"q": "Correct this sentence: “on monday we visited boston massachusetts.”",
"t": "open",
"a": "On Monday, we visited Boston, Massachusetts. (Comma after Monday optional.)",
"essay": false
},
{
"s": "r_punctuation_and_capitali",
"id": "q065",
"q": "Add quotation marks and punctuation: Sarah said I found your jacket",
"t": "open",
"a": "Sarah said, “I found your jacket.”",
"essay": false
},
{
"s": "r_punctuation_and_capitali",
"id": "q066",
"q": "Add the missing commas: “We bought apples oranges bananas and grapes.”",
"t": "open",
"a": "We bought apples, oranges, bananas, and grapes. (Serial comma optional.)",
"essay": false
},
{
"s": "r_punctuation_and_capitali",
"id": "q067",
"q": "Rewrite using a possessive apostrophe: “The backpack belonging to James.”",
"t": "open",
"a": "James's backpack; James' backpack also acceptable.",
"essay": false
},
{
"s": "r_punctuation_and_capitali",
"id": "q068",
"q": "Choose the correct words: “They're / Their / There going to put they're / their / there books over they're / their / there.”",
"t": "open",
"a": "They're going to put their books over there.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q069",
"q": "Give a synonym for enormous.",
"t": "open",
"a": "Huge, gigantic, massive, or equivalent.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q070",
"q": "Give an antonym for ancient.",
"t": "open",
"a": "Modern, new, or equivalent.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q071",
"q": "What does the prefix un- mean in unhappy?",
"t": "num",
"a": [
"not"
],
"e": "Answer: not"
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q072",
"q": "What does the suffix -less mean in careless?",
"t": "num",
"a": [
"without",
"lacking"
],
"e": "Answer: without"
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q073",
"q": "What does the Greek root bio mean in biology?",
"t": "num",
"a": [
"life"
],
"e": "Answer: life"
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q074",
"q": "What does predict mean? How does the prefix pre- help you understand the word?",
"t": "open",
"a": "To say what is likely to happen beforehand; pre- means before.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q075",
"q": "Using context clues, what does exhausted mean in this sentence? “After hiking for six hours, Daniel was exhausted and could barely keep his eyes open.”",
"t": "open",
"a": "Extremely tired.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q076",
"q": "What does the idiom “a piece of cake” mean?",
"t": "open",
"a": "Something easy to do.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q077",
"q": "Is this a simile or a metaphor? “The lake was as smooth as glass.”",
"t": "mc",
"c": [
"Simile",
"Metaphor"
],
"a": 0,
"keepOrder": true,
"e": "Answer: Simile"
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q078",
"q": "Is this a simile or a metaphor? “The classroom was a zoo.”",
"t": "mc",
"c": [
"Simile",
"Metaphor"
],
"a": 1,
"keepOrder": true,
"e": "Answer: Metaphor"
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q079",
"q": "What are two different meanings of the word bark?",
"t": "open",
"a": "A dog's sound and the outer covering of a tree. Accept other valid meanings.",
"essay": false
},
{
"s": "r_vocabulary_and_word_mean",
"id": "q080",
"q": "Arrange these words from weakest to strongest: furious, annoyed, angry.",
"t": "open",
"a": "annoyed, angry, furious",
"essay": false
},
{
"s": "r_opinion_writing",
"id": "q101",
"q": "Should children have homework? Write a multi-paragraph opinion essay supporting your opinion with three reasons.",
"t": "open",
"a": "Clear opinion, three supporting reasons, organization, transitions, conclusion, and readable mechanics.",
"essay": true,
"rubric": [
"Content and organization: meets the prompt and includes required details or evidence.",
"Language and mechanics: readable, coherent sentences with appropriate grammar, spelling and punctuation."
],
"pts": 2
},
{
"s": "r_narrative_writing",
"id": "q102",
"q": "Write a story about a child who discovers something unexpected in their backyard. Include characters, dialogue, a conflict and a resolution.",
"t": "open",
"a": "Characters, dialogue, coherent plot, conflict, resolution, and readable mechanics.",
"essay": true,
"rubric": [
"Content and organization: meets the prompt and includes required details or evidence.",
"Language and mechanics: readable, coherent sentences with appropriate grammar, spelling and punctuation."
],
"pts": 2
},
{
"s": "r_informational_writing",
"id": "q103",
"q": "Explain how to do something you know how to do. Organize the steps clearly.",
"t": "open",
"a": "Clear topic, explanations, logical sequence, relevant details, and readable mechanics.",
"essay": true,
"rubric": [
"Content and organization: meets the prompt and includes required details or evidence.",
"Language and mechanics: readable, coherent sentences with appropriate grammar, spelling and punctuation."
],
"pts": 2
},
{
"s": "r_life_science",
"id": "q106",
"q": "What are three things plants need to survive?",
"t": "open",
"a": "Any three valid needs: water, air (carbon dioxide), light, mineral nutrients, suitable temperature or other appropriate growing conditions.",
"essay": false
},
{
"s": "r_life_science",
"id": "q107",
"q": "What is photosynthesis?",
"t": "open",
"a": "Plants use light energy, water and carbon dioxide to make sugars, releasing oxygen.",
"essay": false
},
{
"s": "r_life_science",
"id": "q108",
"q": "Where does most of the material that makes up a growing plant come from?",
"t": "open",
"a": "Air and water, especially carbon dioxide from the air as a source of carbon.",
"essay": false
},
{
"s": "r_life_science",
"id": "q109",
"q": "What is the difference between a producer and a consumer?",
"t": "open",
"a": "Producers make their own food; consumers obtain energy by eating other organisms.",
"essay": false
},
{
"s": "r_life_science",
"id": "q110",
"q": "What is the role of decomposers in an ecosystem?",
"t": "open",
"a": "They break down dead material and recycle nutrients.",
"essay": false
},
{
"s": "r_life_science",
"id": "q111",
"q": "What is the difference between an herbivore, a carnivore and an omnivore?",
"t": "open",
"a": "Herbivores eat plants, carnivores eat animals, and omnivores eat both.",
"essay": false
},
{
"s": "r_life_science",
"id": "q112",
"q": "Which organism in this food chain is the producer?",
"t": "num",
"a": [
"Grass"
],
"e": "Answer: Grass",
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 95\" role=\"img\" aria-label=\"Grass leads to grasshopper, then frog, then snake\"><rect x=\"4\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"61.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Grass</text><path d=\"M120 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"144\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"201.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Grasshopper</text><path d=\"M260 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"284\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"341.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Frog</text><path d=\"M400 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"424\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"481.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Snake</text></svg><figcaption>Food chain</figcaption></figure>"
},
{
"s": "r_life_science",
"id": "q113",
"q": "What might happen to the grasshopper population if most of the frogs disappeared?",
"t": "open",
"a": "It might increase because fewer frogs eat grasshoppers.",
"essay": false,
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 95\" role=\"img\" aria-label=\"Grass leads to grasshopper, then frog, then snake\"><rect x=\"4\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"61.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Grass</text><path d=\"M120 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"144\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"201.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Grasshopper</text><path d=\"M260 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"284\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"341.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Frog</text><path d=\"M400 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"424\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"481.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Snake</text></svg><figcaption>Food chain</figcaption></figure>"
},
{
"s": "r_life_science",
"id": "q114",
"q": "Where does the original energy in this food chain come from?",
"t": "num",
"a": [
"sun",
"the sun",
"sunlight"
],
"e": "Answer: The Sun",
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 95\" role=\"img\" aria-label=\"Grass leads to grasshopper, then frog, then snake\"><rect x=\"4\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"61.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Grass</text><path d=\"M120 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"144\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"201.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Grasshopper</text><path d=\"M260 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"284\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"341.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Frog</text><path d=\"M400 47h20l-6 -5m6 5l-6 5\" stroke=\"#17212b\" stroke-width=\"2\" fill=\"none\"/><rect x=\"424\" y=\"25\" width=\"115\" height=\"44\" rx=\"8\" fill=\"#edf4e9\" stroke=\"#778d70\"/><text x=\"481.5\" y=\"52\" text-anchor=\"middle\" font-size=\"15\">Snake</text></svg><figcaption>Food chain</figcaption></figure>"
},
{
"s": "r_life_science",
"id": "q115",
"q": "Give an example of how an animal's physical features help it survive in its environment.",
"t": "open",
"a": "Example: webbed feet help ducks swim. Accept valid feature-function examples.",
"essay": false
},
{
"s": "r_earth_science_and_astron",
"id": "q116",
"q": "What causes day and night?",
"t": "open",
"a": "Earth's rotation on its axis.",
"essay": false
},
{
"s": "r_earth_science_and_astron",
"id": "q117",
"q": "Approximately how long does Earth take to orbit the Sun?",
"t": "open",
"a": "One year, approximately 365 or 365 1/4 days.",
"essay": false
},
{
"s": "r_earth_science_and_astron",
"id": "q118",
"q": "What causes the seasons on Earth?",
"t": "open",
"a": "Earth's tilted axis as it orbits the Sun, changing sunlight angle and day length.",
"essay": false
},
{
"s": "r_earth_science_and_astron",
"id": "q119",
"q": "Why does the Moon appear to change shape throughout the month?",
"t": "open",
"a": "We see different portions of the Moon's sunlit half as it orbits Earth.",
"essay": false
},
{
"s": "r_earth_science_and_astron",
"id": "q120",
"q": "Why does the Sun appear brighter than other stars in the sky?",
"t": "open",
"a": "The Sun is much closer to Earth than other stars.",
"essay": false
},
{
"s": "r_earth_science_and_astron",
"id": "q121",
"q": "Identify processes A, B, C and D in the water cycle.",
"t": "open",
"a": "A: evaporation; B: condensation; C: precipitation; D: runoff.",
"essay": false,
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 260\" role=\"img\" aria-label=\"Water cycle: A is an upward arrow from a lake; B is in a cloud; C is beside falling rain; D is beside water flowing downhill.\">\n<rect width=\"440\" height=\"260\" fill=\"#e5f2fa\" rx=\"10\"/><circle cx=\"50\" cy=\"45\" r=\"25\" fill=\"#edc251\"/>\n<path d=\"M0 195 Q60 178 143 194 L250 260 H0Z\" fill=\"#79b8de\"/><path d=\"M145 205 L300 85 L440 165 V260 H250Z\" fill=\"#92b48a\"/>\n<path d=\"M265 112 L300 85 L338 108 L312 105 L300 116 L285 106Z\" fill=\"white\"/>\n<path d=\"M140 70 Q117 50 143 39 Q151 12 181 28 Q215 14 231 42 Q260 43 249 70Z\" fill=\"white\" stroke=\"#a5b3bd\"/>\n<path d=\"M72 182 Q62 110 137 64 M126 64 L137 64 L133 75\" stroke=\"#316a9d\" fill=\"none\" stroke-width=\"3\" stroke-dasharray=\"5 3\"/>\n<g stroke=\"#316a9d\" stroke-width=\"3\"><path d=\"M167 80l-7 20m24 -20l-7 20m24 -20l-7 20m24 -20l-7 20m-42 10l-7 20m24 -20l-7 20m24 -20l-7 20\"/><path d=\"M294 132 Q260 180 186 202\" fill=\"none\" stroke-width=\"6\"/><path d=\"M195 192 L186 202 L199 207\" fill=\"none\"/></g>\n<g fill=\"white\" stroke=\"#253443\"><circle cx=\"83\" cy=\"125\" r=\"13\"/><circle cx=\"188\" cy=\"51\" r=\"13\"/><circle cx=\"238\" cy=\"115\" r=\"13\"/><circle cx=\"277\" cy=\"180\" r=\"13\"/></g>\n<g font-size=\"15\" font-weight=\"bold\" fill=\"#253443\" text-anchor=\"middle\"><text x=\"83\" y=\"130\">A</text><text x=\"188\" y=\"56\">B</text><text x=\"238\" y=\"120\">C</text><text x=\"277\" y=\"185\">D</text></g></svg><figcaption>Water cycle</figcaption></figure>"
},
{
"s": "r_earth_science_and_astron",
"id": "q122",
"q": "What provides the energy that drives the water cycle?",
"t": "num",
"a": [
"sun",
"the sun",
"solar energy"
],
"e": "Answer: The Sun",
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 260\" role=\"img\" aria-label=\"Water cycle: A is an upward arrow from a lake; B is in a cloud; C is beside falling rain; D is beside water flowing downhill.\">\n<rect width=\"440\" height=\"260\" fill=\"#e5f2fa\" rx=\"10\"/><circle cx=\"50\" cy=\"45\" r=\"25\" fill=\"#edc251\"/>\n<path d=\"M0 195 Q60 178 143 194 L250 260 H0Z\" fill=\"#79b8de\"/><path d=\"M145 205 L300 85 L440 165 V260 H250Z\" fill=\"#92b48a\"/>\n<path d=\"M265 112 L300 85 L338 108 L312 105 L300 116 L285 106Z\" fill=\"white\"/>\n<path d=\"M140 70 Q117 50 143 39 Q151 12 181 28 Q215 14 231 42 Q260 43 249 70Z\" fill=\"white\" stroke=\"#a5b3bd\"/>\n<path d=\"M72 182 Q62 110 137 64 M126 64 L137 64 L133 75\" stroke=\"#316a9d\" fill=\"none\" stroke-width=\"3\" stroke-dasharray=\"5 3\"/>\n<g stroke=\"#316a9d\" stroke-width=\"3\"><path d=\"M167 80l-7 20m24 -20l-7 20m24 -20l-7 20m24 -20l-7 20m-42 10l-7 20m24 -20l-7 20m24 -20l-7 20\"/><path d=\"M294 132 Q260 180 186 202\" fill=\"none\" stroke-width=\"6\"/><path d=\"M195 192 L186 202 L199 207\" fill=\"none\"/></g>\n<g fill=\"white\" stroke=\"#253443\"><circle cx=\"83\" cy=\"125\" r=\"13\"/><circle cx=\"188\" cy=\"51\" r=\"13\"/><circle cx=\"238\" cy=\"115\" r=\"13\"/><circle cx=\"277\" cy=\"180\" r=\"13\"/></g>\n<g font-size=\"15\" font-weight=\"bold\" fill=\"#253443\" text-anchor=\"middle\"><text x=\"83\" y=\"130\">A</text><text x=\"188\" y=\"56\">B</text><text x=\"238\" y=\"120\">C</text><text x=\"277\" y=\"185\">D</text></g></svg><figcaption>Water cycle</figcaption></figure>"
},
{
"s": "r_earth_science_and_astron",
"id": "q123",
"q": "What happens to rainwater that soaks into the ground?",
"t": "open",
"a": "It infiltrates the soil and may become groundwater or be taken up by plants.",
"essay": false,
"fig": "<figure class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 260\" role=\"img\" aria-label=\"Water cycle: A is an upward arrow from a lake; B is in a cloud; C is beside falling rain; D is beside water flowing downhill.\">\n<rect width=\"440\" height=\"260\" fill=\"#e5f2fa\" rx=\"10\"/><circle cx=\"50\" cy=\"45\" r=\"25\" fill=\"#edc251\"/>\n<path d=\"M0 195 Q60 178 143 194 L250 260 H0Z\" fill=\"#79b8de\"/><path d=\"M145 205 L300 85 L440 165 V260 H250Z\" fill=\"#92b48a\"/>\n<path d=\"M265 112 L300 85 L338 108 L312 105 L300 116 L285 106Z\" fill=\"white\"/>\n<path d=\"M140 70 Q117 50 143 39 Q151 12 181 28 Q215 14 231 42 Q260 43 249 70Z\" fill=\"white\" stroke=\"#a5b3bd\"/>\n<path d=\"M72 182 Q62 110 137 64 M126 64 L137 64 L133 75\" stroke=\"#316a9d\" fill=\"none\" stroke-width=\"3\" stroke-dasharray=\"5 3\"/>\n<g stroke=\"#316a9d\" stroke-width=\"3\"><path d=\"M167 80l-7 20m24 -20l-7 20m24 -20l-7 20m24 -20l-7 20m-42 10l-7 20m24 -20l-7 20m24 -20l-7 20\"/><path d=\"M294 132 Q260 180 186 202\" fill=\"none\" stroke-width=\"6\"/><path d=\"M195 192 L186 202 L199 207\" fill=\"none\"/></g>\n<g fill=\"white\" stroke=\"#253443\"><circle cx=\"83\" cy=\"125\" r=\"13\"/><circle cx=\"188\" cy=\"51\" r=\"13\"/><circle cx=\"238\" cy=\"115\" r=\"13\"/><circle cx=\"277\" cy=\"180\" r=\"13\"/></g>\n<g font-size=\"15\" font-weight=\"bold\" fill=\"#253443\" text-anchor=\"middle\"><text x=\"83\" y=\"130\">A</text><text x=\"188\" y=\"56\">B</text><text x=\"238\" y=\"120\">C</text><text x=\"277\" y=\"185\">D</text></g></svg><figcaption>Water cycle</figcaption></figure>"
},
{
"s": "r_earth_science_and_astron",
"id": "q124",
"q": "Where is most of Earth's water located?",
"t": "num",
"a": [
"ocean",
"oceans",
"the oceans"
],
"e": "Answer: Oceans"
},
{
"s": "r_earth_science_and_astron",
"id": "q125",
"q": "Describe one way humans can reduce water pollution.",
"t": "open",
"a": "Example: reduce litter, properly dispose of chemicals, or reduce polluted runoff.",
"essay": false
},
{
"s": "r_physical_science",
"id": "q126",
"q": "What are the three common states of matter?",
"t": "open",
"a": "Solid, liquid and gas.",
"essay": false
},
{
"s": "r_physical_science",
"id": "q127",
"q": "Describe how particles move differently in a solid, liquid and gas.",
"t": "open",
"a": "Solid particles vibrate in relatively fixed positions. Liquid particles move past one another. Gas particles move freely and are farther apart.",
"essay": false
},
{
"s": "r_physical_science",
"id": "q128",
"q": "What happens to water particles when the temperature of water increases?",
"t": "open",
"a": "They generally move faster.",
"essay": false
},
{
"s": "r_physical_science",
"id": "q129",
"q": "Is melting ice a physical change or a chemical change? Explain.",
"t": "open",
"a": "Physical change because it remains water.",
"essay": false
},
{
"s": "r_physical_science",
"id": "q130",
"q": "A sealed container holds 100 grams of water and 20 grams of salt. After the salt dissolves, what is the combined mass of the salt and water?",
"t": "num",
"a": [
"120",
"120 grams"
],
"e": "Answer: 120 grams"
},
{
"s": "r_physical_science",
"id": "q131",
"q": "Name two properties you could use to identify an unknown material.",
"t": "open",
"a": "Any two: hardness, solubility, magnetism, color, conductivity, density or other measurable properties.",
"essay": false
},
{
"s": "r_physical_science",
"id": "q132",
"q": "What force causes a dropped ball to fall toward Earth?",
"t": "num",
"a": [
"gravity",
"gravitational force"
],
"e": "Answer: Gravity"
},
{
"s": "r_scientific_investigation",
"id": "q133",
"q": "You want to find out whether plants grow better in sunlight or shade. How would you design a fair experiment?",
"t": "open",
"a": "Use similar plants with equal water, soil and containers. Change only light exposure and measure growth over the same period.",
"essay": false
},
{
"s": "r_scientific_investigation",
"id": "q134",
"q": "If you were designing a bridge out of popsicle sticks, how could you test its strength?",
"t": "open",
"a": "Add measured amounts of weight gradually and record how much the bridge supports under consistent test conditions.",
"essay": false
},
{
"s": "r_scientific_investigation",
"id": "q135",
"q": "Two water filters are tested using equally muddy water. Filter A removes 80% of the visible particles. Filter B removes 95%. What conclusion can you draw? Does this prove the water is safe to drink?",
"t": "open",
"a": "Filter B removed more visible particles in this test. This does not establish drinking-water safety.",
"essay": false
},
{
"s": "r_geography_and_map_skills",
"id": "q136",
"q": "Name the seven continents.",
"t": "open",
"a": "North America, South America, Europe, Asia, Africa, Australia, Antarctica. Accept Oceania in place of Australia under that convention.",
"essay": false
},
{
"s": "r_geography_and_map_skills",
"id": "q137",
"q": "Name the five oceans.",
"t": "open",
"a": "Pacific, Atlantic, Indian, Arctic, Southern.",
"essay": false
},
{
"s": "r_geography_and_map_skills",
"id": "q138",
"q": "What are the four cardinal directions?",
"t": "open",
"a": "North, south, east, west.",
"essay": false
},
{
"s": "r_geography_and_map_skills",
"id": "q139",
"q": "What is the capital of Massachusetts?",
"t": "num",
"a": [
"Boston"
],
"e": "Answer: Boston"
},
{
"s": "r_geography_and_map_skills",
"id": "q140",
"q": "What is the capital of the United States?",
"t": "num",
"a": [
"Washington DC",
"Washington, D.C.",
"Washington, DC"
],
"e": "Answer: Washington, D.C."
},
{
"s": "r_geography_and_map_skills",
"id": "q141",
"q": "Which ocean borders Massachusetts?",
"t": "num",
"a": [
"Atlantic",
"Atlantic Ocean",
"the Atlantic Ocean"
],
"e": "Answer: Atlantic Ocean"
},
{
"s": "r_geography_and_map_skills",
"id": "q142",
"q": "What is the difference between latitude and longitude?",
"t": "open",
"a": "Latitude measures north or south of the equator. Longitude measures east or west of the prime meridian.",
"essay": false
},
{
"s": "r_geography_and_map_skills",
"id": "q143",
"q": "What is the purpose of a map legend and a map scale?",
"t": "open",
"a": "A legend explains symbols; a scale shows how map distances relate to real distances.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q144",
"q": "Who lived in North America before Europeans arrived?",
"t": "open",
"a": "Indigenous peoples or Native Americans; accept specific Indigenous nations as examples.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q145",
"q": "Why did some European settlers come to North America?",
"t": "open",
"a": "Reasons included religious freedom, economic opportunity, trade and settlement.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q146",
"q": "In what year did the Pilgrims arrive in Plymouth?",
"t": "num",
"a": [
"1620",
"1620"
],
"e": "Answer: 1620"
},
{
"s": "r_colonial_america_and_ame",
"id": "q147",
"q": "How many original colonies formed the United States?",
"t": "num",
"a": [
"13",
"13"
],
"e": "Answer: 13"
},
{
"s": "r_colonial_america_and_ame",
"id": "q148",
"q": "What was the transatlantic slave trade?",
"t": "open",
"a": "The forced transportation and enslavement of Africans across the Atlantic.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q149",
"q": "What did the phrase “no taxation without representation” mean?",
"t": "open",
"a": "Colonists opposed taxation by a Parliament in which they lacked elected representatives.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q150",
"q": "Why did the colonists protest during the Boston Tea Party?",
"t": "open",
"a": "To protest British tea policies and taxation without representation.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q151",
"q": "What was the significance of the Battles of Lexington and Concord?",
"t": "open",
"a": "They marked the beginning of armed fighting in the American Revolutionary War.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q152",
"q": "What was the purpose of the Declaration of Independence?",
"t": "open",
"a": "To declare the colonies' independence from Britain and explain their reasons.",
"essay": false
},
{
"s": "r_colonial_america_and_ame",
"id": "q153",
"q": "Who was the first president of the United States under the Constitution?",
"t": "num",
"a": [
"George Washington"
],
"e": "Answer: George Washington"
},
{
"s": "r_government_and_civics",
"id": "q154",
"q": "What are the three branches of the United States government?",
"t": "open",
"a": "Legislative, executive, judicial.",
"essay": false
},
{
"s": "r_government_and_civics",
"id": "q155",
"q": "What is the main responsibility of each branch of the United States government?",
"t": "open",
"a": "Legislative makes laws; executive carries out laws; judicial interprets laws.",
"essay": false
},
{
"s": "r_government_and_civics",
"id": "q156",
"q": "What is the United States Constitution?",
"t": "open",
"a": "The foundational document establishing the structure and powers of the U.S. government.",
"essay": false
},
{
"s": "r_government_and_civics",
"id": "q157",
"q": "What is the Bill of Rights?",
"t": "open",
"a": "The first ten amendments to the Constitution.",
"essay": false
},
{
"s": "r_government_and_civics",
"id": "q158",
"q": "Name two freedoms protected by the First Amendment.",
"t": "open",
"a": "Any two: speech, religion, press, peaceful assembly, petition.",
"essay": false
},
{
"s": "r_government_and_civics",
"id": "q159",
"q": "Why does the government have a system of checks and balances?",
"t": "open",
"a": "To prevent one branch from gaining too much power.",
"essay": false
},
{
"s": "r_expansion_civil_war_and_",
"id": "q160",
"q": "What was the Louisiana Purchase, and which president was responsible for it?",
"t": "open",
"a": "The 1803 acquisition of a large territory from France under President Thomas Jefferson.",
"essay": false
},
{
"s": "r_expansion_civil_war_and_",
"id": "q161",
"q": "How did westward expansion affect Native American communities?",
"t": "open",
"a": "Displacement, loss of land, forced removal and conflicts; accept supported examples.",
"essay": false
},
{
"s": "r_expansion_civil_war_and_",
"id": "q162",
"q": "What was the central cause of the American Civil War?",
"t": "open",
"a": "Slavery, especially disputes over its continuation and expansion.",
"essay": false
},
{
"s": "r_expansion_civil_war_and_",
"id": "q163",
"q": "What did the Thirteenth Amendment accomplish?",
"t": "open",
"a": "Abolished slavery and involuntary servitude, except as punishment for a crime following conviction. The main abolition point is sufficient at this level.",
"essay": false
},
{
"s": "r_expansion_civil_war_and_",
"id": "q164",
"q": "What was the purpose of the American civil rights movement?",
"t": "open",
"a": "To challenge racial discrimination and secure equal rights and legal protections.",
"essay": false
},
{
"s": "r_expansion_civil_war_and_",
"id": "q165",
"q": "What is the difference between a primary and secondary historical source? Give an example of each.",
"t": "open",
"a": "A primary source provides firsthand evidence, such as a diary. A secondary source analyzes or interprets sources, such as a later history book.",
"essay": false
},
{
"s": "r_adv_percentages_an",
"id": "q166",
"q": "What is 25% of 80?",
"t": "num",
"a": [
"20",
"20"
],
"e": "Answer: 20"
},
{
"s": "r_adv_percentages_an",
"id": "q167",
"q": "Convert 0.35 into a percentage.",
"t": "num",
"a": [
"35",
"35%"
],
"e": "Answer: 35%"
},
{
"s": "r_adv_percentages_an",
"id": "q168",
"q": "Simplify the ratio 12:18.",
"t": "open",
"a": "2:3",
"essay": false
},
{
"s": "r_adv_expressions_an",
"id": "q169",
"q": "Solve for x: x + 7 = 19.",
"t": "num",
"a": [
"12",
"12"
],
"e": "Answer: 12"
},
{
"s": "r_adv_expressions_an",
"id": "q170",
"q": "Solve for x: 4x = 36.",
"t": "num",
"a": [
"9",
"9"
],
"e": "Answer: 9"
},
{
"s": "r_adv_expressions_an",
"id": "q171",
"q": "Evaluate: 3² + 4².",
"t": "num",
"a": [
"25",
"25"
],
"e": "Answer: 25"
},
{
"s": "r_adv_integers",
"id": "q172",
"q": "What is −5 + 8?",
"t": "num",
"a": [
"3",
"3"
],
"e": "Answer: 3"
},
{
"s": "r_adv_integers",
"id": "q173",
"q": "Which is greater: −3 or −7?",
"t": "mc",
"c": [
"−3",
"−7"
],
"a": 0,
"keepOrder": true,
"e": "Answer: −3"
},
{
"s": "r_adv_statistics",
"id": "q174",
"q": "What is the mean of 4, 8, 10 and 14?",
"t": "num",
"a": [
"9",
"9"
],
"e": "Answer: 9"
},
{
"s": "r_adv_statistics",
"id": "q175",
"q": "What is the median of 3, 7, 9, 12 and 15?",
"t": "num",
"a": [
"9",
"9"
],
"e": "Answer: 9"
},
{
"s": "r_adv_geometry",
"id": "q176",
"q": "What is the area of a triangle with a base of 10 inches and a height of 6 inches?",
"t": "num",
"a": [
"30",
"30 square inches"
],
"e": "Answer: 30 square inches"
},
{
"s": "r_adv_rates_fraction",
"id": "q177",
"q": "A car travels 150 miles in three hours. What is its average speed?",
"t": "num",
"a": [
"50",
"50 miles per hour"
],
"e": "Answer: 50 miles per hour"
},
{
"s": "r_adv_rates_fraction",
"id": "q178",
"q": "What is 3/4 ÷ 2/5?",
"t": "num",
"a": [
"1 7/8",
"15/8"
],
"e": "Answer: 1 7/8"
},
{
"s": "r_adv_rates_fraction",
"id": "q179",
"q": "A $40 shirt is discounted by 25%. What is the sale price?",
"t": "num",
"a": [
"30",
"$30"
],
"e": "Answer: $30"
},
{
"s": "r_adv_rates_fraction",
"id": "q180",
"q": "A recipe uses two cups of flour to make eight cookies. How much flour is needed to make 20 cookies?",
"t": "num",
"a": [
"5",
"5 cups"
],
"e": "Answer: 5 cups"
}
]);
B.passages.push(...[
{
"id": "r_bridge",
"sec": "r_read",
"title": "The Broken Bridge",
"genre": "Passage",
"text": "Every afternoon, Oliver took a shortcut through the woods to get home. The path crossed a small wooden bridge that stretched over a shallow creek. One Tuesday, after a night of heavy rain, Oliver discovered that several boards had broken.\n\nHis friend Noah suggested jumping across the creek, but Oliver noticed that the rocks were slippery. He decided they should take the longer route home instead.\n\nThe following Saturday, Oliver returned with his father and some tools. Together, they measured the damaged boards and replaced them. Noah arrived halfway through and offered to help.\n\nBy the end of the afternoon, the bridge was safe again. Oliver smiled as a family crossed it.\n\nHe realized that taking care of something everyone used was more rewarding than simply finding another way around it.",
"qs": [
{
"s": "r_literary_reading_compreh",
"id": "q081",
"q": "Who is the main character?",
"t": "num",
"a": [
"Oliver"
],
"e": "Answer: Oliver"
},
{
"s": "r_literary_reading_compreh",
"id": "q082",
"q": "What caused the problem in the story?",
"t": "open",
"a": "Heavy rain damaged the bridge.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q083",
"q": "Why did Oliver decide not to jump across the creek?",
"t": "open",
"a": "The rocks were slippery.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q084",
"q": "How are Oliver and Noah different at the beginning of the story?",
"t": "open",
"a": "Oliver is cautious; Noah initially suggests taking a risk.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q085",
"q": "What does the word rewarding mean in the final paragraph?",
"t": "open",
"a": "Satisfying or worthwhile.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q086",
"q": "What is the central theme or lesson of the story?",
"t": "open",
"a": "Helping others and taking responsibility for shared resources.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q087",
"q": "Identify one character trait that describes Oliver and provide evidence.",
"t": "open",
"a": "Responsible or thoughtful, supported by his decision to repair the bridge; accept other supported traits.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q088",
"q": "Is the story written in first-person or third-person point of view?",
"t": "mc",
"c": [
"First person",
"Third person"
],
"a": 1,
"keepOrder": true,
"e": "Answer: Third person"
},
{
"s": "r_literary_reading_compreh",
"id": "q089",
"q": "How does Noah's behavior change throughout the story?",
"t": "open",
"a": "He initially suggests jumping across but later helps repair the bridge.",
"essay": false
},
{
"s": "r_literary_reading_compreh",
"id": "q090",
"q": "Summarize the story in three or four sentences.",
"t": "open",
"a": "Mention the damaged bridge, the safer route, and its eventual repair.",
"essay": false
}
]
},
{
"id": "r_trees",
"sec": "r_read",
"title": "Why Cities Need Trees",
"genre": "Passage",
"text": "On a hot summer day, a city street surrounded by buildings and pavement can become much warmer than a nearby park. Pavement absorbs energy from sunlight and releases it as heat. This contributes to a phenomenon known as the urban heat island effect.\n\nTrees help reduce this problem in several ways. Their leaves provide shade, preventing sunlight from directly heating sidewalks and buildings. Trees also release water vapor through a process called transpiration, which can help cool the surrounding air.\n\nTrees provide benefits beyond cooling. Their roots absorb water from the ground, and they can help reduce stormwater runoff. Their branches provide shelter for birds and other animals. Some trees also help remove certain pollutants from the air.\n\nHowever, planting trees in cities requires careful planning. Some species need more space than others, and roots can damage sidewalks if trees are planted in unsuitable locations.\n\nBy choosing appropriate species and maintaining them properly, communities can make neighborhoods cooler, healthier and more comfortable.",
"qs": [
{
"s": "r_informational_reading_co",
"id": "q091",
"q": "What is the main idea of the passage?",
"t": "open",
"a": "Trees benefit cities by cooling neighborhoods and improving the environment.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q092",
"q": "What causes the urban heat island effect described in the passage?",
"t": "open",
"a": "Pavement absorbs sunlight and releases heat.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q093",
"q": "What is transpiration?",
"t": "open",
"a": "The release of water vapor from plants.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q094",
"q": "Identify three benefits of planting trees.",
"t": "open",
"a": "Any three: shade, cooling, reduced runoff, animal shelter, removal of certain air pollutants.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q095",
"q": "Why must cities carefully choose which trees to plant?",
"t": "open",
"a": "Unsuitable trees may need too much space or damage sidewalks.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q096",
"q": "What does the word phenomenon most likely mean?",
"t": "open",
"a": "An observable event or occurrence.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q097",
"q": "Is the author's primary purpose to entertain, inform or persuade?",
"t": "mc",
"c": [
"Entertain",
"Inform",
"Persuade"
],
"a": 1,
"keepOrder": true,
"e": "Answer: Inform"
},
{
"s": "r_informational_reading_co",
"id": "q098",
"q": "Identify a cause-and-effect relationship from the passage.",
"t": "open",
"a": "Example: Tree shade prevents sunlight from directly heating sidewalks. Accept other supported relationships.",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q099",
"q": "Provide a sentence from the passage that supports the idea that trees benefit animals.",
"t": "open",
"a": "“Their branches provide shelter for birds and other animals.”",
"essay": false
},
{
"s": "r_informational_reading_co",
"id": "q100",
"q": "How might planting more trees benefit a neighborhood with very few parks? Use evidence from the passage.",
"t": "open",
"a": "Trees could provide shade, reduce heat, and improve environmental conditions; cite relevant passage details.",
"essay": false
},
{
"s": "r_evidence_based_writing",
"id": "q104",
"q": "Using the passage about trees, explain why communities should consider planting more trees. Include at least two supporting details from the text.",
"t": "open",
"a": "Clear claim, at least two accurate supporting details, organization, and readable mechanics.",
"essay": true,
"rubric": [
"Content and organization: meets the prompt and includes required details or evidence.",
"Language and mechanics: readable, coherent sentences with appropriate grammar, spelling and punctuation."
],
"pts": 2
}
]
},
{
"id": "r_editing",
"sec": "r_write",
"title": "Paragraph to edit",
"genre": "Edit this",
"text": "last saturday me and my brother goed to the beach. we seen three seals swimming in the water they was really close to shore. my mom said dont get too close. it was the best day ever",
"qs": [
{
"s": "r_editing_and_conventions",
"id": "q105",
"q": "Rewrite the paragraph provided, correcting spelling, grammar, punctuation and capitalization errors.",
"t": "open",
"a": "Last Saturday, my brother and I went to the beach. We saw three seals swimming in the water. They were really close to shore. My mom said, “Don't get too close.” It was the best day ever.",
"essay": true,
"rubric": [
"Corrects grammar, pronouns, verb tense and subject-verb agreement while preserving meaning.",
"Corrects capitalization, sentence boundaries, apostrophes and dialogue punctuation."
],
"pts": 2
}
]
}
]);
})();
