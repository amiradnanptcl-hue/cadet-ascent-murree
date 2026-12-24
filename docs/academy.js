
const roster=[['Mishal','مشعل'],['Ayesha','عائشہ'],['Fatima','فاطمہ'],['Zainab','زینب'],['Maryam','مریم']]
const baseStore='fgcc.murree.ascent.edition2',activeStore=baseStore+'.selected',savedList=baseStore+'.players'
const nameClean=v=>typeof v==='string'?v.normalize('NFC').replace(/[^\p{L}\p{M} \-’]/gu,'').trim().replace(/ +/g,' ').slice(0,18).replace(/(^|[ \-])\p{L}/gu,c=>c.toUpperCase()):''
const validName=v=>!!v&&/^\p{L}[\p{L}\p{M}]*(?:[ \-’]\p{L}[\p{L}\p{M}]*)*$/u.test(v)&&v.length<=18
const fullName=v=>roster.find(n=>n.some(t=>t.toLowerCase()===v.toLowerCase()))?.[0]||v
const cadetKey=v=>v==='Mishal'?baseStore:baseStore+'.cadet.'+v.toLowerCase()
let nick='Mishal',guests=[],tempProfiles={}
try{
  const name=nameClean(localStorage.getItem(activeStore))
  if(validName(name))nick=fullName(name)
  const list=JSON.parse(localStorage.getItem(savedList)||'[]')
  if(Array.isArray(list))guests=list.map(nameClean).filter(validName).slice(0,5)
}catch{}
let dataKey=cadetKey(nick)
function cadetNames(){
 const options=[...new Set([...roster.map(v=>v[0]),...guests,nick])]
 panel('Cadet Ascent · Player','Choose your name',`<div class="stack names">
 <div class="names-head">${emotionFace('correct')}<div><small>CURRENT CADET</small><b><bdi>${esc(nick)}</bdi></b><span>${completed()} of 7 badges collected</span></div></div>
 <div class="nameButtons">${options.map((n,i)=>`<button type="button" class="nc" dir="auto" aria-pressed="${n===nick}" onclick="pickCadet(this.textContent)">${esc(n)}</button>`).join('')}</div>
 <form onsubmit="event.preventDefault();pickCadet($('nickname').value,true)" class="writeName">
 <label for="nickname">Or use your first name</label>
 <div><input id="nickname" type="text" autocapitalize="words" autocomplete="off" spellcheck="false" dir="auto" maxlength="18" placeholder="First name" required><button class="btn main" type="submit">Use name ${icon('arrow',17)}</button></div>
 <small id="nameMessage" role="alert">${localOK?'Each name has its own progress in this browser.':'Names and progress last until you close this page.'} You can switch back any time.</small>
 </form></div>`,'home()','badge','narrow')
}
function pickCadet(raw,typed=false){
 const name=fullName(nameClean(raw))
 if(!validName(name)||(typed&&/[^\p{L}\p{M} ’\-]/u.test(raw))){
   $('nameMessage').textContent='Use letters, spaces or a hyphen. Try a first name up to 18 letters long.'
   $('nickname').focus();return
 }
 storeGame();tempProfiles[dataKey]=save
 nick=name;dataKey=cadetKey(nick)
 if(!roster.some(r=>r[0]===nick))guests=[nick,...guests.filter(n=>n.toLowerCase()!==nick.toLowerCase())].slice(0,5)
 save=tempProfiles[dataKey]||blank()
 try{
   if(!tempProfiles[dataKey])Object.assign(save,JSON.parse(localStorage.getItem(dataKey)||'{}'))
   localStorage.setItem(activeStore,nick);localStorage.setItem(savedList,JSON.stringify(guests))
 }catch{localOK=false}
 active=null;cur=0;timed=false;personalise();storeGame();home();tell('Welcome, Cadet '+nick+'!')
}
function personalise(){
 const ur=roster.find(n=>n[0]===nick)?.[1]||nick
 const contents=JSON.parse(originalText.replaceAll('Mishal',nick).replaceAll('مشعل',ur))
 for(let [j,target] of [BANK,WORDS,interview,assignments,outcomes].entries())Object.assign(target,contents[j])
}


const BANK=[[["Two ___ helped Mishal untangle the kite. Choose the standard plural of “passer-by”.","passers-by","passer-bys","passers-bys","passer-by’s","The main noun is “passer”. Add the plural ending to it and leave “by” unchanged.","Compound plurals"],["“Mishal visited a museum in Lahore.” Which two words are proper nouns?","Mishal and Lahore","museum and Lahore","Mishal and museum","visited and museum","Mishal names a particular person and Lahore names a particular city. “Museum” is a common noun.","Proper nouns"],["Mishal waited for ___ hour outside ___ university in Lahore. Choose the correct articles.","an, a","a, an","an, an","a, a","“Hour” begins with a vowel sound because the h is silent. “University” begins with the y sound in “yes”.","Articles"],["Mishal found a silver button. “___ was shaped like a star.” Which words refer to the same button?","The button","Another button","Some buttons","A different button","“The” tells the reader which button you mean. The first sentence has already identified it.","Definite article"],["“Mishal and her opponent congratulated each other.” What does “each other” tell us?","Each player congratulated the other player.","Each player congratulated herself.","A third person congratulated both players.","Only one player offered congratulations.","“Each other” is reciprocal. The action goes in both directions.","Reciprocal pronouns"],["The librarian spoke to Mishal and ___ about the book that ___ had borrowed together.","me, we","I, us","myself, us","I, we","After “to”, use the object form “me”. The subject of “had borrowed” is “we”.","Pronoun case"],["In which sentence does “those” take the place of a noun?","Those are our books.","Those books are ours.","Put those books here.","Who borrowed those books?","In “Those are our books”, “those” stands alone as a pronoun. In the other choices it comes just before “books”.","Demonstratives"],["Mishal and I designed this flag. If the flag belongs to the two of us, which word completes “The flag is ___”?","ours","our","theirs","us","“Ours” can stand alone after “is”. Use “our” before a noun, as in “our flag”.","Possessive pronouns"],["Mishal asks, “Has anybody seen the missing paintbrush?” Which word is an indefinite pronoun?","anybody","missing","seen","paintbrush","“Anybody” refers to a person without naming or identifying that person.","Indefinite pronouns"],["The young snow leopard followed its mother until ___ disappeared together behind a rock.","they","it","she","them","“Together” shows that the subject includes both animals, so use the plural subject pronoun “they”.","Pronoun agreement"],["The park cameras ___ three snow leopard cubs since the start of this month. Use the present perfect.","have recorded","has recorded","had recorded","recorded","A plural subject takes “have”. Add the past participle “recorded” to describe results up to now.","Present perfect"],["The boat left at seven. Mishal arrived at eight. Which sentence uses the past perfect for the first event?","The boat had left before Mishal arrived.","Mishal had arrived before the boat left.","The boat left before Mishal arrived.","Mishal had arrived when the boat left.","The boat left first. Use “had left” for that earlier action and “arrived” for the later one.","Past perfect"],["By next Friday, Mishal ___ all six training stations. Which verb shows she will finish all six visits by then?","will have visited","had visited","has visited","will be visiting","Use “will have” with a past participle for an action completed by a future time.","Future perfect"],["When the wind dropped yesterday, the kite ___ slowly to the ground. Use the simple past of “fall”.","fell","fallen","felt","has fallen","The forms are “fall, fell, fallen”. “Felt” is the past of “feel”.","Irregular verbs"],["At noon tomorrow, Mishal and her team will be halfway through a race. “They ___ the lake.” Choose the future continuous form.","will be circling","will have circled","had circled","have circled","“Will be” plus the -ing form shows an action under way at a future time.","Future continuous"],["Each of the keys on Mishal’s key ring ___ a different locker. Choose the simple present form.","opens","open","opening","have opened","The subject “each” is singular. The plural noun “keys” in the phrase that follows does not determine the verb.","Subject–verb agreement"],["The school requires all cyclists to wear a helmet. Which word expresses this rule? “Every cyclist ___ wear a helmet.”","must","might","could","would","“Must” states an obligation. “Might” and “could” can suggest a possibility.","Modal verbs"],["The school supplies paint. You can bring your own if you like. Which phrase shows it is optional? “You ___ bring paint.”","need not","must not","cannot","dare not","“Need not” removes the obligation. “Must not” would forbid bringing paint.","Modal verbs"],["In which sentence is “has” a helping verb?","Mishal has repaired the sail.","Mishal has a blue sail.","The sail has a tear.","The boat has two sails.","In “has repaired”, “has” helps form the present perfect. In the other sentences it expresses possession or a feature.","Helping verbs"],["In which sentence does “looked” mean “seemed”?","The cub looked sleepy.","The cub looked behind the rock.","The cub looked at the gate.","The cub looked for its mother.","“Sleepy” describes the cub. Here “looked” means “seemed” and acts as a linking verb.","Linking verbs"],["Of all the kites, the largest was the ___ to fly. Choose the correct form of “difficult”.","most difficult","more difficult","difficultest","most difficultest","“Of all” calls for the superlative. With “difficult”, put “most” before the adjective.","Superlatives"],["Mishal’s second photo shows the cub’s spots ___ than her first photo does. Choose the comparative adverb.","more clearly","most clearly","clear","more clearer","“Clearly” describes how the photograph shows the spots. Compare the two photographs with “more clearly”.","Comparative adverbs"],["Mishal’s second design was ___ than the first, but the third was the ___ of all. Use the forms of “good”.","better, best","best, better","more good, most good","better, most good","“Good” has irregular degrees. Use “better” for a comparison and “best” for the top place.","Irregular comparison"],["“The library was ___, so Mishal spoke ___.” Choose an adjective for the library and an adverb for how she spoke.","quiet, softly","quiet, soft","quietly, softly","quietly, soft","“Quiet” describes the library. “Softly” describes the way Mishal spoke.","Adjectives and adverbs"],["“The boat moved with great care through the reeds at dawn.” Which phrase tells us how the boat moved?","with great care","through the reeds","at dawn","the boat","“With great care” gives the manner of movement. The other two prepositional phrases give the route and time.","Adverbial phrases"],["Which pair fills the gaps? “Mishal and I have known the guide ___ childhood and have travelled with her ___ six years.”","since, for","for, since","since, since","for, for","“Since” introduces the starting point, childhood. “For” introduces a duration, six years.","Since and for"],["Mishal received the message ___ Tuesday ___ half past eight. Choose the standard time prepositions.","on, at","in, on","at, in","on, in","Use “on” with a day and “at” with a precise clock time.","Time prepositions"],["Mishal’s train entered a tunnel and came out at the other end. “The train went ___ the tunnel.” Which word fits?","through","towards","above","beside","“Through” describes entering, travelling inside and coming out at the other end.","Movement"],["Fog usually delays the boat. Which phrase shows a surprising result? “___ the fog, the boat arrived on time.”","In spite of","Because of","As a result of","In addition to","“In spite of” introduces something that might have prevented the boat from arriving on time.","Compound prepositions"],["Mishal showed great ___ when she spoke to a hall full of people. Choose the noun formed from “brave”.","bravery","bravely","braver","bravest","The sentence names a quality. “Bravery” is the noun, while “bravely” describes an action.","Word formation"],["In “After the storm had passed, Mishal counted the boats”, which words form the whole dependent clause?","After the storm had passed","the storm","Mishal counted the boats","had passed","“After” introduces the time clause. It contains its own subject and verb but depends on the main clause.","Dependent clauses"],["“Mishal rested beneath the old tree after she finished her run.” Which group of words is a phrase that tells us where?","beneath the old tree","after she finished her run","Mishal rested","she finished her run","“Beneath” introduces a place. “Beneath the old tree” tells us where Mishal rested and has no verb of its own.","Phrases"],["“The girl who made the kite won a prize.” Which group of words tells us which girl won?","who made the kite","won a prize","the girl","the kite won","“Who made the kite” describes the girl. This group of words is a relative clause.","Relative clauses"],["The boat drifted farther ___ Mishal expected. Which word introduces the comparison?","than","then","that","when","Use “than” after “farther” to compare the distance the boat travelled with the distance Mishal expected.","Comparison clauses"],["Which sentence gives a reason why Mishal’s team stopped?","Mishal’s team stopped because the tide was rising.","Mishal’s team stopped where the path ended.","Mishal’s team stopped when the bell rang.","Mishal’s team stopped as soon as we arrived.","“Because” introduces a reason. The other clauses tell us where or when the team stopped.","Adverb clauses"],["“The ranger handed Mishal a map.” What is the indirect object?","Mishal","a map","the ranger","handed","Ask who received the map. Mishal received it, while the map is the direct object.","Indirect objects"],["“The judges awarded Mishal a medal.” Which words form the direct object?","a medal","Mishal","the judges","awarded","Ask what the judges awarded. The medal is the thing given and Mishal is the recipient.","Direct objects"],["“Mishal painted the gate green.” Which word describes the gate after Mishal painted it?","green","gate","painted","Mishal","“Green” describes what the gate became after painting. It is an object complement.","Object complements"],["Mishal sent a postcard to her friend. Which sentence has the same meaning without the word “to”?","Mishal sent her friend a postcard.","Her friend sent Mishal a postcard.","Mishal sent her friend’s postcard.","Her friend sent Mishal’s postcard.","Keep Mishal as the sender. After “sent”, name the person receiving the postcard, then the thing sent.","Sentence patterns"],["In which sentence does “swimming” act as a noun and serve as the subject?","Swimming strengthens the lungs.","The children are swimming.","We watched the swimming ducks.","She was swimming quickly.","Swimming is the activity that strengthens the lungs. An -ing form used as a noun is called a gerund.","Gerunds"],["Mishal says, “How brightly the lanterns shine!” What type of sentence is inside the quotation marks?","Exclamatory","Interrogative","Imperative","Declarative","The speaker expresses admiration. The question form would be “How brightly do the lanterns shine?”","Sentence types"],["Which sentence gives an instruction in the imperative form?","Please fold the paper twice.","Could you fold the paper twice?","You folded the paper twice.","How neatly you folded the paper!","“Fold” is the base verb of a direct instruction. “Please” makes it polite.","Imperatives"],["A single box belongs to all the children. Which phrase shows this correctly?","the children’s box","the childrens’ box","the childrens box","the child’s box","“Children” is already plural and ends in n. Add an apostrophe and s to show possession.","Apostrophes"],["Four artists each own a brush. Which phrase correctly shows that the brushes belong to several artists?","the artists’ brushes","the artist’s brushes","the artists brushes","the artist’s brush","The plural “artists” already ends in s, so the possessive apostrophe goes after that s.","Plural possession"],["Which sentence correctly separates Mishal’s name from the instruction?","Mishal, please check the ropes.","Mishal please, check the ropes.","Mishal please check, the ropes.","Mishal please check the ropes.","A comma separates the person being addressed from the rest of the instruction.","Direct address"],["Which sentence correctly punctuates the words spoken by Mishal?","“We found it!” shouted Mishal.","“We found it”! shouted Mishal.","“We found it! shouted Mishal.”","“We found it!” Shouted Mishal.","The exclamation mark belongs inside the quotation. The reporting verb “shouted” continues the sentence in lower case.","Direct speech"],["A journey lasts three days. How should Mishal describe it using a compound adjective?","a three-day journey","a three-days journey","a three day journey","a three-days-journey","Use a hyphen in this compound adjective. The unit “day” stays singular even after “three”.","Hyphens"],["Mishal said, “I have lost my ticket.” How would a classmate report this a week later, shifting the tense back?","Mishal said that she had lost her ticket.","Mishal said that I had lost my ticket.","Mishal said that she will lose her ticket.","Mishal said that she had lose her ticket.","The speaker becomes “she”, the ticket is “her ticket” and “have lost” shifts back to “had lost”.","Reported statements"],["The ranger asked Mishal, “Did you see the cub?” Which sentence correctly reports the question in the past?","The ranger asked Mishal if she had seen the cub.","The ranger asked Mishal if had she seen the cub.","The ranger asked Mishal that she had seen the cub.","The ranger asked Mishal did she see the cub.","Report a yes-or-no question with “if” or “whether”. Put the subject “she” before “had seen”.","Reported questions"],["Which words complete Mishal’s notice? “Please ___ visitors to follow the ranger’s ___.”","advise, advice","advice, advise","advise, advise","advice, advice","“Advise” is the action after “please”. “Advice” is the noun for the guidance offered by the ranger.","Confusable words"],["In which sentence is “record” a noun?","Mishal kept a record of each score.","Mishal and I record the scores every Friday.","Please record the next score.","Will you record my score?","The article “a” introduces “record” as the name of a written account. The other uses describe an action.","Word classes"],["Which pair completes this sentence? “___ Indus flows into ___ Arabian Sea.”","The, the","An, the","The, an","An, an","In English, the names of rivers and seas generally take “the”. Say “the Indus” and “the Arabian Sea”.","Geographical names"],["Mishal has decorated the hall, ___? Choose the usual negative question tag.","hasn’t she","doesn’t she","didn’t she","isn’t she","Use the helping verb “has” again in the tag. A positive statement takes a negative tag here. Read it aloud. “Mishal has decorated the hall, hasn’t she?”","Question tags"],["“The winning design was chosen by Mishal and her classmates.” Which sentence starts with the people who chose it and keeps the same tense?","Mishal and her classmates chose the winning design.","Mishal and her classmates will choose the winning design.","Mishal and her classmates choose the winning design.","Mishal and her classmates have chosen the winning design.","“By Mishal and her classmates” identifies who acted. Change “was chosen” to the simple past “chose”.","Active voice"],["The bus has left. It is now ___possible for Mishal to catch it at this stop. Which prefix means “not” here?","im-","un-","in-","ir-","With “possible”, the negative prefix takes the form “im-”. The completed word is “impossible”.","Prefixes"],["“The organisers put off the kite festival until Friday.” Which word can replace “put off” here?","postponed","cancelled","announced","attended","“Until Friday” shows that the organisers moved the event to a later date. That is what “postponed” means.","Phrasal verbs"],["“Mishal walked after sunset.” Which sentence changes “after sunset” into a clause and keeps the same meaning?","Mishal walked after the sun set.","Mishal walked before the sun set.","Mishal walked at sunset.","Mishal walked in the setting sun.","“After the sun set” includes the subject “the sun” and the verb “set”. The walk still happens later.","Phrase to clause"],["Which sentence has both a main clause and a dependent clause?","Although the wind dropped, the kite stayed up.","Although the wind dropped, when the sun set.","When the wind dropped, because the sun set.","As the wind dropped, while the sun set.","“The kite stayed up” can stand alone as a main clause. The other choices pair two dependent clauses.","Sentence structure"],["Which pair is spelt correctly? “The librarian ___ Mishal to a ___ book.”","referred, reference","refered, reference","referred, referrence","refered, referrence","In “referred” the stress falls on the second syllable, so double the r. In “reference” the stress is on the first syllable.","Spelling"],["”جب بارش شروع ہوئی تو مشعل اور اس کی سہیلیاں پتنگیں بنا رہی تھیں۔“ Which translation shows what was happening when the rain began?","Mishal and her friends were making kites when the rain began.","Mishal and her friends had made kites before the rain began.","Mishal and her friends started making kites after the rain.","Mishal and her friends will make kites if it rains.","Use “were making” for the action already in progress and “began” for the event that happened during it.","Tense in translation"]],[["Mishal leaves a celery stalk in water coloured red. Later she cuts across the stalk and sees a ring of red dots. Which tissue took up the dye?","Xylem","Phloem","Outer skin","Storage tissue","The dye travelled with water through xylem. Cutting across these narrow tubes reveals their stained ends.","Plant transport"],["Mishal’s peach tree makes sugar in its leaves. How does the sugar reach a growing peach?","Leaf to fruit through phloem","Leaf to fruit through xylem","Fruit to leaf through xylem","Fruit to leaf through phloem","A leaf supplies sugars and the growing fruit uses or stores them. Phloem links the two.","Food transport"],["Mishal covers the soil in two similar pots. In an hour, the plant in moving air loses 9 g and the one in still air loses 3 g. Which conclusion fits this test?","Moving air increased water loss.","Moving air reduced water loss.","Both plants lost water at the same rate.","Only the plant in moving air lost water.","Air moving past leaves removes moist air near the stomata. Here the plant near the fan lost three times as much water.","Transpiration"],["A plant gets enough nitrate, but its older leaves turn yellow because it lacks magnesium. Which substance is it struggling to make?","Chlorophyll","Cellulose","Starch","Protein","Each chlorophyll molecule contains magnesium. A shortage can make leaves turn yellow and reduce photosynthesis.","Mineral nutrition"],["Sunlight falls on the top of a leaf. Which feature helps the leaf absorb that light?","Many chloroplasts near the top","A thick, opaque upper layer","More air spaces near the base","Fewer chloroplasts near the top","The upper part of a leaf usually receives most light. Chloroplasts there contain the light-absorbing pigment chlorophyll.","Leaf structure"],["In one hour a plant produces 12 units of oxygen by photosynthesis and uses 5 in respiration. How does the amount of oxygen in the air around it change?","It rises by 7 units.","It rises by 17 units.","It falls by 7 units.","It rises by 12 units.","Both processes occur in light. Subtract the oxygen used from the oxygen produced to get 12 − 5 = 7 units released.","Gas exchange"],["Mishal counts 18 pulse beats in 15 seconds at rest and 30 in 15 seconds after climbing stairs. By how much did her pulse rate increase?","48 beats per minute","12 beats per minute","72 beats per minute","120 beats per minute","The difference is 12 beats in 15 seconds. Four such intervals make a minute, so the increase is 12 × 4 = 48 beats per minute.","Pulse rate"],["Air has just passed down the windpipe. Which route does it take next to reach an air sac in the lung?","Bronchus → bronchiole → alveolus","Bronchiole → bronchus → alveolus","Alveolus → bronchus → bronchiole","Bronchus → alveolus → bronchiole","The windpipe divides into bronchi. Each bronchus branches into smaller bronchioles leading to alveoli.","Air passages"],["Which part of a running cub’s activity is cellular respiration?","Muscle cells release energy from glucose.","The chest expands to draw air in.","Blood carries oxygen to a muscle.","Carbon dioxide passes into an air sac.","Cellular respiration releases energy from food inside cells. Breathing moves air and circulation carries substances.","Respiration"],["Mishal traces the path of a red blood cell. Which organ belongs between the right and left sides of the heart in this diagram?","Lungs","Liver","Kidneys","Brain","The right side pumps blood to the lungs, where it picks up oxygen. It returns to the left side for the journey around the body.","Circulation"],["Which feature of a capillary gives oxygen the shortest distance to travel from the blood to a muscle?","A wall one cell thick","A thick layer of muscle","A lining with one-way valves","A wall with many elastic layers","Capillaries have extremely thin walls, so oxygen and nutrients travel only a short distance to reach muscle cells.","Capillaries"],["A small blood vessel is damaged. Which parts of the blood stick together to form the first plug?","Platelets","Red blood cells","White blood cells","Plasma proteins","Platelets stick to the damaged area and to one another. Clotting proteins then help to strengthen the plug.","Blood components"],["Which defence forms a physical barrier that helps stop germs entering through the surface of the body?","Unbroken skin","Memory cells","Antibodies","Blood plasma","Skin is a physical barrier and part of innate immunity. It can block many different germs immediately.","Innate immunity"],["A baby receives antibodies from its mother before birth. Which term describes this protection?","Natural passive immunity","Natural active immunity","Artificial passive immunity","Artificial active immunity","The antibodies come naturally from the mother. The protection is passive because the baby receives ready-made antibodies.","Passive immunity"],["Months after vaccination, the body responds quickly to the same germ. Which cells recognise it from the first response?","Memory cells","Red blood cells","Platelets","Cells lining the airways","Memory cells remain after the first immune response. When they recognise the same target again, they help the body respond faster.","Immune memory"],["A white blood cell surrounds and takes in a bacterium. Which defence is it using?","Phagocytosis","Antibody production","Blood clotting","Mucus secretion","Some white blood cells engulf and digest foreign particles. This defence is called phagocytosis.","White blood cells"],["Mishal’s class wants to reduce mosquito breeding around the school. Which action removes a place where dengue mosquitoes lay eggs?","Empty and scrub plant saucers.","Fit mesh screens over windows.","Use nets over sleeping areas.","Wear long sleeves outdoors.","These mosquitoes lay eggs in containers that hold water. Emptying and scrubbing the trays removes water and eggs.","Disease prevention"],["A mosquito carries the dengue virus between people. Which is the pathogen and which is the vector?","Virus is the pathogen, mosquito the vector.","Virus is the vector, mosquito the pathogen.","Both are pathogens.","Both are vectors.","A pathogen causes disease. A vector carries the pathogen between hosts. In dengue, the virus causes the illness.","Disease transmission"],["Mishal observes a burning candle. Which finding gives the strongest evidence that a new substance has formed?","The flame produces carbon dioxide.","The warm wax turns to liquid.","The cooled wax becomes solid.","The candle loses mass as it burns.","Burning produces new substances, including carbon dioxide. Melting and setting only change the state of the wax.","Evidence of change"],["Mishal places identical nails in three tubes. A has dry air. B has boiled water cooled under oil. C has water and air. Where should the most rust form?","In C","In A","In B","Equally in B and C","Rusting needs both water and oxygen. A lacks moisture. Boiling removes most dissolved oxygen in B and oil keeps air out.","Rusting"],["Mishal spots rust along a scratch in a painted iron gate. What did the scratch change?","It exposed iron to oxygen and water.","It reduced the iron’s melting point.","It kept moisture away from the iron.","It exposed iron to water but blocked oxygen.","Intact paint blocks air and moisture. A scratch that exposes the iron removes this protective barrier.","Corrosion control"],["Which fact describes a chemical property of a material used to make a kite?","The paper burns in a flame","The string stretches under tension","The bamboo bends under a load","The foil reflects sunlight","Burning describes a material reacting to form new substances. Stretching, bending and reflecting light are physical properties.","Material properties"],["Mishal sees bubbles in boiling water and in vinegar mixed with chalk. Why are bubbles alone insufficient evidence of a chemical change?","A liquid can change into its own vapour.","Every bubble contains carbon dioxide.","Boiling always forms a new substance.","Bubbles are only formed by heating.","Boiling water produces water vapour, which is still water. To show a chemical change, look for evidence that a new substance has formed.","Evaluating evidence"],["Buses P and Q burn the same diesel fuel completely. P uses 8 litres and Q uses 6 litres. What is the ratio of carbon dioxide released by P to that released by Q?","4 to 3","3 to 4","1 to 1","4 to 7","The same volume of the same fuel contains the same amount of carbon. The ratio of carbon dioxide released is 8 to 6. Divide both numbers by 2 to get 4 to 3.","Combustion"],["A neutral atom has mass number 31 and 16 neutrons. How many electrons does it contain?","15","16","31","47","Subtract the neutrons from the mass number to find 31 − 16 = 15 protons. A neutral atom has the same number of electrons.","Atomic structure"],["An atom has atomic number 6 and mass number 14. Which particles are in its nucleus?","6 protons and 8 neutrons","8 protons and 6 neutrons","6 protons and 14 neutrons","6 protons and 8 electrons","The atomic number gives 6 protons. The other 14 − 6 = 8 particles in the nucleus are neutrons.","The nucleus"],["Mishal models a neutral atom. Its shells hold 2, 8 and 3 electrons, starting nearest the nucleus. What is its atomic number?","13","3","10","16","There are 2 + 8 + 3 = 13 electrons. The atom is neutral, so it also has 13 protons. The number of protons is the atomic number.","Electron shells"],["Two atoms have 9 protons each. One has 10 neutrons and the other has 11. What differs between the atoms?","Mass number","Atomic number","Number of electrons","Number of occupied electron shells","Both nuclei have the same positive charge from 9 protons. The extra neutron raises the mass number from 19 to 20.","Isotopes"],["Mishal draws a neutral magnesium atom with 12 electrons. Which shell arrangement is correct, starting with the innermost shell?","2, 8, 2","2, 6, 4","4, 6, 2","2, 7, 3","For magnesium, put 2 electrons in the first shell and 8 in the second. The remaining 12 − 10 = 2 go in the third.","Shell arrangement"],["In a periodic table, P is immediately above Q. R is immediately to the right of Q. Which two positions are in the same group?","P and Q","Q and R","P and R","All three","A group runs vertically down the table. P and Q line up in a column, while Q and R share a horizontal period.","Groups and periods"],["A magnesium atom with electron arrangement 2, 8, 2 forms an ion by losing its outer electrons. Which description fits the ion?","Charge +2, 10 electrons","Charge −2, 10 electrons","Charge +2, 14 electrons","Charge −2, 14 electrons","Losing two negative electrons leaves ten electrons and twelve protons. The resulting ion has charge +2.","Positive ions"],["A neutral atom has 2 electrons in its first shell and 7 in its second. What is the smallest change that gives it a full outer shell?","Gain 1 electron","Lose 1 electron","Gain 2 electrons","Lose 7 electrons","The second shell holds eight electrons. Gaining one fills it and produces an ion with charge −1.","Negative ions"],["Two hydrogen atoms share a pair of electrons. How many electrons count towards the first shell of each hydrogen after bonding?","2","1","3","4","The shared pair belongs to both atoms for shell counting. Each hydrogen therefore has a full first shell of two electrons.","Covalent bonding"],["A calcium ion has charge +2 and each chloride ion has charge −1. Which formula gives the simplest neutral combination?","CaCl₂","Ca₂Cl","CaCl","Ca₂Cl₂","Two chloride ions supply a total charge of −2. They balance one calcium ion with charge +2, giving CaCl₂.","Ionic formulae"],["Carbon has valency 4 and oxygen has valency 2. How many oxygen atoms are needed to bond with one carbon atom if each oxygen forms two bonds?","2","1","3","4","Each oxygen accounts for two of carbon’s four bonding units. Two oxygen atoms give the formula CO₂.","Valency"],["Mishal’s model shows an electron passing from sodium to chlorine. What holds the resulting ions together?","Attraction between opposite charges","Attraction between like charges","Sharing a pair of electrons","Sharing a pair of protons","Sodium becomes positive and chlorine becomes negative. The electric attraction between these ions forms an ionic bond.","Ionic bonding"],["Mishal dissolves 12 g of sugar in 88 g of water without spilling any. What is the mass of the solution?","100 g","88 g","76 g","12 g","The dissolved sugar still contributes its full mass. The mass of solution is 88 g + 12 g = 100 g.","Mass of solution"],["At 20 °C, 100 g of water can dissolve at most 32 g of salt. At the same temperature, 50 g of water already contains 10 g of this salt. How much more can dissolve?","6 g","16 g","22 g","26 g","Half the water holds half as much salt, so the limit is 16 g. The remaining capacity is 16 − 10 = 6 g.","Solubility"],["Mishal stirs a sugar cube in warm water. Her partner puts an identical cube in the same amount of cold water without stirring. What else must they keep the same to test the effect of stirring?","Water temperature","Stirring speed","Time taken to dissolve","Number of stirs","Temperature can also change how quickly sugar dissolves. Keep it constant to test the effect of stirring.","Fair testing"],["Mishal dissolves 5 g of sugar in each of two glasses. The final volumes are 100 mL in P and 200 mL in Q. Which comparison is correct?","P is twice as concentrated as Q.","Q is twice as concentrated as P.","P and Q are equally concentrated.","P is four times as concentrated as Q.","P has 5 g per 100 mL. Q has 5 g per 200 mL, or 2.5 g per 100 mL. The concentration in P is double that in Q.","Concentration"],["Equal masses of the same sugar dissolve in identical cups of water. Powder takes 14 seconds and cubes take 62 seconds. Which conclusion does the test support?","Smaller pieces dissolved faster.","More powder could dissolve before saturation.","The cubes made a stronger solution.","The powder made a stronger solution.","Crushing exposes more sugar to the water at once. The test measures how fast sugar dissolves. It cannot tell you the maximum amount that will dissolve.","Dissolving rate"],["A hot solution holds 45 g of dissolved salt. After cooling, 28 g remains dissolved. How much salt has formed crystals?","17 g","28 g","45 g","73 g","The excess leaves the solution as crystals. Subtract the mass still dissolved from the original mass, giving 45 − 28 = 17 g.","Crystallisation"],["Mishal’s glider travels 120 m in 20 s, then 60 m in 10 s. It covers another 20 m in the last 10 s. What is its average speed for the whole flight?","5 m/s","6 m/s","4 m/s","10 m/s","Total distance is 120 + 60 + 20 = 200 m. Total time is 40 s. Divide to find 200 ÷ 40 = 5 m/s.","Average speed"],["A sledge travels 12 m in its first 4 seconds. It stops until 7 seconds and reaches the 20 m mark at 9 seconds. During which interval is its average speed greatest?","7 to 9 s","0 to 4 s","4 to 7 s","0 to 9 s","From 7 to 9 seconds the sledge covers 20 − 12 = 8 m in 2 seconds. That is 4 m/s. The first section is 3 m/s, the pause is 0 m/s and the full trip averages about 2.2 m/s.","Distance–time graph"],["Mishal pulls a sledge with 18 N to the right. Friction acts with 7 N to the left. What extra force would balance the two?","11 N left","11 N right","25 N left","25 N right","Subtract the opposing forces to get 18 − 7 = 11 N to the right. An extra 11 N to the left balances the forces.","Balancing forces"],["Mishal’s kite pulls on its string with a force of 15 N. Which force is the equal and opposite reaction to this pull?","The string pulls on the kite with 15 N","The wind pushes on the kite with 15 N","The hand pulls on the string with 15 N","The Earth pulls on the kite with 15 N","The two forces in a pair arise from the same interaction and act on different objects. Here the objects are the kite and string.","Action and reaction"],["A cub runs round a bend at a steady speed. Why is a sideways force needed?","To change its direction","To increase its speed","To reduce its weight","To balance its weight","A force can turn a moving object. The cub’s direction changes even when its speed stays the same.","Changing direction"],["Mishal uses a magnet to draw a steel clip across a desk. What force pulls the clip towards the magnet, and what force opposes its slide?","Magnetism and friction","Friction and magnetism","Gravity and magnetism","Magnetism and gravity","A magnetic force acts across a gap. Friction acts where the clip touches the desk and opposes its motion.","Contact forces"],["Mishal hears an echo from a cliff 2 s after she shouts. Sound travels at 340 m/s. How far away is the cliff?","340 m","170 m","680 m","1,360 m","The sound covers 340 × 2 = 680 m on its journey out and back. The distance to the cliff is half of that.","Echoes"],["Sound P completes two cycles while Q completes four in the same time. The amplitudes are equal. How does Q compare with P?","Twice the frequency and a higher pitch","Twice the frequency and a lower pitch","Half the frequency and a higher pitch","Half the frequency and a lower pitch","Frequency counts cycles per second. Q completes twice as many cycles in the same time, so its pitch is higher.","Sound traces"],["Mishal spots two neighbouring crests on a rope at the 2 cm and 8 cm marks. What is the wavelength?","6 cm","3 cm","8 cm","10 cm","A wavelength spans two successive crests. Subtract their positions to get 8 − 2 = 6 cm.","Wavelength"],["Mishal counts 40 full cycles of a vibrating ruler in 2 seconds. How long does one cycle take?","0.05 s","0.5 s","0.2 s","0.025 s","Divide the total time by the number of cycles. The period is 2 ÷ 40 = 0.05 s.","Time period"],["A pulse moves along a spring. Each coil moves back and forth parallel to the direction of travel. What sort of pulse is this?","Longitudinal and mechanical","Transverse and mechanical","Longitudinal and electromagnetic","Transverse and electromagnetic","The coils vibrate along the direction of travel, making the pulse longitudinal. The spring is the medium carrying this mechanical pulse.","Wave types"],["Mishal sees two lightning flashes. The delay before the thunder is longer for the second one. If sound travels at the same speed both times, what can she infer?","The second strike was farther away.","The second strike was nearer.","The second strike was louder.","Both strikes were equally far away.","Light reaches you far sooner than sound. At the same sound speed, a longer delay means sound travelled farther.","Wave speed"],["Two cups hold water at 50 °C. Cup P has twice as much water as cup Q. How does the average kinetic energy per molecule in P compare with that in Q?","The same","Twice as much","Half as much","Four times as much","The same substance at the same temperature has the same average kinetic energy per molecule. The larger sample has more molecules.","Temperature"],["Mishal sees a gap between two steel sections of a bridge. Their outer ends are fixed. What happens to the gap as the sections warm up?","It narrows as the steel expands","It widens as the steel expands","It narrows as the steel contracts","It stays fixed as the steel warms","The sections lengthen as they warm. Their free ends move into the gap, leaving less room between them.","Thermal expansion"],["A metal pan has a wooden handle. Which property best explains why the handle heats up more slowly than a similar metal one?","Low thermal conductivity","High thermal conductivity","Low electrical conductivity","High electrical conductivity","Wood transfers thermal energy slowly by conduction. Less heat travels along the handle in a given time.","Conduction"],["Why does warm air rise above cooler air in a valley?","It expands and becomes less dense.","It expands and becomes denser.","It contracts and becomes less dense.","It contracts and becomes denser.","When air can expand as it warms, the same mass takes up more volume. The surrounding denser air pushes it upwards.","Convection"],["At a mountain station, Mishal records −4 °C. Using °F = (°C × 9/5) + 32, what is this on the Fahrenheit scale?","24.8 °F","39.2 °F","−7.2 °F","28.0 °F","Multiply −4 by 9/5 to get −7.2. Adding 32 gives 24.8 °F.","Temperature scales"],["Mishal’s three model huts differ only in roof insulation. Starting at 30 °C, they cool for an hour. P reaches 21 °C, Q 25 °C and R 18 °C. Which roof slows heat loss most?","Q, with a 5 °C drop","P, with a 9 °C drop","R, with a 12 °C drop","All three roofs equally","Q has the smallest fall in temperature over the same time. Its roof provides the best insulation in this test.","Insulation"],["An orchard uses drip irrigation instead of spraying the whole field. Why can the trees get enough water even when the farmer uses less?","Less water falls between the trees.","More water evaporates from the soil.","More water runs off the surface.","Less water reaches the roots.","Drip irrigation supplies water to a small area near each plant. Less water lands on bare ground between plants.","Drip irrigation"],["Two systems keep identical plots equally healthy. Sprinklers use 80 litres a day and drip lines use 60. What percentage of the original 80 litres is saved?","25%","20%","30%","75%","The saving is 80 − 60 = 20 litres. Divide by the original 80 litres and multiply by 100 to obtain 25%.","Water conservation"],["Why do dried apricots usually take longer to spoil than fresh ones?","Microbes have less water for growth.","Drying removes the sugars microbes use.","Drying keeps oxygen away from the fruit.","Microbes grow faster in dry fruit.","Most microbes need available water to grow. Drying removes much of that water and slows spoilage.","Food preservation"],["Mishal’s model stethoscope has a thin sheet stretched over a funnel. What carries the heartbeat sound through the air inside its tube?","Pressure waves in the air","A flow of air in one direction","A stream of electrical charges","Light waves reflected in the tube","The membrane vibrates with the sound source. The vibrations create pressure waves in the air inside the tube.","Stethoscope"],["A bottle of hand sanitiser is labelled 70% alcohol by volume. How much alcohol is in 200 mL of this product?","140 mL","70 mL","60 mL","170 mL","The label means 70 mL of alcohol per 100 mL of product. Twice that volume contains 2 × 70 = 140 mL of alcohol.","Reading a label"],["In 5 minutes, four outlets on Mishal’s drip line deliver 20, 21, 8 and 20 mL respectively. All should give equal amounts. Which outlet should she check first for a blockage?","Outlet 3","Outlet 1","Outlet 2","Outlet 4","Outlet 3 delivers less than half as much water as any other outlet. A partial blockage there is worth checking first.","Testing a design"],["A satellite moves forwards as it orbits Earth. Which force keeps bending its path towards Earth?","Earth’s gravity","Earth’s magnetic force","Air resistance","Pressure from sunlight","The satellite moves forwards while gravity continually changes its direction towards Earth. Together these produce an orbit.","Orbits"],["A rock has a mass of 3 kg and weighs 30 N on Earth. The Moon’s gravity is one sixth as strong. What are the rock’s mass and weight on the Moon?","3 kg and 5 N","0.5 kg and 5 N","3 kg and 30 N","0.5 kg and 30 N","Moving the rock leaves its mass unchanged. Weight depends on gravity, so its lunar weight is 30 ÷ 6 = 5 N.","Mass and weight"],["Even in calm weather, the sea level at a harbour rises and falls regularly. What is the main cause of these tides?","The Moon’s gravity","The Sun’s heating of the sea","Changes in air pressure","Seasonal changes in rainfall","The Moon’s gravity pulls on different parts of Earth by slightly different amounts. This produces tides, with the Sun also contributing.","Tides"],["At the June solstice the North Pole tilts towards the Sun. Which seasons occur in Pakistan and southern Australia then?","Pakistan summer, Australia winter","Pakistan winter, Australia summer","Summer in Pakistan and Australia","Winter in Pakistan and Australia","Pakistan is in the Northern Hemisphere and Australia is in the Southern Hemisphere. The tilt gives the north longer days and more direct sunlight.","Seasons"],["Mishal looks at the stars at midnight in January and again at midnight in July from the same place. Why can she see different constellations?","Earth orbits the Sun.","Earth spins once each day.","The Moon orbits Earth.","The Sun spins on its axis.","As Earth travels around the Sun, the night side faces different regions of space during the year.","Night sky"],["Suppose Earth still spun each day and orbited the Sun each year, but its axis had no tilt. How would daylight change in Murree?","Day length would stay nearly constant.","Day length would vary more with the seasons.","June days would become even longer.","December days would become even shorter.","Without a tilt, each latitude would receive nearly the same daily pattern of sunlight year-round. The equator would still receive more direct light than the poles.","Axial tilt"]],[["The temperature at Mishal’s camp fell by 3¾ °C and reached −1½ °C. What was the temperature before the drop?","2¼ °C","−5¼ °C","−2¼ °C","5¼ °C","Undo the fall by adding 3¾ to −1½. In quarters that is −6/4 + 15/4 = 9/4, or 2¼ °C.","Signed numbers"],["Which number lies exactly halfway between −2/3 and 1/6?","−1/4","−1/2","1/4","−5/12","First add the endpoints. In sixths, −4/6 + 1/6 = −3/6. Divide the sum by 2 to find the midpoint, −3/12 = −1/4.","Number line"],["Work out (−3/5) ÷ (−9/10) − 1/3.","1/3","1","−1","−1/3","Dividing by −9/10 means multiplying by −10/9. The two negatives give a positive result, 30/45 = 2/3. Now 2/3 − 1/3 = 1/3.","Fraction division"],["Mishal uses ¾ of a reel of ribbon for 9 identical kite tails. How much ribbon does she need for 30 tails of the same size?","2½ reels","3⅓ reels","2¼ reels","3¾ reels","One tail uses (3/4) ÷ 9 = 1/12 of a reel. For 30 tails, 30/12 simplifies to 2½ reels.","Unit fractions"],["Mishal’s glider travels 0.04876 km. Convert this distance to metres and round to two significant figures.","49 m","48 m","4.9 m","490 m","Multiply by 1,000 to get 48.76 m. Keep the first two digits and round the 8 up because the next digit is 7.","Significant figures"],["Mishal packs 63 date biscuits and 45 almond biscuits into the largest possible number of bags. Every bag has the same mix and none are left over. How many biscuits are in each bag?","12","7","5","9","The highest common factor of 63 and 45 is 9, so there are 9 bags. Each has 63 ÷ 9 = 7 date biscuits and 45 ÷ 9 = 5 almond biscuits.","Common factors"],["Mishal makes a square with 196 identical square tiles. She adds a border one tile wide around all four sides, including the corners. How many tiles does she add?","60","56","29","64","The original square is 14 tiles across. The border adds 2 to each dimension, so it needs 16² − 14² = 256 − 196 = 60 tiles.","Square borders"],["A square of paper has area 49/64 m². Mishal cuts it into four equal squares. What is the side length of each small square?","7/16 m","7/8 m","7/32 m","49/256 m","The original side is √(49/64) = 7/8 m. Two small squares fit along each side, so halve 7/8 to get 7/16 m.","Fractional roots"],["A square sail has area 2.89 m². What is the length of one edge in centimetres?","170 cm","17 cm","144.5 cm","289 cm","An edge is √2.89 m = 1.7 m because 1.7 × 1.7 = 2.89. Multiply 1.7 by 100 to get 170 cm.","Decimal roots"],["What is the smallest positive whole number you can divide 72 by to get a perfect square?","2","3","6","8","Write 72 as 2 × 2 × 2 × 3 × 3. Removing one factor of 2 leaves 36 = 6². Dividing by 1 would leave 72.","Perfect squares"],["Mishal arranges 530 lanterns in equal rows to make the largest possible filled square. How many lanterns are left over?","1","23","46","26","A square with 23 lanterns on each side uses 23² = 529 lanterns. A 24 by 24 square needs 576. That leaves 530 − 529 = 1 lantern.","Estimating roots"],["The ratio of red to blue kites at Mishal’s stall is 3 to 5. She sells 12 blue kites and no red ones. The ratio is now 3 to 2. How many red kites does she have?","12","18","20","8","Both ratios use 3 parts for the same red kites. Blue falls from 5 to 2 parts. The 3 missing parts equal 12 kites, so the 3 red parts also equal 12.","Changing ratios"],["Mishal’s glider flies 12 km at 24 km/h and then 12 km at 12 km/h. What is its average speed for the full trip?","16 km/h","18 km/h","20 km/h","15 km/h","The first 12 km takes 12 ÷ 24 = ½ hour. The second takes 12 ÷ 12 = 1 hour. Divide the total distance by the total time to get 24 ÷ 1½ = 16 km/h.","Average speed"],["Eight identical machines make 120 m of cloth in 3 hours. At the same rate, how much cloth can five machines make in 4 hours?","100 m","75 m","160 m","90 m","One machine makes 120 ÷ 8 = 15 m in 3 hours, or 5 m each hour. Five machines working for 4 hours make 5 × 5 × 4 = 100 m.","Direct proportion"],["Mishal’s bus covers a route in 50 minutes at 36 km/h. At what steady speed could it cover the same route in 40 minutes?","45 km/h","28.8 km/h","54 km/h","40 km/h","The bus travels 36 × 50/60 = 30 km. To travel 30 km in 40/60 of an hour, it must travel at 30 ÷ (2/3) = 45 km/h.","Inverse proportion"],["Three teams share flags. The ratio of A’s share to B’s is 2 to 3. The ratio of B’s share to C’s is 4 to 5. If C gets 45 flags, how many does A get?","24","18","30","36","In the second ratio, each part is 45 ÷ 5 = 9 flags, so B gets 36. A gets 2/3 of 36, which is 24.","Linked ratios"],["Mishal’s bus leaves at 22:35. It travels 105 km at 70 km/h, with one extra stop of 20 minutes. At what time does it arrive?","00:25","00:05","23:55","00:45","Driving takes 105 ÷ 70 = 1½ hours. Add 90 minutes to 22:35 to reach 00:05, then add the 20-minute stop to get 00:25.","Travel time"],["Mishal buys 20 kites for Rs 60 each. Two are damaged and cannot be sold. She sells each remaining kite for Rs 80. What is her total profit?","Rs 240","Rs 360","Rs 400","Rs 160","All 20 kites cost 20 × 60 = Rs 1,200. The 18 sales bring in 18 × 80 = Rs 1,440. Subtract the full cost to get Rs 240.","Profit"],["A bag costs Rs 2,000. Mishal gets 20% off, then another 10% off the reduced price. How much does she save in total?","Rs 560","Rs 600","Rs 1,440","Rs 400","The first saving is Rs 400. The next discount is 10% of Rs 1,600, or Rs 160. Together they save Rs 560.","Successive discounts"],["Mishal’s order costs Rs 800 before a 25% discount. The shop adds 10% sales tax to the discounted price. How much does she pay?","Rs 660","Rs 680","Rs 600","Rs 720","A quarter of Rs 800 is Rs 200, leaving Rs 600. The stated tax adds Rs 60, giving Rs 660.","Sales tax"],["For this exercise, calculate zakat at 2.5% of Rs 40,000. If Rs 650 has already been paid, how much remains?","Rs 350","Rs 1,000","Rs 1,650","Rs 250","Since 2.5% is 1/40, the total is Rs 40,000 ÷ 40 = Rs 1,000. Subtract Rs 650 to get Rs 350.","Zakat calculation"],["For this exercise, the ushr rates are 5% on a harvest of 800 kg of wheat and 10% on a second harvest of 600 kg. How much wheat is set aside in total?","100 kg","70 kg","110 kg","140 kg","The two amounts are 800 ÷ 20 = 40 kg and 600 ÷ 10 = 60 kg. Add them to obtain 100 kg.","Ushr calculation"],["In Mishal’s class of 40, 24 play cricket, 21 play hockey and 5 play neither. How many play cricket only?","14","10","19","11","A total of 35 play at least one sport. Removing all 21 hockey players from the 35 leaves the 14 who play only cricket.","Venn diagrams"],["Let U = {1, 2, 3, 4, 5, 6}. A is the set of even numbers in U. B is the set of numbers in U greater than 3. What is the complement of A ∩ B in U?","{1, 2, 3, 5}","{1, 3}","{4, 6}","{2, 4, 5, 6}","The even numbers greater than 3 are 4 and 6. Their complement is every other number in U, so remove 4 and 6 to leave {1, 2, 3, 5}.","Set complements"],["Which set is equivalent to {2, 5, 8} but is not equal to it?","{1, 5, 8}","{8, 2, 5}","{2, 5}","{1, 2, 5, 8}","Equivalent finite sets have the same number of elements. Replacing 2 with 1 keeps three elements but changes the set. Reordering changes nothing.","Equivalent sets"],["Let P be the set of positive factors of 12. Which set is a proper subset of P?","{1, 3, 6}","{1, 2, 3, 4, 6, 12}","{2, 4, 8}","{3, 6, 9, 12}","P contains 1, 2, 3, 4, 6 and 12. A proper subset uses only members of P and leaves at least one out. The set {1, 3, 6} does both.","Proper subsets"],["A and B are sets of pupils. Mishal belongs to the complement of A ∪ B. Which statement must be true?","Mishal is in neither set.","Mishal is in B only.","Mishal is in both sets.","Mishal is in A only.","A ∪ B contains anyone in at least one set. Its complement consists of pupils outside A and outside B, which is Aᶜ ∩ Bᶜ.","De Morgan’s law"],["Mishal sets out 9 seats in the first row for the parade. Each following row has 4 more seats than the previous row. How many seats are in row 15?","65","69","60","56","There are 14 increases from row 1 to row 15. Add 14 × 4 = 56 to the first 9 seats to get 65.","Sequences"],["A sequence has nth term n² + 2n. How much greater is the seventh term than the sixth?","15","13","14","63","The 7th term is 49 + 14 = 63. The 6th is 36 + 12 = 48. Their difference is 15.","General terms"],["Which expression is a trinomial after like terms are collected?","x² + 3x − x + 5","x² + 3x − 3x + 5","2x² + 4x − x² + x","x³ + x² + x + 1","Combine 3x and −x. The result, x² + 2x + 5, has three unlike terms. The other expressions have either two or four terms after simplification.","Polynomials"],["Simplify (4x² − 3x + 2) − (x² − 5x − 1).","3x² + 2x + 3","3x² − 8x + 1","3x² + 2x + 1","5x² − 8x + 1","Change the sign of every term in the second bracket. This gives 4x² − 3x + 2 − x² + 5x + 1. Group like terms to get 3x² + 2x + 3.","Subtracting polynomials"],["A rectangular glider wing measures (x + 5) cm by (x − 2) cm, with x > 2. Which expression gives its area in cm²?","x² + 3x − 10","x² + 7x − 10","x² + 3x + 10","x² − 10","Area is length times width. Multiply (x + 5)(x − 2) to get x² − 2x + 5x − 10. Combine like terms to get x² + 3x − 10.","Expanding brackets"],["Which expression equals 103 × 97?","100² − 3²","100² + 3²","(100 − 3)²","100² − 6²","Write the product as (100 + 3)(100 − 3). The middle terms cancel, leaving 100² − 3² = 9,991.","Difference of squares"],["Which pair of brackets gives x² + 2x − 15 when multiplied out?","(x + 5)(x − 3)","(x − 5)(x + 3)","(x + 5)(x + 3)","(x − 5)(x − 3)","The two numbers must multiply to −15 and add to 2. They are 5 and −3, so the factors are x + 5 and x − 3.","Factorisation"],["Mishal’s glider moves on a grid from P(−4, 2) to P′(1, −1). Which translation maps P to P′?","5 right, 3 down","5 right, 3 up","5 left, 3 up","3 right, 3 down","Subtract the starting coordinates from the finishing coordinates. The changes are 1 − (−4) = 5 and −1 − 2 = −3.","Translation vector"],["A translation takes A(2, −1) to A′(−1, 3). Where does it take B(−2, 4)?","(−5, 8)","(1, 0)","(−3, 7)","(−5, 0)","A moves 3 left and 4 up. Apply exactly the same shift to B to get (−2 − 3, 4 + 4) = (−5, 8).","Translating shapes"],["On a map, Mishal moves a paw print 6 units right and 4 units down. It ends at (3, −2). What were its starting coordinates?","(−3, 2)","(9, −6)","(−3, −6)","(9, 2)","Reverse the shift by moving 6 left and 4 up. The original point is (3 − 6, −2 + 4) = (−3, 2).","Inverse translation"],["Mishal moves a marker 7 squares west and 2 north, then 4 east and 5 north. Which single translation has the same effect?","3 west, 7 north","11 west, 7 north","3 west, 3 north","3 east, 7 north","East cancels part of the westward move, leaving 7 − 4 = 3 west. Both vertical moves are north, giving 2 + 5 = 7 north.","Combined translations"],["A triangle has vertices (0, 2), (2, 4) and (4, 2). It slides so that (2, 4) moves to (2, 0). Which line contains the new base?","On the line y = −2","On the line y = 2","On the line x = −2","On the line y = 0","The top vertex moves down 4 units, with no horizontal change. Both base vertices start with y = 2, so their new y-coordinate is 2 − 4 = −2.","Translated lines"],["Solve 3(2x − 1) = 4x + 11.","7","4","5","14","Expand the bracket to get 6x − 3 = 4x + 11. Subtract 4x from both sides and add 3. Now 2x = 14, so x = 7.","Two-sided equations"],["Mishal adds 5 to one third of a number. The result equals half of the original number. What is the number?","30","6","15","10","Half minus one third is one sixth. One sixth of the number is 5, so the whole number is 6 × 5 = 30.","Fractional equations"],["A fair charges Rs 80 per adult and Rs 50 per child. Let a be the number of adults and c the number of children. Which equation shows a total payment of Rs 1,300?","8a + 5c = 130","5a + 8c = 130","8a + 5c = 1,300","13(a + c) = 130","The ticket money is 80a + 50c = 1,300. Divide every term by 10 to get 8a + 5c = 130.","Forming equations"],["The point (−2, y) lies on 3x + 2y = 8. Find y.","7","1","14","−7","Substitute x = −2 to get −6 + 2y = 8. Add 6 to get 2y = 14, so y = 7.","Linear graphs"],["Which equation describes the straight line through (−3, 4) and (−3, −2)?","x = −3","y = −3","x = 3","y = 1","The two points have the same x-coordinate. A vertical line keeps x fixed at −3 as y changes.","Vertical lines"],["In trapezium ABCD, AB is parallel to CD. Angle A is 68° and angle B is 107°. Find angle D.","112°","73°","68°","107°","AD crosses the two parallel sides. The interior angles at A and D on this side add to 180°, so D is 180° − 68° = 112°.","Trapezium angles"],["In triangle ABC, BC extends beyond C to D. Angle ACD is 124° and angle A is 47°. What is angle B?","77°","56°","103°","9°","The exterior angle at C equals the sum of the two opposite interior angles. Subtract 47° from 124° to find 77°.","Exterior angles"],["Mishal draws a regular polygon with an interior angle of 156° at each vertex. How many sides does it have?","15","24","12","18","Each exterior angle is 180° − 156° = 24°. One complete turn is 360°, so there are 360 ÷ 24 = 15 sides.","Regular polygons"],["The interior angles of a convex polygon add up to 1,080°. How many diagonals can Mishal draw from one vertex?","5","6","8","4","The sum is (n − 2) × 180°, so n − 2 = 6 and n = 8. Exclude the chosen vertex and its two neighbours, leaving 8 − 3 = 5 diagonals.","Polygon angles"],["Mishal draws a fan with six identical blades, equally spaced around its centre. What is the smallest turn that makes the fan look the same again?","60°","30°","90°","120°","Each blade moves into the position of the next blade after one sixth of a full turn. Divide 360° by 6 to get 60°.","Rotational symmetry"],["A straight chord cuts a circular badge into two unequal regions. What is the smaller region between the chord and its arc called?","Minor segment","Minor sector","Minor arc","Semicircle","A segment is bounded by a chord and an arc. The smaller of two unequal segments is the minor segment. A sector is bounded by two radii and an arc.","Parts of a circle"],["Mishal is constructing an equilateral triangle on a base AB of length 6 cm. She draws arcs from A and B. Which radii should she use?","6 cm at A and 6 cm at B","3 cm at A and 3 cm at B","6 cm at A and 3 cm at B","4 cm at A and 4 cm at B","Each new side must equal AB. Set the compass to 6 cm at both ends so that the arcs meet 6 cm from both A and B.","Equilateral triangles"],["Mishal tries to construct a triangle on an 11 cm base. She draws an arc of radius 4 cm from one end and an arc of radius 7 cm from the other. What happens?","The arcs touch 4 cm from one end.","The arcs cross above the base.","The arcs do not meet.","The arcs touch at the midpoint.","The two radii add to exactly 11 cm. They reach the same point on the base, 4 cm from one end and 7 cm from the other. No triangle is formed.","Triangle inequality"],["Mishal draws a 10 cm line segment AB. She wants to place C so that AC = BC. Which line contains every possible position of C?","The perpendicular bisector of AB","The perpendicular to AB at A","The perpendicular to AB at B","A line through A at 45° to AB","A point on the perpendicular bisector is the same distance from both endpoints. Draw the perpendicular through the midpoint, 5 cm from A.","Perpendicular bisector"],["Mishal draws an 8 cm line AB and a perpendicular at A. She wants C on that perpendicular with BC = 10 cm. Which arc should she draw?","Centre B, radius 10 cm","Centre A, radius 10 cm","Centre B, radius 8 cm","Centre A, radius 8 cm","The perpendicular fixes the right angle at A. Every point 10 cm from B lies on a circle centred at B, so use that centre and a 10 cm radius.","Right triangles"],["Mishal measures the circumference of a circular landing pad as 88 m. What is its area? Use π = 22/7.","616 m²","154 m²","308 m²","2,464 m²","Divide the circumference by π to get a diameter of 28 m. The radius is 14 m, so the area is (22/7) × 14² = 616 m².","Circle area"],["A rectangular garden is 15 m long and 8 m wide. A path 2 m wide surrounds it on all four sides, as shown. What is the area of the path alone?","108 m²","50 m²","92 m²","228 m²","The path adds 2 m on both sides of each dimension. The outside rectangle is 19 × 12 = 228 m². Take away the garden to get 228 − 120 = 108 m².","Area of a path"],["Mishal’s tent is a triangular prism 5 m long. Its triangular end has a base of 4 m and a perpendicular height of 3 m. What volume does it enclose?","30 m³","60 m³","12 m³","35 m³","The triangular cross-section has area ½ × 4 × 3 = 6 m². Multiply by the 5 m length to get 30 m³.","Volume of a prism"],["Mishal’s cylindrical tin has diameter 7 cm and height 10 cm. What area of paper covers the curved side without overlap? Use π = 22/7.","220 cm²","440 cm²","70 cm²","297 cm²","Unroll the side to make a rectangle. Its length is the circumference, (22/7) × 7 = 22 cm. Multiply by 10 cm to get 220 cm².","Curved surface area"],["An upright cylindrical tank has an inside diameter of 14 cm and a height of 20 cm. It is half full. How much water is inside? Use π = 22/7 and 1 cm³ = 1 mL.","1,540 mL","3,080 mL","6,160 mL","770 mL","The radius is 7 cm and the water depth is 10 cm. Multiply the base area, (22/7) × 7² = 154 cm², by 10 cm. This gives 1,540 cm³, or 1,540 mL.","Cylinder volume"],["Mishal’s parade banner is 1.2 m long and 75 cm wide. A logo covers 1,500 cm². How much of the banner is left uncovered in square metres?","0.75 m²","0.885 m²","0.9 m²","7.5 m²","The banner covers 120 × 75 = 9,000 cm². Subtract 1,500 cm² to get 7,500 cm². Divide by 10,000 to convert to 0.75 m².","Area conversion"],["Mishal’s pie chart shows 240 votes for three kite designs. The eagle has 135° and the glider has 105°. How many votes did the third design get?","80","120","90","70","The third sector is 360° − 135° − 105° = 120°. It covers one third of the chart, so it represents 240 ÷ 3 = 80 votes.","Pie charts"],["Two cadets scored 4 points each, three scored 5 each and four scored 6 each. What was the mean score of the nine cadets?","47/9","45/9","48/9","46/9","Multiply each score by its frequency. The total is 2 × 4 + 3 × 5 + 4 × 6 = 47. Divide by all 9 cadets to get 47/9.","Mean from frequencies"],["Mishal records five race times in minutes. They are 12, 13, 13, 15 and 42. She corrects 42 to 22. Which of the listed averages change?","Mean only","Median only","Mode only","Mean and median","The middle time and the most frequent time both stay at 13. The total falls by 20, so the mean falls by 20 ÷ 5 = 4 minutes.","Comparing averages"],["The histogram groups jumps by length. How many jumps measured at least 30 cm but less than 50 cm?","12","16","7","9","The 30 to under 40 cm group has 7 jumps. The 40 to under 50 cm group has 5 jumps. Combining them gives 7 + 5 = 12.","Histograms"],["Mishal’s first six scores are 3, 8, 4, 10, 6 and 7. After round seven the median is 6. Which could be her seventh score?","5","7","8","9","Order the scores as 3, 4, 6, 7, 8, 10. The fourth of seven values must be 6. Inserting 5 before 6 moves the 6 into fourth place.","Median"],["Mishal’s fair spinner has 12 equal sectors numbered 1 to 12. What is the probability that the result is not a multiple of 3?","2/3","1/3","3/4","5/12","Four sectors are multiples of 3, namely 3, 6, 9 and 12. The other 8 sectors give a probability of 8/12 = 2/3.","Complementary events"],["Mishal’s bag holds 7 gold and 5 blue tokens. How many blue tokens must she add so that a randomly chosen token has a 1/2 chance of being blue?","2","1","5","7","With two colours and an equal chance of each, the counts must match. Mishal needs 7 blue tokens to match the 7 gold ones, so she adds 7 − 5 = 2.","Changing probability"],["Mishal rolls a fair die numbered 1 to 6. Which result is certain?","The number is a factor of 60.","The number is a factor of 12.","The number is a factor of 30.","The number is a factor of 24.","Every number from 1 to 6 divides 60 exactly. The number 5 does not divide 12 or 24, and 4 does not divide 30.","Certain events"],["Mishal picks a ticket at random from ten tickets numbered 10 to 19. Which event is impossible?","Its digits add up to 11.","Its digits add up to 10.","Its digits are identical.","Its number is a multiple of 9.","The greatest possible digit sum is 1 + 9 = 10. Ticket 19 has digit sum 10, 11 has equal digits and 18 is a multiple of 9.","Impossible events"],["One of 30 tickets is drawn at random. The probability that the winner lives outside town is 2/5. How many tickets belong to people who live in town?","18","12","20","15","The chance of a local winner is 1 − 2/5 = 3/5. Multiply 30 by 3/5 to get 18 local tickets.","Finding counts"]],[["قرآن مجید کی سورت نمبر ۷۱ کی آیت ۲۸ میں کس نبی نے اپنے لیے، اپنے والدین کے لیے اور اپنے گھر میں داخل ہونے والے اہلِ ایمان کے لیے مغفرت کی دعا کی؟","حضرت نوحؑ","حضرت ابراہیمؑ","حضرت یوسفؑ","حضرت موسیٰؑ","سورۃ نوح کی آیت ۲۸ میں حضرت نوحؑ نے اپنے لیے، اپنے والدین کے لیے اور سب مومن مردوں اور عورتوں کے لیے مغفرت مانگی۔","حضرت نوحؑ کی دعا"],["کس کلمے کا مطلب ہے کہ تمام تعریفیں اللہ ہی کے لیے ہیں؟","الحمد للہ","سبحان اللہ","اللہ اکبر","استغفر اللہ","الحمد للہ کہہ کر ہم اللہ کی تعریف کرتے ہیں اور اس کا شکر ادا کرتے ہیں۔ سبحان اللہ میں اس کی پاکی بیان کرتے ہیں اور استغفر اللہ کہہ کر بخشش مانگتے ہیں۔","ذکرِ الٰہی"],["دعا «یَا حَیُّ یَا قَیُّوْمُ بِرَحْمَتِکَ أَسْتَغِیْثُ» میں اللہ کی رحمت کے وسیلے سے کس چیز کی درخواست کی گئی ہے؟","مدد","علم","مغفرت","صبر","اس دعا میں «بِرَحْمَتِکَ أَسْتَغِیْثُ» کا مطلب ہے کہ میں تیری رحمت کے وسیلے سے مدد مانگتا ہوں۔","دعا کا مفہوم"],["حدیث بیان کرنے والے راویوں کے سلسلے کو کیا کہتے ہیں؟","سند","متن","تفسیر","تجوید","سند سے پتا چلتا ہے کہ کس راوی نے کس سے حدیث سنی۔ حدیث کے اصل الفاظ کو متن کہتے ہیں۔","علمِ حدیث"],["مشعل کو ایک آیت کا مطلب معلوم ہے۔ وہ تلاوت کرتے وقت ہر حرف صحیح مخرج سے ادا کرنا چاہتی ہے۔ اسے کون سا علم سیکھنا چاہیے؟","تجوید","تفسیر","عربی قواعد","خطاطی","تجوید سے قرآن مجید کی درست تلاوت کا طریقہ آتا ہے۔ تفسیر سے آیات کا مطلب سمجھ میں آتا ہے۔","تلاوتِ قرآن"],["کس مختصر سورت میں خیرِ کثیر عطا کرنے کا ذکر کرنے کے بعد نماز پڑھنے اور قربانی کرنے کا حکم دیا گیا ہے؟","سورۃ الکوثر","سورۃ الاخلاص","سورۃ الفیل","سورۃ العصر","سورۃ الکوثر کی تین آیات ہیں۔ دوسری آیت میں اللہ کی عطا کا شکر ادا کرنے کے لیے نماز پڑھنے اور قربانی کرنے کا حکم ہے۔","مختصر سورتیں"],["سورۃ الفلق اور سورۃ الناس کی ابتدائی آیات میں ہمیں اللہ سے کیا مانگنا سکھایا گیا ہے؟","برائی سے پناہ","علم میں اضافہ","والدین کی مغفرت","سفر میں آسانی","دونوں سورتوں کا آغاز اللہ کی پناہ مانگنے سے ہوتا ہے۔ سورۃ الفلق میں صبح کے رب اور سورۃ الناس میں انسانوں کے رب کی پناہ مانگی گئی ہے۔","اللہ کی پناہ"],["عقیدۂ ختمِ نبوت سے کیا مراد ہے؟","حضرت محمد ﷺ کو آخری نبی ماننا","اللہ کو ایک ماننا","قیامت کے دن پر ایمان لانا","آسمانی کتابوں پر ایمان لانا","ختمِ نبوت کا مطلب ہے کہ حضرت محمد ﷺ اللہ کے آخری نبی ہیں۔ اللہ کو ایک ماننے کا نام توحید ہے۔","ختمِ نبوت"],["حضرت محمد ﷺ کے پاس قرآن مجید کی وحی کون سے فرشتے لاتے تھے؟","حضرت جبرائیلؑ","حضرت میکائیلؑ","حضرت اسرافیلؑ","حضرت مالکؑ","سورۃ البقرہ کی آیت ۹۷ میں بتایا گیا ہے کہ حضرت جبرائیلؑ نے اللہ کے حکم سے قرآن مجید نبی کریم ﷺ کے دل پر اتارا۔","فرشتے"],["کراماً کاتبین کی کیا ذمہ داری ہے؟","انسانوں کے اعمال لکھنا","انبیائے کرامؑ تک وحی پہنچانا","جہنم کے دروازوں کی نگرانی کرنا","صور پھونکنا","کراماً کاتبین کا مطلب ہے معزز لکھنے والے۔ یہ فرشتے ہمارے اعمال لکھتے ہیں۔ اس سے ہمیں اپنے کاموں کی جواب دہی کا احساس ہوتا ہے۔","فرشتے"],["کس آسمانی کتاب کے ساتھ اس نبی کا نام درست لکھا گیا ہے جن پر وہ نازل ہوئی؟","زبور اور حضرت داؤدؑ","تورات اور حضرت عیسیٰؑ","انجیل اور حضرت موسیٰؑ","زبور اور حضرت ابراہیمؑ","اللہ نے حضرت داؤدؑ کو زبور، حضرت موسیٰؑ کو تورات اور حضرت عیسیٰؑ کو انجیل عطا فرمائی۔","آسمانی کتابیں"],["پہلے انبیائے کرامؑ پر نازل ہونے والی وحی کے ذکر میں لفظ «صُحُف» کے کیا معنی ہیں؟","لکھے ہوئے اوراق","کتاب کے ابواب","دعا کے الفاظ","فرشتوں کے نام","صُحُف، صحیفہ کی جمع ہے۔ سورۃ الاعلیٰ میں حضرت ابراہیمؑ اور حضرت موسیٰؑ کے صحیفوں کا ذکر ہے۔","وحی"],["سورۃ الاخلاص میں بنیادی طور پر کس عقیدے کی تعلیم دی گئی ہے؟","توحید","رسالت","آخرت","فرشتوں پر ایمان","سورۃ الاخلاص کی پہلی آیت میں بتایا گیا ہے کہ اللہ ایک ہے۔ اسی عقیدے کو توحید کہتے ہیں۔","اللہ کی وحدانیت"],["مشعل امتحان کی تیاری کرتی ہے، دعا مانگتی ہے اور نتیجے کے لیے اللہ پر بھروسا رکھتی ہے۔ اس بھروسے کو کیا کہتے ہیں؟","توکل","شکر","ایثار","مشاورت","اپنی پوری کوشش کر کے اللہ پر بھروسا کرنا توکل ہے۔ مشعل نے محنت بھی کی اور اللہ پر بھروسا بھی رکھا۔","اللہ پر بھروسا"],["سورۃ البقرہ کی آیت ۱۸۳ کے مطابق روزے سے ہمارے اندر کون سی صفت پیدا ہونی چاہیے؟","تقویٰ","ایثار","مشاورت","امانت داری","اللہ کے احکام کا خیال رکھتے ہوئے گناہوں سے بچنا تقویٰ ہے۔ مثلاً روزے کی حالت میں غصہ آئے تو کسی کو برا بھلا کہنے سے بچنا۔","روزے کا مقصد"],["رمضان میں ہر روز روزہ کب شروع ہوتا ہے اور کب ختم ہوتا ہے؟","صبحِ صادق سے غروبِ آفتاب تک","طلوعِ آفتاب سے غروبِ آفتاب تک","صبحِ صادق سے دوپہر تک","طلوعِ آفتاب سے آدھی رات تک","روزہ صبحِ صادق سے شروع ہوتا ہے، جب سورج ابھی نہیں نکلا ہوتا۔ روزہ سورج غروب ہونے پر ختم ہوتا ہے۔","روزے کے اوقات"],["مشعل صبحِ صادق سے پہلے کھانا کھاتی ہے اور شام کو روزہ کھولتی ہے۔ ان دونوں کو بالترتیب کیا کہتے ہیں؟","سحری اور افطار","افطار اور سحری","سحری اور تراویح","افطار اور تراویح","روزہ رکھنے کے لیے صبحِ صادق سے پہلے کھانا سحری ہے۔ روزہ کھولنے کو افطار کہتے ہیں۔ تراویح رمضان کی راتوں میں پڑھی جانے والی نماز ہے۔","رمضان المبارک"],["نمازِ جنازہ کا بنیادی مقصد کیا ہے؟","میت کے لیے دعا کرنا","اللہ سے بارش کی دعا کرنا","رمضان کے اختتام پر عید منانا","سفر کے بعد شکر ادا کرنا","نمازِ جنازہ میں اللہ سے میت کے لیے رحمت اور مغفرت کی دعا کی جاتی ہے۔","نمازِ جنازہ"],["عید الاضحیٰ پر قربانی کرتے ہوئے ہم کس نبی کی فرمانبرداری کو یاد کرتے ہیں؟","حضرت ابراہیمؑ","حضرت نوحؑ","حضرت داؤدؑ","حضرت یونسؑ","حضرت ابراہیمؑ اللہ کے حکم پر اپنی عزیز ترین چیز قربان کرنے کے لیے تیار ہو گئے تھے۔ قربانی ہمیں ان کی اطاعت کی یاد دلاتی ہے۔","قربانی"],["ہجری تقویم کے مطابق عید الفطر کس تاریخ کو ہوتی ہے؟","یکم شوال","۱۰ ذوالحجہ","یکم رمضان","۱۰ محرم","رمضان کے بعد شوال کا مہینہ آتا ہے۔ عید الفطر یکم شوال کو اور عید الاضحیٰ ۱۰ ذوالحجہ کو ہوتی ہے۔","ہجری تقویم"],["درود شریف پڑھتے وقت ہم اللہ سے نبی کریم ﷺ پر کیا نازل فرمانے کی دعا کرتے ہیں؟","رحمتیں اور برکتیں","وحی","نئی شریعت","نئی آسمانی کتاب","درود شریف میں ہم نبی کریم ﷺ کے لیے رحمت اور برکت کی دعا کرتے ہیں۔ درودِ ابراہیمی میں آپ ﷺ کی آل کا بھی ذکر ہے۔","درود شریف"],["غزوۂ احزاب کا دوسرا نام کیا ہے؟","غزوۂ خندق","غزوۂ بدر","غزوۂ اُحد","غزوۂ حنین","احزاب سے مراد وہ گروہ ہیں جو مسلمانوں کے مقابلے کے لیے اکٹھے ہوئے تھے۔ اسی غزوے میں مسلمانوں نے دفاع کے لیے خندق کھودی تھی۔","غزوۂ خندق"],["مسلمانوں نے اپنے شہر کی حفاظت کے لیے کس صحابی کے مشورے پر خندق کھودی؟","حضرت سلمان فارسیؓ","حضرت بلال بن رباحؓ","حضرت زید بن ثابتؓ","حضرت ابو ایوب انصاریؓ","حضرت سلمان فارسیؓ نے خندق کھودنے کا مشورہ دیا۔ دفاع کا یہ طریقہ فارس میں رائج تھا۔ اس واقعے سے مشورے کی اہمیت معلوم ہوتی ہے۔","مشاورت"],["غزوۂ خندق میں مسلمان کس شہر کا دفاع کر رہے تھے؟","مدینہ منورہ","مکہ مکرمہ","طائف","بیت المقدس","مدینہ منورہ کی جس سمت سے دشمن کے داخل ہونے کا خطرہ تھا، مسلمانوں نے وہاں خندق کھودی۔","سیرتِ نبوی ﷺ اور مقامات"],["صلح حدیبیہ سے پہلے مسلمان کس مقصد سے مکہ مکرمہ کی طرف روانہ ہوئے تھے؟","عمرہ ادا کرنے کے لیے","حجۃ الوداع ادا کرنے کے لیے","دوبارہ مکہ میں آباد ہونے کے لیے","تجارتی قافلے میں شامل ہونے کے لیے","مسلمان عمرے کی نیت سے روانہ ہوئے تھے۔ معاہدے کے مطابق وہ اس سال واپس چلے گئے اور اگلے سال عمرہ ادا کیا۔","صلح حدیبیہ"],["غزوۂ خندق کے بعد اور فتح مکہ سے پہلے کون سا واقعہ پیش آیا؟","صلح حدیبیہ","ہجرتِ مدینہ","غزوۂ اُحد","حجۃ الوداع","غزوۂ خندق ۵ ہجری میں، صلح حدیبیہ ۶ ہجری میں اور فتح مکہ ۸ ہجری میں ہوئی۔","واقعات کی ترتیب"],["صلح حدیبیہ کے بعد مسلمانوں اور قریش کے لیے پُرامن ملاقاتیں کیوں آسان ہو گئیں؟","دونوں نے جنگ بندی پر اتفاق کیا۔","دونوں ایک ہی شہر میں آباد ہو گئے۔","دونوں نے نیا تجارتی راستہ بنایا۔","دونوں نے مل کر حج ادا کیا۔","جنگ بندی کا مطلب ہے لڑائی روکنے پر اتفاق کرنا۔ اس سے دونوں طرف کے لوگوں کو ملنے اور بات چیت کرنے کا موقع ملا۔","قیامِ امن"],["مدینہ منورہ میں مسجدِ نبوی ﷺ کا چبوترہ «صُفّہ» کس کام آتا تھا؟","تعلیم اور رہائش کے لیے","تجارتی سامان رکھنے کے لیے","سرکاری کاغذات محفوظ کرنے کے لیے","مسافروں کو کھانا بیچنے کے لیے","اہلِ صُفّہ قرآن مجید اور نبی کریم ﷺ کی تعلیمات سیکھتے تھے۔ جن لوگوں کے پاس رہنے کی جگہ نہیں تھی، انہیں وہاں ٹھہرنے کی سہولت بھی ملتی تھی۔","مدینہ میں تعلیم"],["مشعل نے اسکول کی سیر پر جانے کے لیے اپنی جگہ ایک ایسی ہم جماعت کو دے دی جسے اس کی زیادہ ضرورت تھی۔ دوسروں کو خود پر ترجیح دینے کی اس خوبی کو کیا کہتے ہیں؟","ایثار","شکر","صبر","توکل","ایثار کا مطلب ہے کہ انسان اپنی ضرورت کے باوجود دوسرے کی ضرورت کو ترجیح دے۔","دوسروں کا خیال"],["مشعل کو نئی کتابیں ملیں۔ وہ اس نعمت پر اللہ کی تعریف کرتی ہے اور ان کتابوں سے دوسروں کو بھی پڑھاتی ہے۔ اللہ کی نعمت کا اعتراف کرنے کو کیا کہتے ہیں؟","شکر","صبر","اخلاص","مشاورت","اللہ کی نعمت کا شکر زبان سے بھی ادا ہوتا ہے اور نعمت کو اچھے کام میں استعمال کرنے سے بھی۔","شکر گزاری"],["مشعل کی ہم جماعت بات کر رہی ہے۔ مشعل کے ذہن میں ایک سوال آتا ہے۔ اسے سوال کب پوچھنا چاہیے؟","جب ہم جماعت اپنی بات مکمل کر لے","جیسے ہی کوئی نیا لفظ سنائی دے","جب ہم جماعت مثال دے رہی ہو","جب دوسری طالبہ جواب دینا شروع کرے","بات مکمل ہونے کا انتظار کرنا اچھی عادت ہے۔ ہو سکتا ہے اگلے ہی جملے میں مشعل کے سوال کا جواب مل جائے۔","سننے کے آداب"],["جماعت کی دعوت میں طالبات اسراف سے بچنا چاہتی ہیں۔ اسراف کا کیا مطلب ہے؟","ضرورت سے زیادہ خرچ کرنا یا چیزیں ضائع کرنا","کسی سے کیا ہوا وعدہ پورا کرنا","دوسرے کی ضرورت کو ترجیح دینا","ضرورت مند کو کوئی چیز صدقے میں دینا","مہمانوں کی تعداد کے مطابق کھانا تیار کیا جائے تو کھانا ضائع ہونے سے بچتا ہے۔ اس طرح اسراف سے بچا جا سکتا ہے۔","اعتدال"],["مشعل کو سوال حل کرنے کا دوسرا مرحلہ سمجھ نہیں آیا۔ وہ کس جملے سے اپنی معلمہ کو ادب کے ساتھ اپنی مشکل صاف بتا سکتی ہے؟","کیا آپ دوسرا مرحلہ دوبارہ سمجھا دیں گی؟","کیا ہم اب اگلا سوال حل کر سکتے ہیں؟","کیا میں یہ مشق کل مکمل کر سکتی ہوں؟","کیا میں پہلے آخری جواب لکھ سکتی ہوں؟","مشعل نے اس مرحلے کا نام لیا جہاں اسے مشکل پیش آئی۔ اس طرح معلمہ کو معلوم ہو گیا کہ کیا سمجھانا ہے۔","علم حاصل کرنے کے آداب"],["مشعل اللہ کی رضا کے لیے چندہ جمع کرنے میں مدد کرتی ہے۔ وہ نہیں چاہتی کہ لوگ اس کی تعریف کریں۔ نیت کی اس پاکیزگی کو کیا کہتے ہیں؟","اخلاص","صبر","شکر","مشاورت","اللہ کی رضا کے لیے نیکی کرنا اخلاص ہے۔ خلوص سے کام کرنے والا اس وقت بھی نیکی کرتا ہے جب کوئی اسے دیکھ نہ رہا ہو۔","نیت کی پاکیزگی"],["مشعل پہلی کوشش میں کامیاب نہیں ہوئی۔ اس نے ہمت نہیں ہاری اور سکون سے دوبارہ کوشش کی۔ مشکل میں ثابت قدم رہنے کی اس خوبی کو کیا کہتے ہیں؟","صبر","مشاورت","شکر","ایثار","صبر میں مشکل کے وقت حوصلہ رکھنا اور کوشش جاری رکھنا شامل ہے۔ مشعل اپنی غلطی سے سیکھ کر پھر کوشش کر سکتی ہے۔","صبر و استقامت"],["انسانوں کے ایک دوسرے پر جو حقوق ہیں، انہیں کیا کہتے ہیں؟","حقوق العباد","حقوق اللہ","توکل","توحید","دوسرے لوگوں کے جو حق ہم پر ہیں، انہیں حقوق العباد کہتے ہیں۔ ادھار لی ہوئی چیز واپس کرنا اس کی ایک مثال ہے۔","دوسروں کے حقوق"],["کتب خانے کی کتاب واپس کرتے وقت مشعل کو اس کے پھٹے ہوئے صفحے کے بارے میں عملے کو کیوں بتانا چاہیے؟","تاکہ اگلی طالبہ کو کتاب دینے سے پہلے صفحہ ٹھیک کیا جا سکے۔","تاکہ کتاب کو نیا عطیہ شمار کیا جائے","تاکہ وہ کتاب اگلی سہ ماہی تک رکھ سکے","تاکہ اگلی طالبہ سے مرمت کے پیسے لیے جائیں","اسکول کی کتابیں سب طالبات کے استعمال کے لیے ہیں۔ نقصان کی اطلاع دینے سے ان کی بروقت مرمت ہو سکتی ہے۔","مشترکہ املاک"],["ایک دکان دار کو معلوم ہے کہ بستے کی ایک سلائی کمزور ہے۔ اسے خریدار کو یہ بات کب بتانی چاہیے؟","سودا طے ہونے سے پہلے","قیمت ادا کرنے کے بعد","صرف سلائی کھل جانے پر","جب خریدار بستہ واپس لائے","دیانت داری کا تقاضا ہے کہ خریدار کو فیصلہ کرنے سے پہلے عیب کا پتا ہو۔ صرف قیمت کم کر دینے سے خریدار کو عیب کا علم نہیں ہوتا۔","کسبِ حلال"],["مشعل کی ٹیم کو دوپہر بارہ بجے ہال اگلی ٹیم کے حوالے کرنا ہے۔ سامان سمیٹنے میں دس منٹ لگتے ہیں۔ سامان سمیٹنا شروع کرنے کا آخری وقت کیا ہے؟","گیارہ بج کر پچاس منٹ پر","گیارہ بج کر پچپن منٹ پر","دوپہر بارہ بجے","بارہ بج کر دس منٹ پر","بارہ بجنے سے دس منٹ پہلے گیارہ بج کر پچاس منٹ ہوتے ہیں۔ وقت پر ہال خالی کرنا اگلی ٹیم کے حق کا خیال رکھنا ہے۔","وقت کی پابندی"],["دکان دار نے بقایا رقم دیتے وقت غلطی سے مشعل کو سو روپے زیادہ دے دیے۔ یہ اضافی رقم کس کا حق ہے؟","دکان دار کا","اسکول کے فنڈ کا","جماعت کی خزانچی کا","خریدار کا","مشعل کو رسید دیکھ کر اضافی سو روپے دکان دار کو واپس کرنے چاہییں کیونکہ یہ رقم اسے غلطی سے ملی ہے۔","دیانت داری"],["مشعل نے اسکول کا نل بند کر دیا مگر پانی پھر بھی ٹپک رہا ہے۔ اب اسے کیا کرنا چاہیے؟","عملے کو بتائے کہ کس نل سے پانی ٹپک رہا ہے۔","اگلی جماعت کو دوسرا نل استعمال کرنے کو کہے۔","پانی کا بل آنے تک انتظار کرے۔","نل کے نیچے پیالی رکھ کر گھر چلی جائے۔","اطلاع ملنے پر عملہ نل کی مرمت کروا سکتا ہے۔ اسکول کا پانی سب کے لیے ہے اور اسے ضائع ہونے سے بچانا سب کی ذمہ داری ہے۔","مشترکہ وسائل"],["ایک سہیلی نے مشعل کو بند لفافے میں خط دیا تاکہ وہ اسے کسی اور تک پہنچا دے۔ کسی کی دیکھ بھال میں دی گئی چیز کو کیا کہتے ہیں؟","امانت","مشاورت","ایثار","صبر","مشعل کے پاس یہ خط امانت ہے۔ اسے لفافہ کھولے بغیر خط اسی شخص کو دینا چاہیے جس کے نام وہ لکھا گیا ہے۔","امانت داری"],["حضرت امام حسن بن علیؓ کا نبی کریم ﷺ سے کیا رشتہ تھا؟","نواسے تھے","چچا تھے","چچا زاد بھائی تھے","بھتیجے تھے","حضرت امام حسنؓ کے والد حضرت علی بن ابی طالبؓ تھے۔ ان کی والدہ حضرت فاطمہؓ نبی کریم ﷺ کی صاحبزادی تھیں۔","خاندانِ رسول ﷺ"],["ان میں سے کون سے دو نام حضرت علی بن ابی طالبؓ اور حضرت فاطمہؓ کی اولاد کے ہیں؟","حضرت حسنؓ اور حضرت زینبؓ","حضرت عبداللہ اور حضرت آمنہ","حضرت حمزہؓ اور حضرت عباسؓ","حضرت ابراہیمؑ اور حضرت اسماعیلؑ","حضرت حسنؓ اور حضرت زینبؓ دونوں حضرت علیؓ اور حضرت فاطمہؓ کے بچے تھے۔ ان کا تعلق اہلِ بیت سے تھا۔","اہلِ بیت"],["حضرت زینب بنت علیؓ کے نام میں «بنت» کا کیا مطلب ہے؟","کی بیٹی","کی بہن","کی والدہ","کی بیوی","زینب بنت علی کا مطلب ہے علی کی بیٹی زینب۔ اسی طرح «ابن» کے معنی ہیں کسی کا بیٹا۔","ناموں کا مفہوم"],["مشعل قرآن مجید کی ایک آیت کو اس کے سیاق و سباق کے ساتھ سمجھنا چاہتی ہے۔ اسے سب سے زیادہ مدد کس علم سے ملے گی؟","تفسیر","تجوید","خطاطی","اسلامی تاریخ","تفسیر میں قرآن مجید کی آیات کا مطلب اور پس منظر سمجھایا جاتا ہے۔ تجوید سے درست تلاوت کا طریقہ سیکھتے ہیں۔","دینی علوم"],["کون سا منصوبہ سائنسی علم کے ذریعے محلے کے لوگوں کی براہِ راست خدمت کی مثال ہے؟","پانی کا ضیاع ناپنا اور پائپوں کی مرمت میں مدد دینا","دس دریاؤں کے نام یاد کرنا","مشہور ایجادات کی تاریخیں یاد کرنا","پانی کے سالمے کی تصویر بنانے کی مشق کرنا","علم کی مدد سے لوگوں کا مشترکہ مسئلہ حل کرنا خدمت ہے۔ جن پائپوں سے پانی ٹپکتا ہے ان کی مرمت کروانے سے سب کے لیے پانی بچتا ہے۔","علمِ نافع"],["ایک غیر مصدقہ پیغام میں کسی طالبہ پر نقل کرنے کا الزام لگایا گیا ہے۔ سورۃ الحجرات کی آیت ۶ کے مطابق مشعل کو اس پر یقین کرنے سے پہلے کیا کرنا چاہیے؟","کسی قابلِ اعتماد بڑے کی مدد سے حقیقت معلوم کرے۔","گنے کہ پیغام کتنی بار آگے بھیجا گیا ہے۔","قریبی سہیلی نے بھیجا ہو تو اسے سچ مان لے۔","گروپ میں رائے شماری سے پیغام کی سچائی طے کرے۔","سورۃ الحجرات میں خبر کی تحقیق کرنے کی ہدایت دی گئی ہے تاکہ لاعلمی میں کسی بے گناہ کو نقصان نہ پہنچے۔","خبر کی تحقیق"],["حضرت امام حسن بن علیؓ نے حضرت معاویہؓ سے صلح کر کے کس چیز کی حفاظت کرنا چاہی؟","مسلمانوں کے اتحاد اور ان کی جانوں کی","نئے تجارتی راستے تک رسائی کی","مدینہ کی ایک منڈی کی ملکیت کی","حج کے قافلے کی نگرانی کے اختیار کی","حضرت امام حسنؓ نے مسلمانوں میں مزید خونریزی روکنے کے لیے صلح کا راستہ اختیار کیا۔ آپ کی مثال سے معلوم ہوتا ہے کہ صلح کے ذریعے لوگوں کی جانیں بچائی جا سکتی ہیں۔","صلح اور خدمتِ خلق"]],[["”سکردو کے ایک بازار میں دکان دار شالیں بیچ رہا تھا۔“ اس جملے میں اسمِ عَلَم کون سا ہے؟","سکردو","بازار","دکان دار","شالیں","”سکردو“ ایک خاص شہر کا نام ہے۔ بازار، دکان دار اور شالیں عام نام ہیں۔","اسمِ عَلَم"],["”اسد اللہ خان اپنے شعروں میں غالب کا نام استعمال کرتے تھے۔“ شاعری میں اختیار کیے گئے اس نام کو کیا کہتے ہیں؟","تخلص","کنیت","خطاب","اصل نام","شاعر اپنے کلام میں جو مخصوص نام اختیار کرتا ہے، اسے تخلص کہتے ہیں۔","تخلص"],["حسن کے والد کو بیٹے کی نسبت سے ”ابو حسن“ کہا جاتا ہے۔ ایسے نام کو کیا کہتے ہیں؟","کنیت","تخلص","اصل نام","خطاب","اولاد کی نسبت سے رکھا گیا نام کنیت کہلاتا ہے۔ ”ابو حسن“ کے معنی ہیں حسن کے والد۔","کنیت"],["”مشعل کو لاہور میں دریائے راوی کے کنارے ایک سیپی ملی۔“ دیے گئے الفاظ میں سے اسمِ نکرہ چنیے۔","سیپی","مشعل","راوی","لاہور","”سیپی“ کسی بھی سیپی کے لیے بولا جا سکتا ہے۔ مشعل، راوی اور لاہور خاص نام ہیں۔","اسمِ نکرہ"],["مشعل نے کہا، ”میں تمہیں کل اپنی تصویر دکھاؤں گی۔“ لفظ ”میں“ کس قسم کی ضمیر ہے؟","ضمیرِ متکلم","ضمیرِ مخاطب","ضمیرِ غائب","ضمیرِ استفہام","بولنے والی مشعل نے اپنے لیے ”میں“ کہا ہے۔ بولنے والے کی ضمیر کو ضمیرِ متکلم کہتے ہیں۔","اقسامِ ضمیر"],["”میں نے اسے بتایا کہ آپ نے ہمیں نئی کتاب دی ہے۔“ اس جملے میں کون سی ضمیر بتاتی ہے کہ کتاب کسے ملی؟","ہمیں","میں","اسے","آپ","”ہمیں“ کا مطلب ”ہم کو“ ہے۔ خبر ”اسے“ دی گئی، لیکن کتاب ”ہمیں“ ملی۔","ضمیر کی حالت"],["”مشعل اپنی بہن کے ساتھ میلے میں گئی۔“ لفظ ”اپنی“ کس کی طرف اشارہ کرتا ہے؟","مشعل کی طرف","بہن کی طرف","میلے کی طرف","سننے والے کی طرف","جملے کا فاعل مشعل ہے۔ ”اپنی بہن“ سے مراد مشعل کی بہن ہے۔","ضمیر کا مرجع"],["”مشعل کو دو خوب صورت کشمیری شالیں پسند آئیں۔“ کون سا لفظ شالوں کا تعلق کسی علاقے سے ظاہر کرتا ہے؟","کشمیری","شالیں","دو","خوب صورت","”کشمیری“ صفتِ نسبتی ہے۔ اس سے شالوں کا تعلق کشمیر سے ظاہر ہوتا ہے۔ ”دو“ تعداد اور ”خوب صورت“ خوبی بتاتا ہے۔","صفت کا استعمال"],["”مشعل نے تین جھنڈیوں کے لیے دو میٹر کپڑا خریدا۔“ کون سے دو الفاظ کپڑے کی لمبائی بتاتے ہیں؟","دو میٹر","تین جھنڈیوں","کپڑا خریدا","میٹر کپڑا","”تین“ جھنڈیوں کی تعداد بتاتا ہے۔ کپڑے کی لمبائی بتانے کے لیے مقدار ”دو“ اور پیمائش کی اکائی ”میٹر“ دونوں ضروری ہیں۔","صفتِ مقداری"],["”تیسری قطار میں چار بچے اور پہلی قطار میں دو بچے بیٹھے ہیں۔“ چار بچوں والی قطار کی ترتیب کس لفظ سے ظاہر ہوتی ہے؟","تیسری","چار","پہلی","دو","”تیسری“ اور ”پہلی“ ترتیب بتاتے ہیں۔ چار بچے تیسری قطار میں ہیں، جب کہ دو بچے پہلی قطار میں ہیں۔","عددِ ترتیبی"],["”مشعل نے اپنے تجربے کے نتائج لکھے۔“ لفظ ”نتائج“ کی واحد صورت سے یہ جملہ مکمل کیجیے۔ ”تجربے کا ایک ___ سامنے آیا۔“","نتیجہ","نتاج","نتیجے","نتیجوں","ایک کے لیے ”نتیجہ“ کہتے ہیں۔ ایک سے زیادہ کے لیے ”نتائج“ یا ”نتیجے“ لکھ سکتے ہیں۔","واحد اور جمع"],["عربی قاعدے کے مطابق ”قانون“ کی جمع چنیے۔","قوانین","قواعد","قانونی","اصول","”قانون“ کی جمع ”قوانین“ ہے، جیسے ”ہم ٹریفک کے قوانین پر عمل کرتے ہیں۔“ ”قواعد“ کا واحد ”قاعدہ“ ہے۔","عربی جمع"],["کس جوڑے میں پہلے واحد اور پھر اس کی جمع لکھی گئی ہے؟","منظر، مناظر","تصاویر، تصویر","سوال، جواب","حروف، حرف","”منظر“ ایک نظارے کے لیے اور ”مناظر“ ایک سے زیادہ نظاروں کے لیے آتا ہے۔","واحد اور جمع"],["”مشعل نے کتاب میں کئی خوب صورت ___ دیکھیں۔“ لفظ ”تصویر“ کی عربی جمع چنیے۔","تصاویر","تصویریں","تصویر","تصویروں","”تصاویر“ عربی قاعدے کے مطابق جمع ہے۔ ”تصویریں“ بھی درست جمع ہے مگر یہ اردو قاعدے کے مطابق ہے۔","عربی جمع"],["”مشعل سبز وادی میں اتری۔“ صرف ”وادی“ کو جمع میں بدلیں تو جملے کی درست صورت کیا ہو گی؟","مشعل سبز وادیوں میں اتری۔","مشعل سبز وادیاں میں اتری۔","مشعل سبز وادیوں میں اتریں۔","مشعل سبز وادیاں میں اتریں۔","”میں“ سے پہلے ”وادیاں“ کی صورت ”وادیوں“ ہو جاتی ہے۔ مشعل ایک لڑکی ہے، اس لیے فعل ”اتری“ برقرار رہے گا۔","جمع کی حالت"],["”مشعل نے میز پر ___ رکھا۔“ خالی جگہ میں کیا آئے گا؟","نیا اخبار","نئی اخبار","نئے اخبار","نئی کتاب","”اخبار“ مذکر ہے، اس لیے ”نیا اخبار رکھا“ درست ہے۔ ”کتاب“ مؤنث ہے، اس لیے اس کے ساتھ ”رکھی“ لکھیں گے۔","تذکیر و تانیث"],["”مشعل نے دونوں کھڑکیاں ___۔“ درست فعل چنیے۔","کھولیں","کھولا","کھولی","کھولے","اس جملے میں فاعل کے ساتھ ”نے“ آیا ہے۔ فعل کا تعلق ”کھڑکیاں“ سے ہے، جو مؤنث جمع ہے۔ اس لیے ”کھولیں“ درست ہے۔","فعل کی مطابقت"],["”پہاڑ کی چوٹی پر برف ___ تھی۔“ درست لفظ چنیے۔","جمی","جما","جمے","جمیں","”برف“ مؤنث واحد ہے۔ اس کے ساتھ ”جمی تھی“ درست ہے۔","تذکیر و تانیث"],["”لڑکا اپنا بستہ اٹھا رہا تھا۔“ لڑکے کی جگہ مشعل کا نام رکھ کر درست جملہ چنیے۔","مشعل اپنا بستہ اٹھا رہی تھی۔","مشعل اپنی بستہ اٹھا رہی تھی۔","مشعل اپنا بستہ اٹھا رہا تھا۔","مشعل اپنے بستہ اٹھا رہی تھی۔","”رہی تھی“ مشعل کے لیے ہے۔ ”اپنا“ کا تعلق بستے سے ہے اور ”بستہ“ مذکر واحد ہے۔","ضمیر اور فعل"],["”یہ چھوٹا پرندہ اڑ گیا۔“ پورے جملے کی درست جمع چنیے۔","یہ چھوٹے پرندے اڑ گئے۔","یہ چھوٹی پرندے اڑ گئے۔","یہ چھوٹے پرندوں اڑ گئے۔","یہ چھوٹے پرندے اڑ گیا۔","مذکر جمع ”پرندے“ کے ساتھ صفت ”چھوٹے“ اور فعل ”اڑ گئے“ درست ہیں۔","واحد سے جمع"],["”مشعل نے پتنگ بنائی۔“ اس جملے میں فعل ماضی کی کون سی قسم استعمال ہوئی ہے؟","ماضی مطلق","ماضی قریب","ماضی بعید","ماضی استمراری","”بنائی“ سے کام کا گزرے ہوئے زمانے میں مکمل ہونا معلوم ہوتا ہے۔ اس کے ساتھ ”ہے“ یا ”تھی“ نہیں آیا۔","ماضی مطلق"],["”پہاڑ سے دھند چھٹ گئی۔“ یہی بات ماضی قریب میں کیسے لکھیں گے؟","پہاڑ سے دھند چھٹ گئی ہے۔","پہاڑ سے دھند چھٹ گئی تھی۔","پہاڑ سے دھند چھٹ رہی ہے۔","پہاڑ سے دھند چھٹ جائے گی۔","”چھٹ گئی ہے“ میں کام مکمل ہو چکا ہے اور اس کا تعلق حال سے ہے۔","ماضی قریب"],["”مسافر کشتی میں بیٹھ گئے ہیں۔“ فعل کو ماضی بعید میں بدلیے۔","مسافر کشتی میں بیٹھ گئے تھے۔","مسافر کشتی میں بیٹھ گئے۔","مسافر کشتی میں بیٹھ رہے تھے۔","مسافر کشتی میں بیٹھ جائیں گے۔","”بیٹھ گئے تھے“ بتاتا ہے کہ مسافروں کے بیٹھنے کا کام ماضی میں پہلے ہی مکمل ہو چکا تھا۔","ماضی بعید"],["”جب گھنٹی بجی تو مشعل اور اس کی سہیلیاں ___۔“ کون سا فعل بتاتا ہے کہ اس وقت لکھنے کا کام جاری تھا؟","لکھ رہی تھیں","لکھ چکی تھیں","لکھیں گی","لکھ چکی ہیں","”لکھ رہی تھیں“ سے پتا چلتا ہے کہ گھنٹی بجنے کے وقت بھی لکھنے کا عمل جاری تھا۔","ماضی استمراری"],["مشعل نے کہا، ”کاش میں نے بھی وہ منظر دیکھا ہوتا!“ یہاں مشعل کس بات کا اظہار کر رہی ہے؟","ایک ادھوری خواہش","کسی بات کا یقین","ایک درخواست","ایک پکا وعدہ","”کاش“ اور ”دیکھا ہوتا“ سے ایسی خواہش ظاہر ہوتی ہے جو پوری نہ ہو سکی۔ اسے ماضی تمنائی کہتے ہیں۔","ماضی تمنائی"],["کس جملے میں گزرے ہوئے واقعے کے بارے میں اندازہ لگایا گیا ہے؟","مشعل نے خط پڑھ لیا ہو گا۔","مشعل نے خط پڑھ لیا تھا۔","مشعل خط پڑھ رہی تھی۔","مشعل نے خط پڑھ لیا ہے۔","”پڑھ لیا ہو گا“ سے اندازہ ظاہر ہوتا ہے۔ بولنے والے کو یقین نہیں کہ مشعل نے خط پڑھ لیا ہے یا نہیں۔","ماضی میں احتمال"],["”جنگل کا محافظ پہنچا تو برفانی چیتے کا بچہ غار میں چھپ چکا تھا۔“ پہلے کیا ہوا؟","بچہ غار میں چھپا۔","محافظ غار میں چھپا۔","محافظ وہاں پہنچا۔","دونوں کام ایک ساتھ ہوئے۔","”چھپ چکا تھا“ ماضی بعید ہے۔ بچہ محافظ کی آمد سے پہلے ہی چھپ گیا تھا۔","واقعات کی ترتیب"],["”مشعل نے کھلاڑیوں کی تصویریں کھینچی تھیں۔“ اس جملے کو ماضی مطلق میں بدلنے کے لیے درست فعل چنیے۔","کھینچیں","کھینچی","کھینچا","کھینچے","ماضی مطلق میں ”تھیں“ ہٹانے پر مؤنث جمع ”تصویریں“ کے مطابق ”کھینچیں“ آئے گا۔","ماضی مطلق"],["”مشعل اور اس کی سہیلیاں رسیاں سمیٹ رہی تھیں۔“ فعل ”سمیٹ رہی تھیں“ کا مصدر کیا ہے؟","سمیٹنا","سمیٹتے","سمیٹا","سمیٹیں","”سمیٹنا“ میں صرف کام کا نام ہے۔ اس سے کسی خاص زمانے یا کرنے والے کا پتا نہیں چلتا۔","مصدر"],["”مشعل نے چراغ جلایا۔“ کون سا جملہ ظاہر کرتا ہے کہ مشعل ماضی میں یہ کام روز کرتی تھی؟","مشعل ہر شام چراغ جلاتی تھی۔","مشعل نے کل شام چراغ جلایا۔","مشعل ہر شام چراغ جلاتی ہے۔","مشعل اس شام چراغ جلا رہی تھی۔","”ہر شام“ سے کام کی تکرار اور ”جلاتی تھی“ سے ماضی کی عادت کا پتا چلتا ہے۔","ماضی کی عادت"],["”ناانصافی“ میں کون سا حصہ ”انصاف“ کی نفی کرتا ہے؟","نا","ان","صاف","ی","لفظ کے شروع میں لگنے والے حصے کو سابقہ کہتے ہیں۔ ”نا“ نفی کا مفہوم پیدا کرتا ہے، جیسے ”ناانصافی“ اور ”ناامیدی“ میں۔","سابقہ"],["”ہنر“ کے آخر میں کون سا لاحقہ لگانے سے ”ہنر رکھنے والا“ کے معنی پیدا ہوں گے؟","مند","بان","گاہ","زار","”مند“ کا مطلب رکھنے والا ہے۔ ”ہنرمند“ ایسے شخص کو کہتے ہیں جس کے پاس ہنر ہو۔","لاحقہ"],["کس جوڑے کے دونوں الفاظ کے آخر میں ایک ہی لاحقہ جگہ کو ظاہر کرتا ہے؟","درس گاہ، کھیل گاہ","بے خبر، بے آرام","دانش مند، عقل مند","گل زار، گل دان","”گاہ“ جگہ کو ظاہر کرتا ہے۔ درس گاہ پڑھنے کی اور کھیل گاہ کھیلنے کی جگہ ہے۔","لاحقے کا مفہوم"],["مشعل نے لکھا، ”چڑھائی کا راستہ دشوار تھا مگر واپسی کا راستہ ___ تھا۔“ ”دشوار“ کا متضاد چنیے۔","آسان","مشکل","طویل","ناہموار","”دشوار“ کا مطلب مشکل ہے۔ اس کے الٹ مفہوم کے لیے ”آسان“ آئے گا۔","متضاد الفاظ"],["”جھیل کا پانی شفاف تھا۔“ لفظ ”شفاف“ کی جگہ کون سا لفظ لکھنے سے مفہوم برقرار رہے گا؟","صاف","گہرا","میٹھا","ٹھنڈا","یہاں ”شفاف“ سے مراد اتنا صاف پانی ہے جس کے آرپار دیکھا جا سکے۔","مترادف الفاظ"],["”کسان نے کھیت میں ___ چلایا اور مشعل نے حساب کا سوال ___ کیا۔“ درست جوڑا چنیے۔","ہل، حل","حل، ہل","ہل، ہل","حل، حل","”ہل“ کھیتی باڑی کا آلہ ہے۔ سوال کا جواب نکالنے کے لیے ”حل کرنا“ کہتے ہیں۔","متشابہ الفاظ"],["”___ کی نماز کے بعد معلمہ نے تقریر کی۔ اس کا طالبات پر گہرا ___ ہوا۔“ درست جوڑا چنیے۔","عصر، اثر","اثر، عصر","عصر، عصر","اثر، اثر","”عصر“ نماز کا نام ہے۔ ”اثر“ سے مراد وہ تبدیلی ہے جو کسی بات سے پیدا ہو۔","متشابہ الفاظ"],["مشعل کشتی رانی پر مضمون لکھ رہی ہے۔ کس گروہ کے تینوں الفاظ کا تعلق کشتی رانی سے ہے؟","چپو، بادبان، ملاح","چپو، بادبان، کسان","بادبان، قلم، ملاح","ملاح، ترازو، چپو","چپو اور بادبان کشتی چلانے کے کام آتے ہیں اور ملاح کشتی چلاتا ہے۔ باقی ہر گروہ میں ایک لفظ ایسا ہے جس کا تعلق کشتی رانی سے نہیں۔","متلازم الفاظ"],["”صبح ہوتے ہی میدان میں چہل پہل بڑھ گئی۔“ یہاں ”چہل پہل“ سے کیا مراد ہے؟","لوگوں کی آمدورفت اور رونق","ہوا کی تیزی اور گرد","گہری خاموشی اور تنہائی","پرندوں کی اڑان اور چہچہاہٹ","”چہل پہل“ اس رونق کو کہتے ہیں جو لوگوں کے آنے جانے اور سرگرمیوں سے پیدا ہو۔","سیاق و سباق"],["کس جملے میں آنسوؤں کو براہِ راست ”موتی“ کہا گیا ہے، یعنی استعارہ استعمال ہوا ہے؟","مشعل کی آنکھوں سے موتی ٹپکنے لگے۔","مشعل کے آنسو موتیوں کی طرح چمک رہے تھے۔","مشعل نے موتیوں کا ہار خریدا۔","مشعل کے ہار سے ایک موتی گر گیا۔","آنکھوں سے ٹپکنے والے آنسوؤں کو براہِ راست ”موتی“ کہا گیا ہے۔ ”موتیوں کی طرح“ کہنے سے تشبیہ بنتی ہے۔","استعارہ"],["مشعل نے کہا، ”اے دوستو! میری بات سنو۔“ اس جملے میں ”اے“ کس کام کے لیے آیا ہے؟","کسی کو پکارنے کے لیے","افسوس کرنے کے لیے","تعریف کرنے کے لیے","شرط لگانے کے لیے","”اے“ حرفِ ندا ہے۔ اس کے ذریعے مشعل اپنے دوستوں کو مخاطب کر رہی ہے۔","حرفِ ندا"],["”___! آندھی نے پرندوں کے گھونسلے گرا دیے۔“ یہاں رنج ظاہر کرنے کے لیے کون سا لفظ مناسب ہے؟","افسوس","شاباش","واہ","مرحبا","نقصان پر رنج ظاہر کرنے کے لیے ”افسوس“ کہتے ہیں۔ یہ حرفِ تاسف ہے۔","حرفِ تاسف"],["کس جملے میں ”اور“ دو ناموں کو جوڑتا ہے اور دونوں ایک ہی کام کرتے ہیں؟","مشعل اور ثنا باغ میں گئیں۔","مشعل آئی اور ثنا چلی گئی۔","مشعل دوڑی اور ثنا رک گئی۔","ثنا نے پکارا اور مشعل نے جواب دیا۔","مشعل اور ثنا دونوں باغ میں گئیں۔ اس جملے میں ایک ہی فعل ہے۔ باقی مثالوں میں ”اور“ دو جملوں کو جوڑتا ہے۔","جملہ مفرد"],["دو مفرد جملوں کو ایسے جوڑیے کہ ان میں تضاد نمایاں ہو۔ ”ہوا تیز تھی۔ پتنگ نہ پھٹی۔“","ہوا تیز تھی مگر پتنگ نہ پھٹی۔","ہوا تیز تھی کیونکہ پتنگ نہ پھٹی۔","ہوا تیز تھی اس لیے پتنگ نہ پھٹی۔","ہوا تیز تھی اور پتنگ نہ پھٹی۔","”مگر“ دو باتوں کے درمیان تضاد نمایاں کرتا ہے۔ ”اور“ صرف دونوں باتیں ملاتا ہے۔","جملہ مرکب"],["”بارش کی وجہ سے میدان گیلا ہو گیا۔“ کس جملے میں وجہ اور نتیجہ یہی ہیں؟","بارش ہوئی، اس لیے میدان گیلا ہو گیا۔","میدان گیلا ہوا، اس لیے بارش ہوئی۔","بارش ہوئی مگر میدان خشک رہا۔","بارش نہیں ہوئی، پھر بھی میدان گیلا تھا۔","بارش ہونا وجہ ہے۔ میدان کا گیلا ہونا اس کا نتیجہ ہے۔ ”اس لیے“ کے بعد نتیجہ آتا ہے۔","سبب اور نتیجہ"],["”اگر جھیل جم گئی ___ کشتیاں نہیں چل سکیں گی۔“ شرط کا نتیجہ کس لفظ سے شروع ہو گا؟","تو","کیونکہ","اگرچہ","لیکن","”اگر“ سے شرط بیان ہوئی ہے اور ”تو“ سے اس کا نتیجہ شروع ہوتا ہے۔","شرط اور جزا"],["”مشعل، ذرا ادھر آؤ۔“ مشعل کے بعد سکتہ کیوں آیا ہے؟","مخاطب کا نام باقی جملے سے الگ کرنے کے لیے","ایک مکمل جملے کا اختتام دکھانے کے لیے","دو الگ سوالوں کے درمیان وقفہ دینے کے لیے","فہرست میں دو نام الگ کرنے کے لیے","کسی کو نام لے کر پکاریں تو نام کے بعد مختصر وقفے کے لیے سکتہ لگایا جا سکتا ہے۔","سکتہ"],["”مشعل، کیا تم نے برف باری دیکھی ہے___“ آخر میں کون سی علامت لگے گی؟","سوالیہ نشان (؟)","ختمہ (۔)","سکتہ (،)","ندائیہ نشان (!)","بولنے والا جواب طلب کر رہا ہے۔ براہِ راست سوال کے آخر میں سوالیہ نشان لگتا ہے۔","رموزِ اوقاف"],["”مشعل کو پہاڑ پر ایک نایاب جانور (برفانی چیتا) دکھائی دیا۔“ قوسین میں دیے گئے الفاظ کا کیا کام ہے؟","جانور کا نام بتا کر وضاحت کرنا","مشعل کے اپنے الفاظ نقل کرنا","جانور کی کوئی خوبی بیان کرنا","واقعے کی جگہ کا نام بتانا","قوسین میں اضافی وضاحت دی گئی ہے۔ ان الفاظ کو نکال دیں تب بھی بنیادی جملہ مکمل رہتا ہے۔","قوسین"],["”اتنی تیز ہوا میں بھی پتنگ کیسے بچ گئی؟“ اسے ایسے جملے میں بدلیے جس میں پتنگ بچ جانے کی خبر دی گئی ہو۔","اتنی تیز ہوا میں بھی پتنگ بچ گئی۔","کیا اتنی تیز ہوا میں پتنگ بچ گئی؟","پتنگ کو تیز ہوا سے بچاؤ۔","کاش پتنگ تیز ہوا سے بچ جاتی!","خبریہ جملے میں واقعہ بیان ہوتا ہے۔ ”کیسے“ اور سوالیہ نشان ہٹانے سے بچ جانے کی خبر ملتی ہے۔","جملہ خبریہ"],["”کاغذ کی پتنگ میز پر کتاب کے پاس رکھی ہے۔“ پتنگ اور میز کے درمیان جگہ کا تعلق کون سا لفظ ظاہر کرتا ہے؟","پر","کی","کے","پاس","”پر“ حرفِ جار ہے۔ ”میز پر“ سے پتا چلتا ہے کہ پتنگ میز کی سطح پر ہے۔ ”کے پاس“ سے معلوم ہوتا ہے کہ پتنگ کتاب کے قریب ہے۔","حرفِ جار"],["”مشعل نے سرخ پتنگ بنائی۔“ پہلے فاعل، پھر مفعول اور آخر میں فعل چنیے۔","مشعل، سرخ پتنگ، بنائی","سرخ پتنگ، مشعل، بنائی","مشعل، بنائی، سرخ پتنگ","بنائی، مشعل، سرخ پتنگ","بنانے والی مشعل فاعل ہے، بنائی جانے والی سرخ پتنگ مفعول ہے اور ”بنائی“ فعل ہے۔","فاعل اور مفعول"],["”میرا بھائی مقابلے میں اوّل آیا۔“ بھائی کی جگہ بہن کا ذکر کریں تو درست جملہ کون سا ہو گا؟","میری بہن مقابلے میں اوّل آئی۔","میرا بہن مقابلے میں اوّل آئی۔","میری بہن مقابلے میں اوّل آیا۔","میرا بہن مقابلے میں اوّل آیا۔","”بہن“ مؤنث ہے۔ اس کے ساتھ ”میری“ اور ”آئی“ استعمال ہوں گے۔","مذکر سے مؤنث"],["”ان دونوں ___ کے درمیان ایک ندی بہتی ہے۔“ درست لفظ چنیے۔","پہاڑوں","پہاڑ","پہاڑیں","پہاڑی","”دونوں“ سے جمع کا پتا چلتا ہے۔ ”کے درمیان“ سے پہلے اسم کی صورت ”پہاڑوں“ ہو جاتی ہے۔","جمع کی حالت"],["”مشعل اور سارہ نے نمائش دیکھی۔“ زمانہ بدلے بغیر جملے کی نفی کیجیے۔","مشعل اور سارہ نے نمائش نہیں دیکھی۔","مشعل اور سارہ نمائش نہیں دیکھیں گی۔","مشعل اور سارہ نمائش نہ دیکھیں۔","کیا مشعل اور سارہ نے نمائش دیکھی؟","”نہیں“ لگانے سے فعل کی نفی ہو گئی۔ ”دیکھی“ کے برقرار رہنے سے ماضی کا زمانہ بھی قائم رہا۔","جملہ منفی"],["”مشعل اور اس کا بھائی صحن میں کھیل رہے تھے۔“ زمانہ بدل کر بتائیے کہ کھیل اس وقت بھی جاری ہے۔","مشعل اور اس کا بھائی صحن میں کھیل رہے ہیں۔","مشعل اور اس کا بھائی صحن میں کھیل چکے ہیں۔","مشعل اور اس کا بھائی صحن میں کھیلیں گے۔","مشعل اور اس کا بھائی صحن میں کھیلتے تھے۔","”رہے ہیں“ بتاتا ہے کہ کھیل اب بھی جاری ہے۔ ”رہے تھے“ سے ماضی میں جاری کام کا پتا چلتا ہے۔","تبدیلیٔ زمانہ"],["”کل ہمارے اسکول میں نمائش ہو گی۔“ کس اور جملے میں ”کل“ سے مراد آنے والا دن ہے؟","کل ہم اپنے نمونے پیش کریں گے۔","کل میں نے ایک نمونہ بنایا۔","کل بارش ہو رہی تھی۔","کل میری دوست گھر آئی تھی۔","”کریں گے“ سے معلوم ہوتا ہے کہ کام آئندہ ہو گا۔ باقی جملوں میں ”کل“ سے مراد گزرا ہوا دن ہے۔","لفظ کا مفہوم"],["”پتنگوں سے سجا ہوا ہال دیکھ کر مشعل کی آنکھیں ___۔“ حیرت کے اظہار کے لیے محاورہ مکمل کیجیے۔","کھلی کی کھلی رہ گئیں","نیند سے بوجھل ہو گئیں","خوشی سے چمک اٹھیں","آنسوؤں سے بھر گئیں","”آنکھیں کھلی کی کھلی رہ جانا“ کا مطلب بہت حیران ہو جانا ہے۔","محاورے کا استعمال"],["”مشعل نے نمائش کی تصویریں بنائیں۔“ کس سوال کا جواب ”مشعل نے“ ہو گا؟","نمائش کی تصویریں کس نے بنائیں؟","مشعل نے کس کی تصویریں بنائیں؟","مشعل نے تصویریں کب بنائیں؟","مشعل نے کیا بنایا؟","کام کرنے والے کے بارے میں پوچھنے کے لیے ”کس نے“ استعمال ہوتا ہے۔","جملہ سوالیہ"],["”کتاب پڑھنے کے بعد مشعل نے اسے الماری میں رکھ دیا۔“ یہی بات دو جملوں میں درست ترتیب سے کیسے لکھیں گے؟","مشعل نے کتاب پڑھی۔ پھر اسے الماری میں رکھ دیا۔","مشعل نے کتاب الماری میں رکھی۔ پھر اسے پڑھا۔","مشعل نے کتاب پڑھی۔ پھر اسے میز پر رکھا۔","مشعل نے الماری کھولی۔ پھر کتاب پڑھنے لگی۔","اصل جملے میں پہلے کتاب پڑھنے اور اس کے بعد الماری میں رکھنے کا ذکر ہے۔ ”پھر“ اسی ترتیب کو ظاہر کرتا ہے۔","جملوں کی ترتیب"]],[["Which UN body did Pakistan join for a two-year term on 1 January 2025?","Security Council","Human Rights Council","Economic and Social Council","Trusteeship Council","Pakistan held a non-permanent seat on the Security Council for 2025 and 2026.","Diplomacy · 2025","https://radio.gov.pk/01-01-2025/pakistan-to-begin-2-year-terms-as-non-permanent-member-unsc-today","Radio Pakistan"],["Which organisation launched a ten-year partnership with Pakistan in January 2025 to support Uraan Pakistan?","World Bank","Asian Development Bank","International Monetary Fund","Islamic Development Bank","The World Bank’s plan supports Uraan Pakistan, the country’s economic development programme.","Economy · 2025","https://www.worldbank.org/en/news/press-release/2025/01/27/world-bank-vice-president-visits-pakistan-launches-new-10-year-country-partnership-framework","World Bank"],["Which country hosted the 2025 ICC Men’s Champions Trophy, even though some matches took place in Dubai?","Pakistan","United Arab Emirates","India","Sri Lanka","The Pakistan Cricket Board hosted the tournament. The Emirates Cricket Board staged five matches in Dubai.","Cricket · 2025","https://www.icc-cricket.com/media-releases/icc-thanks-pcb-for-successful-hosting-of-icc-men-s-champions-trophy-2025","International Cricket Council"],["In December 2025, UNESCO listed Sindh’s Boreendo tradition for special protection. What is a Boreendo?","A clay wind instrument","A wooden string instrument","A painted frame drum","A pair of brass bells","A musician blows into a hollow ball of clay to play the Boreendo. Both making it and playing it are skills worth protecting.","Heritage · 2025","https://www.unesco.org/en/articles/echoes-indus-breathing-new-life-pakistans-ancient-boreendo","UNESCO"],["Mishal sees pictures from Pakistan’s EO-1 satellite, launched in January 2025. How could a flood rescue team use them?","Map the flooded area","Measure the wind speed","Record calls for help","Predict the next earthquake","EO-1 takes pictures of Earth. Comparing images from before and after a flood shows where water has spread.","Space · 2025","https://www.radio.gov.pk/17-01-2025/pakistan-launches-its-first-indigenous-electro-optical-eo-1-satellite","Radio Pakistan"],["After the August 2025 floods in Khyber Pakhtunkhwa, why were some undamaged schools unable to hold normal classes?","Families needed shelter there.","Exam teams were marking papers there.","Teachers were changing the syllabus.","Builders were adding new classrooms.","UNICEF reported that families whose homes were unsafe were staying in some school buildings.","Education · 2025","https://www.unicef.org/pakistan/press-releases/unicef-statement-flash-floods-khyber-pakhtunkhwa-pakistan","UNICEF Pakistan"],["Arshad Nadeem won an Asian athletics title in Gumi in 2025. Which event did he win?","Javelin throw","Discus throw","Hammer throw","Shot put","Nadeem threw the javelin 86.40 metres to win gold in Gumi, South Korea.","Athletics · 2025","https://www.worldathletics.org/en/news/nadeem-jeruto-singh-asian-championships-gumi-2025","World Athletics"],["Which city hosted the international conference on girls’ education in Muslim communities in January 2025?","Islamabad","Karachi","Lahore","Peshawar","The conference opened in Islamabad on 11 January. Delegates discussed ways to help more girls get an education.","Education · 2025","https://www.radio.gov.pk/11-01-2025/intl-conference-on-girls-education-begins-today","Radio Pakistan"],["In August 2025, the World Bank announced a grant for over four million children in Punjab. Which levels of education did it target?","Pre-primary and primary","Middle and secondary","Secondary and higher secondary","College and university","The grant was designed to help young children start school and improve learning in the early years.","Development · 2025","https://www.worldbank.org/en/news/press-release/2025/08/25/pakistan-world-bank-announces-new-education-project-to-benefit-over-four-million-children-in-punjab","World Bank"],["Which South Asian country was the first to meet WHO targets for stopping three infections from passing from mothers to babies in 2025?","Maldives","Sri Lanka","Bhutan","Nepal","In October 2025, the World Health Organization recognised the Maldives for meeting its targets for HIV, syphilis and hepatitis B.","Health · 2025","https://www.who.int/news/item/13-10-2025-maldives-becomes-the-first-country-to-achieve-triple-elimination-of-mother-to-child-transmission-of-hiv-syphilis-and-hepatitis-b","World Health Organization"],["UNESCO added India’s Maratha Military Landscapes to its World Heritage List in 2025. What kind of buildings make up the 12 sites?","Forts","Palaces","Temples","Observatories","The forts stand in different settings, including hills, islands and the coast. Their designs suit the surrounding land.","Heritage · 2025","https://www.unesco.org/en/articles/maratha-military-landscapes-india-inscribed-unesco-world-heritage-list-indias-44th-world-heritage-0?hub=365","UNESCO"],["What was the main concern at Nepal’s Sagarmatha meeting in May 2025?","Climate change in mountain areas","Air travel between capital cities","Trade across the Indian Ocean","New banking services for villages","The Kathmandu meeting focused on warming mountains. Melting glaciers affect water supplies far downstream.","Climate · 2025","https://www.mofa.gov.np/content/1533/sagarmatha-call-for-action/","Nepal Ministry of Foreign Affairs"],["After its April 2025 summit in Bangkok, which country took over as chair of BIMSTEC, the Bay of Bengal group?","Bangladesh","India","Sri Lanka","Nepal","Thailand hosted the meeting. At its close, Bangladesh took on the job of leading the group.","Regional cooperation · 2025","https://www.bimstec.org/index.php/event/247/thailand-hosts-the-6th-bimstec-summit-in-bangkok-on-04-april-2025-","BIMSTEC Secretariat"],["Which team did India defeat in the 2025 ICC Women’s Cricket World Cup final?","South Africa","Australia","England","New Zealand","India scored 298 and South Africa scored 246. The 52-run win gave India its first title in this tournament.","Cricket · 2025","https://www.icc-cricket.com/news/india-clinch-historic-first-icc-women-s-cricket-world-cup-title","International Cricket Council"],["A major earthquake struck Kunar and Nangarhar on 31 August 2025. Which country are these provinces in?","Afghanistan","Pakistan","Nepal","Iran","Kunar and Nangarhar lie in eastern Afghanistan. The UN reported damage to homes, schools and health facilities there.","Disaster response · 2025","https://afghanistan.un.org/sites/default/files/2025-12/JRRNA%20Afghanistan%20Executive%20Summary%20-%20Final%20Version%20Proofread.pdf#page=5","United Nations Afghanistan"],["Where did Indian astronaut Shubhanshu Shukla conduct experiments during the 2025 Axiom-4 mission?","International Space Station","Tiangong space station","Lunar Gateway","Hubble Space Telescope","Shukla worked aboard the International Space Station. He carried out experiments in microgravity, where objects appear to float.","Space · 2025","https://www.isro.gov.in/ISRO_EN/Axiom04_mission_successfully_concluded_return_ISRO_Gaganyatri_ShubhanshuShukla.html","Indian Space Research Organisation"],["Which province was chosen for the World Bank’s rural water and sanitation project in Pakistan in November 2026?","Sindh","Punjab","Balochistan","Khyber Pakhtunkhwa","The plan aimed to bring safe water and better sanitation to 1.5 million people in rural Sindh.","Water · 2026","https://www.worldbank.org/en/news/press-release/2026/11/13/pakistan-world-bank-project-to-bring-safe-water-and-sanitation-to-1-5-million-peop","World Bank"],["Which UN agency marked 80 years of work for children at an event in Islamabad in December 2026?","UNICEF","UNESCO","UNHCR","UNDP","UNICEF is the United Nations Children’s Fund. Its work includes children’s education, health and protection.","United Nations · 2026","https://www.unicef.org/pakistan/press-releases/unicef-marks-80-years-calls-collective-action-advance-childrens-rights-pakistan","UNICEF Pakistan"],["Pakistan launched its EO-2 satellite in February 2026. In which country was the launch site?","China","Kazakhstan","Japan","Russia","EO-2 lifted off from Yangjiang in China. Pakistan’s space agency, SUPARCO, announced the launch.","Space · 2026","https://radio.gov.pk/12-02-2026/suparco-launches-pakistans-second-indigenous-eo-2-satellite-from-china","Radio Pakistan"],["Mishal reads that Pakistan and China marked 75 years of diplomatic ties in May 2026. In what year did those ties begin?","1951","1947","1956","1965","Count back 75 years from 2026. The two countries began diplomatic relations in 1951.","Diplomacy · 2026","https://www.fmprc.gov.cn/mfa_eng/xw/zyxw/202605/t20260522_11915994.html","China Ministry of Foreign Affairs"],["Which two countries sent teams to the peace talks hosted by Pakistan in Islamabad in April 2026?","Iran and the United States","Iran and Saudi Arabia","Türkiye and the United States","Egypt and Saudi Arabia","Pakistan hosted talks between Iran and the United States. A host brings the two sides together for discussion.","Diplomacy · 2026","https://www.radio.gov.pk/12-04-2026/dpm-reaffirms-pakistans-commitment-to-continue-mediating-bw-us-iran","Radio Pakistan"],["Which UN council did Pakistan join for a three-year term starting on 1 January 2026?","Human Rights Council","Security Council","Trusteeship Council","Economic and Social Council","The Human Rights Council term covers 2026 to 2028. Pakistan’s separate Security Council term began in 2025.","United Nations · 2026","https://www.ungeneva.org/en/news-media/press-release/2026/02/le-conseil-des-droits-de-lhomme-tiendra-sa-soixante-et-unieme","UN Office at Geneva"],["Which mobile network technology did Pakistan’s telecom authority approve for launch in March 2026?","5G","4G","3G","6G","The Pakistan Telecommunication Authority allowed operators including Jazz, Ufone and Zong to start 5G services.","Technology · 2026","https://www.radio.gov.pk/20-03-2026/pta-formally-authorizes-cmos-to-start-5g-services","Radio Pakistan"],["In UNESCO’s September 2026 update, which two places in Pakistan shared one World Heritage entry?","Lahore Fort and Shalamar Gardens","Taxila and Rohtas Fort","Moenjodaro and Makli","Rohtas Fort and Lahore Fort","The fort and gardens in Lahore share one entry. UNESCO lists Taxila and Rohtas Fort separately.","Heritage · 2026","https://www.unesco.org/en/articles/renewed-momentum-world-heritage-pakistan","UNESCO"],["Mishal reads a September 2026 UNICEF report about a girls’ school rebuilt in Lasbela after floods. Which province is it in?","Balochistan","Sindh","Punjab","Khyber Pakhtunkhwa","Lasbela is in Balochistan. The report described how the repairs helped girls return to school after the 2022 floods.","Education · 2026","https://www.unicef.org/pakistan/stories/school-rebuilt-future-reimagined-ume-hanis-journey-back-school","UNICEF Pakistan"],["Which country became the first to win two ICC Men’s T20 World Cups in a row in March 2026?","India","West Indies","England","Australia","India won again after its 2024 title. It beat New Zealand by 96 runs in the 2026 final.","Cricket · 2026","https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/news/live-india-new-zealand-chase-world-cup-glory","International Cricket Council"],["In December 2026, Bhutan won support for the Bunakha power project. Why will it store water in a reservoir?","To generate electricity in dry months","To carry timber to the coast","To water new rice fields in summer","To supply drinking water to towns","Bhutan’s rivers carry less water in winter. Stored water can turn turbines when the river flow drops.","Clean energy · 2026","https://www.adb.org/news/adb-approves-250-million-loan-bhutans-first-major-storage-hydropower-plant","Asian Development Bank"],["Who spoke as Bangladesh’s prime minister at the UN General Assembly in September 2026?","Tarique Rahman","Muhammad Yunus","Khalilur Rahman","Mohammed Shahabuddin","Tarique Rahman spoke for Bangladesh after the country’s election in February 2026.","Leadership · 2026","https://estatements.un.org/estatements/10.0010/20260924150000000/-M-nUTnfI_lBHlP/HrjIUqtEaGXKjaX_nyc_en.pdf#page=1","UN General Assembly"],["Balendra Shah spoke at the UN General Assembly in September 2026. Which country did he represent as prime minister?","Nepal","Bhutan","Bangladesh","Sri Lanka","Balendra Shah represented Nepal at the 81st session of the UN General Assembly in New York.","Leadership · 2026","https://mofa.gov.np/content/1890/81st-session-of-the-united-nations-ge/","Nepal Ministry of Foreign Affairs"],["In September 2026, the World Bank approved repairs to 600 km of roads in Sri Lanka. Which cyclone damaged them?","Ditwah","Remal","Mocha","Amphan","Cyclone Ditwah struck Sri Lanka in November 2025. The following year, the World Bank approved funds for road repairs.","Recovery · 2026","https://www.worldbank.org/en/news/press-release/2026/09/30/world-bank-approves-110-million-for-climate-resilient-roads-in-sri-lanka","World Bank"],["In September 2026, WHO recognised which country for bringing human rabies spread by dogs under control?","Bhutan","Nepal","Sri Lanka","Bangladesh","Bhutan eliminated dog-transmitted human rabies as a public health problem. This does not mean every animal was free of the virus.","Health · 2026","https://www.who.int/news/item/04-09-2026-who-validates-bhutan-for-eliminating-dog-transmitted-human-rabies","World Health Organization"],["Why did UNICEF support a mix of online and classroom learning in the Maldives in March 2026?","Pupils live on islands far apart.","Schools close for the whole winter.","Pupils travel across mountain passes.","Most schools lack printed textbooks.","Long distances between islands make travel difficult. Combining online lessons with classroom teaching can reach more pupils.","Education · 2026","https://www.unicef.org/maldives/press-releases/ensuring-every-child-maldives-benefits-safe-inclusive-digital-learning","UNICEF Maldives"]]],WORDS={"en":{"prompts":[["Letter","Write a friendly letter to a friend who is changing schools. Describe your first morning at a new school and give two tips to help your friend settle in.",["Use an address, date, friendly greeting and close.","Describe a specific first-morning experience.","Offer two useful suggestions.","Link ideas in clear paragraphs.","Check grammar, spelling and punctuation."],"12 Pine Road\nMurree\n8 September 2027\n\nDear Hina,\n\nOn my first morning, I walked into the wrong classroom. A girl showed me the way and saved me a seat. By lunchtime, we were laughing about it.\n\nPack your bag the night before so you can enjoy breakfast without rushing. When you get to school, ask someone about a club they like. That is how I found a friend who loves hiking as much as I do.\n\nWrite and tell me how it goes.\n\nWith love,\nMishal"],["Letter","Write to your cousin about the indoor kite festival at your school. Describe one display, explain how you helped a visitor and invite your cousin to try a related activity with you.",["Include your address, the date, a friendly greeting and a closing.","Describe one display with a detail the reader can picture.","Explain what a visitor needed and how you helped.","Invite your cousin to do something specific with you.","Use clear paragraphs and check your spelling and punctuation."],"16 Cedar Lane\nRawalpindi\n14 April 2027\n\nDear Maryam,\n\nImagine walking into our school hall and seeing a shoal of fish above your head! For our indoor kite festival, Class VII made paper kites shaped like silver fish. Every time the doors opened, their blue tails waved.\n\nA little boy stood under the smallest fish, trying to read the label. It was too high for him. I read it aloud, and he laughed when he heard its name, Professor Fins. We moved all the labels down to his height.\n\nWill you come over on Saturday to help me make a paper octopus for our room? I have eight ribbons ready. You can choose the name!\n\nYour cousin,\nMishal"],["Application","Ask the principal for permission to hold a book exchange. Explain how pupils will benefit. Give a time, place, adult supervisor and a fair rule for swapping books.",["Address the principal and include a date and subject.","Ask politely for permission and explain the benefit.","Give a suitable time, place and supervision plan.","Explain a fair way to exchange books.","Use a formal closing and check your language."],"The Principal\nHill View School, Murree\n5 April 2027\n\nSubject — Permission to hold a book exchange\n\nDear Madam,\n\nOn behalf of Class VII, I request permission to hold a book exchange in the school library during the lunch break on 14 April. Pupils could discover new stories at no cost and find readers for books they have outgrown.\n\nOur librarian has agreed to supervise us. With permission from home, each pupil may bring one book in good condition. We will give her a token that she can exchange for one other book. Two volunteers will record the exchanges and tidy the tables afterwards.\n\nI would be grateful for your approval.\n\nYours faithfully,\nMishal\nClass VII"],["Application","Write an application to the principal asking for two days off for a family wedding. Give both dates and explain how you will catch up on schoolwork.",["Include the correct addressee, date and subject.","Make a polite request with two clear dates.","Explain the reason for absence.","Give a plan for missed lessons.","Close formally and check the language."],"The Principal\nPine Valley School, Rawalpindi\n10 May 2027\n\nSubject — Request for two days of leave\n\nDear Madam,\n\nI request leave for 17 and 18 May to attend my sister’s wedding in Lahore. My family will travel together, and I will return to school on 19 May.\n\nI will ask my teachers for the assignments before we leave. A classmate has agreed to share her notes, so I can complete the missed work by Friday.\n\nThank you for considering my request.\n\nYours faithfully,\nMishal\nClass VII"],["Essay","Should pupils choose one question to investigate each week? Write a short essay. Give two reasons and a classroom example. Explain how you would deal with one possible problem.",["Give the essay a title and state a clear view.","Explain two different reasons for your view.","Use a specific classroom example to support a reason.","Consider one objection and suggest a practical solution.","Use connected paragraphs, a conclusion and accurate language."],"A Question for Friday\n\nWhy do the puddles near our classroom disappear before the ones by the gate? I think our class should choose a question like this to investigate every Friday.\n\nFirst, a question from our own playground gives us a reason to collect evidence. We could mark the edges of two puddles with chalk and check them at break. A drawing of the shadows might help explain the difference.\n\nSecond, choosing a question gives quieter pupils a chance to lead a lesson. Anyone could put a question in a box without having to speak in front of the class.\n\nOur teacher might worry that the investigations would take too much time. We could vote on Thursday and spend just fifteen minutes on Friday comparing what we had noticed.\n\nI would like to come home on Fridays with an answer to something I had wondered about all week."],["Essay","Write a short essay about a promise that was hard to keep. Describe your choice, its effect on someone else and what you learnt.",["Use a title and introduce the promise.","Describe a believable conflict.","Show the decision through a specific action.","Explain the effect and what you learnt.","Use clear paragraphs and consistent tense."],"A Promise to My Sister\n\nI promised my little sister that I would help her practise her speech after school. When I reached the gate, my friends asked me to join a cricket match. They needed one more player.\n\nFor a moment I nearly agreed. Then I pictured the row of chairs my sister had set out for her audience. I went home and sat in the front row.\n\nShe stumbled over the opening twice. By the third attempt, she was looking straight at me and smiling.\n\nThe match lasted twenty minutes. My sister remembered for weeks that I had turned up. I learnt that keeping even a small promise can show someone that they matter."]],"sayings":[["Mishal and a friend each spot a different clue. Together they work out the route on a map.","Two heads are better than one.","I noticed the stream and Mishal spotted the bridge. Two heads are better than one."],["A student spends ten minutes each day practising her handwriting and gradually becomes confident.","Practice makes perfect.","My letters were uneven in April. After a month of daily writing, I could see why people say that practice makes perfect."],["A cadet repairs a small tear in her bag before it can spread.","A stitch in time saves nine.","I sewed up the tiny tear before the bag split open. A stitch in time saves nine."],["A team starts celebrating before the judges announce the results.","Do not count your chickens before they hatch.","The judges have yet to announce the results, so do not count your chickens before they hatch."],["A pupil overlooks a worn book, then discovers a wonderful story inside.","Never judge a book by its cover.","The old book had no picture on the front, but its story kept me reading all night. Never judge a book by its cover."],["A class finishes a big task quickly because each pupil does a small part.","Many hands make light work.","We each stacked four chairs and cleared the hall in minutes. Many hands make light work."],["A pupil talks about helping, but another quietly gives up her break to help a new classmate.","Actions speak louder than words.","Several classmates promised to help, but only Mishal stayed at break to show me around. Actions speak louder than words."],["A girl checks the weather forecast before deciding whether to set out on a walk.","Look before you leap.","Mishal checked the forecast before our walk and spotted a storm warning. Look before you leap."],["A pupil returns a lost purse even though nobody saw her find it.","Honesty is the best policy.","Mishal handed in the purse with all the money still inside. Honesty is the best policy."],["After missing the start of a useful workshop, a girl decides to join the rest of it.","Better late than never.","I missed the first demonstration, but I arrived in time to learn the second. Better late than never."]]},"ur":{"prompts":[["خط","اپنی سہیلی کو خط لکھیے۔ بتائیے کہ آپ نے داخلے کے امتحان کی تیاری کے لیے وقت کیسے بانٹا۔ ایک مشکل اور اس کا حل بھی لکھیے۔",["پتا، تاریخ، سلام اور اختتام لکھیے۔","تیاری کا واضح منصوبہ بتائیے۔","کسی مشکل کی مثال دیجیے۔","حل اور اس کا فائدہ بیان کیجیے۔","زبان، املا اور رموزِ اوقاف دیکھیے۔"],"مکان نمبر ۱۲، گلشن کالونی\nراولپنڈی\n۸ ستمبر ۲۰۲۷ء\n\nپیاری سہیلی حنا،\nالسلام علیکم!\n\nتم نے پوچھا تھا کہ میں امتحان کی تیاری کیسے کرتی ہوں۔ میں صبح آدھا گھنٹہ ریاضی کے سوال حل کرتی ہوں۔ شام کو سبق دہرانے کے بعد اردو یا انگریزی میں ایک مختصر عبارت لکھتی ہوں۔\n\nمجھے شروع میں کسر کے سوال مشکل لگتے تھے۔ اب میں ہر غلطی الگ کاپی میں لکھتی ہوں اور اگلے دن وہی سوال دوبارہ حل کرتی ہوں۔ اس طرح مجھے اپنی کمزوری کا پتا چل جاتا ہے۔\n\nتم بھی اپنی تیاری کے بارے میں ضرور لکھنا۔\n\nتمہاری سہیلی،\nمشعل"],["خط","اپنی سہیلی کو خط لکھ کر اسکول میں پتنگوں کی نمائش کا حال بتائیے۔ اپنی پسندیدہ پتنگ کی شکل اور رنگ بیان کیجیے۔ تیاری میں ایک مشکل کیسے حل کی؟ آخر میں سہیلی کو مل کر کچھ بنانے کی دعوت دیجیے۔",["پتا، تاریخ، سلام اور اختتام کا خیال رکھیے۔","پسندیدہ پتنگ کی شکل اور رنگ بیان کیجیے۔","تیاری کے دوران پیش آنے والی مشکل بتائیے۔","مشکل کا حل بتائیے اور سہیلی کو دعوت دیجیے۔","دوستانہ لہجہ اپنائیے اور املا کی جانچ کیجیے۔"],"مکان نمبر ۸، باغ محلہ\nمری\n۱۵ اپریل ۲۰۲۷ء\n\nپیاری سہیلی عائشہ،\nالسلام علیکم!\n\nکل ہمارے اسکول کے ہال میں کاغذی پتنگوں کی نمائش ہوئی۔ ہال کی ایک دیوار پر ہم نے نیلا کاغذ لگا کر آسمان بنایا تھا۔ اس آسمان پر مجھے سب سے پیاری ایک پیلی پتنگ لگی جس کی شکل تتلی جیسی تھی۔ اس کے پروں پر ننھے ننھے سرخ پھول بنے تھے۔\n\nتمہیں پتا ہے، نمائش سے ذرا پہلے تتلی کا ایک پَر پھٹ گیا تھا۔ میری سہیلی نے اس جگہ ایک پھول چپکا دیا۔ پھر ہم نے دوسرے پَر کو بھی ایسے ہی ایک پھول سے سجا دیا۔ اب تو کوئی بتا ہی نہیں سکتا تھا کہ کاغذ کہاں سے پھٹا تھا!\n\nاتوار کو میرے گھر آؤ۔ ہم مل کر تمہارے کمرے کے لیے ایسی ہی ایک تتلی بنائیں گی۔ تمہیں کس رنگ کی تتلی پسند ہے؟\n\nتمہاری سہیلی،\nمشعل"],["درخواست","اپنے اسکول کی پرنسپل صاحبہ کے نام درخواست لکھیے۔ کتب خانے کے لیے اردو کی نئی کتابیں منگوانے کی وجہ بتائیے اور دو طرح کی کتابیں تجویز کیجیے۔",["مخاطب، تاریخ اور عنوان درست لکھیے۔","درخواست مہذب انداز میں پیش کیجیے۔","کتابوں کی ضرورت واضح کیجیے۔","دو طرح کی کتابیں تجویز کیجیے۔","نام، جماعت اور املا دیکھیے۔"],"بخدمت محترمہ پرنسپل صاحبہ\nگلشن گرلز اسکول، راولپنڈی\n۵ مئی ۲۰۲۷ء\n\nعنوان: کتب خانے کے لیے اردو کی نئی کتابوں کی درخواست\n\nمحترمہ!\n\nمؤدبانہ گزارش ہے کہ ہمارے کتب خانے میں ساتویں جماعت کی طالبات کے لیے اردو کی کتابیں کم ہیں۔ اکثر ایک کتاب حاصل کرنے کے لیے کئی دن انتظار کرنا پڑتا ہے۔\n\nبراہِ کرم اردو میں سائنسی کہانیوں اور مشہور شخصیات کی سوانح عمریوں کی چند نئی کتابیں منگوا دیجیے۔ ان کے مطالعے سے ہماری معلومات میں اضافہ ہو گا اور زبان بھی بہتر ہو گی۔\n\nآپ کی شکر گزار،\nمشعل\nجماعت ہفتم"],["درخواست","پرنسپل صاحبہ سے درخواست کیجیے کہ اسکول میں پرندوں کے لیے پانی کے برتن رکھنے کی اجازت دیں۔ جگہ اور ضرورت بتائیے۔ صفائی اور پانی بدلنے کی ذمہ داری کس کی ہو گی اور نگرانی کون کرے گا؟",["مخاطب، اسکول کا نام، تاریخ اور عنوان لکھیے۔","شائستگی سے اجازت مانگیے اور ضرورت بیان کیجیے۔","برتن رکھنے کے لیے مناسب جگہ تجویز کیجیے۔","پانی بدلنے، صفائی اور نگرانی کا انتظام بتائیے۔","آخر میں اپنا نام اور جماعت لکھیے اور املا دیکھیے۔"],"بخدمت محترمہ پرنسپل صاحبہ\nروشن گرلز اسکول، راولپنڈی\n۶ مئی ۲۰۲۷ء\n\nعنوان — پرندوں کے لیے پانی کے برتن رکھنے کی اجازت\n\nمحترمہ!\n\nگزارش ہے کہ گرمی بڑھنے کے ساتھ ہی اسکول کے صحن میں چڑیاں پانی کی تلاش میں نل کے پاس جمع ہونے لگی ہیں۔ براہِ کرم ہمیں صحن میں پرندوں کے لیے مٹی کے دو کم گہرے برتن رکھنے کی اجازت دیجیے۔\n\nہم یہ برتن سایہ دار جگہ پر رکھیں گی جہاں سے طالبات کا گزر کم ہوتا ہے۔ ہماری معلمہ کی نگرانی میں ہر صبح دو طالبات باری باری برتن دھو کر ان میں تازہ پانی بھریں گی۔ چھٹی کے دنوں کے لیے مالی صاحب نے یہ ذمہ داری قبول کر لی ہے۔\n\nہم آپ کی شکر گزار ہوں گی۔\n\nدرخواست گزار،\nمشعل\nجماعت ہفتم"],["مضمون","”وقت کی پابندی“ پر مضمون لکھیے۔ اس کا فائدہ بتائیے، روزمرہ زندگی سے دو مثالیں دیجیے اور یہ عادت اپنانے کا ایک طریقہ لکھیے۔",["مناسب عنوان اور تعارف لکھیے۔","روزمرہ زندگی سے دو مثالیں دیجیے۔","وقت کی پابندی کا فائدہ بتائیے۔","عملی تجویز اور نتیجہ لکھیے۔","پیراگراف، املا اور زبان دیکھیے۔"],"وقت کی پابندی\n\nجمعرات کی صبح سات بج کر پچیس منٹ پر میں اسکول کی بس میں بیٹھی تو میری سہیلی نے مسکرا کر گھڑی دکھائی۔ ایک ہفتہ پہلے تک وہ روز کھڑکی سے آواز دیتی تھی، ”مشعل، جلدی کرو!“ اب میں اس سے پہلے بس کے اڈے پر پہنچ جاتی ہوں۔ میری عادت میں یہ تبدیلی ایک چھوٹے سے واقعے کی وجہ سے آئی۔\n\nپچھلے ہفتے ہماری جماعت نے سائنس کی نمائش میں پانی صاف کرنے کا ایک طریقہ دکھانا تھا۔ کسی کے پاس ریت تھی، کسی کے پاس کنکریاں اور میرے پاس وہ بوتل تھی جس میں یہ چیزیں ڈالنی تھیں۔ ہم نے طے کیا تھا کہ صبح آٹھ بجے مل کر ایک بار تجربہ کر کے دیکھیں گے۔\n\nاس دن میں اپنا بستہ تیار کرنے میں دیر کر بیٹھی۔ جب میں اسکول پہنچی تو مہمان آ چکے تھے۔ میری ساتھیوں نے میز بھی سجا لی تھی اور تختی بھی لگا دی تھی، مگر خالی میز پر تجربہ کیسے ہوتا؟ جلدی میں ہم ریت ڈالنے سے پہلے روئی رکھنا بھول گئیں۔ پانی کے ساتھ ریت بھی نیچے آ گئی۔ ہمیں سارا کام دوبارہ کرنا پڑا۔\n\nاس تجربے کے بعد میں نے ہر رات سونے سے پہلے اگلے دن کی ضروری چیزیں ایک جگہ رکھنا شروع کر دیں۔ میں نے گھڑی میں بھی دس منٹ پہلے کا الارم لگا لیا۔ اب اگر صبح کوئی چیز ڈھونڈنی پڑے تو بھی بس نہیں چھوٹتی۔\n\nوقت کی پابندی کا فائدہ مجھے کھیل کے میدان میں بھی نظر آیا۔ جب سب کھلاڑی وقت پر آئیں تو پوری ٹیم کو مشق کا موقع ملتا ہے۔ اب میں کسی سے ملنے کا وقت طے کرتی ہوں تو اسے ایک وعدہ سمجھتی ہوں۔ میرا وقت قیمتی ہے اور میری سہیلیوں کا بھی۔"],["مضمون","”جب اسکول کی گھنٹی نہ بجی“ کے عنوان سے مضمون لکھیے۔ بتائیے کہ اس دن کیا ہوا، آپ کی جماعت نے مشکل کیسے حل کی اور اس تجربے سے آپ نے کیا سیکھا۔",["عنوان لکھیے اور واقعے کے وقت اور جگہ کا تعارف کرائیے۔","کسی منظر یا مکالمے سے صورتِ حال واضح کیجیے۔","گھنٹی نہ بجنے سے پیدا ہونے والی مشکل بیان کیجیے۔","جماعت کی کوشش اور اس کا نتیجہ بتائیے۔","واقعے سے سبق اخذ کیجیے اور زبان، املا اور پیراگراف دیکھیے۔"],"جب اسکول کی گھنٹی نہ بجی\n\nپیر کی صبح ہمارے اسکول کے صحن میں خوب رونق تھی۔ کوئی رسّی کود رہا تھا اور کوئی سہیلیوں کو چھٹی کا حال سنا رہا تھا۔ میں نے برآمدے کی گھڑی پر نظر ڈالی تو آٹھ بج کر پانچ منٹ ہو چکے تھے۔ حیرت کی بات یہ تھی کہ ابھی تک صبح کی گھنٹی نہیں بجی تھی۔\n\nاتنے میں ہماری معلمہ صحن میں آئیں۔ انہوں نے بتایا کہ بجلی کی گھنٹی خراب ہو گئی ہے۔ ان کے بلانے پر ہم سب قطاروں میں کھڑی ہو گئیں، مگر پہلی منزل کی جماعتوں تک ان کی آواز نہیں پہنچی۔ وہاں کی طالبات کو خبر ہی نہ ہوئی کہ اسمبلی شروع ہونے والی ہے۔\n\nاسمبلی کے بعد معلمہ نے ہماری جماعت سے پوچھا کہ آج ہر سبق کے اختتام کی اطلاع سب کو کیسے دی جائے۔ مریم نے تجویز دی کہ ایک طالبہ باری باری ہر کمرے میں جا کر وقت بتائے۔ میں نے کہا کہ اتنے میں تو اگلا سبق بھی شروع ہو جائے گا۔ اچانک مجھے موسیقی کے کمرے میں رکھی ہوئی چھوٹی سی گھنٹی یاد آ گئی۔\n\nمعلمہ کی اجازت سے ہم وہ گھنٹی لے آئیں۔ میں نے سیڑھیوں کے درمیان کھڑے ہو کر اسے بجایا۔ مریم اوپر کی آخری جماعت سے دوڑتی ہوئی آئی اور بولی، ”آواز صاف سنائی دیتی ہے!“ باقی دن ہم نے باری باری گھڑی دیکھ کر ہر سبق کے اختتام پر گھنٹی بجائی۔\n\nاگلی صبح بجلی کی گھنٹی پھر بجنے لگی۔ اب جب بھی اس کی آواز آتی ہے تو مجھے وہ چھوٹی سی گھنٹی یاد آتی ہے۔ اس دن میں نے سیکھا کہ کسی تجویز پر عمل کرنے سے پہلے اسے آزما لینا کتنا ضروری ہے۔"]],"sayings":[["مشعل اپنی دادی کو بہت پیاری ہے۔","آنکھوں کا تارا ہونا","مشعل اپنی دادی کی آنکھوں کا تارا ہے۔"],["امتحان سے چند لمحے پہلے مشعل کو اپنا داخلہ کارڈ نہیں ملا اور وہ سخت گھبرا گئی۔","ہاتھ پاؤں پھول جانا","داخلہ کارڈ نہ ملا تو مشعل کے ہاتھ پاؤں پھول گئے۔"],["مشعل نے تقریری مقابلے کے لیے بہت محنت کی۔","دن رات ایک کرنا","مشعل نے تقریری مقابلے کی تیاری کے لیے دن رات ایک کر دیا۔"],["اپنی ٹیم کی فتح کی خبر سن کر کپتان بے حد خوش ہوئی۔","پھولے نہ سمانا","فتح کی خبر سن کر کپتان خوشی سے پھولے نہ سمائی۔"],["پوری جماعت نے مل کر نمائش کی تیاری کا پکا ارادہ کر لیا۔","کمر کسنا","طالبات نے نمائش کی تیاری کے لیے کمر کس لی۔"],["ایک کھلاڑی نے اپنی عمدہ کارکردگی سے اپنے اسکول کی عزت بڑھائی۔","نام روشن کرنا","مشعل نے دوڑ میں پہلا انعام جیت کر اپنے اسکول کا نام روشن کیا۔"],["بچی نے بار بار سمجھانے پر بھی کسی کی بات پر توجہ نہ دی۔","کان نہ دھرنا","ہم نے بار بار کتابیں سنبھالنے کو کہا، مگر اس نے ہماری بات پر کان نہ دھرا۔"],["کمرے میں دھواں دیکھ کر سب نے فوراً خطرہ محسوس کیا۔","خطرے کی گھنٹی بجنا","کمرے میں دھواں دیکھتے ہی ہمارے ذہنوں میں خطرے کی گھنٹی بج گئی۔"],["نقشہ سمجھنے میں کئی بار مشکل پیش آئی مگر مشعل نے کوشش جاری رکھی۔","ہمت نہ ہارنا","راستہ تلاش کرنا مشکل تھا مگر مشعل نے ہمت نہ ہاری۔"],["جماعت میں پھیلی ایک معمولی بات کو کسی نے بہت بڑھا چڑھا کر پیش کیا۔","رائی کا پہاڑ بنانا","صرف ایک پنسل گم ہوئی تھی مگر چند طالبات نے رائی کا پہاڑ بنا دیا۔"]]}},UNITS=[[["Nouns, pronouns and articles",[0,1,2,3,4,5,6,7,8,9,50,51]],["Verbs, tenses and modals",[10,11,12,13,14,15,16,17,18,19,52,53]],["Modifiers, prepositions and word choice",[20,21,22,23,24,25,26,27,28,29,54,55]],["Phrases, clauses and sentence patterns",[30,31,32,33,34,35,36,37,38,39,56,57]],["Editing, punctuation and reported speech",[40,41,42,43,44,45,46,47,48,49,58,59]]],[["Plant Systems",[0,1,2,3,4,5]],["Human Respiratory and Circulatory Systems",[6,7,8,9,10,11]],["Immunity and Diseases",[12,13,14,15,16,17]],["Physical and Chemical Changes",[18,19,20,21,22,23]],["Structure of an Atom",[24,25,26,27,28,29]],["Chemical Bonds",[30,31,32,33,34,35]],["Solutions",[36,37,38,39,40,41]],["Force and Motion",[42,43,44,45,46,47]],["Waves and Energy",[48,49,50,51,52,53]],["Heat and Temperature",[54,55,56,57,58,59]],["Technology in Everyday Life",[60,61,62,63,64,65]],["Earth and Space",[66,67,68,69,70,71]]],[["Rational numbers",[0,1,2,3,4,5]],["Squares and square roots",[6,7,8,9,10]],["Ratio, rate and proportion",[11,12,13,14,15,16]],["Financial arithmetic",[17,18,19,20,21]],["Sets",[22,23,24,25,26]],["Algebra",[27,28,29,30,31,32,33]],["Transformations",[34,35,36,37,38]],["Linear equations",[39,40,41,42,43]],["Geometry",[44,45,46,47,48,49]],["Practical geometry",[50,51,52,53]],["Mensuration",[54,55,56,57,58,59]],["Data handling",[60,61,62,63,64]],["Probability",[65,66,67,68,69]]],[["قرآن مجید، حدیث اور دعائیں",[0,1,2,3,4,5,6]],["عقائد اور وحی",[7,8,9,10,11,12,13]],["روزہ، نماز اور دیگر عبادات",[14,15,16,17,18,19,20]],["سیرتِ نبوی ﷺ اور قیامِ امن",[21,22,23,24,25,26,27]],["حسنِ اخلاق اور آدابِ گفتگو",[28,29,30,31,32,33,34]],["حقوق، نظم و ضبط اور مشترکہ املاک",[35,36,37,38,39,40,41]],["اسلامی شخصیات، علم اور خدمتِ خلق",[42,43,44,45,46,47,48]]],[["اسم، ضمیر اور صفت",[0,1,2,3,4,5,6,7,8,9,50,51]],["واحد، جمع، تذکیر و تانیث اور مطابقت",[10,11,12,13,14,15,16,17,18,19,52,53]],["فعل کی صورتیں اور زمانۂ ماضی",[20,21,22,23,24,25,26,27,28,29,54,55]],["لفظ سازی اور الفاظ کے معنی",[30,31,32,33,34,35,36,37,38,39,56,57]],["جملوں کی ساخت اور رموزِ اوقاف",[40,41,42,43,44,45,46,47,48,49,58,59]]],[["Pakistan 2025",[0,1,2,3,4,5,6,7,8]],["South Asia 2025",[9,10,11,12,13,14,15]],["Pakistan 2026",[16,17,18,19,20,21,22,23,24]],["South Asia 2026",[25,26,27,28,29,30,31]]]],SOURCES=[["FBISE · Scheme of Studies","https://www.fbise.edu.pk/Syllabus/Scheme%20of%20Studies%20updated%20revised%20version-I_newone.pdf","See Grades VI–VIII for the federal school subjects. School marks and entry-test marks serve different purposes."],["Federal schools · Grade VII books","https://www.fgei.gov.pk/pdf/Textbooks-FGEI.pdf#page=2","The federal schools list identifies National Book Foundation texts in the Grade VII table."],["NCC · Islamic Studies, Grades VI–VIII","https://www.ncc.gov.pk/SiteImage/Misc/files/Islamiat%20Assessment%20Framework%20%286-8%29.pdf#page=16","Grade VII objectives I-07-A to I-07-G inform seven topic groups, including the Seerah, worship and social responsibilities."],["NCC · English Assessment Framework, Grades VI–VIII","https://www.ncc.gov.pk/SiteImage/Misc/files/English%20Assessment%20Framework%20Grades%20VI%20to%20VIII.pdf#page=29","Grade VII, pp. 29–40. E-07-C1 to C5 cover vocabulary, grammar, punctuation, tenses and sentence structure. E-07-D covers writing and editing."],["FDE · Academic Support","https://fde.gov.pk/academic-support/","The federal directorate’s Text Books link opens its textbook collection for further reading."],["NCC · General Science progression grid","https://ncc.gov.pk/SiteImage/Misc/files/SNC%20-%20Science%20-%20Required%20Standards%20and%20SLOs%282%29.pdf","Grade VII outcomes S-07-A, S-07-B and S-07-C cover life science, physical science, Earth and space."],["NCC · Science assessment framework","https://ncc.gov.pk/SiteImage/Misc/files/Science%20Assessment%20Framework%20Grades%20VI%20to%20VIII.pdf","Grade VII assessment examples and curriculum maps guide the use of calculations, evidence and scientific reasoning."],["National Curriculum Council · Mathematics, Grades 1–12","https://ncc.gov.pk/SiteImage/Misc/files/4_%20NCP%20Mathematics%20PG%201-12.pdf","The 2022–23 progression grid lists Grade VII outcomes under M-07 for numbers and operations, algebra, measurement, geometry, statistics and probability."],["National Curriculum Council · Mathematics assessment materials","https://www.ncc.gov.pk/Detail/OTRkYWFmM2QtZGQxNi00ZGFhLTk4ODYtMzQ4NTU4N2QyZDkz","The Grade 7 section lists item development templates for 13 units."],["PEIRA · Model textbooks","https://peira.gov.pk/assets/img/List%20of%20Books.pdf#page=2","The federal regulator lists the National Book Foundation among the publishers of Grade 7 mathematics textbooks."],["NCC · Urdu, Grade 7","https://ncc.gov.pk/SiteImage/Misc/files/Urdu%20Grade%207.pdf#page=20","The Grade VII assessment examples cover language and grammar on pp. 20–33 (U-07-E-01 to E-14). Earlier pages cover writing and reading."],["NCC · Urdu Assessment Framework, Grades VI–VIII","https://www.ncc.gov.pk/SiteImage/Misc/files/Urdu%20Assessment%20Framework%20Grades%20VI%20to%20VIII.pdf#page=33","Grade VII outcomes on pp. 32–36 include plurals, adjectives, interjections, past tenses and sentence types."]];
const $=id=>document.getElementById(id), app=$('app'),range=n=>Array.from({length:n},(_,i)=>i)
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const subj=['English','Science','Maths','اسلامیات','اردو','Current Affairs','Interview'],stations=['Academy Gate','Glasshouse','Athletics Field','صحنِ امن','پہاڑی کتب خانہ','Radio Tower','Assembly Hall'],marks=[30,20,20,20,30,20,10]
const syms={0:'M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15',1:'M9 3h6m-5 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8m-6 3h.1m3 1h.1',2:'M5 7h6M8 4v6m6-3h6M4 17h6m-3-3h.1M7 20h.1M15 15l5 5m0-5-5 5',3:'M19 16A9 9 0 1 1 9 3a9.6 9.6 0 0 0 10 13ZM17 3l1.2 2.8L21 7l-2.8 1.2L17 11l-1.2-2.8L13 7l2.8-1.2Z',4:'M4 20l5-1L21 7l-4-4L5 15l-1 5Zm10-14 4 4M5 15l4 4m5 2h7',5:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM2.5 12h19M12 2.5q-9 9.5 0 19 9-9.5 0-19Z',6:'M20 13a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v6ZM8 8h7m-7 4h5',map:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3Zm7-3v15m6-12v15',close:'M6 6l12 12M6 18 18 6',arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',mute:'M10 4 5 9H2v6h3l5 5Zm6 5 6 6m0-6-6 6',sound:'M10 4 5 9H2v6h3l5 5Zm5 4q4 4 0 8m3-11q7 7 0 14',help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.1',stats:'M4 20V10h3v10zm7 0V4h3v16zm7 0v-7h3v7z',check:'m4 12 5 5L20 6',flag:'M5 21V3q4-2 8 0t7 0v11q-4 2-7 0t-8 0',badge:'m12 2 9 4-1 8q0 4-8 8-8-4-8-8L3 6ZM8 12l3 3 5-6',paper:'M9 4H5v17h14V4h-4M9 2h6v4H9ZM9 11h6m-6 5h4',gem:'m3 9 5-6h8l5 6-9 12Zm0 0h18M8 9l4 12 4-12-4-6Z',signal:'M12 12v9m-3-5h6m-7-3a5 5 0 1 1 8 0m-11 3a9 9 0 1 1 14 0M12 10v.1',home:'M3 10l9-8 9 8m-16-1v12h5v-7h4v7h5V9',play:'M6 3v18l14-9Z',star:'m12 2 3 6.4 7 1-5 5 .9 7-5.9-3.2-6 3.2 1-7-5-5 7-1Z',up:'M12 20V4m-8 8 8-8 8 8',down:'M12 4v16m-8-8 8 8 8-8'}
function icon(k,w=21){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${syms[k]}"/></svg>`}
const btn=(text,action,style='',extra='')=>`<button type="button" class="btn ${style}" onclick="${action}" ${extra}>${text}</button>`
const tool=(k,name,action,show=false)=>`<button class="glass ${show?'':'square'}" title="${name}" aria-label="${name}" onclick="${action}">${icon(k)}${show?'<span>'+name+'</span>':''}</button>`
const tag=(s,c='')=>`<div class="eyebrow ${c}">${s}</div>`,dot=(i,b='')=>`<span class="dot ${b}">${icon(i,22)}</span>`
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function blank(){return {beacons:range(7).map(()=>false),gems:range(7).map(()=>0),stat:range(6).map(()=>[0,0]),positions:{},seen:{},miss:{},lastPos:-1,read:false,run:null,mock:null,desk:{},intro:0,fin:false,quests:{},auto:true,low:false,athletic:0,streak:0,best:0,history:{},lastStation:0,scarf:0,stars:[],coins:0}}
let save=blank(),localOK=true,world,mode='',audio=false,popupTimer,cur=0
try{Object.assign(save,JSON.parse(localStorage.getItem(dataKey)||'{}'))}catch{localOK=false}
function storeGame(){try{localStorage.setItem(dataKey,JSON.stringify(save))}catch{if(localOK)tell('Saving is unavailable. Keep this tab open.');localOK=false}}
function tell(msg){$('announce').textContent=msg;clearTimeout(popupTimer);popupTimer=setTimeout(()=>$('announce').textContent='',3300)}
function panel(ey,title,content,back='home()',ic='',style=''){screen('panel',`<div class="overlay"><main class="panel ${style}"><div class="phead"><div class="row">${ic!==''?dot(ic):''}<div>${tag(ey)}<h2 data-focus tabindex="-1">${title}</h2></div></div><button class="sq" aria-label="Close" onclick="${back}">${icon('close')}</button></div><div class="inside">${content}</div></main></div>`)}
const completed=()=>save.beacons.filter(Boolean).length,nextStage=()=>save.beacons.indexOf(false),num=n=>String(n).padStart(2,'0')

function layout(x){
 if(x.order)return
 const id=itemKey(x)
 let pos=shuffle(range(4).filter(v=>v!==save.lastPos&&v!==save.positions[id]))[0]
 x.order=shuffle([2,3,4]);x.order.splice(pos,0,1);save.lastPos=save.positions[id]=pos;save.seen[id]=(save.seen[id]||0)+1
}
function track(x){
 const id=itemKey(x),ok=x.v===1
 x.reclaimed=ok&&!!save.miss[id]
 save.stat[x.s][0]+=+ok;save.stat[x.s][1]++
 save.history[id]=[...(save.history[id]||[]),+ok].slice(-3);if(ok)delete save.miss[id];else save.miss[id]=true
}
function startRun(i,n,adv=false,pool=null,force=false){
 const old=save.run
 if(old&&!force){
   if(inUrdu(i))return urConfirmRound(i,n,adv,pool,old)
   let replay=old.items[0].s===i&&old.adventure===adv
   return panel('Save point','Round in progress',`<div class="stack"><p>Your ${subj[old.items[0].s]} round is on question ${old.at+1} of ${old.items.length}. Starting a new round will replace it. Your training route will stay safe.</p>${btn((replay?'Resume':'Return to')+' current round','resumeRun()','primary')}<button class="btn outline" id="replaceRun">Start new round</button></div>`,'home()','flag','narrow')||($('replaceRun').onclick=()=>startRun(i,n,adv,pool,true))
 }
 let items=pool||pickBank(i,n)
 if(!items.length)return selectStage(i)
 save.run={adventure:adv,at:0,items}
 resumeRun()
}
function retryMiss(i){const pool=shuffle(Object.keys(save.miss).filter(k=>k.startsWith(i+'.')).map(k=>objective(i,Number(k.split('.')[1]))));startRun(i,0,false,pool)}
function resumeRun(){if(!save.run)return home();cur=save.run.items[0].s;renderQuiz(false)}
function progressBar(a,n,label){return `<div class="flex"><div class="bar"><i style="width:${100*a/n}%"></i></div><span class="bartext">${label}</span></div>`}
function explain(x){
 let q=question(x),ok=x.v===1,ur=x.s===3||x.s===4
 if(inUrdu(x.s))return `<div class="feedback ur ${ok?'':'bad'}" role="status" lang="ur" dir="rtl"><strong>${ok?'بالکل درست!':x.v?'درست جواب':'آپ نے جواب نہیں دیا'}</strong>${!ok?'<p>'+esc(q[1])+'</p>':''}<p>${esc(q[5])}</p></div>`
 return `<div class="feedback ${ok?'':'bad'}" role="status"><strong>${ok?'Correct':x.v?'Let’s work it out':'Unanswered'}</strong> <div ${ur?'class="ur" lang="ur"':''}><p>${!ok?'<b>'+esc(q[1])+'</b> &nbsp;·&nbsp; ':''}${esc(q[5])}</p></div>${q[7]?`<a href="${esc(q[7])}" rel="noreferrer noopener" target="_blank">Source · ${esc(q[8])} ↗</a>`:''}</div>`
}
function answer(mock,v){
 let r=mock?save.mock:save.run,x=r.items[r.at]
 if(r.done||!mock&&x.v)return
 x.v=v
 if(!mock){track(x);save.streak=x.v===1?save.streak+1:0;save.best=Math.max(save.streak,save.best);renderQuiz(false);if(x.v===1){sfx("win");burst(false)}}else{storeGame();document.querySelectorAll('.choice').forEach((b,i)=>{let on=x.order[i]===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});updateCounts()}
}
function reviewItem(x){let q=question(x),ur=x.s===3||x.s===4;return `<article class="stack sectionrule"><div ${ur?'class="ur" lang="ur"':''}><b>${esc(q[0])}</b>${diagram(x)}<p>${ur?'آپ کا جواب':'Your answer'} &nbsp;·&nbsp; ${x.v?esc(q[x.v]):'—'}</p></div>${explain(x)}</article>`}
const interview=[
 ['Personal introduction',['Mishal, introduce yourself. Give an example of something you enjoy doing.','Mishal, introduce yourself. Give an example of something your hobby has taught you.','Mishal, how would you introduce yourself to a new classmate? Share one strength and give an example.'],['Give a clear introduction. A first name or a nickname is enough.','Describe an interest or strength with one example.'],'Start with a greeting. Share one thing you enjoy and why. You can use a fictional name.'],
 ['Basic etiquette',['Greet the panel. You cannot hear the first question clearly. What would you say?','You have been invited into the office. Greet the panel and ask politely where to sit.','Demonstrate how to greet the panel, then politely ask for a question to be repeated.'],['Greet the panel respectfully.','Make the request politely and allow time for a reply.'],'Use a respectful greeting and a short request. Pause for the listener.'],
 ['Attitude',['Your group misses a deadline because you forgot a task. How will you put it right and stop it happening again?','You lose a team worksheet. How do you put things right and avoid losing another one?','Your team misses a turn because you read the map incorrectly. How do you respond and prevent a repeat?'],['Accept your part without making excuses.','Suggest a useful immediate solution.','Explain how you will prevent the same mistake.'],'Talk through the mistake, the repair and what you would change next time.'],
 ['Goals',['What will you improve this term? Describe one regular action and how you will check your progress.','Choose a skill to learn at cadet college. How will you practise it and track your progress?','What is your study goal for the first month? Explain your routine and how you will know you met your goal.'],['Name a specific, realistic goal.','Describe an action you can repeat.','Choose a way to measure progress.'],'A target is easier to follow if you can say what you will do each week and what you will measure.']
]
function getWords(s){return s===4?WORDS.ur:WORDS.en}
function openSet(s,format=-1){
 const item=(k,size,ref)=>({s,k,ref,w:range(size).map(()=>''),checks:[],graded:false})
 if(s===6)return [item('oral',4,interview.map(()=>shuffle(range(3))[0]))]
 let p=shuffle(format===-1?range(6):[format*2,format*2+1])[0]
 return [item('essay',1,p),item('say',5,shuffle(range(10)).slice(0,5))]
}
function maxMarks(x){return x.k==='oral'?10:x.k==='q'?1:5}
function doneItem(x){return x.k==='q'?!!x.v:x.w.every(t=>t.trim().length>0)}
function openTitle(x){if(x.s===4)return x.k==='essay'?WORDS.ur.prompts[x.ref][0]:'محاوروں کا استعمال';return x.k==='oral'?'Spoken interview':x.k==='essay'?x.s===4?'Composition':getWords(x.s).prompts[x.ref][0]:x.s===4?'Using idioms':'Using proverbs'}
function openDesk(i,adv=false){
 cur=i
 let old=save.desk[i]
 if(old&&!old.done){old.adv=adv||old.adv;return renderOpen(old,old.items[old.at],false)}
 if(i===6){if(adv||!old)return newDesk(i,-1,adv);return markMenu(old,false)}
 let w=getWords(i)
 if(i===4)return urDesk(old)
 panel('Writing practice / '+subj[i],'Choose a format',`<div class="stack"><p>Choose one task. Then write five sentences using ${i===4?'Urdu idioms':'English proverbs'}. You can type or use paper. Compare your work with the examples afterwards.</p><div class="actions">${[0,1,2].map(f=>btn((i===4?'<span class="ur">':'')+w.prompts[f*2][0]+(i===4?'</span>':''),'newDesk('+i+','+f+')','primary')).join('')}</div>${old?btn('Review last writing','markMenu(save.desk['+i+'],false)','outline'):''}<small>Starting a new set replaces your last practice response for this subject. Mock test answers stay separate.</small></div>`,'home()',i,'narrow')
}
function newDesk(i,f,adv=false){
 cur=i;let d=save.desk[i]={items:openSet(i,f),at:0,adv,done:false};storeGame();renderOpen(d,d.items[0],false)
}
function openFields(x,mock){
 let s=x.s,ur=s===3||s===4,w=getWords(s),lang=ur?'class="ur" lang="ur"':'',area=(j,rows)=>`<textarea ${lang} rows="${rows}" aria-label="Response ${j+1}" oninput="writeText(${mock},${s},${j},this.value)" placeholder="${ur?'یہاں لکھیے…':'Write here…'}" maxlength="${rows>4?8000:900}">${esc(x.w[j])}</textarea>`
 if(x.k==='oral')return `<div class="sub">Ask someone to listen. Answer each question aloud and tick its box when you finish. Nothing is recorded. You can use a made-up name.</div>${interview.map(([topic,ps,cs,hint],j)=>`<article class="interview"><div class="eyebrow">${topic} · ${cs.length} marks</div><h3>${ps[x.ref[j]]}</h3>${mock?'':`<details><summary>Coaching tip</summary><p class="sub">${hint}</p></details>`}<div class="checks"><label><input type="checkbox" ${x.w[j]?'checked':''} onchange="writeText(${mock},6,${j},this.checked?'spoken':'')">Answered aloud</label></div></article>`).join('')}`
 let texts=x.k==='essay'?`<div ${lang}><b>${w.prompts[x.ref][0]}</b><p>${esc(w.prompts[x.ref][1])}</p></div>${area(0,8)}`:
 `<p ${lang}>${ur?'ہر صورتِ حال کے لیے دیے گئے محاورے کو اپنے جملے میں استعمال کیجیے۔':'Use the given proverb in a sentence or two that fits each situation. Each response is worth one mark.'}</p>${x.ref.map((n,j)=>`<div class="sectionrule"><label><span ${lang} style="display:block">${j+1}. ${esc(w.sayings[n][0])} <br><b>${esc(w.sayings[n][1])}</b></span>${area(j,2)}</label></div>`).join('')}`
 return `<small>Use fictional details. Your writing stays in this browser. You may also work on paper.</small>${texts}<div class="checks"><label><input type="checkbox" ${x.paper?'checked':''} onchange="paperCheck(${mock},${s},this.checked)">I finished this task on paper</label></div>`
}
function renderOpen(r,x,mock){
 cur=x.s;storeGame()
 let top=mock?mockNav(r,x):tag(subj[x.s]+' · '+maxMarks(x)+' marks')
 let bottom=mock?mockFooter(r):`<div class="flex wrap navline">${r.at?btn(icon('back',17)+'Back','deskStep(-1)','outline'):btn('Save & exit','home()','outline')}${btn(r.at+1===r.items.length?'Finish practice':'Continue '+icon('arrow',17),'deskStep(1)','main','id="deskNext" '+(filled(x)?'':'disabled'))}</div>`
 panel((mock?'Mock test · ':'Practice · ')+subj[x.s]+' / '+maxMarks(x)+' marks',openTitle(x),`<div class="stack">${top}${openFields(x,mock)}${bottom}</div>`,mock?'leaveMock()':'home()',x.s)
}
function filled(x){return x.paper||doneItem(x)}
function updateDesk(mock,s){storeGame();if(mock)updateCounts();else $('deskNext').disabled=!filled(save.desk[s].items[save.desk[s].at])}
function writeText(mock,s,j,text){let r=mock?save.mock:save.desk[s];r.items[r.at].w[j]=text;updateDesk(mock,s)}
function paperCheck(mock,s,v){let r=mock?save.mock:save.desk[s];r.items[r.at].paper=v;updateDesk(mock,s)}
function deskStep(d){
 let r=save.desk[cur];if(d>0&&!filled(r.items[r.at]))return
 if(r.at+d<r.items.length){r.at+=d;return renderOpen(r,r.items[r.at],false)}
 r.done=true
 if(r.adv){save.beacons[6]=true;save.lastStation=Math.max(0,nextStage());save.resumeKey=null;burst();sfx("win")}
 storeGame();markMenu(r,false)
}


const outline=['Grammar 20 · Letter, application or essay 5 · Proverbs 5','Science MCQs','Maths MCQs','معروضی سوالات','قواعد ۲۰ · خط، درخواست یا مضمون ۵ · محاوروں کا استعمال ۵','Pakistan and South Asia, 2025–26','Introduction, etiquette, attitude and goals']
function gridTable(){return `<table class="scoretable"><thead><tr><th>Subject</th><th>What to practise</th><th>Marks</th></tr></thead><tbody>${subj.map((s,i)=>`<tr><td>${s}</td><td>${outline[i]}</td><td>${marks[i]}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">Written 140 + interview 10</td><td>150</td></tr></tfoot></table>`}
function mockInfo(){
 let r=save.mock,active=r&&!r.done
 panel('Grade VIII / 2027–28','Entry test rehearsal',`<div class="stack">
 ${active?`<div class="box stack"><b>${count(r)} of 125 tasks complete</b>${btn('Resume at '+subj[r.items[r.at].s]+icon('arrow'),'renderQuiz(true)','main')}</div>`:r?btn('View latest mock results','markMenu(save.mock,true)','primary'):''}
 <p class="sub">Try the whole paper on your own. Each mock covers every practice topic for each subject. You can revisit any task before you submit. Answers and examples appear only after submission.</p>
 ${gridTable()}
 <div class="box"><b>How the marks work</b><p class="sub">There are 125 tasks worth 150 marks. The game marks 120 one-mark questions automatically. Ask a parent or teacher to assess 20 writing marks and 10 interview marks using the checklists. Keep paper and a pencil ready. Try the maths section without a calculator.</p></div>
 <small>Current affairs uses 20 multiple-choice questions in this rehearsal. No time limit is assumed. ${localOK?'Return on the same browser and device to resume.':'Local saving is unavailable. Keep this page open.'}</small>
 <div class="actions">${btn(active?'Resume mock':r?'Start a new mock':'Begin mock '+icon('arrow'),active?'renderQuiz(true)':r?'confirmNew()':'newMock()','main')}${active?btn('Start over','confirmNew()','outline'):''}${btn('Back','home()','outline')}</div></div>`,'home()','paper')
}
function confirmNew(){panel('New attempt','Replace last mock?',`<div class="stack"><p>Starting again replaces this mock, including its written answers and marks. You can keep your current attempt instead.</p><div class="actions">${btn('Keep this attempt','mockInfo()','primary')}${btn('Replace and start','newMock()','warn')}</div></div>`,'mockInfo()','paper','narrow')}
function newMock(){
 let items=[]
 for(let s=0;s<6;s++){items.push(...pickBank(s,20));if(s===0||s===4)items.push(...openSet(s))}
 items.push(...openSet(6));save.mock={items,at:0,done:false};storeGame();renderQuiz(true)
}
function count(r){return r.items.filter(filled).length}
function mockNav(r,x){
 return `<div class="stack" style="gap:11px">${progressBar(count(r),r.items.length,'<span id="count">'+count(r)+' / '+r.items.length+' done</span>')}<div class="flex wrap"><div class="row">${btn(icon('map',17)+'All tasks','palette()','compact')}${btn(icon('flag',17)+(x.f?'Flagged':'Flag'),'flagIt()','compact '+(x.f?'main':'outline'),'id="flag"')}</div>${btn('Finish…','submitPage()','compact outline')}</div></div>`
}
function updateCounts(){let n=count(save.mock),len=save.mock.items.length;$('count').textContent=inUrdu(save.mock.items[save.mock.at].s)?urNum(n)+' از '+urNum(len)+' مکمل':n+' / '+len+' done';app.querySelector('.bar i').style.width=n/len*100+'%'}
function flagIt(){let r=save.mock,x=r.items[r.at];x.f=!x.f;storeGame();$('flag').innerHTML=icon('flag',17)+(inUrdu(x.s)?(x.f?'نشان ہٹائیں':'نشان لگائیں'):x.f?'Flagged':'Flag');$('flag').className='btn compact '+(x.f?'main':'outline')}
function mockFooter(r){if(inUrdu(r.items[r.at].s))return `<div class="navline flex">${btn(icon('arrow',17)+'پچھلا سوال','goMock('+(r.at-1)+')','compact outline')}<small>حصہ ${urNum(r.at+1)} از ${urNum(r.items.length)}</small>${btn('اگلا سوال'+icon('back',18),'goMock('+(r.at+1)+')','main')}</div>`
 return `<div class="navline flex">${btn(icon('back',17)+'Back','goMock('+(r.at-1)+')','compact outline',r.at?'':'disabled')}<small>Task ${r.at+1} of ${r.items.length}</small>${btn((r.at+1===r.items.length?'Review':'Next')+icon('arrow',18),r.at+1===r.items.length?'submitPage()':'goMock('+(r.at+1)+')','main')}</div>`}
function goMock(j){if(j<0||j>=save.mock.items.length||save.mock.done)return;save.mock.at=j;renderQuiz(true)}
function leaveMock(){
 if(inUrdu(save.mock.items[save.mock.at].s))return urMockHelp("leaveMock")
 panel('Mock test','Take a break?',`<div class="stack"><p>${localOK?'Your answers are saved in this browser. Choose Resume mock on the home screen to continue.':'Keep this page open. This browser blocks permanent storage.'}</p><div class="actions">${btn('Continue test','renderQuiz(true)','primary')}${btn('Home','home()','outline')}</div></div>`,'renderQuiz(true)','paper','narrow')
}
function palette(){
 if(inUrdu(save.mock.items[save.mock.at].s))return urMockHelp("palette")
 let r=save.mock
 let all=subj.map((s,i)=>{
 let n=0,other=[],nums=[]
 r.items.forEach((x,j)=>{if(x.s!==i)return;let lab=x.k==='q'?++n:openTitle(x),css=(x.f?' f':'')+(filled(x)?' marked':'')+(r.at===j?' now':'');(x.k==='q'?nums:other).push(`<button class="jump${css}" aria-label="${s} ${lab}${x.f?', flagged':''}${filled(x)?', done':''}" onclick="goMock(${j})">${lab}</button>`)})
 return `<div class="stack" style="gap:9px"><b>${s}</b>${nums.length?'<div class="jumpgrid">'+nums.join('')+'</div>':''}${other.length?'<div class="answers">'+other.join('')+'</div>':''}</div>`
 }).join('')
 panel('Mock test / '+count(r)+' complete','Question map',`<div class="stack"><div class="box sub">Green means answered. A dot marks a flag. Use the numbers to jump between tasks.</div><div class="actions">${btn('Return to task','renderQuiz(true)','primary')}${btn('Check & submit','submitPage()')}</div>${all}${btn('Return to task','renderQuiz(true)','primary')}</div>`,'renderQuiz(true)','map')
}
function submitPage(){
 if(inUrdu(save.mock.items[save.mock.at].s))return urMockHelp("submitPage")
 let r=save.mock,m=r.items.filter(x=>!filled(x)),f=r.items.filter(x=>x.f)
 let omissions=subj.map((s,i)=>[s,m.filter(x=>x.s===i).length]).filter(a=>a[1]).map(a=>a.join(' × ')).join(' · ')
 panel('Review before submitting','Ready to finish?',`<div class="stack"><div class="box stack"><strong>${count(r)} of ${r.items.length} tasks complete &nbsp; · &nbsp; ${f.length} flagged</strong>${omissions?'<p>Still to finish<br>'+omissions+'</p>':'<p>All tasks complete.</p>'}<div class="actions">${m.length?btn('First incomplete','goMock('+r.items.indexOf(m[0])+')','primary'):''}${f.length?btn('First flag','goMock('+r.items.indexOf(f[0])+')','outline'):''}${btn('Question map','palette()','outline')}</div></div><p class="sub">Submitting locks your answers. Blank MCQs score zero. A listener can assess your speaking and writing afterwards.</p><div class="actions">${btn(m.length?'Submit with gaps':'Submit test','submitMock()',m.length?'warn':'main')}${btn('Keep working','renderQuiz(true)','outline')}</div></div>`,'renderQuiz(true)','flag','narrow')
}
function submitMock(){
 let r=save.mock;if(!r.done){r.done=true;r.date=new Date().toLocaleDateString('en-GB');r.items.filter(x=>x.k==='q').forEach(track);storeGame()}
 markMenu(r,true)
}
function tally(r,s=-1){
 let a=r.items.filter(x=>s<0||x.s===s),mc=a.filter(x=>x.k==='q'),open=a.filter(x=>x.k!=='q'),hits=mc.filter(x=>x.v===1).length,m=0,wait=0
 for(let x of open){if(x.graded)m+=x.checks.filter(Boolean).length;else wait+=maxMarks(x)}
 let sum=hits+m,max=a.reduce((n,x)=>n+maxMarks(x),0)
 return {hits,m,sum,max,wait,mc,open,assessed:max-wait}
}
function markMenu(r,mock){
 let s=r.items[0].s,info=tally(r),{hits,m,sum,max,wait,mc,open,assessed}=info
 cur=s
 if(!mock&&s===4)return urSummary(r,info)
 const stat=mock?`<table class="scoretable"><thead><tr><th>Section</th><th>Score so far</th><th>To mark</th></tr></thead><tbody>${subj.map((v,i)=>{let t=tally(r,i);return `<tr><td>${v}</td><td>${t.assessed?t.sum+' / '+t.assessed:'—'}</td><td>${t.wait||'—'}</td></tr>`}).join('')}</tbody></table>`:''
 const copy=mock?`<p class="sub">Automatic score <b>${hits} / 120</b> &nbsp; · &nbsp; Writing and interview <b>${wait===30?'awaiting review':m+' / '+(30-wait)+' assessed'}</b></p>`:`<p class="sub">Compare the answers with the examples. Ask an adult to mark each item using the checklist.</p>`
 const more=mock?`<div class="sectionrule stack">${tag('Answer review')}<div class="actions">${subj.slice(0,6).map((v,i)=>btn(inUrdu(i)?v+' · '+urNum(tally(r,i).hits)+' از ۲۰':v+' · '+tally(r,i).hits+'/20','reviewMock('+i+')','outline compact')).join('')}</div><small>Choose a subject to see explanations for each question.</small></div>`:''
 const cta=r.adv?btn(nextStage()===-1?'See the parade':'Next mission',nextStage()===-1?'finale()':'launch()','main'):''
 const toMark=open.map((x,i)=>x.s===4?urMarkButton(x,i,mock,s):btn(icon(x.s,19)+subj[x.s]+' · '+openTitle(x)+' &nbsp; '+(x.graded?x.checks.filter(Boolean).length+' / '+maxMarks(x):maxMarks(x)+' to mark'),'gradeItem('+mock+','+s+','+i+')',x.graded?'outline':'primary')).join('')
 let focus=mock?range(6).map(i=>tally(r,i)).sort((a,b)=>a.hits-b.hits)[0]:null
 let rec=mock&&focus.hits<20?`<div class="box"><b>Practise next &nbsp;·&nbsp; ${subj[focus.mc[0].s]}</b><p class="sub">${esc([...new Set(focus.mc.filter(x=>x.v!==1).map(x=>question(x)[6]))].slice(0,4).join(' · '))}</p></div>`:''
 panel(mock?'Mock results / '+r.date:'Practice / '+subj[s],mock?'Test report':s===6?'Interview complete':'Writing complete',`<div class="stack">${cta}${wait?reactBox((assessed&&sum*2<assessed)?'support':'finish',mock?'Mock submitted, '+nick+'':'Ready for review',wait+' marks still need an adult’s review.'):reactBox(sum===max?'perfect':sum>=max*.75?'finish':'support',sum===max?'Full marks, '+nick+'!':sum>=max*.75?'Strong work, '+nick+'!':'Let’s review together',mock?'Choose a subject below to see your answers.':'Read the checklist and compare your response.')}<div class="trophy flex wrap"><div>${tag(wait?'Assessed so far':'Total score')}<div class="score">${assessed?sum+' / '+assessed:'Awaiting review'}</div></div><b>${wait?wait+' marks pending':Math.round(100*sum/max)+'%'}</b></div>${copy}${stat}${rec}${tag('Parent or teacher review')}<div class="stack" style="gap:10px">${toMark}</div>${more}<div class="actions">${btn('Home','home()','outline')}${mock?btn('Print report','window.print()')+btn('New mock','confirmNew()'):s===6?btn('Another interview','newDesk(6,-1,false)'):btn('More writing','openDesk('+s+')')}</div></div>`,'home()','badge')
}
function reviewMock(s,errs=true){
 let r=save.mock,a=tally(r,s).mc,missed=a.filter(x=>x.v!==1)
 if(!missed.length)errs=false
 if(inUrdu(s))return urReview(s,a,missed,errs)
 panel('Answers / '+(20-missed.length)+' of 20 correct',subj[s],`<div class="stack"><div class="actions">${btn('Test report','markMenu(save.mock,true)','primary')}${missed.length?btn(errs?'See all 20':'Missed only','reviewMock('+s+','+!errs+')','outline')+btn('Retry missed','retryMock('+s+')','outline'):''}</div>${(errs?missed:a).map(x=>reviewItem(x)).join('')}${btn('Back to report','markMenu(save.mock,true)','primary')}</div>`,'markMenu(save.mock,true)',s)
}
function retryMock(s){let a=tally(save.mock,s).mc.filter(x=>x.v!==1);startRun(s,0,false,shuffle(a.map(x=>objective(s,x.j))))}
function gradeItem(mock,s,i){
 let r=mock?save.mock:save.desk[s],x=tally(r).open[i],ur=x.s===3||x.s===4,w=getWords(x.s),lang=ur?'lang="ur" class="ur"':'',back=mock?'markMenu(save.mock,true)':'markMenu(save.desk['+s+'],false)'
 let checks=0
 function tick(v){let j=checks++;return `<label ${lang}><input type="checkbox" name="credit" ${x.checks[j]?'checked':''} onchange="gradeCount()"><span>${esc(v)}</span></label>`}
 function written(j){return `<div class="reveal ${ur?'ur':''}" ${ur?'lang="ur"':''}>${esc(x.w[j]||(x.paper?(ur?'کاغذ پر لکھا ہے۔':'On paper'):(ur?'جواب نہیں دیا۔':'No response')))}</div>`}
 function model(v){return `<details><summary>${ur?'نمونۂ جواب':'One possible answer'}</summary><div class="reveal ${ur?'ur':''}" ${ur?'lang="ur"':''}>${esc(v)}</div></details>`}
 let content=''
 if(x.k==='oral')content=interview.map(([topic,p,cs],j)=>`<article class="box stack"><div>${tag(topic+' / '+cs.length+' marks')}<p>${esc(p[x.ref[j]])}</p><small>${x.w[j]?'Marked as spoken':'No response ticked. Ask the question aloud if needed.'}</small></div><div class="checks">${cs.map(tick).join('')}</div></article>`).join('')
 if(x.k==='essay'){let [format,p,cs,m]=w.prompts[x.ref];content=`<div ${lang}><b>${format}</b><p>${esc(p)}</p></div>${written(0)}${model(m)}<div class="checks box">${cs.map(tick).join('')}</div>`}
 if(x.k==='say')content=x.ref.map((n,j)=>{let [p,v,m]=w.sayings[n];return `<article class="stack sectionrule"><div ${lang}><p>${esc(p)}</p><b>${esc(v)}</b></div>${written(j)}${model(m)}<div class="checks">${tick(ur?'محاورہ درست معنی میں اور موقع کے مطابق استعمال کیا گیا ہے۔':'The proverb makes sense in this situation and is used correctly.')}</div></article>`}).join('')
 if(x.s===4)urScreen('اردو · جانچ کے اصول',openTitle(x),`<div class="box">ہر درست نکتے کا ایک نمبر دیں۔ دوسرے درست جواب بھی قبول کریں۔ صفر دینے کے لیے تمام خانے خالی چھوڑ دیں۔</div>${content}<div class="navline flex wrap"><strong id="gradeCount" lang="ur"></strong><div class="actions">${btn('واپس جائیں',back,'outline')}<button id="gradeSave" class="btn main">نمبر محفوظ کریں</button></div></div>`,back)
 else panel('Marking guide / '+subj[x.s],openTitle(x),`<div class="stack"><div class="box sub">Give one mark for each criterion met. ${x.k==='oral'?'Listen to the answers before marking.':'Accept other clear, correct answers. The examples are a guide.'} Leave all boxes blank for zero. Save to confirm.</div>${content}<div class="navline flex wrap"><strong id="gradeCount"></strong><div class="actions">${btn('Cancel',back,'outline')}<button id="gradeSave" class="btn main">Save marks</button></div></div></div>`,back,x.s)
 gradeCount()
 $('gradeSave').onclick=()=>{x.checks=Array.from(document.querySelectorAll('[name=credit]'),el=>el.checked);x.graded=true;storeGame();markMenu(r,mock)}
}
function gradeCount(){
 const out=$('gradeCount'),n=document.querySelectorAll('[name=credit]:checked').length,total=document.querySelectorAll('[name=credit]').length
 out.textContent=out.lang==='ur'?urNum(total)+' میں سے '+urNum(n)+' نمبر':n+' / '+total+' marks'
}
function report(){
 const count=Object.keys(save.seen).length,gem=save.gems.reduce((a,b)=>a+b,0),r=save.mock
 const rows=subj.slice(0,6).map((s,i)=>{let [v,n]=save.stat[i],miss=Object.keys(save.miss).filter(k=>k.startsWith(i+'.')).length
 return `<tr><td>${s}</td><td>${n?v+' / '+n:'—'}</td><td>${miss?btn(inUrdu(i)?'دوبارہ مشق · '+urNum(miss):'Retry '+miss,'retryMiss('+i+')','compact'):btn(inUrdu(i)?'مشق':'Practise','selectStage('+i+')','compact outline')}</td></tr>`}).join('')
 panel('Cadet Ascent','Progress log',`<div class="stack"><div class="box flex wrap"><b>${icon('badge')} ${completed()} / 7 badges</b><b>${icon('star')} ${gem} / 24 stars</b><b>${count} / 343 seen</b></div>
 ${r?(r.done?btn('Open latest mock report','markMenu(save.mock,true)','primary'):btn('Resume mock test','renderQuiz(true)','primary')):''}
 <div class="actions">${[1,2].map(i=>btn(box3D+assetNames[i]+(save.lab?.[i]!=null?' · '+save.lab[i]+'/3':''),'startLab('+i+')','outline compact')).join('')}</div>
 ${save.run?btn(inUrdu(save.run.items[0].s)?subj[save.run.items[0].s]+' کی مشق جاری رکھیں':'Resume '+subj[save.run.items[0].s]+' round','resumeRun()','main'):''}
 ${careerPanel()}${insights()}<table class="scoretable"><thead><tr><th>Subject</th><th>Correct / tries</th><th>Training</th></tr></thead>${rows}</table><p class="foot">Mission stars and lab results do not affect the mock. Totals include repeat attempts and submitted mocks. Solve a missed question to clear it from your retry list. Stars show your best four-question mission scores.</p>
 <div class="actions">${[0,4,6].map(i=>{let d=save.desk[i];return btn(i===4?(d?.done?'اردو کی تحریر دیکھیں':d?'اردو کی تحریر جاری رکھیں':'اردو کی تحریری مشق'):(d?.done?'Review ':d?'Continue ':'Practise ')+subj[i]+(i===6?'':' writing'),d?.done?'markMenu(save.desk['+i+'],false)':'openDesk('+i+')','outline compact')}).join('')}</div>
 <div class="box"><p class="sub">${localOK?'Saved in this browser on this device. Clearing browser data may remove your progress.':'This browser has disabled saving. Keep this page open.'}</p></div>
 <div class="flex wrap">${btn('Home','home()','primary')}${btn('Reset progress','resetPage()','compact outline')}</div></div>`,'home()','stats')
}
function resetPage(){
 panel('This browser only','Clear your progress?',`<div class="stack"><p>Only this cadet’s progress, written responses and mock test will be cleared. It cannot be undone.</p><div class="actions">${btn('Keep progress','report()','primary')}${btn('Clear everything','clearGame()','warn')}</div></div>`,'report()','flag','narrow')
}
function clearGame(){save=blank();storeGame();home()}


const objective=(s,j)=>({s,j,k:'q',v:0}),question=x=>BANK[x.s][x.j],itemKey=x=>x.s+'.'+x.j
function renderQuiz(mock=false){
 const r=mock?save.mock:save.run
 if(!r||r.done)return home()
 const x=r.items[r.at],s=x.s
 if(mock&&x.k!=='q')return renderOpen(r,x,true)
 layout(x);storeGame()
 const q=question(x),lock=!mock&&!!x.v,ur=s===3||s===4
 const answers=x.order.map((a,j)=>`<button class="choice ${lock?(a===1?'correct':a===x.v?'wrong':''):a===x.v?'on':''}" style="--delay:${j*.045}s" aria-pressed="${a===x.v}" onclick="answer(${mock},${a})" ${lock?'disabled':''}><span class="key">${lock&&a===1?icon('check',18):lock&&x.v===a?icon('close',18):'ABCD'[j]}</span><span ${ur?'lang="ur" class="ur"':''}>${esc(q[a])}</span></button>`).join('')
 const count=r.items.slice(0,r.at).filter(a=>a.s===s&&a.k==='q').length+1,hits=r.items.filter(y=>y.v===1).length
 const label=mock?'Mock test &nbsp; / &nbsp; MCQ '+count+' of 20':'Practice'+' &nbsp; / &nbsp; '+(r.at+1)+' of '+r.items.length
 const bars=r.items.length<9?`<div class="quiznav"><div class="qmarkers" aria-hidden="true">${r.items.map((z,i)=>`<i class="${z.v===1?'good':z.v?'miss':i===r.at?'now':''}"></i>`).join('')}</div><div class="scorechip">${icon('badge',19)}${hits} correct${''}</div></div>`:progressBar(r.at+Number(lock),r.items.length,hits+' correct')
 const tip=lock?(x.v===1?(save.streak>1?'Streak · '+save.streak+' in a row':'Well spotted, cadet.'): 'Saved for more practice.'):'Choose one answer.'
 const nav=mock?mockFooter(r):`<div class="flex navline"><small>${tip}</small>${btn((r.at===r.items.length-1?'Results':'Next')+icon('arrow',17),'nextPractice()','main',lock?'id="forward"':'disabled')}</div>`
 let explanation=lock?solution(x,r.items,r.at):''
 panel(label,subj[s],`<div class="stack quiz ${!mock&&!lock?'fresh':''}" data-mock="${mock}" ${s===3?'lang="ur" dir="rtl"':''}>${mock?mockNav(r,x):bars}<div class="question ${ur?'ur':''}" ${ur?'lang="ur"':''}>${esc(q[0])}</div>${diagram(x)}<div class="answers ${Math.max(...q.slice(1,5).map(a=>a.length))>44?'long':''}">${answers}</div>${explanation}${nav}</div>`,mock?'leaveMock()':'selectStage('+s+')',s,'quizpanel '+(lock?'unlocked':''))
 if(lock){$('forward').focus({preventScroll:true});app.querySelector('.navline').scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})}
}

function recap(s,k){
 let indices=UNITS[s][k][1],n=0,ok=0
 for(let j of indices){let h=save.history[s+'.'+j];if(h?.length){n++;ok+=h[h.length-1]}}
 return {ok,n,total:indices.length}
}
function insights(){
 let all=UNITS.flatMap((arr,i)=>arr.map(([name],k)=>({...recap(i,k),name,i,k})))
 let a=all.filter(u=>u.n>u.ok).sort((a,b)=>(b.n-b.ok)-(a.n-a.ok)||a.ok/a.n-b.ok/b.n)[0]
 if(a&&inUrdu(a.i))return `<div class="box stack islam-body" dir="rtl" lang="ur"><b>مزید مشق · ${subj[a.i]} · ${esc(a.name)}</b><p>${urNum(a.n-a.ok)} سوالات کی دوبارہ مشق کریں۔</p>${btn('دوبارہ مشق کریں','unitDrill('+a.i+','+a.k+',true)','primary')}</div>`
 return !a?'':`<div class="box stack"><div>${tag('Recommended practice')}<h3>${subj[a.i]} · ${esc(a.name)}</h3><p class="sub">${a.n-a.ok===1?'One question still needs practice. Let’s try it again.':(a.n-a.ok)+' questions still need practice. Let’s work through them.'}</p></div>${btn('Review this topic','unitDrill('+a.i+','+a.k+',true)','primary')}</div>`
}
function unitDrill(s,k,miss=false){
 let ids=UNITS[s][k][1].filter(j=>!miss||save.miss[s+'.'+j])
 if(!ids.length)return selectStage(s)
 const items=sampleIDs(s,ids,miss?ids.length:5).map(j=>objective(s,j))
 startRun(s,0,false,items)
}
function sampleIDs(s,ids,n){return shuffle(ids).sort((a,b)=>(save.seen[s+'.'+a]||0)-(save.seen[s+'.'+b]||0)).slice(0,n)}
function pickBank(s,n){
 let groups=UNITS[s]
 let bins=groups.map(([u,ids])=>sampleIDs(s,ids,ids.length)),selected=[]
 while(selected.length<n&&bins.some(a=>a.length)){
 for(let b of shuffle(bins)){if(b.length&&selected.length<n)selected.push(b.shift())}
 }
 return shuffle(selected).map(j=>objective(s,j))
}



let labModel=null,experiment=null
const box3D=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="21" height="21" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="M12 2 22 7 12 12 2 7ZM2 7v10l10 5 10-5V7M12 12v10"/><path d="M7 4.5l10 5"/></svg>`
const assetNames=[null,'Molecule detective','The mountain tent']
function startLab(s=1){
 let dims,qs=[],label,book
 const scale=shuffle([1,2,3])[0]
 if(s===1){
   const atoms=[
    ['H₂O','water','O',2,'H',['HO₂','H₂O₂','OH'],[[-1.05,-.64,0],[1.05,-.64,0]]],
    ['CO₂','carbon dioxide','C',2,'O',['CO','C₂O','C₂O₂'],[[-1.43,0,0],[1.43,0,0]]],
    ['NH₃','ammonia','N',3,'H',['NH₂','N₃H','N₂H₄'],[[-1,-.56,.54],[1,-.56,.54],[0,-.56,-1.2]]],
    ['CH₄','methane','C',4,'H',['C₂H₄','CH₃','C₄H'],[[.76,.76,.76],[.76,-.76,-.76],[-.76,.76,-.76],[-.76,-.76,.76]]]
   ]
   const z=shuffle(range(atoms.length).filter(a=>a!==save.lastMolecule))[0]
   save.lastMolecule=z
   const [formula,name,centre,n,outer,wrong,xyz]=atoms[z],m=shuffle([3,4,5,6])[0]
   dims={formula,centre,n,outer,xyz}
   const names={O:'oxygen',C:'carbon',N:'nitrogen',H:'hydrogen'}
   const descr=`one ${names[centre]} atom and ${n} ${names[outer]} atoms`
   label=''+nick+' finds a sample with a missing label. Rotate the model to inspect every sphere.'
   book=`${centre} = ${names[centre]} · ${outer} = ${names[outer]}`
   qs=[['How many atoms are joined together in this molecule?',n+1,2,n+2,2*n+1,`Count every sphere, including any hidden behind another. There is one ${centre} atom and there are ${n} ${outer} atoms, so the molecule has ${n+1} atoms of two different elements.`],
   ['Which chemical formula matches one molecule?',formula,...wrong,`The model contains ${descr}. A small number after a symbol counts atoms of that element. The formula for ${name} is ${formula}.`],
   [`How many atoms altogether would you count in ${m} of these molecules?`,m*(n+1),m*n,m*(n+1)+1,m*(n+1)-1,`One molecule has 1 + ${n} = ${n+1} atoms. In ${m} molecules there are ${m} × ${n+1} = ${m*(n+1)} atoms. The number of different elements stays the same.`]]
 }else{
   const b=6*scale,h=4*scale,l=shuffle([7,8,9,10])[0]*scale,side=5*scale
   dims={b,h,l,side}
   label=''+nick+'’s team needs fabric for a tent. Turn the model to inspect the ends, seams and floor.'
   book=`Base ${b} m · Height ${h} m · Slopes ${side} m each · Length ${l} m`
   const area=v=>v+' m²',len=v=>v+' m'
   qs=[
    ['How much fabric covers one triangular end, ignoring the opening?',area(b*h/2),area(b*side/2),area(b*h),area(b*l),`Two copies of the triangle make a parallelogram. One end has area ½ × base × perpendicular height = ½ × ${b} × ${h} = ${b*h/2} m². The slope is longer than the height.`],
    ['Tape goes around all three edges of one triangular end. How much tape is needed?',len(b+2*side),len(b+2*h),len(2*side),len(b+h+side),`Follow the three outside edges. The base and both sloping sides give ${b} + ${side} + ${side} = ${b+2*side} m. The height runs inside the triangle.`],
    ['A new flysheet covers both sloping rectangles only. What is their combined area?',area(2*l*side),area(l*side),area(2*l*h),area(l*b),`Each sloping panel is a rectangle ${side} m wide and ${l} m long. Double that area for the two panels. This gives 2 × ${side} × ${l} = ${2*l*side} m².`]
   ]
 }
 experiment={s,dims,label,book,qs,at:0,hits:0}
 panel('3D lab · '+subj[s],assetNames[s],`<div class="labwrap">
 <div class="flex labtabs"><div>${[1,2].map(i=>btn(i===1?'Molecules':'Geometry','startLab('+i+')','compact '+(s===i?'primary':'outline'),s===i?'aria-pressed="true"':'')).join('')}</div>${btn('All practice','training()','compact')}</div>
 <p class="sub">${label}</p>
 <div class="labstage"><canvas id="model" role="img" aria-label="${s===1?'Rotate the model to count labelled atoms':'Rotate a tent with two triangular ends'}"></canvas><span>Drag to rotate</span></div>
 <div class="inspect"><label for="labZoom">Zoom</label><input type="range" id="labZoom" min="75" max="130" step="5" value="100" oninput="zoomLab(this.value)"><output id="zoomText" for="labZoom">100%</output><button class="btn compact outline" onclick="labModel.front()">${s===1?'Front view':'End view'}</button></div><div class="labcontrol">${btn('↶','labModel.turn(-1)','compact outline','aria-label="Turn left"')}${btn('↷','labModel.turn(1)','compact outline','aria-label="Turn right"')}${btn('Reset','resetLab()','compact outline')}${btn(s===1?'Spread atoms':'Lift end panel','toggleLab()','primary compact','id="pullapart"')}</div>
 <div class="labbook">${book}</div><div id="labwork"></div></div>`,'training()',s,'labpanel')
 labModel=s===1?mountMol($('model'),dims):mountTent($('model'),dims)
 labTask()
}
function zoomLab(value){
    labModel.zoom(Number(value)/100)
    $('zoomText').textContent=value+'%'
 }
 function resetLab(){$('labZoom').value=100;zoomLab(100);labModel.reset();$('pullapart').textContent=experiment.s===1?'Spread atoms':'Lift end panel'}
function toggleLab(){let v=labModel.toggle();$('pullapart').textContent=v?'Reassemble':experiment.s===1?'Spread atoms':'Lift end panel'}
function labTask(){
 const r=experiment,q=r.qs[r.at],key='model.'+r.s+'.'+r.at
 const seq=shuffle([2,3,4]),pos=shuffle(range(4).filter(v=>v!==save.lastPos&&v!==save.positions[key]))[0]
 save.positions[key]=save.lastPos=pos;seq.splice(pos,0,1);storeGame();r.order=seq;r.chosen=null
 $('labwork').innerHTML=`<div class="flex">${tag('Step '+(r.at+1)+' / 3')}<span class="scorechip">${r.hits} correct</span></div><p class="labquestion">${q[0]}</p><div class="answers">${seq.map((j,k)=>`<button class="choice" onclick="labChoose(${k})"><span class="key">${'ABCD'[k]}</span>${q[j]}</button>`).join('')}</div><div id="labwhy" role="status"></div>`
}
function labChoose(k){
 const r=experiment,q=r.qs[r.at],v=r.order[k],ok=v===1
 if(r.chosen!==null)return
 r.chosen=v
 if(ok){r.hits++;sfx('win');burst(false)}
 app.querySelectorAll('#labwork .choice').forEach((el,i)=>{el.disabled=true;if(r.order[i]===1)el.classList.add('correct');else if(i===k)el.classList.add('wrong')})
 app.querySelector('#labwork .scorechip').textContent=r.hits+' correct'
 $('labwhy').innerHTML=reactBox(ok?(r.hits===3?'perfect':'correct'):'rethink',ok?'Good observation!':'Take another look',ok?'See how the model explains your answer.':r.s===1?'Spread the atoms and check each label.':'Turn the tent and trace the edges.')+`<div class="feedback ${ok?'':'bad'}"><b>${ok?'Correct':'Look again · '+q[1]}</b><p>${q[5]}</p></div>${btn(r.at===2?'Lab results':'Next step '+icon('arrow',16),'labNext()','main')}`
 app.querySelector('#labwhy button').scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})
}
function labNext(){
 const r=experiment
 if(r.at<2){r.at++;labTask();app.querySelector('.overlay').scrollTop=0;return}
 save.lab??={};save.lab[r.s]=Math.max(r.hits,save.lab[r.s]||0);storeGame()
 $('labwork').innerHTML=scoreMood(r.hits,3)+`<div class="feedback"><b>${r.hits} / 3 · Lab complete</b><p>${r.s===1?'Count symbols for different elements. Count every atom when finding a total.':'For area, look for a perpendicular height. For perimeter, trace the outside edges.'}</p></div><div class="actions">${btn('Another model','startLab('+r.s+')','primary')}${btn('Practise this topic','unitDrill('+r.s+','+(r.s===1?5:10)+')','main')}${btn('Home','home()','outline')}</div>`
 if(r.hits===3)burst()
}
function mountMol(canvas,{centre,n,outer,xyz,formula}){
 const g=canvas.getContext('2d'),atoms=[[centre,0,0,0],...xyz.map(p=>[outer,...p])],col={O:['#ffd8c9','#f35b42','#7f1c30'],H:['#ffffff','#e2f4ff','#7199bc'],C:['#97aaba','#394d60','#071421'],N:['#bae7ff','#3b90f6','#162f77']}
 let zoom=1,W=0,H=0,raf=0,last=0,angle=.35,target=.35,pitch=-.18,up=-.18,spread=0,separate=0,drag=null,auto=!reduce,alive=true
 const a=1/Math.max(...xyz.map(p=>Math.hypot(...p)))
 function draw(ts){
   if(!alive||!canvas.isConnected)return
   const dt=Math.max(.01,Math.min(.08,(ts-last)*.001));last=ts
   let w=canvas.clientWidth,h=canvas.clientHeight,pr=Math.min(devicePixelRatio||1,2)
   if(w!==W||h!==H){W=w;H=h;canvas.width=W*pr;canvas.height=H*pr;g.setTransform(pr,0,0,pr,0,0)}
   if(auto&&!drag)target+=dt*.38
   let f=reduce?1:1-Math.exp(-12*dt)
   angle+=(target-angle)*f;pitch+=(up-pitch)*f;spread+=(separate-spread)*f
   g.clearRect(0,0,W,H)
   const sc=zoom*Math.min(W/(3.65+spread*1.35),H/(3.75+spread*1.25)),c=Math.cos(angle),s=Math.sin(angle),y=Math.cos(pitch),v=Math.sin(pitch)
   const projected=atoms.map(([el,X,Y,Z],i)=>{
     const m=(1+.44*spread)*a,side=(X*c+Z*s)*m,z=(Z*c-X*s)*m,t=Y*m
     const depth=z*y+t*v,p=5.6/(5.6-depth),rr=(el==='H'?.305:i?.39:.47)*p*sc
     return {el,x:W/2+side*p*sc,y:H/2-(t*y-z*v)*p*sc,depth,rr,i}
   })
   function paintAtom({x,y,rr,el}){
     let p=g.createRadialGradient(x-rr*.38,y-rr*.42,0,x-rr*.12,y-rr*.14,rr*1.23)
     col[el].forEach((z,i)=>p.addColorStop([0,.44,1][i],z))
     g.beginPath();g.arc(x,y,rr,0,Math.PI*2);g.fillStyle=p;g.fill();g.strokeStyle='#ffffff73';g.lineWidth=1;g.stroke()
     g.fillStyle=el==='H'?'#193a51':'#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 '+Math.round(rr*.73)+'px Manrope, sans-serif';g.fillText(el,x,y+1)
   }
   function bond(b){
     const a=projected[0],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
     if(d<1)return
     const two=formula==='CO₂'
     g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(dy,dx))
     for(const os of (two?[-4.9,4.9]:[0])){
       let R=two?3.1:4.6;let p=g.createLinearGradient(0,os-R,0,os+R);['#648d9c','#fffde5','#6391a6'].forEach((col,i)=>p.addColorStop([0,.31,1][i],col));g.globalAlpha=1-spread*.5;g.fillStyle=p;g.fillRect(0,os-R,d,2*R)
     }g.restore()
   }
   let back=projected.slice(1).sort((a,b)=>a.depth-b.depth)
   for(let p of back)if(p.depth<0){bond(p);paintAtom(p)}
   for(let p of back)if(p.depth>=0)bond(p)
   paintAtom(projected[0])
   for(let p of back)if(p.depth>=0)paintAtom(p)
   raf=requestAnimationFrame(draw)
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture?.(e.pointerId);auto=false;drag=[e.clientX,e.clientY,target,up]}
 canvas.onpointermove=e=>{if(!drag)return;target=drag[2]+(e.clientX-drag[0])*.018;up=Math.max(-1.45,Math.min(1.45,drag[3]+(e.clientY-drag[1])*.015))}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null}
 raf=requestAnimationFrame(draw)
 return {zoom(n){zoom=n},front(){auto=false;target=Math.round(angle/(2*Math.PI))*Math.PI*2;up=0},turn(d){auto=false;target+=d*.76},reset(){auto=!reduce;target=.35;up=-.18;separate=0},toggle(){separate=1-separate;return !!separate},destroy(){alive=false;cancelAnimationFrame(raf)}}
}



function mountTent(canvas,{b,h,l,side}){
 const g=canvas.getContext('2d'),z=l*3/b,D=36,pi=Math.PI,seq=n=>Array.from({length:n},(_,j)=>j)
 const cap=(n,a,d)=>Math.max(a,Math.min(d,n)),first=.53,initial=.28,gold='#ffdc79',mint='#9bffe2',dark='#0b2733'
 let zoom=1,W=0,H=0,dpr=0,rot=first,pitch=initial,goal=rot,tilt=pitch,open=false,sep=0,drag=null,speed=0,last=0,dead=false,id=0,observer
 const low=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 function resize(){
  let r=canvas.getBoundingClientRect(),ratio=Math.min(3,window.devicePixelRatio||1)
  if(r.width<1||r.height<1)return
  if(W===r.width&&H===r.height&&ratio===dpr)return
  W=r.width;H=r.height;dpr=ratio;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0)
 }
 function shape(points,col,st,w=1){
   g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
   if(col){g.closePath();g.fillStyle=col;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke()}
 }
 function dot([x,y],r,fill){g.beginPath();g.arc(x,y,r,0,pi*2);g.fillStyle=fill;g.fill()}
 function blend([x1,y1],[x2,y2],colors){
  let t=g.createLinearGradient(x1,y1,x2,y2);colors.forEach((col,j)=>t.addColorStop(j/(colors.length-1),col));return t
 }
 function draw(t){
  let c=Math.cos(rot),s=Math.sin(rot),u=Math.sin(pitch),v=Math.cos(pitch),a=z+sep*3.2
  function point([x,y,q]){
   let y0=y-1.8,d=x*s+q*c,r=D/(D-d*v-u*y0)
   return [(x*c-q*s)*r,(u*d-y0*v)*r] 
  }
  const front=(x,y)=>[x-sep*.48,y+.27*sep,a],tri=q=>[[-3,0,q],[0,4,q],[3,0,q]]
  const corners=[...tri(-z),...tri(z),front(-3,0),front(0,4),front(3,0)].map(point)
  let xx=corners.map(m=>m[0]),yy=corners.map(m=>m[1]),L=Math.min(...xx),R=Math.max(...xx),U=Math.min(...yy),B=Math.max(...yy)
  const scale=zoom*Math.min((W-62)/(R-L),(H-65)/(B-U),H/4.5,W*.13)
  const p=pt=>{let [x,y]=point(pt);return [W/2+scale*(x-(L+R)/2),H/2-5+scale*(y-(U+B)/2)]}
  const poly=(ps,...a)=>shape(ps.map(p),...a),line=(from,to,co,sw=1)=>poly([from,to],null,co,sw)
  g.save();g.lineJoin='round';g.lineCap='round'
  g.fillStyle=blend([0,0],[0,H],['#0a2338','#155565','#749992']);g.fillRect(0,0,W,H)
  const halo=g.createRadialGradient(W*.68,H*.31,0,W*.68,H*.35,W*.61)
  halo.addColorStop(0,'#9df2d840');halo.addColorStop(1,'#92e9ef00');g.fillStyle=halo;g.fillRect(0,0,W,H)
  for(let i=0;i<83;i++){let x=((i*331.74)%W+W-rot*10%W)%W,y=(i*i*3.52)%(H*.62);g.globalAlpha=.25+.14*Math.sin(i+t*.0012);dot([x,y],.6+(i%4)*.25,'#ffeab2')}
  g.globalAlpha=1
  for(let row=0;row<3;row++){
   let arr=[[-5,H]];for(let i=-1;i<W/25+2;i++){let x=i*25-rot*4%(25),y=H*(.42+row*.103)+Math.sin(i*.53+row*3)*19+Math.cos(i*8.37+row)*13;arr.push([x,y])}
   arr.push([W+10,H]);shape(arr,['#1b495cb5','#123e50c9','#0d3446db'][row])
  }
  g.fillStyle=blend([0,H*.54],[0,H],['#153e4600','#1a4b48','#092530']);g.fillRect(0,H*.54,W,H*.46)
  for(let j=-10;j<=10;j++){
   line([j,0,-10],[j,0,10],'#acede216');line([-10,0,j],[10,0,j],'#acede216')
  }
  poly([[-3.3,0,z+.25],[3.15,0,z+.22],[4.9,0,-z+1],[3.2,0,-z-.27],[-3.2,0,-z-.27]],'#00182275')
  for(let d=4;d>=0;d--)poly([[-3-d*.13,0,z+d*.13],[3+d*.13,0,z+d*.13],[3+d*.13,0,-z-d*.13],[-3-d*.13,0,-z-d*.13]],'#00142024')
  if(sep>.1)line([-3-.48*sep,0,a],[3-.48*sep,0,a],'#0016206b',6)
  const eye=[s*v*D,1.8+u*D,c*v*D],sg=eye[0]>=0?1:-1
  function pegs(f){
   for(let k of [-1,1]){
     const foot=[4.08*f,0,(z-.32)*k],top=[1.6*f,1.86,(z-.62)*k],pin=[4.18*f,.32,(z-.32)*k]
     line(foot,[4.4*f,0,(z-.18)*k],'#00152280',3)
     line(foot,pin,'#231e23',4);line(foot,pin,'#e3af6f',1.7)
     line(top,pin,'#fbdf9e',1.25);dot(p(top),2,'#f6b449');dot(p(pin),2,'#ffd67c')
   }
  }
  pegs(-sg)
  function roof(f,inside){
    let pt=(j,k)=>[f*3*j,4*(1-j),k*z],corn=[pt(0,-1),pt(0,1),pt(1,1),pt(1,-1)]
    let color=inside?['#061f30','#174152']:f>0?['#7bdec7','#228a87','#0e535d']:['#55b4ac','#106b72','#144557']
    poly(corn,blend(p(pt(0,0)),p(pt(1,0)),color),inside?'#69928a':'#123e4c',1)
    if(inside)return
    for(let j=0;j<6;j++){
     const m=-1+j/3,n=m+1/3
     poly([pt(.05,m),pt(.98,m+.03),pt(.98,n),pt(.72,m+.18)],j%2?'#03282918':'#a8f5dc17')
     line(pt(0,m),pt(1,m),'#08364480',1.5);line(pt(0,m+.016),pt(.95,m+.016),'#c2ffe95e',.8)
    }
    poly([pt(.78,-1),pt(.78,1),pt(.87,1),pt(.87,-1)],'#e79e32')
    poly([pt(.78,-1),pt(.78,1),pt(.815,1),pt(.815,-1)],'#ffdc75')
    for(let k of [-.94,.94])line(pt(0,k),pt(1,k),'#09384e',2)
    poly([pt(.2,-.49),pt(.2,.49),pt(.62,.49),pt(.62,-.49)],'#0c4251','#83c4ad',1.1)
    for(let j=-.39;j<.4;j+=.13)line(pt(.23,j),pt(.61,j),'#79aca8',1)
    for(let j=.3;j<=.56;j+=.11)line(pt(j,-.48),pt(j,.48),'#456e75',1)
    poly([pt(.16,-.54),pt(.16,.54),pt(.22,.54),pt(.22,-.54)],'#fdbe4c',dark,1)
    line(pt(.94,-1),pt(.94,1),'#09253b',4)
    line(pt(1,-1),pt(1,1),gold,2.6)
    for(let k of [-1,1])line(pt(0,k),pt(1,k),'#eca44b',3)
    line(pt(0,1),pt(0,-1),gold,3.5)
  }
  function end(isFront,inside){
   const pt=(i,j)=>isFront?front(i,j):[i,j,-z],aa=pt(-3,0),bb=pt(0,4),cc=pt(3,0)
   poly([aa,bb,cc],blend(p(bb),p(aa),inside?['#143141','#062337']:['#178b87','#0c595f','#07354f']),dark,1.5)
   if(inside)return
   poly([aa,bb,pt(.48,.02)],'#a5efd425')
   poly([pt(-2.42,.11),pt(-.44,2.67),pt(-1.3,.12)],'#fff0bd1f')
   poly([pt(.33,3.11),pt(1.87,.2),pt(2.55,.09)],'#0711272a')
   poly([pt(-1.61,.03),pt(0,2.94),pt(1.61,.03)],'#062337','#dcad62',1.2)
   poly([pt(-1.62,0),pt(-1.2,.7),pt(0,2.92),pt(-.83,.18)],'#67beb0','#a3d6b4',1)
   poly([pt(1.63,.03),pt(.86,.06),pt(.43,1.32),pt(0,2.95)],'#309a92','#d4dd9c',1)
   line(pt(.61,.86),pt(1.2,.86),'#ffb642',2.6)
   line(pt(-.69,.86),pt(-1.2,.86),'#ffb642',2.6)
   if(!isFront)line(pt(0,0),pt(0,4),'#f7eeba',1.6)
  }
  const fv=eye[2]>a,bv=eye[2]<-z
  function frontPanel(){end(true,false)}
  let wings=[-sg,sg].filter(f=>eye[0]*4*f+eye[1]*3>12)
  if(!fv)end(true,true)
  if(!bv)end(false,true)
  for(let f of [-sg,sg])if(!wings.includes(f))roof(f,true)
  poly([[-3,0,-z],[-3,0,z],[3,0,z],[3,0,-z]],'#041b26')
  if(sep>.01){g.setLineDash([4,5]);for(let [x0,y,q] of tri(z))line([x0,y,q],front(x0,y),'#fff3cdac',1.2);g.setLineDash([])}
  for(let f of wings)roof(f,false)
  if(bv)end(false,false)
  if(fv)frontPanel()
  pegs(sg)
  if(fv||bv){
   const pt=(i,j)=>fv?front(i,j):[i,j,-z]
   let abc=[pt(-3,0),pt(0,4),pt(3,0),pt(-3,0)]
   poly(abc,null,'#dd8825',4.1);poly(abc,null,gold,2.3)
   if(!low){g.setLineDash([23,185]);g.lineDashOffset=-(t/15)%208;poly(abc,null,'#ffffdf',3);g.setLineDash([])}
   g.setLineDash([4,4]);line(pt(0,0),pt(0,4),mint,2);g.setLineDash([])
   poly([pt(.43,0),pt(.43,.43),pt(0,.43)],null,mint,1.6)
   for(let pp of abc)dot(p(pp),3.1,'#fff6d4')
  }
  const used=[]
  function label(anchor,num,dx,dy,color){
   let [ax,ay]=p(anchor),text=num+' m',size=cap(12+(W-300)*.007,12,15)
   g.font='800 '+size+'px Manrope,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle'
   let w=Math.ceil(g.measureText(text).width)+14,h=size+9
   let cx0=cap(ax+dx,w/2+4,W-w/2-4),cy0=cap(ay+dy,h/2+3,H-h/2-4),cx=cx0,cy=cy0
   let best=1e7
   for(let dv of [0,-h-4,h+4,-h*2-8,h*2+8])for(let du of [0,-w-4,w+4]){
    let y0=cy0+dv,x0=cx0+du
    if(y0<h/2+2||y0>H-h/2-3||x0<w/2+2||x0>W-w/2-2||used.some(o=>Math.abs(o[0]-x0)<(o[2]+w)/2+5&&Math.abs(o[1]-y0)<h+4))continue
    let score=du*du+dv*dv
    if(score<best){best=score;cx=x0;cy=y0}
   }
   used.push([cx,cy,w]);shape([[ax,ay],[cx,cy]],null,color,1.35);dot([ax,ay],2.2,color)
   let x0=cx-w/2,y0=cy-h/2
   g.beginPath()
   if(g.roundRect)g.roundRect(x0,y0,w,h,7);else g.rect(x0,y0,w,h)
   g.fillStyle=dark;g.fill();g.lineWidth=1.1;g.strokeStyle=color;g.stroke()
   g.fillStyle=color;g.fillText(text,cx,cy+.4)
  }
  const face=fv?front:(i,j)=>[i,j,bv?-z:z],dSign=c>=0?1:-1
  if(fv||bv){
   label(face(0,0),b,0,21,gold)
   label(face(0,1.97),h,0,0,mint)
   label(face(-sg*1.5,2),side,-sg*dSign*29,-11,gold)
  }
  if(Math.abs(s)>.15)label([sg*3,0,0],l,sg*dSign*6,22,gold)
  g.restore()
 }


 const priorTouch=canvas.style?.touchAction,priorCursor=canvas.style?.cursor
 if(canvas.style){canvas.style.touchAction='none';canvas.style.cursor='grab'}
 function move(e){
  if(!drag||drag.id!==e.pointerId)return
  const k=(drag.x-e.clientX)*4.15/Math.max(W,220),dt=Math.max(8,e.timeStamp-drag.t)
  goal+=k;tilt=cap(tilt+(e.clientY-drag.y)*.004,.1,.67);speed=low?0:cap(k/dt,-.005,.005)
  drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp
 }
 function down(e){
  if(drag||e.button>0)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};speed=0;canvas.setPointerCapture?.(e.pointerId)
  if(canvas.style)canvas.style.cursor='grabbing'
 }
 function up(e){
  if(!drag||e.pointerId!==drag.id)return
  if(e.timeStamp-drag.t>100)speed=0
  drag=null;if(canvas.style)canvas.style.cursor='grab'
 }
 const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up}
 for(let [k,f] of Object.entries(events))canvas.addEventListener?.(k,f)
 function destroy(){
  if(dead)return
  dead=true;cancelAnimationFrame(id);observer?.disconnect()
  for(let [k,f] of Object.entries(events))canvas.removeEventListener?.(k,f)
  if(canvas.style){canvas.style.touchAction=priorTouch;canvas.style.cursor=priorCursor}
 }
 function frame(t){
  if(dead)return
  if(canvas.isConnected===false){destroy();return}
  id=requestAnimationFrame(frame)
  if(t-last<24&&!drag)return
  const dt=Math.min(68,t-last||16);last=t
  if(!observer)resize()
  if(!W||!H)return
  if(!drag){goal+=speed*dt;speed*=Math.exp(-dt*.006)}
  const ease=low?1:1-Math.exp(-dt*(drag?.04:.014))
  rot+=(goal-rot)*ease;pitch+=(tilt-pitch)*ease;sep+=(Number(open)-sep)*ease
  draw(t)
 }
 function reset(){open=false;goal=first+Math.round((rot-first)/(2*pi))*2*pi;tilt=initial;speed=0}
 if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(canvas)}
 resize();if(W&&H)draw(0);id=requestAnimationFrame(frame)
 return {zoom(n){zoom=n},front(){speed=0;goal=Math.round(rot/(2*pi))*2*pi;tilt=0;open=false;$('pullapart').textContent='Lift end panel'},turn(direction){speed=0;goal+=Number(direction)*pi/6},toggle(){open=!open;if(open){let q=open;reset();open=q}return open},reset,destroy}
}


// Grade VII questions use their zero-based bank index.
function mathsDiagram(j) {
 const ink='#173e54',sea='#087765',blue='#245c9f',rust='#b34517',mint='#c8ece4',ice='#d5e8fa',sand='#ffe4ad',faint='#a6c9d4'
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const path=(d,c=ink,w=2,f='none',more='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${more}/>`
 const thin=(d,c=ink)=>path(d,c,1.5,'none','stroke-dasharray="5 4"')
 const circle=(x,y,r=4,f=sea,c='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="2"/>`
 const text=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`
 const trace=(d,c=rust)=>path(d,c,3,'none','pathLength="100" class="md7trace"')
 const axes=(x,y,sz=16)=>path(many(11,i=>'M'+(x+(i-5)*sz)+' 6V112')+many(7,i=>'M'+(x-5*sz)+' '+(y+(i-3)*sz)+'h'+10*sz),faint,.8)
  +path(`M${x} 112V5l-4 6m4-6 4 6M${x-5*sz} ${y}h${10*sz}l-6 -4m6 4 -6 4`,ink,1.5)+text(x+5*sz+11,y+5,'x')+text(x+12,14,'y')+text(x-9,y+15,'0')
 let a='',b='',name='',desc=''
 switch(j){
 case 1:
  desc='Number line from negative two thirds to one sixth, with an unknown midpoint.'
  a=path('M12 55H288l-7-5m7 5-7 5M12 55l7-5m-7 5 7 5')+path(many(6,i=>'M'+(45+42*i)+' 49v12'),ink,1.5)
   +circle(45,55,5,blue)+circle(255,55,5,blue)+text(45,35,'−2/3')+text(255,35,'1/6')+text(213,80,'0')
   +text(150,97,'?')+thin('M150 85V57')+circle(150,55,4,rust)
  b=trace('M45 55H150M255 55H150');name='Compare the two halves';break
 case 6:
  desc='A square of 196 tiles with an extra row of tiles around all four edges.'
  a=path('M28 11h96v96H28Z',rust,1.5,sand)+path('M34 17h84v84H34Z',sea,1.5,mint)
   +path(many(15,i=>'M'+(34+6*i)+' 11v96M28 '+(17+6*i)+'h96'),ink,.5)
   +path('M93 48l47-15h23',sea,1.5)+text(216,37,'196 tiles',sea)
   +path('M121 78l24 8h18',rust,1.5)+text(221,91,'New border',rust)
  b=trace('M31 14h90v90H31Z');name='Trace the border';break
 case 22:
  desc='Venn diagram of 40 pupils. Cricket includes 24, hockey includes 21 and five are outside both circles.'
  a=path('M6 23H294V113H6Z',ink,1.5,'#fff')+text(258,16,'40 pupils')
   +circle(89,68,38,mint,sea)+circle(138,68,38,ice,blue)
   +path('M113.5 38.95A38 38 0 0 1 113.5 97.05A38 38 0 0 1 113.5 38.95Z',ink,1.4,sand)
   +text(70,16,'Cricket 24',sea)+text(159,16,'Hockey 21',blue)+text(77,73,'?',rust)+path('M70 20V42',sea,1.4)+path('M159 20V42',blue,1.4)
   +text(232,63,'Neither')+text(232,81,'5')
  b=trace('M113.5 38.95A38 38 0 0 1 113.5 97.05A38 38 0 0 1 113.5 38.95Z');name='Trace the overlap';break
 case 34:
  desc='A coordinate grid with P at (−4, 2) and its image at (1, −1).'
  a=axes(154,56)+circle(90,24,4,blue)+text(49,28,'P (−4, 2)',blue)+circle(170,72,4,sea)+text(215,88,'P′ (1, −1)',sea)
  b=trace('M90 24H170V72')+trace('M165 65l5 7 5-7');name='Trace the shift';break
 case 38:
  desc='Triangle on a grid. Its apex moves straight down from (2, 4) to (2, 0).'
  a=path(many(8,i=>'M'+(74+i*19)+' 9v103')+many(6,i=>'M74 '+(12+i*19)+'h133'),faint,.9)
   +path('M93 111V7M74 88H207',ink,1.5)+path('M93 50L131 12L169 50Z',sea,2,mint)
   +circle(131,12)+circle(131,88,4,rust)+text(176,17,'(2, 4)')+text(60,55,'(0, 2)')+text(206,55,'(4, 2)')+text(151,106,'(2, 0)',rust)
  b=trace('M131 12V88l-5-8m5 8 5-8');name='Move the top vertex';break
 case 43:
  desc='The two given points on a Cartesian grid.'
  a=path(many(9,i=>'M'+(80+16*i)+' 5v107')+many(7,i=>'M80 '+(12+16*i)+'h128'),faint,.8)
   +path('M160 113V5l-4 6m4-6 4 6M80 76H208l-6 4m6-4-6-4',ink,1.5)+text(220,80,'x')+text(174,15,'y')+text(150,91,'0')
   +circle(112,12,4,blue)+circle(112,108,4,blue)+text(61,17,'(−3, 4)',blue)+text(57,112,'(−3, −2)',blue)
  b=trace('M112 12V108');name='Join the points';break
 case 44:
  desc='Trapezium ABCD, with AB parallel to CD. The unknown angle is at D.'
  a=path('M48 95H224L246 23H77Z',sea,2,mint)+path('M136 90l6 5-6 5M153 18l6 5-6 5')
   +path('M56 76Q67 80 68 95M202 95Q203 70 230 75M69 42Q90 50 97 23',ink,1.4)
   +text(36,107,'A')+text(235,108,'B')+text(258,22,'C')+text(65,21,'D')
   +text(81,79,'68°')+text(194,76,'107°')+text(102,55,'?',rust)
  b=trace('M48 95L77 23');name='Trace side AD';break
 case 45:
  desc='Triangle ABC with BC extended to D and a 124 degree exterior angle at C.'
  a=path('M68 92L86.47 12L140.43 92Z',sea,2,mint)+path('M140.43 92H250',sea)
   +path('M80.85 36.36A25 25 0 0 0 100.45 32.73M92 92A24 24 0 0 0 73.4 68.62M127 72.1A24 24 0 0 1 164.43 92',ink,1.4)
   +text(70,16,'A')+text(61,110,'B')+text(140,110,'C')+text(252,110,'D')+text(96,51,'47°')+text(90,71,'?',rust)+text(169,59,'124°')
  b=trace('M68 92H250');name='Trace the straight line';break
 case 48:
  desc='Six identical blades evenly spaced about the centre.'
  a=many(6,i=>`<g transform="rotate(${60*i} 150 59)">`+path('M150 59Q129 43 137 15Q148 1 159 12Q166 23 150 59Z',sea,1.5,mint)+'</g>')+circle(150,59,7,sand,ink)
  b=trace('M150 59Q129 43 137 15Q148 1 159 12Q166 23 150 59Z');name='Trace one blade';break
 case 49:
  desc='Circular badge with a chord and a smaller shaded region above it.'
  a=circle(116,59,49,ice,blue)+path('M71.28 39A49 49 0 0 1 160.72 39Z',sea,2,sand)
   +circle(116,59,3,ink)+path('M138 27L187 21H196',rust,1.5)+text(241,26,'Region ?',rust)
   +path('M159 39L191 75H200',ink,1.5)+text(236,80,'Chord')
  b=trace('M71.28 39A49 49 0 0 1 160.72 39Z');name='Trace the boundary';break
 case 53:
  desc='A perpendicular through A meets C. The length from A to B is 8 cm and from B to C is 10 cm.'
  a=path('M78 7V94H190',sea)+path('M78 83H89V94',ink,1.5)+thin('M78 10L190 94',blue)
   +text(62,98,'A')+text(205,99,'B')+text(62,15,'C')+text(134,111,'8 cm')+text(160,42,'10 cm',blue)
  b=trace('M78 10L190 94');name='Trace the given length';break
 case 55:
  desc='A 2 metre path surrounds all four sides of a 15 metre by 8 metre garden.'
  a=path('M74 11h152v96H74Z',rust,1.8,sand)+path('M90 27h120v64H90Z',sea,2,mint)
   +text(150,47,'15 m',sea)+text(115,68,'8 m',sea)+path('M210 58H226M210 52v12M226 52v12',rust,1.6)
   +path('M226 58h17',rust,1.4)+text(264,63,'2 m',rust)
  b=trace('M74 11h152v96H74Z');name='Trace the outer edge';break
 case 56:
  desc='Triangular tent, 4 metres across, 3 metres high and 5 metres long.'
  a=path('M85 36L197 10L245 82L133 108Z',blue,2,ice)+path('M37 108L85 36L133 108Z',sea,2,mint)
   +thin('M85 36V108')+path('M85 98h10v10',ink,1.5)+text(101,86,'3 m')
   +text(18,87,'4 m')+path('M21 92v16H43',ink,1.4)+text(185,112,'5 m',blue)
  b=trace('M37 108L85 36L133 108Z');name='Trace the end face';break
 case 60:
  desc='Pie chart of 240 votes. Eagle has 135 degrees and glider 105 degrees. The remaining sector is unlabelled.'
  a=path('M147 59V9A50 50 0 0 1 182.36 94.36Z',ink,1.5,mint)
   +path('M147 59L182.36 94.36A50 50 0 0 1 103.7 84Z',ink,1.5,ice)
   +path('M147 59L103.7 84A50 50 0 0 1 147 9Z',ink,1.5,sand)
   +text(174,54,'135°',sea)+text(142,94,'105°',blue)+text(123,48,'?',rust)
   +text(250,35,'Eagle',sea)+path('M193 34L226 30',sea,1.5)
   +text(252,89,'Glider',blue)+path('M177 98L224 85',blue,1.5)
   +text(46,43,'Third',rust)+path('M72 38L100 41',rust,1.5)
  b=trace('M147 9A50 50 0 1 1 103.7 84');name='Trace the known sectors';break
 case 63:
  desc='Histogram of jump lengths, with frequencies 4, 7 and 5 in successive 10 cm intervals.'
  a=path(many(8,i=>'M61 '+(90-i*10)+'H241'),faint,.8)
   +path('M61 90V50H121V90Z',sea,1.5,mint)+path('M121 90V20H181V90Z',sea,1.5,mint)+path('M181 90V40H241V90Z',sea,1.5,mint)
   +path('M61 10V90H250',ink,1.6)+many(4,i=>text(61+i*60,108,20+i*10))
   +text(268,108,'cm')+text(91,71,'4')+text(151,42,'7')+text(211,61,'5')
   +'<g transform="translate(24 51) rotate(-90)">'+text(0,0,'Jumps')+'</g>'+many(4,i=>text(49,95-20*i,2*i))
  b=trace('M121 91H241');name='Trace the interval';break
 default:return ''
 }
 return `<label class="md7panel"><style>
 .md7panel{position:relative;display:grid;justify-items:center;gap:3px;direction:ltr;width:100%;padding:4px 0 6px;background:#eff8f8;border-radius:15px;cursor:pointer;touch-action:manipulation}
 .md7panel svg{display:block;width:100%;max-width:330px;height:auto;font:700 13px Arial,sans-serif;stroke-linejoin:round;stroke-linecap:round;text-anchor:middle}
 .md7panel input{position:absolute;opacity:0;width:1px;height:1px}
 .md7panel:focus-within{outline:3px solid #ef9823}
 .md7panel span{font:700 12px/17px Arial,sans-serif;color:#fff;background:#16665e;padding:4px 14px;border-radius:18px}
 .md7panel input:checked~span{font-size:0;background:#385165}
 .md7panel input:checked~span:after{content:"↺ Reset";font-size:12px}
 .md7trace{opacity:0}
 .md7panel input:checked~svg .md7trace{opacity:1;stroke-dasharray:100;animation:md7show 1.5s ease both}
 @keyframes md7show{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
 @media(prefers-reduced-motion:reduce){.md7panel input:checked~svg .md7trace{animation:none}}
 </style><input type="checkbox" aria-label="${name}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 118" role="img" aria-label="${desc}">${a+b}</svg><span>▶ ${name}</span></label>`
}

function sciDiagram(j) {
  const ink='#173a55',blue='#226bb3',teal='#087869',gold='#f9c755',red='#bd432d',light='#d4edf9',grid='#9bbccc',mint='#dbf4de';
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,c=ink,w=2,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" pathLength="100"/>';
  const dot=(x,y,r,f,c='none',w=1.6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const rect=(x,y,w,h,f,c=ink,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="1.6"/>';
  const text=(x,y,t,c=ink,s=14)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+s+'" text-anchor="middle">'+t+'</text>';
  const dash=(d)=>'<g stroke-dasharray="3 4">'+path(d,grid,1.5)+'</g>';
  const arrow=(x,y,z,c=ink,w=2.5)=>path('M'+x+' '+y+'H'+z+'m'+(z<x?7:-7)+' -5L'+z+' '+y+'l'+(z<x?7:-7)+' 5',c,w);
  const trace=(d,c=red)=>'<g class="sd7trace">'+path(d,c,3.5)+'</g>';
  const spot=(d)=>'<g class="sd7spot">'+d+'</g>';
  let a='',b='',title='',action='';
  switch(j){
    case 0: {
      title='The cut face of the celery stalk shows red dots around its edge.'; action='Trace the dye';
      a=path('M33 62H113V96Q113 103 106 103H40Q33 103 33 96Z','none',0,'#f5b8ae')+
        path('M33 43V96Q33 103 40 103H106Q113 103 113 96V43M28 43H38M108 43H118')+
        path('M65 92L62 28H85L81 92Z',teal,2,'#b7e3a6')+
        path('M73 30Q34 36 38 10Q58 6 73 30Q80 4 106 9Q104 30 73 30',teal,2,'#77cc87')+
        path('M65 92L64 48M81 92L83 48',red,2)+path('M51 46H94',ink,1.8)+
        arrow(121,46,183,teal)+text(151,34,'Cut')+text(165,92,'Red water',red,13)+
        path('M126 88H118L104 79',red,1.4)+dot(249,53,42,mint,teal,3)+dot(249,53,23,'#f3ffe4');
      const spots=many(10,i=>dot(249+32*Math.cos(i*Math.PI/5),53+32*Math.sin(i*Math.PI/5),3.4,red));
      a+=spots; b=trace('M70 92L68 46M76 92L78 46')+spot(dot(249,53,32,'none',red,2.5));break;
    }
    case 9: {
      title='Blood moves from the body through the right heart, an unknown organ, the left heart and back to the body.'; action='Follow the journey';
      a=rect(6,33,55,35,light)+text(34,55,'Body')+rect(86,23,68,55,mint)+text(120,45,'Right')+text(120,62,'heart')+
        dot(189,50,19,'#ffe4a0',ink)+text(189,57,'?',ink,22)+rect(226,23,65,55,mint)+text(258,45,'Left')+text(258,62,'heart')+
        arrow(61,50,81)+arrow(154,50,167)+arrow(208,50,222)+path('M291 50H310V96H34V69M29 76L34 69L39 76');
      b=trace('M61 50H85M154 50H169M209 50H225M291 50H310V96H34V69');break;
    }
    case 19: {
      title='Tube A has dry air, B contains boiled water below oil, and C contains water and air.'; action='Compare the liquids';
      a=many(3,i=>{
        let t='<g transform="translate('+(53+107*i)+' 0)">'+text(0,14,'ABC'[i]);
        if(i)t+=path('M-18 '+(i===1?32:55)+'H18V68Q18 85 0 85Q-18 85 -18 68Z','none',0,light);
        if(i===1)t+=rect(-18,26,36,10,gold,'#c28811',1);
        if(!i)t+=rect(-22,20,44,7,'#c89868',ink,2);
        return t+path('M-24 24H-19V68Q-19 85 0 85Q19 85 19 68V24H24')+
          path('M-10 45L1 42L2 46L-2 47L7 77L-6 48L-9 49Z',ink,1.3,'#7393a3')+
          text(0,103,['Dry air','Water + oil','Air + water'][i],ink,13)+'</g>';
      });
      b=spot(path('M143 31H177','#bb7604',3)+path('M250 55H284',blue,3));break;
    }
    case 26: {
      title='Three shells with 2, 8 and 3 electrons, in order from the inside.'; action='Highlight electrons';
      a=dot(127,55,9,gold,ink)+text(127,59,'+',ink,14);
      [2,8,3].forEach((n,i)=>{
        const r=[18,32,48][i];
        a+=dot(127,55,r,'none',grid,1.8);
        const dots=many(n,k=>dot(127+r*Math.cos(2*Math.PI*k/n),55+r*Math.sin(2*Math.PI*k/n),4.2,blue));
        a+=dots; b+=spot(many(n,k=>dot(127+r*Math.cos(2*Math.PI*k/n),55+r*Math.sin(2*Math.PI*k/n),4.8,red)));
      });
      a+=path('M112 65L74 70',ink,1.2)+text(47,75,'Inner',ink,13)+
        dot(208,37,4.2,blue)+text(255,42,'Electron')+dot(208,70,8,gold,ink)+text(255,75,'Nucleus'); break;
    }
    case 32: {
      title='Two hydrogen shells overlap. A dot and a cross show the shared electrons.'; action='Find the overlap';
      a=dot(125,48,44,light,blue,2)+dot(195,48,44,'none',teal,2)+text(119,55,'H',blue,20)+text(201,55,'H',teal,20)+
        dot(160,40,3.5,blue)+path('M157 53L163 59M157 59L163 53',teal,2.4)+text(160,108,'Hydrogen molecule',ink,13);
      b=trace('M160 21A44 44 0 0 1 160 75A44 44 0 0 1 160 21');break;
    }
    case 43: {
      title='Distance against time. The line passes through 0 seconds and 0 metres, 4 and 12, 7 and 12, then 9 and 20.'; action='Trace the graph';
      const line='M50 86L158 44H239L293 16';
      a=dash('M50 44H239V86M158 44V86M50 16H293V86')+path('M50 7V86H308')+path(line,teal,3)+
       text(35,21,'20')+text(35,49,'12')+text(37,97,'0')+text(158,104,'4')+text(239,104,'7')+text(293,104,'9')+
       text(102,104,'Time (s)',ink,12)+'<g transform="translate(13 51) rotate(-90)">'+text(0,0,'Distance (m)',ink,12)+'</g>'+
       dot(50,86,4,teal)+dot(158,44,4,teal)+dot(239,44,4,teal)+dot(293,16,4,teal);
      b=trace(line); break;
    }
    case 44: {
      title='A sledge has a 7 newton force to the left and an 18 newton force to the right.'; action='Compare the arrows';
      a=path('M12 81H308',grid,2)+path('M73 75H169Q184 75 186 65M95 68V75M152 68V75',ink,4)+
        rect(80,54,90,13,'#e89a51')+rect(92,30,66,25,gold)+path('M106 30V54M143 30V54',ink,2.5)+
        arrow(80,61,31,blue,3)+arrow(170,61,296,teal,3)+text(53,46,'7 N',blue)+text(233,46,'18 N',teal);
      b=trace('M80 61H31M170 61H296');break;
    }
    case 49: {
      title='Equal time spans and amplitudes. Sound P has two cycles. Sound Q has four.'; action='Trace both sounds';
      a=text(19,32,'P',ink,16)+text(19,76,'Q',ink,16)+dash('M37 7V90M293 7V90');
      [2,4].forEach((n,i)=>{
        const y=27+44*i, k=256/n;
        let curve='M37 '+y+many(n,()=>('q'+k/4+' -32 '+k/2+' 0t'+k/2+' 0'));
        a+=path('M37 '+y+'H293',grid,1.5)+path(curve,i?teal:blue,2.6);
        b+=trace(curve);
      });
      a+=text(165,106,'Same time interval',ink,13);break;
    }
    case 50: {
      title='Adjacent crests of a rope are above the 2 cm and 8 cm marks.'; action='Mark the crests';
      const wave='M40 51q36 -49 72 0t72 0t72 0q13 18 26 21';
      a=path('M22 51H296',grid,1.5)+dash('M76 26.5V86M220 26.5V86')+path(wave,teal,3)+
      path('M28 86H292'+many(12,i=>'M'+(28+i*24)+' 86v-5'),ink,1.6)+
      text(76,104,'2 cm')+text(220,104,'8 cm')+dot(76,26.5,4,blue)+dot(220,26.5,4,blue);
      b=spot(dot(76,26.5,8,'none',red,2.5)+dot(220,26.5,8,'none',red,2.5));break;
    }
    case 55: {
      title='Steel spans of a bridge with a narrow gap between free ends.'; action='Trace sunlight';
      a=dot(55,23,13,gold,'#be7d18')+text(160,22,'Gap')+path('M160 28V47M156 41L160 47L164 41')+
        rect(38,65,25,36,'#a6c5d9')+rect(257,65,25,36,'#a6c5d9')+
        rect(12,54,137,15,light,ink,2)+rect(171,54,137,15,light,ink,2)+
        path('M12 84H149L129 69L110 84L91 69L72 84L53 69M171 84H308M171 84L190 69L209 84L228 69L247 84L266 69',teal,2);
      b=trace('M44 34L26 51M58 40L71 51M72 33L115 51M74 23L213 51','#c5770d');break;
    }
    case 60: {
      title='Water drops fall from a pipe beside three plants onto the soil near their roots.'; action='Follow the drops';
      a=rect(12,73,296,32,'#f5d8ac','#b58652',4)+many(3,i=>'<g transform="translate('+(64+96*i)+' 0)">'+
        path('M0 40V73M0 54Q-21 54 -20 37Q-2 36 0 54M0 62Q21 62 22 44Q2 43 0 62',teal,2,'#83d894')+
        path('M0 73V97M0 79L-12 89M0 84L14 94M0 90L-5 98','#93532b',2)+'</g>')+
        rect(12,10,296,13,light,blue,4)+many(3,i=>rect(31+i*96,23,10,7,light,blue,2)+dot(36+i*96,41,3.5,blue)+dot(36+i*96,59,3.5,blue));
      b=trace('M18 16H303',blue)+many(3,i=>'<g class="sd7drop">'+dot(36+i*96,34,4,blue)+'</g>');break;
    }
    case 69: {
      title='Sunlight travels to the right. The north end of Earth’s axis leans towards the Sun.'; action='Trace the sunlight';
      const rays='M79 36H201M79 56H195M79 76H201';
      a=dot(42,55,30,gold,'#d18818')+text(42,60,'Sun')+path(rays,'#e3a338',2)+
        arrow(193,36,201,'#bc7518')+arrow(187,56,195,'#bc7518')+arrow(193,76,201,'#bc7518')+
        dot(250,55,38,'#a8def9',ink)+path('M250 17A38 38 0 0 1 250 93Z','none',0,'#5d8db9')+
        '<g transform="rotate(-23.5 250 55)">'+path('M250 6V104',ink,1.9)+path('M212 55H288',ink,1.5)+'</g>'+
        text(215,15,'N')+text(285,104,'S');
      b=trace(rays,'#c86a0f');break;
    }
    default:return '';
  }
  return '<div class="sd7"><style>'+
    '.sd7{margin:.5rem auto;max-width:400px;border:1px solid #b8d9e4;border-radius:17px;background:#f5fcff;color:#173a55;padding:5px 8px 7px;line-height:1.15;text-align:center;box-sizing:border-box;box-shadow:inset 0 -3px 0 #dfedf4}'+
    '.sd7>label{display:flex;flex-direction:column;cursor:pointer;align-items:center;position:relative;font:700 13px/1.2 system-ui,sans-serif}'+
    '.sd7 .sd7toggle{position:absolute;width:1px;height:1px;opacity:0;bottom:12px;margin:0;padding:0}'+
    '.sd7 .sd7toggle:focus-visible~span{outline:3px solid #1c61a5;outline-offset:2px}'+
    '.sd7 label>span{border-radius:99px;padding:5px 11px;background:#dceef7;color:#16527b;display:inline-flex;align-items:center;gap:5px}'+
    '.sd7 label>span:before{content:"▷";font-size:13px}'+
    '.sd7 .sd7toggle:checked~span{background:#0e596d;color:#fff}.sd7 .sd7toggle:checked~span:before{content:"Ⅱ"}'+
    '.sd7 svg{display:block;width:100%;height:auto;max-width:360px;margin:0 auto 4px;font-family:system-ui,sans-serif;font-weight:700}'+
    '.sd7 .sd7motion{display:none}.sd7 .sd7toggle:checked~svg .sd7motion{display:inline}'+
    '@media(prefers-reduced-motion:no-preference){.sd7 .sd7trace path{stroke-dasharray:100 100;animation:sd7draw 3.8s ease-in-out infinite}.sd7 .sd7spot{animation:sd7pulse 2s ease-in-out infinite}.sd7 .sd7drop{animation:sd7fall 1.7s ease-in infinite}}'+
    '@keyframes sd7draw{0%{stroke-dashoffset:100}68%,88%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}'+
    '@keyframes sd7pulse{0%,100%{opacity:.2}50%{opacity:1}}@keyframes sd7fall{0%{transform:translateY(0)}90%{transform:translateY(35px);opacity:1}100%{transform:translateY(40px);opacity:0}}'+
    '</style><label><input class="sd7toggle" type="checkbox" aria-label="'+action+'"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" role="img" aria-label="'+title+'" font-family="sans-serif" font-weight="700" stroke-linecap="round" stroke-linejoin="round">'+a+'<g class="sd7motion">'+b+'</g></svg><span>'+action+'</span></label></div>';
}

const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches
let runner=null,active=null,gateMode='',fireFrame=0
function diagram(x){return x.s===1?sciDiagram(x.j):x.s===2?mathsDiagram(x.j):''}
function sfx(i){if(!audio)return;const e=$(i);e.volume=i==='pop'?.45:.34;e.currentTime=0;e.play()?.catch(()=>{})}
function syncMusic(){
 const breeze=$('breeze')
 if(breeze){breeze.volume=.32
 if(audio&&!document.hidden&&mode==='course'&&gateMode==='')breeze.play()?.catch(()=>{})
 else breeze.pause()}

 const e=$('theme');e.volume=.13
 if(audio&&!document.hidden&&((mode==='course'&&gateMode===''&&cur!==3)))e.play()?.catch(()=>{})
 else e.pause()
}
function soundBtn(ur=false){return '<span id="audioTool">'+tool(audio?'sound':'mute',ur?(audio?'آواز بند کریں':'آواز چلائیں'):audio?'Turn sound off':'Turn sound on','toggleSound()')+'</span>'}
function toggleSound(){audio=!audio;$('audioTool').outerHTML=soundBtn(mode==='course'&&!timed&&!active?.mixed&&inUrdu(active?.s));syncMusic();if(audio)sfx('pop')}
function screen(k,html){
 if(runner){runner.destroy();runner=null}if(typeof paradeView!=='undefined'&&paradeView)endParade();if(typeof fxHandle!=='undefined'&&fxHandle)cancelAnimationFrame(fxHandle);if(typeof ambient!=='undefined')ambient=null;
 if(labModel){labModel.destroy();labModel=null}
 gateMode='';mode=k;document.body.dataset.mode=k;app.innerHTML=html
 app.querySelector('[data-focus]')?.focus({preventScroll:true})
 syncMusic()
}
function burst(big=true){
 if(reduce)return
 const el=$('fx'),c=el.getContext('2d'),w=el.width=innerWidth,h=el.height=innerHeight
 cancelAnimationFrame(fireFrame)
 let rnd=Math.random,start=performance.now(),ps=range(big?116:38).map(i=>[rnd()*w,(big?.88:.58)*h+rnd()*30,(rnd()-.5)*440,(-.62-rnd()*.57)*Math.min(h,850)*(big?1.3:.65),rnd()*6,['#ffbd24','#ff5867','#6ad2ff','#51ecb1','#9d6bf0'][i%5]])
 function step(t){
  c.clearRect(0,0,w,h);let a=(t-start)/1000;if(a>2)return
  for(let [x,y,v,u,r,col] of ps){c.save();c.translate(x+v*a,y+u*a+(big?695:600)*a*a);c.rotate(r+a*8);c.globalAlpha=Math.min(1,2-a);c.fillStyle=col;c.fillRect(-4,-5,8,9*Math.sin(12*a+r));c.restore()}
  fireFrame=requestAnimationFrame(step)
 }
 fireFrame=requestAnimationFrame(step)
}
const star=(v=20)=>'<span class="starg">'+icon('star',v)+'</span>'
function training(){
 panel('Class VII skills / Class VIII entry','Chapter practice',`<div class="stack">${save.run?btn(inUrdu(save.run.items[0].s)?subj[save.run.items[0].s]+' کی مشق جاری رکھیں':'Resume '+subj[save.run.items[0].s]+' round','resumeRun()','main'):''}<p class="sub">Choose a topic for a training run or work through questions at your own pace.</p><div class="subjectmenu">${subj.map((v,i)=>`<button style="--stamp:${colours[i]}" onclick="${i===6?'openDesk(6)':'selectStage('+i+')'}">${dot(i)}<span ${inUrdu(i)?'lang="ur" dir="rtl"':''}>${v}<small>${i===4?'۵ ابواب · ۶۰ معروضی سوالات':i===3?'۷ ابواب · ۴۹ معروضی سوالات':i===6?'4 spoken prompts':UNITS[i].length+' topics · '+BANK[i].length+' MCQs'}</small></span>${icon('arrow',17)}</button>`).join('')}<button style="--stamp:#117ab3" onclick="startLab(1)"><span class="dot">${box3D}</span><span>3D lab<small>Molecules & geometry</small></span>${icon('arrow',17)}</button></div>${insights()}${btn('Syllabus & sources','guideBook()','outline')}</div>`,'home()',0)
}
function selectStage(s){
 if(s===6)return openDesk(s)
 const lang=s===0||s===4,n=Object.keys(save.miss).filter(v=>v.startsWith(s+'.')).length
 panel('Practice / '+BANK[s].length+' questions',subj[s],`<div class="stack"><div class="actions">${btn('Mixed 20','startRun('+s+',20)','primary')}${lang?btn('Writing + '+(s===4?'idioms':'proverbs'),'openDesk('+s+')','main'):s===1||s===2?btn(box3D+'3D lab','startLab('+s+')','main'):''}${n?btn('Retry '+n,'retryMiss('+s+')','outline'):''}</div><p class="sub">Play a four-question cadet run or choose Quiz for up to five questions without the jumps. The count shows your latest correct answers out of the full topic.</p><div>${UNITS[s].map(([v,ids],k)=>{const a=recap(s,k);return `<div class="unitrow"><div><b>${esc(v)}</b><small>${a.ok} / ${ids.length} correct</small></div>${btn('Quiz','unitDrill('+s+','+k+')','outline compact')}${btn(icon('play',13)+(save.quests[s+'.'+k]?'Resume':'Play'),'briefing('+s+','+k+')','main compact')}</div>`}).join('')}</div><div class="actions">${btn('Other subjects','training()','outline')}${btn('Home','home()','outline')}</div></div>`,'training()',s)
}
function nextPractice(){
 let r=save.run;if(!r||!r.items[r.at].v)return
 if(r.at+1<r.items.length){r.at++;return renderQuiz(false)}
 const s=r.items[0].s,missed=r.items.filter(x=>x.v!==1),n=r.items.length,hits=n-missed.length
 window.retryRound=()=>startRun(s,0,false,shuffle(missed.map(x=>objective(x.s,x.j))))
 save.run=null;storeGame()
 if(inUrdu(s)&&r.items.every(x=>x.s===s))return urResult(s,r,hits,missed,false)
 panel('Practice complete / '+(r.items.some(x=>x.s!==s)?'Mixed subjects':subj[s]),hits+' of '+n+' correct',`<div class="stack">${scoreMood(hits,n)}<div class="actions">${missed.length?btn('Try missed questions','retryRound()','main'):''}${btn('Topics','selectStage('+s+')','primary')}${btn('Play mission','briefing('+s+')','outline')}</div>${missed.length?missed.map(reviewItem).join(''):''}</div>`,'home()',s)
 if(hits===n)burst()
}
function wallCard(title,sub,content,back,style=''){
 let el=$('wall');el.hidden=false;$('playground').inert=true
 el.innerHTML=`<div class="overlay"><section class="panel ${style}" role="dialog" aria-modal="true" aria-labelledby="cardtitle"><div class="phead"><div class="row">${dot(active.mixed&&gateMode==='question'?active.items[active.at].s:active.s)}<div>${tag(sub)}<h2 id="cardtitle" tabindex="-1">${title}</h2></div></div><button class="sq" aria-label="${back==='unpause()'?(inUrdu(active.s)?'جاری رکھیں':'Resume'):'Save and exit to map'}" onclick="${back}">${icon('close')}</button></div><div class="inside"><div class="stack quiz">${content}</div></div></section></div>`
 $('cardtitle').focus({preventScroll:true});syncMusic()
}
function closeWall(){gateMode='';$('playground').inert=false;$('wall').innerHTML='';$('wall').hidden=true;syncMusic()}
function showGate(){
 if(!runner||active.at>=4)return
 runner.pause();gateMode='question'
 const r=active,x=r.items[r.at],s=x.s,ur=s===3||s===4,q=question(x),lock=x.v
 r.atGate=true;layout(x);storeGame();paintTrack()
 const buttons=x.order.map((v,j)=>`<button class="choice ${lock?(v===1?'correct':v===x.v?'wrong':''):''}" onclick="chooseGate(${j})" ${lock?'disabled':''}><span class="key">${lock&&v===1?icon('check',18):lock&&v===x.v?icon('close',18):'ABCD'[j]}</span><span ${ur?'lang="ur" class="ur"':''}>${esc(q[v])}</span></button>`).join('')
 wallCard(subj[s],(r.mixed?'Quiz run':stations[s])+' · Checkpoint '+(r.at+1)+' / 4',`<div class="question ${ur?'ur':''}" ${ur?'lang="ur"':''}>${esc(q[0])}</div>${diagram(x)}<div class="answers ${Math.max(...q.slice(1,5).map(t=>t.length))>46?'long':''}">${buttons}</div>
 ${lock?solution(x,r.items,r.at,true):''}<div class="flex navline"><small>${lock?(lock===1?'★ One star earned':'Saved for practice'):'Choose one answer'}</small>${lock?btn((r.at===3?'Finish run':'Keep running')+icon('arrow',17),'nextGate()','main','id="gateNext"'):btn('Save & exit','missions()','compact outline')}</div>`,'missions()','quizpanel '+(lock?'unlocked':''))
 if(lock){$('gateNext').focus({preventScroll:true});$('gateNext').scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})}
}
function chooseGate(j){
 if(gateMode!=='question')return
 let x=active.items[active.at];if(x.v)return
 x.v=x.order[j];track(x);save.streak=x.v===1?save.streak+1:0;save.best=Math.max(save.streak,save.best);showGate()
 if(x.v===1){burst(false);sfx('win')}
}
function nextGate(){
 if(gateMode!=='question'||!active.items[active.at].v)return
 active.at++;active.atGate=false;storeGame();closeWall();paintTrack();runner.go()
}

const syllabusDetails=()=>` <div class="box"><b>Fatima Girls Cadet College, Murree</b><p class="sub">Independent practice based on the 2027–28 entry syllabus. The table follows its marks. The questions, chapter groups and scoring checklists were made for practice.</p></div>${gridTable()}
 <p>In the mock, 120 questions are marked automatically. A parent or teacher marks the two compositions, proverbs, idioms and interview for the remaining 30. There is no assumed time limit or pass mark. Stars and field tokens never affect the result.</p><h3>What to study</h3><p class="sub">The five school subjects draw on federal Grade VII learning outcomes and textbook guides. These are selected revision topics. The college outline adds Pakistan and South Asia news from 2025–26 and the interview. Current affairs uses MCQs here and includes links in the explanations.</p>
 ${UNITS.map((u,s)=>`<details><summary>${subj[s]} · ${u.length} topics</summary><p class="sub">${u.map(i=>esc(i[0])).join(' · ')}</p>${btn('Practise','selectStage('+s+')','compact primary')}</details>`).join('')}
 <h3>Class VIII sample papers</h3><p class="sub">These schools publish different exam formats. We used their examples to check wording, difficulty and question types. This game follows Fatima’s supplied marks table and contains original practice questions.</p>
 <a href="https://bccg.edu.pk/downloads/" rel="noreferrer noopener" target="_blank">Bakhtawar Cadet College for Girls · 2027–28 syllabus and sample paper ↗</a>
 <a href="https://cadetcollegeswat.edu.pk/wp-content/uploads/2025/10/Maths-General-Science.pdf" rel="noreferrer noopener" target="_blank">Cadet College Swat · Class VIII maths and science paper ↗</a>
 <a href="https://newentry.ccpetaro.edu.pk/download-paper/MATHS_MODEL_TEST_PAPER_VIII.pdf" rel="noreferrer noopener" target="_blank">Cadet College Petaro · Mathematics model paper ↗</a>
 <h3>Federal curriculum sources</h3><small>These links open in a new tab.</small>${SOURCES.map(([label,url,note])=>`<div><a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(label)} ↗</a><p class="sub">${esc(note)}</p></div>`).join('')}
 <small>Progress and written work stay in this browser when it allows storage. Use fictional names in exercises. Use the same browser and device to continue. You can erase saved work under Progress.</small>${btn('Home','home()','primary')}</div>`;

// Mishal. Dimensions are in centimetres inside the pose rig. Local forward is +Z.
function makeCadet(T,crestTexture){
 const V=T.Vector3, Q=T.Quaternion, root=new T.Group(), bones=[], {sin,cos,PI,abs,min,max,pow}=Math
 root.name='Mishal'
 const clamp=v=>max(0,min(1,v)),mix=(a,b,k)=>a+(b-a)*k
 const bone=(par,x=0,y=0,z=0,name='')=>{
   let b=new T.Group(); b.name=name; b.position.set(x,y,z);par.add(b)
   bones.push(b);b.userData.parts=[];return b
 }
 // Woven drill cotton and satin-thread highlights on the unpacked UVs.
 const fiberSize=128,fiber=new Uint8Array(fiberSize*fiberSize*4)
 for(let y=0;y<fiberSize;y++)for(let x=0;x<fiberSize;x++){
   const i=(y*fiberSize+x)*4,k=236+7*cos(PI*(x+y)*.5)+5*sin(PI*(x-y)*.5)+4*sin(13*x+71*y)
   fiber[i]=k;fiber[i+1]=k;fiber[i+2]=k;fiber[i+3]=255
 }
 const weave=new T.DataTexture(fiber,fiberSize,fiberSize)
 weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.generateMipmaps=true
 weave.minFilter=T.LinearMipMapLinearFilter||T.LinearMipmapLinearFilter;weave.magFilter=T.LinearFilter;weave.needsUpdate=true
 const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,metalness:0,map:weave})
 const smooth=new T.MeshStandardMaterial({vertexColors:true,roughness:.63,metalness:.01})

 const unlit=new T.MeshBasicMaterial({vertexColors:true}),tones=new Map()
 const ivory='#fff6d8',thread='#946732',brass='#f6bd42',shine='#fff19c',tan='#d7b477',light='#eacf94',side='#ad844e',shade='#80613f',
       jacket='#d5b27b',green='#026443',leaf='#0e815f',deep='#004436',pine='#073d32',ink='#161d27',leather='#2a2a2a',lug='#141721',
       russet='#864227',skin='#c98354',face='#e6a471',rosy='#b9694c',hair='#28181b',sable='#412222',auburn='#5e3224',warm='#955339'
 const sph=new T.SphereGeometry(1,12,8),sphHi=new T.SphereGeometry(1,24,16),sphLo=new T.SphereGeometry(1,8,5)
 const tmp=new T.Object3D()
 function add(b,geo,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,lit=true){
   if(!tones.has(c))tones.set(c,new T.Color(c))
   tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz);tmp.scale.set(sx,sy,sz);tmp.updateMatrix()
   b.userData.parts.push([geo,tmp.matrix.clone(),tones.get(c),lit])
 }
 function ell(b,c,x,y,z,a,d,f,rx=0,ry=0,rz=0,h=0,lit=true){
   add(b,h>0?sphHi:h<0?sphLo:sph,c,x,y,z,a,d,f,rx,ry,rz,lit)
 }
 function stud(b,c,x,y,z,r=.62,flat=.5){ell(b,c,x,y,z,r,r,r*flat,0,0,0,-1)}
 function tube(b,c,r,p,n=0,closed=false,seg=6){
   const line=new T.CatmullRomCurve3(p.map(a=>new V(...a)),closed)
   add(b,new T.TubeGeometry(line,n||p.length*2,r,seg,closed),c)
 }
 // Radii on each horizontal slice can change independently. The exponent tightens corners on fabrics.
 function profile(b,c,rows,N=16,e=1,rx=0,ry=0,rz=0,x=0,y=0,z=0){
   const P=[],I=[],q=v=>Math.sign(v)*pow(abs(v),e)
   for(let i=0;i<rows.length;i++){
     let [h,w,d=w,f=0,l=0]=rows[i]
     for(let j=0;j<N;j++){
       let a=j*2*PI/N;P.push(l+q(sin(a))*w,h,f+q(cos(a))*d)
       if(i){let a=(i-1)*N+j,b=(i-1)*N+(j+1)%N;I.push(a,b,a+N,b,b+N,a+N)}
     }
   }
   let K=(rows.length-1)*N,lo=K+N,hi=lo+N
   P.push(...P.slice(0,N*3),...P.slice(K*3,lo*3))
   for(let j=1;j<N-1;j++)I.push(lo,lo+j+1,lo+j,hi,hi+j,hi+j+1)
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals()
   add(b,geo,c,x,y,z,1,1,1,rx,ry,rz)
 }
 function box(b,c,x,y,z,w,h,d,r,rx=0,ry=0,rz=0){
   r=min(r,h*.45,w*.45,d*.45)
   profile(b,c,[[-h/2,w/2-r,d/2-r],[-h/2+.3*r,w/2-.22*r,d/2-.22*r],[-h/2+r,w/2,d/2],[h/2-r,w/2,d/2],[h/2-.3*r,w/2-.22*r,d/2-.22*r],[h/2,w/2-r,d/2-r]],16,.36,rx,ry,rz,x,y,z)
 }
 function panel(b,c,pts,lit=true){
   let geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3))
   const ids=[];for(let i=2;i<pts.length;i++)ids.push(0,i-1,i)
   geo.setIndex(ids);geo.computeVertexNormals()
   if(geo.attributes.normal.getZ(0)<0){geo.setIndex(ids.reverse());geo.computeVertexNormals()}
   add(b,geo,c,0,0,0,1,1,1,0,0,0,lit)
 }
 function batch(){
   // Bake details per movable joint, keeping the joint hierarchy intact.
   const p=new V(),n=new V(),nm=new T.Matrix3()
   for(const b of bones){
     for(const lit of [true,false]){
       const parts=b.userData.parts.filter(a=>a[3]===lit)
       if(!parts.length)continue
       let pos=[],col=[],nor=[],ids=[],uv=[]
       for(const [g,m,c] of parts){
         let base=pos.length/3,A=g.attributes.position,N=g.attributes.normal;nm.getNormalMatrix(m)
         for(let j=0;j<A.count;j++){
           p.fromBufferAttribute(A,j).applyMatrix4(m);pos.push(p.x,p.y,p.z)
           n.fromBufferAttribute(N,j).applyMatrix3(nm).normalize();nor.push(n.x,n.y,n.z)
           const k=g.attributes.tint?.getX(j)??1,tone=g.attributes.tone
           let occlusion=lit?1-.058*max(0,-n.y):1
           if(b.name==='Shirt')occlusion*=1-.18*max(0,min(1,(p.y-34)/9))-.18*max(0,min(1,(-p.z-4)/7))
           const ambient=k*occlusion
           col.push(c.r*ambient*(tone?tone.getX(j):1),c.g*ambient*(tone?tone.getY(j):1),c.b*ambient*(tone?tone.getZ(j):1))
           uv.push((p.x+.39*p.z)/15,(p.y-.61*p.z)/15)
         }
         const a=g.index?.array
         if(a){for(let j=0;j<a.length;j++)ids.push(a[j]+base)}
         else for(let j=0;j<A.count;j++)ids.push(base+j)
       }
       let geo=new T.BufferGeometry()
       geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
       geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(ids)
       geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
       let mesh=new T.Mesh(geo,lit?(b.userData.canvas?cloth:smooth):unlit);mesh.castShadow=lit;mesh.receiveShadow=false;b.add(mesh)
     }
     delete b.userData.parts
   }
 }
 // Build horizontal sections with diagonal compression folds, ambient shading and sewn edges.
 function drape(b,color,rings,creases,e=.93,N=20){
   const R=[],A=[],I=[],K=[],lo=rings[0][0],hi=rings.at(-1)[0],count=Math.ceil((hi-lo)*1.39),q=a=>Math.sign(a)*pow(abs(a),e)
   for(let i=0;i<=count;i++){
     const h=mix(lo,hi,i/count)
     let k=1;while(k<rings.length-1&&rings[k][0]<h)k++
     let a=rings[k-1],r=rings[k],u=(h-a[0])/(r[0]-a[0])
     const W=mix(a[1],r[1],u),D=mix(a[2],r[2],u),z0=mix(a[3]||0,r[3]||0,u)
     for(let j=0;j<N;j++){
       const t=2*PI*j/N,sz=cos(t),sx=sin(t)
       let push=.13*sin(5*t+h*.03)+.084*sin(9*t-h*.065),shadow=1
       for(const [mid,w,f,slant] of creases){
         const m=(h-mid+sx*slant+.36*sin(2*t+mid))/w
         if(abs(m)>3.5)continue
         const pinch=Math.exp(-pow(m,2)*1.88),curl=Math.exp(-pow(m-.94,2)*1.8)
         push+=f*(.82*curl-pinch)*(.85+.15*cos(t*2+mid))
         shadow-=f*(.271*pinch-.05*curl)
       }
       const seam=1-.066*pow(max(0,cos(2*t)),25)
       K.push(shadow*seam)
       A.push(q(sx)*(W+push),h,q(sz)*(D+push)+z0)
       if(i){const v=(i-1)*N+j,w=(i-1)*N+(j+1)%N;I.push(v,w,v+N,w,w+N,v+N)}
     }
   }
   let h=count*N
   for(let i=1;i<N-1;i++)I.push(0,i+1,i,h,h+i,h+i+1)
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(A,3));g.setAttribute('tint',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.computeVertexNormals();add(b,g,color)
 }
 function stitch(b,c,r,pts,n){
   const path=new T.CatmullRomCurve3(pts.map(a=>new V(...a)))
   for(let i=0;i<n;i++)tube(b,c,r,[path.getPoint(i/n).toArray(),path.getPoint((i+.59)/n).toArray()],1,false,4)
 }


 const sk=bone(root,0,0,0,'Rig');sk.scale.setScalar(.01)
 const pelvis=bone(sk,0,90,0,'Pelvis'),spine=bone(pelvis,0,3,0,'Torso')
 const shirt=bone(spine,0,0,0,'Shirt');shirt.scale.set(.862,1.14,.879);shirt.userData.canvas=true
 const bag=bone(spine,0,0,0,'Pack');bag.scale.set(.87,1.08,.887);bag.userData.canvas=true
 const head=bone(spine,0,63.81,1.58,'Head'),beret=bone(head,0,17.1,-1.1,'Beret')
 head.scale.set(.512,.599,.591)
 const sides=[-1,1],legs=[],arms=[],eyes=[],plait=[],brows=[]
 // The fitted shirt hem follows the hips while the spine twists.
 const belt=bone(pelvis,0,3,0,'Belt');belt.scale.copy(shirt.scale)
 pelvis.userData.canvas=true
 drape(pelvis,'#c4a270',[[-6.83,3.91,4.64],[-5.36,9.1,8.56],[-3.6,13.06,9.35],[-.52,16.33,10.34,.09],[3.5,16.11,10.58],[7.72,14.88,9.29],[11.78,13.32,8.27],[15.52,12.2,7.71]],[[1.69,1.58,.31,-1.9],[6.36,1.86,.33,2.1]],.642,24)
 belt.userData.canvas=true
 drape(belt,'#d1af79',[[-7.46,20.52,14.09],[-6.43,20.36,14.09],[-1.26,20.14,13.83],[3.32,18.91,13.16],[7.51,15.57,10.07],[9.45,14.85,9.5]],[[2.98,1.57,.28,1.83],[5.34,1.79,.27,-1.53]],.71,28)
 profile(belt,'#b08a56',[[-7.32,20.61,14.2],[-6.89,20.67,14.19]],28,.66)
 tube(belt,'#ad854f',.19,[[.11,-7.27,14.19],[.16,-1.23,13.98],[.12,3.36,13.22],[.14,7.73,10.84]])
 stud(belt,'#af854c',0,-2.47,14.14,.71,.53)
 for(const s of sides)tube(belt,'#b19260',.2,[[s*13.67,-6.83,-12.62],[s*12.63,1.9,-12.27],[s*10.88,7.81,-9.88]])
 drape(shirt,jacket,[[4.8,14.54,8.96],[7.84,15.6,10.4],[11,15.8,10.2],[14.5,16.8,11],[21,17.9,11.6],[32,19.3,12.4],[37.5,20,11.5],[40.2,18.2,10.1],[43.3,8.3,7]],[[2,1.3,.35,2.6],[5.6,1.4,.45,1.7],[14,1.35,.49,2.1],[17,1.52,.44,-2.42],[20.8,1.93,.38,3.17],[35.8,1.7,.32,-2.4]],.82,28)
 profile(belt,ink,[[7.35,16.89,11.37],[7.7,17.08,11.49],[12.2,17.08,11.49],[12.5,16.79,11.24]],24,.764)
 box(belt,brass,0,9.9,11.55,8,5.4,1.1,.45);box(belt,shade,0,9.9,12.11,6.3,3.95,.25,.1)
 box(belt,brass,0,9.9,12.3,5.5,3.18,.25,.1)
 tube(shirt,thread,.2,[[0,12.5,10.9],[0,19,11.66],[0,30,12.52],[0,39,11]])
 for(let i=0;i<4;i++)stud(shirt,brass,0,15+i*5.8,[11.3,11.84,12.31,12.55][i],.85,.69)
 profile(shirt,skin,[[41.5,5.7,5.3],[45,6.3,5.7],[48.5,5.68,5.42,.38],[53.5,6.1,6.32,1.65]],20)
 profile(shirt,side,[[39,6.9,7],[43,8.7,8.1],[46.1,7.9,7.3]],16)
 panel(shirt,skin,[[-3.1,42.87,9.8],[0,38.68,12.61],[3.1,42.87,9.8]])
 for(const s of sides){
   box(shirt,light,s*8.48,26.5,11.6,9,8.6,1.14,.5,0,s*.20)
   box(shirt,tan,s*8.48,29.9,12.12,9.4,2.7,.77,.34,0,s*.20)
   stud(shirt,thread,s*8.4,29.6,12.6,.53)
   panel(shirt,light,[[s*.13,39.76,12.47],[s*5,33.5,12.95],[s*10.4,42,9.4],[s*5.4,45,8.5]])
   tube(shirt,side,.28,[[s*.59,39.32,12.47],[s*4.9,33.7,12.82],[s*9.85,41.25,10.1]])
   box(shirt,deep,s*19.54,42.1,.15,11.8,1.72,8.68,.82,0,0,-s*.09)
   ell(shirt,brass,s*17.5,43.01,.12,1.1,.51,1.1)
   box(shirt,brass,s*23.05,41.75,.15,.78,1.83,8.82,.35,0,0,-s*.09)
   box(belt,leather,s*10.62,9.8,9.3,2.75,5.1,2.1,.45,0,s*.4)
   box(belt,side,s*10.62,9.9,9.39,1.93,6.1,2.14,.45,0,s*.4)
   stud(belt,brass,s*10.54,12.06,10.55,.36)
   // Harness passing over both shoulders.
   tube(shirt,pine,2.06,[[s*14.55,12,-6.8],[s*16.6,17,3.1],[s*14.5,25,9.13],[s*14,36.8,8.78],[s*14.7,41.8,4.9],[s*14.4,41,-5.4],[s*12.55,36.35,-11.4],[s*10,20,-15]],19)
   box(shirt,brass,s*14.62,27.1,10.7,4.55,2.35,1,.44,0,s*.49,s*.15)
   box(shirt,ink,s*14.72,27.1,11.18,3,.83,.7,.3,0,s*.49,s*.15)
 }
 // Rucksack. The badge uses the supplied artwork with its original texture coordinates.
 box(bag,russet,0,24.2,-15.43,30.8,31.9,14.6,4.85)
 box(bag,pine,0,24.4,-16.59,30,31,14.8,4.1)
 box(bag,green,0,23,-20.4,27.4,26.9,10.27,3.8)
 box(bag,'#137954',0,32.75,-22.15,28.25,10.9,7.7,3.5)
 tube(bag,'#502e25',.69,[[-13.4,28.8,-24.74],[-10,27.02,-25.81],[0,26.53,-26],[10,27.02,-25.81],[13.4,28.8,-24.74]])
 tube(bag,russet,1.13,[[-5,37.12,-14.2],[-4,41.42,-14],[4,41.42,-14],[5,37.12,-14]])
 for(const s of sides){
   box(bag,'#a65e2c',s*10.7,24.7,-25.55,2.9,25.1,1.52,.61)
   box(bag,brass,s*10.7,26.63,-26.44,4.2,4.7,1,.47)
   box(bag,russet,s*10.7,26.63,-27.01,2.9,3.1,.6,.28)
   ell(bag,shine,s*10.7,26.7,-27.31,.28,.94,.25,0,0,0,-1)
   box(bag,deep,s*15.21,18.7,-16.7,5.1,13.4,9.7,2.12)
   box(bag,russet,s*15.27,23.33,-16.7,5.5,1.38,9.7,.53)
 }
 if(crestTexture){
   box(bag,brass,0,20.24,-26.05,16.84,17.8,1.14,.5)
   const patch=new T.Mesh(new T.PlaneGeometry(15.59,16.47),new T.MeshBasicMaterial({map:crestTexture,color:0xffffff,toneMapped:false,transparent:true,alphaTest:.3}))
   patch.position.set(0,20.24,-26.7);patch.rotation.y=PI;bag.add(patch)
 }else{
   box(bag,brass,0,20.24,-26.05,14,15,1.14,.48)
   box(bag,deep,0,20.24,-26.7,12,13,1,.36)
   for(let h=-1;h<=1;h++)for(const s of sides)box(bag,ivory,s*1.85,20.24+h*3,-27.38,4.4,1.6,.55,.21,0,0,-s*.59)
 }
 // Webbing, tension straps, piping, zipper and cap loop on the canteen.
 for(const s of sides){
   stitch(bag,'#f4c693',.099,[[s*11.65,12.7,-26.32],[s*11.65,24.2,-26.32]],9)
   stitch(bag,'#e3b585',.094,[[s*11.62,29,-26.32],[s*11.62,36.3,-26.32]],6)
   box(bag,'#4c2920',s*10.7,16.19,-26.29,3.13,.81,.59,.26)
   tube(bag,'#9b613c',.28,[[s*14.8,14.3,-19.53],[s*14.51,32,-19.53],[s*13.4,37.8,-19.75],[s*8.8,39.5,-19.72],[0,39.8,-19.54]],18)
   tube(bag,'#2f9672',.26,[[s*13.21,14,-23.1],[s*12.6,11.34,-24.21],[s*8.98,10.45,-24.68],[0,10.33,-24.79]],9)
   tube(bag,'#4ca57c',.25,[[s*12.8,29.32,-24.81],[s*9.11,27.79,-25.91],[0,27.43,-25.98]])
   tube(bag,thread,.28,[[s*17.59,17.48,-13.65],[s*17.85,17.26,-16.8],[s*17.5,17.08,-19.95],[s*14.5,16.97,-21.44]])
   box(bag,'#202933',s*15.44,18.99,-21.46,2.64,2.66,.51,.23)
   box(bag,'#e7b864',s*15.38,19.14,-21.78,1.85,1.23,.27,.11)
   stitch(shirt,'#b38a55',.104,[[s*5.42,22.85,12.88],[s*8.42,22.82,12.21],[s*11.81,22.84,11.61]],6)
   tube(shirt,'#276353',.28,[[s*14.5,25,11.17],[s*14.03,36.8,10.83],[s*14.7,42.83,5.63]])
 }
 box(bag,brass,3.87,39.64,-19.55,1.64,1.02,1.44,.47)
 tube(bag,'#c38443',.37,[[3.86,39.49,-19.78],[4.44,38.63,-22.16],[6.64,37.05,-23.88],[5.77,38.79,-20.7],[3.76,39.52,-19.78]])
 const flask=bone(bag,-15.36,24.16,-16.72,'Canteen')
 profile(flask,'#62899c',[[-2,2.5,3.24],[3.8,2.71,3.38],[5.3,2.46,3],[6.54,1.71,2.03],[7.3,1.65,2]],18)
 profile(flask,ink,[[6.35,1.92,2.33],[7.02,1.96,2.36],[8.34,2.14,2.44],[8.72,1.83,2.15]],18)
 profile(flask,'#beccb9',[[4.27,2.68,3.38],[4.94,2.63,3.28]],18)
 tube(flask,'#313939',.46,[[-.11,8.49,.89],[-1.46,10.29,.45],[-3.23,10.55,-.31],[-4.11,8.87,-.43],[-2.74,7.03,-.67],[-1.02,7.26,-.54]],15)
 tube(bag,'#3e2724',.57,[[15.46,24.65,-12.78],[16.84,25.21,-14.46],[16.57,25.32,-19.7],[15.48,24.87,-21.21]])

 // Articulated trousers with raised cargo pockets, double seams and ankle compression.
 for(const s of sides){
   const thigh=bone(pelvis,s*8.18,0,0,'Thigh'),shin=bone(thigh,0,-41.15,0,'Shin'),boot=bone(shin,0,-39.65,0,'Boot')
   legs.push({s,thigh,shin,boot});boot.scale.set(.85,.86,.955)
   thigh.userData.canvas=shin.userData.canvas=true
   drape(thigh,'#c4a270',[[-42.6,6.28,7.06],[-38,6.51,7.55],[-32.5,6.8,8],[-24.2,7.35,8.45],[-15,8.1,9.62],[-6,8.12,9.79],[-1,7.89,9.49],[3.87,6.53,8.29]],[[.21,1.74,.33,1.1],[-5.63,1.74,.47,2.52],[-9.7,1.4,.49,-1.74],[-29,1.42,.44,-1.98],[-34.12,1.43,.36,2.51],[-38.82,1.2,.52,2.1]],.94)
   tube(thigh,side,.19,[[s*6.64,-38.8,-.64],[s*7.24,-25,-.78],[s*8.18,-14,-.87],[s*8.51,-3,-.88]])
   box(thigh,'#b29060',s*7.41,-18.87,0,3.46,13.76,11.04,.91)
   box(thigh,'#c8a678',s*8.14,-18.87,0,2.31,13.13,10.72,.87)
   box(thigh,'#a17c4f',s*9.21,-18.87,-.51,.29,11.97,1.81,.11)
   box(thigh,'#c8a678',s*9.34,-18.87,-.29,.31,12.01,1.61,.11)
   box(thigh,'#d9b87e',s*8.68,-14.21,0,2.45,3.88,11.72,.78)
   ell(thigh,shade,s*9.94,-14.72,0,.36,.61,.61,0,0,0,-1)
   ell(shin,'#c4a270',0,-.2,0,6.53,7.72,7.64,0,0,0,1)
   drape(shin,'#c6a574',[[-24.17,5.01,5.61],[-21.12,6.12,6.7],[-18.64,6.84,7.18,-.25],[-14.88,6.61,7.14,-.65],[-9.42,6.26,7.31,-.55],[-3.48,6.24,7.32],[.12,6.36,7.48]],[[-21,1.26,.51,1.7],[-17.76,1.25,.56,-1.5],[-12,1.52,.33,2.57],[-6.5,1.47,.38,-1.34],[-3.1,1.33,.39,2.62]])
   profile(shin,ink,[[-42.24,5.23,6.23],[-36,5.31,6.56],[-32.8,5.23,6.24],[-30.6,5.44,6.34],[-23,5.99,6.9]],16)
   profile(shin,'#393b3c',[[-25.8,5.98,6.99],[-23.04,6.37,7.04],[-22.51,6.08,6.71]],16)
   tube(shin,'#303034',.67,[[s*4.75,-38.15,-3.45],[s*5.02,-33.71,-2.92],[s*5.45,-25.86,-2.96]])
   for(let j=0;j<5;j++){
     let y=-26.8-2.33*j
     for(let d of sides){
       ell(shin,'#60574b',2.85*d,y,5.74,.62,.68,.44,0,0,0,-1)
       tube(shin,'#444345',.34,[[2.86*d,y,6.04],[0,y-.95,6.65+.21*d],[-2.86*d,y-2.33,6.04]],4)
     }
   }
   profile(boot,lug,[[-10.7,6.36,12.1,4.85],[-10,7.03,12.95,4.85],[-7.6,7.25,12.96,4.85],[-7.2,7.1,12.75,4.85]],16,.58)
   profile(boot,'#373536',[[-7.4,7.06,12.64,4.85],[-6.7,7.05,12.7,4.85]],16,.61)
   profile(boot,ink,[[-6.8,7,12.68,4.85],[-4.4,7,12.35,4.7],[-2.3,6.62,11.58,4.02],[-.37,6.11,9,1.96],[2.79,6.35,7.45,0],[5.23,5.99,6.85]],16,.65)
   box(boot,'#38363a',0,-4.4,-7.39,9.6,3.9,1.4,.52)
   tube(boot,'#535251',.42,[[-6.4,-5.1,10.67],[-4.4,-1.9,12.25],[0,-1.44,12.6],[4.4,-1.9,12.25],[6.4,-5.1,10.67]])
   for(let j=0;j<7;j++)for(const d of sides) box(boot,'#282932',3.62*d,-10.2,-4.61+j*3.18,4.68,.95,1.89,.32,0,d*.23)
 }
 // Natural arm lengths, pocket flag on each sleeve and articulated wrists.
 for(const s of sides){
   const arm=bone(spine,18.3*s,42.45,0,'Shoulder'),elbow=bone(arm,0,-29,0,'Elbow'),hand=bone(elbow,0,-25.2,0,'Wrist')
   arms.push({s,arm,elbow,hand})
   arm.userData.canvas=elbow.userData.canvas=true
   ell(arm,tan,0,-.83,0,6.13,6.48,6.66)
   drape(arm,tan,[[-29.64,5.17,5.4],[-25.1,5.48,5.92],[-21.64,5.62,6.02],[-15.1,5.93,6.03],[-9.35,6.14,6.31],[-4.87,6.33,6.71],[.18,6.03,6.41],[4.4,4.14,4.93]],[[.11,1.16,.32,1.45],[-4.36,1.45,.39,-1.5],[-15.27,1.35,.27,1.63],[-20.82,1.24,.37,-1.25],[-24.82,1.24,.49,1.56],[-28.63,1.32,.37,-1.29]])
   const flag=bone(arm,0,0,0,'Flag');flag.scale.set(.81,.94,.93)
   box(flag,deep,7.12*s,-10.08,0,1.87,7.95,11.3,.68)
   box(flag,'#00442d',7.89*s,-10.08,0,.67,7.61,10.81,.26)
   box(flag,ivory,8.14*s,-10.08,4.04,.36,7.48,2.57,.17)
   ell(flag,ivory,8.26*s,-10.08,-1.19,.15,2.38,2.38)
   ell(flag,'#00442d',8.41*s,-9.53,-1.73,.13,2.09,2.09)
   for(let j=0;j<5;j++)ell(flag,ivory,8.58*s,-9.52+.43*cos(j*PI*.4),-1.72+.43*sin(j*PI*.4),.10,.47,.163,j*PI*.4,0,0,-1)
   ell(elbow,tan,0,0,0,5.49,6.09,5.7)
   drape(elbow,jacket,[[-25.1,3.8,3.92],[-20.5,4.42,4.59],[-18.48,4.98,5.21],[-14.6,4.73,5.23],[-9.18,5.23,5.71],[-4.2,5.24,5.83],[.31,5.14,5.45]],[[-18.26,1.22,.38,-.95],[-15,1.12,.36,1.62],[-8,1.1,.44,-1.23],[-4.31,1.24,.55,1.53],[-1.17,1.36,.48,-1.19]])
   profile(elbow,light,[[-25.61,4.04,4.15],[-25.01,4.11,4.27],[-20.64,4.78,4.92],[-20.23,4.58,4.82]],16)
   ell(elbow,shade,s*4.39,-23,.3,.34,.72,.72,0,0,0,-1)
   ell(hand,face,0,-3.18,0,2.34,5.77,3.66)
   ell(hand,skin,-s*2.11,-4.93,2.14,1.26,3.26,1.42,.17,0,-s*.25)
   for(let i=0;i<4;i++){
     const h=2.79+.73*cos(i-2.09)
     ell(hand,face,-s*.53,-7.38,(i-1.5)*1.61,1.68,h,1.01,0,0,-s*.31)
     ell(hand,skin,-s*1.91,-8.18,(i-1.5)*1.61,1.36,h*.59,.89,0,0,s*.46,-1)
   }
 }

 // Smooth cheekbones, warm eyelids, gently modelled brow ridges and a soft nose bridge.
 {
   const control=[[-20.33,2.04,4.34,5.77],[-19.85,4.73,6.18,5.43],[-18.34,8.46,9.21,4.71],[-15.38,12.95,12.96,3.03],[-12.46,16.19,14.68,2.24],[-8.14,18.57,16.52,1.28],[-4.42,19.25,17.72,.65],[.24,19.39,18.45,.29],[6.1,19.29,18.62,-.12],[11.38,18.41,16.8,-.1],[15.44,15.5,15.15],[19.45,9.03,10.85],[21.3,4,5]]
   let rows=[]
   for(let i=0;i<control.length-1;i++){
     const a=control[i],b=control[i+1],d=Math.ceil(b[0]-a[0])
     for(let j=0;j<d;j++){
       const t=j/d,u=control[max(0,i-1)],v=control[min(control.length-1,i+2)]
       rows.push(a.map((x,k)=>{
         const y=b[k]||0,r=(x-(u[k]||0))+(y-x),s=((v[k]||0)-y)+(y-x)
         return mix(x,y,t*t*(3-2*t))+.5*t*(1-t)*((1-t)*r-t*s)
       }))
     }
   }
   rows.push(control.at(-1))
   profile(head,'#e6a16e',rows,56)
   const g=head.userData.parts.at(-1)[0],P=g.attributes.position,C=[]
   for(let j=0;j<P.count;j++){
     const x=abs(P.getX(j)),y=P.getY(j),z=P.getZ(j),light=clamp(z*.16)
     const area=(x0,y0,w,h)=>light*Math.exp(-(((x-x0)/w)**2+((y-y0)/h)**2))
     const blush=area(11.6,-6.52,5,3.45),eyeSocket=area(8.1,-.35,5.3,3.3),ridge=area(7.2,3.56,5,2.31),tip=area(.1,-6.4,2.43,2.16),nose=area(0,-2,1.87,6.53),mouth=area(.11,-12.4,7.1,2.84)
     P.setZ(j,z+.62*blush-.53*eyeSocket+.49*ridge+3.41*tip+1.95*nose+.28*mouth)
     const l=1-.14*eyeSocket-.14*clamp((y-4)/7)-.13*clamp((-y-12)/7)-.14*area(0,-7.51,2.81,1.68)
     C.push(l*(1+.044*blush), l*(1-.23*blush-.07*tip-.04*mouth),l*(1-.13*blush-.07*tip))
   }
   g.setAttribute('tone',new T.Float32BufferAttribute(C,3));g.computeVertexNormals()
 }
 for(const s of sides){
   ell(head,face,18.82*s,-4.04,.77,3.01,4.68,2.45)
   ell(head,rosy,20.11*s,-4.01,2.11,1.49,2.78,1.09)
   const eye=bone(head,s*8.03,-1.32,16.23,'Blink')
   eye.rotation.y=s*.4;eye.scale.set(.815,.521,.693);eyes.push(eye)
   ell(eye,'#fff9eb',0,0,0,5.08,5.1,2.14,0,0,0,1)
   ell(eye,'#352026',-.41*s,.15,1.49,3.37,4.96,1.25,0,0,0,1)
   ell(eye,'#784026',-.41*s,.06,1.89,2.96,4.53,1.05,0,0,0,1)
   ell(eye,'#49251f',-.41*s,1.28,2.29,2.74,3.25,1.08)
   ell(eye,'#160f1b',-.47*s,.68,2.66,2.12,3.36,1.02)
   ell(eye,'#fffdfb',-1.57,2.26,3.58,.81,1.15,.35,0,0,0,0,false)
   ell(eye,'#ffeac9',1.25,-1.12,3.41,.39,.46,.24,0,0,0,-1,false)
   tube(eye,hair,.61,[[-s*4.91,-.6,.64],[-s*3.14,4.05,1.17],[-s*.32,5.07,1.42],[s*3.31,4.07,1.27],[s*4.81,1.41,.92],[s*6.06,2.65,.22]],16)
   tube(eye,hair,.32,[[s*4.13,3.04,1.16],[s*5.4,3.8,.73]])
   tube(eye,'#aa5c40',.31,[[-s*3.84,-2.97,.52],[s*.47,-5.1,.39],[s*3.96,-3.35,.93],[s*4.92,.14,.74]],11)
   const brow=bone(head,s*8,4.85,0,'Brow')
   brows.push({s,brow})
   const ridge=[[s*-4.54,-.47,19.11],[s*-2.22,.18,18.62],[s*1.86,.58,16.72],[s*4.11,-.23,15.09],[s*5.28,-1.15,14.11]]
   tube(brow,sable,.52,ridge,12)
   tube(brow,'#593125',.54,ridge.slice(0,3).map(([x,y,z])=>[x,y-.42,z]),7)
   // Hair behind the ears and swept locks in front.
   ell(head,hair,s*16.82,6.2,5.55,4.73,12.16,6.74,.18,s*.29,s*.11,1)
   ell(head,sable,s*16.65,6.45,8.17,3.76,11.81,3.63,.35,s*.27,s*.29,1)
   tube(head,auburn,.34,[[s*14.28,14.62,13.78],[s*16.52,9.43,13.03],[s*18.22,2.9,10.68],[s*18.81,-1.75,8.32]])
 }

 // Blush-clear acetate. The temples follow the skull, separate from the blink lids.
 const frame=bone(head,0,0,0,'Glasses'),lenses=bone(head,0,0,0,'Lenses')
 const rim='#f5dac2', hinge='#d1a17a',glass='#ccf3ff'
 for(const s of sides){
   const outline=[[1.93,-2.15],[3.24,1.27],[7.2,3.02],[12,3.3],[16.91,2.51],[17.54,-.1],[16.6,-4.75],[13.94,-7.7],[9.35,-8.8],[5.17,-7.98],[2.91,-5.79]]
   const pt=([x,y],d=0)=>[x*s,y,21.96-.134*x+d]
   const points=outline.map(a=>pt(a))
   tube(frame,rim,.34,points,38,true)
   const lensOutline=new T.CatmullRomCurve3(points.map(p=>new V(...p)),true)
   panel(lenses,glass,lensOutline.getPoints(38).slice(0,-1).map(v=>v.toArray()))
   tube(frame,'#fff5ea',.153,outline.slice(1,5).map(a=>pt(a,.32)),12)
   tube(frame,hinge,.22,outline.slice(6,10).map(a=>pt(a,-.21)),9)
   tube(frame,rim,.37,[[17.52*s,1.29,19.52],[18.9*s,1.16,18.7],[21.47*s,1.06,11.86],[22.52*s,1.04,7.37],[22.03*s,.36,3.6],[21.29*s,-1.04,-.8]],16)
   ell(frame,hinge,s*17.84,1.29,19.53,.92,.64,.44,0,0,0,-1)
   ell(frame,'#fffde9',s*17.62,1.49,19.96,.4,.32,.22,0,0,0,-1)
   tube(frame,'#fffdf6',.19,[[s*12.9,2.04,20.64],[s*14.42,1.78,20.39],[s*15.45,1.26,20.19]],7)
   tube(frame,'#dff6ff',.14,[[s*4.18,-5.9,21.68],[s*4.69,-6.32,21.61],[s*5.2,-6.61,21.53]],5)
 }
 tube(frame,rim,.39,[[-2.14,-1.65,21.64],[-1.14,-.84,21.93],[0,-.61,22.04],[1.14,-.84,21.93],[2.14,-1.65,21.64]],12)
 for(const s of sides){
   ell(head,'#da8c5a',s*1.44,-6.88,19.4,1.44,.88,1.12)
   ell(head,'#924535',s*1.63,-7.29,20.34,.58,.28,.28,-.08,.1*s,.05*s)
 }
 const smile=bone(head,0,-11.82,0,'Smile')
 function lip(f,k){
   const a=f*2-1,b=1-a*a,y=.99-a*.117-b*(.61+k*2.57)+.145*sin(3*PI*abs(a))*b*max(0,1-k*4)
   return [a*6.08,y,17.72-.94*a*a-.28*(.87-y)+.27*b*sin(k*PI)]
 }
 for(let i=0;i<24;i++){
   for(let [a,b,c] of [[0,.16,'#ab4c3e'],[.16,.21,'#792e2d'],[.21,.54,'#fff4dc'],[.54,.73,'#662028'],[.73,1,'#ca6357']])
     panel(smile,c,[lip(i/24,a),lip((i+1)/24,a),lip((i+1)/24,b),lip(i/24,b)])
 }

 ell(head,hair,0,2.5,-5.96,21.09,20.54,16.59,-.13,0,0,1)
 ell(head,hair,0,8.1,-2.11,21.89,15.14,14.54,0,0,0,1)
 ell(head,sable,-5.16,12.09,14.51,13.41,5.18,4.42,-.05,.2,.31,1)
 ell(head,sable,11.4,12.08,12.96,7.89,5.32,4.62,0,.38,-.61,1)
 tube(head,auburn,.44,[[-15.41,8.67,15.75],[-10.96,9.04,18.98],[-3.86,10.82,19.31],[3.14,14.61,16.76]],12)
 for(let i=0;i<4;i++){
   const z=i*.37,y=i*.93
   tube(head,i%2?'#593128':'#2e1b1c',.17,[[-16.33,8.23+y,13.06],[-12.1,8.06+y,18.29],[-9.15,8.35+y,18.98],[-3.45,10.34+y,19.32-.14*z],[2.66,13.59+y,17.24-z]],14)
   tube(head,i%2?'#54302a':'#341d1a',.18,[[7.42,13+y,18.02-z],[11.51,10.32+y,17.21-z],[14.17,7.76+y,14.56],[17.27,3.54+y,10.8]],12)
 }


 for(let j=-3;j<=3;j++){
   const x=j*4.71
   tube(head,j%2?'#362023':'#432427',.36,[[x,13.5,-14.51+x*x*.012],[x,6.8,-22.41+x*x*.021],[x*.86,0,-22.54+x*x*.018],[4.06+.51*x,-9.56,-19.23+x*x*.011],[5+.17*x,-13.1,-17.75]],12)
 }
 beret.rotation.set(-.04,.02,.119)
 profile(beret,'#142622',[[-4.72,20.09,19.84],[-4.38,21.49,20.84],[-1.54,21.9,21.24]],32)
 profile(beret,green,[[-3.08,21.68,21.12],[-1.87,23.61,21.91,-.16,-.82],[.63,24.13,22.07,-.4,-1.66],[3.92,23.11,21.24,-1.1,-2.74],[6.5,20.53,19.35,-1.98,-2.9],[8.9,14.8,14.31,-1.8,-2.45],[10.25,8.25,9.49,-.71,-.44],[10.8,3.23,3.03]],32)
 const shield=(r,c,z)=>{
   const pts=[[-3.73,3.38],[0,4.2],[3.73,3.38],[3.51,-1.02],[2.2,-3.25],[0,-4.61],[-2.2,-3.25],[-3.51,-1.02]]
   panel(beret,c,pts.map(([x,y])=>[6.45+x*r,1.78+y*r,z-r*(x*.29+y*.18)]))
 }
 ell(beret,'#916326',6.38,1.87,20.41,3.78,4.19,1.52,-.18,.29)
 shield(1,'#98561f',21.64);shield(.92,brass,21.85);shield(.81,'#cc8427',21.98)
 let starPts=[]
 for(let i=0;i<10;i++){let a=PI*2*i/10,R=i%2?1.09:2.29,x=sin(a)*R,y=cos(a)*R;starPts.push([6.45+x,1.78+y,22.4-x*.29-y*.18])}
 for(let j=0;j<10;j++)panel(beret,shine,[[6.45,1.78,22.4],starPts[j],starPts[(j+1)%10]])
 ell(head,hair,5.15,-12.08,-17.86,7.61,6.34,6.5)
 // Two crossing lobes per link let the braid flex with the stride while it remains tied at the nape.
 let parent=head
 for(let i=0;i<10;i++){
   let link=bone(parent,i?0:5.73,i?-7.49:-12.05,i?0:-19.73,'Braid'),r=1-i*.057
   plait.push(link)
   ell(link,hair,0,-3.65,0,5.12*r,5.36,4.42*r)
   for(let s of sides)ell(link,(i+(s>0))%2?sable:'#321b1d',s*2.23*r,-3.06+s*.91,-1.39*r,2.96*r,5.8,3.36*r,0,0,-s*.54)
   for(let s of sides){
    
    tube(link,'#5a3328',.19,[[s*4.39*r,-1.1+s*.81,-2.49*r],[s*2.91*r,-2.35+s*1.15,-4.68*r],[s*1.42*r,-4.47+s*1.02,-4.79*r],[.37*s*r,-6.76+s*.86,-4.17*r]],5)
   }
   parent=link
 }
 profile(parent,green,[[-9.6,2.62,2.92],[-6.91,2.92,3.02]],12)
 ell(parent,sable,0,-12.16,.09,2.66,4.5,2.35)
 for(let s of sides){
   ell(parent,leaf,s*3.45,-8.1,-2,3.55,2.34,1.58,0,0,s*.45)
   box(parent,green,s*2.91,-11.42,-1.98,2.1,8.14,.64,.24,0,0,s*.47)
 }
 ell(parent,brass,0,-8.13,-3.27,1.45,1.5,.87)
 batch()
 // Two extra draws for the whole pair. Neither part writes depth over the eyes.
 for(const [part,opacity,order] of [[lenses,.048,1],[frame,.88,2]]){
   const mesh=part.children[0]
   mesh.material=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity,depthWrite:false,toneMapped:false})
   mesh.castShadow=false;mesh.renderOrder=order
 }
 const contact=new T.Matrix4(),down=new V(0,-1,0),point=(x,y,z)=>new Q().setFromUnitVectors(down,new V(x,y,z).normalize())
 // Two-link salute. The elbow swings wide and the wrist passes in front of the shoulder.
 const goal=new V(-2.2,17.05,13.31),d=goal.length(),dir=goal.clone().normalize(),edge=(29**2-25.2**2+d*d)/(2*d)
 const axis=new V(-1,0,0);axis.addScaledVector(dir,-axis.dot(dir)).normalize()
 const el=dir.clone().multiplyScalar(edge).addScaledVector(axis,Math.sqrt(29**2-edge*edge))
 const salArm=point(...el.toArray()),salLow=point(...goal.clone().sub(el).toArray()),salHand=point(12,8.44,-3.81)
 const salA=point(-20,-20,5),salB=point(6,-6,24),salC=point(7,-1,14)
 const A=[-.306,.39,.59,.08,-.71,-1.005,-.876,-.531],B=[.599,.264,1.27,1.98,1.812,1.088,.449,.323],C=[0,.65,1.22,1.2,.68,.17,-.14,-.14]
 function anim(p,a){
   const f=(p/PI*4%8+8)%8,k=Math.floor(f),t=f-k
   let v=a[k],w=a[(k+1)%8],u=a[(k+7)%8],r=a[(k+2)%8]
   return v+.5*t*(w-u+t*(2*u-5*v+4*w-r+t*(3*(v-w)+r-u)))
 }
 const q0=new Q(),q1=new Q(),q2=new Q(),prev=new Q(),aim=new Q(),flight=new T.Euler()
 const bendX=[.98,1.09,1.01,.87,.51,.23,.059,-.02,-.062,-.078]
 const bendZ=[.74,.86,.81,.68,.45,.19,.042,-.03,-.045,-.039]
 function pose({time=0,dt=0,phase=0,speed=0,jump=0,landing=0,takeoff=0,lean=0,finish=0,salute=0,bobble=0,confidence=0,determined=0,parade=false}={}){
   const J=clamp(jump),S=clamp(salute),F=clamp(finish)*(1-S),v=clamp(speed)*(1-.93*J)*(1-S),pulse=sin(phase),breath=sin(time*2.7)
   const leanSide=lean*.089,L=clamp(landing),spring=sin(PI*pow(L,1.81)),T0=clamp(takeoff),absorb=spring+.54*T0*(1-J)
   const drive=J||finish||S||parade?0:clamp(speed*1.35)
   const b=clamp(bobble),dip=drive*4*b*(1-b),pride=clamp(confidence),focus=clamp(determined)
   const pump=.142*pride+.097*focus
   pelvis.position.set(.94*v*cos(phase),90+v*(-4.4+6.89*pulse*pulse)-6.4*absorb,0)
   pelvis.rotation.set(0,-.11*pulse*v,.039*v*cos(phase)+leanSide*.37)
   spine.rotation.set(.181*v+.132*J-.024*F+.006*breath+.115*absorb,.263*pulse*v-.027*S,-.036*v*cos(phase)+leanSide*.79)
   spine.position.y=3+.236*breath*(1-v)
   spine.rotation.x+=.171*dip-.056*pride+.057*focus
   spine.rotation.z+=.077*dip
   head.rotation.set(-.138*v-.145*J-.012*breath-.061*F-.071*absorb,-.137*pulse*v+.056*sin(1.4*time)*(1-v)*(1-S),-.018*v*cos(phase)-leanSide*.46-.032*F)
   head.rotation.x-=.109*dip+.043*pride+.023*focus
   // Asymmetric blink envelope and subtle expression changes.
   const beat=(time+.52)%4.32-2.65,squint=clamp(1-abs(beat)*(beat<0?15:8.5))
   const blink=(.535-.064*focus-.04*pride)*(1-.948*squint)
   for(const eye of eyes) eye.scale.y=blink
   for(const {s,brow} of brows){brow.rotation.z=s*(.103*focus-.045*pride);brow.position.y=4.85+.36*pride-.29*focus+.14*dip}
   smile.scale.set(.92+.11*pride+.09*F-.13*focus,.69+.26*pride+.21*F-.39*focus,1)
   smile.position.z=.06+.06*focus
   for(const {s,thigh,shin,boot} of legs){
     let p=phase+(s<0?PI:0),a=mix(-.072,anim(p,A),v),b=mix(.152,anim(p,B),v),c=mix(0,anim(p,C),v)
     a=mix(a,s<0?-1.03:.373,J)-absorb*.243;b=mix(b,s<0?1.04:1.156,J)+absorb*.468;c=mix(c,s<0?.121:.94,J)
     thigh.rotation.set(a,0,s*(.024+.068*J+.009*v)+.022*lean)
     shin.rotation.x=b;boot.rotation.set(c-a-b,s*.071*(1-v),-s*.024)
   }
   // The two soles provide foot contacts. Avoid pulling the body down during airborne phases.
   if(J<.33){
     let bottom=0
     pelvis.updateMatrix()
     for(const {thigh,shin,boot} of legs){
       thigh.updateMatrix();shin.updateMatrix();boot.updateMatrix()
       const e=contact.copy(pelvis.matrix).multiply(thigh.matrix).multiply(shin.matrix).multiply(boot.matrix).elements
       const a=boot.children[0].geometry.attributes.position.array
       for(let i=0;i<96;i+=3)bottom=min(bottom,e[1]*a[i]+e[5]*a[i+1]+e[9]*a[i+2]+e[13])
     }
     pelvis.position.y-=bottom
   }
   for(const {s,arm,elbow,hand} of arms){
     let p=phase+(s<0?PI:0)
     const a=.065+v*(.236-.804*sin(p-.124))
     arm.rotation.set(mix(a,s<0?.79:-1.09,J)-.14*F-.19*absorb,0,s*(.109+.077*v+.627*J+.146*F+.107*absorb))
     elbow.rotation.set(-.167-v*(.996+.213*sin(p-.342))-.48*J-.071*F,s*.035,0)
     arm.rotation.x-=pump*sin(p-.124)+.23*dip
     arm.rotation.z+=s*(.26*dip+.061*pride)
     elbow.rotation.x-=pump*.75-.24*dip
     hand.rotation.set(.057,0,-s*.044)
     if(s<0&&S>0){
       q0.copy(arm.quaternion);q1.copy(q0).multiply(elbow.quaternion);q2.copy(q1).multiply(hand.quaternion)
       const alpha=clamp(S/.43),beta=clamp((S-.43)/.57)
       q0.slerp(salA,alpha).slerp(salArm,beta)
       q1.slerp(salB,alpha).slerp(salLow,beta)
       q2.slerp(salC,alpha).slerp(salHand,beta)
       arm.quaternion.copy(q0);elbow.quaternion.copy(q0.invert().multiply(q1));hand.quaternion.copy(q1.invert().multiply(q2))
     }
     hand.scale.set(1-.41*S*(s<0),1+.315*S*(s<0),1)
   }
   // Travelling waves along the plait lag the head turn. Impact briefly lifts the free end.
   prev.copy(head.quaternion)
   for(let i=0;i<plait.length;i++){
     const k=i/9,sw=sin(phase-.36*i),air=clamp((i-2)/5),drop=sin(PI*pow(L,1.05+k))
     const x=bendX[i]+.03*v+air*(.239*v+.679*J+.201*drop+.125*v*sin(2*phase-.41*i))+.018*k*sin(2*time-k)
     const z=bendZ[i]+k*(.052*sin(2*time-3*k)+(.26+.33*pump)*v*sw+.141*lean+.093*dip)
     aim.setFromEuler(flight.set(x,.127*sw*v+.036*sin(time-k),z,'ZXY'))
     plait[i].quaternion.copy(prev.invert().multiply(aim))
     prev.copy(aim)
   }
   belt.rotation.set(.16*spine.rotation.x,.22*spine.rotation.y,0)
   bag.position.y=.33*v*sin(2*phase-.54)+.47*spring-.29*dip
   bag.rotation.x=.014*v*cos(2*phase-.63)+.026*J
 }
 pose()
 return {root,pose}
}


const cap=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>cap(x)**2*(3-2*cap(x))
function canvasArt(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c
}
function mountainSky(){
 return canvasArt(1600,900,(g,w,h)=>{
 const vista=$('vista');if(vista&&vista.naturalWidth){g.drawImage(vista,0,0,w,h);return}
 const {sin,cos,PI}=Math
 let L=g.createLinearGradient(0,0,0,h*.7)
 ;['#3da6e9','#9be1fb','#ffeabe'].forEach((c,j)=>L.addColorStop(j/2,c))
 g.fillStyle=L;g.fillRect(0,0,w,h)
 let sun=g.createRadialGradient(1240,121,15,1240,121,480);sun.addColorStop(0,'#fffedd');sun.addColorStop(.16,'#fffdce7a');sun.addColorStop(1,'#ffeed700');g.fillStyle=sun;g.fillRect(0,0,w,h)
 function rand(i){return Math.abs(1113.175*sin(i*12.345))%1}
 for(let j=0;j<26;j++){
   const x=rand(j)*w,y=rand(j*43)*320
   for(let i=0;i<18;i++){const r=14+rand(i+3*j)*32;g.beginPath();g.ellipse(x+(i-9)*12,y-r*.37,r*1.54,r*.74,0,0,2*PI);g.fillStyle='#fffdf024';g.fill()}
 }
 for(let j=0;j<4;j++){
   const fn=x=>200+j*75+Math.sin(x*.011+j*17)*63+Math.sin(x*.024+j)*12+Math.sin(x*.036+j*18)*12+Math.sin(x*.08)*4+Math.cos(x*.38)*2+rand(x)*7
   g.beginPath();g.moveTo(0,h)
   for(let x=0;x<=w;x+=2)g.lineTo(x,fn(x))
   g.lineTo(w,h);g.closePath()
   let k=g.createLinearGradient(0,105+j*75,0,437+j*75);k.addColorStop(0,['#90bfdc','#6197bf','#367d99','#336b76'][j]);k.addColorStop(.88,'#cce8e0');g.fillStyle=k;g.fill()
   for(let x=0;x<w;x+=5){
    let y=fn(x),z=fn(x+6),s=4+rand(x+1)*19
    if(j===0&&y<198){g.fillStyle='#fffde4c7';g.beginPath();g.moveTo(x,y+1);g.lineTo(x+9,z+1);g.lineTo(x+(y>z?-9:12),z+s);g.fill()}
    if(j===3){g.fillStyle='#407880';g.beginPath();g.moveTo(x-6,y+4);g.lineTo(x,y-s);g.lineTo(x+6,y+6);g.fill()}
   }
 }
 })
}
function metalToken(g,w,h){
 const r=w/2;g.translate(r,r)
 function disk(u,c){g.beginPath();g.arc(0,0,r*u,0,Math.PI*2);g.fillStyle=c;g.fill()}
 const gold=g.createLinearGradient(-r,-r,r,r)
 ;['#fffac7','#ffb724','#fff295','#fc9c08','#da7322'].forEach((c,i)=>gold.addColorStop(i/4,c))
 disk(.99,'#8e5210');disk(.962,gold);disk(.86,'#ffec93');disk(.819,'#c2740d');disk(.765,'#ffba18')
 function star(d,c,offset=0){
  g.beginPath()
  for(let j=0;j<10;j++){
   const a=j*Math.PI/5-Math.PI/2,b=d*(j%2?.5:1)
   g.lineTo(b*Math.cos(a)*r,b*Math.sin(a)*r+offset)
  }
  g.fillStyle=c;g.fill()
 }
 star(.661,'#af5c0b',5);star(.64,'#fffbd3')
}

// Alpine course. Distances in metres, moving strip projection and a live skinned actor.
const sectorNames=['Cedar Trail','Sky Bridge','Snow Pass','Sunset Court']
function inUrdu(s){return s===3||s===4}
function mountainX(d){return 5.4*Math.sin((d-5)*.065)+1.5*Math.sin(d*.123)+.5}
function mountainY(d){return .69*Math.sin((d-8)*.071)+1.18*Math.sin(cap((d-36)/36)*Math.PI)**2+1.35*smooth((d-76)/38)}
let trailSprites
function trailArt(){
 if(trailSprites)return trailSprites
 const {cos,sin,PI}=Math
 const crop=(el,x,y,w,h)=>canvasArt(w,h,g=>g.drawImage($(el),x,y,w,h,0,0,w,h))
 const wood=[crop('forest',0,0,512,506),crop('forest',512,0,512,509),crop('forest',1024,0,512,510),crop('forest',0,512,512,512),crop('forest',512,512,512,512),crop('forest',1024,512,512,512)]
 const manor=[crop('manor',0,0,1536,510),crop('manor',0,512,1536,512)]
 function grad(cols){
  return canvasArt(160,160,g=>{const gr=g.createRadialGradient(80,80,0,80,80,80);cols.forEach((c,i)=>gr.addColorStop(i/(cols.length-1),c));g.fillStyle=gr;g.fillRect(0,0,160,160)})
 }
 const glow=grad(['#fffec6ff','#fff38890','#ffbc3040','#ffdf4800']),shadow=grad(['#241b23de','#181726b4','#101c2350','#02142400'])
 let seed=250770,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const surfaces=[0,1,2].map(i=>canvasArt(1792,672,(g,w,h)=>{
  const tile=$('surface')
  const t=(k,x,y,W,H)=>g.drawImage(tile,k%2*627+4,(k>1?627:0)+5,619,617,x,y,W,H)
  if(i!==1)for(let j=0;j<3;j++)t(1,j*600,0,601,h)
  const start=i===2?0:575,end=w-start,S=end-start
  if(i===0){
    const base=canvasArt(712,h,b=>{
      b.drawImage(tile,5,5,617,617,0,0,712,h)
      b.globalCompositeOperation='destination-out'
      for(let y=0;y<h;y+=2){const n=29+12*sin(y*.04)+rand()*13;b.fillRect(0,y,n,2);b.fillRect(712-n,y,n,2)}
    })
    g.drawImage(base,540,0)
  }else if(i===1){
   t(2,start,0,S,h)
   for(let j=0;j<16;j++){
    let y=j*42;g.fillStyle='#130d0677';g.fillRect(start,y,S,3);g.fillStyle='#ffe99a42';g.fillRect(start,y+3,S,2)
    for(let x of [start+19,end-19]){g.fillStyle='#0c0c0ab0';g.fillRect(x,y+15,4,6)}
   }
  }else for(let j=0;j<3;j++)t(3,j*600,0,600,h)
  if(i!==1)for(let n=0;n<90;n++){
    let x=rand()*w,y=rand()*h,r=rand()*68+25
    g.globalAlpha=.14;for(let off of [0,y<h*.5?h:-h])g.drawImage(shadow,x-r,y-r*.35+off,r*2,r*.74)
  }
  g.globalAlpha=1
  for(let dir of [-1,1]){
   const x=w/2+dir*302
   for(let y=0;y<h;y+=3){
    if(i===0&&rand()<.08)continue
    g.fillStyle=i===2?'#8a55248f':'#fff7cfbe';g.fillRect(x,y,6,3)
    g.fillStyle=i===2?'#ffedc5ad':'#815a2977';g.fillRect(x+10*dir,y,1.8,3)
   }
   for(let y=0;y<h;y+=168){
    g.fillStyle=i===2?'#754f3677':'#fff4c79c';g.fillRect(w/2+dir*98,y,3,60)
   }
   if(i!==1){
     for(let k=0;k<420;k++){
       const u=x+dir*(22+rand()**2*140),v=rand()*h
       g.save();g.translate(u,v);g.rotate(rand()*PI);g.fillStyle=['#73470b70','#ffd4408c','#657e1573','#de811475'][k%4];g.beginPath();g.ellipse(0,0,rand()*5+.5,rand()*2+.4,0,0,2*PI);g.fill();g.restore()
     }
   }
  }
  let sh=g.createLinearGradient(550,0,1250,0);sh.addColorStop(0,'#0e182c6e');sh.addColorStop(.24,'#2a183521');sh.addColorStop(.55,'#ffce750f');sh.addColorStop(.95,'#18232c46');sh.addColorStop(1,'#0815256e');g.fillStyle=sh;g.fillRect(550,0,700,h)
 }))
 const signs=['SKY BRIDGE','SNOW PASS','SUNSET COURT','FINISH'].map((title,i)=>canvasArt(900,130,(g,w,h)=>{
   let bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#137c68');bg.addColorStop(.5,'#084553');bg.addColorStop(1,'#031b36')
   g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#db9b3f';g.lineWidth=9;g.strokeRect(0,0,w,h);g.strokeStyle='#ffe699';g.lineWidth=2;g.strokeRect(10,10,w-20,h-20)
   g.fillStyle='#fff7d8';g.textAlign='center';g.textBaseline='middle';g.font='900 64px sans-serif';g.fillText(title,450,70,615)
   for(let x of [69,831]){g.fillStyle='#fcfcf5';g.beginPath();g.arc(x,65,48,0,PI*2);g.fill();g.drawImage($('badgePic'),x-43,22,86,86)}
 }))
 const banner=canvasArt(160,320,(g,w,h)=>{
   g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(80,h*.8);g.lineTo(0,h);g.closePath();g.clip()
   const bg=g.createLinearGradient(0,0,w,0)
   ;['#082639','#075669','#0d917d','#09354e'].forEach((c,i)=>bg.addColorStop(i/3,c));g.fillStyle=bg;g.fillRect(0,0,w,h)
   g.strokeStyle='#ffc152';g.lineWidth=7;g.stroke()
   g.fillStyle='#fff';g.beginPath();g.arc(80,97,66,0,2*PI);g.fill();g.drawImage($('badgePic'),21,37,118,118)
   g.fillStyle='#ffe6a1';g.textAlign='center';g.font='900 32px sans-serif';g.fillText('FGCC',80,215)
 })
 return trailSprites={wood,manor,shadow,surfaces,signs,banner,glow,token:canvasArt(192,192,metalToken)}
}
function cadetStage(){
 const T=window.THREE
 if(!T||!window.WebGLRenderingContext)return null
 const layer=document.createElement('canvas')
 const opts={alpha:true,antialias:true,powerPreference:'high-performance',premultipliedAlpha:true}
 const ctx=layer.getContext('webgl2',opts)||layer.getContext('webgl',opts)
 if(!ctx)return null
 const renderer=new T.WebGLRenderer({...opts,canvas:layer,context:ctx})
 renderer.setSize(336,504,false);renderer.setClearColor(0,0)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,2/3,.08,18)
 const badge=new T.Texture($('badgePic'));badge.colorSpace=T.SRGBColorSpace;badge.needsUpdate=true
 const actor=makeCadet(T,badge);scene.add(actor.root)
 const sun=new T.DirectionalLight(0xffe2ad,2.15);sun.position.set(-4,6,3)
 const rim=new T.DirectionalLight(0xffecae,2.7);rim.position.set(-4,3,-4)
 scene.add(new T.HemisphereLight(0xfffaff,0xb5a5a4,1.96),sun,rim)
 let lost=false;layer.addEventListener('webglcontextlost',e=>{lost=true;e.preventDefault()})
 return {
 layer,draw(a,yaw,angle,shade){
   if(lost||ctx.isContextLost())return null
   const slope=angle,distance=4.84
   camera.position.set(0,.87+Math.sin(slope)*distance,Math.cos(slope)*distance);camera.lookAt(0,.87,0)
   actor.root.rotation.y=yaw;sun.intensity=2.25-shade;actor.pose(a);renderer.render(scene,camera)
   return layer
 },
 destroy(){
   const used=new Set([badge]);scene.traverse(o=>{if(o.geometry)used.add(o.geometry);if(o.material)for(let m of [].concat(o.material)){used.add(m);if(m.map)used.add(m.map)}})
   used.forEach(o=>o.dispose());renderer.dispose();renderer.forceContextLoss()
 }}
}

// Compact art shared by the mission cards and the runner's tokens.
const jWorlds=[
 ['#102e59','#2879bb','#a1dcff','message','Read the notice','Check the wording','Relay the news','Deliver the message'],
 ['#073641','#07826c','#8df2c6','atom','Collect a sample','Test a prediction','Check the evidence','Share the findings'],
 ['#55291e','#d45b25','#ffd688','set square','Open the scorebook','Check the figures','Review the results','Hand in the scores'],
 ['#0c3348','#267552','#b4e8c0','ہلال','درس کا آغاز','غور و فکر','سبق پر گفتگو','درس کا اختتام'],
 ['#452243','#ac416a','#ffc8dc','قلم','کتاب کا انتخاب','عبارت کی تیاری','جملوں کی درستی','پیغام کی پیش کش'],
 ['#271c58','#6254bd','#d2ceff','globe','Check the news','Meet the reporters','Prepare the bulletin','Go on air'],
 ['#112e49','#216772','#f6df9f','microphone','Meet the panel'],
 ['#0b3050','#167681','#bbecff','compass'],
 ['#112b50','#01689d','#c1f0ff','wing']
]
const jSymbols=[
 'M50 28 Q34 16 9 20 L9 72 Q31 68 50 82 Q70 68 91 72 L91 20 Q68 16 50 28 Z M50 28 L50 81 M22 37 L36 40 M64 40 L78 37 M22 52 L36 55 M64 55 L78 52',
 'M93 50 C93 72 7 72 7 50 C7 28 93 28 93 50 Z M72 88 C54 98 10 22 28 12 C46 2 90 78 72 88 Z M72 12 C90 22 46 98 28 88 C10 78 54 2 72 12 Z',
 'M10 13 L10 85 L90 85 Z M31 55 L31 66 L43 66 Z M53 74 L53 83 M67 76 L67 83 M16 47 L11 47 M16 62 L11 62',
 'M72 79 C18 79 9 26 48 10 C-5 15 -2 92 51 92 Q66 92 72 79 Z M71 14 L77 30 L94 31 L81 42 L86 59 L71 49 L56 59 L61 42 L48 31 L65 30 Z',
 'M11 87 L22 44 L53 26 L74 47 L55 78 Z M13 86 L39 60 M44 50 C57 50 57 65 45 65 C35 65 35 50 44 50 Z M54 25 L67 12 L87 32 L74 46 M11 91 L84 91',
 'M10 50 C10 -3 90 -3 90 50 C90 103 10 103 10 50 Z M50 10 C26 20 26 80 50 90 C74 80 74 20 50 10 Z M12 50 L88 50 M21 25 Q50 34 79 25 M21 75 Q50 66 79 75',
 'M33 23 C33 4 67 4 67 23 L67 46 C67 66 33 66 33 46 Z M18 41 C18 85 82 85 82 41 M50 73 L50 91 M31 91 L69 91',
 'M10 50 C10 -3 90 -3 90 50 C90 103 10 103 10 50 Z M70 28 L56 57 L30 72 L44 43 Z M44 43 L56 57',
 'M50 15 L61 37 L87 40 L68 58 L73 84 L50 72 L27 84 L32 58 L13 40 L39 37 Z'
]
const jCoinCache=[]
function journeyGlyph(s){
 return `<svg viewBox="0 0 100 100" aria-hidden="true" width="20" height="20" class="jr-glyph"><path fill="${s===3?'currentColor':'none'}" stroke="currentColor" stroke-width="${s===3?4:8}" stroke-linejoin="round" stroke-linecap="round" d="${jSymbols[s]}"/>${s===1?'<circle fill="currentColor" cx="50" cy="50" r="7"/>':''}</svg>`
}
function journeyCoin(s){
 if(!jWorlds[s])s=8
 if(jCoinCache[s])return jCoinCache[s]
 const [dark,bright,ice]=jWorlds[s]
 return jCoinCache[s]=canvasArt(192,192,(g,w,h)=>{
   const tau=Math.PI*2
   const disc=(r,fill)=>{g.fillStyle=fill;g.beginPath();g.arc(96,96,r,0,tau);g.fill()}
   const ramp=(clrs,flipped=false)=>{
     const grad=g.createLinearGradient(45,flipped?173:19,143,flipped?19:173)
     clrs.forEach((v,j)=>grad.addColorStop(j/(clrs.length-1),v));return grad
   }
   disc(95,'#633815');disc(93,'#ffefae');disc(91,ramp(['#fff4bf','#ffb831','#f28a16','#fffba0','#df781a']))
   disc(78,ramp(['#8b4514','#f6a426','#fff9b7']));disc(74,dark);disc(70,ramp([ice,bright,dark]))
   g.save()
   for(let i=0;i<56;i++){
     let t=i*tau/56
     g.beginPath();g.arc(96+84*Math.cos(t),96+84*Math.sin(t),i%7?1.65:3.05,0,tau)
     g.fillStyle=i%7?'#7c421f87':'#fffac7';g.fill()
   }
   g.translate(32,32);g.scale(1.28,1.28)
   g.lineCap=g.lineJoin='round'
   let stream=jSymbols[s].split(' '),k=0
   const num=()=>Number(stream[k++])
   g.beginPath()
   while(k<stream.length){
     const cmd=stream[k];stream[k]=stream[k].slice(1)
     switch(cmd[0]){
      case'M':g.moveTo(num(),num());break
      case'L':g.lineTo(num(),num());break
      case'Q':g.quadraticCurveTo(num(),num(),num(),num());break
      case'C':g.bezierCurveTo(num(),num(),num(),num(),num(),num());break
      case'Z':k++;g.closePath();break
     }
   }
   g.strokeStyle=dark;g.lineWidth=s===3?9:12;g.stroke()
   g.lineWidth=s===3?3:s===1?5.8:7.5;g.strokeStyle=g.fillStyle='#fff5c6'
   if(s===3||s===8)g.fill()
   g.stroke()
   if(s===1){g.beginPath();g.arc(50,50,7.5,0,tau);g.fill()}
   g.restore()
   g.beginPath();g.arc(96,96,89,3.43,4.94);g.strokeStyle='#fffbd6';g.lineWidth=3;g.stroke()
 })
}


const jArt=[]
function journeyMural(s){
 if(jArt[s])return jArt[s]
 const [ink,sky,pearl]=jWorlds[s]
 const trees=(n,x,height)=>range(n).map(i=>`<path transform="translate(${x+i*12} ${98+Math.sin(i*.8)*4}) scale(${height*(.47+(.21*i)%1)/40})" d="M0-40l-8 14h5l-9 13h5l-8 13h30L7-13h5L3-26h5Z"/>`).join('')
 const buildings=[
 // A paper plane circles the gate.
 `<path d="M155 94V65H182V55H199V94H244V55H261V65H286V94Z M179 55l11-9 12 9zm61 0 12-9 12 9z"/><path d="M197 76Q222 43 246 76" stroke="currentColor" stroke-width="6" fill="none"/><g stroke="#ffdc83" stroke-width="3"><path d="M189 59v6m63-6v6m-86 5v5m107-5v5"/></g><path d="M96 54q65-34 81-21c16 13-20 23-11 1s48-8 69-16" fill="none" stroke="#fff4c0" stroke-dasharray="4 4" stroke-width="1.5"/>
 <g class="jr-motion"><path fill="#fff9d8" d="m223 17 53-8-28 28-3-12-11 4 4-7z"/><path fill="#f9c25c" d="M276 9 239 22l-5 7 11-4z"/></g>`,
 // Faceted, backlit glasshouse.
 `<path d="M125 90V74l20-18h109l21 18v16z"/><g stroke="currentColor" stroke-width="3" fill="${pearl}"><path d="M156 91V57Q188-9 220 57V91Z"/><path d="M126 90V75l13-17h17v32zm94 0V58h40l15 17v15z"/><path fill="none" d="M188 24v66m-32-33h64m-32-33q-18 14-18 33v33m18-66q18 14 18 33v33m-80-15h149m-134-14v29m93-29v29m14-29v29m12-29v29"/><path d="M179 90V70q9-16 18 0v20Z" fill="currentColor"/></g>
 <g class="jr-motion" fill="none" stroke="#fff8d5" stroke-width="1.6" transform="translate(0 0)"><ellipse cx="253" cy="26" rx="21" ry="7"/><ellipse cx="253" cy="26" rx="21" ry="7" transform="rotate(60 253 26)"/><ellipse cx="253" cy="26" rx="21" ry="7" transform="rotate(-60 253 26)"/><circle cx="253" cy="26" r="2.4" fill="#fff8d5"/></g>`,
 // A marked running track and two flags.
 `<path d="M77 96Q333 37 266 88l-6 8Z"/><g stroke="#fff2b1" stroke-width="1.2" fill="none"><path d="M98 95Q301 48 250 93M148 95Q278 60 232 94M183 95Q271 70 216 94"/><path d="m185 75 29 21m-14-24 28 22m-12-25 24 24"/></g>
 <g stroke="currentColor" stroke-width="2.7"><path d="M170 78V39m86 30V22"/></g><g class="jr-motion"><path fill="#ffe08f" d="m257 22 32 8-32 9zM171 39l28 8-28 8z"/><path fill="#ff823d" d="m257 22 21 6-21 7zM171 39l18 6-18 6z"/></g>
 <path stroke="#fff3c4" stroke-width="1.6" stroke-dasharray="2 3" fill="none" d="M120 44l64-28 40 35zM184 16v32"/><circle cx="184" cy="16" r="3" fill="#fff6cb"/>`,
 // Study courtyard with a crescent.
 `<path d="M131 90V67h19V47h-4l6-9 6 9h-4v20h23Q165 51 199 31Q233 51 221 67H243V47h-4l6-9 6 9h-4v20h17v23Z"/><path d="M199 33V24M175 65h48" stroke="currentColor" stroke-width="3"/><g fill="#ffe9ad">${range(7).map(i=>`<path transform="translate(${159+12*i},74)" d="M0 14V4Q4-5 8 4V14Z"/>`).join('')}<path d="M246 8a17 17 0 1 0 21 24A16 16 0 0 1 246 8Z"/><path class="jr-motion" d="m260 11 2 5 6 .3-5 4 1.5 5-5-3-4 3 1-5-4-4 5-.3z"/></g>`,
 // The library and a luminous quill.
 `<g transform="translate(119 9)"><path d="M8 60H99V76H8Q-6 68 8 60ZM21 43H110V59H21Q6 51 21 43ZM11 27H98V42H11Q-2 34 11 27Z"/><path d="M9 64H96V72H9Q1 68 9 64ZM22 47H108V55H22Q14 51 22 47ZM12 31H96V38H12Q6 35 12 31Z" fill="${pearl}"/><path fill="#fdbd35" d="M39 54h9v21l-5-5-4 5z"/></g><path d="M230 89v-8l5-12h-3v-5h25v5h-3l5 12v8Z"/>
 <g class="jr-motion"><path d="M242 65Q240 19 292 12l-9 19-16 6 13-1-10 10-10 4 6 .6z" fill="#ffedb3"/><path d="M241 67q15-34 44-51" fill="none" stroke="currentColor" stroke-width="2"/></g>`,
 // The radio tower.
 `<path d="M153 86V62h29V49h13V65h17V83h52v11z"/><path stroke="currentColor" fill="none" stroke-width="3.3" d="M214 91l24-62 20 62m-39-15 27-20h-18l25 20zm7-9h25"/><g fill="none" stroke="#ffedae" stroke-width="2.8" stroke-linecap="round" class="jr-motion"><path d="M250 20q11 9 0 19m-25-19q-11 9 0 19m32-26q19 16 0 33m-39-33q-19 16 0 33m46-40q27 23 0 47m-53-47q-27 23 0 47"/></g><circle cx="237" cy="29" r="5" fill="#ffc442"/><path stroke="#ffe29e" stroke-width="4" d="M160 68v8m8-8v8m8-8v8m10-8v8m8-8v8m8-8v8"/>`,
 // Academy parade steps.
 `<path d="M135 90l11-9V50h-8l70-28 70 28h-8v31l10 9Zm17-39v30h12V51zm20 0v30h12V51zm20 0v30h12V51zm20 0v30h12V51zm20 0v30h12V51zm20 0v30h12V51Z" fill-rule="evenodd"/><path d="M208 30V6" stroke="currentColor" stroke-width="2.5"/><path class="jr-motion" d="M209 6q15 4 29 0v13q-13 3-29 0z" fill="#fff4bc"/><circle cx="208" cy="38" r="6" fill="#f9d181"/>`,
 // Free run across Sky Bridge.
 `<path fill="none" stroke="currentColor" stroke-width="4" d="M105 74h211M152 92V25m125 65V24M72 61q48-4 80-35 58 75 125 0 21 21 46 23"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M121 49v25m15-36v36m31-33v33m15-21v21m16-15v15m16-13v13m16-15v15m16-20v20m15-32v32m31-35v35m16-29v29"/><path fill="none" stroke="#ffebad" stroke-dasharray="2 3" stroke-width="3" d="M105 73h210"/><g class="jr-motion" fill="#ffe389">${[184,215,246].map((x,i)=>`<circle cx="${x}" cy="${i===1?25:34}" r="6"/>`).join('')}</g>`
 ]
 return jArt[s]=`<svg class="jr-sky" viewBox="0 0 360 100" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" style="color:${ink}">
 <g fill="${pearl}"><circle cx="210" cy="52" r="48" opacity=".12"/><circle cx="210" cy="52" r="37" opacity=".15"/><path d="M42 100 112 38l15 16 36-32 65 42 40-23 45 24 38-29 25 11v53z" opacity=".34"/><path d="M136 46l27-24 32 21-23-9 5 7-13-9-15 13 4-8Z" opacity=".46"/></g>
 <path fill="currentColor" opacity=".36" d="M0 100 98 56l40 19 88-17 51-15 38 23 45-21v55Z"/>
 <g fill="currentColor">${buildings[s]||buildings[7]}<path d="M0 100L94 86l47-3 65 4 47-4 34 4 73-23v36Z"/>${trees(5,82,27)}${trees(7,290,37)}</g>
 <g fill="#fff6c8"><path d="m115 17 2 5 5 2-5 1-2 6-1-6-6-1 6-2zm186 11 1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/><circle cx="141" cy="13" r="1.3"/><circle cx="103" cy="35" r="1.3"/></g></svg>`
}



// Reusable, resolution-independent course artwork. All paths are rasterised once.
function alpineProps(){
 if(alpineProps.cache)return alpineProps.cache
 let g
 const {sin,cos,PI}=Math,tau=2*PI
 function art(w,h,fn){return canvasArt(w,h,ctx=>{
   g=ctx;g.lineJoin=g.lineCap='round';fn()
   g=null
 })}
 function save(x,y,fn,s=1,r=0,sy=s){
   g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(s,sy);fn();g.restore()
 }
 function stops(v,a){a.forEach((c,i)=>v.addColorStop(i/(a.length-1),c));return v}
 const lin=(x,y,u,v,...cs)=>stops(g.createLinearGradient(x,y,u,v),cs)
 const gx=(a,b,...cs)=>lin(a,0,b,0,...cs),gy=(a,b,...cs)=>lin(0,a,0,b,...cs)
 function paint(c,o,w){
   if(c){g.fillStyle=c;g.fill()}
   if(o){g.strokeStyle=o;g.lineWidth=w||1;g.stroke()}
 }
 function path(p,c,o,w){
   g.beginPath();g.moveTo(p[0],p[1])
   for(let i=2;i<p.length;){
     let t=p[i++]
     if(t==='q'){g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);i+=4}
     else if(t==='c'){g.bezierCurveTo(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5]);i+=6}
     else if(t==='z')g.closePath()
     else g.lineTo(t,p[i++])
   }
   paint(c,o,w)
 }
 function rect(x,y,w,h,c,r=0,o=null,l=1){
   g.beginPath()
   if(r&&g.roundRect)g.roundRect(x,y,w,h,r)
   else g.rect(x,y,w,h)
   paint(c,o,l)
 }
 function oval(x,y,rx,ry,c,o,l,a=0){
   g.beginPath();g.ellipse(x,y,rx,ry,a,0,tau);paint(c,o,l)
 }
 function shine(x,y,r,c='#ffb026'){
   const gr=stops(g.createRadialGradient(x,y,0,x,y,r),['#fffadf',c+'89',c+'2b',c+'00'])
   oval(x,y,r,r,gr)
 }
 function star(x,y,r,c,n=5,b=.44,o,w){
   let p=[]
   for(let i=0;i<2*n;i++){let t=PI*i/n,k=i%2?b:1;p.push(x+sin(t)*r*k,y-cos(t)*r*k)}
   p.push('z');path(p,c,o,w)
 }
 const ink='#142237',sun='#ffd25a',cream='#fff8d5',gold='#c57420'
 const brass=(x,w)=>gx(x,x+w,'#6e3719','#ffc646','#ffffbc','#ef9727','#84421c','#ffd05f')
 const metal=(x,w)=>gx(x,x+w,'#0e1728','#557b84','#174259','#102437','#4f7a7b')
 function lamp(x,y,r){
   shine(x,y,Math.min(4*r,y>0?y:4*r));oval(x,y,r,r,'#ffdd68','#c76915',.2*r);oval(x,y-r*.2,r*.73,r*.75,'#ffffe0')
 }
 const kite=art(270,450,()=>{
   const trail=[135,237,'c',104,292,232,303,165,358,'c',137,380,61,362,55,436]
   path(trail,null,'#7e2729',9)
   path(trail,null,'#ffbd29',5)
   for(let [x,y,r] of [[135,266,-.52],[178,313,-.6],[160,361,.93],[82,387,.86],[55,429,.33]]){
     save(x,y,()=>{
       path([-25,-11,0,-4,25,-12,21,0,24,11,0,5,-26,13,-20,0,'z'],gy(-9,12,'#ff9532','#e2361e','#94213a'),'#78263c',2)
       oval(0,0,6,6,sun)
     },.96,r)
   }
   path([135,6,261,98,135,248,9,98,'z'],gy(6,244,'#ff933d','#f04224','#b81036'),'#71202f',5)
   path([135,10,135,101,13,98,'z'],gy(10,100,'#fff68b','#ffab23'))
   path([135,100,257,98,135,244,'z'],gy(98,239,'#ffbe22','#f37700'))
   path([135,10,257,98,135,244,13,98,'z'],null,cream,3)
   path([13,98,'q',122,49,257,98],null,'#6a172f7a',4)
   path([135,11,135,243],null,'#7b153984',4)
   for(let s of [-1,1])save(135,101,()=>{
     path([0,-63,78,-2,0,100,'z'],s<0?'#086468':'#073856',sun,4)
     path([63,38,98,-6,70,-30,110,-3,'z'],cream)
   },s,0,1)
   star(135,103,43,cream,4,.36);star(135,102,23,sun,4,.31)
   oval(115,48,5,21,'#fff7bd89',null,0,.75)
 })
 const balloons=art(340,448,()=>{
   for(let xx of [76,118,222,264])path([xx,290,170+(xx-170)*.26,385],null,'#43221a',3.6)
   rect(145,358,50,22,'#1e3742',3)
   path([169,348,'q',195,371,170,385,'q',144,368,169,348],sun)
   shine(170,364,46)
   const hull=[170,12,'c',66,12,9,65,9,150,'c',9,251,105,291,133,349,207,349,'c',235,291,331,251,331,150,'c',331,65,274,12,170,12,'z']
   path(hull,'#c44520','#783820',4)
   for(let i=0;i<10;i++){
     const x=Math.sin((i/10-.5)*PI),y=Math.sin(((i+1)/10-.5)*PI)
     const pal=[['#db5c32','#d3311f'],['#fff697','#e6911a'],['#05a9a6','#145376'],['#fffbbe','#ee991e'],['#e75524','#ab2933']]
     const colors=pal[i<5?i:9-i]
     const band=[170,12,'c',170+x*104,12,170+x*161,65,170+x*161,150,'c',170+x*161,251,170+x*65,291,170+x*37,349,170+y*37,349,'c',170+y*65,291,170+y*161,251,170+y*161,150,'c',170+y*161,65,170+y*104,12,170,12]
     path(band,gy(12,349,...colors),'#62342548',1.5)
   }
   g.save();path(hull);g.clip()
   path([-20,114,'q',169,175,360,114,360,216,'q',169,278,-20,216,'z'],gy(120,253,'#07364e','#0c7572','#07364e'),sun,7)
   for(let i=-3;i<=3;i++){
      const x=165*sin(i*.467),y=196-x*x*.00107
      save(x+170,y,()=>{
        star(0,0,i===0?39:24,cream,i===0?5:4,.43)
      },cos(i*.35),-.0021*x,1)
   }
   path(hull,gx(8,330,'#4d1b1624','#ffffff2d','#ffffff00','#3012302b','#160c2f94'))
   path(hull,gy(9,349,'#fffec36e','#fff7b200','#5a151200','#200f29aa'))
   oval(80,74,18,61,'#fffacc2c',null,0,.71);g.restore()
   rect(122,334,96,21,metal(122,96),6,'#46261e',2)
   rect(124,336,92,5,brass(125,90),2)
   path([136,385,204,385,195,437,145,437,'z'],brass(141,61),'#4b2a1e',4)
   for(let j=0;j<5;j++)path([143+j,397+j*8,198-j,397+j*8],null,'#51261099',3)
   rect(132,380,76,14,gy(380,394,'#ffda71','#7e471f'),4,'#40271b',3)
 })


 const snowGate=art(420,312,()=>{
   for(let x of [61,359]){
      rect(x-16,12,32,278,metal(x-16,32),6,ink,3)
      rect(x-22,230,44,21,brass(x-22,44),4)
      rect(x-20,254,40,47,metal(x-20,40),4)
      rect(x-34,288,68,19,metal(x-34,68),4)
      rect(x-34,288,68,6,'#dcf4ff',2)
      rect(x-19,14,38,24,brass(x-19,38),6)
   }
   rect(9,33,402,196,gy(35,233,'#a26328','#4b322e','#61351e'),15,'#44252c',5)
   rect(12,31,396,183,gy(30,214,'#ffba44','#ffe9c4','#f5be90'),9)
   rect(19,37,382,168,gy(37,205,'#fa531e','#dc311f','#ad1820'),6,'#8e2619',3)
   for(let x of [37,149,261]){
     path([x,61,x+64,61,x+124,124,x+64,188,x,188,x+58,124,'z'],'#661427')
     path([x,55,x+64,55,x+124,119,x+64,182,x,182,x+58,119,'z'],gy(55,182,'#fffdf2','#fffadf','#e9e0de'))
   }
   for(let j=0;j<14;j++){
     const y=50+j*11
     path([19,y,'q',113,y+6,249,y+2,'q',344,y-2,401,y+2],null,'#9806011f',1.7)
   }
   for(let x of [34,386])for(let y of [55,190])oval(x,y,5,5,brass(x-5,10),'#682517',2)
   for(let x of [61,359])lamp(x,20,13)
   path([8,55,'q',-2,29,29,27,'c',81,27,79,11,126,22,'q',183,32,217,24,'q',291,12,333,29,383,25,'q',421,24,410,58,'q',375,47,340,48,'q',286,50,231,44,'q',210,59,177,47,'q',146,43,129,51,'q',97,43,70,50,65,61,52,49,29,50,'z'],gy(19,61,'#ffffff','#edfaff','#9bcde8'))
 })
 const flag=art(184,472,()=>{
   rect(9,15,17,452,metal(9,17),2)
   rect(7,163,21,125,gy(163,288,'#006b9c','#0879ac','#003667'),2)
   for(let y of [20,174,251,358,433])rect(6,y,23,17,brass(6,23),3)
   oval(17,14,12,12,brass(5,24))
   const shape=[26,24,'c',88,9,117,54,179,33,151,96,178,165,'c',121,179,81,135,26,155,'z']
   path(shape,gx(24,176,'#073166','#0c84c2','#104d92','#116fb2','#092c7b'),'#032c59',3)
   path([26,24,'c',88,9,117,54,179,33,171,51,'c',118,70,83,24,26,41,'z'],sun)
   path([26,155,'c',81,135,121,179,178,165,173,152,'c',124,164,85,122,26,142,'z'],sun)
   star(84,90,46,cream,4,.4);star(84,90,22,'#ffd451',4,.4)
   path(shape,gx(26,176,'#fff0b300','#fff6bd49','#20155a45','#ffe3aa18'))
 })
 const starGlow=art(96,96,()=>{
    shine(48,48,47);star(48,48,32,'#ffed80',8,.182)
    star(48,48,46,'#ffffe0',4,.195);oval(48,48,6,6,'#ffffff')
 })
 const arch=art(950,570,()=>{
    const blue='#08283c'
    for(let s of [-1,1])save(s>0?0:950,0,()=>{
      rect(24,47,52,516,metal(24,52),5,blue,5)
      for(let x of [27,66])rect(x,84,5,465,sun)
      path([67,216,'q',20,59,210,76,'q',81,82,67,216],gy(69,175,'#ffdf96','#986224'),gold,3)
      for(let k of [136,427,501])rect(16,k,68,15,brass(16,68),3,blue,3)
      rect(9,530,82,36,metal(9,82),6,blue,3)
      rect(8,519,84,17,brass(8,84),3)
      rect(14,57,71,55,metal(14,71),4,blue,4)
      rect(9,61,81,12,brass(9,81),2)
      rect(3,94,94,19,brass(3,94),1,blue,3)
      rect(27,21,46,37,gy(21,58,'#f7ab3c','#fff9b8','#ed8c1b'),3,blue,5)
      path([14,23,50,5,87,23,'z'],brass(14,73),blue,3)
      lamp(50,38,12)
      for(let k=0;k<5;k++)lamp(50,182+k*51,10)
      path([4,79,98,81,158,144,99,135,71,157,'z'],gy(86,151,'#b6292e','#f25a31','#8f1524'),'#652822',4)
      path([14,78,68,109,113,121],null,'#ffc157',4)
    },s,0,1)
    path([42,58,'q',475,5,908,58,908,135,'q',475,82,42,135,'z'],gy(23,135,'#2d1423','#08384e','#086869','#00273b'),blue,9)
    for(let y of [56,124]){
       path([40,y,'q',475,y-53,910,y],null,'#be6b22',9)
       path([40,y-2,'q',475,y-55,910,y-2],null,'#ffe38c',3)
    }
    for(let x=75;x<910;x+=48){
       const y=65+((x-475)/435)**2*26.5
       star(x,y,18,'#ffe27d',4,.27)
       shine(x,y,26)
    }
    save(475,67,()=>{
       for(let s of [-1,1])save(0,0,()=>{
         for(let k=0;k<3;k++){
           let y=k*16,x=155-k*21
           path([33,y-24,x,y-38,'q',x-11,y-24,x-22,y-19,31,y+2,'z'],gy(y-38,y,'#fff4ba','#f7b33c','#b16a17'),blue,2)
         }
       },s,0,1)
       oval(0,0,63,63,gy(-60,60,'#fff89b','#d58125','#fff582'),blue,6)
       oval(0,0,51,51,gy(-55,55,'#0c6673','#082b46'),blue,3)
       star(0,0,43,gy(-43,43,'#fff9ce','#ffc837','#efa42d'),5,.51,cream,2)
       star(0,0,24,cream,4,.3)
       shine(-21,-24,28)
    })
 })


 const pacer=[],bird=[]
 for(let frame=0;frame<8;frame++){
   const swing=sin(frame*PI/4),drag=cos(frame*PI/4)
   pacer.push(art(250,164,()=>{
     save(125,84+3*swing,()=>{
       for(const s of [-1,1])save(0,0,()=>{
         const sweep=-.04+.426*swing
         save(21,-3,()=>{
           path([0,-15,28,-29,50,-29,39,-3,17,14,0,14,'z'],metal(0,53),ink,2)
           for(let k=3;k>=0;k--){
             const y=-27+13*k,x=94-10*k
             const rise=y+drag*6+k*4-6
             path([17,y,x,rise,x-7,rise+15,23,y+16,'z'],gy(y-6,y+14,'#fff4be','#ffb830','#b15716'),ink,3)
             path([28,y+2,x-4,rise+2],null,'#fff7c9',2)
           }
           path([1,-13,28,-33,74,-35,39,-11,23,12,2,14,'z'],gy(-34,15,'#ffffb1','#f4a226','#9a5014'),ink,3)
           path([25,-21,38,-25,28,-11,16,1,'z'],'#0a687f')
           path([26,-18,35,-22,24,-8],null,'#99ffff',2)
           oval(12,2,12,12,'#103643',ink,2)
           oval(12,2,7.5,7.5,'#16deee','#6eebff',2)
         },1,sweep)
         path([6,12,35,44,14,36,0,44,'z'],gy(8,45,'#ffda60','#b45c1a'),ink,2)
       },s,0,1)
       oval(0,1,35,34,gy(-30,35,'#fffdbb','#ffcd38','#a4491c'),ink,3)
       path([-31,-14,-20,-35,0,-23,20,-35,31,-14,'z'],brass(-31,62),ink,2)
       path([-30,-10,'q',0,-19,30,-10,'q',29,21,0,21,'q',-29,21,-30,-10,'z'],gy(-18,23,'#354f62','#081528','#09354a'),ink,3)
       for(let x of [-14,14]){
         oval(x,3,5,9,'#61fffb','#118db3',2)
         shine(x,3,17,'#0be8ff')
         oval(x,1,2,5,'#eeffff')
       }
       path([-10,14,0,9,10,14,0,29,'z'],brass(-10,20),ink,2)
       star(0,-21,9,cream,4,.43)
     })
   }))
   bird.push(art(222,144,()=>{
     const rise=swing*33-3
     path([128,80,168,76,183,64,'q',164,44+rise*.67,196,40+rise*.9,163,40+rise*.9,168,36+rise*.9,131,51+rise*.63,115,81,'z'],'#4b3928')
     path([11,81,30,72,75,76,'q',139,56,162,71,190,59,201,65,209,71,202,73,182,75,161,81,142,89,84,87,48,82,18,94,'z'],gy(59,94,'#79613c','#392b26','#191525'))
     path([173,66,'q',186,55,200,64,200,70,171,79,'z'],gy(61,79,'#ffe9ca','#ceb389'))
     path([197,65,215,69,207,75,197,72,'z'],sun)
     oval(192,65,2,2,'#1f1223')
     const tip=54+rise
     path([139,76,'q',103,52+rise*.74,58,tip+5,9,tip-5,23,tip+7,6,tip+6,28,tip+17,19,tip+21,41,tip+24,32,tip+29,59,tip+30,55,tip+35,71,tip+34,65,tip+40,90,tip+37,'q',118,91,139,82,'z'],gy(tip-4,tip+34,'#a17143','#51311f','#251d27'),'#3f352f',2)
     path([24,tip+7,65,tip+16,'q',103,50+rise*.67,131,74],null,'#ca9565',3)
   }))
 }
 return alpineProps.cache={kite,balloons,snowGate,flag,pacer,arch,bird,star:starGlow}
}



function alpineCache(){
 if(alpineCache.art)return alpineCache.art
 const t=trailArt(),extras=alpineProps()
 const take=(im,x,y,w,h,z=1)=>canvasArt(Math.round(w*z),Math.round(h*z),(g,a,b)=>g.drawImage($(im),x,y,w,h,0,0,a,b))
 const pine=take('highlands',54,0,396,496,.88),rock=take('highlands',513,133,480,348,.73),cabin=take('highlands',1012,0,523,480,.84)
 const tree=take('highlands',0,504,530,516,.87),light=take('highlands',677,493,139,521,.85),tower=take('highlands',989,494,546,515)
 const snow=canvasArt(1024,384,(g,w,h)=>{
    g.drawImage($('surface'),0,0,624,624,0,0,w,h)
    const q=g.createLinearGradient(0,0,w,0)
    ;['#839bcb','#bfd5ea','#e2f2ff','#ffffff','#e1f0ff','#aec9ed','#839cbb'].forEach((c,i)=>q.addColorStop(i/6,c))
    g.globalAlpha=.93;g.fillStyle=q;g.fillRect(0,0,w,h);g.globalAlpha=1
    let seed=244,r=()=>((seed=seed*16807%2147483647)/2147483647)
    for(let i=0;i<1650;i++){g.fillStyle=i%3?'#5494ce1a':'#ffffff99';g.fillRect(r()*w,r()*h,1+2*r(),1+r()*3)}
    for(const x of [342,682]){
       g.fillStyle='#206c9b64';g.fillRect(x,0,3,h)
       g.fillStyle='#d45442ac';for(let i=0;i<8;i++)g.fillRect(x,i*48,3,24)
    }
    g.fillStyle='#4995d74a'
    for(let y=0;y<h;y+=64)for(let x of [455,568])g.fillRect(x,y,2,21)
 })
 const hurdle=canvasArt(400,186,(g,w,h)=>{
   for(let x of [24,376]){
     g.fillStyle='#37221c';g.fillRect(x-12,166,24,20)
     g.fillStyle='#ffc354';g.fillRect(x-11,166,22,7)
     g.fillStyle='#192e3b';g.fillRect(x-9,35,18,137)
     g.fillStyle='#83b4b9';g.fillRect(x-8,35,6,130)
     g.fillStyle='#f99e3e';g.fillRect(x-10,130,20,23)
   }
   g.fillStyle='#62261e';g.fillRect(0,11,w,45);g.fillStyle='#fff4d8';g.fillRect(0,8,w,38)
   g.fillStyle='#d94425'
   for(let x=0;x<389;x+=67){g.beginPath();g.moveTo(x+23,8);g.lineTo(x+59,8);g.lineTo(x+36,46);g.lineTo(x,46);g.fill()}
   g.fillStyle='#fff3b6';g.fillRect(0,4,w,6);g.fillStyle='#220f143a';g.fillRect(0,37,w,9)
 })
 const posts=[['#633623','#be895a'],['#203347','#698591'],['#392a41','#80657a']].map(([dark,bright])=>canvasArt(48,216,(g,w,h)=>{
    const q=g.createLinearGradient(0,0,w,0)
    q.addColorStop(0,bright);q.addColorStop(.17,'#ffd080');q.addColorStop(.2,bright);q.addColorStop(.65,dark);q.addColorStop(1,'#221522')
    g.fillStyle=q;g.fillRect(4,6,w-8,h-6);g.fillStyle='#edb968';g.fillRect(0,0,w,9);g.fillRect(2,21,w-4,5)
 }))
 const gates=t.signs.map((sign,i)=>canvasArt(800,600,g=>{
    if(i===3){g.drawImage(extras.arch,0,120,800,480);g.drawImage(sign,228,188,344,50);return}
    for(let k of [81,719]){
      g.drawImage(posts[i],k-19,68,38,532)
      g.fillStyle='#ffb73c'
      for(let y of [116,206,514,569])g.fillRect(k-22,y,44,9)
      g.drawImage(t.glow,k-47,28,94,94)
      g.strokeStyle='#744524';g.lineWidth=16;g.beginPath();g.moveTo(k,285);g.lineTo(k+(k<400?102:-102),194);g.stroke()
    }
    g.drawImage(sign,50,93,700,101)
 }))
 const arrow=canvasArt(230,140,(g,w,h)=>{
   for(let y of [0,66]){
     g.beginPath();g.moveTo(115,y);g.lineTo(230,y+33);g.lineTo(230,y+68);g.lineTo(115,y+37);g.lineTo(0,y+68);g.lineTo(0,y+33);g.closePath()
     g.fillStyle='#ffd548';g.fill();g.strokeStyle='#fff9b7';g.lineWidth=4;g.stroke()
   }
 })
 const stripe=canvasArt(600,60,g=>{g.fillStyle='#fffde5';g.fillRect(0,0,600,60);g.fillStyle='#122e48';for(let i=0;i<20;i++)g.fillRect(i*30,i%2*30,30,30)})
 const season=[take('panorama',0,0,1254,627),take('panorama',0,627,1254,627)]
 const sunset=canvasArt(1024,384,(g,w,h)=>{
  g.drawImage(t.surfaces[2],0,0,w,h)
  g.fillStyle='#c6663a46';g.fillRect(0,0,w,h)
  let s=g.createLinearGradient(0,0,w,0);s.addColorStop(0,'#30123799');s.addColorStop(.49,'#ffb34717');s.addColorStop(1,'#251132ba')
  g.fillStyle=s;g.fillRect(0,0,w,h)
 })
 const materials=[t.surfaces[0],canvasArt(640,672,g=>g.drawImage(t.surfaces[1],576,0,640,672,0,0,640,672)),snow,sunset]
 const flakes=canvasArt(28,28,g=>{g.fillStyle='#fff';g.beginPath();g.arc(14,14,11,0,7);g.fill()})
 return alpineCache.art={...t,...extras,pine,rock,cabin,tree,light,tower,posts,hurdle,gates,arrow,stripe,season,materials,flakes}
}
let warmPending=false
function warmRoute(){
 if(warmPending||!window.requestAnimationFrame||!$('vista')?.decode)return
 warmPending=true
 const queue=fn=>(window.requestIdleCallback?window.requestIdleCallback(fn,{timeout:1900}):setTimeout(fn,80))
 Promise.all(['vista','badgePic','panorama','highlands','manor','forest','surface','actorAtlas'].map(id=>$(id).decode())).then(()=>{
   queue(()=>{trailArt();queue(()=>{alpineProps();queue(()=>{alpineCache()})})})
 }).catch(()=>{warmPending=false})
}



let readyRig=null,rigRelease=0,retry3D=0
function releaseRig(v){
 if(!v)return
 if(readyRig&&readyRig!==v)readyRig.destroy()
 readyRig=v
 clearTimeout(rigRelease)
 rigRelease=setTimeout(()=>{if(readyRig===v){readyRig=null;v.destroy()}},45000)
}
function getRig(){
 if(Date.now()<retry3D)return null
 clearTimeout(rigRelease)
 const cached=readyRig;readyRig=null
 return cached||cadetStage()
}
function stadium3D(canvas,s,objects,athletic=false){return alpine(canvas,s,objects,true,athletic)}
function field2D(canvas,s,objects){return alpine(canvas,s,objects,false,typeof timed!=='undefined'&&timed)}
function alpine(canvas,subject,objects,hd,free=false){
 const {sin,cos,PI,abs,max,min,floor}=Math,parade=subject===6
 const g=canvas.getContext('2d',{alpha:false,desynchronized:true}),art=alpineCache(),atlas=$('actorAtlas')
 let rig=null,layer=null
 const hasHost=!!canvas.parentNode
 const styleIdx=parade?6:free?8:active?.mixed?7:subject
 const coin=journeyCoin(styleIdx)
 const subjectCoins=active?.mixed?active.items.map(v=>journeyCoin(v.s)):null
 let quality=hd?0:1,slow=0,fast=0,frames=0,total=0
 function dropLayer(keep=false){
    layer?.remove();layer=null
    if(rig){const old=rig;rig=null;if(keep)releaseRig(old);else setTimeout(()=>old.destroy(),45)}
 }
 // The actor is a transparent GPU layer. Keep it out of the 2D readback path.
 if(hd&&hasHost)try{
   rig=getRig()
   if(rig){
     layer=rig.layer;layer.setAttribute('aria-hidden','true')
     layer.className='playerModel'
     if(!parade)canvas.after(layer)
   }
 }catch(e){dropLayer()}
 const signs=inUrdu(styleIdx)?(art.urSigns||(art.urSigns=art.gates.map((src,i)=>canvasArt(800,600,g=>{
   g.drawImage(src,0,0)
   const finish=i===3
   const y=finish?213:144,H=finish?40:80,W=finish?252:510
   g.fillStyle='#084452';g.fillRect(400-W/2,y-H/2,W,H)
   g.font='bold '+(finish?28:57)+'px Naskh,serif';g.fillStyle='#fff9e8';g.direction='rtl';g.textAlign='center';g.textBaseline='middle'
   g.fillText(['معلق پل','برفانی درہ','صحنِ شام','اختتام'][i],400,y+H*.06,W*.95)
 })))):art.gates
 let seed=48271+styleIdx*101,rnd=()=>((seed=seed*16807%2147483647)/2147483647),pieces=[],dust=[]
 const add=(kind,d,x,h,i=0,tex=null,y=0)=>pieces.push({kind,d,x,h,i,tex,y,ox:mountainX(d)+x,oy:mountainY(d)+y})
 for(let k=0;k<objects.length;k++){
    const o=objects[k];add(o.type,o.d,o.x,o.h||0,k)
    pieces[pieces.length-1].o=o
 }
 for(let side of [-1,1]){
   for(let d=-2;d<35;d+=3.78){
      add('tree',d,side*(5.68+rnd()*2.9),7.1+rnd()*4.3,0,art.wood[rnd()<.18?2:rnd()<.55?1:0],-.19)
      add('tree',d+1.1,side*(3.95+rnd()*.66),.88+rnd()*.88,0,art.wood[3+floor(rnd()*3)],-.08)
   }
   for(let d=0;d<36;d+=3)add('fence',d,side*3.4,.95)
   for(let d=36;d<=72;d+=2)add('rope',d,side*3.2,1.18)
   for(let d of [3,15,27,116,128,140])add('banner',d,side*3.73,3.8)
   for(let d=72;d<108;d+=4){
      add('snowflag',d,side*3.33,1.53)
      add('tree',d+.6,side*(4.64+rnd()*1.4),.9+rnd()*1.1,0,art.rock,-.072)
      if((d+side*4)%12!==0)add('tree',d+1.65,side*(6.55+rnd()*1.64),5.55+rnd()*2.1,0,art.pine,-.11)
   }
   add('tree',side<0?82:96,side*6.92,4.65,0,art.cabin,-.065)
   for(let d=108;d<153;d+=5){
      add('lantern',d,side*3.72,3.84)
      if(d%10===3)add('tree',d+1.5,side*6.95,6.82,0,art.tree,-.165)
      if(d%10===8)add('tree',d+.3,side*4.56,1.18,0,art.wood[3],-.064)
   }
   add('wing',153,side*15,6.18,0,art.manor[0],-.16)
 }
 add('tower',157,0,12.4,0,art.tower,-.12)
 for(let i=0;i<4;i++)add('gate',36*(i+1),0,6,i)
 pieces.sort((a,b)=>b.d-a.d)
 let w=0,h=0,clock=0,focusX=0,camHeight=0,jolt=0,heading=0,dist=0,focal=0,origin=0,horizon=0,base=0,D=0,grade=0,cw=0,ch=0,sized=false
 const pp=(d,x=0,y=0)=>{
   const delta=d-D,p=focal/max(.18,dist+delta)
   return {x:w*.5+(mountainX(d)-origin+x-heading*delta)*p,y:horizon+(camHeight-mountainY(d)-y)*p,p}
 }
 function img(pic,x,y,W,H){if(W>0&&H>0&&x+W*.5>0&&x-W*.5<w&&y>0&&y-H<h)g.drawImage(pic,x-W*.5,y-H,W,H)}
 function shade(b,width,len,a=.77){
    const alpha=g.globalAlpha;g.globalAlpha*=a;img(art.shadow,b.x,b.y+len*b.p*.47,width*b.p,len*b.p);g.globalAlpha=alpha
 }
 function floorPass(){
   let d=D-dist+max(1.16,(camHeight-mountainY(D))*.86*focal/(h-horizon)),tail=pp(d)
   const end=min(175,D+55),density=h/[133,99,77][quality],left=0
   for(let n=0;d<end&&n<197;n++){
      const z=dist+d-D
      let step=cap(z*z/(focal*max(1.55,camHeight-mountainY(d)))*density,.014,2.9)
      if(tail.y>h*1.15)step=max(.11,step)
      const zone=d<36?0:d<72?1:d<108?2:3,tile=floor(d/7)
      const stop=min(d+step,(tile+1)*7,zone<3?(zone+1)*36:180)
      const next=pp(stop)
      const y1=next.y,y2=tail.y
      if(y1<=h+1&&y2>=y1&&y2>=0){
        const tex=art.materials[zone],L=tex.height
        const W=(zone===1?3.27:9.143)*(tail.p+next.p),X=(next.x+tail.x-W)*.5,H=y2-y1
        const sy=max(0,(1-(stop/7-tile))*L)
        const j=max(0,-X/W),k=min(1,(w-X)/W)
        const sourceH=max(.1,min(L-sy,(stop-d)*L/7))
        if(k>j)g.drawImage(tex,j*tex.width,sy,(k-j)*tex.width,sourceH,X+j*W-.4,y1-.57,W*(k-j)+.85,H+1.26)
      }
      tail=next;d=stop
   }
 }
 function link(b,c,width,color){
   g.lineWidth=width;g.strokeStyle=color;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(c.x,c.y);g.stroke()
 }
 function rails(b,m,bridge){
   const {d,x}=b,up=bridge?1.02:.74,increment=bridge?2:3
   const next=pp(d+increment,x)
   const p=m.p,W=max(1,.069*(p+next.p)*.5)
   if(bridge&&d<72||!bridge&&d<36){
     const left=m.x,right=next.x,low=m.y,far=next.y
     g.lineWidth=W;g.strokeStyle=bridge?'#55311c':'#5c341b';g.beginPath()
     for(let i=1;i<=2;i++){g.moveTo(left,low-up*p*i*.5);g.lineTo(right,far-up*next.p*i*.5)}
     g.stroke()
     if(d-D<14){
       g.lineWidth=max(.7,W*.36);g.strokeStyle='#ffd18e';g.stroke()
     }
     if(bridge){
       const r=1.63+3.33*((d-54)/18)**2,r2=1.63+3.33*((d-52)/18)**2
       g.strokeStyle='#122736';g.lineWidth=max(1,W*.81);g.beginPath();g.moveTo(left,low-up*p);g.lineTo(left,low-r*p);g.lineTo(right,far-r2*next.p);g.stroke()
       if(d-D<17){g.strokeStyle='#d8b176';g.lineWidth=max(.6,W*.24);g.stroke()}
     }
   }
   img(art.posts[+bridge],m.x,m.y,p*.202,b.h*p)
 }
 function drawGate(b,m){
    const p=m.p,X=m.x,Y=m.y
    if(b.d-D<-.35)return
    if(b.i===3){
       img(art.stripe,X,Y+p*.12,6.48*p,max(1,.16*p))
       img(signs[3],X,Y,7.99*p,6.0*p)
    }else img(signs[b.i],X,Y,8*p,6*p)
 }
 function hurdle(b,m,a){
   const {x,d,o}=b,p=m.p,delta=d-D
   const fall=o.bump?smooth((clock-(o.born??0))/.36):0
   const slalom=o.slalom
   if(delta>19||delta<-.98||m.x<-p||m.x>w+p)return
   if(!slalom&&!o.bump&&delta>.65&&delta<13){
      const cue=pp(d-(a.pace||5.55)*.42,x)
      const scale=cue.p
      const k=g.globalAlpha
      if(abs(x-a.x)>1.08)g.globalAlpha*=.48
      if(d>=36&&d<72)img(art.glow,cue.x,cue.y+.24*scale,1.88*scale,.51*scale)
      img(art.arrow,cue.x,cue.y+.13*scale,1.2*scale,.35*scale)
      g.globalAlpha=k
   }
   shade(m,2.24,.253,.75)
   const width=1.86*p,height=p*(slalom?1.36:.793)
   if(slalom){
     g.save();g.translate(m.x,m.y);g.scale(o.left?-1:1,1)
     g.drawImage(art.snowGate,-width*.5,-height*(1-.84*fall),width,height*(1-.84*fall));g.restore()
   }else img(art.hurdle,m.x,m.y-.045*p*fall,width,height*(1-.86*fall))
 }
 function token(b,m,a){
    const {o,d,i}=b,p=m.p,delta=d-D
    if(delta<-.75||delta>19)return
    if(o.taken){
      const t=(clock-o.picked)/.36
      if(!o.picked||t>1||reduce)return
      for(let j=0;j<5;j++){
        const z=j*1.257,r=(.11+t*.64)*p
        g.globalAlpha=1-t
        img(art.star,m.x+r*cos(z),m.y-p*(b.h+.62*t)+r*sin(z),p*.18,p*.18)
      }
      return
    }
    const magnet=a.magnet?smooth(1-delta/5):0
    const x=m.x+(a.x-b.x)*p*magnet,y=m.y-p*(b.h+sin(clock*4.2+i)*.068+magnet*(1+a.y-b.h))
    const u=clock*2.21+d,r=.57*p,W=r*(.37+.63*abs(cos(u)))
    if(delta<13){shade(m,.75,.158,.6);img(art.glow,x,y+.91*r,1.85*r,1.85*r)}
    img(subjectCoins?.[floor(d/36)]||coin,x,y+r*.5,W,r)
    if(delta<8)img(art.star,x+W*.29,y-.18*r,.33*r,.33*r)
 }


 let paradeFrame
 function actor(a,dx=0,dz=0){
   const ally=dz>0,facing=parade?0:smooth(a.intro)*(1-smooth(a.finish))
   const b=pp(D+dz,a.x+dx),p=b.p,x=b.x,y=b.y-a.y*p
   let live=null
   if(rig&&parade)live=paradeFrame
   else if(rig&&!ally){
     const yaw=PI*facing-.32*a.lean-.124*facing*(1-.43*abs(a.x))
     const pitch=facing*cap(Math.atan((camHeight-mountainY(D)-a.y-.87)/dist),.03,.3)
     live=rig.draw(a,yaw,pitch,.35+.25*sin(D*.93)+.32*sin(D*.371))
     if(!live)dropLayer()
   }
   const i=parade?48+Math.round(7*a.salute):a.intro<1||a.finish>0?
       (facing<.012?48+Math.round(7*a.salute):56+Math.round(7*cap(a.intro*(1-a.finish)))):
       a.bobble>.15?42+Math.round(5*cap((1-a.bobble)/.85)):
       a.y>0?24+Math.round(11*cap(a.airtime??.5)):
       a.landing>.18?36+Math.round(5*cap((1-a.landing)/.82)):
       Math.round(a.phase*12/PI)%24
   const F=(live?2.105:2.04)*p,W=F*2/3
   g.globalAlpha=1
   shade(b,1.16+a.y*.39,.26+a.y*.13,.94-.5*a.jump)
   const tx=(i%8)*240,ty=(i>>3)*360
   if(quality<2){
      g.save();g.translate(x+.16*p*a.y,b.y-.03*a.y*p);g.transform(1,0,-.42,.108,0,0)
      const sh=art.silhouettes||(art.silhouettes=[])
      if(!sh[i])sh[i]=canvasArt(68,102,k=>{
        k.drawImage(atlas,tx,ty,240,360,0,0,68,102);k.globalCompositeOperation='source-in';k.fillStyle='#151d32';k.fillRect(0,0,68,102)
      })
      g.globalAlpha=.33-.19*a.jump;g.drawImage(sh[i],-W/2,-F*.935,W,F);g.restore()
   }
   if(a.magnet||a.glow>.1){
      g.globalAlpha=a.magnet?.29:.27*a.glow;img(art.glow,x,y+.21*p,1.61*p,2.07*p);g.globalAlpha=1
   }
   if(parade&&live)g.drawImage(live,x-W*.5,y-F*.916,W,F)
   else if(live){
      const sc=cw/w
      layer.style.transform='translate3d('+((x-W*.5)*sc).toFixed(2)+'px,'+((y-F*.916)*sc).toFixed(2)+'px,0) scale('+(W*sc/336).toFixed(5)+')'
   }else{
      g.save();g.translate(x,y);g.rotate(a.lean*.118*(1-a.jump*.42))
      g.drawImage(atlas,tx,ty,240,360,-W*.5,-F*.94,W,F)
      g.restore()
   }
   if(a.magnet&&!reduce)for(let j=0;j<9;j++){
      const u=(clock*1.23+j/9)%1,t=clock*7+j*.698
      g.globalAlpha=.93*sin(PI*u);img(art.star,x+p*(sin(t)*.59),y-p*u*1.87,p*.124,p*.124)
   }
   g.globalAlpha=1
 }
 function skyPass(cine,narrow){
    const snowy=smooth((D-66)/8),evening=smooth((D-102)/8)
    const sw=max(w*1.18,h*2.08),sh=sw*.56
    const x0=(w-sw)*.5-heading*sw*.114
    const y=cap(horizon-.369*sh-grade*focal*.26,h-sh,0)
    if(snowy<1)g.drawImage($('vista'),x0,y,sw,sh)
    if(snowy&&evening<1){
       g.globalAlpha=snowy;g.drawImage(art.season[0],x0,cap(horizon-.22*sh,h-sh,0),sw,sh)
    }
    if(evening){g.globalAlpha=evening;g.drawImage(art.season[1],x0,cap(horizon-.33*sh,h-sh,0),sw,sh)}
    g.globalAlpha=1
    if(reduce||parade)return
    const W=min(w,h*1.28)
    if(D<34){
      g.globalAlpha=1-smooth((D-30)/4)
      img(art.kite,w*(.58+.15*sin(clock*.42)),h*(.39+.03*sin(clock)),W*.088,W*.15)
    }
    if(D>29&&D<75){
      g.globalAlpha=smooth((D-29)/7)*(1-smooth((D-68)/7))
      const drift=(D-36)/36
      img(art.balloons,w*(.22-.13*drift),h*(.368-.054*drift+.015*sin(clock)),W*.128,W*.17)
      img(art.balloons,w*(.78+.09*drift),h*(.28+.063*drift-.009*sin(clock)),W*.062,W*.082)
    }
    if(D>14&&D<115){
      const z=(D-14)/101
      const flap=art.bird[floor(clock*8)%8]
      img(flap,w*(z*1.34-.16),h*(.21+.058*sin(16*z)),W*.083,W*.052)
    }
    g.globalAlpha=1
 }
 let flash=-1
 function effects(a,zone){
    if(reduce||parade)return
    if(a.foot!==jolt&&a.speed>.47&&a.y<.11){
      jolt=a.foot
      for(let j=0;j<(zone===2?8:3);j++)dust.push([D,a.x+(a.foot%2?-.15:.15),clock,rnd()-.5,rnd(),rnd()])
    }
    for(let i=dust.length-1;i>=0;i--){
      const b=dust[i],u=(clock-b[2])/.39
      if(u>=1){dust.splice(i,1);continue}
      let pos=pp(b[0]-u*.59,b[1]+b[3]*u,.013+u*b[4]*.31)
      g.globalAlpha=(1-u)*(zone===2?.61:.29)
      const R=pos.p*(zone===2?.043+.068*b[5]:.095+.36*b[5]*u)
      img(zone===2?art.flakes:art.glow,pos.x,pos.y,R,R*.8)
    }
    if(zone===2){
      const t=clock
      for(let j=0;j<57-9*quality;j++){
        const size=(j%5+2)*h*.00164
        const u=(j*.31+t*.018+.014*sin(t*1.1+j))%1
        const v=(j*.733+t*(.15+.024*(j%3)))%1
        g.globalAlpha=.49+.31*sin(j+clock)
        img(art.flakes,u*w,v*h,size,size)
      }
    }else if(zone===0||zone===3){
      for(let j=0;j<15-quality*3;j++){
        const z=(j*2.821+220-D)%22
        const q=pp(D+z,sin(j+clock*.47)*3.55,((j+25-clock*.64%5)%5))
        const r=.046*q.p
        g.globalAlpha=cap(z*.42)*.7
        img(zone?art.star:art.glow,q.x,q.y,3*r,3*r)
      }
    }
    if(a.rush>.05&&quality<2){
      g.globalAlpha=a.rush*.64
      for(let j=0;j<6;j++){
        const z=1+(clock*8+j*1.41)%6,q=pp(D+z,(j%2?1:-1)*2.73,.1)
        link(q,pp(D+z+1.35,j%2?2.73:-2.73,.1),.02*q.p,'#ffeab0')
      }
    }
    if(zone===3&&D>131){
      for(let j=0;j<3;j++){
        const v=(clock*.88+j*.44)%1,k=h*.19*v
        const cx=w*(j===0?.19:j===1?.82:.6),cy=h*(j===0?.22:j===1?.26:.156)
        g.globalAlpha=cap((D-131)*.16)*sin(PI*v)
        for(let l=0;l<12;l++){
          const u=l*PI/6+j
          img(art.star,cx+k*cos(u),cy+k*sin(u)+k*v*.41,h*.023,h*.023)
        }
      }
    }
    g.globalAlpha=1
 }
 function resize(){
   cw=canvas.clientWidth||1;ch=canvas.clientHeight||1
   const px=[1180000,682000,382000][quality]
   const scale=min([1.65,1.23,1.03][quality],window.devicePixelRatio||1,Math.sqrt(px/(cw*ch)))
   w=canvas.width=Math.round(cw*scale);h=canvas.height=Math.round(ch*scale)
   g.imageSmoothingQuality='low';g.lineCap='round'
   sized=true
 }
 const resetSize=()=>{sized=false}
 window.addEventListener?.('resize',resetSize)
 function render(a){
   const t=cap(a.dt||0,0,.1)
   if(a.dt>.002&&a.dt<.2&&!parade&&a.intro>=1&&a.finish===0){
      total+=1000*a.dt;frames++
      if(frames>=14){
        if(total>520&&rig){retry3D=Date.now()+90000;dropLayer();fast=0}
        else if(total>405&&quality<2){quality++;sized=false;fast=0}
        else if(total<254&&quality>0&&hd){if(++fast>13){quality--;sized=false;fast=0}}
        else fast=0
        frames=0;total=0
      }
   }
   if(!sized||(!hasHost&&cw!==canvas.clientWidth))resize()
   D=parade?131+a.d*.58:a.d;clock=a.time
   const zone=min(3,floor(D/36)),cine=parade?1:1-smooth(a.intro)+smooth(a.finish)
   const narrow=cap((1.25-w/h)/.75)
   const shake=reduce?0:1
   const turn=(mountainX(D+5)-mountainX(D-1))/6
   grade=(mountainY(D+3.5)-mountainY(D-1))/4.5
   const running=shake*a.speed*(1-(a.jump||0))
   const bridge=smooth((D-29)/8)*(1-smooth((D-66)/8)),snow=smooth((D-66)/8)*(1-smooth((D-103)/8))
   focal=min(h*(1.12-.23*narrow),w*1.15)*(1+.12*cine-.042*(a.rush||0)-.085*bridge)
   dist=focal/(h*(.215-.059*narrow+.122*cine-.017*snow))
   let follow=a.x*(.36+.31*narrow)
   focusX+=(follow-focusX)*(1-Math.exp(-12*t))
   if(!base)focusX=follow
   base=1
   const shoulder=(.81-.45*narrow)*(1-cine)*cap(1-.43*abs(a.x))*(1-snow*.6)
   origin=mountainX(D)+focusX+sin(a.phase)*.023*running+shoulder
   heading=turn-.041*a.x+.024*shake*a.lean-shoulder*.129
   const rise=(.781+.011*narrow+.075*cine)*h
   const cH=(2.62+.73*narrow+.29*snow-.27*bridge)*(1-cine)+cine*1.62
   const lift=a.y*.29+running*.019*sin(a.phase*2+.4)-.074*sin((a.landing||0)*PI)*shake+.091*(a.bobble||0)*sin(25*clock)*shake
   camHeight=mountainY(D)+cH+lift
   horizon=rise-(cH-.03*lift)*focal/dist
   skyPass(cine,narrow);floorPass()
   for(const b of pieces){
      const {kind,d,x,i}=b,delta=d-D
      if(delta>44)continue
      if(delta<-min(dist-.73,2.55))break
      if((kind==='tree'||kind==='snowflag'||kind==='lantern'||kind==='banner')&&delta>29)continue
      if((kind==='fence'||kind==='rope')&&delta>31)continue
      if((kind==='tower'||kind==='wing')&&D<102)continue
      const p=focal/(dist+delta),X=w*.5+(b.ox-origin-heading*delta)*p,Y=horizon+(camHeight-b.oy)*p,H=b.h*p
      const m={p,x:X,y:Y}
      g.globalAlpha=1-.75*smooth((delta-14)/27)
      if(kind==='tree'||kind==='wing'||kind==='tower'){
        if(delta<-1.3||Y-H>h)continue
        const W=H*b.tex.width/b.tex.height
        if(X+W*.5<0||X-W*.5>w)continue
        if(kind==='tree')g.globalAlpha*=smooth((30-delta)/7)*smooth((delta+1.3)/1.5)
        else g.globalAlpha*=smooth((44-delta)/7)
        if(delta<13&&b.h<2)shade(m,b.h*1.53,.38)
        img(b.tex,X,Y+H*(kind==='tree'?.019:.034),W,H)
      }else if(kind==='hurdle')hurdle(b,m,a)
      else if(kind==='token')token(b,m,a)
      else if(kind==='gate')drawGate(b,m)
      else if(X>-p*1.5&&X<w+p*1.5){
         if(kind==='fence'||kind==='rope')rails(b,m,kind==='rope')
         if(kind==='snowflag')img(art.flag,X,Y,.62*p,H)
         if(kind==='lantern'){
           img(art.light,X,Y,1.02*p,H)
           g.globalAlpha*=.71
           img(art.glow,X,Y-H+1.2*p,1.91*p,1.86*p)
         }
         if(kind==='banner'){
           img(art.posts[1],X,Y,.079*p,H)
           img(art.banner,X+Math.sign(x)*.39*p,Y-H+1.73*p,p*(.74+.048*sin(clock*4+d)),1.58*p)
         }
      }
   }
   g.globalAlpha=1
   if(parade&&rig){
      a.parade=true;paradeFrame=rig.draw(a,0,.07,.41)
      if(!paradeFrame)dropLayer()
   }
   if(parade)for(let depth of [3.2,1.38])for(let side of [-1,1])actor(a,side*(depth>2?2:1.04),depth)
   if(!parade&&D>106&&D<144){
      const lead=cap(a.lead||0,-2.45,4.75)
      const bird=pp(D+lead,2.72,2.17+.14*sin(clock*5))
      g.globalAlpha=smooth((D-106)/3)*smooth((144-D)/2)
      img(art.pacer[reduce?2:floor(clock*19)%8],cap(bird.x,.5*bird.p,w-.5*bird.p),bird.y+.24*bird.p,.91*bird.p,.59*bird.p)
      g.globalAlpha=1
   }
   actor(a);effects(a,zone)
 }
 return {render,destroy(){window.removeEventListener?.('resize',resetSize);dropLayer(true);dust.length=0},get engine(){return rig?'Live 3D':'Rendered 3D'}}
}


let fxHandle=0,ambient=null
const colours=['#175384','#007452','#b16c17','#086c61','#9c4667','#3e59a4','#087866']
const points=[[20,76],[19,44],[53,77],[50,42],[17,22],[85,72],[82,35]]
const fieldnames=['Communication','Observation','Precision','دیانت داری','حسنِ بیان','Awareness','Leadership']
const assignments=[
 'It’s parade day in the Murree hills. Cadet Mishal has the first watch at the academy gate. Check four English messages so the new cadets know where to report.',
 'Mishal’s science team is setting up a display in the glasshouse. Meet them on the track and work out the science behind four observations.',
 'Mishal has to check the race results. Use your maths skills at four checkpoints before handing the scorebook to the team.',
 'مشعل اور ان کی ساتھی درس کے لیے صحن میں جمع ہیں۔ ہر سوال غور سے پڑھیں اور درست جواب چنیں۔',
 'مشعل کو پریڈ کے موقع پر اردو میں ایک پیغام پڑھنا ہے۔ کتب خانے سے روانہ ہوں، ہر مرحلے پر ایک سوال حل کریں اور پیغام کی تیاری میں مشعل کی مدد کریں۔',
 'Mishal’s radio team is preparing its morning bulletin. Check reports from Pakistan and South Asia in 2025 and 2026 before they go on air.',
 'Mishal, the assembly leaders want to meet you. Speak as yourself, greet the panel, explain how you handle a mistake and describe one goal. Ask an adult to listen and mark your answers.'
]
const outcomes=[
 'The gate team has the morning instructions. Your English review is complete.',
 'The science team can take the display to the parade ground.',
 'The athletics captain has the scorebook. The relay team is ready.',
 'مشعل نے درس مکمل کیا اور اپنی ساتھیوں کے ساتھ اچھے اخلاق کے اصولوں پر گفتگو کی۔',
 'مشعل کا پیغام تیار ہے۔ اب وہ اسے صبح کی اسمبلی میں پڑھ سکتی ہیں۔',
 'The radio bulletin reaches the campus just in time for the parade.'
]
const imgMark=(big=false)=>`<span class="crest${big?' motto':''}"><img src="${$(big?'crestPic':'badgePic').src}" alt="Fatima Girls Cadet College crest"></span>`
const wings=`<svg viewBox="0 0 116 32" width="128" height="35" fill="currentColor" aria-hidden="true"><path d="M58 1l4.5 10.2 11 1-8.4 7.3 2.5 11-9.6-5.7-9.6 5.7 2.5-11-8.4-7.3 11-1z"/><path d="M0 6h38l6 5H7zm11 9h31l4 4H18zm11 8h23l-1 4H29zM116 6H78l-6 5h37zm-11 9H74l-4 4h28zM94 23H71l1 4h15z"/></svg>`
const chevron=`<svg width="23" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="3" aria-hidden="true"><path d="m4 4 8 8-8 8m9-16 8 8-8 8"/></svg>`
const shoe=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15.7" cy="3.8" r="2"/><path d="m6 11 3-4 4.7.8 2.8 4.2h4m-7-4L10 14l5 3-2.3 5M10 14l-2 4H3"/></svg>`
const gameGrade=()=>['New recruit','Trail scout','Field scout','Squad guide','Squad leader','Team captain','Parade leader','Summit cadet'][completed()]
const totalStars=()=>save.gems.reduce((v,a)=>v+a,0)
const stars=n=>range(4).map(i=>`<i class="${i<n?'earned':''}">${icon('star',24)}</i>`).join('')
function floaters(){
 if(reduce)return
 const c=$('dust');if(!c)return
 const g=c.getContext('2d')
 function next(t){
   if(!c.isConnected)return
   fxHandle=requestAnimationFrame(next)
   if(document.hidden||isFinite(ambient)&&t-ambient<31)return
   ambient=t
   const w=c.clientWidth,h=c.clientHeight
   if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   g.clearRect(0,0,w,h)
   for(let i=0;i<55;i++){
     let k=i*283.27,f=.3+.67*Math.abs(Math.sin(k)),y=(i*91+.009*t*f)%(h+18)-9,x=(k+t*.017*f+22*Math.sin(k+t*.0008))%(w+24)-12
     g.save();g.translate(x,y);g.rotate(k+t*.001);g.globalAlpha=.5+.37*Math.sin(t*.0012+k)
     if(i%7===0){
      g.scale(f*(1+.36*Math.cos(t*.003+k)),f)
      g.fillStyle=i%2?'#e4b749':'#b6c755';g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(0,-8,10,-1);g.quadraticCurveTo(-1,6,-9,0);g.fill()
     }else{g.fillStyle=i%2?'#ffe7a3':'#fff8df';g.beginPath();g.arc(0,0,.9+f*1.34,0,7);g.fill()}
     g.restore()
   }
 }
 fxHandle=requestAnimationFrame(next)
}
function header(){
 return `<header class="masthead"><button class="school" aria-label="Fatima Girls Cadet College, Murree" onclick="guideBook()">${imgMark(true)}<span class="school-lines"><span class="school-name">Fatima Girls Cadet College</span><small class="school-place"><i aria-hidden="true"></i><span>Murree</span><i aria-hidden="true"></i></small></span></button><div class="tools2">${soundBtn()}${tool('help','How to play and syllabus','guideBook()')}</div></header>`
}
function home(){
 const ongoing=save.mock&&!save.mock.done
 let next=nextStage(),busy=Object.values(save.quests).length>0||completed()>0
 screen('home',`<canvas aria-hidden="true" id="dust"></canvas>${header()}
 <main class="homeHero">
 <div class="season"><b></b>CLASS VIII ENTRY TEST <i></i> 2027–28</div>
 <h1 aria-label="Cadet Ascent"><span>CADET</span><span>ASCENT</span></h1>
 <div class="rankLine">${wings}</div>
 <div class="actions2"><button class="launch large" onclick="launch()"><span>${next<0?'View parade':busy?'Continue':'Start mission'}</span>${chevron}</button>
 <button class="outline2 large" onclick="mockInfo()">${icon('paper',22)}${ongoing?'Resume mock':'Mock test'}<em>150</em></button></div></main>
 <nav class="homeMenu">${[['map','Map','missions()'],['run','Free run','sprintHome()'],[0,'Practice','training()'],['cube','3D lab','startLab(1)'],['stats','Progress','report()']].map(([ic,v,go])=>`<button onclick="${go}">${ic==='run'?shoe:ic==='cube'?box3D:icon(ic,23)}<span>${v}</span></button>`).join('')}</nav>
 <button class="player pickName" onclick="cadetNames()" title="Choose a cadet name" aria-label="Choose name · ${nick}">${icon('badge',25)}<span><small>PLAY AS</small><bdi>${nick}</bdi></span><svg viewBox="0 0 22 22" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m4 8 7 7 7-7"/></svg></button>`)
 floaters()
}
function missions(){
 screen('map',`<main class="mapPage"><div class="atlas">
 ${points.map(([x,y],i)=>`<button style="left:${x}%;top:${y}%;--delay:${i*.05}s" aria-label="${subj[i]}" class="pin ${save.beacons[i]?'complete':nextStage()===i?'hot':''}" onclick="briefing(${i})"><b>${save.beacons[i]?icon('check'):icon(i)}</b><span ${inUrdu(i)?'class="ur-inline" lang="ur"':''}>${subj[i]}</span> </button>`).join('')}</div>
 <div class="mapHead">${tool('home','Home','home()')}<span>Campus map</span><span class="mapBadges">${icon('badge')} ${completed()} / 7 <i>badges</i></span></div>
 <div class="maplist">${subj.map((v,i)=>`<button class="mapRow ${save.beacons[i]?'isDone':''}" onclick="briefing(${i})"><b>${icon(i,18)}</b><span ${inUrdu(i)?'class="ur-inline" lang="ur"':''}>${v}<small>${stations[i]}</small></span>${icon(save.beacons[i]?'check':'arrow',18)}</button>`).join('')}</div>
 <div class="mapFoot"><button class="outline2" onclick="sprintInfo()">${shoe} Free run</button><button class="launch" onclick="briefingNext()">${nextStage()<0?'View parade':'Next · '+subj[nextStage()]}${icon('arrow',19)}</button></div></main>`)
}
function briefingNext(){if(nextStage()<0)return finale();briefing(nextStage())}
function launch(){
 const r=save.quests[save.resumeKey]||Object.values(save.quests).find(x=>!save.beacons[x.s])
 if(r)return briefing(r.s,r.k)
 briefingNext()
}
function briefing(s,k=-1){
 let q=save.quests[s+'.'+k],back=k>=0?'selectStage('+s+')':'missions()'
 panel('Mission 0'+(s+1)+'  /  '+stations[s],subj[s],`<div class="stack">
 <div class="sceneCard" style="background-position:${cap((points[s][0]-.5)*1.28-15,0,100)}% ${cap(points[s][1]*1.12-13,0,100)}%"><b>${icon('badge',18)} ${fieldnames[s]} badge</b></div>
 <p>${assignments[s]}</p>${s===6?'<small>Answer four prompts aloud. No microphone is needed.</small>':`<div class="box instructions"><b>${k<0?'Mixed topics':esc(UNITS[s][k][0])} · ${q?Math.min(q.at+Number(q.atGate&&!!q.items[q.at]?.v),4)+' / 4 answered':'4 questions'}</b>
 <p>${q?.atGate?'Resume the same question when you’re ready.':''+nick+' runs automatically. Swipe or use the arrows to change lanes. Tap or press Space to jump. Follow the gold tokens.'}</p>
 <small>Every answer opens the next checkpoint. Your running score stays separate.</small></div>`}
 <div class="actions">${btn((s===6?'Start interview':q?'Resume mission':'Start run')+icon('arrow',19),s===6?'openDesk(6,true)':'enterCourse('+s+','+k+')','main')}${s!==6?btn('Choose topic','selectStage('+s+')','outline'):''}${btn('Map','missions()','outline')}</div></div>`,back,s,'narrow brief')
}
function guideBook(){
 panel('Cadet Ascent / Class VIII','Field guide',`<div class="stack"><p><b>Help Cadet ${nick} lead the morning parade.</b> Earn six subject badges and complete the interview for your seventh. Play in any order. You can revisit a mission for a better score.</p><div class="box stack"><div><b>On the track</b><p class="sub">Swipe sideways or press ← and → to change lanes. Tap, swipe up or press Space to jump. Jump on the gold arrows for a short burst of speed. Switch lanes at the red arrows on Snow Pass. Race the golden falcon past the lamps in Sunset Court. Your run score stays separate from your test marks. Choose Free run for four questions from different subjects, or Track only to practise movement. A wrong answer brings a slower pace and steering or jump cues. A right one attracts tokens for a few seconds. Choose Question to skip running.</p></div><div><b>At a checkpoint</b><p class="sub">Choose an answer or press 1–4. Every correct first answer earns one star. Read the explanation to continue. Press Esc to pause the run. Use Progress to revisit missed questions.</p></div>
 <div><b>Graphics</b><p class="sub">Automatic mode uses a live 3D cadet where supported. Light mode replays rendered poses on the same mountain course.</p><button class="btn outline compact" onclick="switchView(this)">${save.low?'Light mode · Switch to automatic':'Automatic · Switch to light mode'}</button></div></div>
 <p class="sub">Cadet ${nick}, the training course and the campus map are fictional. The game badges are for practice. Use the same browser for saved progress.</p>${syllabusDetails()}`,'home()','help')
}
function switchView(btn){save.low=!save.low;storeGame();btn.textContent=save.low?'Light mode · Switch to automatic':'Automatic · Switch to light mode'}
function careerPanel(){
 return `<div class="profile"><div>${imgMark()}<span>Cadet ${nick} · ${gameGrade()}<small>${save.coins} field tokens · Free run best ${save.athletic}/36</small></span></div><div class="medallist">${subj.map((v,i)=>`<button class="${save.beacons[i]?'full':''}" title="${fieldnames[i]} · ${v}" aria-label="${v} training" onclick="briefing(${i})">${icon(i,21)}</button>`).join('')}</div></div>`
}
function finale(){
 panel('Parade day / Seven badges','Summit cadet',`<div class="stack"><div class="ceremony"><canvas id="march" aria-label="${nick} leads the squad in a passing-out parade."></canvas><div class="academyName">${imgMark(true)}<b>Fatima Girls Cadet College, Murree</b></div>
 <button class="glass square" id="againParade" aria-label="Replay parade" onclick="replayParade()" hidden><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4v7h7M3 11a9 9 0 1 1 1 6"/></svg></button></div>
 <p>${nick} leads the parade. Your team has earned all seven training badges!</p>
 ${careerPanel()}<p class="sub">You earned ${totalStars()} of 24 subject stars. Try the complete entry rehearsal when you’re ready, or return to the track for a free run.</p><div class="actions">${btn('Mock test','mockInfo()','main')}${btn('Free run','sprintInfo()','outline')}${btn('Campus map','missions()','outline')}</div></div>`,'home()','badge','narrow')
 requestAnimationFrame(replayParade)
}


let paradeView=null
function endParade(){
 if(paradeView){paradeView.destroy();paradeView=null}
}
function replayParade(){
 endParade()
 let c=$('march')
 if(!c||!c.clientWidth)return
 const btn=$('againParade')
 btn.hidden=true
 let v,frame,prior=0,live=true
 let a={time:reduce?5:0,dt:0,x:0,y:0,d:4,speed:0,lean:0,jump:0,glow:0,phase:0,intro:0,finish:0,salute:0}
 function fallback(){
   if(v)try{v.destroy()}catch{}
   const c2=c.cloneNode(false)
   c.replaceWith(c2);c=c2
   v=field2D(c,6,[])
 }
 if(save.low)fallback()
 else try{v=stadium3D(c,6,[],false);v.render(a)}catch{fallback()}
 function tick(now){
   if(!live)return
   if(!c.isConnected){endParade();return}
   a.dt=prior?cap((now-prior)/1000,0,.088):.001;prior=now
   a.time+=a.dt
   a.speed=.52*(1-smooth((a.time-2.82)/.59))
   a.d+=a.dt*a.speed*4.2
   a.phase=6.2831853*3*(a.time<2.86?a.time:2.86+.48*smooth((a.time-2.86)/.9))/3.34
   a.salute=smooth((a.time-3.46)/.66)
   try{v.render(a)}catch{fallback();v.render(a)}
   if(a.time>4.32){btn.hidden=false;burst();if(!reduce)sfx('win');return}
   frame=requestAnimationFrame(tick)
 }
 paradeView={destroy(){live=false;cancelAnimationFrame(frame);v.destroy()}}
 frame=requestAnimationFrame(tick)
}



function route(seed,version=2){
 let a=[],f=seed
 const rand=()=>((f=(1664525*f+1013904223)>>>0)/4294967296)
 let lane=0
 for(let block=0;block<4;block++){
  for(let j=0;j<3;j++){
   let d=block*36+j*10+4
   if(j!==0||block>0)lane=lane?0:(rand()<.5?-1:1)
   a.push({x:lane*2,d:d+1,type:'token',h:.94})
   let jumpHere=rand()>.44||(!block&&!j)
   const slalom=version>=2&&block===2
   if(version>=2&&block===1)jumpHere=true
   if(slalom)jumpHere=false
   let bx=jumpHere?2*lane:lane===0?(rand()<.5?2:-2):0
   if(slalom&&lane===0)bx=a[a.length-4].x||bx
   a.push({x:bx,d:d+5,type:'hurdle',slalom,left:2*lane<bx})
   a.push({x:lane*2,d:d+5.6,type:'token',h:jumpHere?1.97:.97})
  }
 }
 return a
}
let timed=false,runTimer=0,questionPause=false
const canRun=()=>mode==='course'&&runner&&!gateMode&&!runner.done()
function enterCourse(s,k=-1,free=false){
 timed=free;cur=s;const id=s+'.'+k,mixed=k===-7
 active=(mixed?save.openTrail:(!free&&save.quests[id]))||{s,k,mixed,routeV:2,at:0,stash:[],avoids:[],attempted:[],seed:Math.floor(Math.random()*4294967296),d:0,x:0,lane:0,items:free?[]:mixed?mixedSet():k<0?pickBank(s,4):sampleIDs(s,UNITS[s][k][1],4).map(j=>objective(s,j))}
 if(mixed){save.openTrail=active;storeGame()}else if(!free){save.quests[id]=active;save.resumeKey=id;storeGame()}
 if(active.at>=4)return finishIsland()
 const urRun=!free&&!mixed&&inUrdu(s)
 screen('course',`<div id="playground" ${urRun?'class="ur-run"':''}>
 <canvas id="track" aria-label="${urRun?'پہاڑی دوڑ۔ چھلانگ کے لیے اسکرین چھوئیں۔ راستہ بدلنے کے لیے دائیں یا بائیں سوائپ کریں۔':nick+' on the mountain course. Tap to jump and swipe sideways to change lanes.'}"></canvas>
 <div id="speedFx"></div><div id="coinFlight"></div><div id="trackMood" aria-hidden="true"></div><div id="perk" hidden></div><div id="hud"><div class="hgroup"><button class="glass square" onclick="pauseGame()" aria-label="${urRun?'وقفہ کریں':'Pause'}"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="6" height="16" rx="1.3"/><rect x="14" y="4" width="6" height="16" rx="1.3"/></svg></button><div class="place">${imgMark()}<span><small id="trailZone">${(urRun?['دیودار کی راہ','معلق پل','برفانی درہ','صحنِ شام']:sectorNames)[Math.min(3,Math.floor(active.d/36))]}</small>${free?'Track only':mixed?'Quiz run':subj[s]}</span></div></div>
 <div id="trackhud"></div><div class="hgroup"><div class="goldcount"><i>★</i><span id="funds">${urRun?urNum(active.stash.length):active.stash.length}</span> <em>/ ${urRun?'۲۴':'24'}</em></div>${soundBtn(urRun)}</div></div>
 <div id="racebar"><div id="racefill"></div>${range(3).map(i=>'<i style="left:'+25*(i+1)+'%"></i>').join('')}</div>
 <div id="callout" role="status"></div><div id="pickup"></div><div class="raceInput">
 <div class="touchArrows">${btn(icon('back',32),'move(-1)','thumb',urRun?'aria-label="بائیں جائیں"':'aria-label="Left lane"')}${btn(icon('arrow',32),'move(1)','thumb',urRun?'aria-label="دائیں جائیں"':'aria-label="Right lane"')}</div>
 ${free?'<span class="readout" id="flightScore">0 / 36</span>':btn((urRun?'سوال':'Question')+icon(urRun?'back':'arrow',16),'skipRun()','skip')}
 ${btn(icon('up',30)+(urRun?' چھلانگ':' Jump'),'hop()','leap',urRun?'aria-label="چھلانگ"':'aria-label="Jump"')}</div>
 <div id="boot">${imgMark(true)}<strong>${urRun?'تیار ہو جائیں، '+esc(urName()):'On your marks, '+nick}</strong><span>${urRun?'راستہ تیار ہو رہا ہے…':'Opening the mountain trail…'}</span></div></div><div id="wall" hidden></div>`)
 paintTrack()
 let token=active
 requestAnimationFrame(function launchWhenReady(){
   if(mode!=='course'||token!==active)return
   if(['badgePic','vista','forest','manor','surface','panorama','highlands','actorAtlas'].some(k=>$(k)?.complete===false))return requestAnimationFrame(launchWhenReady)
   runner=startTrack(active,free)
   if(active.atGate&&!free)showGate()
 })
}
function paintTrack(){
 if(!$('trackhud'))return
 $('trackhud').innerHTML=timed?'<span id="metres">0 / 144 m</span>':active.items.map((x,j)=>`<b class="${x.v===1?'hit':x.v?'answered':j===active.at?'now':''}">${x.v===1?'★':x.v?'↻':inUrdu(active.s)&&!active.mixed?urNum(j+1):j+1}</b>`).join('')
}
function hint(msg,span=1550){
 const h=$('callout');if(!h)return;clearTimeout(runTimer);h.textContent=msg
 runTimer=setTimeout(()=>h.textContent='',span)
}
function move(k){if(canRun())runner.move(k)}
function hop(){if(canRun())runner.hop()}
function skipRun(){if(canRun()&&!timed)runner.skip()}
function scoreOf(r){return r.stash.length+r.avoids.length}
function startTrack(r,free){
 let obstacles=route(r.seed,r.routeV||1)
 const islam=!free&&!r.mixed&&inUrdu(r.s)
 const text=(en,ur)=>islam?ur:en
 const jumpKey=document.querySelector?.('.raceInput .leap'),trailZone=$('trailZone'),bar=$('racefill'),metres=$('metres')
 let lastZone=-1,lastMetre=-1,lastStep=-1,lastReady,refreshAt=0,backlog=false
 const flush=()=>{if(backlog){storeGame();backlog=false}}
 const leave=()=>{if(live)flush()}
 window.addEventListener('pagehide',leave)
 const distanceBar=()=>{const mark=Math.round(a.d*3)
  if(mark!==lastStep){bar.style.transform='scaleX('+(mark/432)+')';lastStep=mark}
  const m=Math.floor(a.d)
  if(free&&m!==lastMetre){metres.textContent=m+' / 144 m';lastMetre=m}
 }
 for(let n of r.stash)obstacles[n].taken=true
 let paused=!!r.atGate,done=false,live=true,frame,last=0,elapsed=0,jTime=-1,slow=0,phase=0,feedbackAt=-2,staging=r.d<.01&&!r.atGate,finishTimer=0
 let canvas=$('track'),view,style='3D',touch=null,showIntro=staging&&!reduce
 const a={bobble:0,determined:0,confidence:0,magnet:false,time:0,dt:0,x:r.x,y:0,d:r.d,speed:0,lean:0,jump:0,glow:0,phase:0,intro:showIntro?0:1,finish:0,salute:showIntro?1:0}

 a.lead=r.lead??1.05;let sideSpeed=0,buffer=0,burstTime=0,acc=0,stepCount=0,hitStop=0
 const hz=1/120
 a.foot=0;a.landing=0;a.takeoff=0;a.airtime=0;a.rush=0
 function footstep(landing){
   a.foot=++stepCount
   if(!audio||document.hidden||gateMode||!$('bootSound'))return
   const timber=a.d>=36&&a.d<72
   const sample=$(timber?'woodSound':'bootSound')
   sample.volume=(landing?.54:.34)*(timber?.62:1)
   sample.playbackRate=(landing?.87:.98)+.046*(stepCount%2)+.04*(Math.random()-.5)
   sample.currentTime=0;sample.play()?.catch(()=>{})
 }
 function takeoff(){
   jTime=0;buffer=0;a.landing=0;a.takeoff=1
   sfx('swoop')
 }
 function tick(dt){
   if(hitStop>0){hitStop-=dt;return}
   const target=r.lane*2
   const frequency=a.y>0?12:16
   const wish=target-a.x
   sideSpeed+=((frequency**2)*wish-2*frequency*.94*sideSpeed)*dt
   r.x=a.x=cap(a.x+sideSpeed*dt,-2.04,2.04)
   a.lean+=(cap(sideSpeed/10,-1,1)-a.lean)*(1-Math.exp(-14*dt))
   slow=Math.max(0,slow-dt)
   burstTime=Math.max(0,burstTime-dt)
   a.rush=cap(burstTime/.84)
   r.magnet=Math.max(0,(r.magnet||0)-dt)
   a.magnet=r.magnet>0
   const pitch=(mountainY(a.d+.75)-mountainY(a.d-.75))/1.5
   const pace=free?7:r.help?4.25:5.55
   const brake=free&&a.d<141?1:.52+.48*smooth(((free?144:(r.at+1)*36)-a.d)/3.13)
   const goal=slow>0?.61:brake*(1+((a.d>=36&&a.d<72?.215:.145)*a.rush-.44*pitch))
   a.speed+=(goal-a.speed)*(1-Math.exp(-dt*(goal<.75?9:5.7)))
   const v=pace*a.speed
   a.pace=pace
   const delta=v*dt/Math.sqrt(1+pitch*pitch)
   r.d=a.d=Math.min(free?144:36*(r.at+1),r.d+delta)
   if(a.d>=108&&a.d<144){
     const rival=pace*.946*brake
     a.lead=r.lead=cap(a.lead+rival*dt-delta,-2.21,4.16)
     r.raced=(r.raced||0)+delta
     if(a.d>143.88)r.beat=r.lead<=0
   }
   const prev=phase
   a.phase=phase+=dt*Math.PI*(2.05+.258*v)*cap(a.speed*2.38)
   a.landing=cap(a.landing-dt/.29);a.takeoff=cap(a.takeoff-dt/.132)
   buffer=cap(buffer-dt)
   if(jTime>=0){
      jTime+=dt
      const duration=.807
      a.airtime=cap(jTime/duration)
      a.y=Math.max(0,jTime*9.81*(duration-jTime)*.814)
      a.jump=cap(a.y/1.29)
      if(a.y<=0){
         jTime=-1;a.landing=1;a.airtime=0
         footstep(true)
         if(buffer>0)takeoff()
      }
   }else if(Math.floor((prev+.3)/Math.PI)!==Math.floor((phase+.3)/Math.PI)&&a.landing<.45){
      footstep(false)
   }
   check()
 }
 function advanceTime(dt){
   acc=Math.min(acc+dt,.166)
   while(acc>=hz){
     tick(hz);acc-=hz
     if(a.d>=(free?144:36*(r.at+1)))break
   }
   perks()
   const ready=obstacles.some(o=>!o.slalom&&o.type==='hurdle'&&Math.abs(o.x-a.x)<1&&o.d-a.d>(a.pace||5.55)*.16&&o.d-a.d<(a.pace||5.55)*.64&&a.y<.15)
   if(lastReady!==ready){jumpKey?.classList.toggle('ready',ready);lastReady=ready}
   const section=Math.min(3,Math.floor(a.d/36))
   if(section!==lastZone&&(free||section===r.at)){
      if(trailZone)trailZone.textContent=islam?['دیودار کی راہ','معلق پل','برفانی درہ','صحنِ شام'][section]:sectorNames[section]
      $('playground').dataset.zone=section
      const tip=islam?['سکے لیں اور رکاوٹیں عبور کریں','سنہرے تیروں پر چھلانگ لگائیں','تیر کی سمت راستہ بدلیں','سنہرے باز سے آگے نکلیں']:['Follow the tokens · Jump on gold','Jump on gold for a speed boost','Follow the arrows · Change lanes','Outrun the golden falcon']
      if((section>0||lastZone<0&&!showIntro)&&!reduce)hint(tip[section],section?1550:1750)
      lastZone=section
   }
   if(backlog&&a.time-refreshAt>3.4){refreshAt=a.time;flush()}
 }

 function bind(){
  canvas.onpointerdown=e=>{if(!canRun())return;e.preventDefault();canvas.setPointerCapture?.(e.pointerId);touch=[e.clientX,e.clientY,e.pointerId]}
  canvas.onpointermove=e=>{if(!touch||e.pointerId!==touch[2])return;let dx=e.clientX-touch[0],dy=e.clientY-touch[1]
   if(Math.max(Math.abs(dx),Math.abs(dy))<22)return
   touch=null;if(Math.abs(dx)>Math.abs(dy))move(Math.sign(dx));else if(dy<0)hop()
  }
  canvas.onpointercancel=()=>{touch=null}
  canvas.onpointerup=e=>{if(touch&&touch[2]===e.pointerId)hop();touch=null}
  canvas.oncontextmenu=e=>e.preventDefault()
 }
 function lightMode(){
  if(view)try{view.destroy()}catch{}
  let replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement
  style='Rendered 3D';view=field2D(canvas,r.s,obstacles);bind();view.render(a)
 }
 try{
  if(save.low)lightMode()
  else{view=stadium3D(canvas,r.s,obstacles,free);bind();view.render(a);canvas.addEventListener('webglcontextlost',e=>{if(!live||canvas!==e.currentTarget)return;e.preventDefault();lightMode()})}
 }catch(e){console.warn('Using the light track.',e);lightMode()}
 $('boot').hidden=true
 if(showIntro)$('playground').classList.add('opening')
 function notify(label,good=true){
   const h=$('pickup');h.textContent=label;h.className=good?'':'advice'
   if(!reduce&&h.animate)h.animate([{opacity:1,transform:'translate(-50%,0)'},{opacity:1,offset:.4},{opacity:0,transform:'translate(-50%,-28px)'}],{duration:995,fill:'forwards'})
   else{h.style.opacity='1';setTimeout(()=>h.style.opacity='',900)}
 }
 function perks(){
    const v=r.help?text('Route coach','رہنمائی'):r.magnet>0?text('★ Magnet · '+Math.ceil(r.magnet)+'s','★ مقناطیس · '+urNum(Math.ceil(r.magnet))+' سیکنڈ'):''
    if($('perk').textContent!==v)$('perk').textContent=v
    if($('perk').hidden===!!v)$('perk').hidden=!v
    a.magnet=r.magnet>0
    a.confidence=cap((r.magnet||0)/2)
    a.determined=r.help?1:0
 }
 function check(){
   let change=false
   for(let i=0;i<obstacles.length;i++){
     const o=obstacles[i],x=Math.abs(o.x-a.x),delta=a.d-o.d
     if(o.type==='hurdle'&&o.slalom&&r.help&&!o.cue&&x<1.1&&delta>=-3.62&&delta<-1){o.cue=true;hint(o.left?text('Move left ←','بائیں جائیں'):text('Move right →','دائیں جائیں'),730)}
     if(o.type==='hurdle'&&!o.slalom&&r.help&&!o.cue&&x<1.05&&delta>=-2.46&&delta<-.88&&a.y<.22){
        o.cue=true;hint(text('Jump now ↑','اب چھلانگ لگائیں ↑'),560);glint('perk')
     }
     if(delta<-.6||delta>1.06)continue
     if(o.type==='hurdle'&&!r.attempted.includes(i)&&delta>=-.105){
       r.attempted.push(i);change=true
       if(x<1.01&&(o.slalom||a.y<.61)){
         slow=.48;burstTime=0;hitStop=0;o.bump=true;o.born=a.time;a.bobble=1;r.combo=0;r.stumble=true
         trackExpression('rethink','Nearly!',1050);runEffect('hit')
         notify(o.slalom?text('Switch lanes at the sign','تیر کی طرف جائیں'):jTime>.35?text('Jump closer to the bar','رکاوٹ کے قریب چھلانگ لگائیں'):text('Jump on the gold arrows','سنہرے تیروں پر چھلانگ لگائیں'),false)
       }else{
        r.avoids.push(i);r.combo=(r.combo||0)+1
        if(r.stumble)trackExpression('recovery','Nice recovery!')
        else if(r.combo%3===0){trackExpression('streak',r.combo+' clear!');runEffect('win')}
        else trackExpression('correct','Well done!',850)
        r.stumble=false
        const clean=x<1.01&&Math.abs(a.airtime-.5)<.157
        if(clean){burstTime=.95;r.perfect=(r.perfect||0)+1;glint('funds')}
        notify(clean?text('Perfect jump!','بہترین چھلانگ!'):x<1.01?text('Clean jump!','شاباش!'):text('Good sidestep','بہت خوب!'))
       }
     }else if(o.type==='token'&&!o.taken&&(a.magnet||x<.91&&Math.abs(a.y+1-o.h)<.93)){
       o.taken=true;o.picked=a.time;r.stash.push(i);save.coins++;change=true;a.glow=.92
       $('funds').textContent=islam?urNum(r.stash.length):r.stash.length;flySpark();sfx('pop')
       if(elapsed-feedbackAt>2.4&&a.bobble===0){feedbackAt=elapsed;notify(text('+1 token','ایک سکہ ملا'))}
     }
   }
   if(change){if(free)$('flightScore').textContent=scoreOf(r)+' / 36';backlog=true}
 }
 function finish(){
   if(done)return
   done=true;elapsed=0;paused=false;last=0
   finishTimer=setTimeout(()=>{if(live&&mode==='course'&&active===r){live=false;finishIsland()}},reduce?1210:2600)
   r.help=false;r.magnet=0;perks()
   const nice=free?scoreOf(r)>22:r.items.filter(x=>x.v===1).length>=3
   if(nice){sfx('win');burst(true);runEffect('win')}
   trackExpression(nice?'finish':'support',nice?'Well done!':'Run complete',1900)
   $('callout').textContent='';$('playground').classList.add('saluting')
 }
 function advance(){
   r.d=a.d=36*(r.at+1);r.x=a.x=0;r.lane=0;sideSpeed=0;a.lean=0;acc=0;buffer=0;a.landing=0;a.y=0;a.jump=0;a.speed=0;jTime=-1;a.intro=1;a.salute=0
   distanceBar();paused=true
   if(!free){showGate();return}
 }
 function frameLoop(t){
  if(!live)return
  frame=0
  if(paused){last=0;return}
  frame=requestAnimationFrame(frameLoop)
  if(document.hidden){last=0;return}
  let dt=a.dt=last?cap((t-last)*.001,0,done||showIntro?.25:.155):.001;last=t;elapsed+=dt;a.time+=dt;a.bobble=Math.max(0,a.bobble-dt*1.86);a.glow=Math.max(0,a.glow-dt*2)
  if(done){
   a.speed=0;a.lean=0;a.intro=1;a.landing=0;a.y=0;a.jump=0;a.x*=Math.exp(-dt*4);a.finish=reduce?1:cap(elapsed/1.42);a.salute=cap((elapsed-1.02)*2.9)
   if(elapsed>(reduce?1.03:2.32)){live=false;finishIsland();return}
  }else{
   if(showIntro){
    a.intro=cap((elapsed-.36)/.91);a.salute=1-smooth((elapsed-.22)/.32)
    if(a.intro>=1){showIntro=false;$('playground').classList.remove('opening');last=0;hint(text('Steer left or right · Jump on gold','راستہ بدلیں اور تیروں پر چھلانگ لگائیں'),1600)}
   }else{
    advanceTime(dt)
    distanceBar()
    if(free){if(a.d>=144)finish()}
    else if(r.d>=36*(r.at+1)){advance()}
   }
  }
  try{view.render(a)}catch(e){if(style==='Rendered 3D')throw e;lightMode()}
 }
 frame=requestAnimationFrame(frameLoop)
 return {
  name:()=>view.engine||style,done:()=>done,
  move(k){if(showIntro){showIntro=false;$('playground').classList.remove('opening');a.intro=1;a.salute=0}r.lane=cap(r.lane+k,-1,1)},
  hop(){if(showIntro){showIntro=false;$('playground').classList.remove('opening');a.intro=1;a.salute=0}if(jTime<0)takeoff();else if(jTime>.64)buffer=.19},
  pause(){paused=true;touch=null;cancelAnimationFrame(frame);frame=0;storeGame();backlog=false},
  resume(){paused=false;last=0;if(!frame)frame=requestAnimationFrame(frameLoop)},
  skip(){showIntro=false;$('playground').classList.remove('opening');advance();view.render(a)},
  go(){
    if(!frame)frame=requestAnimationFrame(frameLoop)
    if(r.at===4)return finish()
    const f=feeling(r.items,r.at-1),hit=r.items[r.at-1].v===1
    r.help=!hit;r.magnet=hit?(f.same>=2?6:4):0
    $('pickup').textContent='';$('callout').textContent='';a.bobble=0;a.speed=.18;paused=false;last=0;slow=0
    trackExpression(f.m,hit?(f.same>=2?'Super magnet':'Magnet on'):'Steady pace',1650)
    if(hit)runEffect('win')
    perks();storeGame()
  },
  destroy(){live=false;window.removeEventListener?.('pagehide',leave);cancelAnimationFrame(frame);clearTimeout(finishTimer);clearTimeout(runTimer);storeGame();view.destroy()}
 }
}

function pauseGame(){
 if(!canRun())return
 runner.pause();gateMode='pause'
 if(inUrdu(active.s)&&!active.mixed&&!timed)return wallCard(subj[active.s],'دوڑ روک دی گئی ہے',`<div class="islam-body" lang="ur" dir="rtl"><p>${localOK?'آپ کی پیش رفت محفوظ ہے۔':'جاری رکھنے کے لیے یہ صفحہ کھلا رکھیں۔'} ${urNum(Math.round(active.d))} از ۱۴۴ میٹر مکمل ہو چکے ہیں۔</p><p>تیر کی سمت راستہ بدلیں اور سنہرے نشان پر چھلانگ لگائیں۔</p><div class="actions">${btn('دوڑ جاری رکھیں','unpause()','main')}${btn('نقشہ','missions()','outline')}${btn('مرکزی صفحہ','home()','outline')}</div></div>`,'unpause()','narrow')
 wallCard('Training paused',runner.name()+' track · '+Math.round(active.d)+' / 144 m',`<p>${timed?'Leaving this free run ends the attempt. Your personal best stays saved.':localOK?'Your position and answers are saved on this device.':'Keep this tab open to preserve your run.'}</p><div class="box"><b>${active.stash.length} tokens · ${active.avoids.length} obstacles cleared</b><p class="sub">Swipe sideways or use the arrow keys. Tap the track or press Space to jump. To change the graphics mode, open the field guide on the home screen.</p></div><div class="actions">${btn('Resume run','unpause()','main')}${btn('Campus map','missions()','outline')}${btn('Home','home()','outline')}</div>`,'unpause()','narrow')
}
function unpause(){if(gateMode==='pause'){closeWall();runner.resume()}}
function finishIsland(){
 const r=active,s=r.s
 if(r.mixed)return endQuizTrail(r)
 if(timed){
  let points=scoreOf(r);save.athletic=Math.max(points,save.athletic);storeGame()
  return panel('Murree ridge / 144 metres',points+' of 36 points',`<div class="stack">${reactBox(points===36?'perfect':points>22?'finish':'support',points===36?'Flawless run!':points>22?'Great pace, '+nick+'!':'Try another lap',points<23?'Stay in the lane with tokens. Tap when your boots reach the gold arrows.':'Your best run is saved on this device.')}<p>${r.stash.length} of 24 tokens collected. You cleared or avoided ${r.avoids.length} of 12 obstacles. Perfect jumps · ${r.perfect||0}.</p>${falconResult(r)}<div class="box"><b>Personal best · ${save.athletic} / 36</b><p class="sub">${points===36?'A perfect run!':'Change lanes early and tap just before the striped bar.'}</p></div><div class="actions">${btn('Run again','enterCourse(2,-1,true)','main')}${btn('Campus map','missions()','outline')}${btn('Home','home()','outline')}</div></div>`,'missions()','flag','narrow')
 }
 const hits=r.items.filter(x=>x.v===1).length,missed=r.items.filter(x=>x.v!==1)
 save.gems[s]=Math.max(save.gems[s],hits);save.beacons[s]=true;delete save.quests[s+'.'+r.k];save.resumeKey=null;storeGame()
 window.replayErrors=()=>startRun(s,0,false,shuffle(missed.map(x=>objective(s,x.j))))
 if(inUrdu(s))return urResult(s,r,hits,missed,true)
 panel(stations[s]+' / '+completed()+' of 7 badges',fieldnames[s]+' badge',`<div class="stack">
 ${scoreMood(hits,4)}${falconResult(r)}<div class="missionWin"><span>${icon(s,38)}</span><div><div class="starline">${stars(hits)}</div><strong>${hits} / 4 correct</strong></div></div>
 <p>${hits===4?outcomes[s]:"You finished the route. Check the answers below before reporting back to your team."}</p><small>${r.stash.length} / 24 tokens collected · ${r.avoids.length} obstacles cleared. You earn a badge for completing the mission and a star for each correct answer.</small>
 <div class="actions">${btn((nextStage()>=0?'Next · '+subj[nextStage()]:'View parade')+icon('arrow',16),'briefingNext()','main')}${btn('Map','missions()','outline')}${btn('Run again','enterCourse('+s+','+r.k+')','outline')}</div>
 ${missed.length?btn('Retry missed questions · '+missed.length,'replayErrors()','primary'):''}${s===0||s===4?btn('Try the writing tasks','openDesk('+s+')','outline'):''}<details><summary>Check all four answers</summary>${r.items.map(reviewItem).join('')}</details></div>`,'missions()',s,'narrow')
 if(hits>=3)burst()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&canRun())pauseGame();syncMusic()})
window.addEventListener('pagehide',storeGame)
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.target?.matches?.('textarea,input,select'))return
 if(mode!=='course')return
 if(e.code==='Escape'){if(gateMode==='pause')unpause();else if(gateMode==='question')missions();else pauseGame();return}
 if(gateMode==='question'&&/^[1234]$/.test(e.key)&&!e.repeat){chooseGate(+e.key-1);return}
 if(!canRun())return
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();if(!e.repeat)move(e.code==='ArrowLeft'?-1:1)}
 if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)hop()}
})



function emotionFace(mood='ready'){
 const n=({ready:0,correct:1,streak:2,rethink:3,support:0,recovery:4,perfect:2,finish:5})[mood]??0
 return `<span class="faceCut" aria-hidden="true" style="background-position:${n%3*50}% ${n>=3?100:0}%"></span>`
}
function reactBox(mood,title,detail=''){
 const reward=['streak','perfect','correct','recovery'].includes(mood)
 return `<div class="reactBox ${mood}" role="status">${emotionFace(mood)}<div class="reactText"><strong>${title}</strong>${detail?'<div>'+detail+'</div>':''}</div>${reward?'<i></i><i></i><i></i><i></i>':''}</div>`
}
function feeling(a,index){
 const x=a[index],previous=a[index-1],ok=!!(x.v===1)
 let same=1
 for(let j=index-1;j>=0&&a[j].v&&((a[j].v===1)===ok);j--)same++
 if(!ok)return {m:same>=2?'support':'rethink',head:same>=2?'Take it one step at a time':'Let’s work it out',same}
 if(index===a.length-1&&same===a.length&&same>1)return {m:'perfect',head:'A perfect round!',same}
 if(x.reclaimed||previous&&previous.v!==1)return {m:'recovery',head:x.reclaimed?'You solved it this time!':'Back on track!',same}
 if(same>=2)return {m:'streak',head:same+' in a row!',same}
 return {m:'correct',head:['Nice work, '+nick+'!','That’s right!','Well spotted!','You got it!'][index%4],same}
}
function scoreMood(hits,total){
 if(hits===total)return reactBox('perfect','Full marks!', 'Every answer was right. Ready for a new challenge?')
 if(hits*4>=total*3)return reactBox('finish','Strong finish, '+nick+'!', 'Check the missed answers to complete your revision.')
 if(!hits)return reactBox('support','Let’s practise together','Read one explanation, then try that question again.')
 return reactBox('recovery','Keep building, '+nick+'','You got '+hits+' right. Try the other '+(total-hits)+' again.')
}
function solution(x,items,i,racing=false){
 const f=feeling(items,i),q=question(x),ok=x.v===1
 const msg=racing&&i<items.length-1?(ok?(f.same>=2?'Super magnet · 6 seconds':'Token magnet · 4 seconds'):'Next stretch · Slower pace and jump cues'):ok?'Correct · '+(racing?'One star earned':'Nicely done'):'Read the explanation below.'
 return reactBox(f.m,f.head,msg)+explain(x).replace('<strong>Correct</strong>','<strong>Why it works</strong>').replace('<strong>Let’s work it out</strong>',x.s===4?'<strong>درست جواب</strong>':'<strong>Correct answer</strong>')
}
function sprintHome(){sprintInfo('home()')}
function sprintInfo(back='missions()'){
 const saved=save.openTrail,ready=saved&&saved.at<=4
 panel('Murree ridge / 144 metres','Free run',`<div class="stack freer">
 <div class="startBanner">${emotionFace('recovery')}<div><small>CADET ${nick.toUpperCase()}</small><strong>Run the ridge</strong><span>Steer left or right. Tap to jump.</span></div></div>
 <div class="raceSelect">
 <div>${icon('star',24)}<strong>Quiz run</strong><span class="badgeMini">4 gates</span></div>
 <p>Answer questions from four subjects. A correct answer attracts tokens. Miss one and the track slows down to help you jump.</p>
 <button class="btn main" onclick="startQuizTrail()">${ready&&saved.at===4?'View quiz result':ready?'Resume quiz run · '+saved.items.filter(q=>q.v).length+' / 4':'Start quiz run'} ${icon('arrow',18)}</button></div>
 <div class="raceSelect"><div>${shoe}<strong>Track only</strong><span class="badgeMini">Best ${save.athletic} / 36</span></div>
 <p>Collect 24 tokens and clear or dodge 12 obstacles. Jump on the gold arrows for a burst of speed. No questions.</p>
 <button class="btn outline" onclick="enterCourse(2,-1,true)">Start track run ${icon('arrow',18)}</button></div>
 <small>Both runs are for practice. They leave your mock score and mission badges unchanged.</small></div>`,back,'flag','narrow')
}
function mixedSet(){
 let missed=shuffle(Object.keys(save.miss).filter(key=>/^[0-5]\.\d+$/.test(key)))
 const chosen=[]
 for(const key of missed){
   const [s,j]=key.split('.').map(Number)
   if(chosen.length>=2)break
   if(!chosen.some(q=>q.s===s)&&BANK[s]?.[j])chosen.push(objective(s,j))
 }
 for(const s of shuffle(range(6))){
   if(chosen.length>=4)break
   if(!chosen.some(q=>q.s===s))chosen.push(pickBank(s,1)[0])
 }
 return shuffle(chosen)
}
function startQuizTrail(){enterCourse(2,-7,false)}
function saveHurdleScore(r){
 let points=scoreOf(r);save.athletic=Math.max(points,save.athletic||0);storeGame()
 return points
}
function retrySet(items,close){
 const todo=shuffle(items.filter(x=>x.v!==1).map(q=>objective(q.s,q.j)))
 if(!todo.length)return
 window.runRematch=()=>startRun(todo[0].s,0,false,todo)
 return btn('Retry missed · '+todo.length,'runRematch()','main')
}
function falconResult(r){
  if((r.raced||0)<34)return ''
  const islam=inUrdu(r.s)&&!r.mixed&&!timed
  return '<div class="falconResult" '+(islam?'lang="ur" dir="rtl"':'')+'>'+icon('flag',20)+(r.beat?(islam?'آپ سنہرے باز سے آگے نکل گئیں!':'You beat the golden falcon!'):(islam?'اگلی بار آخری مرحلے میں رکاوٹوں سے بچیں۔':'The falcon won. Clear the last three bars to beat it.'))+'</div>'
}
function endQuizTrail(r){
 let hits=r.items.filter(x=>x.v===1).length,total=scoreOf(r)
 save.freeRecord=Math.max(hits,save.freeRecord||0)
 save.openTrail=null
 storeGame()
 const replay=retrySet(r.items)
 panel('Free run / Four checkpoints','Quiz run complete',`<div class="stack">
 ${scoreMood(hits,4)}${falconResult(r)}
 <div class="runResult"><div>${stars(hits)}<strong>${hits} / 4</strong>Answers</div><div><strong>${r.stash.length} / 24</strong>Tokens</div><div><strong>${r.avoids.length} / 12</strong>Obstacles</div></div>
 <div class="actions">${replay||''}${btn('New quiz run','startQuizTrail()',replay?'outline':'main')}${btn('Campus map','missions()','outline')}</div>
 <small>Your best quiz run is ${save.freeRecord} / 4. New runs bring back up to two of your missed questions.</small>
 <details><summary>Review all four answers</summary>${r.items.map(x=>'<h3>'+subj[x.s]+'</h3>'+reviewItem(x)).join('')}</details></div>`,'home()','flag','narrow')
 if(hits>=3)burst()
}
function trackExpression(mood,caption,delay=1200){
 if(!timed&&inUrdu(active?.s)&&!active.mixed)caption=({'Nearly!':'پھر کوشش کریں','Nice recovery!':'بہت خوب!','Well done!':'شاباش!','Run complete':'دوڑ مکمل ہوئی','Super magnet':'طاقتور مقناطیس','Magnet on':'مقناطیس مل گیا','Steady pace':'آہستہ چلیں'})[caption]||'بہترین!'
 const elem=$('trackMood')
 if(!elem)return
 elem.innerHTML=emotionFace(mood)+'<span>'+esc(caption)+'</span>'
 elem.className=mood+' present'
 clearTimeout(trackExpression.wait)
 trackExpression.wait=setTimeout(()=>{if(elem.isConnected)elem.classList.remove('present')},delay)
}
function glint(id){
 const el=$(id)
 if(!reduce&&el&&el.animate)el.animate([{scale:1},{scale:1.28,offset:.35},{scale:1}],{duration:325,easing:'ease-out'})
}
function runEffect(effect){
 const node=$('speedFx');if(!node||reduce)return
 node.className='fx-'+effect
 if(node.animate)node.animate([{opacity:0},{opacity:.86,offset:.2},{opacity:0}],{duration:effect==='hit'?525:860,easing:'ease-out'})
}
function flySpark(){
 const zone=$('coinFlight'),target=$('funds')
 if(!zone||!target||reduce||!target.getBoundingClientRect||!zone.appendChild)return
 const p=document.createElement('i'),to=target.getBoundingClientRect()
 p.textContent='★'
 zone.appendChild(p)
 const dx=to.left-innerWidth*.5,dy=to.top-innerHeight*.52
 if(!p.animate){p.remove();return}
 const animation=p.animate([{transform:'translate(0,0) scale(.5) rotate(-90deg)',opacity:.4},{transform:'translate('+dx*.3+'px,'+dy*.78+'px) scale(1.25) rotate(1deg)',opacity:1,offset:.48},{transform:'translate('+dx+'px,'+dy+'px) scale(.52) rotate(110deg)',opacity:.4}],{duration:500,easing:'ease-out'})
 animation.onfinish=()=>{p.remove();glint('funds')}
}



// Alpine field guide. Practice, trail gates and the mock use the same answer model.
function qxSky(){
 const tree=(x,y,h)=>`<path transform="translate(${x} ${y}) scale(${h/40})" d="M0 -40l-7 15h4l-7 11h5L-13 -3h11v4h4v-4h11L5 -14h5L3 -25h4Z"/>`
 return `<svg class="qx-sky" aria-hidden="true" viewBox="0 0 420 104" preserveAspectRatio="xMaxYMax meet"><g fill="#b4fce7" opacity=".68"><circle cx="151" cy="8" r="1.1"/><circle cx="324" cy="14" r=".8"/><path d="m194 20 1-4 1 4 4 1-4 1-1 4-1-4-4-1zM365 35l1-4 1 4 4 1-4 1-1 4-1-4-4-1z"/></g>
 <circle fill="#fcdb89" cx="273" cy="51" r="38" opacity=".09"/><circle fill="#fcdb89" cx="273" cy="51" r="31" opacity=".2"/><circle fill="#ffe19c" cx="273" cy="51" r="24"/>
 <path fill="#398b91" d="M49 102l77-49 28 12 20-16 24 6 18-9 22 9 31-16 17 19 18-8 20 1 25-19 71 31v41H0Z"/>
 <path fill="#22667a" d="M0 104l85-31 49-4 31-32 15 7 42-31 51 47 37-11 33 18 29 3 48-14v48Z"/>
 <path fill="#bce1dc" d="M180 44l42-31 51 47-25-14-18-18 4 11-14-11-12 13 1-9Z"/>
 <path fill="#467f87" d="m222 13-3 15-23 37 43-15-9-22 4 11-14-11-12 13 1-9-29 12z" opacity=".54"/>
 <path fill="#0c505a" d="M20 104 148 62l36 22 44-14 17-1 52-37 16 15 13-6 94 40v23Z"/>
 <path fill="#84c3c4" d="m263 55 34-23 16 15 13-6 17 8-16-3-14 8-5-7-8-2-3-7-12 14 1-6z"/>
 <g fill="#093e48">${range(39).map(i=>tree(65+i*9.5,85+Math.sin(i*.47)*7,(i*17%11)+7)).join('')}<path d="M0 104 90 87l33-8 76 13 43-15 34 5 30-8 114 11v19Z"/></g>
 <g fill="#092b40"><path d="M0 104 75 85l62 14 95-5 112-13 76-10v33Z"/>${range(21).map(i=>tree(201+i*11,99-i*1.24,8+Math.abs(i*11%17)+i*1.22)).join('')}${tree(389,91,71)}${tree(336,96,53)}${tree(317,99,50)}</g></svg>`
}
function qxPanel(label,title,content,back,ic,opt={}){
 const {gate=false,mock=false,locked=false,avatar=false,kind=''}=opt
 const alt=inUrdu(ic)?(mock?'امتحان روکیں':'بند کریں'):gate?'Save and exit to map':mock?'Pause test':'Close'
 const inner=`<div class="overlay qx-overlay"><section class="panel qx-panel ${inUrdu(ic)?'jr-ur':''} ${kind} ${locked?'unlocked':''}" ${gate?'role="dialog" aria-modal="true"':''} aria-labelledby="cardtitle">
 <div class="phead">${qxSky()}${avatar&&!mock?emotionFace('ready'):dot(ic)}<div class="qx-name"><div class="qx-kicker">${label}</div><h2 id="cardtitle" data-focus tabindex="-1">${title}</h2></div><button class="sq" aria-label="${alt}" onclick="${back}">${icon('close',21)}</button></div>
 <div class="inside">${content}</div></section></div>`
 if(!gate)return screen('panel',inner)
 const wall=$('wall')
 wall.hidden=false;$('playground').inert=true;wall.innerHTML=inner
 $('cardtitle').focus({preventScroll:true});syncMusic()
}
function qxFigure(x,mock=false){
 let svg=diagram(x)
 if(!svg)return ''
 // While the mock is open only the unannotated diagram is available.
 if(mock)svg=svg.replace(/<g class="sd7motion">[\s\S]*?<\/svg>/,'</svg>').replace(/<path[^>]*class="md7trace"[^>]*\/>/g,'').replace(/<input[^>]*>/g,'').replace(/<span>[^<]*<\/span>/g,'')
 return `<div class="qx-diagram"><div class="qx-art">${svg}</div>
 <button class="qx-zoom" aria-label="Enlarge diagram" title="Enlarge diagram" onclick="qxEnlarge(this)"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6m-3-3v6"/></svg></button></div>`
}
function qxEnlarge(btnEl){
 const art=btnEl.parentElement.querySelector('.qx-art'),clone=art.cloneNode(true),dlg=document.createElement('dialog')
 dlg.className='qx-lens';dlg.setAttribute('aria-label','Enlarged diagram')
 dlg.innerHTML=`<div class="flex"><strong>Diagram</strong><button class="sq" aria-label="Close diagram" onclick="this.closest('dialog').close()">${icon('close')}</button></div><div class="qx-scroll"></div><div class="flex qx-controls"><button aria-label="Zoom out" onclick="qxScale(this,-1)" disabled>−</button><output>100%</output><button aria-label="Zoom in" onclick="qxScale(this,1)">+</button></div>`
 dlg.querySelector('.qx-scroll').appendChild(clone)
 document.body.appendChild(dlg)
 const a=art.querySelector('input'),b=clone.querySelector('input')
 if(b)b.checked=a.checked
 dlg.addEventListener('close',()=>{if(a)a.checked=b.checked;dlg.remove();btnEl.focus({preventScroll:true})},{once:true})
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})
 dlg.showModal()
}
function qxScale(el,d){
 const dlg=el.closest('dialog'),box=dlg.querySelector('.qx-scroll'),level=Math.max(0,Math.min(4,+(dlg.dataset.level||0)+d))
 const x=(box.scrollLeft+box.clientWidth/2)/box.scrollWidth,y=(box.scrollTop+box.clientHeight/2)/box.scrollHeight
 dlg.dataset.level=level;box.firstElementChild.style.width=(100+level*50)+'%'
 box.scrollLeft=x*box.scrollWidth-box.clientWidth/2;box.scrollTop=y*box.scrollHeight-box.clientHeight/2
 dlg.querySelector('output').textContent=(100+level*50)+'%'
 const controls=dlg.querySelectorAll('.qx-controls button');controls[0].disabled=!level;controls[1].disabled=level===4
}
function qxSelect(j,mock){
 const r=mock?save.mock:save.run,x=r?.items[r.at]
 if(x?.order&&x.k==='q'&&!r.done)answer(mock,x.order[j])
}
window.addEventListener('keydown',e=>{
 if(document.querySelector?.('.qx-lens[open]')){e.stopImmediatePropagation();return}
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target?.matches?.('textarea,input,select'))return
 const c=app.querySelector?.('.qx-test .choice:enabled')
 if(!c||!e.key)return
 const key=e.key.replace(/[۱-۴١-٤]/g,d=>String(d.charCodeAt(0)&15))
 if(!/^[a-d1-4]$/i.test(key))return
 e.preventDefault();e.stopImmediatePropagation()
 const j='abcd1234'.indexOf(key.toLowerCase())%4
 app.querySelectorAll('.qx-test .choice')[j]?.click()
},true)
function qxProgress(r,gate){
 const n=r.items.length,h=r.items.filter(x=>x.v===1).length
 const steps=r.items.map((x,j)=>`<i class="${x.v===1?'ok':x.v?'miss':j===r.at?'here':''}"></i>`).join('')
 if(inUrdu(r.items[r.at].s))return `<div class="qx-progress"><b>${gate?'مرحلہ':'سوال'} ${urNum(r.at+1)} از ${urNum(n)}</b><div class="qx-route" aria-hidden="true">${steps}</div><b class="qx-points">${icon(gate?'star':'badge',19)} ${urNum(h)} ${gate?h===1?'ستارہ':'ستارے':'درست'}</b></div>`
 return `<div class="qx-progress"><b>${gate?'Checkpoint':'Question'} ${r.at+1} of ${n}</b><div class="qx-route" aria-hidden="true">${steps}</div><b class="qx-points">${icon(gate?'star':'badge',19)} ${h} ${gate?h===1?'star':'stars':'correct'}</b></div>`
}
function qxSolution(r,x,gate){
 const f=feeling(r.items,r.at),q=question(x),ok=x.v===1,ur=x.s===3||x.s===4
 if(ur)f.head=ok?(f.m==='perfect'?'تمام جواب درست ہیں!':f.m==='recovery'?'شاباش، اب جواب درست ہے!':f.same>1?'مسلسل '+urNum(f.same)+' درست جواب!':'بالکل درست!'):(f.same>1?'آئیے، ایک ایک قدم آگے بڑھیں۔':'آئیے، جواب کو سمجھیں۔')
 const reward=ur?(gate&&r.at+1<r.items.length?(ok?(f.same>=2?'۶ سیکنڈ تک سکے خود ملیں گے':'۴ سیکنڈ تک سکے خود ملیں گے'):'اگلا مرحلہ آہستہ چلے گا اور اشارے ملیں گے'):gate&&ok?'ایک ستارہ ملا':''):gate&&r.at+1<r.items.length?(ok?(f.same>=2?'Super magnet · 6s':'Token magnet · 4s'):'Slower pace + jump cues'):gate&&ok?'One star earned':''
 const ref=q[7]?`<a href="${esc(q[7])}" rel="noreferrer noopener" target="_blank">Source · ${esc(q[8])} ↗</a>`:''
 return `<div class="qx-result ${ok?'qx-win':'qx-try'}" role="status">${emotionFace(f.m)}<div class="qx-reason"><div class="qx-well"><strong>${f.head}</strong>${reward?`<span>${icon(ok?'star':'flag',15)}${reward}</span>`:''}</div>
 ${!ok?`<div class="qx-right ${ur?'ur':''}" ${ur?'lang="ur"':''}>${ur?'درست جواب':'Correct answer'} · ${esc(q[1])}</div>`:''}
 <p ${ur?'class="ur" lang="ur"':''}>${esc(q[5])}</p>${ref}</div></div>`
}
function qxQuestion(r,mock,gate){
 const x=r.items[r.at],s=x.s,ur=s===3||s===4,q=question(x),lock=!mock&&!!x.v,last=r.at===r.items.length-1
 const pos=mock?r.items.slice(0,r.at+1).filter(a=>a.s===s&&a.k==='q').length:0
 const choices=x.order.map((v,j)=>{
  const css=lock?v===1?'correct':v===x.v?'wrong':'':v===x.v?'on':''
  const glyph=lock&&css?icon(css==='correct'?'check':'close',19):ur?['الف','ب','ج','د'][j]:'ABCD'[j]
  return `<button type="button" class="choice ${css}" style="--delay:${j*.04}s" aria-pressed="${v===x.v}" onclick="${gate?'chooseGate('+j+')':'qxSelect('+j+','+mock+')'}" ${lock?'disabled':''}><span class="key">${glyph}</span><span ${ur?'lang="ur" class="ur"':''}>${esc(q[v])}</span></button>`
 }).join('')
 const head=ur?(mock?'آزمائشی امتحان · سوال '+urNum(pos)+' از ۲۰':gate?'علمی دوڑ':'باب وار مشق'):mock?'Mock test · MCQ '+pos+' of 20':gate?(r.mixed?'Quiz run':stations[s])+' · Cadet run':'Chapter practice'
 const forward=ur?(gate?(last?'دوڑ مکمل کریں':'دوڑ جاری رکھیں'):(last?'نتیجہ دیکھیں':'اگلا سوال')):gate?last?'Finish run':'Keep running':last?'See results':'Next question'
 const help=ur?(lock?(x.v===1?(gate?'ستارہ مل گیا':'درست جواب'):'دوبارہ مشق کے لیے محفوظ ہو گیا'):'ایک جواب چنیں'):lock?x.v===1?gate?'Star collected':'Correct':'Saved for practice':'Choose one answer'
 const action=lock?btn(forward+icon(ur?'back':'arrow',19),gate?'nextGate()':'nextPractice()','main','id="'+(gate?'gateNext':'forward')+'"'):gate?btn(ur?'محفوظ کر کے نکلیں':'Save & exit','missions()','compact outline'):ur?'<small class="qx-shortcut">کی بورڈ پر ۱ سے ۴ تک کوئی عدد دبائیں</small>':'<small class="qx-shortcut">Keys <kbd>A</kbd> – <kbd>D</kbd> or <kbd>1</kbd> – <kbd>4</kbd></small>'
 const nav=mock?mockFooter(r):`<div class="navline flex qx-nav"><small>${icon(lock?x.v===1?'check':'flag':'help',17)} ${help}</small>${action}</div>`
 const body=`<div class="stack quiz qx-test ${!mock&&!lock?'fresh':''}" data-mock="${mock}" ${ur?'lang="ur" dir="rtl"':''}>${mock?mockNav(r,x):qxProgress(r,gate)}
 <div class="question ${ur?'ur':''}" ${ur?'lang="ur"':''}>${esc(q[0])}</div>${qxFigure(x,mock)}
 <div class="answers ${Math.max(...q.slice(1,5).map(t=>t.length))>46?'long':''}">${choices}</div>
 ${lock?qxSolution(r,x,gate):''}${nav}</div>`
 qxPanel(head,subj[s],body,gate?'missions()':mock?'leaveMock()':'selectStage('+s+')',s,{gate,mock,locked:lock,avatar:!lock,kind:'quizpanel'})
 if(lock){
  const next=$(gate?'gateNext':'forward')
  next.focus({preventScroll:true})
  next.scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})
 }
}
function renderQuiz(mock=false){
 const r=mock?save.mock:save.run
 if(!r||r.done)return home()
 const x=r.items[r.at]
 if(mock&&x.k!=='q')return renderOpen(r,x,true)
 layout(x);storeGame();qxQuestion(r,mock,false)
}
function showGate(){
 if(!runner||active.at>=4)return
 runner.pause();gateMode='question'
 active.atGate=true;layout(active.items[active.at]);storeGame();paintTrack()
 qxQuestion(active,false,true)
}

function training(){
 const activeRun=save.run
 const panelBody=`<div class="stack qx-study">
 ${activeRun?btn(inUrdu(activeRun.items[0].s)?subj[activeRun.items[0].s]+' کی مشق جاری رکھیں':'Resume '+subj[activeRun.items[0].s]+' · '+(activeRun.at+1)+' of '+activeRun.items.length+icon('arrow',17),'resumeRun()','main'):''}
 <div class="qx-hint">Pick a subject to start a quiz or take ${nick} on a cadet run.</div>
 <div class="subjectmenu qx-subjects">${subj.map((v,i)=>`<button style="--stamp:${colours[i]}" onclick="${i===6?'openDesk(6)':'selectStage('+i+')'}">${dot(i)}<span ${inUrdu(i)?'lang="ur" dir="rtl"':''}>${v}<small>${i===4?'۵ ابواب · ۶۰ معروضی سوالات':i===3?'۷ ابواب · ۴۹ معروضی سوالات':i===6?'4 spoken prompts':UNITS[i].length+' topics · '+BANK[i].length+' MCQs'}</small></span>${icon('arrow',18)}</button>`).join('')}
 <button style="--stamp:#385f96" onclick="startLab(1)"><span class="dot">${box3D}</span><span>3D lab<small>Molecules & geometry</small></span>${icon('arrow',18)}</button></div>
 ${insights()}<div class="flex qx-bottom">${btn(icon('back',16)+'Home','home()','outline compact')}${btn('Syllabus & sources'+icon('paper',17),'guideBook()','outline compact')}</div></div>`
 qxPanel('Class VII skills · Class VIII entry','Chapter practice',panelBody,'home()',0,{avatar:true,kind:'qx-hub'})
}
function selectStage(s){
 if(s===6)return openDesk(s)
 const lang=s===0||s===4,n=Object.keys(save.miss).filter(v=>v.startsWith(s+'.')).length
 if(inUrdu(s))return urTopics(s,n)
 const actions=btn('Mixed 20','startRun('+s+',20)','primary compact')+(lang?btn('Writing + '+(s===4?'idioms':'proverbs'),'openDesk('+s+')','outline compact'):s===1||s===2?btn(box3D+'3D lab','startLab('+s+')','outline compact'):'')+(n?btn('Retry '+n,'retryMiss('+s+')','outline compact'):'')
 const topics=UNITS[s].map(([name,ids],k)=>{
  const {ok}=recap(s,k),resume=save.quests[s+'.'+k],done=ok===ids.length
  return `<div class="qx-unit ${done?'qx-mastered':''}"><span class="qx-index">${done?icon('check',17):num(k+1)}</span><div class="qx-topic"><b>${esc(name)}</b>
  <small><span aria-hidden="true"><i style="width:${100*ok/ids.length}%"></i></span>${ok} / ${ids.length} correct</small></div>
  ${btn('Quiz','unitDrill('+s+','+k+')','outline compact','aria-label="Quiz · '+esc(name)+'"')}${btn(icon('play',14)+(resume?'Resume':'Run'),'briefing('+s+','+k+')','main compact','aria-label="'+(resume?'Resume':'Run')+' · '+esc(name)+'"')}</div>`
 }).join('')
 qxPanel('Chapter practice · '+BANK[s].length+' questions',subj[s],`<div class="stack qx-study"><div class="actions">${actions}</div>
 <p class="qx-hint"><b>Quiz</b> for up to 5 questions. <b>Run</b> for 4 checkpoints on the trail.</p>
 <div class="qx-units">${topics}</div><div class="flex qx-bottom">${btn(icon('back',16)+'Subjects','training()','compact outline')}${btn('Home','home()','compact outline')}</div></div>`,'training()',s,{kind:'qx-hub'})
}
function mockInfo(){
 const r=save.mock,active=r&&!r.done
 const resume=active?'Resume · '+subj[r.items[r.at].s]:r?'Start a new mock':'Begin mock'
 const actions=btn(resume+icon('arrow',18),active?'renderQuiz(true)':r?'confirmNew()':'newMock()','main')+(active?btn('Start over','confirmNew()','outline'):r?btn('Latest results','markMenu(save.mock,true)','primary'):'')
 qxPanel('Class VIII · 2027–28','Entry test rehearsal',`<div class="stack qx-study">
 <div class="qx-brief"><div><b>120</b> MCQ marks</div><div><b>20</b> writing marks</div><div><b>10</b> interview marks</div></div>
 <div class="qx-hint">${active?`<b>${count(r)} of 125 tasks complete.</b> `:'<b>125 tasks · 150 marks.</b> '}Change any answer before you submit. Solutions appear afterwards.</div>
 <div class="actions">${actions}</div>
 <details><summary>What’s on the paper?</summary>${gridTable()}<p class="sub">Each new mock covers every practice topic. Current affairs uses 20 multiple-choice questions in this rehearsal.</p></details>
 <div class="qx-hint">Keep paper and a pencil ready. Try maths without a calculator. Ask an adult to assess writing and speaking with the checklists.</div>
 <small>This rehearsal is untimed. ${localOK?'Resume on this device in the same browser.':'Keep this page open. Local saving is unavailable.'}</small></div>`,'home()','paper',{kind:'qx-hub'})
}
function mockNav(r,x){
 if(inUrdu(x.s))return `<div class="qx-mock-nav">${progressBar(count(r),r.items.length,'<span id="count">'+urNum(count(r))+' از '+urNum(r.items.length)+' مکمل</span>')}<div class="flex"><div class="row">${btn(icon('map',17)+'تمام سوالات','palette()','compact outline')}${btn(icon('flag',17)+(x.f?'نشان ہٹائیں':'نشان لگائیں'),'flagIt()','compact '+(x.f?'main':'outline'),'id="flag"')}</div>${btn('امتحان ختم کریں','submitPage()','compact outline')}</div></div>`
 return `<div class="qx-mock-nav">${progressBar(count(r),r.items.length,'<span id="count">'+count(r)+' / '+r.items.length+' done</span>')}<div class="flex"><div class="row">${btn(icon('map',17)+'All tasks','palette()','compact outline')}${btn(icon('flag',17)+(x.f?'Flagged':'Flag'),'flagIt()','compact '+(x.f?'main':'outline'),'id="flag"')}</div>${btn('Finish…','submitPage()','compact outline')}</div></div>`
}
function renderOpen(r,x,mock){
 cur=x.s;storeGame()
 if(x.s===4)return urWrite(r,x,mock)
 const nav=mock?mockNav(r,x):''
 const foot=mock?mockFooter(r):`<div class="flex wrap navline">${r.at?btn(icon('back',17)+'Back','deskStep(-1)','outline'):btn('Save & exit','home()','outline')}${btn(r.at+1===r.items.length?'Finish practice':'Continue '+icon('arrow',17),'deskStep(1)','main','id="deskNext" '+(filled(x)?'':'disabled'))}</div>`
 qxPanel((mock?'Mock test · ':'Practice · ')+subj[x.s]+' · '+maxMarks(x)+' marks',openTitle(x),`<div class="stack qx-open">${nav}${openFields(x,mock)}${foot}</div>`,mock?'leaveMock()':'home()',x.s,{mock,avatar:!mock})
}

function reviewItem(x){
 const q=question(x),ur=x.s===3||x.s===4,lang=ur?'class="ur" lang="ur"':''
 return `<article class="stack sectionrule qx-review"><div ${lang}><b>${esc(q[0])}</b></div>${qxFigure(x)}<div ${lang}>${ur?'آپ کا جواب':'Your answer'} · ${x.v?esc(q[x.v]):'—'}</div>${explain(x)}</article>`
}


const jPanelDefault=qxPanel
qxPanel=function(label,title,content,back,s,options={}){
 if(options.mock||!Number.isInteger(s)||!jWorlds[s])return jPanelDefault(label,title,content,back,s,options)
 const {gate=false,locked=false,avatar=false,kind=''}=options
 const [ink,sky,pearl]=jWorlds[s],islam=inUrdu(s)
 let tagLine=label
 if(gate&&active){
    const i=active.at
    tagLine=islam?(active.mixed?'سوالات کی دوڑ':stations[s])+' · '+jWorlds[s][4+i]:(active.mixed?'Quiz run':stations[s])+' · '+jWorlds[s][4+i]
    if(locked&&i<3&&!islam){
      const next=['Sky Bridge · Jump on gold','Snow Pass · Dodge the signs','Sunset Court · Race the falcon'][i]
      content=content.replace(/(<small><svg[^<]*>.*?<\/svg> )(Star collected|Saved for practice)(<\/small>)/,(_,prefix,status,suffix)=>prefix+'<span class="jr-outcome">'+status+'</span><span class="jr-next">'+next+'</span>'+suffix)
    }
 }
 const anchorTitle=islam?(gate?'محفوظ کر کے نقشے پر واپس جائیں':'بند کریں'):gate?'Save and exit to map':'Close'
 const style='--j-ink:'+ink+';--j-sky:'+sky+';--j-pearl:'+pearl
 const inner=`<div class="overlay qx-overlay"><section class="panel qx-panel jr-panel ${islam?'jr-ur':''} ${kind} ${locked?'unlocked':''}" style="${style}" ${gate?'role="dialog" aria-modal="true"':''} aria-labelledby="cardtitle">
 <div class="phead">${journeyMural(s)}${avatar?emotionFace('ready'):'<span class="jr-medal" aria-hidden="true">'+journeyGlyph(s)+'</span>'}
 <div class="qx-name" ${islam?'lang="ur" dir="rtl"':''}><div class="qx-kicker">${avatar?journeyGlyph(s):''}<span>${tagLine}</span></div><h2 id="cardtitle" data-focus tabindex="-1">${title}</h2></div><button class="sq" aria-label="${anchorTitle}" onclick="${back}">${icon('close',21)}</button></div>
 <div class="inside">${content}</div></section></div>`
 if(!gate)return screen('panel',inner)
 const wall=$('wall')
 wall.hidden=false;$('playground').inert=true;wall.innerHTML=inner
 $('cardtitle').focus({preventScroll:true});syncMusic()
}
const jRouteSteps=[
 ['Cedar Trail','Collect tokens','M1 20H23 M12 2L5 11H9L3 17H21L15 11H19Z M12 17V22'],
 ['Sky Bridge','Jump on gold','M2 19H22M5 21V4M19 21V4M2 9L5 5Q12 19 19 5L22 9M9 10V19M15 10V19'],
 ['Snow Pass','Dodge signs','M12 1V23M3 6L21 18M3 18L21 6M9 4L12 7L15 4M9 20L12 17L15 20M4 10L8 9L7 5M4 14L8 15L7 19M20 10L16 9L17 5M20 14L16 15L17 19'],
 ['Sunset Court','Race the falcon','M5 22V3M5 4C11 0 13 7 21 3V14C14 18 10 12 5 15Z']
]
function jRoute(q,ur=false){
 const steps=ur?[
 ['دیودار کی راہ','سکے لیں'],['معلق پل','چھلانگ لگائیں'],['برفانی درہ','راستہ بدلیں'],['صحنِ شام','دوڑ لگائیں']
 ].map(([name,tip],i)=>[name,tip,jRouteSteps[i][2]]):jRouteSteps
 return `<ol class="jr-itinerary" aria-label="${ur?'چار مرحلے':'Four sections'}">${steps.map(([name,tip,path],j)=>{
  const answer=q?.items?.[j]?.v
  const state=answer?'done':(q?.at??0)===j?'now':''
  return `<li class="${state}" ${state==='now'?'aria-current="step"':''}><span>${answer?icon('check',20):`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`}</span><b>${name}</b><small>${tip}</small></li>`
 }).join('')}</ol>`
}
briefing=function(s,k=-1){
 const q=save.quests[s+'.'+k],back=k>=0?'selectStage('+s+')':'missions()',oral=s===6
 const summary=oral?'Answer aloud':(k<0?'Mixed topics':esc(UNITS[s][k][0]))
 const answered=q?q.items.filter(x=>x.v).length:0
 const message=oral?'Speak to a listener. No microphone is needed.':q?.atGate?'You can pick up at the same question.':q?'Your previous answers are saved. Continue from your last checkpoint.':'Swipe or use the arrows to steer. Tap or press Space to jump. You can skip running with Question.'
 const steps=oral?'':jRoute(q)
 const controls=btn((oral?'Start interview':q?'Resume mission':'Start run')+icon('arrow',19),oral?'openDesk(6,true)':'enterCourse('+s+','+k+')','main')+(oral?'':btn('Choose topic','selectStage('+s+')','outline'))+btn('Map','missions()','outline')
 if(inUrdu(s)){
    const body=`<div class="stack jr-brief" lang="ur" dir="rtl">
     <div class="jr-id"><span>${icon('badge',19)} ${fieldnames[s]} کا تمغہ</span><b>${q?['کسی سوال کا جواب نہیں دیا','ایک جواب دیا','دو جواب دیے','تین جواب دیے','چار جواب دیے'][answered]:'چار سوالات'}</b></div>
     <p>${esc(assignments[s])}</p>
     ${jRoute(q,true)}
     <div class="jr-how"><b>${k<0?'مختلف موضوعات':esc(UNITS[s][k][0])}</b><p>${q?.atGate?'اسی سوال سے دوبارہ شروع کریں۔':'راستہ بدلنے کے لیے انگلی سے دائیں یا بائیں سوائپ کریں۔ چھلانگ لگانے کے لیے اسکرین کو چھوئیں۔ براہِ راست سوال پر جانے کے لیے «سوال» دبائیں۔'}</p>
     <small>ہر درست جواب پر ایک ستارہ ملے گا۔</small></div>
     <div class="actions">${btn((q?'دوبارہ جاری رکھیں':'دوڑ شروع کریں')+icon('back',19),'enterCourse('+s+','+k+')','main')}${btn('موضوع چنیں','selectStage('+s+')','outline')}${btn('نقشہ','missions()','outline')}</div></div>`
    return qxPanel('مہم '+urNum(s+1)+' · '+stations[s],subj[s],body,back,s,{kind:'jr-intro'})
 }
 const body=`<div class="stack jr-brief"><div class="jr-id"><span>${icon('badge',19)} ${fieldnames[s]} badge</span><b>${q?answered+' / 4 answered':oral?'4 prompts':'4 questions'}</b></div><p>${assignments[s]}</p>
 ${steps}
 <div class="jr-how"><b>${summary}</b><p>${message}</p>${oral?'':'<small>Only your answers count towards your subject stars.</small>'}</div>
 <div class="actions">${controls}</div></div>`
 qxPanel('Mission 0'+(s+1)+' · '+stations[s],subj[s],body,back,s,{kind:'jr-intro'})
}
sprintInfo=function(back='missions()'){
 const saved=save.openTrail,ready=saved&&saved.at<=4
 const text=ready&&saved.at===4?'View quiz result':ready?'Resume quiz run · '+saved.items.filter(q=>q.v).length+' / 4':'Start quiz run'
 const body=`<div class="stack jr-brief jr-free">
 ${jRoute(ready?saved:null)}
 <div class="jr-modes"><article><div>${journeyGlyph(7)}<strong>Quiz run</strong></div>
 <p>Four subjects, four stops. Get a token magnet for a correct answer or extra help after a miss.</p>
 ${btn(text+icon('arrow',18),'startQuizTrail()','main')}</article>
 <article><div>${shoe}<strong>Track only</strong></div>
 <p>Collect 24 tokens and clear 12 obstacles. No questions. Your best score is ${save.athletic} / 36.</p>
 ${btn('Start track run'+icon('arrow',18),'enterCourse(2,-1,true)','outline')}</article></div>
 <small>Steer left or right. Tap to jump. Both runs keep your mock score and badges unchanged.</small></div>`
 qxPanel('Murree ridge · 144 metres','Free run',body,back,7,{avatar:true,kind:'jr-intro'})
}



function urNum(n){return String(n).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
function urName(){return roster.find(row=>row[0]===nick)?.[1]||nick}

function urTopics(s,n){
 const writing=s===4
 const topics=UNITS[s].map(([name,ids],k)=>{
   const {ok}=recap(s,k),ongoing=save.quests[s+'.'+k],done=ok===ids.length
   return `<div class="qx-unit ${done?'qx-mastered':''}"><span class="qx-index">${done?icon('check',17):urNum(k+1)}</span><div class="qx-topic"><b>${esc(name)}</b><small><span aria-hidden="true"><i style="width:${100*ok/ids.length}%"></i></span>${urNum(ok)} از ${urNum(ids.length)} درست</small></div>
   ${btn('مشق','unitDrill('+s+','+k+')','outline compact','aria-label="مشق · '+esc(name)+'"')}${btn(ongoing?'جاری رکھیں':'دوڑ','briefing('+s+','+k+')','main compact','aria-label="دوڑ · '+esc(name)+'"')}</div>`
 }).join('')
 const study=writing?`<details class="ur-guide"><summary>جماعت ہفتم کا نصاب اور داخلہ ٹیسٹ کے نمبر</summary>
 <p>جماعت ہشتم میں داخلے کی تیاری کے لیے یہاں جماعت ہفتم کے منتخب موضوعات کی مشق کریں۔ کالج کے خاکے کے مطابق اردو کے کل ۳۰ نمبر ہیں۔</p>
 <p>قواعد کے ۲۰ معروضی سوالات کا ایک ایک نمبر ہے۔ خط، درخواست یا مضمون کے ۵ نمبر ہیں۔ پانچ محاورے جملوں میں استعمال کرنے کے مزید ۵ نمبر ہیں۔</p>
 <p>یہ مشقی سوالات ہیں۔ تحریر کی جانچ والدین یا استاد کر سکتے ہیں۔</p>
 <a target="_blank" rel="noopener noreferrer" href="${esc(SOURCES[10][1])}">قومی نصاب کی مثالیں · اردو، جماعت ہفتم ↗</a><br>
 <a target="_blank" rel="noopener noreferrer" href="${esc(SOURCES[11][1])}">اردو میں جانچ کے رہنما اصول ↗</a></details>`:''
 const body=`<div class="stack qx-study islam-body" lang="ur" dir="rtl"><div class="actions">${btn('مختلف ابواب کے ۲۰ سوالات','startRun('+s+',20)','primary compact')}${writing?btn('تحریر اور محاورے','openDesk(4)','main compact'):''}${n?btn('دوبارہ مشق · '+urNum(n),'retryMiss('+s+')','outline compact'):''}</div>
 <p class="qx-hint">پانچ سوالات حل کرنے کے لیے «مشق» چنیں۔ «دوڑ» کے چار مرحلے ہیں اور ہر مرحلے کے آخر میں ایک سوال ہے۔</p>
 <div class="qx-units">${topics}</div>${study}<div class="flex qx-bottom">${btn('تمام مضامین','training()','compact outline')}${btn('مرکزی صفحہ','home()','compact outline')}</div></div>`
 qxPanel('باب وار مشق · '+urNum(BANK[s].length)+' سوالات',subj[s],body,'training()',s,{kind:'qx-hub'})
}
function urReview(s,a,missed,errs){
 const report=btn('امتحان کی رپورٹ','markMenu(save.mock,true)','primary')
 const again=missed.length?btn(errs?'تمام ۲۰ سوالات':'غلط اور نامکمل جوابات','reviewMock('+s+','+!errs+')','outline')+btn('دوبارہ مشق','retryMock('+s+')','outline'):''
 qxPanel('۲۰ میں سے '+urNum(20-missed.length)+' درست جواب',subj[s],`<div class="stack islam-body" lang="ur" dir="rtl"><div class="actions">${report}${again}</div>${(errs?missed:a).map(reviewItem).join('')}${report}</div>`,'markMenu(save.mock,true)',s,{kind:'qx-hub'})
}
function urResult(s,r,hits,missed,mission){
 const total=r.items.length,full=hits===total
 const reaction=reactBox(full?'perfect':hits*4>=total*3?'finish':hits?'recovery':'support',full?'شاباش، تمام جواب درست ہیں!':hits?'اچھی کوشش!':'آئیے، دوبارہ کوشش کریں۔',full?(mission?outcomes[s]:'اب آپ کسی اور باب کی مشق کر سکتی ہیں۔'):'وضاحت پڑھیں اور رہ جانے والے سوالات کی دوبارہ مشق کریں۔')
 const again=missed.length?btn('دوبارہ مشق · '+urNum(missed.length),mission?'replayErrors()':'retryRound()','main'):''
 const replay=mission?btn('دوبارہ دوڑیں','enterCourse('+s+','+r.k+')','outline')+btn('نقشہ','missions()','outline')+btn(nextStage()>=0?'اگلی مہم':'پریڈ دیکھیں','briefingNext()','primary'):btn('مہم کھیلیں','briefing('+s+')','outline')
 const body=`<div class="stack islam-body" lang="ur" dir="rtl">${reaction}
 ${mission?falconResult(r)+'<div class="missionWin">'+icon(s,38)+'<div><div class="starline">'+stars(hits)+'</div><strong>'+fieldnames[s]+' کا تمغہ</strong></div></div><small>آپ نے ۲۴ میں سے '+urNum(r.stash.length)+' سکے جمع کیے اور '+urNum(r.avoids.length)+' رکاوٹیں عبور کیں۔ ہر درست جواب پر ایک ستارہ ملا۔</small>':''}
 <div class="actions">${again}${btn('ابواب','selectStage('+s+')','outline')}${s===4?btn('تحریر اور محاورے','openDesk(4)','outline'):''}${replay}</div>
 ${mission?'<details><summary>چاروں جوابات دیکھیں</summary>'+r.items.map(reviewItem).join('')+'</details>':missed.map(reviewItem).join('')}</div>`
 qxPanel(subj[s]+(mission?' · مہم مکمل ہوئی':' · مشق مکمل ہوئی'),urNum(total)+' میں سے '+urNum(hits)+' درست',body,mission?'missions()':'selectStage('+s+')',s,{kind:'qx-hub'})
 if(full||mission&&hits>=3)burst()
}
function urScreen(kicker,heading,inner,back,opts={}){
 qxPanel(kicker,heading,`<div class="stack qx-open ur-task islam-body" lang="ur" dir="rtl">${inner}</div>`,back,4,opts)
}
function urDesk(old){
 urScreen('اردو · جماعت ہفتم','تحریر اور محاورے',`<div class="qx-hint">پہلے خط، درخواست یا مضمون میں سے ایک چنیں۔ پھر پانچ محاوروں کو اپنے جملوں میں استعمال کریں۔ دونوں حصوں کے پانچ پانچ نمبر ہیں۔</div>
 <div class="actions">${[0,1,2].map(f=>btn(WORDS.ur.prompts[2*f][0],'newDesk(4,'+f+')','primary')).join('')}</div>
 <p>آپ یہاں اردو میں لکھ سکتی ہیں یا اپنی کاپی میں کام کر سکتی ہیں۔ مشق کے بعد نمونہ دیکھیں اور والدین یا استاد سے اپنی تحریر کی جانچ کروائیں۔</p>
 ${old?btn('پچھلی مشق دیکھیں','markMenu(save.desk[4],false)','outline')+'<small>نئی مشق شروع کرنے سے پچھلی تحریری مشق کی جگہ نئی مشق محفوظ ہو گی۔ آزمائشی امتحان کے جواب الگ رہیں گے۔</small>':''}
 <div class="actions">${btn('اردو کے ابواب','selectStage(4)','outline')}</div>`,'selectStage(4)')
}
function urTyping(j){
 const keys='اآبپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہھءیئےؤۃۂ،۔؟!۔۱۲۳۴۵۶۷۸۹۰َُِّْ«»'
 const letters=[...new Set([...keys])]
 return `<details class="ur-kbd" ontoggle="urPad(this,${j})"><summary>اردو کی بورڈ</summary><div class="ur-keys" onpointerdown="event.preventDefault()" onclick="urKey(event,${j})">${letters.map(l=>'<button type="button">'+l+'</button>').join('')}${['فاصلہ','نئی سطر','مٹائیں'].map((t,i)=>'<button class="ur-edit" data-op="'+i+'" type="button">'+t+'</button>').join('')}</div></details>`
}
function urPad(panel,j){
 const area=$('hand'+j);if(!area)return
 area.inputMode=panel.open?'none':'text'
 if(panel.open)area.focus({preventScroll:true})
}
function urKey(e,j){
 const key=e.target.closest('button'),area=$('hand'+j)
 if(!key||!area)return
 const op=key.dataset.op
 const text=op==='0'?' ':op==='1'?'\n':op==='2'?'':key.textContent
 let a=area.selectionStart,b=area.selectionEnd
 if(op==='2'&&a===b&&a>0){a--;if(a>0&&/[\uDC00-\uDFFF]/.test(area.value[a]))a--}
 if(area.value.length+text.length-(b-a)>area.maxLength)return
 area.setRangeText(text,a,b,'end')
 area.focus({preventScroll:true})
 area.dispatchEvent(new Event('input',{bubbles:true}))
 if(b>=area.value.length-1)area.scrollTop=area.scrollHeight
}
function urWords(t){return urNum((t.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}\u200c\u200d]*/gu)||[]).length)}
function urWrite(r,x,mock){
 const essay=x.k==='essay',p=essay?WORDS.ur.prompts[x.ref]:null,goal=p&&p[0]==='مضمون'
 const answer=(j,rows)=>`<textarea class="ur" dir="rtl" lang="ur" id="hand${j}" rows="${rows}" maxlength="${essay?8000:900}" aria-label="جواب ${urNum(j+1)}" placeholder="یہاں لکھیے…" oninput="writeText(${mock},4,${j},this.value)${essay?';document.getElementById(\'urWords\').textContent=urWords(this.value)':''}">${esc(x.w[j])}</textarea>${essay?`<div class="ur-meter"><span>الفاظ کی تعداد <output id="urWords">${urWords(x.w[0])}</output></span>${goal?'<span>جماعت ہفتم کی مشق کا ہدف کم از کم ۲۵۰ الفاظ ہے۔</span>':''}</div>`:''}${urTyping(j)}`
 const content=essay?`<label for="hand0">${esc(p[1])}</label>${answer(0,6)}`:`<p>ہر صورتِ حال کے مطابق دیے گئے محاورے کو اپنے جملے میں استعمال کریں۔ ہر درست جملے کا ایک نمبر ہے۔</p>${x.ref.map((ref,j)=>`<article class="sectionrule"><label for="hand${j}">${urNum(j+1)}۔ ${esc(WORDS.ur.sayings[ref][0])}<br><b>${esc(WORDS.ur.sayings[ref][1])}</b></label>${answer(j,2)}</article>`).join('')}`
 const foot=mock?mockFooter(r):`<div class="navline flex">${r.at?btn('پچھلا سوال','deskStep(-1)','outline'):btn('محفوظ کر کے نکلیں','selectStage(4)','outline')}${btn(r.at?'مشق مکمل کریں':'اگلا حصہ'+icon('back',17),'deskStep(1)','main','id="deskNext" '+(filled(x)?'':'disabled'))}</div>`
 const note='فرضی نام اور پتا استعمال کریں۔ '+(localOK?'تحریر اسی براؤزر میں محفوظ ہوتی ہے۔':'یہ صفحہ کھلا رکھیں۔')+' آپ کاپی پر بھی لکھ سکتی ہیں۔'
 urScreen((mock?'آزمائشی امتحان':'تحریری مشق')+' · اردو · ۵ نمبر',openTitle(x),`${mock?mockNav(r,x):''}<p class="ur-note">${note}</p>${content}<div class="checks"><label><input type="checkbox" ${x.paper?'checked':''} onchange="paperCheck(${mock},4,this.checked)">میں نے یہ حصہ کاپی میں مکمل کر لیا ہے۔</label></div>${foot}`,mock?'leaveMock()':'selectStage(4)',{mock,kind:'ur-writing'})
}
function urMarkButton(x,i,mock,s){
 const lab=x.graded?urNum(x.checks.filter(Boolean).length)+' از ۵':'۵ نمبر · جانچ باقی ہے'
 return btn(icon(4,19)+'<span class="ur-inline">اردو · '+openTitle(x)+' · '+lab+'</span>','gradeItem('+mock+','+s+','+i+')',x.graded?'outline':'primary')
}
function urSummary(r,info){
 const {sum,wait,assessed,open}=info
 const lead=wait?'جانچ باقی ہے':'جانچ مکمل ہوئی'
 const topic=wait?'والدین یا استاد ہر حصے کے لیے دی گئی فہرست کی مدد سے نمبر دے سکتے ہیں۔':'اپنا جواب نمونے سے ملائیں۔ جہاں غلطی ہوئی ہو وہاں دوبارہ مشق کریں۔'
 urScreen('اردو · تحریری مشق','تحریر اور محاورے',`${reactBox(wait?'finish':sum===10?'perfect':sum>=6?'finish':'support',lead,topic)}
 <div class="ur-scoreline"><strong>${assessed?urNum(assessed)+' میں سے '+urNum(sum)+' نمبر':'کل ۱۰ نمبر'}</strong>${wait?'<span>'+urNum(wait)+' نمبروں کی جانچ باقی ہے۔</span>':''}</div>
 ${open.map((x,i)=>urMarkButton(x,i,false,4)).join('')}
 <div class="actions">${btn('مزید مشق','openDesk(4)','primary')}${btn('ابواب','selectStage(4)','outline')}${btn('مرکزی صفحہ','home()','outline')}</div>`,'selectStage(4)')
}
function urConfirmRound(i,n,adv,pool,old){
 const label=['انگریزی','سائنس','ریاضی','اسلامیات','اردو','حالاتِ حاضرہ'][old.items[0].s]
 urScreen('مشق','ایک مشق پہلے سے جاری ہے',`<p>${label} کی مشق میں آپ سوال ${urNum(old.at+1)} پر ہیں۔ نئی مشق شروع کرنے سے پچھلی مشق ختم ہو جائے گی۔ دوڑ اور آزمائشی امتحان کی پیش رفت محفوظ رہے گی۔</p>${btn('پچھلی مشق جاری رکھیں','resumeRun()','primary')}<button class="btn outline" id="replaceRun">نئی مشق شروع کریں</button>`,'selectStage('+i+')')
 $('replaceRun').onclick=()=>startRun(i,n,adv,pool,true)
}

function urMockHelp(which){
 const r=save.mock,names=['انگریزی','سائنس','ریاضی','اسلامیات','اردو','حالاتِ حاضرہ','انٹرویو']
 const returnToTask=btn('سوال پر واپس جائیں','renderQuiz(true)','primary')
 const page=(title,inner)=>qxPanel('آزمائشی امتحان · '+urNum(count(r))+' از '+urNum(r.items.length)+' مکمل',title,'<div class="stack qx-open ur-task islam-body" lang="ur" dir="rtl">'+inner+'</div>','renderQuiz(true)',r.items[r.at].s)
 if(which==='leaveMock')return page('کیا آپ وقفہ لینا چاہتی ہیں؟',`<p>${localOK?'آپ کے جواب اسی براؤزر میں محفوظ ہیں۔ آپ مرکزی صفحے سے امتحان دوبارہ جاری رکھ سکتی ہیں۔':'جواب محفوظ رکھنے کے لیے یہ صفحہ کھلا رکھیں۔'}</p><div class="actions">${returnToTask}${btn('مرکزی صفحہ','home()','outline')}</div>`)
 if(which==='palette'){
 const all=names.map((s,i)=>{
 let n=0,other=[],nums=[]
 r.items.forEach((x,j)=>{
 if(x.s!==i)return
 const lab=x.k==='q'?urNum(++n):x.k==='oral'?'زبانی سوالات':x.s===4?openTitle(x):x.k==='essay'?'تحریر':'کہاوتیں'
 const css=(x.f?' f':'')+(filled(x)?' marked':'')+(r.at===j?' now':'')
 ;(x.k==='q'?nums:other).push(`<button class="jump${css}" aria-label="${s} ${lab}${x.f?'، نشان زدہ':''}${filled(x)?'، مکمل':''}" onclick="goMock(${j})">${lab}</button>`)
 })
 return `<div class="stack" style="gap:9px"><b>${s}</b>${nums.length?'<div class="jumpgrid">'+nums.join('')+'</div>':''}${other.length?'<div class="answers">'+other.join('')+'</div>':''}</div>`
 }).join('')
 return page('تمام سوالات',`<p>سبز رنگ کا مطلب ہے کہ آپ جواب دے چکی ہیں۔ نقطے والے سوال پر آپ نے نشان لگایا ہے۔ کسی بھی سوال پر جانے کے لیے اس کا نمبر دبائیں۔</p><div class="actions">${returnToTask}${btn('جوابات کا جائزہ لیں','submitPage()','outline')}</div>${all}${returnToTask}`)
 }
 const m=r.items.filter(x=>!filled(x)),flags=r.items.filter(x=>x.f)
 const gaps=names.map((s,i)=>[s,m.filter(x=>x.s===i).length]).filter(a=>a[1]).map(([s,n])=>s+' ('+urNum(n)+')').join('، ')
 return page('کیا آپ پرچہ جمع کروانا چاہتی ہیں؟',`<div class="box stack"><strong>باقی سوالات ${urNum(m.length)} · نشان زدہ سوالات ${urNum(flags.length)}</strong><p>${gaps||'آپ نے تمام سوالات مکمل کر لیے ہیں۔'}</p><div class="actions">${m.length?btn('پہلا نامکمل سوال','goMock('+r.items.indexOf(m[0])+')','primary'):''}${flags.length?btn('پہلا نشان زدہ سوال','goMock('+r.items.indexOf(flags[0])+')','outline'):''}${btn('تمام سوالات','palette()','outline')}</div></div><p>پرچہ جمع کروانے کے بعد آپ جواب تبدیل نہیں کر سکیں گی۔ خالی چھوڑے گئے کثیر الانتخابی سوال کا کوئی نمبر نہیں ملے گا۔ والدین یا استاد تحریری کام اور انٹرویو کی جانچ بعد میں کر سکتے ہیں۔</p><div class="actions">${btn(m.length?'نامکمل پرچہ جمع کروائیں':'پرچہ جمع کروائیں','submitMock()',m.length?'warn':'main')}${returnToTask}</div>`)
}

const originalText=JSON.stringify([BANK,WORDS,interview,assignments,outcomes]);personalise();home();warmRoute();if(!localOK)tell("Keep this tab open. Local saving is unavailable in this browser.")