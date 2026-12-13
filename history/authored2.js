// History Heroes — expanded stories (Dec 2026).
// Each entry: sections [{h, p}] (read first, then quiz) and custom questions.
// In each question the CORRECT answer is written first (answer: 0); the game shuffles choices.
// New figures need title/emoji/img/region; existing slugs (from library.js) override the old passage.
(function(){
const A = window.HIST_AUTHORED = window.HIST_AUTHORED || [];
const Q = (q, choices, explain) => ({ q, choices, answer: 0, explain });
const add = e => { const i = A.findIndex(x => x.slug === e.slug); if (i >= 0) A[i] = Object.assign({}, A[i], e); else A.push(e); };

// ================= NEW BATCH =================
add({ slug:'jackie_robinson', title:'Jackie Robinson', emoji:'⚾', img:'jackie_robinson.jpg', region:'W',
  sections:[
    { h:'Who was he?', p:"Jackie Robinson was a baseball player who changed American sports forever. He was born in Cairo, Georgia, in 1919 and grew up in Pasadena, California. At UCLA he became the first student there to earn varsity letters in four sports: baseball, basketball, football and track. He later served as an officer in the U.S. Army during World War II." },
    { h:'A game with a color line', p:"In the 1940s, Major League Baseball had an unwritten rule called the color line: Black players were not allowed to play. They had to play in separate Negro Leagues instead, even though many of them were among the best players in the world. Robinson played one season for the Kansas City Monarchs of the Negro Leagues." },
    { h:'Breaking the barrier', p:"Branch Rickey, the leader of the Brooklyn Dodgers, wanted to end the color line. He chose Robinson, but warned him that fans and even other players would shout insults and try to make him fight back. Rickey asked him to have the courage not to fight back, so no one could use his anger as an excuse. On April 15, 1947, Robinson played his first Major League game. That season he faced hate mail, threats and pitches thrown at him, yet he kept his promise and played brilliantly. He won the very first Rookie of the Year award." },
    { h:'Why he matters', p:"Robinson won the National League MVP award in 1949, helped the Dodgers win the 1955 World Series, and was elected to the Baseball Hall of Fame in 1962. After baseball he spoke out for civil rights. In 1997, every Major League team retired his number, 42, forever. Each April 15, on Jackie Robinson Day, every player in the majors wears number 42 to honor him." }
  ],
  questions:[
    Q('What was the "color line" in baseball?', ['An unwritten rule that kept Black players out of the Major Leagues','The chalk line between home plate and first base','A rule about the colors of team uniforms','A line fans waited in to buy tickets'], 'The color line was an unfair, unwritten rule that kept Black players out of Major League Baseball.'),
    Q('Which team did Jackie Robinson join in 1947?', ['The Brooklyn Dodgers','The Boston Red Sox','The New York Yankees','The Kansas City Monarchs'], 'He debuted with the Brooklyn Dodgers on April 15, 1947.'),
    Q('What did Branch Rickey ask Robinson to do when people insulted him?', ['Have the courage not to fight back','Quit the team right away','Shout back louder','Only play in away games'], 'Rickey asked for the courage not to fight back, so no one could use Robinson\'s anger as an excuse.'),
    Q('Why do you think not fighting back took MORE courage than fighting?', ['He had to stay calm and keep playing while being treated unfairly','Fighting back was against baseball rules about bats','He was not strong enough to fight','His coach would have taken his glove'], 'Staying calm under unfair treatment, day after day, took enormous self-control and bravery.'),
    Q('What award did Robinson win in his first season?', ['Rookie of the Year','The Nobel Peace Prize','The Heisman Trophy','The Stanley Cup'], 'He won the very first Rookie of the Year award in 1947.'),
    Q('How does baseball honor him every April 15?', ['Every player wears number 42','Games are cancelled for the day','Teams play with red baseballs','Only Dodgers games are played'], 'On Jackie Robinson Day, every Major League player wears his number, 42.'),
    Q('What is the BIG idea of this story?', ['One brave person helped open the door for others and changed a whole sport','Baseball is the oldest sport in the world','UCLA has the best sports teams','The Army needed baseball players'], 'Robinson broke the color line, and many Black athletes followed through the door he opened.')
  ] });

add({ slug:'helen_keller', title:'Helen Keller', emoji:'🤲', img:'helen_keller.jpg', region:'W',
  sections:[
    { h:'A sudden silence', p:"Helen Keller was born in Tuscumbia, Alabama, in 1880. When she was about 19 months old, a serious illness left her unable to see or hear. Without words, she couldn't tell anyone what she wanted, and she often became frustrated and wild. Many people at the time believed a child who was deaf and blind could never learn." },
    { h:'The teacher who changed everything', p:"In 1887, a young teacher named Anne Sullivan arrived. Sullivan was nearly blind herself. She spelled words into Helen's hand using finger letters. At first Helen didn't understand that the shapes meant things. Then one day at a water pump, Sullivan spelled W-A-T-E-R into one of Helen's hands while cool water poured over the other. Suddenly Helen understood: everything had a name! By that night she had learned about 30 words." },
    { h:'Learning everything', p:"Helen learned to read Braille, a system of raised dots read with the fingers, and even learned to speak. In 1904 she graduated from Radcliffe College in Cambridge, Massachusetts, becoming the first deafblind person to earn a bachelor's degree. Anne Sullivan sat beside her in class, spelling the lectures into her hand." },
    { h:'A voice for others', p:"Keller wrote 14 books, including The Story of My Life, and traveled to more than 35 countries. She spoke up for people with disabilities, for women's right to vote and for fair treatment of workers. She helped raise money for the American Foundation for the Blind. In 1964 she received the Presidential Medal of Freedom, one of the highest honors in the United States." }
  ],
  questions:[
    Q('What happened to Helen Keller when she was a baby?', ['An illness left her unable to see or hear','She moved to England','She broke her leg','She lost her voice from singing'], 'At about 19 months old, an illness left her deaf and blind.'),
    Q('Who was Anne Sullivan?', ['Helen\'s teacher, who spelled words into her hand','Helen\'s older sister','A doctor who cured her eyes','The president of Radcliffe College'], 'Anne Sullivan was the teacher who used finger spelling to teach Helen language.'),
    Q('What happened at the water pump?', ['Helen understood that finger-spelled words were names for things','Helen learned to swim','Helen got her sight back','Helen fell and hurt her hand'], 'Feeling water while Sullivan spelled W-A-T-E-R, Helen realized everything had a name.'),
    Q('What is Braille?', ['Raised dots that people read with their fingers','A type of sign language for the hands','A kind of hearing aid','A school in Alabama'], 'Braille is a reading system of raised dots read by touch.'),
    Q('What was special about Helen\'s graduation in 1904?', ['She was the first deafblind person to earn a bachelor\'s degree','She was the youngest student ever','She graduated without reading any books','She was the first woman at any college'], 'She was the first deafblind person to earn a bachelor\'s degree.'),
    Q('Which word BEST describes Helen and Anne Sullivan\'s work together?', ['Patient','Careless','Quick','Lazy'], 'Learning language through touch took years of patient work by both of them.'),
    Q('How did Helen Keller help other people?', ['She spoke up for people with disabilities, women and workers','She built hospitals for animals','She invented the telephone','She became a famous singer'], 'She used her fame to speak up for people with disabilities and others treated unfairly.'),
    Q('What is the main lesson of Helen Keller\'s life?', ['People can achieve amazing things when they get the right help and never give up','Only people who can see can learn','Teachers should give up on hard students','Writing books is easy'], 'With a great teacher and her own determination, Helen did what many said was impossible.')
  ] });

add({ slug:'ruby_bridges', title:'Ruby Bridges', emoji:'🎒', img:'ruby_bridges.jpg', region:'W',
  sections:[
    { h:'A first grader makes history', p:"Ruby Bridges was born in Tylertown, Mississippi, in 1954, and her family moved to New Orleans, Louisiana. In 1954, the Supreme Court ruled in Brown v. Board of Education that separating schools by race was unconstitutional. But many schools in the South still refused to let Black and white children learn together." },
    { h:'November 14, 1960', p:"When Ruby was six, she passed a test to attend William Frantz Elementary, an all-white school. On her first day, four U.S. federal marshals walked her past crowds of angry adults who shouted at her. Many white parents pulled their children out of the school. For most of that year, Ruby was the only student in her class." },
    { h:'A teacher who stayed', p:"One teacher, Barbara Henry, who had come from Boston, agreed to teach Ruby. The two spent the year together, just the two of them, learning reading and math. Ruby never missed a day of school. Her family paid a price: her father lost his job, and her grandparents had to leave the farm where they worked. But neighbors helped too, babysitting, watching the house and walking behind the marshals' car." },
    { h:'Her legacy', p:"The next year, more students came back, and Ruby kept going to William Frantz through elementary school. The artist Norman Rockwell painted her famous walk in a picture called The Problem We All Live With. As an adult, Ruby Bridges started a foundation to teach respect and to stand against racism. She says racism is something children are taught, and that kids can choose kindness instead." }
  ],
  questions:[
    Q('How old was Ruby Bridges when she started at William Frantz Elementary?', ['Six','Twelve','Sixteen','Four'], 'She was six years old, in first grade.'),
    Q('Why did Ruby need federal marshals to walk her to school?', ['Angry crowds were shouting at her because she was integrating the school','She was a famous movie star','The school was very far away','She was the school principal\'s daughter'], 'Marshals protected her from crowds who opposed integrating the school.'),
    Q('What did the Supreme Court decide in Brown v. Board of Education?', ['Separating schools by race was unconstitutional','Every school needs a library','Children must start school at six','Teachers must come from Boston'], 'The 1954 ruling said racially separate public schools were unconstitutional.'),
    Q('Who was Barbara Henry?', ['The teacher who taught Ruby all year','One of the marshals','Ruby\'s mother','The painter of a famous picture'], 'Barbara Henry, a teacher from Boston, taught Ruby one-on-one.'),
    Q('Why was Ruby the only student in her class for most of the year?', ['Many white parents took their children out of the school','The school had only one desk','Ruby was too smart for other classes','It was summer school'], 'Many parents pulled their children out rather than have them learn with a Black student.'),
    Q('What does it tell you that Ruby never missed a day of school?', ['She was brave and determined','She did not like being at home','School was very easy for her','She was not allowed to stay home sick'], 'Going every day despite the crowds shows great courage and determination.'),
    Q('Which detail shows that some people helped the Bridges family?', ['Neighbors babysat, watched the house and walked behind the marshals\' car','Her father lost his job','Crowds shouted at her','Parents pulled their kids out'], 'Neighbors showed support in many small ways.'),
    Q('What is Ruby Bridges\' message to kids today?', ['Racism is learned, and kids can choose kindness instead','School is not important','Only adults can change the world','Stay away from people who are different'], 'She teaches that kindness and respect can be chosen.')
  ] });

add({ slug:'malala_yousafzai', title:'Malala Yousafzai', emoji:'📚', img:'malala_yousafzai.jpg', region:'W',
  sections:[
    { h:'A girl who loved school', p:"Malala Yousafzai was born in 1997 in the Swat Valley of Pakistan. Her father ran a school, and Malala loved learning. When she was about 11, a violent group called the Taliban took control of her area and began banning girls from going to school." },
    { h:'Speaking up', p:"Malala refused to stay quiet. Using a pen name, she wrote a blog for the BBC about life under the Taliban and why girls deserve an education. She gave interviews on TV and became known as a brave voice for girls' schooling." },
    { h:'Attacked, but not silenced', p:"In October 2012, when Malala was 15, a gunman stopped her school bus and shot her. She was flown to a hospital in Birmingham, England, and amazingly she recovered. Instead of making her quiet, the attack made her voice even louder around the world. On her 16th birthday she spoke at the United Nations. She said: 'One child, one teacher, one book, one pen can change the world.'" },
    { h:'The youngest Nobel winner', p:"In 2014, at age 17, Malala shared the Nobel Peace Prize, making her the youngest Nobel Prize winner ever. She and her father started the Malala Fund, which works to help girls around the world get 12 years of free, safe schooling. She later graduated from Oxford University in England." }
  ],
  questions:[
    Q('What did the Taliban try to stop in Malala\'s valley?', ['Girls going to school','People playing soccer','Farmers growing food','Families taking trips'], 'The Taliban began banning girls from going to school.'),
    Q('How did Malala first speak up as a young girl?', ['She wrote a blog for the BBC using a pen name','She ran for president','She wrote a letter to her teacher','She painted a mural'], 'She wrote a BBC blog under a pen name about life under the Taliban.'),
    Q('Why might Malala have used a pen name at first?', ['To stay safe while she spoke out','Because she didn\'t like her real name','Her teacher made her','So she could win a contest'], 'Speaking out was dangerous, so a pen name helped protect her.'),
    Q('What happened after Malala was attacked?', ['She recovered and her voice became even louder','She stopped speaking about schools','She moved to the Swat Valley','She became a doctor'], 'The attack made the world listen to her message even more.'),
    Q('What did Malala say at the United Nations?', ['"One child, one teacher, one book, one pen can change the world."','"Never go to school."','"Only adults can make change."','"I have a dream."'], 'Her famous words show how powerful education can be.'),
    Q('What record did Malala set in 2014?', ['Youngest Nobel Prize winner ever','First girl to fly a plane','Fastest runner in Pakistan','Youngest United Nations leader'], 'At 17, she became the youngest Nobel Prize winner ever.'),
    Q('What does the Malala Fund work for?', ['Helping girls everywhere get 12 years of free, safe school','Building soccer stadiums','Protecting wild animals','Making movies'], 'The fund works so every girl can get 12 years of free, safe education.'),
    Q('What is the main idea of Malala\'s story?', ['Education is a right worth standing up for, even when it\'s hard','School is only for boys','Being quiet keeps everyone safe','Prizes are the most important thing'], 'Malala showed that the right to learn is worth speaking up for.')
  ] });

add({ slug:'wangari_maathai', title:'Wangari Maathai', emoji:'🌳', img:'wangari_maathai.jpg', region:'W',
  sections:[
    { h:'Growing up near the trees', p:"Wangari Maathai was born in 1940 in Nyeri, Kenya. As a child she fetched water from a stream near a fig tree and watched tadpoles in the clear water. Later she studied biology in the United States and became the first woman in East and Central Africa to earn a PhD." },
    { h:'A problem she could see', p:"Back home, Maathai noticed that many forests had been cut down. Streams were drying up, soil was washing away and women had to walk farther and farther to find firewood and clean water. She realized that the health of the land and the lives of families were connected." },
    { h:'The Green Belt Movement', p:"In 1977 she started the Green Belt Movement. Its idea was simple: pay women a small amount to plant trees and care for them. Trees would hold the soil, protect water, and give firewood and fruit. Over the years, the movement planted more than 51 million trees in Kenya. Maathai also stood up to powerful leaders when they tried to destroy parks and forests, even when it meant being arrested." },
    { h:'A prize for peace', p:"In 2004, Wangari Maathai became the first African woman to win the Nobel Peace Prize. The committee said caring for the environment helps keep peace, because people fight over land and water when they run short. She liked to tell a story about a tiny hummingbird carrying drops of water to put out a forest fire, saying: 'I will be a hummingbird. I will do the best I can.'" }
  ],
  questions:[
    Q('What problem did Wangari Maathai notice in Kenya?', ['Forests were cut down, so streams dried up and soil washed away','There were too many schools','People had too much firewood','It snowed too much'], 'Cutting forests hurt the water, soil and families.'),
    Q('What was the Green Belt Movement\'s main idea?', ['Paying women to plant and care for trees','Building tall buildings','Painting stripes on roads','Selling green clothes'], 'Women were paid a little to plant and care for trees.'),
    Q('About how many trees has the Green Belt Movement planted?', ['More than 51 million','About 100','Exactly 1,977','Fewer than 1,000'], 'The movement planted more than 51 million trees.'),
    Q('Why did planting trees help families?', ['Trees protect water and soil and give firewood and fruit','Trees make the weather hotter','Trees keep animals away','Trees replace schools'], 'Healthy trees meant clean water, good soil, fuel and food.'),
    Q('What record did Maathai set in 2004?', ['First African woman to win the Nobel Peace Prize','First person to climb Mount Kenya','First woman to drive in Kenya','Youngest teacher in Africa'], 'She was the first African woman to win the Nobel Peace Prize.'),
    Q('Why did the Nobel committee connect the environment with peace?', ['People often fight over land and water when they run short','Trees are quiet','Forests are good places for meetings','Peace prizes are green'], 'Protecting resources can prevent conflict.'),
    Q('What does the hummingbird story teach?', ['Do the best you can, even if your part seems small','Birds are faster than elephants','Fires can\'t be stopped','Only big animals can help'], 'Every small effort matters.'),
    Q('Which word best describes Wangari Maathai?', ['Determined','Lazy','Selfish','Forgetful'], 'She kept planting and speaking up even when powerful people opposed her.')
  ] });

add({ slug:'clara_barton', title:'Clara Barton', emoji:'⛑️', img:'clara_barton.jpg', region:'W',
  sections:[
    { h:'A shy girl from Massachusetts', p:"Clara Barton was born in Oxford, Massachusetts, on Christmas Day, 1821. She was shy as a child, but when her brother David was badly hurt in a fall, 11-year-old Clara cared for him for two years. She discovered she was good at helping people who were sick or hurt. She became a teacher and started one of the first free public schools in New Jersey." },
    { h:'The Angel of the Battlefield', p:"During the Civil War, Barton gathered bandages, food and medicine and brought them right to the battlefields, where soldiers needed help most. At the Battle of Antietam in 1862, a bullet passed through her sleeve and killed the soldier she was helping, but she kept working. Grateful soldiers called her the 'Angel of the Battlefield.'" },
    { h:'Finding missing soldiers', p:"After the war, thousands of families didn't know what had happened to their sons and husbands. With permission from President Abraham Lincoln, Barton started an office to find missing soldiers. Her team answered more than 63,000 letters and identified over 22,000 missing men." },
    { h:'Founding the American Red Cross', p:"While in Europe, Barton learned about the International Red Cross, which helped people hurt in wars. She worked for years to bring the idea home, and in 1881 she founded the American Red Cross and led it for 23 years. She also pushed for it to help after disasters like floods, fires and hurricanes, not just wars. Today the Red Cross still gives blood, shelter and food to people in need." }
  ],
  questions:[
    Q('Where was Clara Barton born?', ['Oxford, Massachusetts','London, England','New Orleans, Louisiana','Paris, France'], 'She was born in Oxford, Massachusetts, on Christmas Day, 1821.'),
    Q('How did Clara first learn she was good at caring for people?', ['She nursed her injured brother for two years','She went to medical school at 8','She worked in a hospital as a baby','She read about it in a book'], 'She cared for her brother David after his fall.'),
    Q('Why did soldiers call her the "Angel of the Battlefield"?', ['She brought supplies and care right to the battlefields','She sang to them at night','She had wings on her uniform','She was a general'], 'She helped wounded soldiers right where they fell.'),
    Q('What detail shows how dangerous her work was?', ['A bullet passed through her sleeve at Antietam','She worked in a school','She wrote many letters','She traveled to Europe'], 'A bullet went through her sleeve while she was helping a soldier.'),
    Q('What did Barton\'s office do after the Civil War?', ['Found missing soldiers for their families','Built new railroads','Trained new soldiers','Printed money'], 'Her team identified more than 22,000 missing men.'),
    Q('What organization did she found in 1881?', ['The American Red Cross','The Girl Scouts','The U.S. Army','Harvard University'], 'She founded the American Red Cross.'),
    Q('What important change did Barton make to the Red Cross idea?', ['It also helps after disasters like floods and hurricanes','It only helps soldiers','It only works in Europe','It sells medicine'], 'She pushed for the Red Cross to help in disasters, not just wars.'),
    Q('What is the main idea of Clara Barton\'s story?', ['One caring person can build something that helps millions','Teachers should never change jobs','Wars are good for nurses','Shy people can\'t be leaders'], 'Her caring work grew into an organization that still helps millions.')
  ] });

add({ slug:'paul_revere', title:'Paul Revere', emoji:'🏮', img:'paul_revere.jpg', region:'W',
  sections:[
    { h:'A Boston silversmith', p:"Paul Revere was born in Boston in 1735. Like his father, he became a silversmith, making beautiful silver cups, bowls and spoons. He also made copper engravings, false teeth and later bells and copper sheets for ships. He was a busy craftsman and a father of 16 children." },
    { h:'A Patriot messenger', p:"In the 1770s, many colonists were angry about British taxes and soldiers in Boston. Revere joined the Sons of Liberty, a group of Patriots, and took part in the Boston Tea Party in 1773. Because he was a fast, trusted rider, he often carried secret messages between towns." },
    { h:'The midnight ride', p:"On the night of April 18, 1775, Patriots learned that British soldiers were marching to arrest leaders Samuel Adams and John Hancock in Lexington and seize weapons in Concord. Lanterns were hung in Boston's Old North Church to signal that the soldiers were crossing by water: 'one if by land, two if by sea.' Revere rowed across the Charles River and rode toward Lexington, warning colonists along the way. Other riders, including William Dawes and Samuel Prescott, rode too. Revere was captured before reaching Concord, but Prescott got through." },
    { h:'Why we remember him', p:"Because of the warnings, local militia were ready when the British arrived. The battles of Lexington and Concord on April 19 began the American Revolution. In 1860, the poet Henry Wadsworth Longfellow wrote 'Paul Revere's Ride,' which made him famous, though the poem left out the other riders. Revere's house still stands in Boston's North End, the oldest house in downtown Boston." }
  ],
  questions:[
    Q('What was Paul Revere\'s job?', ['Silversmith','Ship captain','Teacher','Doctor'], 'He was a silversmith, like his father.'),
    Q('What did the lanterns in the Old North Church mean?', ['How the British soldiers were traveling: by land or by sea','What time it was','That the church was open','That it was going to rain'], '"One if by land, two if by sea" signaled the soldiers\' route.'),
    Q('Why were British soldiers marching toward Lexington and Concord?', ['To arrest Patriot leaders and seize weapons','To go to a parade','To find Paul Revere\'s silver','To build a new fort in Boston'], 'They planned to arrest Samuel Adams and John Hancock and take the colonists\' weapons.'),
    Q('What happened to Revere before he reached Concord?', ['He was captured','He fell asleep','He got lost in the woods','He turned back home'], 'He was captured, but Samuel Prescott got through.'),
    Q('Which detail shows Revere did not act alone?', ['William Dawes and Samuel Prescott also rode','He made silver cups','He had 16 children','His house is still standing'], 'Several riders spread the warning together.'),
    Q('Why was the midnight ride important?', ['Militia were ready when the British arrived, and the Revolution began','It ended the American Revolution','It made silver more valuable','It started the Boston Tea Party'], 'The warnings helped colonists prepare for the battles that started the Revolution.'),
    Q('How did a poem change how people remember Revere?', ['Longfellow\'s poem made him famous but left out the other riders','The poem said he never rode','It was written by Revere himself','It was about the Tea Party'], 'Longfellow\'s 1860 poem made Revere famous, though it wasn\'t the full story.'),
    Q('What is one lesson from this story?', ['Big events often depend on many people working together','Poems always tell the whole truth','Silversmiths make the best soldiers','Only famous people matter in history'], 'The ride succeeded because many people shared the work.')
  ] });

add({ slug:'phillis_wheatley', title:'Phillis Wheatley', emoji:'🪶', img:'phillis_wheatley.jpg', region:'W',
  sections:[
    { h:'Stolen from home', p:"Phillis Wheatley was born in West Africa around 1753. When she was about seven years old, she was kidnapped, put on a slave ship and brought to Boston in 1761. A Boston family named Wheatley bought her and named her after the ship that carried her, the Phillis." },
    { h:'A remarkable learner', p:"The Wheatleys' daughter taught Phillis to read. In about 16 months, she could read the Bible and difficult books in English, and she later learned Latin and Greek. This was very unusual, because most enslaved people were not allowed to learn to read at all. By age 13 she had published her first poem." },
    { h:'Proving herself', p:"Many people at the time did not believe an African woman could write poetry. In 1772, a group of 18 important Boston men questioned her to test whether she had really written her poems. They signed a statement saying she had. In 1773, her book Poems on Various Subjects, Religious and Moral was published in London. She was the first African American woman to publish a book of poetry." },
    { h:'Freedom and legacy', p:"Soon after her book came out, Wheatley was freed. She wrote a poem honoring George Washington, and he invited her to visit him in 1776. Her life was hard after that, and she died young, around age 31. But her poems proved that talent has nothing to do with skin color, and she opened the door for generations of Black writers." }
  ],
  questions:[
    Q('How did Phillis Wheatley come to Boston?', ['She was kidnapped from West Africa and brought on a slave ship','Her family moved there for work','She came to go to college','She sailed there as a ship captain'], 'She was kidnapped as a child and brought on the ship Phillis.'),
    Q('Why was it unusual that Phillis learned to read?', ['Most enslaved people were not allowed to learn to read','Books did not exist in Boston','Reading was only for kings','There were no teachers in America'], 'Enslaved people were usually kept from learning to read.'),
    Q('Why did 18 Boston men question her in 1772?', ['Many people didn\'t believe an African woman could write poetry','She had broken a law','They wanted to hire her','She was running for office'], 'They doubted she wrote her own poems, then signed a statement that she had.'),
    Q('What "first" did Phillis Wheatley achieve?', ['First African American woman to publish a book of poetry','First woman to sail across the ocean','First president of a college','First person to write in Latin'], 'Her 1773 book made her the first African American woman to publish a poetry book.'),
    Q('Which famous American invited Wheatley to visit?', ['George Washington','Abraham Lincoln','Paul Revere','Benjamin Franklin'], 'Washington invited her after she wrote a poem honoring him.'),
    Q('What did Wheatley\'s poems prove?', ['Talent has nothing to do with skin color','Only rich people can write','Poems must be about the ocean','Latin is easier than English'], 'Her success challenged unfair beliefs about African people.'),
    Q('How did Phillis get her name?', ['She was named after the ship that carried her','She chose it herself at age 13','It was her African name','It came from a poem'], 'The Wheatleys named her after the slave ship Phillis.')
  ] });

add({ slug:'mary_anning', title:'Mary Anning', emoji:'🦴', img:'mary_anning.jpg', region:'W',
  sections:[
    { h:'Fossil hunter by the sea', p:"Mary Anning was born in 1799 in Lyme Regis, a town on the southern coast of England. The crumbling cliffs there are full of fossils from the time of the dinosaurs. Mary's family was poor, and her father taught her to hunt for fossils on the beach to sell to tourists. The work was dangerous, because cliffs could collapse in storms." },
    { h:'An amazing discovery', p:"When Mary was about 12, she and her brother Joseph found the skeleton of a giant sea reptile with a long snout and huge eyes. It was an ichthyosaur, which means 'fish lizard.' It was one of the first complete ichthyosaur skeletons ever found and amazed scientists." },
    { h:'More firsts', p:"Mary kept searching. In 1823 she found the first complete skeleton of a plesiosaur, a sea reptile with a long neck and paddle-shaped flippers. She also found an early flying reptile called a pterosaur. She studied what she found, learned anatomy, and figured out that strange stones called coprolites were really fossil dung, which showed what ancient animals ate." },
    { h:'Left out, then remembered', p:"Even though Mary knew more about fossils than many experts, she was not allowed to join the Geological Society of London, because women weren't accepted. Scientists often wrote about her discoveries without giving her credit. Today she is remembered as one of the most important fossil hunters ever, and her finds helped people understand that animals can go extinct and that Earth is very old." }
  ],
  questions:[
    Q('Why were there so many fossils near Lyme Regis?', ['The crumbling cliffs were full of fossils from long ago','Tourists buried them there','Scientists hid them','A museum fell into the sea'], 'The cliffs held fossils from the age of the dinosaurs.'),
    Q('Why did Mary\'s family hunt for fossils?', ['They were poor and sold fossils to tourists','It was their school homework','The king ordered them to','They were building a house'], 'Selling fossils helped her poor family earn money.'),
    Q('What did Mary and her brother find when she was about 12?', ['An ichthyosaur skeleton','A gold coin','A shipwreck','A living dinosaur'], 'They found one of the first complete ichthyosaur skeletons.'),
    Q('What is a plesiosaur?', ['A sea reptile with a long neck and paddle-like flippers','A flying insect','A kind of seashell','A modern whale'], 'Mary found the first complete plesiosaur skeleton in 1823.'),
    Q('What did Mary figure out about coprolites?', ['They were fossil dung that showed what ancient animals ate','They were dinosaur eggs','They were magic stones','They were pieces of the cliff'], 'Coprolites revealed ancient animals\' diets.'),
    Q('Why couldn\'t Mary join the Geological Society of London?', ['Women were not accepted','She was too young','She didn\'t like science','She lived too far away'], 'The society didn\'t accept women at the time.'),
    Q('How did Mary\'s discoveries change science?', ['They helped show that animals can go extinct and Earth is very old','They proved dinosaurs still live','They showed fossils are fake','They explained how to build cliffs'], 'Her finds helped scientists understand extinction and Earth\'s long history.'),
    Q('What word best describes Mary Anning?', ['Curious','Bored','Careless','Shy about learning'], 'She kept searching and studying throughout her life.')
  ] });

add({ slug:'roberto_clemente', title:'Roberto Clemente', emoji:'🏟️', img:'roberto_clemente.jpg', region:'W',
  sections:[
    { h:'From Puerto Rico to the Pirates', p:"Roberto Clemente was born in Carolina, Puerto Rico, in 1934, the youngest of seven children. As a boy he practiced by hitting bottle caps with a broomstick and throwing a ball against walls. In 1955 he joined the Pittsburgh Pirates, where he would play his whole 18-season career." },
    { h:'A superstar on the field', p:"Clemente had a powerful throwing arm from right field and won 12 Gold Glove awards for his defense. He helped the Pirates win the World Series in 1960 and 1971, and was named MVP of the 1971 World Series. In 1972, he got his 3,000th hit, a goal reached by only a few players in history." },
    { h:'Facing unfair treatment', p:"As a Black Latino player who was still learning English, Clemente faced racism and was sometimes mocked by reporters. He spoke out proudly for Latino and Black players and insisted on being treated with respect. Many young players from Latin America saw him as a hero." },
    { h:'A life of helping', p:"Clemente spent his off-seasons running free baseball clinics for kids and helping people in need. In December 1972, a huge earthquake struck Nicaragua. When he heard that supplies weren't reaching people, he decided to go himself. On December 31, 1972, the plane carrying him and relief supplies crashed, and he died. The next year he became the first Latin American player in the Hall of Fame. Today, the Roberto Clemente Award honors the MLB player who best shows sportsmanship and community service." }
  ],
  questions:[
    Q('How did young Roberto practice baseball?', ['Hitting bottle caps with a broomstick','Playing video games','Only watching games on TV','Using a professional batting machine'], 'He practiced creatively with bottle caps and a broomstick.'),
    Q('Which team did Clemente play for his whole career?', ['The Pittsburgh Pirates','The Boston Red Sox','The Brooklyn Dodgers','The New York Mets'], 'He played all 18 seasons for the Pirates.'),
    Q('What milestone did he reach in 1972?', ['His 3,000th hit','His first home run','1,000 stolen bases','Becoming team owner'], 'He got his 3,000th hit in 1972.'),
    Q('How did Clemente respond to unfair treatment?', ['He spoke out proudly and demanded respect','He quit baseball','He stopped speaking Spanish','He changed his name'], 'He spoke up for Latino and Black players.'),
    Q('Why was Clemente on the plane to Nicaragua?', ['To make sure earthquake relief supplies reached people','To play an exhibition game','To go on vacation','To sign a new contract'], 'He wanted to make sure help reached earthquake survivors.'),
    Q('What "first" did Clemente achieve in 1973?', ['First Latin American player in the Hall of Fame','First player to win a Gold Glove','First Pirates player ever','First baseball coach in Nicaragua'], 'He became the first Latin American player in the Hall of Fame.'),
    Q('What does the Roberto Clemente Award honor today?', ['Sportsmanship and community service','The most home runs','The fastest pitcher','The best team uniform'], 'It honors the player who best shows sportsmanship and service.'),
    Q('What is the BIG idea of Clemente\'s story?', ['Being great means helping others, not just winning games','Baseball is more important than people','Stars should only care about stats','Practice isn\'t needed'], 'Clemente is remembered as much for his kindness as his playing.')
  ] });

// ================= EXPANDED FAVORITES (override older short passages) =================
add({ slug:'martin_luther_king_jr',
  sections:[
    { h:'Growing up under segregation', p:"Martin Luther King Jr. was born in Atlanta, Georgia, in 1929. At the time, Southern states had segregation laws that forced Black and white people to use separate schools, restaurants, water fountains and even seats on buses. As a boy, King lost a white friend whose parents said the two could no longer play together. He never forgot how unfair that felt." },
    { h:'A preacher with a plan', p:"King became a minister like his father and grandfather. He studied the ideas of Mahatma Gandhi, who had used nonviolent protest in India. King believed that peaceful action, like marches, boycotts and sit-ins, could change unfair laws without hurting anyone, and that love was stronger than hate." },
    { h:'The movement grows', p:"In 1955, after Rosa Parks was arrested in Montgomery, Alabama, King helped lead the Montgomery Bus Boycott, when Black residents refused to ride city buses for 381 days. It ended when the Supreme Court ruled bus segregation illegal. In 1963 he spoke to about 250,000 people at the March on Washington, giving his 'I Have a Dream' speech, in which he hoped his four children would be judged 'by the content of their character,' not the color of their skin." },
    { h:'His legacy', p:"King's work helped pass the Civil Rights Act of 1964 and the Voting Rights Act of 1965. In 1964, at 35, he became one of the youngest people to win the Nobel Peace Prize. He was killed in 1968 in Memphis, Tennessee, but his wife, Coretta Scott King, continued his work. Since 1986, the United States has honored him with a national holiday on the third Monday of January." }
  ],
  questions:[
    Q('What were segregation laws?', ['Laws that forced Black and white people to use separate places','Laws about how fast to drive','Laws that let everyone vote','Laws about building churches'], 'Segregation laws separated people by race in schools, restaurants, buses and more.'),
    Q('Whose ideas about nonviolent protest inspired King?', ['Mahatma Gandhi','Abraham Lincoln','George Washington','Paul Revere'], 'King studied Gandhi\'s peaceful protests in India.'),
    Q('Which of these is an example of nonviolent protest?', ['A boycott','A sword fight','Breaking windows','Starting a war'], 'Boycotts, marches and sit-ins are peaceful ways to protest.'),
    Q('How long did the Montgomery Bus Boycott last?', ['381 days','One afternoon','Ten years','One week'], 'Black residents refused to ride buses for 381 days.'),
    Q('What did King hope for in his "I Have a Dream" speech?', ['That his children would be judged by their character, not their skin color','That everyone would move to Washington','That buses would go faster','That he would become president'], 'He dreamed of people being judged by the content of their character.'),
    Q('Which laws did King\'s work help pass?', ['The Civil Rights Act and the Voting Rights Act','The Bill of Rights','The Constitution','The Declaration of Independence'], 'His work helped pass the Civil Rights Act (1964) and Voting Rights Act (1965).'),
    Q('Why did King believe in peaceful protest?', ['He believed love was stronger than hate and change could come without hurting anyone','He thought protests should be secret','He didn\'t think laws could change','He wanted to avoid crowds'], 'He believed nonviolence could change unfair laws.'),
    Q('How does the U.S. honor King today?', ['A national holiday on the third Monday of January','A holiday on July 4','By closing all buses','With a holiday in summer'], 'Martin Luther King Jr. Day is the third Monday of January.')
  ] });

add({ slug:'rosa_parks',
  sections:[
    { h:'Life in Montgomery', p:"Rosa Parks was born in Tuskegee, Alabama, in 1913. She worked as a seamstress in Montgomery, Alabama. In Montgomery, city buses were segregated: Black riders had to sit in the back, and if the white section filled up, they had to give up their seats. Parks was also a longtime member of the NAACP, a group that fought for civil rights, and served as its local secretary." },
    { h:'December 1, 1955', p:"After a long day of work, Parks sat on a bus in the first row of the 'colored' section. When the white section filled, the driver told her and three others to stand. The others moved. Parks stayed seated. She was arrested and fined. She later said she wasn't just physically tired: 'The only tired I was, was tired of giving in.'" },
    { h:'A city stops riding', p:"Her arrest sparked the Montgomery Bus Boycott. Black residents, who were most of the bus riders, walked, carpooled and shared rides instead of taking buses, for 381 days. A young minister, Martin Luther King Jr., was chosen to lead it. In 1956, the Supreme Court ruled that segregation on buses was unconstitutional." },
    { h:'The mother of the movement', p:"Parks and her husband lost their jobs and received threats, so they moved to Detroit, Michigan, where she kept working for civil rights for decades. She received the Presidential Medal of Freedom and the Congressional Gold Medal. When she died in 2005, she became the first woman to lie in honor in the U.S. Capitol. She is often called 'the mother of the civil rights movement.'" }
  ],
  questions:[
    Q('What was the rule on Montgomery\'s buses?', ['Black riders had to sit in back and give up seats to white riders','Everyone could sit anywhere','Only children could sit','Buses were free for everyone'], 'Buses were segregated, and Black riders had to give up seats.'),
    Q('What did Rosa Parks do on December 1, 1955?', ['She refused to give up her bus seat','She drove the bus','She started a new bus company','She moved to Detroit'], 'She stayed seated when told to stand.'),
    Q('What did Parks mean by "tired of giving in"?', ['She was tired of accepting unfair treatment','She needed a nap','She was tired of riding buses','She wanted to go home'], 'Her refusal was about injustice, not just being tired from work.'),
    Q('What was the NAACP?', ['A group that fought for civil rights','A bus company','A sewing club','A sports team'], 'Parks was an active member of the NAACP, a civil rights group.'),
    Q('What happened because of her arrest?', ['The Montgomery Bus Boycott','The Civil War','The Boston Tea Party','A new bus route'], 'Her arrest sparked the 381-day boycott.'),
    Q('How did the boycott end?', ['The Supreme Court ruled bus segregation unconstitutional','The buses ran out of gas','Everyone bought cars','The city closed'], 'In 1956, the Supreme Court ruled against bus segregation.'),
    Q('What honor did Parks receive when she died in 2005?', ['First woman to lie in honor in the U.S. Capitol','Her face on a coin','A statue on the moon','A national park'], 'She was the first woman to lie in honor in the Capitol.'),
    Q('What is the main idea of this story?', ['One person\'s quiet courage can spark a big movement for change','Buses are dangerous','Sewing is a good job','Moving away solves problems'], 'Her single act of courage helped launch a movement.')
  ] });

add({ slug:'harriet_tubman',
  sections:[
    { h:'Born into slavery', p:"Harriet Tubman was born into slavery in Maryland around 1822. Her name at birth was Araminta Ross. As a child she was forced to work in fields and homes, and she was often hurt. When she was a teenager, an overseer threw a heavy weight that hit her head, causing injuries that affected her for the rest of her life." },
    { h:'Escape to freedom', p:"In 1849, Tubman escaped. She traveled about 90 miles at night, following the North Star, until she reached Pennsylvania, a free state. She later said, 'I looked at my hands to see if I was the same person.' But she couldn't enjoy freedom while her family was still enslaved." },
    { h:'Conductor on the Underground Railroad', p:"The Underground Railroad wasn't a real railroad. It was a secret network of people and safe houses that helped enslaved people escape north. Tubman went back about 13 times and guided around 70 people to freedom, including her parents and brothers. She traveled in winter when nights were long, used disguises and songs as signals, and later said she 'never lost a passenger.'" },
    { h:'Spy, nurse and hero', p:"During the Civil War, Tubman worked for the Union Army as a nurse, scout and spy. In 1863 she helped lead the Combahee River Raid in South Carolina, which freed more than 700 enslaved people. After the war she lived in Auburn, New York, cared for older people in need, and supported women's right to vote. She is remembered as one of the bravest Americans in history." }
  ],
  questions:[
    Q('How did Tubman find her way north when she escaped?', ['She followed the North Star at night','She used a GPS','She rode a train','She followed a river south'], 'She traveled at night, following the North Star.'),
    Q('What was the Underground Railroad?', ['A secret network that helped enslaved people escape','A subway under the city','A real train in a tunnel','A railroad built by the army'], 'It was a network of people and safe houses, not a real railroad.'),
    Q('About how many people did Tubman guide to freedom?', ['About 70','Exactly 3','About 7 million','None'], 'She guided around 70 people on about 13 trips.'),
    Q('Why did Tubman travel in winter?', ['The long nights gave more darkness to hide in','It was warmer','Trains ran more often','Rivers were easier to swim'], 'Long winter nights helped hide travelers.'),
    Q('What did "never lost a passenger" mean?', ['Everyone she guided reached freedom safely','She never rode a train','She counted carefully on buses','She never got lost herself'], 'Everyone she guided made it to freedom.'),
    Q('What did Tubman do during the Civil War?', ['Worked as a nurse, scout and spy for the Union','Became a general for the South','Moved to Europe','Built railroads'], 'She served the Union in many roles.'),
    Q('What happened in the Combahee River Raid?', ['More than 700 enslaved people were freed','A bridge was built','A new state was formed','A treaty was signed'], 'The 1863 raid freed more than 700 people.'),
    Q('Why did Tubman keep going back even after she was free?', ['She wanted to free her family and others still enslaved','She forgot something at home','She was ordered to','She liked traveling at night'], 'She couldn\'t enjoy freedom while others were still enslaved.')
  ] });

add({ slug:'abraham_lincoln',
  sections:[
    { h:'A log cabin beginning', p:"Abraham Lincoln was born in a one-room log cabin in Kentucky in 1809. His family moved to Indiana and then Illinois. He went to school for less than a year in total, but he borrowed every book he could find and taught himself. He worked as a rail-splitter, a store clerk and a postmaster, then studied law on his own and became a lawyer." },
    { h:'A nation divided', p:"In the 1850s, the United States was splitting apart over slavery. Many Southern states wanted to keep and spread slavery; many Northerners wanted to stop it from spreading. Lincoln said, 'A house divided against itself cannot stand.' In 1860 he was elected the 16th president. Soon after, 11 Southern states left the Union to form the Confederacy, and the Civil War began in 1861." },
    { h:'Freedom and the Gettysburg Address', p:"On January 1, 1863, Lincoln issued the Emancipation Proclamation, declaring enslaved people in Confederate states free. Later that year he gave the Gettysburg Address, a speech of only about 270 words, honoring soldiers who died there. He said the nation must have 'a new birth of freedom' and that government 'of the people, by the people, for the people' must not disappear." },
    { h:'Saving the Union', p:"The Union won the war in April 1865. Lincoln pushed Congress to pass the 13th Amendment, which ended slavery everywhere in the United States. Just days after the war ended, he was assassinated at Ford's Theatre in Washington, D.C. He is remembered as the president who held the country together and helped end slavery. His face is on the penny and the five-dollar bill." }
  ],
  questions:[
    Q('How did Lincoln get most of his education?', ['He taught himself by reading borrowed books','He went to a famous college','He had private tutors','He studied in Europe'], 'He had less than a year of school and taught himself.'),
    Q('What did "A house divided against itself cannot stand" mean?', ['The country couldn\'t survive split over slavery','Houses need strong walls','Families should live apart','Lincoln wanted a new house'], 'He meant the nation couldn\'t last half slave and half free.'),
    Q('What happened after Lincoln was elected?', ['Southern states left the Union and the Civil War began','Slavery ended the next day','He moved to Kentucky','Congress was closed'], '11 Southern states formed the Confederacy, and war began in 1861.'),
    Q('What did the Emancipation Proclamation do?', ['Declared enslaved people in Confederate states free','Started the Civil War','Made Lincoln president','Created the penny'], 'It declared enslaved people in Confederate states free.'),
    Q('What was surprising about the Gettysburg Address?', ['It was only about 270 words but became one of the most famous speeches ever','It lasted three days','It was written by a soldier','It was sung, not spoken'], 'It was very short but very powerful.'),
    Q('What did the 13th Amendment do?', ['Ended slavery everywhere in the United States','Gave women the vote','Created the Army','Made 13 new states'], 'The 13th Amendment ended slavery in the whole country.'),
    Q('Which phrase from Lincoln describes democracy?', ['"Of the people, by the people, for the people"','"One if by land, two if by sea"','"I have a dream"','"Give me liberty or give me death"'], 'This line from the Gettysburg Address describes government run by the people.'),
    Q('Why is Lincoln considered one of the greatest presidents?', ['He held the country together and helped end slavery','He was the tallest president','He lived in a log cabin','He was the first president'], 'He preserved the Union and helped end slavery.')
  ] });

add({ slug:'benjamin_franklin',
  sections:[
    { h:'A runaway apprentice', p:"Benjamin Franklin was born in Boston in 1706, the 15th of 17 children. He left school at 10. At 12 he became an apprentice in his brother's printing shop. He secretly wrote funny letters to the newspaper under the fake name 'Silence Dogood,' and readers loved them. At 17 he ran away to Philadelphia to start a new life." },
    { h:'Printer and writer', p:"In Philadelphia, Franklin started his own printing business and newspaper. He published Poor Richard's Almanack, full of weather predictions and wise sayings like 'Early to bed and early to rise makes a man healthy, wealthy, and wise.' He also helped start the first lending library in America, a volunteer fire company and a hospital." },
    { h:'Curious scientist and inventor', p:"Franklin wanted to know how things worked. In his famous kite experiment in 1752, he showed that lightning is electricity. That led to his invention of the lightning rod, which protects buildings from lightning fires. He also invented bifocal glasses and the Franklin stove, and he refused to patent his inventions because he wanted everyone to benefit." },
    { h:'A founder of the nation', p:"Franklin helped edit the Declaration of Independence in 1776. He then went to France and convinced the French to help the Americans in the Revolutionary War, which was key to winning. At 81, he was the oldest signer of the U.S. Constitution. He is the only Founding Father who signed the Declaration, the treaty with France, the peace treaty with Britain and the Constitution." }
  ],
  questions:[
    Q('How did Franklin first get his writing in the newspaper?', ['He wrote secret letters under the name "Silence Dogood"','His brother asked him to','He won a contest','He bought the newspaper'], 'He secretly wrote as Silence Dogood.'),
    Q('What was Poor Richard\'s Almanack?', ['A yearly book of weather predictions and wise sayings','A science textbook','A map of Philadelphia','A list of laws'], 'It was full of predictions and sayings.'),
    Q('What did Franklin\'s kite experiment show?', ['Lightning is electricity','Kites can fly in rain','Clouds are made of ice','Wind makes thunder'], 'He showed that lightning is electricity.'),
    Q('Why did Franklin refuse to patent his inventions?', ['He wanted everyone to benefit from them','He forgot how','Patents were illegal','He didn\'t like his inventions'], 'He wanted his inventions to help everyone.'),
    Q('Which of these did Franklin NOT invent?', ['The telephone','The lightning rod','Bifocal glasses','The Franklin stove'], 'The telephone came much later, from Alexander Graham Bell.'),
    Q('How did Franklin help win the Revolutionary War?', ['He convinced France to help the Americans','He led soldiers into battle','He built warships','He invented the cannon'], 'He persuaded France to join the American side.'),
    Q('Which community projects did Franklin help start?', ['A lending library, a fire company and a hospital','A zoo and a mall','A football team','An airport'], 'He helped start many public services in Philadelphia.'),
    Q('Which word best describes Franklin?', ['Curious','Bored','Unhelpful','Quiet'], 'He constantly asked questions and experimented.')
  ] });

add({ slug:'wright_brothers',
  sections:[
    { h:'Two brothers who built things', p:"Wilbur Wright (born 1867) and Orville Wright (born 1871) grew up in Dayton, Ohio. When they were boys, their father brought home a toy helicopter powered by a rubber band, and they were fascinated. As young men they ran a printing business and then a bicycle shop, where they built and repaired bikes. That taught them about balance, lightweight machines and careful building." },
    { h:'Solving the problem of control', p:"Other inventors were trying to fly, but the brothers realized the hardest part was control: how to steer and balance in the air. Watching birds, Wilbur noticed they twisted their wingtips to turn. The brothers invented 'wing warping,' twisting the wings with cables. They built their own wind tunnel and tested more than 200 wing shapes to find the best one." },
    { h:'December 17, 1903', p:"The brothers tested their gliders on the windy sand dunes of Kitty Hawk, North Carolina. They built a lightweight engine and propellers for their airplane, the Flyer. On December 17, 1903, Orville flew for 12 seconds and traveled 120 feet. It was the first powered, controlled, sustained flight of a heavier-than-air airplane. By the fourth flight that day, Wilbur flew 852 feet in 59 seconds." },
    { h:'Changing the world', p:"The brothers kept improving their planes, and by 1905 they could fly in circles for more than half an hour. Within a few decades, airplanes carried mail, passengers and cargo around the world. Their success came from teamwork, patience and careful experiments: they failed many times, but learned from each try." }
  ],
  questions:[
    Q('How did running a bicycle shop help the Wright brothers?', ['It taught them about balance and building light machines','It made them rich enough to buy a plane','Bicycles can fly','It gave them a place to land'], 'Working with bikes taught them about balance and lightweight design.'),
    Q('What did the brothers think was the hardest part of flying?', ['Controlling and balancing the plane in the air','Finding a big enough field','Painting the plane','Getting permission'], 'They focused on control, which others had not solved.'),
    Q('What gave Wilbur the idea for wing warping?', ['Watching birds twist their wingtips to turn','Reading a comic book','Riding a horse','Flying a kite in the rain'], 'He saw birds twisting their wingtips to turn.'),
    Q('Why did they build a wind tunnel?', ['To test more than 200 wing shapes','To dry their laundry','To cool their engine','To keep birds away'], 'The wind tunnel let them test many wing designs.'),
    Q('How long was the very first flight on December 17, 1903?', ['12 seconds','12 hours','12 minutes','12 days'], 'Orville flew for 12 seconds and 120 feet.'),
    Q('Why did they choose Kitty Hawk, North Carolina?', ['It had strong winds and soft sand dunes','It was their hometown','It had an airport','It had no trees for birds'], 'Wind helped lift the plane, and sand gave soft landings.'),
    Q('What is the main lesson of the Wright brothers\' story?', ['Teamwork, patience and learning from failure lead to success','Inventions happen by luck','You need to be rich to invent','Only scientists can invent'], 'They failed many times but learned from every test.')
  ] });

})();
