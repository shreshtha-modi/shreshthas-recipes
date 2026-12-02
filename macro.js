/* Rough per-serving macro estimator for Indian home recipes.
   Per 100 g: [protein, carbs, fat]. kcal = 4P + 4C + 9F. */
(function (root) {
  const N = {
    oil:[0,0,100], ghee:[0,0,100], butter:[1,0,81], mayo:[1,1,70],
    paneer:[18,4,21], tofu:[12,3,7], soya:[52,33,1], cheese:[24,2,25], cream:[2,4,25],
    hungcurd:[9,5,4], curd:[3.5,4.5,3.5], milk:[3.3,4.8,3.2], plantmilk:[1,4,1.5], coconutmilk:[2,3,21],
    egg:[13,1,10], eggwhite:[11,1,0],
    besan:[22,58,7], oats:[13,67,7], poha:[7,77,1], rava:[11,73,1], atta:[12,72,2], maida:[10,76,1],
    riceflour:[6,80,1], cornflour:[0,91,0], ragi:[7,72,2], bajra:[11,67,5], jowar:[10,72,3], rajgira:[14,65,7],
    quinoa:[14,64,6], dalia:[12,76,1], barley:[10,78,1], vermicelli:[11,75,1], noodles:[12,72,2], pasta:[13,75,1.5],
    bread:[9,49,3], tortilla:[8,50,7], rice:[7,78,0.6], sattu:[22,60,6], makhana:[9,77,0.5], papad:[25,60,3],
    dal:[24,60,1.5], urad:[25,59,1.6], rajma:[23,60,1], chana:[19,61,6], lobia:[24,60,1.3], sprouts:[7,15,0.5],
    peanut:[26,16,49], almond:[21,22,50], cashew:[18,30,44], walnut:[15,14,65], pista:[20,28,45], seeds:[20,20,45],
    chia:[17,42,31], flax:[18,29,42], sesame:[18,23,50], coconut:[3,15,33], dcoconut:[7,24,65], peanutbutter:[25,20,50],
    jaggery:[0.4,95,0.1], sugar:[0,100,0], honey:[0.3,82,0], dates:[2,75,0.4], raisins:[3,79,0.5], cranberry:[0,82,1.4],
    cocoa:[20,58,14], chocolate:[8,46,43],
    potato:[2,17,0.1], sweetpotato:[1.6,20,0.1], arbi:[1.5,26,0.2], banana:[1.1,23,0.3], mango:[0.8,15,0.4],
    apple:[0.3,14,0.2], fruit:[0.8,12,0.3], corn:[3.3,19,1.4], peas:[5.4,14,0.4], beans:[1.8,7,0.1],
    veg:[1.5,6,0.2], leafy:[2.8,3.6,0.4], mushroom:[3.1,3.3,0.3], onion:[1.1,9,0.1], tomato:[0.9,3.9,0.2],
    lemon:[0.4,3,0], tamarind:[2.8,62,0.6], avocado:[2,9,15],
    sauce:[2,20,0.5], soysauce:[8,5,0], ketchup:[1,26,0.1],
  };
  // grams per cup by food (default 150)
  const CUP = {oil:218,ghee:218,butter:227,curd:245,hungcurd:250,milk:240,plantmilk:240,coconutmilk:240,cream:240,
    besan:92,oats:90,poha:70,rava:170,atta:120,maida:125,riceflour:158,cornflour:128,ragi:120,bajra:120,jowar:120,rajgira:180,
    quinoa:170,dalia:160,barley:200,vermicelli:80,noodles:100,pasta:100,rice:190,sattu:110,makhana:15,
    dal:200,urad:200,rajma:185,chana:190,lobia:170,sprouts:100,peanut:146,almond:143,cashew:137,walnut:117,pista:123,seeds:140,
    chia:170,flax:150,sesame:144,coconut:80,dcoconut:85,peanutbutter:258,jaggery:200,sugar:200,honey:340,dates:150,raisins:145,
    cranberry:120,cocoa:86,chocolate:170,peas:145,corn:150,leafy:30,mushroom:70,paneer:130,tofu:250,soya:50,cheese:110,
    sauce:280,soysauce:255,ketchup:270,tamarind:250,lemon:240};
  // grams per piece
  const PIECE = {onion:110,tomato:100,potato:150,sweetpotato:150,arbi:40,banana:120,mango:200,apple:150,fruit:100,
    egg:50,eggwhite:33,bread:30,tortilla:45,lemon:50,avocado:150,dates:8,almond:1.2,cashew:1.5,walnut:4,pista:0.7,
    mushroom:18,paneer:100,peanut:0.5,makhana:0.4,chocolate:10,raisins:0.5,chana:0.3,jaggery:15,corn:150,papad:12,veg:100,beans:5,leafy:200};
  const RULES = [
    [/egg ?whites?/,'eggwhite'],[/\beggs?\b(?!\s*plant)/,'egg'],
    [/peanut butter/,'peanutbutter'],[/coconut milk/,'coconutmilk'],[/desiccated coconut|coconut powder/,'dcoconut'],
    [/(almond|oat|soy|coconut) milk/,'plantmilk'],[/rice flour/,'riceflour'],[/corn ?flour|corn ?starch/,'cornflour'],
    [/hung curd|greek yog|strained.*yog/,'hungcurd'],[/\b(curd|yogh?o?urt|dahi|raita)\b/,'curd'],[/\bmilk\b/,'milk'],
    [/\bcream\b|malai/,'cream'],[/paneer|cottage cheese/,'paneer'],[/tofu/,'tofu'],[/soya (chunk|nugget|granule)|soy chunk|nutrela/,'soya'],
    [/mozzarella|cheddar|\bcheese\b/,'cheese'],[/mayo/,'mayo'],
    [/besan|gram flour|chickpea flour/,'besan'],[/\boats?\b|oat flour|oatmeal/,'oats'],[/poha|flattened rice|rice flakes/,'poha'],
    [/rava|semolina|suji|sooji/,'rava'],[/\batta\b|whole ?wheat|wheat flour/,'atta'],[/maida|all.purpose|refined flour/,'maida'],
    [/ragi|finger millet|nachni/,'ragi'],[/bajra|pearl millet/,'bajra'],[/jowar|sorghum/,'jowar'],[/rajgira|amaranth/,'rajgira'],
    [/quinoa/,'quinoa'],[/dal[ia]a|daliya|broken wheat|bulgur/,'dalia'],[/barley/,'barley'],[/vermicelli|seviyan/,'vermicelli'],
    [/noodle/,'noodles'],[/pasta|spaghetti|penne|lasagna sheet/,'pasta'],[/bread|bun\b|pav\b/,'bread'],[/tortilla|wrap\b|roti\b|chapati/,'tortilla'],
    [/sattu/,'sattu'],[/makhana|fox ?nut/,'makhana'],[/papad/,'papad'],
    [/\bflour\b/,'maida'],
    [/\b(rice|chawal)\b/,'rice'],
    [/urad/,'urad'],[/rajma|kidney bean|red bean/,'rajma'],[/lobia|black.eyed|cow ?pea/,'lobia'],[/sprout/,'sprouts'],
    [/\b(moong|mung|toor|tuvar|arhar|masoor|masur|chana dal|channa dal|lentil|green gram|bengal gram|\bdal\b)/,'dal'],
    [/chana|channa|chickpea|chole|garbanzo|matar \(dried\)|dried (white )?peas|ragda/,'chana'],
    [/peanut|groundnut|moongphali/,'peanut'],[/almond|badam/,'almond'],[/cashew|kaju/,'cashew'],[/walnut|akhrot/,'walnut'],
    [/pista/,'pista'],[/chia/,'chia'],[/flax|alsi/,'flax'],[/sesame|\btil\b/,'sesame'],[/seeds? (powder|mix)|pumpkin seed|sunflower seed|hemp/,'seeds'],
    [/coconut/,'coconut'],[/jaggery|gur\b/,'jaggery'],[/sugar|stevia/,'sugar'],[/honey|maple|date syrup/,'honey'],
    [/\bdates?\b|khajur/,'dates'],[/raisin|kishmish/,'raisins'],[/cranberr/,'cranberry'],[/cocoa|cacao/,'cocoa'],[/chocolate/,'chocolate'],
    [/\b(ghee)\b/,'ghee'],[/buttermilk|chaas/,'curd'],[/\bbutter\b/,'butter'],[/\boil\b/,'oil'],
    [/sweet potato|shakarkandi/,'sweetpotato'],[/\b(potato|aloo)/,'potato'],[/arbi|taro|colocasia/,'arbi'],
    [/banana/,'banana'],[/mango/,'mango'],[/apple/,'apple'],[/avocado/,'avocado'],
    [/berr|kiwi|pineapple|orange|pomegranate|grape|papaya|fruit|plum|jamun|guava|watermelon/,'fruit'],
    [/\bcorn\b|bhutta|makai/,'corn'],[/\bpeas\b|matar/,'peas'],
    [/spinach|palak|methi leaves|fenugreek leaves|greens|saag|sag\b|dill|amaranth leaves|lettuce|bok choy/,'leafy'],
    [/mushroom/,'mushroom'],[/tamarind|imli/,'tamarind'],[/lemon|lime|nimbu/,'lemon'],
    [/soya sauce|soy sauce|oyster sauce/,'soysauce'],[/ketchup|tomato sauce/,'ketchup'],[/chilli sauce|schezwan|sriracha|sauce/,'sauce'],
    [/(french |flat |long |green |broad |cluster |string )?beans|gawar/,'beans'],
    [/\bonion|shallot/,'onion'],[/tomato/,'tomato'],
    [/cauliflower|gobi|cabbage|carrot|capsicum|bell pepper|brinjal|baingan|eggplant|bhindi|okra|lady.?finger|lauki|bottle gourd|gourd|karela|tinda|pumpkin|squash|zucchini|cucumber|radish|mooli|beetroot|broccoli|celery|drumstick|raw banana|parwal|turnip|kohlrabi|chow chow|veg/,'veg'],
  ];
  const SKIP = /(^|\b)(salt|water|ice|turmeric|haldi|chill?i(es)? (powder|flakes)|red chill?i|green chill?i|chilly|pepper|cumin|jeera|coriander (powder|seeds|leaves)|dhania|dhaniya|garam masala|masala|asafoetida|hing|mustard|ajwain|carom|fennel|saunf|kalonji|nigella|cardamom|cinnamon|clove|bay lea|curry lea|curry patta|patta|dry mango|kokum|kasuri|kasturi|ginger|garlic|mint|pudina|coriander|cilantro|basil|oregano|parsley|thyme|vinegar|baking|eno|yeast|saffron|kesar|vanilla|essence|food colou?r|amchur|aamchur|chaat|panch|radhuni|poppy|nutmeg|star anise|stock|broth|spring onion|scallion|chive)/;
  const FR = {'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125};
  function num(s) {
    s = s.replace(/\bhalf( a| an)?\b/g, '0.5').replace(/\bone\b/g, '1').replace(/\btwo\b/g, '2').replace(/\bthree\b/g, '3').replace(/\bfew\b/g, '3').replace(/\bquarter\b/g, '0.25');
    s = s.replace(/(\d)\s*([½¼¾⅓⅔⅛])/g, (m, a, b) => String(+a + FR[b])).replace(/[½¼¾⅓⅔⅛]/g, m => String(FR[m]));
    s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, (m, a, b, c) => String(+a + b / c)).replace(/(\d+)\/(\d+)/g, (m, a, b) => String(a / b));
    s = s.replace(/(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*(\d+(?:\.\d+)?)/g, (m, a, b) => String((+a + +b) / 2));
    return s;
  }
  function parseLine(raw) {
    let s = num(raw.toLowerCase().replace(/\*|\(.*?\)/g, ' ').replace(/\s+/g, ' ').trim());
    if (s.length > 110) return null;
    let key = null;
    for (const [re, k] of RULES) if (re.test(s)) { key = k; break; }
    if (!key) return null;
    if (SKIP.test(s) && !['oil','ghee','butter','paneer','curd','dal','besan','rice'].includes(key)) {
      // spice line that happened to match a food word (e.g. "coriander seeds") — skip unless clearly a staple
      const first = s.search(SKIP), fpos = s.search([...RULES].find(r => r[1] === key)[0]);
      if (first >= 0 && first <= fpos) return null;
    }
    const m = s.match(/(\d+(?:\.\d+)?)\s*(?:(?:heaped|heaping|level|rounded|leveled|full|scant)\s+)?(kgs?|gms?|grams?|g\b|ml|litres?|liters?|l\b|cups?|tbsps?|tablespoons?|tsps?|teaspoons?|pinch|handful|bunch(?:es)?|pcs?|pieces?|slices?|nos?\b|cloves?|pods?|oz|ounces?)?/);
    if (!m) return { key, g: 0 };
    let q = +m[1], u = (m[2] || '').replace(/s$/, ''), g;
    const cup = CUP[key] || 150;
    if (/^(kg)$/.test(u)) g = q * 1000;
    else if (/^(g|gm|gram)$/.test(u)) g = q;
    else if (u === 'ml') g = q;
    else if (/^(l|litre|liter)$/.test(u)) g = q * 1000;
    else if (u === 'cup') g = q * cup;
    else if (/^(tbsp|tablespoon)$/.test(u)) g = q * cup / 16;
    else if (/^(tsp|teaspoon)$/.test(u)) g = q * cup / 48;
    else if (u === 'pinch') g = q * 0.3;
    else if (u === 'oz' || u === 'ounce') g = q * 28.35;
    else if (u === 'handful') g = q * 30;
    else if (u.startsWith('bunch')) g = q * 200;
    else {
      let p = PIECE[key] || 60;
      if (/\b(small|baby|cherry)\b/.test(s)) p *= 0.6; else if (/\b(big|large|jumbo)\b/.test(s)) p *= 1.4;
      if (key === 'veg' && /cauliflower|cabbage/.test(s)) p = /half|½/.test(raw) ? 300 : 600;
      if (key === 'veg' && /brinjal|eggplant/.test(s) && !/small/.test(s)) p = 250;
      if (key === 'veg' && /lauki|bottle gourd|pumpkin/.test(s)) p = 500;
      if (key === 'veg' && /karela|bitter gourd/.test(s)) p = 100;
      if (key === 'veg' && /carrot/.test(s)) p = 70;
      if (key === 'veg' && /capsicum|bell pepper/.test(s)) p = 120;
      if (key === 'veg' && /cucumber/.test(s)) p = 200;
      g = q * p;
    }
    if (q > 5000 || g > 3000) return null;
    const cooked = RAW_SWELL_K.includes(key) && /cooked|boiled|steamed|leftover|canned|tinned/.test(s) && !/soaked and boiled/.test(s);
    return { key, g, cooked };
  }
  const RAW_SWELL_K = ['rajgira','ragi','oats','poha','rice','dal','urad','rajma','chana','lobia','quinoa','dalia','barley','pasta','noodles'];
  const RAW_SWELL = {rice:2.8,dal:2.5,urad:2.5,rajma:2.5,chana:2.4,lobia:2.5,quinoa:2.8,dalia:2.6,barley:3,oats:2.5,poha:1.8,rava:2.5,
    vermicelli:2.5,noodles:2.3,pasta:2.3,besan:1.8,atta:1.6,maida:1.6,riceflour:1.8,ragi:2,bajra:2,jowar:2,rajgira:2.5,soya:3,sattu:1.6,makhana:1};
  const PORTION = {breakfast:220,mains:230,rice:300,soups:300,snacks:150,condiments:30,desserts:110,drinks:250};
  function servingsFrom(text) {
    const t = text.toLowerCase();
    let m = t.match(/serves?\s*[:\-]?\s*(\d+)(?:\s*(?:-|to)\s*(\d+))?/) || t.match(/servings?\s*[:\-]?\s*(\d+)/) ||
            t.match(/(\d+)\s*(?:servings|portions|people|persons)\b/) || t.match(/makes\s+(\d+)\s*(?:servings|portions|bowls|glasses|cups|ladoos?|laddus?|brownies|bars|pieces|wraps|tacos)/) ||
            t.match(/~?(\d+)\s*servings per batch/) || t.match(/\((\d+)\s*serving/);
    if (!m) return null;
    const a = +m[1], b = m[2] ? +m[2] : a, n = Math.round((a + b) / 2);
    return n >= 1 && n <= 24 ? n : null;
  }
  const FAT = ['oil','ghee','butter','mayo'];
  function estimate(lines, cat, fullText) {
    let P = 0, C = 0, F = 0, mass = 0, hits = 0, baseK = 0, baseG = 0; const seen = new Set();
    for (const l of lines) {
      const r = parseLine(l); if (!r || !r.g) continue;
      const n = N[r.key]; if (!n) continue;
      const sig = r.key + ':' + Math.round(r.g);
      if (!FAT.includes(r.key) && seen.has(sig)) continue; seen.add(sig);
      const sw = r.cooked ? (RAW_SWELL[r.key] || 1) : 1;
      const p = n[0] * r.g / 100 / sw, c = n[1] * r.g / 100 / sw, f = n[2] * r.g / 100 / sw;
      hits++; P += p; C += c; F += f;
      if (!FAT.includes(r.key)) { baseK += 4 * p + 4 * c + 9 * f; baseG += r.g; }
      mass += r.cooked ? r.g : r.g * (RAW_SWELL[r.key] || 1);
    }
    const tot = 4 * P + 4 * C + 9 * F;
    if (!hits || tot < 15 && cat !== 'drinks' || (cat !== 'condiments' && cat !== 'drinks' && baseK < 35)) return null;
    let serv = servingsFrom(fullText || ''), assumed = false;
    const portion = /raita|lassi|kadhi/i.test(fullText.slice(0, 200)) ? 120 : /hummus|dip\b/i.test(fullText.slice(0, 200)) ? 50 : /spread|jam\b|chutney|sauce|pickle/i.test(fullText.slice(0, 80)) ? 30 : (PORTION[cat] || 230);
    if (!serv) { assumed = true; serv = Math.max(1, Math.min(40, Math.round(mass / portion))); }
    const p = P / serv, c = C / serv, f = F / serv;
    return { kcal: Math.round((4 * p + 4 * c + 9 * f) / 5) * 5, p: Math.round(p), c: Math.round(c), f: Math.round(f), serv, assumed, hits };
  }
  const VERB = /^(wash|soak|add|heat|put|cook|steam|remove|keep|drain|mix|serve|preheat|take|place|try|bake|blend|pour|stir|saut|fry|grind|boil|cut|chop|let|make|transfer|garnish|combine|knead|roll|spread|sprinkle|top|season|whisk|divide|store|refrigerate|adjust|check|switch|turn|simmer|toast|roast|once|when|after|in a|in the|now|then|first|finally|meanwhile|repeat|enjoy|yes|no\b|you|this|it|if|for best|tip|note|simple tip|i\b|i'|my |use |avoid|ensure|serving)/i;
  function ingredientLines(md) {
    const out = []; let inMethod = false, inIng = false;
    for (const raw of md.split('\n')) {
      const l = raw.trim();
      if (/^\*\*.*\*\*:?$|^#+ /.test(l)) { inMethod = /method|instruction|direction|procedure|steps|how to|preparation$|faq|nutrition|why |tips/i.test(l); inIng = !inMethod && /ingredient|for the|to temper|paste|batter|dough|filling|marinade|tadka|tempering|garnish|salsa|dressing|chutney/i.test(l); continue; }
      if (inMethod) continue;
      const bullet = /^[-*•]\s|^\d+[.)]\s/.test(l);
      const qtyLead = /^([\d½¼¾⅓⅔]|half\b|one\b|two\b|a (cup|handful|pinch|tbsp|tsp))/i.test(l);
      if (!bullet && !(inIng && l.length < 70) && !(qtyLead && l.length < 70)) continue;
      const t = l.replace(/^[-*•]\s*/, '');
      if (/^\d+[.)]\s/.test(t) && /^[-*•]/.test(l)) continue;
      const u = t.replace(/^\d+[.)]\s*/, '');
      if (u.length > 90 || u.startsWith('|') || VERB.test(u) || /calories|protein:|fib(re|er):|carbs?:|fat:|kcal/i.test(u)) continue;
      out.push(u);
    }
    return out;
  }
  root.Macro = { estimate, ingredientLines, servingsFrom, parseLine };
  if (typeof module !== 'undefined') module.exports = root.Macro;
})(typeof window !== 'undefined' ? window : globalThis);
