/* Tema 04 · Los 80 verbos irregulares más importantes (presente · pasado · participio).
   Todo sale de una sola tabla (RAW): así la IPA de las tablas, de los ejemplos y del panel de palabras es la misma.
   Convención IPA: la de la tabla de Fonética (iː ɑː ɔː uː, ɝ ɚ). */
(function () {
const Q = App.Q;

/* ───────── Datos: una línea por verbo ─────────
   v1|v2|v3 | adaptada 1|2|3 | IPA 1|2|3 | español 1|2|3 | asociación | nota | frase pasado | frase participio | resp. pasado | resp. participio */
const RAW = `
go|went|gone|góu|uént|gón|ɡoʊ|wɛnt|ɡɔːn|ir|fui|ido|GO = voy → WENT = fui → GONE = me he ido.||Yesterday I ___ to the park.|She has already ___ home.||
do|did|done|dú|did|dan|duː|dɪd|dʌn|hacer|hice|hecho|DO = hago → DID = hice → DONE = hecho.||I ___ my homework last night.|Have you ___ your homework yet?||
have|had|had|jav|jad|jad|hæv|hæd|hæd|tener|tuve/tenía|tenido|HAVE = tengo → HAD = tuve/tenía → HAD = tenido.||We ___ a great time at the party.|I have ___ this phone for two years.||
say|said|said|séi|sed|sed|seɪ|sɛd|sɛd|decir|dije|dicho|SAY = digo → SAID = dije.||She ___ hello to everyone.|He has ___ that many times.||
be|was/were|been|bí|uáz/uér|bin|biː|wʌz/wɝ|bɪn|ser/estar|fui/estuve|sido/estado|BE → WAS/WERE → BEEN.|**Ojo:** WAS y WERE dependen del sujeto: *I / he / she / it* → **was**; *you / we / they* → **were**.|Yesterday I ___ very tired.|I have ___ to Spain twice.|was|
get|got|gotten|guét|gát|gáten|ɡɛt|ɡɑːt|ˈɡɑːtən|conseguir/obtener|conseguí|conseguido|GET = consigo → GOT = conseguí → GOTTEN = conseguido.|**Modern English:** en American English, **GOTTEN** es una forma muy común del participio. (En inglés británico se usa *got*.)|I ___ a new job last year.|She has ___ much better at English.||gotten/got
make|made|made|méik|méid|méid|meɪk|meɪd|meɪd|hacer/crear|hice|hecho|MAKE → MADE.||She ___ a delicious cake.|They have ___ a big decision.||
know|knew|known|nóu|nú|nóun|noʊ|nuː|noʊn|saber/conocer|supe/sabía|sabido/conocido|KNOW = sé → KNEW = sabía → KNOWN = conocido.||I ___ the answer yesterday.|She has ___ him for years.||
think|thought|thought|thínk|thót|thót|θɪŋk|θɔːt|θɔːt|pensar|pensé|pensado|THINK → THOUGHT.|**Ojo:** /θ/ es el sonido del TH sordo: lengua entre los dientes y solo aire.|I ___ about it all night.|I have ___ about you a lot.||
take|took|taken|téik|túk|téiken|teɪk|tʊk|ˈteɪkən|tomar/llevar|tomé/llevé|tomado/llevado|TAKE → TOOK → TAKEN.||She ___ the bus to work.|Someone has ___ my pen.||
see|saw|seen|sí|só|sín|siː|sɔː|siːn|ver|vi|visto|SEE = veo → SAW = vi → SEEN = visto.||I ___ a great movie last night.|Have you ever ___ snow?||
come|came|come|kam|kéim|kam|kʌm|keɪm|kʌm|venir|vine|venido|COME → CAME → COME.||He ___ home late yesterday.|They have just ___ back from Cali.||
find|found|found|fáind|fáund|fáund|faɪnd|faʊnd|faʊnd|encontrar|encontré|encontrado|FIND → FOUND.||I ___ my keys under the bed.|She has ___ a new apartment.||
give|gave|given|guív|guéiv|guíven|ɡɪv|ɡeɪv|ˈɡɪvən|dar|di|dado|GIVE = doy → GAVE = di → GIVEN = dado.||My teacher ___ me a good grade.|He has ___ me his phone number.||
tell|told|told|tél|tóuld|tóuld|tɛl|toʊld|toʊld|decir/contar|dije/conté|dicho/contado|TELL → TOLD.||She ___ me a funny story.|Nobody has ___ me the truth.||
feel|felt|felt|fíil|felt|felt|fiːl|fɛlt|fɛlt|sentir|sentí|sentido|FEEL → FELT.||I ___ happy after the class.|I have ___ better since Monday.||
become|became|become|bicám|bicéim|bicám|bɪˈkʌm|bɪˈkeɪm|bɪˈkʌm|convertirse|me convertí|convertido|BECOME → BECAME → BECOME.||She ___ a teacher in 2020.|He has ___ very confident.||
leave|left|left|líiv|left|left|liːv|lɛft|lɛft|salir/dejar|salí/dejé|salido/dejado|LEAVE = me voy → LEFT = me fui.||We ___ the house at seven.|She has ___ her phone at home.||
put|put|put|put|put|put|pʊt|pʊt|pʊt|poner|puse|puesto|¡Tres iguales!||I ___ my keys on the table.|She has ___ the book away.||
mean|meant|meant|mín|ment|ment|miːn|mɛnt|mɛnt|significar|significó|significado|MEAN → MEANT.||I ___ to call you yesterday.|I have always ___ what I said.||
keep|kept|kept|kíip|kept|kept|kiːp|kɛpt|kɛpt|mantener/guardar|mantuve/guardé|mantenido/guardado|KEEP → KEPT.||She ___ the secret for years.|I have ___ all your letters.||
let|let|let|let|let|let|lɛt|lɛt|lɛt|dejar/permitir|dejé/permití|dejado/permitido|¡Tres iguales!||My parents ___ me go to the party.|She has never ___ me down.||
begin|began|begun|bigín|bigán|bigán|bɪˈɡɪn|bɪˈɡæn|bɪˈɡʌn|comenzar|comencé|comenzado|BEGIN → BEGAN → BEGUN.||The class ___ at eight.|The movie has already ___.||
show|showed|shown|shóu|shóud|shóun|ʃoʊ|ʃoʊd|ʃoʊn|mostrar|mostré|mostrado|SHOW → SHOWED → SHOWN.||She ___ me her photos.|He has ___ me the way.||
hear|heard|heard|hír|hérd|hérd|hɪr|hɝd|hɝd|oír|oí|oído|HEAR → HEARD.||I ___ a strange noise last night.|Have you ___ the news?||
run|ran|run|ran|ran|ran|rʌn|ræn|rʌn|correr|corrí|corrido|RUN → RAN → RUN.||He ___ five miles yesterday.|She has ___ a marathon.||
bring|brought|brought|bring|brót|brót|brɪŋ|brɔːt|brɔːt|traer|traje|traído|BRING → BROUGHT.||She ___ her laptop to class.|He has ___ his friends today.||
write|wrote|written|ráit|róut|ríten|raɪt|roʊt|ˈrɪtən|escribir|escribí|escrito|WRITE → WROTE → WRITTEN.||I ___ an email this morning.|She has ___ three books.||
sit|sat|sat|sit|sat|sat|sɪt|sæt|sæt|sentarse|me senté|sentado|SIT → SAT.||We ___ in the front row.|He has ___ there for an hour.||
stand|stood|stood|stand|stud|stud|stænd|stʊd|stʊd|estar de pie|estuve de pie|estado de pie|STAND → STOOD.||She ___ by the door.|I have ___ here all day.||
lose|lost|lost|lúz|lost|lost|luːz|lɔːst|lɔːst|perder|perdí|perdido|LOSE → LOST.||I ___ my wallet yesterday.|He has ___ his keys again.||
pay|paid|paid|péi|péid|péid|peɪ|peɪd|peɪd|pagar|pagué|pagado|PAY → PAID.||She ___ for the tickets.|I have already ___ the bill.||
meet|met|met|míit|met|met|miːt|mɛt|mɛt|reunirse/conocer|me reuní/conocí|reunido/conocido|MEET → MET.||I ___ her at the airport.|We have ___ before.||
set|set|set|set|set|set|sɛt|sɛt|sɛt|colocar/establecer|coloqué|colocado|¡Tres iguales!||She ___ the table for dinner.|They have ___ a new goal.||
lead|led|led|líid|led|led|liːd|lɛd|lɛd|liderar/guiar|lideré/guié|liderado/guiado|LEAD → LED.||He ___ the team to victory.|She has ___ the project for two years.||
understand|understood|understood|anderstánd|anderstúd|anderstúd|ˌʌndɚˈstænd|ˌʌndɚˈstʊd|ˌʌndɚˈstʊd|entender|entendí|entendido|UNDERSTAND → UNDERSTOOD.||I finally ___ the lesson.|She has ___ everything.||
speak|spoke|spoken|spíik|spóuk|spóuken|spiːk|spoʊk|ˈspoʊkən|hablar|hablé|hablado|SPEAK → SPOKE → SPOKEN.||We ___ English all day.|He has ___ to the manager.||
read|read|read|ríid|red|red|riːd|rɛd|rɛd|leer|leí|leído|Misma escritura, diferente pronunciación.|**Presente:** READ /riːd/ · **Pasado y participio:** READ /rɛd/. Se escriben igual, pero suenan distinto.|I ___ that book last year.|She has ___ the whole report.||
spend|spent|spent|spend|spent|spent|spɛnd|spɛnt|spɛnt|gastar/pasar tiempo|gasté/pasé tiempo|gastado/pasado|SPEND → SPENT.||We ___ an hour practicing.|I have ___ all my money.||
send|sent|sent|send|sent|sent|sɛnd|sɛnt|sɛnt|enviar|envié|enviado|SEND → SENT.||She ___ me a message.|I have ___ the email.||
grow|grew|grown|gróu|grú|gróun|ɡroʊ|ɡruː|ɡroʊn|crecer|crecí|crecido|GROW → GREW → GROWN.||The tree ___ very fast.|My son has ___ a lot this year.||
win|won|won|uín|uán|uán|wɪn|wʌn|wʌn|ganar|gané|ganado|WIN → WON.||Our team ___ the game.|She has ___ three prizes.||
teach|taught|taught|tíich|tót|tót|tiːtʃ|tɔːt|tɔːt|enseñar|enseñé|enseñado|TEACH → TAUGHT.||He ___ me how to swim.|She has ___ English for ten years.||
buy|bought|bought|bái|bót|bót|baɪ|bɔːt|bɔːt|comprar|compré|comprado|BUY → BOUGHT.||I ___ a new phone last week.|They have ___ a house.||
build|built|built|bild|bilt|bilt|bɪld|bɪlt|bɪlt|construir|construí|construido|BUILD → BUILT.||They ___ a small table.|The company has ___ a new office.||
fall|fell|fallen|fol|fel|fólen|fɔːl|fɛl|ˈfɔːlən|caer|caí|caído|FALL → FELL → FALLEN.||He ___ off his bike.|The leaves have ___ from the tree.||
cut|cut|cut|cat|cat|cat|kʌt|kʌt|kʌt|cortar|corté|cortado|¡Tres iguales!||I ___ my finger yesterday.|She has ___ her hair.||
sell|sold|sold|sel|sóuld|sóuld|sɛl|soʊld|soʊld|vender|vendí|vendido|SELL → SOLD.||He ___ his car last month.|They have ___ all the tickets.||
break|broke|broken|bréik|bróuk|bróuken|breɪk|broʊk|ˈbroʊkən|romper|rompí|roto|BREAK → BROKE → BROKEN.||She ___ the glass.|The window was ___ by the storm.||
hit|hit|hit|hit|hit|hit|hɪt|hɪt|hɪt|golpear|golpeé|golpeado|¡Tres iguales!||The ball ___ the window.|He has ___ the target.||
eat|ate|eaten|íit|éit|íiten|iːt|eɪt|ˈiːtən|comer|comí|comido|EAT → ATE → EATEN.||We ___ pizza last night.|Have you ___ lunch yet?||
catch|caught|caught|cach|cót|cót|kætʃ|kɔːt|kɔːt|atrapar|atrapé|atrapado|CATCH → CAUGHT.||He ___ the ball.|The police have ___ the thief.||
draw|drew|drawn|dró|drú|drón|drɔː|druː|drɔːn|dibujar|dibujé|dibujado|DRAW → DREW → DRAWN.||She ___ a beautiful picture.|He has ___ a map.||
choose|chose|chosen|chúuz|chóuz|chóuzen|tʃuːz|tʃoʊz|ˈtʃoʊzən|escoger|escogí|escogido|CHOOSE → CHOSE → CHOSEN.||I ___ the blue one.|She has ___ a new career.||
fight|fought|fought|fáit|fót|fót|faɪt|fɔːt|fɔːt|pelear|peleé|peleado|FIGHT → FOUGHT.||They ___ for their rights.|He has ___ many battles.||
throw|threw|thrown|thróu|thrú|thróun|θroʊ|θruː|θroʊn|lanzar|lancé|lanzado|THROW → THREW → THROWN.||He ___ the ball to me.|She has ___ away the old clothes.||
shoot|shot|shot|shúut|shát|shát|ʃuːt|ʃɑːt|ʃɑːt|disparar|disparé|disparado|SHOOT → SHOT.||He ___ a video at the beach.|The photographer has ___ many photos.||
forget|forgot|forgotten|forgét|forgát|forgáten|fɚˈɡɛt|fɚˈɡɑːt|fɚˈɡɑːtən|olvidar|olvidé|olvidado|FORGET → FORGOT → FORGOTTEN.||I ___ my umbrella at home.|She has ___ my name.||
shake|shook|shaken|shéik|shúk|shéiken|ʃeɪk|ʃʊk|ˈʃeɪkən|sacudir|sacudí|sacudido|SHAKE → SHOOK → SHAKEN.||He ___ his head.|The news has ___ everyone.||
sing|sang|sung|sing|sang|sang|sɪŋ|sæŋ|sʌŋ|cantar|canté|cantado|SING → SANG → SUNG.||She ___ a beautiful song.|We have ___ this song many times.||
beat|beat|beaten|bíit|bíit|bíiten|biːt|biːt|ˈbiːtən|golpear/vencer|golpeé/vencí|golpeado/vencido|BEAT → BEAT → BEATEN.||Our team ___ the other team.|She has ___ me at chess twice.||
cost|cost|cost|kost|kost|kost|kɔːst|kɔːst|kɔːst|costar|costó|costado|¡Tres iguales!||The tickets ___ too much.|That mistake has ___ us a lot.||
hurt|hurt|hurt|hert|hert|hert|hɝt|hɝt|hɝt|doler/herir|dolió/herí|dolido/herido|¡Tres iguales!||My feet ___ after the walk.|She has ___ her knee.||
wake up|woke up|woken up|uéik ap|uóuk ap|uóuken ap|weɪk ʌp|woʊk ʌp|ˈwoʊkən ʌp|despertarse|me desperté|despertado|WAKE → WOKE → WOKEN.||I ___ at six this morning.|I have ___ early every day.||
sleep|slept|slept|slíip|slept|slept|sliːp|slɛpt|slɛpt|dormir|dormí|dormido|SLEEP → SLEPT.||I ___ very well last night.|He has ___ for ten hours.||
drink|drank|drunk|drink|drank|drank|drɪŋk|dræŋk|drʌŋk|beber|bebí|bebido|DRINK → DRANK → DRUNK.||I ___ some water.|He has ___ all the juice.||
hide|hid|hidden|jáid|jid|jíden|haɪd|hɪd|ˈhɪdən|esconder|escondí|escondido|HIDE → HID → HIDDEN.||I ___ my keys.|The treasure was ___ under the tree.||
ride|rode|ridden|ráid|róud|ríden|raɪd|roʊd|ˈrɪdən|montar|monté|montado|RIDE → RODE → RIDDEN.||She ___ her bike to work.|I have never ___ a horse.||
drive|drove|driven|dráiv|dróuv|dríven|draɪv|droʊv|ˈdrɪvən|conducir|conduje|conducido|DRIVE → DROVE → DRIVEN.||We ___ to the coast.|He has ___ this car for years.||
shut|shut|shut|shat|shat|shat|ʃʌt|ʃʌt|ʃʌt|cerrar|cerré|cerrado|¡Tres iguales!||She ___ the door.|The store has ___ for the day.||
steal|stole|stolen|stíil|stóul|stóulen|stiːl|stoʊl|ˈstoʊlən|robar|robé|robado|STEAL → STOLE → STOLEN.||Someone ___ my phone.|My bike has been ___.||
ring|rang|rung|ring|rang|rang|rɪŋ|ræŋ|rʌŋ|sonar/llamar|sonó/llamé|sonado/llamado|RING → RANG → RUNG.|**Nota:** *ring* para llamar por teléfono es más británico; en American English se dice más *call*.|The phone ___ at midnight.|The bell has ___ twice.||
fly|flew|flown|flái|flú|flóun|flaɪ|fluː|floʊn|volar|volé|volado|FLY → FLEW → FLOWN.||We ___ to Bogotá last week.|I have never ___ in a helicopter.||
blow|blew|blown|blóu|blú|blóun|bloʊ|bluː|bloʊn|soplar|soplé|soplado|BLOW → BLEW → BLOWN.||The wind ___ all night.|She has ___ out the candles.||
swim|swam|swum|suím|suám|suam|swɪm|swæm|swʌm|nadar|nadé|nadado|SWIM → SWAM → SWUM.||We ___ in the ocean.|He has ___ here many times.||
hold|held|held|hóuld|held|held|hoʊld|hɛld|hɛld|sostener|sostuve|sostenido|HOLD → HELD.||She ___ my hand.|They have ___ the meeting here.||
lie|lay|lain|lái|léi|léin|laɪ|leɪ|leɪn|acostarse/estar acostado|me acosté|estado acostado|LIE → LAY → LAIN.|**Ojo:** aquí LIE significa *acostarse*. No lo confundas con LIE = *mentir*, cuyo pasado es **LIED** /laɪd/.|I ___ in bed all morning.|He has ___ there for hours.||
feed|fed|fed|fíid|fed|fed|fiːd|fɛd|fɛd|alimentar|alimenté|alimentado|FEED → FED.||She ___ the dog this morning.|I have already ___ the cat.||
wear|wore|worn|uér|uór|uórn|wɛr|wɔːr|wɔːrn|llevar puesto|llevé puesto|llevado puesto|WEAR → WORE → WORN.||He ___ a blue shirt yesterday.|I have ___ this jacket for years.||
rise|rose|risen|ráiz|róuz|ráizen|raɪz|roʊz|ˈraɪzən|subir/elevarse|subí|subido|RISE → ROSE → RISEN.||The sun ___ at six.|Prices have ___ again.||
`;

const V = RAW.trim().split("\n").map((l, i) => {
  const f = l.split("|");
  return { n: i + 1, v: [f[0], f[1], f[2]], a: [f[3], f[4], f[5]], ipa: [f[6], f[7], f[8]], es: [f[9], f[10], f[11]], assoc: f[12], note: f[13] || "",
    s2: f[14], s3: f[15], ans2: f[16] || "", ans3: f[17] || "" };
});
const byV = {}; V.forEach(v => { byV[v.v[0]] = v; });

/* ───────── Ayudantes ───────── */
const uniq = a => [...new Set(a.filter(x => x != null && x !== ""))];
const tri = v => v.v.join(" – ");                              // go – went – gone
const triSay = v => v.v.map(x => x.replace("/", ", ")).join(", "); // para audio: go, went, gone
const fmtIpa = s => s.split("/").map(x => "/" + x + "/").join(" "); // wʌz/wɝ → /wʌz/ /wɝ/
const ipaTri = v => v.ipa.map(fmtIpa).join(" – ");
const nb = s => s.replace(/ /g, " ").replace(/[–\/]/g, "⁠$&⁠");                    // espacios que no se cortan (una fila = una línea)
const ipaPlain = v => v.ipa.map(x => x.replace(/\//g, " / ")).join(" – ");
const ES_REG = { be: "beed", see: "seed", lie: "lyed", fly: "flied", pay: "payed" };
const reg = w => {
  if (/ up$/.test(w)) return reg(w.replace(/ up$/, "")) + " up";
  if (ES_REG[w]) return ES_REG[w];
  if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + "ied";
  if (/e$/.test(w)) return w + "d";
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)) return w + w.slice(-1) + "ed";
  return w + "ed";
};
const pastAns = v => v.ans2 ? [v.ans2] : [v.v[1]];
const partAns = v => v.ans3 ? v.ans3.split("/") : [v.v[2]];
const fillS = (s, w) => s.replace("___", w);
const whyOf = v => `**${tri(v)}** · \`${ipaTri(v)}\`. ${v.assoc}`;

function distract(v, kind) {
  const ans = kind === "past" ? pastAns(v) : partAns(v);
  let pool;
  if (v.v[0] === "be") pool = kind === "past" ? ["were", "been"] : ["was", "be", "beed"];
  else if (kind === "past") pool = [reg(v.v[0]), v.v[2], v.v[0], v.v[0] + "s"];
  else pool = [v.v[1], reg(v.v[0]), v.v[0], v.v[0] + "s"];
  const out = uniq(pool).filter(x => !ans.includes(x) && !x.includes("/"));
  return out.slice(0, 2);
}
const mcqPast = v => Q.mcq(`${v.s2} (${v.v[0]})`, [pastAns(v)[0], ...distract(v, "past")], 0, whyOf(v), { full: fillS(v.s2, pastAns(v)[0]) });
const mcqPart = v => Q.mcq(`${v.s3} (${v.v[0]})`, [partAns(v)[0], ...distract(v, "part")], 0, whyOf(v), { full: fillS(v.s3, partAns(v)[0]) });
const fillPast = v => Q.fill(`${v.s2} (${v.v[0]})`, pastAns(v), whyOf(v), { full: fillS(v.s2, pastAns(v)[0]), hint: "Pasado simple (V2)" });
const fillPart = v => Q.fill(`${v.s3} (${v.v[0]})`, partAns(v), whyOf(v), { full: fillS(v.s3, partAns(v)[0]), hint: "Participio (V3)" });

/* Pares para "Une": grupos de 5 sin repetir el lado derecho */
function matchGroups(list, left, right) {
  const groups = []; let cur = []; let pend = list.slice();
  while (pend.length) {
    const next = [];
    pend.forEach(v => { const r = right(v); if (cur.some(p => p[1] === r)) next.push(v); else { cur.push([left(v), r]); if (cur.length === 5) { groups.push(cur); cur = []; } } });
    if (next.length === pend.length) { cur.length && groups.push(cur); cur = []; pend = []; } else pend = next;
  }
  if (cur.length) { if (cur.length < 3 && groups.length) groups[groups.length - 1] = groups[groups.length - 1].concat(cur); else groups.push(cur); }
  return groups;
}

/* ───────── Diccionario del tema: misma IPA que las tablas ───────── */
function buildWords() {
  const map = {};
  V.forEach(v => [0, 1, 2].forEach(k => {
    const forms = v.v[k].split(/[\/ ]/), ipas = v.ipa[k].split(/[\/ ]/);
    const label = k === 0 ? v.es[0] : k === 1 ? `${v.es[1]} (pasado de ${v.v[0]})` : `${v.es[2]} (participio de ${v.v[0]})`;
    forms.forEach((f, j) => {
      if (f === "up") return; const key = f.toLowerCase(), ip = ipas[j];
      if (!map[key]) { map[key] = { ipa: ip, parts: [label] }; return; }
      const e = map[key];
      if (e.ipa !== ip) e.parts.push(label.replace(/\)$/, `, /${ip}/)`)); else if (!e.parts.includes(label)) e.parts.push(label);
    });
  }));
  const out = {}; Object.keys(map).forEach(k => { out[k] = [map[k].ipa, map[k].parts.join(" · ")]; });
  return out;
}

/* ───────── Las 20 oraciones finales ───────── */
const S20 = [
  { vs: ["go", "do", "have", "say"], forms: ["went", "did", "had", "said"], en: "I went to work early, did my homework, had a meeting, and said hello to my students.", es: "Fui temprano al trabajo, hice mi tarea, tuve una reunión y saludé a mis estudiantes.", base: "I (go) to work early, (do) my homework, (have) a meeting, and (say) hello to my students." },
  { vs: ["be", "get", "make", "know"], forms: ["was", "got", "made", "knew"], en: "I was tired, but I got a coffee, made a plan, and knew I could finish the work.", es: "Estaba cansado, pero conseguí un café, hice un plan y sabía que podía terminar el trabajo.", base: "I (be) tired, but I (get) a coffee, (make) a plan, and (know) I could finish the work." },
  { vs: ["think", "take", "see", "come"], forms: ["thought", "took", "saw", "came"], en: "I thought about the problem, took some notes, saw the solution, and came back to class.", es: "Pensé en el problema, tomé algunas notas, vi la solución y regresé a clase.", base: "I (think) about the problem, (take) some notes, (see) the solution, and (come) back to class." },
  { vs: ["find", "give", "tell", "feel"], forms: ["found", "gave", "told", "felt"], en: "We found the answer, gave the student some advice, told him the truth, and felt much better.", es: "Encontramos la respuesta, le dimos un consejo al estudiante, le dijimos la verdad y nos sentimos mucho mejor.", base: "We (find) the answer, (give) the student some advice, (tell) him the truth, and (feel) much better." },
  { vs: ["become", "leave", "put", "mean"], forms: ["became", "left", "put", "meant"], en: "She became more confident, left the room, put her books on the table, and explained what she meant.", es: "Ella adquirió más confianza, salió del salón, puso sus libros sobre la mesa y explicó lo que quería decir.", base: "She (become) more confident, (leave) the room, (put) her books on the table, and explained what she (mean)." },
  { vs: ["keep", "let", "begin", "show"], forms: ["kept", "let", "began", "showed"], en: "We kept working, let the students ask questions, began the lesson, and showed them the new material.", es: "Seguimos trabajando, dejamos que los estudiantes hicieran preguntas, comenzamos la clase y les mostramos el nuevo material.", base: "We (keep) working, (let) the students ask questions, (begin) the lesson, and (show) them the new material." },
  { vs: ["hear", "run", "bring", "write"], forms: ["heard", "ran", "brought", "wrote"], en: "I heard the bell, ran to the classroom, brought my notebook, and wrote everything on the board.", es: "Escuché el timbre, corrí al salón, llevé mi cuaderno y escribí todo en el tablero.", base: "I (hear) the bell, (run) to the classroom, (bring) my notebook, and (write) everything on the board." },
  { vs: ["sit", "stand", "lose", "pay"], forms: ["sat", "stood", "lost", "paid"], en: "The students sat down, stood up again, lost their tickets, and paid for new ones.", es: "Los estudiantes se sentaron, se levantaron otra vez, perdieron sus tiquetes y pagaron por unos nuevos.", base: "The students (sit) down, (stand) up again, (lose) their tickets, and (pay) for new ones." },
  { vs: ["meet", "set", "lead", "understand"], forms: ["met", "set", "led", "understood"], en: "We met in the morning, set a goal, led the discussion, and understood the next step.", es: "Nos reunimos en la mañana, establecimos una meta, dirigimos la conversación y entendimos el siguiente paso.", base: "We (meet) in the morning, (set) a goal, (lead) the discussion, and (understand) the next step." },
  { vs: ["speak", "read", "spend", "send"], forms: ["spoke", "read", "spent", "sent"], en: "We spoke English, read the instructions, spent an hour practicing, and sent the final exercise.", es: "Hablamos inglés, leímos las instrucciones, pasamos una hora practicando y enviamos el ejercicio final.", base: "We (speak) English, (read) the instructions, (spend) an hour practicing, and (send) the final exercise." },
  { vs: ["grow", "win", "teach", "buy"], forms: ["grew", "won", "taught", "bought"], en: "The students grew more confident, won the competition, taught each other new expressions, and bought new books.", es: "Los estudiantes adquirieron más confianza, ganaron la competencia, se enseñaron nuevas expresiones entre ellos y compraron libros nuevos.", base: "The students (grow) more confident, (win) the competition, (teach) each other new expressions, and (buy) new books." },
  { vs: ["build", "fall", "cut", "sell"], forms: ["built", "fell", "cut", "sold"], en: "They built a small table, it fell down, they cut the wood again, and finally sold the table.", es: "Construyeron una mesa pequeña, se cayó, cortaron nuevamente la madera y finalmente vendieron la mesa.", base: "They (build) a small table, it (fall) down, they (cut) the wood again, and finally (sell) the table." },
  { vs: ["break", "hit", "eat", "catch"], forms: ["broke", "hit", "ate", "caught"], en: "He broke the glass, hit the table, ate his lunch, and caught the bus.", es: "Rompió el vaso, golpeó la mesa, almorzó y alcanzó el bus.", base: "He (break) the glass, (hit) the table, (eat) his lunch, and (catch) the bus." },
  { vs: ["draw", "choose", "fight", "throw"], forms: ["drew", "chose", "fought", "threw"], en: "She drew a picture, chose the best one, fought for her idea, and threw the old drawings away.", es: "Ella dibujó una imagen, escogió la mejor, defendió su idea y botó los dibujos viejos.", base: "She (draw) a picture, (choose) the best one, (fight) for her idea, and (throw) the old drawings away." },
  { vs: ["shoot", "forget", "shake", "sing"], forms: ["shot", "forgot", "shook", "sang"], en: "He shot a video, forgot the first line, shook his head, and sang the song again.", es: "Grabó un video, olvidó la primera línea, sacudió la cabeza y cantó la canción nuevamente.", base: "He (shoot) a video, (forget) the first line, (shake) his head, and (sing) the song again." },
  { vs: ["beat", "cost", "hurt", "wake up"], forms: ["beat", "cost", "hurt", "woke up"], en: "Our team beat the other team, the tickets cost too much, my feet hurt, and I woke up early the next day.", es: "Nuestro equipo venció al otro equipo, las entradas costaron demasiado, me dolían los pies y me desperté temprano al día siguiente.", base: "Our team (beat) the other team, the tickets (cost) too much, my feet (hurt), and I (wake up) early the next day." },
  { vs: ["sleep", "drink", "hide", "ride"], forms: ["slept", "drank", "hid", "rode"], en: "I slept well, drank some water, hid my keys, and rode my bike to work.", es: "Dormí bien, tomé agua, escondí mis llaves y fui al trabajo en bicicleta.", base: "I (sleep) well, (drink) some water, (hide) my keys, and (ride) my bike to work." },
  { vs: ["drive", "shut", "steal", "ring"], forms: ["drove", "shut", "stolen", "rang"], en: "I drove home, shut the door, realized someone had stolen my phone, and rang the police.", es: "Conduje hasta mi casa, cerré la puerta, me di cuenta de que alguien había robado mi teléfono y llamé a la policía.", base: "I (drive) home, (shut) the door, realized someone had (steal) my phone, and (ring) the police." },
  { vs: ["fly", "blow", "swim", "hold"], forms: ["flew", "blow", "swam", "held"], en: "We flew to the coast, felt the wind blow, swam in the ocean, and held hands on the beach.", es: "Volamos a la costa, sentimos soplar el viento, nadamos en el océano y nos tomamos de las manos en la playa.", base: "We (fly) to the coast, felt the wind blow, (swim) in the ocean, and (hold) hands on the beach." },
  { vs: ["lie", "feed", "wear", "rise"], forms: ["lay", "fed", "wore", "rise"], en: "I lay in bed, fed the dog, wore my favorite shirt, and watched the sun rise.", es: "Me acosté en la cama, alimenté al perro, me puse mi camisa favorita y vi salir el sol.", base: "I (lie) in bed, (feed) the dog, (wear) my favorite shirt, and watched the sun rise." }
];

/* ───────── Secciones de estudio: 8 bloques de 10 verbos ───────── */
const GROUPS = [0, 1, 2, 3, 4, 5, 6, 7].map(k => V.slice(k * 10, k * 10 + 10));
const gTitle = k => `Verbos ${k * 10 + 1}–${k * 10 + 10}`;

function verbTable(g) {
  return { type: "table", cls: "verbs", head: ["#", "Verbo: V1 – V2 – V3", "IPA", "Pronunciación adaptada", "Traducción", "Asociación"],
    rows: g.map(v => [String(v.n), `{{${nb(tri(v))}}}`, `\`${nb(ipaTri(v))}\``, nb(v.a.join(" – ")), v.es.join(" – "), v.assoc]) };
}
function exampleTable(g) {
  return { type: "table", title: "Un ejemplo de cada forma", head: ["Verbo", "Pasado simple (V2)", "Con have / was (V3)"],
    rows: g.map(v => [`**${v.v[0]}**`, `{{${fillS(v.s2, pastAns(v)[0])}}}`, `{{${fillS(v.s3, partAns(v)[0])}}}`]) };
}
function groupSection(g, k) {
  const blocks = [];
  if (k === 0) blocks.push({ type: "p", es: "Aprende los verbos **de 10 en 10**. Para cada uno verás las tres formas, la **IPA**, una **pronunciación adaptada** para que la leas en español, la traducción y una **asociación** para recordarlo. Toca cualquier palabra para escucharla. Cuando termines el bloque, haz la comprobación y luego los sets de **Práctica** con el mismo número de verbos." });
  else blocks.push({ type: "p", es: `Bloque ${k + 1} de 8. Lee cada fila en voz alta: primero las tres formas seguidas, luego la asociación. Toca las palabras para escucharlas y guarda las que no conozcas.` });
  blocks.push(verbTable(g));
  g.filter(v => v.note).forEach(v => blocks.push({ type: "callout", kind: v.v[0] === "be" || v.v[0] === "get" || v.v[0] === "lie" ? "key" : "note", title: v.v[0].toUpperCase(), es: v.note }));
  blocks.push(exampleTable(g));
  const m1 = matchGroups(g.slice(0, 5), v => v.v[0], v => v.es[0])[0], m2 = matchGroups(g.slice(5), v => v.v[0], v => v.es[0])[0];
  blocks.push({ type: "exercises", id: "chk" + (k + 1), title: `Comprueba: ${gTitle(k).toLowerCase()}`, intro: "Significado, pasado y participio de este bloque.", items: [
    Q.match("Une cada verbo con su significado (1)", m1, "Repite las tres formas en voz alta."),
    Q.match("Une cada verbo con su significado (2)", m2, "Repite las tres formas en voz alta."),
    mcqPast(g[0]), mcqPast(g[3]), mcqPast(g[6]), mcqPart(g[1]), mcqPart(g[4]), mcqPart(g[8])] });
  return { id: "v" + (k + 1), title: gTitle(k), blocks };
}

/* ───────── Patrones ───────── */
const T3 = names => names.map(n => `{{${tri(byV[n])}}}`).join(" · ");
const patternSection = { id: "patterns", title: "Patrones", blocks: [
  { type: "p", es: "Los irregulares parecen un caos, pero **muchos siguen patrones**. Reconocerlos te ayuda a recordar: si sabes *sing – sang – sung*, ya casi sabes *ring* y *swim*. Esta tabla agrupa los verbos de la lista. Los que no encajan en ningún patrón son los **especiales**: se aprenden sueltos." },
  { type: "table", head: ["Patrón", "Verbos de la lista"], rows: [
    ["**Las tres formas iguales** (V1 = V2 = V3)", T3(["put", "let", "set", "cut", "hit", "shut", "cost", "hurt"])],
    ["**V1 = V3** (solo el pasado cambia)", T3(["come", "become", "run"])],
    ["**-ought / -aught** (V2 = V3)", T3(["think", "bring", "buy", "teach", "catch", "fight"])],
    ["**Vocal larga → corta** (V2 = V3)", T3(["keep", "sleep", "feel", "leave", "mean", "meet", "lead", "feed", "read"])],
    ["**Terminan en -t** (V2 = V3)", T3(["spend", "send", "build", "lose"])],
    ["**V2 = V3** (otros)", T3(["say", "pay", "hear", "make", "have", "sit", "win", "stand", "understand", "find", "hold", "tell", "sell", "shoot"])],
    ["**i → a → u**", T3(["sing", "ring", "swim", "begin", "drink"])],
    ["**-ow → -ew → -own** (y *fly, draw*)", T3(["know", "grow", "throw", "blow", "fly", "draw"])],
    ["**V3 termina en -en**", T3(["take", "shake", "wake up", "break", "speak", "choose", "steal", "give", "forget", "write", "ride", "drive", "hide", "rise", "eat", "fall", "beat"])],
    ["**Los especiales**", T3(["go", "be", "do", "see", "get", "lie", "wear", "show"])]] },
  { type: "callout", kind: "tip", title: "Cómo usar los patrones", es: "No intentes deducir *todo* por patrón: hay excepciones. Úsalos como **ayuda de memoria**: cuando aprendas un verbo nuevo, pregúntate «¿a qué grupo se parece?»." },
  { type: "h", h: "Mira los patrones de sonido" },
  { type: "table", head: ["Patrón", "Ejemplo", "Idea"], rows: [
    ["**i → a → u**", "{{sing – sang – sung}} · {{drink – drank – drunk}}", "Las tres vocales cambian en orden: /ɪ/ → /æ/ → /ʌ/."],
    ["**-ow → -ew → -own**", "{{know – knew – known}} · {{grow – grew – grown}}", "El pasado suena /uː/ y el participio vuelve a /oʊ/."],
    ["**-ake → -ook → -aken**", "{{take – took – taken}} · {{shake – shook – shaken}}", "El participio añade **-en**."],
    ["**-ought**", "{{buy – bought}} · {{teach – taught}} · {{think – thought}}", "Pasado y participio comparten el sonido /ɔːt/."],
    ["**-ept / -elt / -ent**", "{{keep – kept}} · {{feel – felt}} · {{send – sent}}", "Termina en **t** y la vocal se acorta."]] },
  { type: "exercises", id: "chk-pat", title: "Comprueba: patrones", items: [
    Q.mcq("¿Cuál de estos verbos tiene las tres formas iguales?", ["cut", "go", "eat"], 0, "**cut – cut – cut**. *Go* y *eat* cambian."),
    Q.mcq("sing – sang – sung → drink – ___ – ___", ["drank – drunk", "drinked – drinked", "drunk – drank"], 0, "Patrón **i → a → u**: *drink – drank – drunk*."),
    Q.mcq("think – thought → bring – ___", ["brought", "bringed", "brang"], 0, "Patrón **-ought**: *bring – brought – brought*."),
    Q.mcq("¿Cuál participio termina en **-en**?", ["stolen", "stood", "sent"], 0, "*steal – stole – stolen*."),
    Q.mcq("know – knew – known → grow – ___ – ___", ["grew – grown", "growed – growed", "grown – grew"], 0, "Patrón **-ow → -ew → -own**: *grow – grew – grown*.")
  ] }
] };

/* ───────── Errores y diferencias ───────── */
const errSection = { id: "errors", title: "Errores y diferencias", blocks: [
  { type: "h", h: "Cuál forma va dónde" },
  { type: "table", head: ["Estructura", "Forma del verbo", "Ejemplo"], rows: [
    ["Presente · tras **to**, **can**, **will**…", "V1 (base)", "{{I go to work every day.}} · {{I can go.}}"],
    ["Pasado simple", "V2", "{{I went to work yesterday.}}"],
    ["**did / didn't / did…?**", "V1 (base)", "{{Did you go?}} · {{I didn't go.}}"],
    ["**have / has / had** + participio", "V3", "{{I have gone.}} · {{She had gone.}}"],
    ["Pasiva: **be** + participio", "V3", "{{The window was broken.}}"]] },
  { type: "callout", kind: "key", title: "La regla que más errores evita", es: "Después de **did / didn't** el verbo vuelve a la **forma base**, porque *did* ya lleva el pasado: {{Did you go?}} ✓ — ✗ *Did you went?*" },
  { type: "h", h: "Errores típicos (y su arreglo)" },
  { type: "table", head: ["Lo que sale por traducir", "Cómo se dice", "Por qué"], rows: [
    ["✗ She goed to the park", "✓ {{She went to the park}}", "*go* es irregular: no lleva *-ed*"],
    ["✗ I have saw that movie", "✓ {{I have seen that movie}}", "Con *have* va el **participio** (V3)"],
    ["✗ Did you went to school?", "✓ {{Did you go to school?}}", "Después de *did*, verbo **base**"],
    ["✗ He didn't came yesterday", "✓ {{He didn't come yesterday}}", "Después de *didn't*, verbo **base**"],
    ["✗ I buyed a new phone", "✓ {{I bought a new phone}}", "*buy – bought*"],
    ["✗ We have ate dinner", "✓ {{We have eaten dinner}}", "*eat – ate – eaten*"],
    ["✗ She has wrote a letter", "✓ {{She has written a letter}}", "*write – wrote – written*"],
    ["✗ I haved a great day", "✓ {{I had a great day}}", "*have – had*"]] },
  { type: "h", h: "Diferencias que confunden" },
  { type: "table", head: ["Par", "Significado", "Ejemplo"], rows: [
    ["**been** / **gone**", "*been* = fue y **ya volvió**; *gone* = se fue y **sigue allá**", "{{I have been to Paris twice.}} · {{He has gone to Paris.}}"],
    ["**got** / **gotten**", "American: *gotten* es el participio; *got* = pasado", "{{She has gotten much better.}}"],
    ["**lie** / **lay** / **lied**", "*lie – lay – lain* = acostarse; *lie – lied – lied* = mentir", "{{I lay in bed.}} · {{He lied to me.}}"],
    ["**was** / **were**", "*was* con I / he / she / it; *were* con you / we / they", "{{I was tired.}} · {{We were tired.}}"],
    ["**read** /riːd/ · **read** /rɛd/", "Se escriben igual; el pasado suena /rɛd/", "{{I read it yesterday.}}"]] },
  { type: "callout", kind: "note", title: "Un recordatorio amable", es: "Cuando dices *goed* o *buyed*, tu cerebro está **aplicando la regla del -ed**: eso significa que ya entendiste la regla. Ahora toca aprender las **excepciones**." },
  { type: "exercises", id: "chk-err", title: "Comprueba: errores y diferencias", items: [
    Q.mcq("Did you ___ to school?", ["go", "went", "gone"], 0, "Después de *did*, verbo **base**.", { full: "Did you go to school?" }),
    Q.mcq("I have ___ that movie.", ["saw", "seen", "see"], 1, "Con *have* va el **participio**: *seen*.", { full: "I have seen that movie." }),
    Q.mcq("He ___ to the party last night.", ["came", "come", "comed"], 0, "Pasado simple de *come*: **came**.", { full: "He came to the party last night." }),
    Q.mcq("I have ___ to Paris twice. (fui y volví)", ["been", "gone"], 0, "*been* = ya volvió.", { fixed: true, full: "I have been to Paris twice." }),
    Q.mcq("He has ___ to Paris. He isn't here.", ["been", "gone"], 1, "*gone* = se fue y sigue allá.", { fixed: true, full: "He has gone to Paris. He isn't here." }),
    Q.mcq("¿Cuál es el pasado de **lie** (acostarse)?", ["lay", "lied", "laid"], 0, "*lie – lay – lain*. *Lied* es de *mentir*.")
  ] }
] };

/* ───────── Pronunciación ───────── */
const pronSection = { id: "pron", title: "Pronunciación", blocks: [
  { type: "p", es: "Agrupamos las formas **por el sonido de su vocal**, con la misma IPA de la tabla de Fonética. Así ves por qué *took, put y stood* riman y por qué *gone, thought y saw* suenan con la misma /ɔː/. Toca cada palabra para escucharla." },
  { type: "pron", title: "Las vocales de los verbos", groups: [
    { sym: "/oʊ/", name: "go, know, show…", tip: "Termina en una “u” suave: ✗ no una “o” pura. *go* /ɡoʊ/.", words: ["go", "know", "show", "grow", "throw", "blow", "told", "sold", "hold", "broke", "spoke", "wrote", "rode", "drove", "rose", "chose", "stole", "woke", "flown", "known", "shown"] },
    { sym: "/ɔː/", name: "thought, bought, saw…", tip: "Una “o” abierta y redondeada. *thought* /θɔːt/ no es “tot”.", words: ["gone", "thought", "taught", "bought", "brought", "caught", "fought", "saw", "fall", "drawn", "cost", "lost", "wore"] },
    { sym: "/ɛ/", name: "said, left, felt…", tip: "Como la “e” de “perro”. Ojo: *said* /sɛd/ NO rima con *paid*.", words: ["said", "left", "felt", "kept", "slept", "spent", "sent", "met", "led", "fed", "held", "meant", "set", "let", "read", "fell"] },
    { sym: "/æ/", name: "had, sat, ran, sang…", tip: "Abre la boca como para “a” y di “e”. *ran* /ræn/ ≠ *run* /rʌn/.", words: ["had", "sat", "ran", "began", "sang", "swam", "drank"] },
    { sym: "/ʌ/", name: "done, come, won, run…", tip: "Una “a” corta y neutra. *done* /dʌn/ rima con *one*, *won*, *run*.", words: ["done", "come", "become", "run", "begun", "won", "sung", "swum", "drunk", "cut", "shut"] },
    { sym: "/ʊ/", name: "took, stood, put…", tip: "Una “u” corta y relajada: *took* /tʊk/ no es “tuk” tenso.", words: ["took", "stood", "understood", "shook", "put"] },
    { sym: "/iː/", name: "be, see, keep, meet…", tip: "“i” larga, labios estirados. *see* /siː/ ≠ *sit* /sɪt/.", words: ["be", "see", "seen", "eat", "beat", "keep", "feel", "mean", "meet", "lead", "feed", "sleep", "speak", "steal", "leave", "teach"] },
    { sym: "/uː/", name: "knew, grew, threw…", tip: "“u” larga: *knew* /nuː/ suena igual que *new*.", words: ["knew", "grew", "threw", "blew", "flew", "drew", "lose", "choose", "shoot", "do"] },
    { sym: "/aɪ/", name: "find, write, ride…", tip: "Como “ai” de “baile”.", words: ["find", "write", "ride", "drive", "hide", "rise", "fly", "buy", "fight", "lie"] },
    { sym: "/eɪ/", name: "made, take, gave, came…", tip: "Como “ei” de “peine”, pero más suave.", words: ["made", "take", "gave", "came", "ate", "paid", "say", "make", "shake", "break", "wake", "lay"] },
    { sym: "/ɝ/", name: "heard, hurt, were", tip: "Vocal con “r” integrada: lengua curvada atrás, sin vibrar. *heard* /hɝd/ ≠ *hard* /hɑːrd/.", words: ["heard", "hurt", "were"] },
    { sym: "/θ/", name: "think, thought, through…", tip: "TH sorda: lengua entre los dientes y solo aire. ✗ no “t”, no “s”.", words: ["think", "thought", "throw", "threw", "thrown"] }] },
  { type: "h", h: "Pares que se confunden" },
  { type: "table", head: ["Par", "IPA", "Diferencia"], rows: [
    ["{{bought}} / {{brought}}", "`/bɔːt/` · `/brɔːt/`", "*brought* lleva una **r** después de la b."],
    ["{{sat}} / {{set}}", "`/sæt/` · `/sɛt/`", "/æ/ (boca abierta) frente a /ɛ/."],
    ["{{lost}} / {{last}}", "`/lɔːst/` · `/læst/`", "/ɔː/ redondeada frente a /æ/."],
    ["{{heard}} / {{hard}}", "`/hɝd/` · `/hɑːrd/`", "/ɝ/ frente a /ɑːr/."],
    ["{{was}} / {{were}}", "`/wʌz/` · `/wɝ/`", "*was* con I / he / she / it; *were* con you / we / they."],
    ["{{read}} / {{read}}", "`/riːd/` · `/rɛd/`", "Misma escritura, pasado con /ɛ/."]] },
  { type: "callout", kind: "tip", title: "Ritmo natural", es: "Di las tres formas **seguidas y rápido**, como una canción: *go–went–gone*, *do–did–done*. Después úsalas dentro de una oración: {{I went to work, did my homework and had a meeting.}}" }
] };

/* ───────── Lectura: las 20 oraciones ───────── */
const readBlocks = [];
[0, 5, 10, 15].forEach(st => {
  const part = S20.slice(st, st + 5);
  readBlocks.push({ type: "table", title: `Oraciones ${st + 1}–${st + 5}: los verbos`, head: ["#", "Verbos (base)", "Formas en la oración"], rows: part.map((s, i) => [String(st + i + 1), s.vs.map(x => x.replace(" up", "")).join(" – "), s.forms.map(f => `{{${f}}}`).join(" · ")]) });
  readBlocks.push({ type: "reading", title: `Oraciones ${st + 1}–${st + 5}`, intro: "Cada oración contiene **cuatro** de los 80 verbos. Escúchala completa, luego frase por frase.", paragraphs: part.map(s => ({ en: s.en, es: s.es })) });
});
const readSection = { id: "reading", title: "Las 20 oraciones", blocks: [
  { type: "p", es: "Aquí repasamos los **80 verbos en 20 situaciones**: cada oración contiene **cuatro** verbos distintos, así que al terminar habrás visto todos. Primero lee la tabla de verbos, luego escucha la oración y toca las palabras que no conozcas." }
].concat(readBlocks) };

/* ───────── Frases (repetición) ───────── */
const drillBlocks = GROUPS.map((g, k) => ({ type: "drill", title: `${k + 1} · ${gTitle(k)}`, repeats: 3, intro: k === 0 ? "Dilas seguidas, como una canción: presente, pasado, participio." : undefined,
  phrases: g.map(v => ({ en: triSay(v), es: v.es.join(" – "), ipa: ipaPlain(v) })) }));
drillBlocks.push({ type: "drill", title: "9 · Oraciones 1–10", repeats: 2, phrases: S20.slice(0, 10).map(s => ({ en: s.en, es: s.es })) });
drillBlocks.push({ type: "drill", title: "10 · Oraciones 11–20", repeats: 2, phrases: S20.slice(10).map(s => ({ en: s.en, es: s.es })) });
const phrasesSection = { id: "phrases", title: "Frases", blocks: [
  { type: "p", es: "El valor está en **repetir**. Cada bloque se reproduce varias veces y, en el modo *Escuchar y repetir*, hay una pausa para decirlo en voz alta. Empieza por los verbos de 10 en 10 y termina con las 20 oraciones." }
].concat(drillBlocks) };

/* ───────── Práctica ───────── */
const mgPast = matchGroups(V.filter(v => v.v[0] !== v.v[1]), v => v.v[0], v => v.v[1]);
const mgPart = matchGroups(V.filter(v => v.v[0] !== v.v[2]), v => v.v[0], v => v.v[2]);
const mgEs = matchGroups(V, v => v.v[0], v => v.es[0]);

const kinds = (() => {
  const cand = V.filter(v => v.v[0] !== v.v[1]).filter((_, i) => i % 3 === 1).slice(0, 20);
  return cand.map((v, j) => {
    const v2 = pastAns(v)[0], v3 = partAns(v)[0];
    let form, ans, why;
    if (v2 === v3) { form = v2; ans = 3; why = `**${form}** es a la vez pasado y participio (V2 = V3).`; }
    else if (j % 2 === 0 || v3 === v.v[0]) { form = v2; ans = 1; why = `**${form}** es el pasado simple (V2) de *${v.v[0]}*.`; }
    else { form = v3; ans = 2; why = `**${form}** es el participio (V3) de *${v.v[0]}*.`; }
    return Q.mcq(`¿Qué forma es «${form}»?`, ["Presente (V1)", "Pasado (V2)", "Participio (V3)", "Pasado y participio (V2 = V3)"], ans, why + ` ${tri(v)}.`, { fixed: true, full: form });
  });
})();

const setsChoose = GROUPS.map((g, k) => ({ type: "exercises", id: "c" + (k + 1), title: `${4 + k + 1 - 4 + 3} · Elige la forma: ${gTitle(k).toLowerCase()}`, intro: "Elige la forma correcta: pasado simple o participio, según la frase.", items: g.flatMap(v => [mcqPast(v), mcqPart(v)]) }));
const setsWrite = GROUPS.map((g, k) => ({ type: "exercises", id: "w" + (k + 1), title: `${k + 13} · Escribe la forma: ${gTitle(k).toLowerCase()}`, intro: "Escribe el verbo en la forma correcta. Entre paréntesis está la base.", items: g.flatMap(v => [fillPast(v), fillPart(v)]) }));
setsChoose.forEach((s, k) => { s.title = `${k + 5} · Elige la forma: ${gTitle(k).toLowerCase()}`; });

const S = (n, id, title, intro, items) => ({ type: "exercises", id, title: `${n} · ${title}`, intro, items });
const pairItem = (q, good, bad, why) => Q.mcq(q, [good, bad], 0, why, { fixed: false, full: good });

const practiceBlocks = [
  { type: "callout", kind: "key", title: "Cómo practicar", es: "Los sets van de **fácil a difícil**: primero **reconocer**, luego **elegir**, después **escribir**, y al final **oraciones completas**. No pases al siguiente hasta sacar **70 % o más**. Si fallas, lee la explicación (verás el verbo, su IPA y su asociación) y usa **Repetir las falladas**. Los ejercicios que falles quedan guardados en **Práctica › Corregir mis errores**." },

  { type: "h", h: "Fase 1 · Reconocer los 80 verbos" },
  S(1, "r1", "Une el verbo con su significado", "Cada ejercicio trae 5 verbos. Son los 80 de la lista.", mgEs.map((p, i) => Q.match(`Une cada verbo con su significado (${i + 1})`, p, "Repite las tres formas en voz alta."))),
  S(2, "r2", "Une el verbo con su pasado", "Los verbos cuyo pasado no cambia (put, cut…) se practican más adelante.", mgPast.map((p, i) => Q.match(`Une cada verbo con su pasado (${i + 1})`, p, "V1 → V2: el pasado simple."))),
  S(3, "r3", "Une el verbo con su participio", "Los verbos cuyo participio es igual al presente (come, run…) se practican más adelante.", mgPart.map((p, i) => Q.match(`Une cada verbo con su participio (${i + 1})`, p, "V1 → V3: la forma con *have* o *was*."))),
  S(4, "r4", "¿Qué forma es?", "Identifica si la forma es presente, pasado o participio.", kinds),

  { type: "h", h: "Fase 2 · Elegir en contexto" }
].concat(setsChoose).concat([{ type: "h", h: "Fase 3 · Escribir" }]).concat(setsWrite);

/* Fase 4 · Patrones y especiales */
practiceBlocks.push({ type: "h", h: "Fase 4 · Patrones y casos especiales" });
practiceBlocks.push(S(21, "pt1", "Las tres formas iguales", "put, let, set, cut, hit, shut, cost, hurt… y los que casi lo son.", [
  Q.mcq("¿Cuál de estos verbos tiene las tres formas iguales?", ["cut", "go", "eat"], 0, "**cut – cut – cut**."),
  Q.mcq("¿Cuál de estos verbos tiene las tres formas iguales?", ["take", "put", "write"], 1, "**put – put – put**."),
  Q.tf("«Putted» es el pasado de put.", false, "*Put* no cambia: **put – put – put**."),
  Q.mcq("She ___ the door. (shut, pasado)", ["shut", "shutted", "shat"], 0, "**shut – shut – shut**.", { full: "She shut the door." }),
  Q.mcq("My feet ___ after the walk. (hurt, pasado)", ["hurt", "hurted", "hart"], 0, "**hurt – hurt – hurt**.", { full: "My feet hurt after the walk." }),
  Q.mcq("That has ___ us a lot. (cost, participio)", ["cost", "costed", "costen"], 0, "**cost – cost – cost**.", { full: "That has cost us a lot." }),
  Q.mcq("¿Cuál NO tiene las tres formas iguales?", ["hit", "set", "sit"], 2, "*sit – sat – sat*. *Hit* y *set* sí son iguales."),
  Q.mcq("¿Cuál NO tiene las tres formas iguales?", ["let", "cut", "beat"], 2, "*beat – beat – beaten*: el participio cambia."),
  Q.tf("*Read* se escribe igual en las tres formas, pero el pasado se pronuncia /rɛd/.", true, "**read** /riːd/ → **read** /rɛd/ → **read** /rɛd/."),
  Q.mcq("¿Cómo se pronuncia el pasado de read?", ["/riːd/", "/rɛd/", "/reɪd/"], 1, "El pasado suena /rɛd/, como *red*.", { fixed: true }),
  Q.mcq("¿Qué verbo tiene V1 = V3 pero un V2 distinto?", ["run", "put", "sit"], 0, "**run – ran – run**."),
  Q.mcq("come – came – ___", ["come", "comed", "comen"], 0, "**come – came – come**.", { full: "come – came – come" }),
  Q.tf("*Become* sigue el mismo patrón que *come*.", true, "**become – became – become**."),
  Q.fill("Escribe el pasado de set: Yesterday I ___ the table. (set)", ["set"], "**set – set – set**.", { full: "Yesterday I set the table." })]));
practiceBlocks.push(S(22, "pt2", "Patrones de sonido", "Completa el patrón con lo que ya sabes.", [
  Q.mcq("think – thought → bring – ___", ["brought", "bringed", "brang"], 0, "Patrón **-ought**."),
  Q.mcq("buy – bought → teach – ___", ["taught", "teached", "tought"], 0, "Patrón **-aught / -ought**."),
  Q.mcq("keep – kept → sleep – ___", ["slept", "sleeped", "slep"], 0, "Patrón **vocal larga → corta + t**."),
  Q.mcq("meet – ___", ["met", "meeted", "mit"], 0, "**meet – met – met**."),
  Q.mcq("sing – sang – sung → drink – ___ – ___", ["drank – drunk", "drinked – drinked", "drunk – drank"], 0, "Patrón **i → a → u**."),
  Q.mcq("sing – sang – sung → swim – ___ – ___", ["swam – swum", "swimmed – swimmed", "swum – swam"], 0, "Patrón **i → a → u**."),
  Q.mcq("know – knew – known → grow – ___ – ___", ["grew – grown", "growed – growed", "grown – grew"], 0, "Patrón **-ow → -ew → -own**."),
  Q.mcq("fly – flew – flown → blow – ___ – ___", ["blew – blown", "blowed – blowed", "blew – blew"], 0, "Patrón **-ow → -ew → -own**."),
  Q.mcq("take – took – taken → shake – ___ – ___", ["shook – shaken", "shaked – shaked", "shook – shook"], 0, "El participio termina en **-en**."),
  Q.mcq("write – wrote – written → ride – ___ – ___", ["rode – ridden", "rided – rided", "rode – rode"], 0, "El participio termina en **-en**."),
  Q.mcq("tell – told → sell – ___", ["sold", "selled", "sald"], 0, "**sell – sold – sold**."),
  Q.mcq("¿Cuál verbo sigue el patrón i – a – u?", ["swim", "stand", "send"], 0, "**swim – swam – swum**."),
  Q.mcq("¿Cuál verbo sigue el patrón -ought?", ["catch", "cut", "come"], 0, "**catch – caught – caught**."),
  Q.mcq("shoot – ___ – ___", ["shot – shot", "shooted – shooted", "shut – shut"], 0, "**shoot – shot – shot**. *Shut* es otro verbo.")]));
practiceBlocks.push(S(23, "pt3", "Los especiales: be, get, lie, read, been / gone", "Los verbos que más se confunden.", [
  Q.mcq("I ___ at home yesterday.", ["was", "were"], 0, "*I* → **was**.", { fixed: true, full: "I was at home yesterday." }),
  Q.mcq("They ___ at home yesterday.", ["was", "were"], 1, "*They* → **were**.", { fixed: true, full: "They were at home yesterday." }),
  Q.mcq("She ___ happy.", ["was", "were"], 0, "*She* → **was**.", { fixed: true, full: "She was happy." }),
  Q.mcq("We ___ late.", ["was", "were"], 1, "*We* → **were**.", { fixed: true, full: "We were late." }),
  Q.mcq("You ___ right.", ["was", "were"], 1, "*You* → **were**.", { fixed: true, full: "You were right." }),
  Q.mcq("He ___ a teacher in 2019.", ["was", "were"], 0, "*He* → **was**.", { fixed: true, full: "He was a teacher in 2019." }),
  Q.mcq("She has ___ much better. (American English)", ["gotten", "getted", "get"], 0, "En American English el participio de *get* es **gotten**.", { full: "She has gotten much better." }),
  Q.mcq("Yesterday I ___ in bed all day. (acostarse)", ["lay", "lied", "laid"], 0, "*lie – lay – lain* = acostarse. *Lied* es de *mentir*.", { full: "Yesterday I lay in bed all day." }),
  Q.mcq("He ___ to me. (mentir)", ["lied", "lay", "lain"], 0, "*lie – lied – lied* = mentir.", { full: "He lied to me." }),
  Q.mcq("I have ___ to Paris twice. (fui y volví)", ["been", "gone"], 0, "*been* = ya volvió.", { fixed: true, full: "I have been to Paris twice." }),
  Q.mcq("He has ___ to Paris. He isn't here.", ["been", "gone"], 1, "*gone* = sigue allá.", { fixed: true, full: "He has gone to Paris. He isn't here." }),
  Q.mcq("Yesterday I read a book. ¿Cómo suena *read* aquí?", ["/riːd/", "/rɛd/"], 1, "El pasado de *read* suena /rɛd/.", { fixed: true }),
  Q.mcq("She ___ a red dress yesterday. (wear)", ["wore", "worn", "weared"], 0, "**wear – wore – worn**.", { full: "She wore a red dress yesterday." }),
  Q.fill("I ___ very tired yesterday. (be)", ["was"], "*I* → **was**.", { full: "I was very tired yesterday." })]));

/* Fase 5 · Errores */
practiceBlocks.push({ type: "h", h: "Fase 5 · Errores y diferencias" });
practiceBlocks.push(S(24, "er1", "Did, didn't y have: ¿qué forma va?", "Elige la forma correcta según la estructura.", [
  Q.mcq("Did you ___ the news?", ["hear", "heard", "hearing"], 0, "Después de *did*, verbo **base**.", { full: "Did you hear the news?" }),
  Q.mcq("She didn't ___ to the party.", ["come", "came", "comed"], 0, "Después de *didn't*, verbo **base**.", { full: "She didn't come to the party." }),
  Q.mcq("I have ___ this movie twice.", ["saw", "seen", "see"], 1, "Con *have* va el **participio**.", { full: "I have seen this movie twice." }),
  Q.mcq("He ___ to Paris last year.", ["went", "gone", "go"], 0, "Pasado simple: **went**.", { full: "He went to Paris last year." }),
  Q.mcq("I ___ him yesterday.", ["meet", "met", "meeted"], 1, "Pasado: **met**.", { full: "I met him yesterday." }),
  Q.mcq("They have ___ a new house.", ["bought", "buyed", "buy"], 0, "Participio: **bought**.", { full: "They have bought a new house." }),
  Q.mcq("Did she ___ you?", ["see", "saw", "seen"], 0, "Después de *did*, verbo **base**.", { full: "Did she see you?" }),
  Q.mcq("We didn't ___ the answer.", ["know", "knew", "known"], 0, "Después de *didn't*, verbo **base**.", { full: "We didn't know the answer." }),
  Q.mcq("The window was ___ by the storm.", ["broke", "broken", "breaked"], 1, "Pasiva: *was* + **participio**.", { full: "The window was broken by the storm." }),
  Q.mcq("She has ___ three books.", ["wrote", "written", "writed"], 1, "Con *has* va el **participio**.", { full: "She has written three books." }),
  Q.mcq("He ___ his lunch at noon.", ["ate", "eaten", "eated"], 0, "Pasado simple: **ate**.", { full: "He ate his lunch at noon." }),
  Q.mcq("We have already ___ the bill.", ["paid", "payed", "pay"], 0, "Participio: **paid**.", { full: "We have already paid the bill." }),
  Q.mcq("Did they ___ English all day?", ["speak", "spoke", "spoken"], 0, "Después de *did*, verbo **base**.", { full: "Did they speak English all day?" }),
  Q.mcq("She has never ___ a horse.", ["rode", "ridden", "rided"], 1, "Con *has* va el **participio**.", { full: "She has never ridden a horse." })]));
practiceBlocks.push(S(25, "er2", "Corrige el error", "Escribe la frase corregida completa.", [
  Q.fill("She goed to the park. →", ["She went to the park."], "*go – went*."),
  Q.fill("I have saw that movie. →", ["I have seen that movie."], "Con *have*: **seen**."),
  Q.fill("Did you went to school? →", ["Did you go to school?"], "Después de *did*: base."),
  Q.fill("He didn't came yesterday. →", ["He didn't come yesterday."], "Después de *didn't*: base."),
  Q.fill("I buyed a new phone. →", ["I bought a new phone."], "*buy – bought*."),
  Q.fill("We have ate dinner. →", ["We have eaten dinner."], "*eat – ate – eaten*."),
  Q.fill("She has wrote a letter. →", ["She has written a letter."], "*write – wrote – written*."),
  Q.fill("They have drank all the water. →", ["They have drunk all the water."], "*drink – drank – drunk*."),
  Q.fill("I haved a great day. →", ["I had a great day."], "*have – had*."),
  Q.fill("He teached me English. →", ["He taught me English."], "*teach – taught*."),
  Q.fill("She has breaked the window. →", ["She has broken the window."], "*break – broke – broken*."),
  Q.fill("Did she saw you? →", ["Did she see you?"], "Después de *did*: base."),
  Q.fill("I have took a photo. →", ["I have taken a photo."], "*take – took – taken*."),
  Q.fill("We didn't knew the answer. →", ["We didn't know the answer."], "Después de *didn't*: base.")]));

/* Fase 6 · Escuchar */
const hearPairs = [
  ["She brought a gift.", "She bought a gift.", 0, "*brought* /brɔːt/ lleva una **r**."],
  ["He sat there for hours.", "He set there for hours.", 0, "*sat* /sæt/ ≠ *set* /sɛt/."],
  ["I lost my keys.", "I last my keys.", 0, "*lost* /lɔːst/ ≠ *last* /læst/."],
  ["She heard the news.", "She hard the news.", 0, "*heard* /hɝd/ ≠ *hard* /hɑːrd/."],
  ["I wrote it down.", "I rode it down.", 0, "*wrote* /roʊt/ ≠ *rode* /roʊd/."],
  ["He caught the ball.", "He cut the ball.", 0, "*caught* /kɔːt/ ≠ *cut* /kʌt/."],
  ["I felt tired.", "I fell tired.", 0, "*felt* /fɛlt/ ≠ *fell* /fɛl/."],
  ["She told me a story.", "She sold me a story.", 0, "*told* /toʊld/ ≠ *sold* /soʊld/."],
  ["She ran home.", "She rang home.", 0, "*ran* /ræn/ ≠ *rang* /ræŋ/."],
  ["I left my phone.", "I lift my phone.", 0, "*left* /lɛft/ ≠ *lift* /lɪft/."]
];
practiceBlocks.push({ type: "h", h: "Fase 6 · Escuchar" });
practiceBlocks.push(S(26, "l1", "¿Qué oración escuchas?", "Escucha y elige. Cada par se diferencia por un sonido.", hearPairs.map(([a, b, i, why]) => Q.hear(a, [a, b], 0, why))));
practiceBlocks.push(S(27, "l2", "Dictado: las tres formas", "Escucha las tres formas y escríbelas separadas por comas.", V.filter((_, i) => i % 4 === 1).map(v => Q.dictate(triSay(v), `${whyOf(v)}`))));
practiceBlocks.push(S(28, "l3", "Dictado: oraciones 1–10", "Escucha cada oración completa y escríbela.", S20.slice(0, 10).map(s => Q.dictate(s.en, `Verbos: ${s.vs.join(", ")}.`))));
practiceBlocks.push(S(29, "l4", "Dictado: oraciones 11–20", "Escucha cada oración completa y escríbela.", S20.slice(10).map(s => Q.dictate(s.en, `Verbos: ${s.vs.join(", ")}.`))));

/* Fase 7 · Oraciones completas */
practiceBlocks.push({ type: "h", h: "Fase 7 · Oraciones completas" });
const sentFill = (s, i) => Q.fill(s.base + " →", [s.en], `Formas: ${s.forms.join(", ")}.`, { hint: s.es });
practiceBlocks.push(S(30, "s1", "Pasa los verbos al pasado (oraciones 1–10)", "Cambia cada verbo entre paréntesis a la forma correcta y escribe la oración completa. La pista es la traducción.", S20.slice(0, 10).map(sentFill)));
practiceBlocks.push(S(31, "s2", "Pasa los verbos al pasado (oraciones 11–20)", "Igual que antes. Reto final.", S20.slice(10).map(sentFill)));
practiceBlocks.push(S(32, "s3", "Reto: ¿qué verbo falta? (1–10)", "Completa el verbo que falta en la forma correcta.", S20.slice(0, 10).map(s => {
  const i = 1; const f = s.forms[i]; const vb = s.vs[i];
  return Q.fill(s.en.replace(new RegExp("\\b" + f + "\\b"), "___") + ` (${vb})`, [f], `Formas: ${s.forms.join(", ")}.`, { full: s.en });
})));
practiceBlocks.push(S(33, "s4", "Reto: ¿qué verbo falta? (11–20)", "Completa el verbo que falta en la forma correcta.", S20.slice(10).map(s => {
  const i = 2; const f = s.forms[i]; const vb = s.vs[i];
  return Q.fill(s.en.replace(new RegExp("\\b" + f + "\\b"), "___") + ` (${vb})`, [f], `Formas: ${s.forms.join(", ")}.`, { full: s.en });
})));

const practiceSection = { id: "practice", title: "Práctica", blocks: practiceBlocks };

/* ───────── Idea central ───────── */
const ideaSection = { id: "idea", title: "Idea central", blocks: [
  { type: "p", es: "Los **verbos irregulares** son los que **no** forman el pasado agregando *-ed*. Cada uno tiene **tres formas** que hay que aprender: la **base**, el **pasado** y el **participio**. Aquí aprenderás **80 de los más usados**, con su IPA, su pronunciación adaptada y una asociación para cada uno." },
  { type: "table", head: ["Forma", "Para qué sirve", "Ejemplo"], rows: [
    ["**V1** · base", "Presente, y después de *to*, *can*, *did*", "{{I go to work every day.}}"],
    ["**V2** · pasado", "Pasado simple: algo que ya terminó", "{{I went to work yesterday.}}"],
    ["**V3** · participio", "Con *have / has / had* y en pasiva con *be*", "{{I have gone to work.}} · {{The window was broken.}}"]] },
  { type: "callout", kind: "key", title: "Idea central", es: "Aprende cada verbo como **una cadena de tres**: {{go – went – gone}}. Y asóciala con tu español: **GO** = voy → **WENT** = fui → **GONE** = me he ido." },
  { type: "h", h: "Cómo está organizado cada verbo" },
  { type: "table", head: ["Elemento", "Qué es", "Ejemplo con GO"], rows: [
    ["Las tres formas", "V1 – V2 – V3", "{{go – went – gone}}"],
    ["IPA", "El sonido exacto (la misma notación de Fonética)", "`/ɡoʊ/ – /wɛnt/ – /ɡɔːn/`"],
    ["Pronunciación adaptada", "Cómo leerlo con ojos de español (aproximada)", "góu – uént – gón"],
    ["Traducción", "Infinitivo – pasado – participio", "ir – fui – ido"],
    ["Asociación", "Una pista para recordarlo", "GO = voy → WENT = fui → GONE = me he ido"]] },
  { type: "callout", kind: "note", title: "La pronunciación adaptada es solo una ayuda", es: "Está escrita con letras del español para que la **leas rápido**, pero **no es exacta**: algunos sonidos no existen en español (*θ*, *æ*, *ʌ*, *ɝ*). Cuando dudes, **manda la IPA**." },
  { type: "h", h: "Cuatro hábitos que cambian todo" },
  { type: "list", items: ["**Estudia las tres formas juntas**, siempre en el mismo orden.", "**Después de did / didn't**, el verbo vuelve a la **base**: {{Did you go?}}", "**Con have / has / had**, va el **participio**: {{I have seen it.}}", "**El pasado es igual para todas las personas** (excepto *be*): {{I went}}, {{she went}}, {{they went}}."] },
  { type: "examples", title: "Tres formas en acción", items: [
    { en: "I go to school every day.", es: "Voy a la escuela todos los días.", note: "**V1**: presente." },
    { en: "I went to school yesterday.", es: "Fui a la escuela ayer.", note: "**V2**: pasado simple." },
    { en: "I have gone to school every day this week.", es: "He ido a la escuela todos los días esta semana.", note: "**V3**: con *have*." }] },
  { type: "callout", kind: "tip", title: "Cómo estudiar", es: "1. Lee el bloque de **10 verbos**.\n2. Escucha y repite las tres formas.\n3. Haz la **comprobación**.\n4. Haz los sets de **Práctica** del mismo bloque (*Elige* y *Escribe*).\n5. Al final, las **20 oraciones** repasan todos los verbos juntos." },
  { type: "exercises", id: "chk0", title: "Comprueba: la idea central", intro: "5 preguntas rápidas antes de seguir.", items: [
    Q.mcq("¿Cuántas formas hay que aprender de cada verbo irregular?", ["Dos", "Tres", "Cuatro"], 1, "**V1** (base), **V2** (pasado) y **V3** (participio)."),
    Q.mcq("¿Qué forma va después de **did**?", ["V1 (base)", "V2 (pasado)", "V3 (participio)"], 0, "*Did* ya lleva el pasado: **Did you go?**"),
    Q.mcq("¿Qué forma va después de **have / has**?", ["V1 (base)", "V2 (pasado)", "V3 (participio)"], 2, "*I have gone.*"),
    Q.mcq("¿Cuál es la secuencia correcta?", ["go – goed – goed", "go – went – gone", "go – gone – went"], 1, "**go – went – gone**."),
    Q.tf("La pronunciación adaptada es exacta y reemplaza a la IPA.", false, "Es solo una **ayuda aproximada**; la IPA es la referencia.")
  ] }
] };

App.defineTopic({
  id: "irregular-verbs",
  order: 4,
  unit: "Verbos",
  title: "Los 80 verbos irregulares",
  level: "A2–B2",
  minutes: 240,
  summary: "Los 80 verbos irregulares más usados (presente, pasado y participio) con IPA uniforme, pronunciación adaptada, asociaciones y más de 500 ejercicios de menor a mayor dificultad.",
  words: Object.assign({
    "advice": ["ədˈvaɪs", "consejo"], "ball": ["bɔːl", "pelota"], "battles": ["ˈbætəlz", "batallas"], "bell": ["bɛl", "timbre; campana"],
    "bill": ["bɪl", "cuenta; factura"], "board": ["bɔːrd", "tablero"], "bogotá": ["boʊɡoʊˈtɑː", "Bogotá"], "candles": ["ˈkændəlz", "velas"],
    "chess": ["tʃɛs", "ajedrez"], "coast": ["koʊst", "costa"], "competition": ["ˌkɑːmpəˈtɪʃən", "competencia"], "confident": ["ˈkɑːnfədənt", "seguro de sí mismo"],
    "decision": ["dɪˈsɪʒən", "decisión"], "discussion": ["dɪˈskʌʃən", "conversación; discusión"], "expressions": ["ɪkˈsprɛʃənz", "expresiones"],
    "goal": ["ɡoʊl", "meta"], "grade": ["ɡreɪd", "nota"], "helicopter": ["ˈhɛləˌkɑːptɚ", "helicóptero"], "instructions": ["ɪnˈstrʌkʃənz", "instrucciones"],
    "laptop": ["ˈlæpˌtɑːp", "computador portátil"], "lift": ["lɪft", "levantar"], "marathon": ["ˈmærəˌθɑːn", "maratón"], "material": ["məˈtɪriəl", "material"],
    "miles": ["maɪlz", "millas"], "mistake": ["mɪˈsteɪk", "error"], "noise": ["nɔɪz", "ruido"], "paris": ["ˈpærɪs", "París"],
    "photographer": ["fəˈtɑːɡrəfɚ", "fotógrafo/a"], "prizes": ["ˈpraɪzɪz", "premios"], "realized": ["ˈriːəˌlaɪzd", "se dio cuenta"], "row": ["roʊ", "fila"],
    "secret": ["ˈsiːkrət", "secreto"], "step": ["stɛp", "paso"], "strange": ["streɪndʒ", "extraño"], "target": ["ˈtɑːrɡɪt", "objetivo"],
    "thief": ["θiːf", "ladrón"], "treasure": ["ˈtrɛʒɚ", "tesoro"], "truth": ["truːθ", "verdad"], "victory": ["ˈvɪktəri", "victoria"],
    "wallet": ["ˈwɑːlɪt", "billetera"], "wood": ["wʊd", "madera"]
  }, buildWords()),
  sections: [ideaSection, patternSection].concat(GROUPS.map(groupSection)).concat([errSection, pronSection, readSection, phrasesSection, practiceSection])
});
})();
