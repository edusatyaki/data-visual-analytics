// Name check. ANY: blocked wherever it appears. WORD: blocked only as a whole word, so that real names
// such as Harshit, Gandhi, Kshitij, Chodankar, Pornima, Hancock and Cummings are still accepted.
const NAME_ANY="fuck fcuk phuck motherf bitch whore pussy vagina penis bastard asshole arsehole dickhead cocksuck blowjob handjob cumshot dildo hentai masturbat orgasm nigger nigga faggot bullshit shithead pornhub pornstar xvideo xnxx onlyfans sexy sexual sexting madarchod madarchud maderchod motherchod behenchod behnchod bhenchod benchod bahenchod banchod bainchod bhosdi bhosadi bhosda bosdike bhosdike chutiya chutiye chutia chootiya choothiya gaandu gandmar randibaaz haramzad haramkhor jhantu lavde lawde laude lauday bokachod khankir gudmarani thevdiya thevidiya मादरचोद मादरचूद बहनचोद भेनचोद भोसड चूतिया चुतिया चूत लंड लण्ड लौड़ा गांड गाण्ड रंडी रण्डी झांट हरामी हरामज सेक्स চোদ মাগি মাগী খানকি গুদমারা বোকাচ সেক্স".split(" ");
const NAME_WORD="sex sexx sexi seks xxx porn porno porns nude nudes naked boob boobs boobies tit tits titty nipple nipples dick dicks dck cock cocks cum cumming ass arse butt butthole anal anus rape rapist slut sluts slutty shit shitty sht crap piss fck fuk fuq fk btch horny hooker prostitute escort milf clit semen sperm condom kink fetish erotic stripper homo fag gay lesbo tranny retard pimp pedo incest orgy bdsm chod choda chodu chodna chudai chud chudi chut choot chuth lund lnd loda lodu lauda lavda lawda gand gaand gandu randi raand rande jhant jhaat jhat harami kamina kamine kutta kutti kutiya kuttiya suar tatti tatte hijra chakka bhadwa bhadva bhadwe dalla mc bc bkl mkc tmkc baal magi khanki khankee bhoda voda dhon nunu punda pundai lanja puku otha ommala mairu বাল".split(" ");
const nameRe=(l,whole)=>new RegExp((whole?"^(?:":"(?:")+l.map(w=>[...w].map(c=>c+"+").join("")).join("|")+(whole?")$":")"),"u");
const NAME_A=nameRe(NAME_ANY),NAME_W=nameRe(NAME_WORD,true);
// returns "" when the name is fine, or the message to show
function checkName(raw){
 const n=raw.normalize("NFC").trim().replace(/\s+/g," ");
 if((n.match(/\p{L}/gu)||[]).length<2)return"Please type your name. It needs at least 2 letters.";
 if([...n].length>30)return"Please use a shorter name, up to 30 letters.";
 if(!/^[\p{L}\p{M}\u200c\u200d .'’-]+$/u.test(n))return"Please use letters only. Numbers and symbols are not allowed.";
 const forms=[n.toLowerCase().normalize("NFC"),n.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").normalize("NFC")];
 for(const f of forms){const words=f.split(/[^\p{L}\p{M}]+/u).filter(Boolean),all=words.join(""),spelt=words.every(w=>w.length<3)?[all]:[];
  // letters spread out inside one name part, as in "s.e.x Kumar"
  for(const p of f.split(" "))spelt.push(p.replace(/[^\p{L}\p{M}]/gu,""));
  let run="";for(const w of[...words,"--"]){if(w.length===1)run+=w;else{if(run.length>2)spelt.push(run);run=""}}
  if(NAME_A.test(all)||[...words,...spelt].some(w=>NAME_W.test(w)))return"That name is not allowed here. Please type a different name."}
 return""}
