// ==UserScript==
// @name         easyPLU – PLU-Eingabe aus eigener Datei
// @namespace    local.lidl-plu
// @version      1.6.18
// @description  Ordnet Artikelnamen der eigenen PLU-Liste zu und bedient Zahlenfeld oder Bildschirmtastatur.
// @match        https://easy-plu.knowledge-hero.com/*
// @updateURL    https://raw.githubusercontent.com/waahkeg/Helper_PLU/main/easyPLU.meta.js
// @downloadURL  https://raw.githubusercontent.com/waahkeg/Helper_PLU/main/easyPLU.user.js
// @grant        GM.xmlHttpRequest
// @grant        GM.getValue
// @grant        GM.setValue
// @connect      raw.githubusercontent.com
// @connect      api.github.com
// @noframes
// @run-at       document-idle
// ==/UserScript==

(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof window === "undefined" && typeof module === "object" && module.exports) {
    module.exports = api;
    return;
  }
  if (root.location.hostname !== "easy-plu.knowledge-hero.com") return;
  if (root.__localPluHelper?.version && api.compareVersion(root.__localPluHelper.version,api.VERSION)>=0) {
    root.__localPluHelper.show();
    return;
  }
  if (typeof root.__localPluHelper?.destroy === "function") root.__localPluHelper.destroy();
  const fallback = {"schema":1,"catalogVersion":3,"scriptVersion":"1.6.18","codes":["10","11","13","14","15","16","17","18","19","20","22","23","25","27","28","29","31","32","33","35","36","37","38","39","40","41","43","44","45","46","47","48","49","50","51","53","54","55","56","57","58","59","61","62","63","64","65","66","67","68","69","70","71","72","73","74","75","80","81","82","83","84","85","86","87","88","89","90","91","93","95","96","97","98","99","101","102","105","116","127","128","140","148","150","151","160","200","202","210","222","282","283","310","409","415","444","491","512","519","565","572","598","608","621","622","623","624","627","628","633","634","636","640","654","656","679","680","681","682","688","689","694","698","706","713","715","717","718","721","724","728","730","732","735","744","745","746","763","764","770","773","781","782","784","785","788","791","803","805","811","813","814","815","816","823","825","826","827","841","843","861","863","867","868","869","880","886","891","896","900","901","903","905","909","912","918","925","928","929","930","934","935","937","938","941","951","952","955","960","961","965","968","969","971","973","976","979","980","985","987","988","989","991","992","993","994","995","996","997","998"],"catalog":[{"name":"Apfeltasche","variant":null,"plu":"572","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Baguette","variant":null,"plu":"791","source_ids":["user_confirmation"],"aliases":["Brot Baguette"],"autofill":true},{"name":"Bauernbaguette","variant":null,"plu":"813","source_ids":["user_confirmation"],"aliases":["Baguette Bauern"],"autofill":true},{"name":"Bauernkruste","variant":null,"plu":"935","source_ids":["user_confirmation"],"aliases":["Brot Bauernkru"],"autofill":true},{"name":"Bauernmildes","variant":null,"plu":"744","source_ids":["user_confirmation"],"aliases":["Bauernmildes Brot","Brot Bauernmild"],"autofill":true},{"name":"Berliner","variant":null,"plu":"861","source_ids":[],"aliases":[],"autofill":true},{"name":"Bioland Steinofenbrötchen","variant":null,"plu":"811","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Brezel","variant":null,"plu":"512","source_ids":[],"aliases":["Bretzel"],"autofill":true},{"name":"Buttercroissant","variant":null,"plu":"991","source_ids":[],"aliases":[],"autofill":true},{"name":"Ciabatta","variant":null,"plu":"763","source_ids":["user_confirmation"],"aliases":["Brot Ciabatta"],"autofill":true},{"name":"Dinkelbrötchen","variant":null,"plu":"971","source_ids":[],"aliases":[],"autofill":true},{"name":"Kaiserbrötchen","variant":null,"plu":"912","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Käse-Laugenstange","variant":null,"plu":"934","source_ids":["user_confirmation"],"aliases":["Laugenst. Käse"],"autofill":true},{"name":"Käsebrezel","variant":null,"plu":"718","source_ids":[],"aliases":["Käsebretzel"],"autofill":true},{"name":"Kürbiskernbrötchen","variant":null,"plu":"989","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Laugenbrötchen","variant":null,"plu":"869","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Laugeneck","variant":null,"plu":"688","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Meisterbrot mit Saaten","variant":null,"plu":"987","source_ids":["user_confirmation"],"aliases":["Brot Meisterbr"],"autofill":true},{"name":"Pinky Donut","variant":null,"plu":"951","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Schokobrötchen","variant":null,"plu":"900","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Sesamring","variant":null,"plu":"694","source_ids":[],"aliases":[],"autofill":true},{"name":"Sonnenkrusti","variant":null,"plu":"782","source_ids":["user_confirmation"],"aliases":["Sonnencrusti"],"autofill":true},{"name":"Vanillekrapfen","variant":null,"plu":"996","source_ids":["user_confirmation"],"aliases":["Vanille Berliner","Vanille Berlin"],"autofill":true},{"name":"Vital Kürbiskernbrot","variant":null,"plu":"988","source_ids":["user_confirmation"],"aliases":["Vital-Kürbiskernbrot","Brot Vital Kürb"],"autofill":true},{"name":"Weizenbrötchen","variant":null,"plu":"918","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Weltmeisterbrötchen","variant":null,"plu":"992","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Apfel grün fruchtig-süß","variant":null,"plu":"15","source_ids":["user_confirmation"],"aliases":["Apfel grün","Apfel grün, fruchtig süß (lose)"],"autofill":true},{"name":"Apfel Pink Lady","variant":null,"plu":"16","source_ids":["user_confirmation"],"aliases":["Apfel Pink Lady  (lose)","Apfel Pink Lady (lose)"],"autofill":true},{"name":"Apfel rot fruchtig-süß","variant":null,"plu":"47","source_ids":["user_confirmation"],"aliases":["Apfel rot, fruchtig-süß (lose)","Apfel rot süß"],"autofill":true},{"name":"Aprikosen","variant":null,"plu":"40","source_ids":[],"aliases":["Aprikose"],"autofill":true},{"name":"Avocado","variant":null,"plu":"621","source_ids":["user_confirmation"],"aliases":["Avocado (lose)","Avocado vorger."],"autofill":true},{"name":"Bananen","variant":null,"plu":"55","source_ids":["user_confirmation"],"aliases":["Banane lose"],"autofill":true},{"name":"Bio Zitronen","variant":null,"plu":"415","source_ids":["user_confirmation"],"aliases":["Zitronen Bio"],"autofill":true},{"name":"Bioland Wassermelonen","variant":null,"plu":"49","source_ids":[],"aliases":[],"autofill":true},{"name":"Birnen","variant":null,"plu":"20","source_ids":["user_confirmation"],"aliases":["Birnen (lose)","Birnen lose"],"autofill":true},{"name":"Birnen rot","variant":null,"plu":"17","source_ids":["user_confirmation"],"aliases":["Birnen rot lose"],"autofill":true},{"name":"Fairtrade Bananen","variant":null,"plu":"48","source_ids":["user_confirmation"],"aliases":["Bananen Fairtrade","Bananen Fairtra"],"autofill":true},{"name":"Fairtrade Bio Bananen","variant":null,"plu":"45","source_ids":["user_confirmation"],"aliases":["Bio Fairtrade Bananen","Banane Fair Bio"],"autofill":true},{"name":"Feigen","variant":null,"plu":"634","source_ids":["user_confirmation"],"aliases":["Feigen frisch"],"autofill":true},{"name":"Galiamelone","variant":null,"plu":"11","source_ids":["user_confirmation"],"aliases":["Melone Galia"],"autofill":true},{"name":"Granatapfel","variant":null,"plu":"622","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Grapefruit","variant":null,"plu":"608","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Honigmelone","variant":null,"plu":"29","source_ids":["user_confirmation"],"aliases":["Honigmelone lose","Melone Honig"],"autofill":true},{"name":"Kaki","variant":null,"plu":"623","source_ids":["user_confirmation"],"aliases":["Kaki/Sharon"],"autofill":true},{"name":"Kirschen","variant":null,"plu":"75","source_ids":[],"aliases":[],"autofill":true},{"name":"Kiwi","variant":null,"plu":"624","source_ids":["user_confirmation"],"aliases":["Kiwi (lose)","Kiwi lose"],"autofill":true},{"name":"Kiwi Gold","variant":null,"plu":"636","source_ids":["user_confirmation"],"aliases":["Kiwi gold"],"autofill":true},{"name":"Mandarinen/Clementinen","variant":null,"plu":"63","source_ids":["user_confirmation"],"aliases":["Mandarinen","Clementinen"],"autofill":true},{"name":"Mango","variant":null,"plu":"627","source_ids":["user_confirmation"],"aliases":["Mango (lose)"],"autofill":true},{"name":"Nashi Birnen","variant":null,"plu":"519","source_ids":["user_confirmation"],"aliases":["Nashi Birnen (lose)","Birne Nashi Stk"],"autofill":true},{"name":"Nektarinen","variant":null,"plu":"41","source_ids":["user_confirmation"],"aliases":["Nektarinen (lose)"],"autofill":true},{"name":"Orangen","variant":null,"plu":"65","source_ids":["user_confirmation"],"aliases":["Orangen lose","Orangen kg"],"autofill":true},{"name":"Pflaumen dunkel","variant":null,"plu":"50","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Plattpfirsiche","variant":null,"plu":"43","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Trauben dunkel kernlos","variant":null,"plu":"37","source_ids":[],"aliases":[],"autofill":true},{"name":"Trauben hell kernlos","variant":null,"plu":"33","source_ids":[],"aliases":[],"autofill":true},{"name":"Trauben hell mit Kernen","variant":null,"plu":"32","source_ids":[],"aliases":[],"autofill":true},{"name":"Zwetschgen","variant":null,"plu":"53","source_ids":["user_confirmation"],"aliases":["Zwetschgen lose"],"autofill":true},{"name":"Esskastanien/Maronen","variant":null,"plu":"56","source_ids":["user_confirmation"],"aliases":["Esskastanien","Maronen"],"autofill":true},{"name":"Walnüsse","variant":null,"plu":"57","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Alm-Striezel Mohn","variant":null,"plu":"689","source_ids":["user_confirmation"],"aliases":["Alm-Striez Mohn"],"autofill":true},{"name":"Ananas","variant":null,"plu":"59","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Apfel Cubes","variant":null,"plu":"930","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Baby Wassermelone","variant":null,"plu":"73","source_ids":["user_confirmation"],"aliases":["Baby Wassermel."],"autofill":true},{"name":"Bauernbrötchen","variant":null,"plu":"781","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Berliner mit Mehrfruchtfüllung","variant":null,"plu":"861","source_ids":["user_confirmation"],"aliases":["Berliner Mehrfr"],"autofill":true},{"name":"Berliner Pistazie","variant":null,"plu":"805","source_ids":["user_confirmation"],"aliases":["Berliner Pist."],"autofill":true},{"name":"Beutel O&G","variant":null,"plu":"784","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Bicolor Croissant","variant":null,"plu":"994","source_ids":["user_confirmation"],"aliases":["Bicolor Crois.","Bicolor Croissant with Cocoa Filling"],"autofill":true},{"name":"Bio Baby Wassermelonen","variant":null,"plu":"19","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Bio Küchenkräuter im Topf","variant":null,"plu":"444","source_ids":["user_confirmation"],"aliases":["Bio Küchenkräut"],"autofill":true},{"name":"Biol. Sauerteigkruste mit Dinkel","variant":null,"plu":"841","source_ids":["user_confirmation"],"aliases":["Brot Biol. Sau"],"autofill":true},{"name":"Bioland Staudensellerie","variant":null,"plu":"680","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Bioland Vollkorn-Körner-Krusti","variant":null,"plu":"715","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Bioland Vollkorn-Körnerlaib","variant":null,"plu":"730","source_ids":["user_confirmation"],"aliases":["Brot Biol VK Kö"],"autofill":true},{"name":"Birnen-Feigen-Haselnuss-Baguette","variant":null,"plu":"679","source_ids":["user_confirmation"],"aliases":["Birnen-Feigen"],"autofill":true},{"name":"Brezel mit Käse","variant":null,"plu":"718","source_ids":["user_confirmation"],"aliases":["Brezel m. Käse"],"autofill":true},{"name":"Brioche-Croissant Himbeere","variant":null,"plu":"995","source_ids":["user_confirmation"],"aliases":["Brioche Croiss."],"autofill":true},{"name":"Brioche-Croissant Pistazie","variant":null,"plu":"785","source_ids":["user_confirmation"],"aliases":["Brioche Cr. Pis"],"autofill":true},{"name":"Briocheknoten","variant":null,"plu":"886","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Briocheteig Croissant mit Schokofüllung","variant":null,"plu":"764","source_ids":["user_confirmation"],"aliases":["Brioche Cr. Sch"],"autofill":true},{"name":"Dinkelbursche","variant":null,"plu":"682","source_ids":["user_confirmation"],"aliases":["Brot Dinkelbur","Brot Dinkelbursche","Dinkel-Bursche"],"autofill":true},{"name":"Butter-Croissant","variant":null,"plu":"991","source_ids":["user_confirmation"],"aliases":["Butter Croissan"],"autofill":true},{"name":"Butter-Mohn-Streuselzopf (Aktion KW 47)","variant":null,"plu":"909","source_ids":["user_confirmation"],"aliases":["Bu. Mohn Streus"],"autofill":true},{"name":"Börek Spinat-Mizithra Feta Käse","variant":null,"plu":"985","source_ids":["user_confirmation"],"aliases":["Börek Spin-Feta"],"autofill":true},{"name":"Börekstange mit Spinat und Käse","variant":null,"plu":"825","source_ids":["user_confirmation"],"aliases":["Börekstange"],"autofill":true},{"name":"Cheddar Twist","variant":null,"plu":"565","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Cherrystrauchtomaten gelb","variant":null,"plu":"22","source_ids":["user_confirmation"],"aliases":["Tomate Cherrys."],"autofill":true},{"name":"Coca Cola Original 0,33l","variant":null,"plu":"770","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Coca-Cola Softdrinks sort. (6+2Gratis)","variant":null,"plu":"728","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Crodot Hazelnut","variant":null,"plu":"814","source_ids":["user_confirmation"],"aliases":["Crodot Hazelnut Crocanti"],"autofill":true},{"name":"Cronuts","variant":null,"plu":"746","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Cronuts Schoko","variant":null,"plu":"863","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Datteln, frisch (O&G)","variant":null,"plu":"91","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Dill","variant":null,"plu":"128","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Dinkelvollkornbrötchen","variant":null,"plu":"905","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Double Chocolate Cube","variant":null,"plu":"955","source_ids":["user_confirmation"],"aliases":["Choc Cube"],"autofill":true},{"name":"Drachenfrucht/ Pitahaya","variant":null,"plu":"633","source_ids":["user_confirmation"],"aliases":["Pitahaya Stk"],"autofill":true},{"name":"Erdbeeren","variant":null,"plu":"70","source_ids":["user_confirmation"],"aliases":["Erdbeeren kg"],"autofill":true},{"name":"Fairtrade Avocado","variant":null,"plu":"640","source_ids":["user_confirmation"],"aliases":["Fairtr. Avocado"],"autofill":true},{"name":"Feldgurke","variant":null,"plu":"10","source_ids":["user_confirmation"],"aliases":["Gurken Feld lo."],"autofill":true},{"name":"Fladenbrot Somun mit Kümmel und Sesam","variant":null,"plu":"965","source_ids":["user_confirmation"],"aliases":["Brot Fladenb. S"],"autofill":true},{"name":"Geflügel Hot Dog BBQ","variant":null,"plu":"735","source_ids":["user_confirmation"],"aliases":["Geflügel HotDog"],"autofill":true},{"name":"Geflügel Laugendog","variant":null,"plu":"788","source_ids":["user_confirmation"],"aliases":["Gefl. Laugendog"],"autofill":true},{"name":"Geflügelrolle (Frikandel im Blätterteig)","variant":null,"plu":"724","source_ids":["user_confirmation"],"aliases":["Geflügelrolle"],"autofill":true},{"name":"Griech Spinatta","variant":null,"plu":"148","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Herz-Erdbeerkuchen","variant":null,"plu":"823","source_ids":["user_confirmation"],"aliases":["Herz Erdb. Kuch","Herz Erdbeeren Kuchen gezuckert"],"autofill":true},{"name":"Honigpomelo","variant":null,"plu":"54","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Honigpomelo rot","variant":null,"plu":"58","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Knusperstange Käsetwister","variant":null,"plu":"713","source_ids":["user_confirmation"],"aliases":["Knusper. Käse"],"autofill":true},{"name":"Kokosnuss","variant":null,"plu":"628","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Käseschnecke","variant":null,"plu":"721","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Körnerglück","variant":null,"plu":"803","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Körniges Sauerteigbrot mit Oblate","variant":null,"plu":"901","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Mandarinen kg","variant":null,"plu":"39","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Mandarinen mit Blatt","variant":null,"plu":"654","source_ids":["user_confirmation"],"aliases":["Mandarinnen mit Blatt"],"autofill":true},{"name":"Mango Premium","variant":null,"plu":"656","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Maronen-Walnuss-Brot","variant":null,"plu":"891","source_ids":["user_confirmation"],"aliases":["Brot Maron Waln"],"autofill":true},{"name":"Matcha-Krapfen","variant":null,"plu":"998","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Melonen weiß Premium","variant":null,"plu":"18","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Mini Calzone Ma","variant":null,"plu":"960","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Mini Mix sortiert","variant":null,"plu":"993","source_ids":["user_confirmation"],"aliases":["Mini Mix sort"],"autofill":true},{"name":"Mini Ovale Pros","variant":null,"plu":"973","source_ids":["user_confirmation"],"aliases":["Mini Ovale Prosciutto e Mascarpone"],"autofill":true},{"name":"Mirabellen","variant":null,"plu":"51","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Nektarinen in Tragetasche","variant":null,"plu":"36","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Nuss-Nougat-Croissant","variant":null,"plu":"928","source_ids":["user_confirmation"],"aliases":["Nu. Noug. Crois"],"autofill":true},{"name":"Nuss-Nougat-Krapfen","variant":null,"plu":"698","source_ids":["user_confirmation"],"aliases":["Nuss Noug. Krap"],"autofill":true},{"name":"Papaya","variant":null,"plu":"71","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Pepsi/Schwip Schwap sort. 0,5l","variant":null,"plu":"706","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Petersilie","variant":null,"plu":"151","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Pfeffer-Focaccia","variant":null,"plu":"843","source_ids":["user_confirmation"],"aliases":["Brot Pfeff. Foc"],"autofill":true},{"name":"Pizza Schnecke","variant":null,"plu":"976","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Pizza Snack Salami","variant":null,"plu":"816","source_ids":["user_confirmation"],"aliases":["Pizza Snack Sal"],"autofill":true},{"name":"Pop Dots gefüllt sort.","variant":null,"plu":"827","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Premium Pizza Schinken","variant":null,"plu":"969","source_ids":["user_confirmation"],"aliases":["Prem. Pizza Sch"],"autofill":true},{"name":"Rettertüte","variant":null,"plu":"925","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Rettich weiß","variant":null,"plu":"160","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Roggenkruste","variant":null,"plu":"745","source_ids":["user_confirmation"],"aliases":["Brot Roggenkru"],"autofill":true},{"name":"Romatomaten","variant":null,"plu":"98","source_ids":["user_confirmation"],"aliases":["Roma Tomate","Roma Tomaten"],"autofill":true},{"name":"Rustikales Wurzelbrot","variant":null,"plu":"868","source_ids":["user_confirmation"],"aliases":["Brot Wurzelbrot"],"autofill":true},{"name":"Salat Multicol","variant":null,"plu":"116","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Schinken-Käse-Croissant","variant":null,"plu":"941","source_ids":["user_confirmation"],"aliases":["Schi-Käse-Crois"],"autofill":true},{"name":"Schokodonut mit Schokostreusel","variant":null,"plu":"937","source_ids":["user_confirmation"],"aliases":["Schokodonut"],"autofill":true},{"name":"Schokolino","variant":null,"plu":"968","source_ids":["user_confirmation"],"aliases":["Schokolino (Aktion KW 01 2027)"],"autofill":true},{"name":"Schwäbische Laugenbrezel","variant":null,"plu":"512","source_ids":["user_confirmation"],"aliases":["Brezel Schwäb."],"autofill":true},{"name":"Simit Sesamring","variant":null,"plu":"694","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Speisekürbis Baby Bear","variant":null,"plu":"13","source_ids":["user_confirmation"],"aliases":["Speisekürbis o."],"autofill":true},{"name":"Spritzkuchen bunt","variant":null,"plu":"980","source_ids":["user_confirmation"],"aliases":["Spritzkuchen","Spritzkuchen sort."],"autofill":true},{"name":"Spritzkuchen mit weißer Glasur","variant":null,"plu":"929","source_ids":["user_confirmation"],"aliases":["Spritzkuch. w"],"autofill":true},{"name":"Tomaten Premium","variant":null,"plu":"81","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Trauben dunkel mit Kernen","variant":null,"plu":"35","source_ids":["user_confirmation"],"aliases":["TraubDunk mK kg"],"autofill":true},{"name":"Trauben hell, Kernlos A","variant":null,"plu":"37","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Trauben rot mit Kernen","variant":null,"plu":"36","source_ids":["user_confirmation"],"aliases":["Trauben rot"],"autofill":true},{"name":"Unser Bestes","variant":null,"plu":"997","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Walnuss-Honig-Brot","variant":null,"plu":"773","source_ids":["user_confirmation"],"aliases":["Brot Waln. Hon"],"autofill":true},{"name":"Wienerle Croissant","variant":null,"plu":"938","source_ids":["user_confirmation"],"aliases":["Wienerle Crois."],"autofill":true},{"name":"Wild Bread","variant":null,"plu":"867","source_ids":["user_confirmation"],"aliases":["Wild Bread mit Ruchmehl"],"autofill":true},{"name":"Zwetschgen im Korb","variant":null,"plu":"44","source_ids":["user_confirmation"],"aliases":["Zwetschgen Korb"],"autofill":true},{"name":"Auberginen","variant":null,"plu":"90","source_ids":["user_confirmation"],"aliases":["Aubergine"],"autofill":true},{"name":"Bio Auberginen","variant":null,"plu":"491","source_ids":[],"aliases":[],"autofill":true},{"name":"Bio Gurken","variant":null,"plu":"409","source_ids":["user_confirmation"],"aliases":["Bio Gurke","Gurken Bio"],"autofill":true},{"name":"Bio Ingwer","variant":null,"plu":"38","source_ids":["user_confirmation"],"aliases":["Bio Ingwer (lose)","Ingwer Bio"],"autofill":true},{"name":"Bio Knoblauch frisch","variant":null,"plu":"81","source_ids":[],"aliases":["Bio Knoblauch"],"autofill":true},{"name":"Bio Speisekürbis Butternut","variant":null,"plu":"67","source_ids":[],"aliases":["Bio Butternut","Bio Kürbis Butternut"],"autofill":true},{"name":"Bio Speisekürbis Hokkaido","variant":null,"plu":"27","source_ids":["user_confirmation"],"aliases":["Bio Hokkaido Kürbis","Kürbis Hok. Bio"],"autofill":true},{"name":"Bio Weißkohl","variant":null,"plu":"28","source_ids":[],"aliases":[],"autofill":true},{"name":"Bioland Ingwer","variant":null,"plu":"51","source_ids":[],"aliases":[],"autofill":true},{"name":"Bioland Möhren","variant":null,"plu":"64","source_ids":["user_confirmation"],"aliases":["Möhren Bioland"],"autofill":true},{"name":"Bioland Speisekürbis Butternut","variant":null,"plu":"72","source_ids":["user_confirmation"],"aliases":["Bioland Butternut","Bioland Kürbis Butternut","Bioland Speisekürbis, Butternut","Kürbis Buttern."],"autofill":true},{"name":"Bioland Speisekürbis Hokkaido","variant":null,"plu":"88","source_ids":["user_confirmation"],"aliases":["Bioland Hokkaido","Bioland Kürbis Hokkaido","Bioland Hokkaido (lose)","Kürbis Hok Biol"],"autofill":true},{"name":"Bioland Süßkartoffeln","variant":null,"plu":"89","source_ids":["user_confirmation"],"aliases":["Bioland Süßkartoffel","Kartoffeln Süß (Bioland)","Bioland Süßkartofffel"],"autofill":true},{"name":"Blumenkohl","variant":null,"plu":"200","source_ids":["user_confirmation"],"aliases":["Kohl Blumenkohl","Blumenkohl (lose)"],"autofill":true},{"name":"Cherrystrauchtomaten","variant":null,"plu":"99","source_ids":["user_confirmation"],"aliases":["Cherrystrauchtomaten (lose)","Tomate Cherrys."],"autofill":true},{"name":"Chinakohl","variant":null,"plu":"80","source_ids":["user_confirmation"],"aliases":["Chinakohl (lose)","Kohl China"],"autofill":true},{"name":"Eisbergsalat","variant":null,"plu":"101","source_ids":["user_confirmation"],"aliases":["Salat Eisberg"],"autofill":true},{"name":"Endiviensalat","variant":null,"plu":"102","source_ids":[],"aliases":[],"autofill":true},{"name":"Fenchel","variant":null,"plu":"83","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Fleischtomaten","variant":null,"plu":"96","source_ids":[],"aliases":[],"autofill":true},{"name":"Gurken","variant":null,"plu":"310","source_ids":["user_confirmation"],"aliases":["Gurke","Gurken (lose)"],"autofill":true},{"name":"Halloween-Kürbis","variant":null,"plu":"598","source_ids":["user_confirmation"],"aliases":["Kürbis Hall.Stk"],"autofill":true},{"name":"Knollensellerie","variant":null,"plu":"82","source_ids":["user_confirmation"],"aliases":["Knollensellerie (lose)","Sellerie Knolle"],"autofill":true},{"name":"Knollensellerie mit Grün","variant":null,"plu":"282","source_ids":[],"aliases":[],"autofill":true},{"name":"Kohlrabi","variant":null,"plu":"202","source_ids":["user_confirmation"],"aliases":["Kohlrabi (lose)"],"autofill":true},{"name":"Kopfsalat","variant":null,"plu":"105","source_ids":[],"aliases":[],"autofill":true},{"name":"Lauchzwiebeln","variant":null,"plu":"140","source_ids":["user_confirmation"],"aliases":["Lauchzwiebel"],"autofill":true},{"name":"Möhren mit Grün","variant":null,"plu":"210","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Paprika gelb","variant":null,"plu":"68","source_ids":[],"aliases":[],"autofill":true},{"name":"Paprika orange","variant":null,"plu":"69","source_ids":[],"aliases":[],"autofill":true},{"name":"Paprika rot","variant":null,"plu":"66","source_ids":["user_confirmation"],"aliases":["Paprika rot (lose)"],"autofill":true},{"name":"Porree","variant":null,"plu":"222","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Quitten","variant":null,"plu":"74","source_ids":["user_confirmation"],"aliases":["Quitte"],"autofill":true},{"name":"Radieschen","variant":null,"plu":"150","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Romana Salat","variant":null,"plu":"127","source_ids":["user_confirmation"],"aliases":["Salat Romana"],"autofill":true},{"name":"Rosatomaten","variant":null,"plu":"46","source_ids":["user_confirmation"],"aliases":["Tomaten Rosa","Rosa Tomate","Rosa Tomaten"],"autofill":true},{"name":"Rotkohl","variant":null,"plu":"86","source_ids":["user_confirmation"],"aliases":["Kohl Rot"],"autofill":true},{"name":"Speisekürbis Butternut","variant":null,"plu":"61","source_ids":[],"aliases":["Speisekürbis Butternuss","Kürbis Butternut"],"autofill":true},{"name":"Speisekürbis Mini Muskat","variant":null,"plu":"49","source_ids":["user_confirmation"],"aliases":["Speisekürbis Muskat Mini","Speisekürbis, Mini Muskat","Kürbis Musk. kg"],"autofill":true},{"name":"Speisekürbis Sombra","variant":null,"plu":"14","source_ids":["user_confirmation"],"aliases":["Kürbis Sombra","Kürbis Somb. kg"],"autofill":true},{"name":"Speisekürbis Spaghetti gelb","variant":null,"plu":"31","source_ids":["user_confirmation"],"aliases":["Speisekürbis Spaghetti"],"autofill":true},{"name":"Spitzkohl","variant":null,"plu":"87","source_ids":["user_confirmation"],"aliases":["Spitzkohl (lose)","Kohl Spitz"],"autofill":true},{"name":"Staudensellerie","variant":null,"plu":"283","source_ids":["user_confirmation"],"aliases":["Sellerie Staude"],"autofill":true},{"name":"Steckrüben","variant":null,"plu":"23","source_ids":["user_confirmation"],"aliases":["Trauben rot"],"autofill":true},{"name":"Strauchtomaten","variant":null,"plu":"97","source_ids":["user_confirmation"],"aliases":["Strauchtomaten (lose)","Tomaten Strauch"],"autofill":true},{"name":"Süßkartoffeln","variant":null,"plu":"25","source_ids":["user_confirmation"],"aliases":["Süßkartoffeln lose","Süßkartoffeln (lose)","Kartoffeln Süß"],"autofill":true},{"name":"Weißkohl","variant":null,"plu":"84","source_ids":["user_confirmation"],"aliases":["Kohl Weiß"],"autofill":true},{"name":"Wirsing","variant":null,"plu":"85","source_ids":["user_confirmation"],"aliases":["Wirsing Kohl"],"autofill":true},{"name":"Zucchini","variant":null,"plu":"93","source_ids":["user_confirmation"],"aliases":[],"autofill":true},{"name":"Zwiebeln weiß süß","variant":null,"plu":"95","source_ids":["user_confirmation"],"aliases":["Zwiebeln weiß süß (lose)","Zwiebeln weiß"],"autofill":true},{"name":"Flammkuchen mit Rohschinken und Zwiebeln (Aktion KW 36)","variant":null,"plu":"903","source_ids":["user_confirmation"],"aliases":["Flammkuchen","Flamkuchen","Flammkuchen mit Rohschinken und Zwiebeln"],"autofill":true},{"name":"Mandelflip","variant":null,"plu":"952","source_ids":["user_confirmation"],"aliases":["Mandel Flip"],"autofill":true},{"name":"Croustille","variant":null,"plu":"880","source_ids":["user_confirmation"],"aliases":["Crosti"],"autofill":true},{"name":"Rustico Hell","variant":null,"plu":"961","source_ids":["user_confirmation"],"aliases":["Rusti"],"autofill":true},{"variant":null,"source_ids":["user_confirmation"],"autofill":true,"name":"Marguerite hell mit Körnern","plu":"732","aliases":[]},{"name":"Vollkornbrötchen","variant":null,"plu":"717","source_ids":[],"aliases":[],"autofill":true},{"name":"Nusshappen","variant":null,"plu":"681","source_ids":["user_confirmation"],"aliases":["Nusshapen"],"autofill":true},{"name":"Hefe Erdbeer-Topfen-Stange","variant":null,"plu":"826","source_ids":[],"aliases":[],"autofill":true},{"name":"Schokoladenkrapfen","variant":null,"plu":"815","source_ids":[],"aliases":[],"autofill":true},{"name":"Großer Zwirbel","variant":null,"plu":"979","source_ids":[],"aliases":[],"autofill":true},{"name":"Pizza Donut Margherita","variant":null,"plu":"896","source_ids":[],"aliases":[],"autofill":true}]};
  // The installed loader remains in Userscripts. The trusted repository supplies
  // a versioned runtime with integrity verification; no site file is overwritten.
  if (root.__helperPluBooting) return;
  root.__helperPluBooting = true;
  (async () => {
    const gm = typeof GM !== "undefined" ? GM : null;
    const cacheKey = "helper-plu.catalog.v1", runtimeKey = "helper-plu.runtime.v1";
    const readCache = async () => gm?.getValue ? gm.getValue(cacheKey, null) : null;
    const saveCache = async (data) => { if (gm?.setValue) await gm.setValue(cacheKey, data); };
    const transport = {
      gmRequest: typeof gm?.xmlHttpRequest === "function" ? options => gm.xmlHttpRequest(options) : null,
      fetcher: typeof root.fetch === "function" ? (url,options) => root.fetch(url,options) : null,
    };
    const io={readCache,saveCache,transport,download:()=>api.downloadCatalog(transport)};
    let engine=api;
    const bounded=async (fn,ms=1200)=>{
      let timer;
      try{return await Promise.race([Promise.resolve().then(fn),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("Speicher-Zeitlimit")),ms);})]);}
      finally{clearTimeout(timer);}
    };
    async function prepareRuntime(version) {
      const envelope=await api.downloadRuntime(transport,4000,version,root.crypto);
      return {envelope,engine:await api.compileRuntime(envelope,version,root.crypto)};
    }
    const saveRuntime=async envelope=>{
      if(!gm?.setValue) return false;
      try {await bounded(()=>gm.setValue(runtimeKey,envelope));return true;}catch{return false;}
    };
    // Only the extension's private last known good runtime is considered offline.
    if(gm?.getValue) {
      try {
        const cached=await bounded(()=>gm.getValue(runtimeKey,null));
        if(cached && api.compareVersion(cached.version,engine.VERSION)>0) {
          engine=await api.compileRuntime(cached,cached.version,root.crypto);
        }
      } catch { /* use the installed runtime */ }
    }
    function mountWith(target,release,updateStatus) {
      return target.mount(root.document,{...release,updateStatus},manualCheck);
    }
    async function manualCheck(current) {
      const result=await engine.checkCatalogUpdate(current,io);
      if(api.compareVersion(result.release.scriptVersion,engine.VERSION)<=0) return result;
      let next;
      try {next=await prepareRuntime(result.release.scriptVersion);}
      catch(error){return {...result,updateStatus:result.updateStatus+" · Installation fehlgeschlagen: "+api.updateError(error)};}
      const oldEngine=engine, oldHandle=root.__localPluHelper;
      if(!oldHandle || oldHandle.version!==oldEngine.VERSION) return result;
      const nextState=api.installedStatus(result);
      try {
        oldHandle.destroy();
        engine=next.engine;
        root.__localPluHelper=mountWith(engine,result.release,nextState);
      } catch (error) {
        try {root.__localPluHelper?.destroy?.();}catch{}
        root.document.getElementById("local-easyplu-helper")?.remove();
        engine=oldEngine;
        root.__localPluHelper=mountWith(engine,result.release,"Update abgebrochen · bisherige Version wiederhergestellt");
        return result;
      }
      const cached=await saveRuntime(next.envelope);
      if(!cached) root.__localPluHelper?.setUpdateStatus?.(nextState+" · nur diese Sitzung gespeichert");
      return result;
    }
    let initialRelease=fallback, initialStatus="Lokale PLU-Liste", nextEnvelope=null;
    try {
      const result=await engine.checkCatalogUpdate({...fallback,scriptVersion:engine.VERSION},io);
      initialRelease=result.release; initialStatus=result.updateStatus;
      if(api.compareVersion(initialRelease.scriptVersion,engine.VERSION)>0) {
        try {
          const next=await prepareRuntime(initialRelease.scriptVersion);
          engine=next.engine;nextEnvelope=next.envelope;
          initialStatus=api.installedStatus(result);
        }catch(error){initialStatus=result.updateStatus+" · Installation fehlgeschlagen: "+api.updateError(error);}
      }
    } catch { /* use installed catalog */ }
    if(typeof root.__localPluHelper?.destroy==="function")root.__localPluHelper.destroy();
    try {root.__localPluHelper=mountWith(engine,initialRelease,initialStatus);}
    catch(error) {
      root.document.getElementById("local-easyplu-helper")?.remove();
      engine=api;nextEnvelope=null;
      root.__localPluHelper=mountWith(engine,initialRelease,"Lokale Version wiederhergestellt");
    }
    if(nextEnvelope && !await saveRuntime(nextEnvelope))root.__localPluHelper?.setUpdateStatus?.(initialStatus+" · nur diese Sitzung gespeichert");
  })().catch(console.error).finally(() => { root.__helperPluBooting = false; });
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const VERSION = "1.6.18";
  // One pace per entry, with smaller variations between successive keys.
  function createEntryTiming(random = Math.random) {
    const vary = (center, spread) => center + Math.floor(random() * (2 * spread + 1)) - spread;
    const baseMs = vary(320, 80);
    return {
      articleMs: vary(1200, 300),
      digitMs: () => vary(baseMs, 40),
      confirmMs: vary(650, 150),
    };
  }
  const CATALOG_REVISION = "github-catalog-1";
  // Local UI lock, not server-side authentication.
  async function checkDeveloperPin(pin, cryptoProvider) {
    if(typeof pin !== "string" || !/^\d{4}$/.test(pin)) return false;
    const digest=await cryptoProvider.subtle.digest("SHA-256",new TextEncoder().encode("helper-plu.dev.v1:"+pin));
    const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("");
    return hash==="9cd886d79a487fcaa378a288b35214bd41abd4c3b62cc18cdeaa743da1c1da62";
  }
  function compareVersion(a, b) {
    const valid = /^(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})$/;
    if (typeof a !== "string" || typeof b !== "string" || !valid.test(a) || !valid.test(b)) throw new Error("Ungültige Versionsnummer");
    const x = a.split(".").map(Number), y = b.split(".").map(Number);
    for (let i=0;i<3;i++) if (x[i]!==y[i]) return x[i]-y[i];
    return 0;
  }
  function validateRelease(input) {
    if (typeof input === "string") {
      if (input.length > 2000000) throw new Error("Katalog zu groß");
      input = JSON.parse(input);
    }
    const fail = () => { throw new Error("Ungültiger Remote-Katalog"); };
    if (!input || input.schema !== 1 || !Number.isSafeInteger(input.catalogVersion) || input.catalogVersion < 1 ||
        !Array.isArray(input.codes) || input.codes.length < 1 || input.codes.length > 10000 ||
        !Array.isArray(input.catalog) || input.catalog.length < 1 || input.catalog.length > 10000) fail();
    compareVersion(input.scriptVersion, VERSION);
    const validStr = (v, max=200) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
    const validCode = (v) => typeof v === "string" && /^\d{1,12}$/.test(v);
    if (!input.codes.every(validCode)) fail();
    const codes = validateCodes(input.codes), allowed = new Set(codes);
    const catalog = input.catalog.map(r => {
      if (!r || !validStr(r.name) || !allowed.has(r.plu) || typeof r.autofill !== "boolean" ||
          !(r.variant === null || validStr(r.variant)) || !Array.isArray(r.aliases) || r.aliases.length > 30 ||
          !r.aliases.every(v=>validStr(v))) fail();
      return {name:r.name, variant:r.variant, plu:r.plu, aliases:r.aliases.slice(), autofill:r.autofill,
              source_ids:Array.isArray(r.source_ids) && r.source_ids.includes("user_confirmation") ? ["user_confirmation"] : []};
    });
    return {schema:1, catalogVersion:input.catalogVersion, scriptVersion:input.scriptVersion,codes,catalog};
  }
  // Userscripts versions differ in whether the body arrives as responseText or response,
  // and whether the request returns a Promise, callbacks, or both.
  function responsePayload(response) {
    if (!response || Number(response.status)!==200) throw new Error("HTTP " + (response?.status ?? "unbekannt"));
    const body = response.responseText || response.response;
    if (typeof body !== "string" && (!body || typeof body !== "object")) throw new Error("Leere Antwort");
    return body;
  }
  function decodeRepositoryJson(payload) {
    let data = typeof payload === "string" ? JSON.parse(payload) : payload;
    if (data?.encoding === "base64" && typeof data.content === "string") {
      const encoded = data.content.replace(/\s/g, "");
      if(encoded.length > 2700000) throw new Error("Katalog zu groß");
      const bytes = Uint8Array.from(atob(encoded), c=>c.charCodeAt(0));
      data = JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
    }
    return data;
  }
  function parseCatalogPayload(payload) {return validateRelease(decodeRepositoryJson(payload));}
  function describeUpdateError(error) {
    const message = typeof error === "string" ? error : error?.message || error?.error || error?.name || "Unbekannter Fehler";
    return String(message).replace(/\s+/g," ").slice(0,200);
  }
  // Catalog and script versions advance independently. Never roll back either.
  function mergeRelease(a,b) {
    const catalog=b.catalogVersion>a.catalogVersion ? b : a;
    const scriptVersion=compareVersion(b.scriptVersion,a.scriptVersion)>0 ? b.scriptVersion : a.scriptVersion;
    return {...catalog,scriptVersion};
  }
  async function downloadCatalog(transport,timeout=3000,legacyDownload=null) {
    // A cached HTTP 200 on Raw must not suppress the API check.
    const read=endpoint=>downloadRepoJson(transport,"catalog.json",parseCatalogPayload,timeout,endpoint);
    const replies=await Promise.allSettled([
      legacyDownload ? Promise.resolve().then(legacyDownload).then(validateRelease) : read("Raw"),
      read("API")
    ]);
    const valid=replies.filter(r=>r.status==="fulfilled").map(r=>r.value);
    if(!valid.length) throw new Error(replies.map(r=>describeUpdateError(r.reason)).join(" | "));
    const release=valid.reduce(mergeRelease);
    const split=valid.some(r=>r.scriptVersion!==release.scriptVersion || r.catalogVersion!==release.catalogVersion);
    let sourceNote=split ? "Quellen abweichend" : "";
    if(valid.length===1) sourceNote=replies[0].status==="rejected" ? "nur API" : legacyDownload ? "nur eine Quelle" : "nur Raw";
    return {...release,sourceNote};
  }
  async function downloadRuntime(transport,timeout=4000,expectedVersion,cryptoProvider) {
    const parse=async payload=>{
      const envelope=decodeRepositoryJson(payload);
      if(expectedVersion) await verifyRuntime(envelope,expectedVersion,cryptoProvider);
      return envelope;
    };
    // Check the requested version and digest before accepting a transport.
    try {return await downloadRepoJson(transport,"runtime.json",parse,timeout,"Raw");}
    catch(rawError) {
      try {return await downloadRepoJson(transport,"runtime.json",parse,timeout,"API");}
      catch(apiError) {throw new Error(describeUpdateError(rawError)+" | "+describeUpdateError(apiError));}
    }
  }
  async function downloadRepoJson({gmRequest,fetcher}, file, parser, timeout, name) {
    if(file!=="catalog.json" && file!=="runtime.json")throw new Error("Unbekannte Update-Datei");
    const tick=Date.now();
    const raw="https://raw.githubusercontent.com/waahkeg/Helper_PLU/main/"+file+"?_="+tick;
    const api="https://api.github.com/repos/waahkeg/Helper_PLU/contents/"+file+"?ref=main&_="+tick;
    const failures=[];
    const gm = url => new Promise((resolve,reject) => {
      let timer, request, settled=false;
      const finish = (error,response) => {
        if(settled) return;
        settled=true;clearTimeout(timer);
        if(error) {reject(error);return;}
        try {resolve(parser(responsePayload(response)));}catch(e){reject(e);}
      };
      timer=setTimeout(()=>{finish(new Error("GM-Zeitlimit"));try{request?.abort?.();}catch{}},timeout);
      try {
        request=gmRequest({url,method:"GET",timeout,responseType:"text",anonymous:true,
          onload:response=>finish(null,response),
          onerror:error=>finish(new Error("GM-Netzwerk: "+describeUpdateError(error))),
          ontimeout:()=>finish(new Error("GM-Zeitlimit")),
          onabort:()=>finish(new Error("GM-Abbruch"))});
        if(typeof request?.then==="function") request.then(response=>finish(null,response),error=>finish(error||new Error("GM-Anfrage fehlgeschlagen")));
      } catch(error){finish(error);}
    });
    const direct = async url => {
      const controller=typeof AbortController==="function"?new AbortController():null;
      let timer;
      try {
        return await Promise.race([
          (async()=>{const res=await fetcher(url,{credentials:"omit",cache:"no-store",signal:controller?.signal});
            if(!res.ok) throw new Error("HTTP "+res.status);
            return parser(await res.text());})(),
          new Promise((_,reject)=>{timer=setTimeout(()=>{reject(new Error("Fetch-Zeitlimit"));controller?.abort();},timeout);})
        ]);
      } finally {clearTimeout(timer);}
    };
    const url=name==="API"?api:raw;
    const attempts=[];
    const tracked=(label,fn)=>Promise.resolve().then(()=>fn(url)).catch(error=>{failures.push(label+": "+describeUpdateError(error));throw error;});
    if(typeof gmRequest==="function") attempts.push(tracked(name+"/Userscripts",gm));
    if(typeof fetcher==="function") attempts.push(tracked(name+"/Safari",direct));
    if(!attempts.length) throw new Error("Kein Netzwerkzugriff verfügbar");
    try { return await Promise.any(attempts); }
    catch {throw new Error(failures.join(" | ") || "GitHub-Abruf fehlgeschlagen");}
  }
  // SHA-256 guards against corrupted or mismatched release packages. Authenticity
  // relies on HTTPS and the owner's control of the fixed GitHub repository.
  async function verifyRuntime(envelope,expectedVersion,cryptoProvider) {
    if(!envelope || envelope.schema!==1 || envelope.version!==expectedVersion ||
       typeof envelope.source!=="string" || envelope.source.length<100 || envelope.source.length>1500000 ||
       typeof envelope.sha256!=="string" || !/^[a-f0-9]{64}$/.test(envelope.sha256))throw new Error("Ungültiges Update-Paket");
    compareVersion(envelope.version,VERSION);
    const digest=await cryptoProvider.subtle.digest("SHA-256",new TextEncoder().encode(envelope.source));
    const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("");
    if(hash!==envelope.sha256)throw new Error("Prüfsumme stimmt nicht");
  }
  async function compileRuntime(envelope,expectedVersion,cryptoProvider,compiler=Function) {
    await verifyRuntime(envelope,expectedVersion,cryptoProvider);
    const module={exports:{}};
    // Runs only if the installed userscript's execution context permits compilation.
    // No CSP bypass, no DOM script injection, no newly granted extension permissions.
    try {compiler("module","exports",envelope.source)(module,module.exports);}
    catch(error){throw new Error("Safari konnte das Update nicht ausführen: "+describeUpdateError(error));}
    const next=module.exports;
    if(next?.VERSION!==expectedVersion || typeof next.mount!=="function" || typeof next.checkCatalogUpdate!=="function")throw new Error("Inkompatible neue Skriptversion");
    return next;
  }
  function installedStatus(result) {
    return "Aktiv v"+result.release.scriptVersion+" · "+result.remoteStatus+" · automatisch aktualisiert · PLU-Liste "+result.release.catalogVersion;
  }
  async function checkCatalogUpdate(fallback, io, timeoutMs=7500) {
    const bounded = async (operation, ms) => {
      let timer;
      try { return await Promise.race([Promise.resolve().then(operation), new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("Zeitlimit")),ms);})]); }
      finally { clearTimeout(timer); }
    };
    let release=validateRelease(fallback), state="GitHub nicht erreichbar", online=false, errorDetail="";
    try {
      const cached=validateRelease(await bounded(io.readCache,500));
      release=mergeRelease(release,cached);
    } catch {}
    try {
      // A cached runtime may still run inside the original 1.6.1/2 loader.
      // Its download() returns the first successful result. Check the API too.
      const legacy=!io.transport && typeof window!=="undefined" && typeof window.fetch==="function";
      const download=legacy ? ()=>downloadCatalog({fetcher:window.fetch.bind(window)},3000,io.download) : io.download;
      const payload=await bounded(download,timeoutMs);
      const remote=validateRelease(payload);
      const older = remote.catalogVersion < release.catalogVersion || compareVersion(remote.scriptVersion,release.scriptVersion)<0;
      release=mergeRelease(release,remote);
      state="GitHub v"+remote.scriptVersion+(payload.sourceNote?" ("+payload.sourceNote+")":"")+(older?" · ältere Version geliefert":"");
      online=true;
      try { await bounded(()=>io.saveCache(release),500); } catch {}
    } catch(error) {errorDetail=describeUpdateError(error);state += " · Abruf fehlgeschlagen: "+errorDetail;}
    const codeUpdate=compareVersion(release.scriptVersion,VERSION)>0;
    return {release,online,codeUpdate,errorDetail,remoteStatus:state,updateStatus:"Aktiv v"+VERSION+" · "+state+" · PLU-Liste "+release.catalogVersion+(codeUpdate?" · Skript "+release.scriptVersion+" verfügbar":"")};
  }

  const keypadApi = (function () { const module = { exports: {} };
"use strict";

// Shared by Node tests and the inlined browser helper. No site credentials,
// private framework state or network requests are used here.
const CONTROL_SELECTOR = 'button,[role="button"],input[type="button"]';
const CANDIDATE_SELECTOR = `${CONTROL_SELECTOR},div,span,p`;
const DIGITS = "0123456789";

function attribute(element, name) {
  return typeof element?.getAttribute === "function" ? element.getAttribute(name) ?? null : null;
}

function isVisible(element) {
  if (!element || element.hidden || attribute(element, "hidden") !== null) return false;
  if (typeof element.getClientRects === "function" && !element.getClientRects().length) return false;
  const view = element.ownerDocument?.defaultView;
  if (typeof view?.getComputedStyle === "function") {
    const style = view.getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden" ||
        style.visibility === "collapse" || style.opacity === "0") return false;
  }
  return true;
}

function contains(container, element) {
  if (container === element) return true;
  if (typeof container?.contains === "function") return container.contains(element);
  for (let current = element?.parentElement; current; current = current.parentElement) {
    if (current === container) return true;
  }
  return false;
}

function isControl(element) {
  return element?.tagName === "BUTTON" || attribute(element, "role") === "button" ||
    (element?.tagName === "INPUT" && String(element.type).toLowerCase() === "button");
}

function logicalControl(element, container) {
  let control = null;
  if (isControl(element)) control = element;
  else if (typeof element?.closest === "function") control = element.closest(CONTROL_SELECTOR);
  if (control && contains(container, control)) return control;
  // The site may draw a keypad with plain DIVs containing SPAN/P labels.
  // Clicking the visible leaf label bubbles to its DIV's click handler, while
  // excluding non-leaf containers avoids treating row text as another key.
  if (["DIV", "SPAN", "P"].includes(element?.tagName) &&
      ![...(element.children || [])].some((child) => isVisible(child))) return element;
  return null;
}

function keyLabel(element) {
  const text = element.tagName === "INPUT" ? element.value :
    (element.innerText ?? element.textContent ?? "");
  const label = String(text || attribute(element, "aria-label") || "").trim();
  return /^[0-9]$/.test(label) || label.toUpperCase() === "C" ? label.toUpperCase() : null;
}

function inspectKeypad(container) {
  if (!container || typeof container.querySelectorAll !== "function") {
    throw new Error("Keine Zifferntastatur ausgewählt.");
  }
  const digits = {};
  let clear = null;
  const seen = new Set();
  for (const element of [container, ...container.querySelectorAll(CANDIDATE_SELECTOR)]) {
    const control = logicalControl(element, container);
    if (!control || seen.has(control) || !isVisible(control)) continue;
    seen.add(control);
    const label = keyLabel(control);
    if (label === null) continue; // Ignore 00, comma, PLU/EAN, receipts, etc.
    if (label === "C") {
      if (clear && clear !== control) throw new Error("Die Löschtaste C ist mehrdeutig. Bitte die Tastatur genauer auswählen.");
      clear = control;
    } else {
      if (digits[label] && digits[label] !== control) {
        throw new Error(`Ziffer ${label} ist mehrdeutig. Bitte nur eine Zifferntastatur auswählen.`);
      }
      digits[label] = control;
    }
  }
  const missing = [...DIGITS].filter((digit) => !digits[digit]);
  if (missing.length) {
    throw new Error(`Keine vollständige Zifferntastatur erkannt. Fehlende Ziffern: ${missing.join(", ")}.`);
  }
  return { digits, clear };
}

function findKeypad(start) {
  if (!start) throw new Error("Bitte zuerst eine Ziffer der Bildschirmtastatur auswählen.");
  let lastError = null;
  for (let container = start; container; container = container.parentElement) {
    // Do not assemble unrelated numeric controls from the entire page.
    if (container.tagName === "BODY" || container.tagName === "HTML") break;
    try { return { container, ...inspectKeypad(container) }; }
    catch (error) { lastError = error; }
  }
  throw new Error(`Keine eindeutige Zifferntastatur im gewählten Bereich gefunden.${lastError ? ` ${lastError.message}` : ""}`);
}

function requireEnabled(control, label) {
  if (!control || !isVisible(control) || typeof control.click !== "function") {
    throw new Error(`Taste ${label} ist nicht sichtbar oder nicht anklickbar.`);
  }
  for (let element = control; element; element = element.parentElement) {
    if (element.disabled || attribute(element, "disabled") !== null || element.inert ||
        String(attribute(element, "aria-disabled")).toLowerCase() === "true") {
      throw new Error(`Taste ${label} ist gesperrt (disabled).`);
    }
  }
  // A numeric button must not submit an enclosing form as a side effect.
  if (control.form && String(control.type).toLowerCase() === "submit") {
    throw new Error(`Taste ${label} ist ein Submit-Button und wird nicht angeklickt.`);
  }
}

async function pressKeypad(plu, options) {
  if (typeof plu !== "string" || !/^[0-9]+$/.test(plu)) {
    throw new Error("Die PLU muss eine nicht leere Zeichenfolge aus Ziffern sein.");
  }
  if (!options || typeof options.getContainer !== "function" ||
      typeof options.getDisplay !== "function" || typeof options.isCurrent !== "function") {
    throw new Error("Für die Tastatureingabe fehlen Container-, Anzeige- oder Artikelprüfung.");
  }
  const nextDelayMs = options.nextDelayMs ?? (() => options.delayMs ?? 80);
  const settleTimeoutMs = options.settleTimeoutMs ?? 600;
  const pollIntervalMs = options.pollIntervalMs ?? 40;
  if (typeof nextDelayMs !== "function" ||
      typeof settleTimeoutMs !== "number" || !Number.isFinite(settleTimeoutMs) || settleTimeoutMs < 0 ||
      typeof pollIntervalMs !== "number" || !Number.isFinite(pollIntervalMs) || pollIntervalMs <= 0 ||
      (options.wait !== undefined && typeof options.wait !== "function")) {
    throw new Error("Wartezeiten müssen endlich und nicht negativ sein, das Prüfintervall positiv; wait muss eine Funktion sein.");
  }
  const wait = options.wait || ((milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds)));
  const assertCurrent = () => {
    if (!options.isCurrent()) throw new Error("Artikel oder Eingabeziel hat gewechselt; Eingabe abgebrochen.");
  };
  const readDisplay = () => {
    const value = options.getDisplay();
    if (value !== null && (typeof value !== "string" || !/^[0-9]*$/.test(value))) {
      throw new Error("Die Zahlenanzeige ist ungültig; erwartet wird eine reine Ziffernfolge oder null.");
    }
    return value;
  };
  const readPad = () => inspectKeypad(options.getContainer());
  const press = async (label) => {
    const delayMs = nextDelayMs();
    if (!Number.isFinite(delayMs) || delayMs < 0) throw new Error("Ungültige Wartezeit für die Taste.");
    const resolve = () => {
      const pad = readPad();
      const control = label === "C" ? pad.clear : pad.digits[label];
      if (!control || !isVisible(control)) throw new Error(`Taste ${label} wurde während der Eingabe nicht gefunden.`);
      return control;
    };
    const initialControl = resolve();
    requireEnabled(initialControl, label);
    assertCurrent();
    const view = initialControl.ownerDocument?.defaultView;
    if (typeof initialControl.dispatchEvent === "function" && typeof view?.MouseEvent === "function") {
      // A bare click omits pointer/mouse handlers used by on-screen keypads.
      const phases = typeof view.PointerEvent === "function" ?
        ["pointerdown", "mousedown", "pointerup", "mouseup", "click"] :
        ["mousedown", "mouseup", "click"];
      for (const type of phases) {
        assertCurrent();
        const control = resolve();
        const rect = control.getBoundingClientRect?.();
        const down = type.endsWith("down");
        const EventClass = type.startsWith("pointer") ? view.PointerEvent : view.MouseEvent;
        const init = {
          bubbles: true, cancelable: true, composed: true, view,
          button: 0, buttons: down ? 1 : 0, detail: type.startsWith("pointer") ? 0 : 1,
          clientX: rect ? rect.left + rect.width / 2 : 0,
          clientY: rect ? rect.top + rect.height / 2 : 0,
        };
        if (type.startsWith("pointer")) Object.assign(init, { pointerId: 1, pointerType: "mouse", isPrimary: true });
        control.dispatchEvent(new EventClass(type, init));
      }
    } else {
      initialControl.click();
    }
    await wait(delayMs);
    assertCurrent();
  };
  const verifyDisplay = (expected, label) => {
    const value = readDisplay();
    if (value !== null && value !== expected) {
      throw new Error(`Abweichende Zahlenanzeige nach ${label}: erwartet ${JSON.stringify(expected)}, gelesen ${JSON.stringify(value)}.`);
    }
    return value;
  };
  const waitForDisplay = async (expected, previous, label) => {
    let waited = 0;
    for (;;) {
      assertCurrent();
      const value = readDisplay();
      if (value === null || value === expected) return value;
      if (value !== previous || waited >= settleTimeoutMs) {
        throw new Error(`Abweichende Zahlenanzeige nach ${label}: erwartet ${JSON.stringify(expected)}, gelesen ${JSON.stringify(value)}.`);
      }
      const interval = Math.min(pollIntervalMs, settleTimeoutMs - waited);
      await wait(interval);
      waited += interval;
    }
  };

  assertCurrent();
  const initial = readDisplay();
  if (initial !== null && initial !== "" && options.clearExisting !== true) return false;
  const initialPad = readPad();
  // Validate every required key before the first effect, including before C.
  for (const digit of new Set(plu)) requireEnabled(initialPad.digits[digit], digit);
  const shouldClear = initial !== null && initial !== "" && options.clearExisting === true;
  if (shouldClear) requireEnabled(initialPad.clear, "C");

  if (shouldClear) {
    assertCurrent();
    await press("C");
    await waitForDisplay("", initial, "Löschen mit C");
    if (readDisplay() !== "") throw new Error("Die Zahlenanzeige wurde durch C nicht nachweislich geleert. Eingabe abgebrochen.");
  }

  let expected = "";
  for (const digit of plu) {
    assertCurrent();
    verifyDisplay(expected, "der vorherigen Eingabe");
    const previous = expected;
    // Resolve controls again for every phase: a render can replace their nodes.
    await press(digit);
    expected += digit;
    await waitForDisplay(expected, previous, `Taste ${digit}`);
    options.onDigit?.(expected.length);
  }
  return true;
}

module.exports = { inspectKeypad, findKeypad, pressKeypad, isVisible };

return module.exports; })();
  const learningApi = (function () { const module = { exports: {} };
"use strict";

// Only explicit user-provided records or currently rendered learning content.
// No requests, form values, framework state, or private response data are read.
const BLOCKED_PATH = /testmodus|test-mode|quiz|exam|one-of-four/i;
const HEADINGS = "h2,h3,h4,strong";
const OMITTED_TAGS = new Set([
  "INPUT", "TEXTAREA", "SELECT", "OPTION", "SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT",
]);
const HELPER_ID = "local-easyplu-helper";

function cleanText(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function normalizeCode(value, label) {
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) return String(value);
  if (typeof value === "string" && /^[0-9]+$/.test(value) && !/\s/.test(value)) return value;
  throw new Error(`${label}: plu muss eine Ziffernfolge oder eine sichere nicht negative Ganzzahl sein.`);
}

function normalizeRecords(records, source) {
  const result = [];
  const names = new Map();
  const seen = new Set();
  for (let index = 0; index < records.length; index += 1) {
    const item = records[index];
    const label = `Artikeleintrag ${index + 1}`;
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`${label}: erwartet wird ein Produktobjekt mit name und plu; eine reine Nummernliste ist kein Artikelkatalog.`);
    }
    if (typeof item.name !== "string" || !cleanText(item.name)) {
      throw new Error(`${label}: name muss ein nicht leerer Produktname sein.`);
    }
    const name = cleanText(item.name);
    const plu = normalizeCode(item.plu, label);
    let variant = null;
    if (item.variant !== undefined && item.variant !== null) {
      if (typeof item.variant !== "string" || !cleanText(item.variant)) {
        throw new Error(`${label}: variant muss null oder ein nicht leerer Text sein.`);
      }
      variant = cleanText(item.variant);
    }
    if (item.notes !== undefined && (!Array.isArray(item.notes) ||
        !item.notes.every((note) => typeof note === "string"))) {
      throw new Error(`${label}: notes muss eine Liste von Texten sein.`);
    }
    const nameKey = name.toLocaleLowerCase("de-DE");
    if (names.has(nameKey) && names.get(nameKey) !== plu) {
      throw new Error(`Mehrdeutige PLU für „${name}“: ${names.get(nameKey)} und ${plu}. Bitte die Zuordnung in der Lernansicht oder im Import korrigieren.`);
    }
    names.set(nameKey, plu);
    // A repeated displayed/imported pair is one product, even if optional notes
    // or variant spelling differ. No arbitrary choice of a code is made.
    const key = `${nameKey}\u0000${plu}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ name, plu, variant, source_ids: [source], notes: [...(item.notes || [])] });
  }
  return result;
}

function parseLearningRecords(data) {
  const records = Array.isArray(data) ? data :
    data && typeof data === "object" && Array.isArray(data.records) ? data.records : null;
  if (!records) throw new Error("Der Import muss eine JSON-Liste von Produkten mit name/plu oder ein Objekt mit records enthalten.");
  return normalizeRecords(records, "user_import");
}

function attribute(element, name) {
  return typeof element?.getAttribute === "function" ? element.getAttribute(name) ?? null : null;
}

function parentOf(element) {
  if (element?.parentElement) return element.parentElement;
  const tree = typeof element?.getRootNode === "function" ? element.getRootNode() : null;
  return tree?.host || element?.host || null;
}

function belongsToHelper(element) {
  for (let current = element; current; current = parentOf(current)) {
    if (current.id === HELPER_ID || attribute(current, "id") === HELPER_ID) return true;
  }
  return false;
}

function visible(element) {
  if (!element || belongsToHelper(element) || OMITTED_TAGS.has(element.tagName)) return false;
  const document = element.ownerDocument || (element.nodeType === 9 ? element : null);
  const view = document?.defaultView;
  for (let current = element; current; current = parentOf(current)) {
    if (current.hidden || attribute(current, "hidden") !== null ||
        String(attribute(current, "aria-hidden")).toLowerCase() === "true") return false;
    if (typeof view?.getComputedStyle === "function" && current.nodeType !== 11) {
      const style = view.getComputedStyle(current);
      if (style.display === "none" || style.visibility === "hidden" ||
          style.visibility === "collapse" || style.opacity === "0" ||
          style.contentVisibility === "hidden") return false;
    }
  }
  return typeof element.getClientRects !== "function" || element.getClientRects().length > 0;
}

function visibleText(element) {
  if (!visible(element)) return "";
  const nodes = element.childNodes;
  if (nodes && nodes.length) {
    const parts = [];
    for (const node of nodes) {
      if (node.nodeType === 3) parts.push(node.nodeValue ?? node.textContent ?? "");
      else if (node.nodeType === 1 || node.tagName) parts.push(visibleText(node));
    }
    return cleanText(parts.join(" "));
  }
  // A leaf has no hidden descendants; this also permits small DOM test doubles.
  return cleanText(element.innerText ?? element.textContent ?? "");
}

function query(root, selector) {
  return typeof root?.querySelectorAll === "function" ? [...root.querySelectorAll(selector)] : [];
}

function tag(element) { return String(element?.tagName || "").toUpperCase(); }

function cells(row) {
  return [...(row.children || [])].filter((child) => ["TD", "TH"].includes(tag(child)));
}

function explicitCodes(text) {
  const matches = [];
  // Bare PLU needs a colon. A qualified label has to name the PLU number/code.
  // A decimal, EAN label, price or an unlabelled number cannot become a PLU.
  const pattern = /\bPLU(?:\s*:\s*|\s*[-–]?\s*(?:Nr\.?|Nummer|Code)\s*:?\s*)([0-9]+)(?![0-9A-Za-z.,])/gi;
  for (const match of text.matchAll(pattern)) {
    const after = text.slice(match.index + match[0].length);
    if (/^\s*(?:€|EUR\b|Euro\b|\/\s*(?:kg|g|St))/i.test(after)) continue;
    matches.push(match[1]);
  }
  return matches;
}

function productHeading(element) {
  // A bold fragment inside a heading is not a second product name.
  for (let parent = parentOf(element); parent; parent = parentOf(parent)) {
    if (["H2", "H3", "H4", "STRONG"].includes(tag(parent))) return null;
  }
  const text = visibleText(element);
  if (!text || /^[0-9\s.,€]+$/.test(text) || /\bPLU\b/i.test(text)) return null;
  return text;
}

function collectVisibleLearningRecords(root, options = {}) {
  if (!root || typeof root.querySelectorAll !== "function") {
    throw new Error("Für den Lernimport fehlt eine geöffnete DOM-Lernansicht.");
  }
  const document = root.ownerDocument || (root.nodeType === 9 ? root : null);
  const path = options.path ?? document?.defaultView?.location?.pathname ?? root.location?.pathname ?? "";
  if (BLOCKED_PATH.test(String(path))) {
    throw new Error("Aus Testmodus, Quiz oder Prüfung werden keine Lösungen oder Artikeldaten übernommen. Bitte eine Lernansicht öffnen.");
  }
  if (belongsToHelper(root)) return [];
  const found = [];
  const tables = tag(root) === "TABLE" ? [root, ...query(root, "table")] : query(root, "table");
  for (const table of tables) {
    if (!visible(table)) continue;
    const rows = query(table, "tr").filter((row) => {
      // Nested tables must not borrow the outer table's headers.
      for (let current = parentOf(row); current && current !== table; current = parentOf(current)) {
        if (tag(current) === "TABLE") return false;
      }
      return visible(row);
    });
    let nameColumn = -1;
    let codeColumn = -1;
    let headerRow = null;
    for (const row of rows) {
      const columns = cells(row);
      if (columns.length !== 2 || columns.some((cell) => !visible(cell))) continue;
      if (!columns.every((cell) => tag(cell) === "TH")) continue;
      const labels = columns.map((cell) => visibleText(cell));
      const pluIndex = labels.findIndex((label) => /^PLU(?:\s*[-–]?\s*(?:Nr\.?|Nummer|Code))?$/i.test(label));
      const productIndex = labels.findIndex((label) => /^(?:Artikel|Produkt|Produktname|Name|Bezeichnung)$/i.test(label));
      if (pluIndex >= 0 && productIndex >= 0 && pluIndex !== productIndex) {
        codeColumn = pluIndex;
        nameColumn = productIndex;
        headerRow = row;
        break;
      }
    }
    if (!headerRow) continue;
    for (const row of rows.slice(rows.indexOf(headerRow) + 1)) {
      const columns = cells(row);
      if (columns.length !== 2 || columns.some((cell) => !visible(cell)) ||
          columns.some((cell) => tag(cell) === "TH" || Number(attribute(cell, "colspan") || 1) !== 1 ||
            Number(attribute(cell, "rowspan") || 1) !== 1)) continue;
      const name = visibleText(columns[nameColumn]);
      const plu = visibleText(columns[codeColumn]);
      if (name && /^[0-9]+$/.test(plu)) found.push({ name, plu });
    }
  }
  const headings = ["H2", "H3", "H4", "STRONG"].includes(tag(root)) ?
    [root, ...query(root, HEADINGS)] : query(root, HEADINGS);
  for (const heading of headings) {
    if (!visible(heading)) continue;
    const name = productHeading(heading);
    if (!name || name.length > 200) continue;
    for (let card = parentOf(heading), depth = 0; card && depth < 4; card = parentOf(card), depth += 1) {
      if (["BODY", "HTML", "MAIN", "TABLE", "TR", "THEAD", "TBODY"].includes(tag(card)) ||
          !visible(card)) break;
      const text = visibleText(card);
      if (text.length > 500) break;
      const codes = explicitCodes(text);
      if (!codes.length) continue;
      const peers = query(card, HEADINGS).filter((item) => visible(item) && productHeading(item));
      // A layout wrapping several products is not a card for one heading.
      const names = new Set(peers.map((item) => productHeading(item).toLocaleLowerCase("de-DE")));
      if (names.size > 1) break;
      if (codes.length !== 1) {
        throw new Error(`Mehrdeutige PLU für „${name}“: In derselben Lernkarte stehen mehrere PLU-Angaben (${codes.join(", ")}).`);
      }
      found.push({ name, plu: codes[0] });
      break;
    }
  }
  return normalizeRecords(found, "easyplu_learning_page");
}

module.exports = { parseLearningRecords, collectVisibleLearningRecords };

return module.exports; })();

  const aliases = {
    aepfel: "apfel", banane: "bananen", birne: "birnen",
    gurke: "gurken", tomate: "tomaten", zwiebel: "zwiebeln",
    aubergine: "auberginen", limette: "limetten", zitrone: "zitronen",
    broccoli: "brokkoli", kiwis: "kiwi",
  };

  function normalize(text) {
    return String(text ?? "").toLowerCase().replace(/ß/g, "ss")
      .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .replace(/(\d)[,.](\d)/g, "$1.$2")
      .replace(/(\d)([a-z])/g, "$1 $2")
      .replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/)
      .map((part) => aliases[part] || part).join(" ");
  }

  // Ignore notes or promotional details after the first opening parenthesis.
  // Keep the original article text for round-change detection.
  function articleName(text) {
    return String(text ?? "").split("(", 1)[0].trim();
  }

  function normalizeArticleName(text) {
    return normalize(articleName(text));
  }

  function validateCodes(data) {
    if (!Array.isArray(data) || !data.length) {
      throw new Error("Die PLU-Datei muss eine nicht leere JSON-Liste enthalten.");
    }
    if (data.some((code) => typeof code !== "string" || !/^\d+$/.test(code))) {
      throw new Error('Jede PLU muss eine Zeichenfolge aus Ziffern sein, zum Beispiel "55".');
    }
    return [...new Set(data)].sort((a, b) => {
      const left = BigInt(a), right = BigInt(b);
      return left < right ? -1 : left > right ? 1 : a.localeCompare(b);
    });
  }

  function recordLabels(record) {
    return [record.name, ...(Array.isArray(record.aliases) ? record.aliases : [])]
      .filter((value) => typeof value === "string" && value.trim());
  }

  function matchCatalog(text, catalog, codes, overrides = []) {
    const query = normalizeArticleName(text);
    const empty = (status) => ({ status, plu: null, candidates: [] });
    if (!query) return empty("empty");
    const allowed = new Set(codes);
    const valid = (r) => r && typeof r.name === "string" &&
      typeof r.plu === "string" && allowed.has(r.plu);
    const custom = overrides.filter(valid).filter((r) => recordLabels(r).some((label) => normalizeArticleName(label) === query));
    const records = catalog.filter(valid);
    const full = records.filter((r) => r.variant && recordLabels(r).some((label) => normalizeArticleName(`${label} ${r.variant}`) === query));
    const selected = custom.length ? custom : full.length ? full :
      records.filter((r) => recordLabels(r).some((label) => normalizeArticleName(label) === query));
    if (!selected.length) return empty("not_found");
    const candidates = [...new Map(selected.map((r) => [
      `${r.plu}\u0000${r.name}\u0000${r.variant || ""}`, r,
    ])).values()];
    const numbers = [...new Set(candidates.map((r) => r.plu))];
    const unconfirmedVariant = !custom.length && !full.length && selected.every((r) => !!r.variant);
    const needsConfirmation = !custom.length && selected.every((r) => r.autofill === false);
    const unique = numbers.length === 1 && !unconfirmedVariant && !needsConfirmation;
    return {
      status: unique ? "match" : "ambiguous",
      plu: unique ? numbers[0] : null,
      candidates,
    };
  }

  function resolveCatalog(text, reference, codes, overrides = [], learned = []) {
    if (!overrides.length && !learned.length) {
      return { ...matchCatalog(text, reference, codes), origin: "reference" };
    }
    const query = normalizeArticleName(text);
    const fullGroups = reference.filter((r) => r.variant && recordLabels(r).some((label) => normalizeArticleName(`${label} ${r.variant}`) === query));
    const referenceGroups = fullGroups.length ? fullGroups :
      reference.filter((r) => recordLabels(r).some((label) => normalizeArticleName(label) === query));
    const labels = [text];
    // A till abbreviation shared by different products cannot identify a personal mapping.
    if (new Set(referenceGroups.map((r) => r.plu)).size === 1) {
      const lookupLabels = (r) => recordLabels(r).map((label) =>
        fullGroups.length && r.variant ? `${label} ${r.variant}` : label);
      const otherLabels = new Set(reference.filter((r) => r.plu !== referenceGroups[0].plu)
        .flatMap(lookupLabels).map(normalizeArticleName));
      labels.push(...referenceGroups.flatMap(lookupLabels).filter((label) => !otherLabels.has(normalizeArticleName(label))));
    }
    const equivalent = new Set(labels.map(normalizeArticleName));
    const belongs = (r) => recordLabels(r).some((label) => equivalent.has(normalizeArticleName(label)) ||
      (r.variant && equivalent.has(normalizeArticleName(`${label} ${r.variant}`))));
    const expand = (r) => {
      if (!belongs(r)) return r;
      const suffix = r.variant ? ` ${normalizeArticleName(r.variant)}` : "";
      const expandedLabels = labels.map((label) => {
        const normalized = normalizeArticleName(label);
        // Variant records store base labels; matchCatalog appends the variant.
        return suffix && normalized.endsWith(suffix) ? normalized.slice(0, -suffix.length) : label;
      });
      return { ...r, aliases: [...recordLabels(r).slice(1), ...labels, ...expandedLabels] };
    };
    const local = overrides.filter(belongs).map(expand);
    const imported = learned.filter(belongs).map(expand);
    const result = matchCatalog(text, imported.length ? imported : reference, codes, local);
    const origin = result.candidates.some((r) => local.includes(r)) ? "manual" : imported.length ? "learning" : "reference";
    return { ...result, origin };
  }

  function mergeLearningRecords(previous, incoming) {
    const seen = new Map();
    for (const record of incoming) {
      const key = normalize(record.name);
      if (seen.has(key) && seen.get(key) !== record.plu) {
        throw new Error(`Widersprüchliche Zuordnungen für „${record.name}“: ${seen.get(key)} und ${record.plu}. Import abgebrochen.`);
      }
      seen.set(key, record.plu);
    }
    const merged = new Map();
    for (const record of previous) merged.set(normalize(record.name), record);
    for (const record of incoming) merged.set(normalize(record.name), record);
    return [...merged.values()];
  }

  function isCurrentCandidate(code, expected, current) {
    return current.fingerprint === expected && current.result.candidates.some((r) => r.plu === code);
  }

  const correctedCatalogLabels = new Map([["bioland susskartoffeln","89"],["bioland susskartoffel","89"],["kartoffeln suss bioland","89"],["bioland susskartofffel","89"],["gurken","310"],["gurken lose","310"],["blumenkohl","200"],["kohl blumenkohl","200"],["blumenkohl lose","200"],["mango","627"],["mango lose","627"],["rettich weiss","160"],["apfel pink lady","16"],["apfel pink lady lose","16"],["avocado","621"],["avocado lose","621"],["avocado vorger","621"],["bio ingwer","38"],["bio ingwer lose","38"],["ingwer bio","38"],["apfel grun fruchtig suss","15"],["apfel grun","15"],["apfel grun fruchtig suss lose","15"],["zwiebeln weiss suss","95"],["zwiebeln weiss suss lose","95"],["zwiebeln weiss","95"],["spritzkuchen bunt","980"],["spritzkuchen","980"],["spritzkuchen sort","980"],["crodot hazelnut","814"],["crodot hazelnut crocanti","814"],["herz erdbeerkuchen","823"],["herz erdb kuch","823"],["herz erdbeeren kuchen gezuckert","823"],["unser bestes","997"],["bicolor croissant","994"],["bicolor crois","994"],["bicolor croissant with cocoa filling","994"],["wild bread","867"],["wild bread mit ruchmehl","867"],["mandarinen mit blatt","654"],["mandarinnen mit blatt","654"],["schokolino","968"],["schokolino aktion kw 01 2027","968"],["romatomaten","98"],["roma tomaten","98"],["roma tomate","98"],["mini ovale pros","973"],["mini ovale prosciutto e mascarpone","973"],["speisekurbis mini muskat","49"],["speisekurbis muskat mini","49"],["kurbis musk kg","49"],["rosatomaten","46"],["tomaten rosa","46"],["rosa tomaten","46"],["rosa tomate","46"],["flammkuchen","903"],["flamkuchen","903"],["mandelflip","952"],["mandel flip","952"],["crosti","880"],["rusti","961"],["rustico hell","961"],["flammkuchen mit rohschinken und zwiebeln aktion kw 36","903"],["flammkuchen mit rohschinken und zwiebeln","903"],["croustille","880"],["marguerite hell mit kornern","732"],["vollkornbrotchen","717"],["vollkornbrotchen listung","717"],["nusshappen","681"],["nusshappen aktion","681"],["nusshapen","681"],["hefe erdbeer topfen stange","826"],["hefe erdbeer topfen stange aktion","826"],["schokoladenkrapfen","815"],["schokoladenkrapfen listung","815"],["grosser zwirbel","979"],["grosser zwirbel listung","979"],["pizza donut margherita","896"],["pizza donut margherita aktion","896"]]);

  function migrateCorrectedRecords(records) {
    return records.map((record) => {
      const labels = recordLabels(record);
      const corrected = new Set(labels.map((label) => correctedCatalogLabels.get(normalize(label))).filter(Boolean));
      // Do not guess if a user-created record groups distinct products.
      if (corrected.size !== 1) return record;
      const [plu] = corrected;
      return record.plu === plu ? record : { ...record, plu };
    });
  }

  function initializeCatalogState(embeddedCodes, saved = {}, revision = CATALOG_REVISION) {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = {};
    let codes = validateCodes(embeddedCodes);
    try { if (saved.catalogRevision === revision && saved.codes) codes = validateCodes(saved.codes); } catch { /* use revised reference */ }
    let overrides = Array.isArray(saved.overrides) ? saved.overrides.filter((r) =>
      r && typeof r.name === "string" && r.name.trim() && typeof r.plu === "string" && /^\d+$/.test(r.plu)) : [];
    let learned = [];
    try { if (saved.learned) learned = learningApi.parseLearningRecords(saved.learned); } catch { /* ignore invalid saved import */ }
    if (saved.catalogRevision !== revision) {
      overrides = migrateCorrectedRecords(overrides);
      learned = migrateCorrectedRecords(learned);
    }
    codes = validateCodes([...codes, ...overrides.map((r) => r.plu), ...learned.map((r) => r.plu)]);
    return { codes, overrides, learned };
  }

  function createAutofill() {
    let previous = null, lastField = null, pending = false, busy = false, generation = 0;
    return {
      observe(fingerprint, field) {
        const changed = fingerprint !== previous || field !== lastField;
        if (changed) { pending = true; generation += 1; }
        previous = fingerprint;
        lastField = field;
        return changed;
      },
      request() { pending = true; generation += 1; },
      complete() { pending = false; },
      get pending() { return pending; },
      attempt(enabled, current, apply) {
        if (!enabled || !pending || busy || current.result.status !== "match") return false;
        const started = generation;
        busy = true;
        function settle(success) {
          busy = false;
          if (success && generation === started) pending = false;
          return !!success;
        }
        function fail(error) { busy = false; throw error; }
        try {
          const result = apply(current.result.plu, current.fingerprint, true);
          return result && typeof result.then === "function" ?
            Promise.resolve(result).then(settle, fail) : settle(result);
        } catch (error) { return fail(error); }
      },
    };
  }

  function readProduct(element) {
    if (!element) return "";
    if (element.tagName === "IMG") {
      return (element.getAttribute("alt") || element.getAttribute("aria-label") ||
        element.getAttribute("title") || "").trim();
    }
    const text = (element.innerText ?? element.textContent ?? "").trim();
    if (text) return text;
    return (element.getAttribute("aria-label") || element.getAttribute("title") ||
      element.querySelector?.("img[alt]")?.getAttribute("alt") || "").trim();
  }

  function createArticleReader(getElement, getManualText, clearManual) {
    let manualContext = null;
    function context() {
      const element = getElement();
      const text = readProduct(element);
      const image = element?.tagName === "IMG" ? element : element?.querySelector?.("img");
      const imageSource = image?.getAttribute("src") || "";
      const imageSet = image?.getAttribute("srcset") || "";
      const currentSource = image?.currentSrc || "";
      return {
        text,
        observed: !!element && !!(text || imageSource || imageSet || currentSource),
        fingerprint: JSON.stringify([text, imageSource, imageSet, currentSource]),
      };
    }
    return {
      bindManual() { manualContext = context().fingerprint; },
      read() {
        const current = context();
        let manual = String(getManualText() || "").trim();
        if (manual && manualContext !== current.fingerprint) {
          clearManual();
          manual = "";
          manualContext = null;
        }
        return {
          text: articleName(manual || current.text),
          fingerprint: JSON.stringify([current.fingerprint, manual]),
          observed: current.observed,
        };
      },
    };
  }

  function isAnswerField(field) {
    const tag = field?.tagName;
    return tag === "TEXTAREA" || (tag === "INPUT" &&
      ["text", "number", "tel", "search", ""].includes(field.type)) ||
      !!field?.isContentEditable;
  }

  function readDisplay(element) {
    if (!element) throw new Error("Die PLU-Anzeige wurde nicht gefunden. Bitte die leere Anzeige über der Tastatur auswählen.");
    const raw = element.tagName === "INPUT" || element.tagName === "TEXTAREA" ?
      element.value : element.innerText ?? element.textContent ?? "";
    const value = String(raw ?? "").replace(/\s+/g, "");
    if (value && !/^\d+$/.test(value)) {
      throw new Error("Die gewählte PLU-Anzeige enthält keine reine Zahl. Bitte nur die Zahlenanzeige über der Tastatur auswählen.");
    }
    return value;
  }

  function fillField(field, plu, complete = true) {
    if (typeof plu !== "string" || !/^\d+$/.test(plu)) throw new Error("Ungültige PLU.");
    if (!isAnswerField(field)) throw new Error("Bitte ein Text-, Zahlen- oder editierbares PLU-Feld auswählen.");
    if (field.disabled || field.readOnly) throw new Error("Das gewählte PLU-Feld ist gesperrt.");
    const view = field.ownerDocument.defaultView;
    field.focus();
    if (field.isContentEditable) {
      field.textContent = plu;
    } else {
      const proto = field.tagName === "TEXTAREA" ? view.HTMLTextAreaElement.prototype : view.HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
      if (!setter) throw new Error("Für dieses Feld ist kein Werte-Setter verfügbar.");
      setter.call(field, plu);
    }
    field.dispatchEvent(new view.Event("input", { bubbles: true, composed: true }));
    if (complete) field.dispatchEvent(new view.Event("change", { bubbles: true, composed: true }));
  }

  function createElementPicker(options) {
    const doc = options.document, host = options.host;
    let active = false, armedTarget = null, highlighted = null, oldOutline = "", oldPriority = "";
    const inside = (event) => event.target === host ||
      !!event.composedPath?.().includes(host) || !!host.contains?.(event.target);
    const trustedLeft = (event) => event.isTrusted === true &&
      (event.button === 0 || event.button === undefined);
    function clearHighlight() {
      if (!highlighted) return;
      if (oldOutline) highlighted.style.setProperty("outline", oldOutline, oldPriority);
      else highlighted.style.removeProperty("outline");
      highlighted = null;
    }
    function hover(event) {
      if (!active || event.isTrusted !== true || inside(event) || !event.target?.style) return;
      clearHighlight();
      highlighted = event.target;
      oldOutline = highlighted.style.getPropertyValue("outline");
      oldPriority = highlighted.style.getPropertyPriority("outline");
      highlighted.style.setProperty("outline", "3px solid #ffab40", "important");
    }
    function arm(event) {
      if (!active || !trustedLeft(event) || inside(event)) return;
      armedTarget = event.target;
      // Keep site pointer handlers from acting while the user chooses a field.
      event.stopImmediatePropagation();
    }
    function pick(event) {
      if (!active || !trustedLeft(event) || inside(event) || !armedTarget) return;
      const target = armedTarget;
      armedTarget = null;
      if (event.target !== target && !target.contains?.(event.target) && !event.target?.contains?.(target)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      try {
        if (options.onPick(event.target) === false) return;
        stop();
        options.onComplete?.();
      } catch (error) { options.onError?.(error); }
    }
    function keydown(event) {
      if (active && event.isTrusted === true && event.key === "Escape") {
        event.stopImmediatePropagation();
        cancel();
      }
    }
    const listeners = { pointerover: hover, pointerdown: arm, click: pick, keydown };
    function start() {
      if (active) return;
      active = true;
      for (const [name, listener] of Object.entries(listeners)) doc.addEventListener(name, listener, true);
      options.onState?.(true);
    }
    function stop() {
      if (!active) return;
      active = false;
      armedTarget = null;
      clearHighlight();
      for (const [name, listener] of Object.entries(listeners)) doc.removeEventListener(name, listener, true);
      options.onState?.(false);
    }
    function cancel() {
      if (!active) return;
      stop();
      options.onCancel?.();
    }
    return { start, stop, cancel, get active() { return active; } };
  }

  function isErrorMessage(value) {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    if (!text || text.length > 240) return false;
    return /^(?:(?:leider|das ist|das war|deine antwort ist|die antwort ist|die plu ist|die eingegebene plu ist|die eingabe ist)\s+)*(?:falsch|inkorrekt|nicht korrekt|nicht richtig|incorrect|wrong)(?=$|[.!:,;\s])/i.test(text) && !/^(?:falsch|incorrect|wrong)\s*(?:[:=]\s*)?\d+\s*(?:%|\/\s*\d+)?$/i.test(text)
      || /^(?:falsche (?:antwort|plu|eingabe|nummer)|ungültige (?:plu|eingabe|nummer)|wrong (?:answer|plu)|incorrect (?:answer|plu)|bitte (?:versuche es|versuchen sie es) (?:erneut|noch einmal)|try again)(?=$|[.!:,;\s])/i.test(text);
  }

  // Wait for a stable, new article with a valid answer display. Never resubmit
  // the previous article on a timeout or a missing/ambiguous page signal.
  async function waitForAdvance(previous, options) {
    const { read, assertActive, wait } = options;
    const timeout = options.timeoutMs ?? 12000;
    const interval = options.pollMs ?? 100;
    const stability = options.stableMs ?? 700;
    let candidate = null, since = 0;
    for (let elapsed = 0; elapsed <= timeout; elapsed += interval) {
      assertActive();
      const state = read();
      if (state.error) throw new Error(state.error);
      if (state.finished) return "finished";
      if (state.ready && state.fingerprint !== previous) {
        if (state.fingerprint !== candidate) { candidate = state.fingerprint; since = elapsed; }
        if (elapsed - since >= stability) return "advanced";
      } else { candidate = null; }
      if (elapsed < timeout) await wait(interval);
    }
    throw new Error("Nach dem Bestätigungsversuch kein eindeutiger Artikelwechsel innerhalb von 12 Sekunden. Bitte prüfen, ob der gewählte PLU-Knopf reagiert. Keine erneute Bestätigung.");
  }

  // One pointer gesture, matching the working numeric keypad implementation.
  // Stop the gesture if the page already processed the answer on pointerup.
  function pressConfirmation(button, isSameRound) {
    const view = button.ownerDocument?.defaultView;
    if (!isSameRound()) throw new Error("Artikel oder PLU vor Bestätigung geändert.");
    if (typeof button.dispatchEvent !== "function" || typeof view?.MouseEvent !== "function") {
      button.click();
      return;
    }
    const rect = button.getBoundingClientRect();
    const phases = typeof view.PointerEvent === "function" ?
      ["pointerdown", "mousedown", "pointerup", "mouseup", "click"] :
      ["mousedown", "mouseup", "click"];
    for (const type of phases) {
      if (!button.isConnected || !isSameRound()) return;
      const pointer = type.startsWith("pointer");
      const down = type.endsWith("down");
      const EventClass = pointer ? view.PointerEvent : view.MouseEvent;
      const init = {
        bubbles: true, cancelable: true, composed: true, view,
        button: 0, buttons: down ? 1 : 0, detail: pointer ? 0 : 1,
        clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2,
      };
      if (pointer) Object.assign(init, { pointerId: 1, pointerType: "mouse", isPrimary: true });
      button.dispatchEvent(new EventClass(type, init));
    }
  }

  async function waitForConfirmButton(resolve, assertReady, wait, timeout = 2500) {
    let lastError;
    for (let elapsed = 0; elapsed <= timeout; elapsed += 50) {
      assertReady();
      try { return resolve(); } catch (error) { lastError = error; }
      if (elapsed < timeout) await wait(50);
    }
    throw lastError;
  }

  const DEFAULT_SELECTORS = Object.freeze({
    productSelector: 'h1[data-test="clamped-text"]',
    inputSelector: 'input[data-testid="plu-number-input"]',
    keypadSelector: 'div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(2)',
    confirmSelector: 'div[data-testid="numpad_plu"]',
  });

  function configuredSelector(saved, key) {
    return typeof saved[key] === "string" && saved[key].trim() ? saved[key].trim() : DEFAULT_SELECTORS[key] || "";
  }

  // Use the known keypad when valid; otherwise search only near the two
  // known PLU controls, never assemble unrelated numeric controls globally.
  function resolveKeypad(candidates, anchors, api = keypadApi) {
    const valid = candidates.filter((el) => {
      try { api.inspectKeypad(el); return true; } catch { return false; }
    });
    if (valid.length === 1) return valid[0];
    if (valid.length > 1) throw new Error("Mehrere Zifferntastaturen erkannt. Bitte die richtige auswählen.");
    const found = new Set();
    for (const anchor of anchors) {
      try { found.add(api.findKeypad(anchor).container); } catch { /* not near a complete keypad */ }
    }
    if (found.size > 1) throw new Error("Mehrere Zifferntastaturen erkannt. Bitte die richtige auswählen.");
    return [...found][0] || null;
  }

  function mount(doc, embedded, checkUpdate = null) {
    const win = doc.defaultView;
    const storageKey = "local.easyplu.helper.v1";
    let saved = {};
    try { saved = JSON.parse(win.localStorage.getItem(storageKey) || "{}"); } catch { /* storage optional */ }
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = {};
    let revision = embedded.catalogVersion ? "github-catalog-" + embedded.catalogVersion : CATALOG_REVISION;
    let { codes, overrides, learned } = initializeCatalogState(embedded.codes, saved, revision);
    let auto = false, picker = null, entering = false, targetIdentity = null, updateCheckBusy = false;
    let devUnlocked = false, devSequence = 0;
    const autofill = createAutofill();
    let runId = 0, running = false, halted = false, submitted = 0;
    const wait = (ms) => new Promise((resolve) => win.setTimeout(resolve, ms));

    const host = doc.createElement("div");
    host.id = "local-easyplu-helper";
    host.style.cssText = "all:initial;font:14px/1.4 system-ui,sans-serif;color:#f5f7ff;color-scheme:dark;position:fixed;left:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483646;";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        :host{font:14px/1.4 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#f1f5f9;color-scheme:dark;--muted:#a3b2c7;--line:#33445a}
        *{box-sizing:border-box}
        section{width:350px;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:#111b2b;border:1px solid #3b5068;border-radius:20px;box-shadow:0 12px 40px #07111acc;overflow:hidden;font:14px/1.4 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#f1f5f9}
        header{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:move;touch-action:none;user-select:none;background:#172438;border-bottom:1px solid var(--line);flex:none}
        .brand-mark{display:block;flex:none;width:36px;height:36px;border-radius:12px;pointer-events:none}
        .brand{min-width:0;flex:1;display:grid;gap:1px;line-height:1.15}.brand strong{font-size:16px;letter-spacing:-.4px}.version{font-size:11px;color:var(--muted)}
        #run-state{display:flex;align-items:center;gap:5px;font-size:11px;color:#c5d2e4;white-space:nowrap;font-weight:650}
        #run-state::before{content:"";width:7px;height:7px;border-radius:99px;background:#a0aec0}
        #run-state[data-state="running"]::before{background:#5ee8a6;box-shadow:0 0 0 3px #14b87e29}
        #run-state[data-state="stopped"]::before{background:#fbbf55}
        #collapse{flex:none;width:32px;height:34px;padding:0;font-size:18px;border-radius:10px}
        #run-controls{display:flex;flex-direction:column;gap:8px;padding:12px;flex-shrink:0}
        #auto{display:block;width:100%;min-height:54px;padding:12px 16px;font-size:19px;font-weight:800;letter-spacing:-.02em;background:#46d4a0;border:1px solid #6be4b8;border-radius:14px;color:#06291e;touch-action:manipulation;box-shadow:0 5px 16px #00ba781c}
        #auto:hover:not(:disabled){background:#6be4b8}#auto[data-running="true"]{background:#df505d;border-color:#f38089;color:#fff;box-shadow:0 5px 16px #df505d24}
        #auto[data-running="true"]:hover:not(:disabled){background:#ee6671}
        button:disabled{opacity:.55;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible,.file:focus-within{outline:2px solid #83e9bf;outline-offset:3px}
        #entry-progress{width:100%;height:8px;appearance:none;-webkit-appearance:none;border:0;border-radius:4px;background:#27384a;overflow:hidden}
        #entry-progress::-webkit-progress-bar{background:#27384a}#entry-progress::-webkit-progress-value{background:#46d4a0}
        #entry-progress::-moz-progress-bar{background:#46d4a0}
        #result-dialog{width:min(310px,calc(100vw - 32px));padding:20px;border-radius:16px;border:1px solid #3b5068;background:#172438;color:#f1f5f9}
        #result-dialog[open]{display:block;position:fixed;inset:0;margin:auto;height:fit-content;z-index:2}#result-dialog::backdrop{background:#07111ab3}#result-close{float:right}
        .actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
        #update-check,#dev-toggle{min-width:0;min-height:40px;font-size:12px;font-weight:650;touch-action:manipulation;padding:7px 5px;border-radius:11px}
        #dev-toggle[data-unlocked="true"]{border-color:#68dcae;background:#174135;color:#b1f4d8}
        #github-status{font-size:11px;color:var(--muted);overflow-wrap:anywhere;line-height:1.4;max-height:58px;overflow:auto}
        #update-install{color:#a1e5ff;text-align:center;font-size:12px;padding:7px;border:1px solid #3c5971;border-radius:9px}
        #status{font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere;padding:10px 11px;background:#0b1422;border:1px solid #263a4d;border-radius:12px;max-height:82px;overflow:auto;margin:0;color:#e5edf8;line-height:1.45}
        #choices:empty{display:none}#choices{max-height:100px;overflow:auto;display:grid;gap:5px}#choices button{text-align:left;width:100%;margin:0;min-height:34px}
        #body{padding:10px 12px 12px;overflow:auto;min-height:0;max-height:50vh;max-height:min(50dvh,calc(100dvh - 240px));border-top:1px solid var(--line)}
        .overview{display:grid;grid-template-columns:1fr 1fr;gap:8px}
        .metric{background:#172438;border:1px solid #28394c;border-radius:12px;padding:9px 10px;display:grid;gap:3px}.metric strong{font-size:18px;line-height:1.2;font-variant-numeric:tabular-nums}.metric span{font-size:11px;color:var(--muted)}
        .panel{margin-top:10px;background:#172438;border:1px solid #33445a;padding:12px;border-radius:13px}.panel-title{font-size:14px;font-weight:750;margin:0 0 7px}
        #pin-form{display:grid;gap:8px}#dev-pin{font-size:20px;letter-spacing:.35em;font-variant-numeric:tabular-nums;text-align:center;height:46px;margin:0}#pin-error{color:#ffabb2;font-size:12px;margin:0}#pin-error:empty{display:none}.primary{background:#46d4a0;color:#06291e;border-color:#6be4b8;font-weight:750}.primary:hover:not(:disabled){background:#6be4b8}
        p{margin:0 0 8px}small{display:block;color:var(--muted);margin:5px 0 9px;font-size:12px}
        button,.file{font:inherit;background:#203047;border:1px solid #3d5067;color:#eaf1fa;border-radius:9px;padding:9px 10px;cursor:pointer;display:inline-block}button:hover:not(:disabled),.file:hover{background:#2b3d55}
        input[type=text],input[type=password],select{font:inherit;width:100%;padding:9px;background:#0f1b2a;border:1px solid #3d5067;color:#f1f5f9;border-radius:9px;margin:4px 0 9px;font-size:16px}input::placeholder{color:#94a3b8;opacity:1}label,p,summary{color:#dce7f5}label{display:block;font-size:12px}
        .row{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px}.row button,.row .file{flex:1 1 auto;font-size:12px;min-height:38px;text-align:center}
        #plu-overview summary{min-height:44px;padding:12px 0;color:#9be5ff}
        #plu-filter{font-size:16px}
        #plu-list{list-style:none;padding:0;margin:6px 0;max-height:min(36vh,300px);overflow:auto;overscroll-behavior:contain}
        #plu-list li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 3px;border-top:1px solid var(--line);overflow-wrap:anywhere}
        #plu-list b{flex:none;color:#68e0b2;font:700 16px ui-monospace,monospace}
        #plu-list small{display:block;color:var(--muted)}
        details{margin-top:8px;border-top:1px solid var(--line);padding-top:8px}summary{cursor:pointer;font-weight:650;padding:7px 0;font-size:13px}.hidden{display:none!important}
        #selection-banner{background:#1d3d5e;color:#fff;border:1px solid #8fcaff;border-radius:9px;padding:10px;margin:8px 0}#selection-message{display:block;margin-bottom:8px}
      </style>
      <section aria-label="PLU-Eingabehilfe">
        <header>
          <img class="brand-mark" alt="" draggable="false" src="data:image/webp;base64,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">
          <div class="brand"><strong>Helper PLU</strong><span class="version">v${VERSION}</span></div>
          <span id="run-state" data-state="ready">Bereit</span>
          <button type="button" id="collapse" aria-label="Details ein- oder ausklappen" aria-expanded="false">+</button>
        </header>
        <div id="run-controls">
          <button type="button" id="auto" data-running="false">▶ START</button>
          <progress id="entry-progress" hidden max="1" value="0" aria-label="Eingegebene Ziffern der aktuellen PLU"></progress>
          <dialog id="result-dialog" aria-labelledby="result-title" aria-describedby="result-message">
            <h2 id="result-title" class="panel-title">Testergebnis</h2>
            <p id="result-message"></p>
            <button type="button" class="primary" id="result-close">OK</button>
          </dialog>
          <div class="actions">
            <button type="button" id="update-check">↻ Updates prüfen</button>
            <button type="button" id="dev-toggle" data-unlocked="false">⚙ Entwickler</button>
          </div>
          <div id="github-status" role="status" aria-live="polite"></div>
          <a id="update-install" class="hidden" target="_blank" rel="noopener noreferrer" href="https://raw.githubusercontent.com/waahkeg/Helper_PLU/main/easyPLU.user.js">Neue Skriptversion öffnen</a>
          <div id="status" role="status" aria-live="polite"></div>
          <div id="choices"></div>
        </div>
        <div id="body" class="hidden">
          <div class="overview">
            <div class="metric"><strong id="count"></strong><span>PLU-Nummern</span></div>
            <div class="metric"><strong id="catalog-status"></strong><span>Referenzartikel</span></div>
          </div>
          <div id="pin-panel" class="panel hidden">
            <p class="panel-title">Entwicklermodus entsperren</p>
            <form id="pin-form">
              <label for="dev-pin">Vierstellige PIN</label>
              <input id="dev-pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="••••" required>
              <p id="pin-error" role="alert"></p>
              <button type="submit" id="pin-submit" class="primary">Entsperren</button>
              <button type="button" id="pin-cancel">Abbrechen</button>
            </form>
          </div>
          <div id="dev-panel" class="panel hidden" inert>
            <p class="panel-title">Entwicklermodus</p>
            <details id="plu-overview">
              <summary>PLU-Übersicht</summary>
              <input type="text" id="plu-filter" placeholder="Artikel oder PLU suchen" aria-label="Artikel oder PLU suchen" autocomplete="off">
              <small id="plu-count" role="status"></small>
              <ul id="plu-list" aria-label="PLU-Zuordnungen" tabindex="0"></ul>
            </details>
            <small id="learned-count"></small>
          <div class="row"><label class="file">PLU-Datei laden<input id="file" type="file" accept=".json,application/json" class="hidden"></label></div>
          <div class="row"><button id="pick-start">PLU Test wählen</button><button id="reset-start">Automatisch erkennen</button></div>
          <label>Eingabeart<select id="entry-mode"><option value="keypad">Bildschirm-Zifferntastatur</option><option value="field">Editierbares Eingabefeld</option></select></label>
          <div class="row"><button id="pick-product">Artikelanzeige wählen</button><button id="pick-input">PLU-Anzeige wählen</button><button id="pick-keypad">Zifferntastatur wählen</button></div>
          <div id="selection-banner" class="hidden" role="status"><strong id="selection-message"></strong><button id="cancel-pick">Auswahl abbrechen</button></div>
          <small>Felder werden automatisch erkannt. Nur bei Problemen manuell auswählen. Das Hilfsfenster kann am Kopf verschoben werden.</small>
          <label>Artikelname, falls das Bild keinen Namen enthält<input id="manual-name" type="text" placeholder="Optional, z. B. Bananen" autocomplete="off"></label>
          <button id="fill">Passende PLU einfügen</button>
          <div class="row"><button id="pick-confirm">Grünen PLU-Knopf wählen</button><button id="pick-finish">Testende wählen (optional)</button></div>
          <small>Bestätigt jede eindeutige PLU einmal. Fehleranzeigen werden automatisch erkannt; keine Auswahl nötig. Stoppt auch bei unklaren Zuordnungen oder fehlendem Artikelwechsel.</small>
          <details><summary>PLUs aus Learning übernehmen</summary>
            <small>In „Learning“ eine Ansicht mit sichtbaren Artikelnamen und PLU-Nummern öffnen. Übernommene Werte haben Vorrang vor der öffentlichen Referenzliste.</small>
            <div class="row"><button id="collect-learning">Sichtbare Lernliste übernehmen</button><label class="file">Artikelliste laden<input id="learning-file" type="file" accept=".json,application/json" class="hidden"></label></div>
            <div class="row"><button id="export-learning">Artikelliste exportieren</button><button id="export-codes">PLU-Nummern exportieren</button></div>
          </details>
          <details><summary>Felder und eigene Zuordnung</summary>
            <label>Kachel PLU Test (optional)<input id="start-selector" type="text" readonly placeholder="Automatisch"></label>
            <label>CSS-Auswahl der Artikelanzeige<input id="product-selector" type="text" autocomplete="off"></label>
            <label>CSS-Auswahl des PLU-Felds<input id="input-selector" type="text" autocomplete="off"></label>
            <label>CSS-Auswahl der Zifferntastatur<input id="keypad-selector" type="text" autocomplete="off"></label>
            <label>CSS-Auswahl des grünen PLU-Knopfs<input id="confirm-selector" type="text" autocomplete="off"></label>
            <label>Zusätzlicher CSS-Selektor für Fehler (optional)<input id="error-selector" type="text" autocomplete="off" placeholder="Leer lassen für automatische Erkennung"></label>
            <label>CSS-Auswahl des Testendes (optional)<input id="finish-selector" type="text" autocomplete="off"></label>
            <button id="save-selectors">Felder speichern</button>
            <label>Bekannte PLU für den aktuellen Artikel<input id="custom-code" type="text" inputmode="numeric" autocomplete="off"></label>
            <div class="row"><button id="save-mapping">Zuordnung speichern</button><button id="clear-mapping">Eigene Zuordnungen löschen</button></div>
          </details>
          <small>Öffentliche Artikelzuordnungen, aktuelle Gültigkeit ungeprüft. Bei mehreren Nummern ist eine Auswahl nötig.</small>
          </div>
        </div>
      </section>`;
    doc.documentElement.append(host);
    const $ = (id) => shadow.getElementById(id);
    const status = (text) => { $("status").textContent = text; };
    function setExpanded(expanded) {
      $("body").classList.toggle("hidden",!expanded);
      $("collapse").textContent=expanded?"−":"+";
      $("collapse").setAttribute("aria-expanded",String(expanded));
      if(!expanded) lockDeveloper();
      if(host.style.top && host.style.bottom==="auto") {
        const rect=host.getBoundingClientRect();
        host.style.top=Math.max(0,Math.min(rect.top,win.innerHeight-rect.height))+"px";
        host.style.left=Math.max(0,Math.min(rect.left,win.innerWidth-rect.width))+"px";
      }
    }
    function lockDeveloper() {
      devSequence++;devUnlocked=false;
      $("plu-overview").open=false;
      $("plu-filter").value="";
      $("plu-list").replaceChildren();
      $("plu-count").textContent="";
      if(picker) picker();
      $("dev-panel").classList.add("hidden"); $("dev-panel").setAttribute("inert","");
      $("pin-panel").classList.add("hidden");
      $("dev-pin").value=""; $("pin-error").textContent=""; $("pin-submit").disabled=false;
      $("dev-toggle").textContent="⚙ Entwickler"; $("dev-toggle").dataset.unlocked="false";
    }
    function toggleDeveloper() {
      if(running || updateCheckBusy || entering) return;
      if(devUnlocked || !$("pin-panel").classList.contains("hidden")) {lockDeveloper();return;}
      setExpanded(true); $("pin-panel").classList.remove("hidden"); $("dev-pin").focus();setExpanded(true);
    }
    async function unlockDeveloper(event) {
      event.preventDefault();
      if(running || updateCheckBusy || entering || $("pin-panel").classList.contains("hidden")) return;
      const serial=++devSequence, pin=$("dev-pin").value;
      $("pin-submit").disabled=true;
      try {
        const valid=await checkDeveloperPin(pin,win.crypto);
        if(serial!==devSequence || !host.isConnected || running || updateCheckBusy) return;
        $("dev-pin").value="";
        if(!valid) { $("pin-error").textContent="Falsche PIN. Bitte erneut versuchen."; $("dev-pin").focus(); return; }
        devUnlocked=true; $("pin-panel").classList.add("hidden"); $("pin-error").textContent="";
        $("dev-panel").classList.remove("hidden"); $("dev-panel").removeAttribute("inert");
        $("dev-toggle").dataset.unlocked="true"; $("dev-toggle").textContent="🔒 Sperren";
        setExpanded(true);
      } catch {
        if(serial===devSequence) $("pin-error").textContent="PIN-Prüfung nicht verfügbar.";
      } finally { if(serial===devSequence) $("pin-submit").disabled=false; }
    }
    const devOn=(id,type,callback)=>$(id).addEventListener(type,event=>{
      if(!devUnlocked) {if(event.cancelable) event.preventDefault();return;}
      return callback(event);
    });
    function renderOverview() {
      if (!devUnlocked || !$("plu-overview").open) return;
      const query = normalize($("plu-filter").value);
      const rows = [];
      for (const [records, source] of [[overrides,"Eigene Zuordnung"], [learned,"Learning"], [embedded.catalog,"Katalog"]]) {
        for (const record of records) {
          const label = [record.name, record.variant].filter(Boolean).join(" ");
          if (query && !record.plu.startsWith(query) &&
              ![label, ...recordLabels(record)].some(name => normalize(name).includes(query))) continue;
          rows.push({label, source, plu:record.plu});
        }
      }
      rows.sort((a,b) => a.label.localeCompare(b.label,"de"));
      const list = $("plu-list");
      const fragment = doc.createDocumentFragment();
      for (const {label, source, plu} of rows) {
        const item = doc.createElement("li"), name = doc.createElement("span");
        const origin = doc.createElement("small"), number = doc.createElement("b");
        name.textContent = label;
        origin.textContent = source;
        number.textContent = plu;
        name.append(origin);
        item.append(name, number);
        fragment.append(item);
      }
      list.replaceChildren(fragment);
      list.scrollTop = 0;
      $("plu-count").textContent = rows.length ? rows.length + " Treffer" : "Keine Treffer";
    }
    devOn("plu-overview","toggle",renderOverview);
    devOn("plu-filter","input",renderOverview);
    function showUpdate(statusText) {
      $("github-status").textContent = statusText;
      const available = !!embedded.scriptVersion && compareVersion(embedded.scriptVersion, VERSION) > 0;
      $("update-install").classList.toggle("hidden", !available);
    }
    showUpdate(embedded.updateStatus || "Lokale Liste");
    async function manualUpdate() {
      if (updateCheckBusy || running || entering || picker || !checkUpdate) return;
      updateCheckBusy = true; updateRunButton();
      showUpdate("Prüfe und installiere Updates …");
      try {
        const previous = embedded.catalogVersion;
        const result = await checkUpdate(embedded);
        if (!host.isConnected) return;
        // Never replace a catalog during an entry or a test.
        if (running || entering || picker) { showUpdate("Bitte nach der laufenden Eingabe erneut prüfen."); return; }
        if (result.release.catalogVersion > previous) {
          Object.assign(embedded,result.release);
          revision = "github-catalog-" + embedded.catalogVersion;
          codes = validateCodes([...embedded.codes,...overrides.map(r=>r.plu),...learned.map(r=>r.plu)]);
          persist(); updateCounts();
          if (!halted) refresh(true);
        } else {
          embedded.scriptVersion = result.release.scriptVersion;
        }
        showUpdate(result.updateStatus + (embedded.catalogVersion > previous ? " · PLU-Daten aktualisiert" : ""));
      } catch {
        if (host.isConnected) showUpdate("Update fehlgeschlagen · bisherige PLU-Liste bleibt aktiv.");
      } finally {
        updateCheckBusy = false;
        if (host.isConnected) updateRunButton();
      }
    }
    function updateRunButton() {
      const button = $("auto");
      button.textContent = auto ? "■ STOPP" : running ? "Stoppt …" : "▶ START";
      button.dataset.running = String(auto);
      button.disabled = (running && !auto) || updateCheckBusy;
      const update = $("update-check");
      update.disabled = running || updateCheckBusy || !checkUpdate;
      $("dev-toggle").disabled=running || updateCheckBusy;
      const runState=$("run-state");
      runState.dataset.state=auto?"running":halted?"stopped":"ready";
      runState.textContent=auto?"Läuft":running?"Stoppt":halted?"Angehalten":"Bereit";
      update.textContent = updateCheckBusy ? "Aktualisiere …" : "↻ Updates prüfen";
    }
    $("start-selector").value = configuredSelector(saved,"startSelector");
    let startLabel = typeof saved.startLabel === "string" ? saved.startLabel : "";
    $("product-selector").value = configuredSelector(saved, "productSelector");
    $("input-selector").value = configuredSelector(saved, "inputSelector");
    $("keypad-selector").value = configuredSelector(saved, "keypadSelector");
    $("entry-mode").value = saved.entryMode === "field" ? "field" : "keypad";
    for (const [id, key] of [["confirm-selector", "confirmSelector"], ["error-selector", "errorSelector"], ["finish-selector", "finishSelector"]]) {
      $(id).value = configuredSelector(saved, key);
    }

    function updateMode() {
      const keypad = $("entry-mode").value === "keypad";
      $("pick-keypad").classList.toggle("hidden", !keypad);
      $("pick-input").textContent = keypad ? "PLU-Anzeige wählen" : "PLU-Feld wählen";
    }
    updateMode();

    function persist() {
      renderOverview();
      try {
        win.localStorage.setItem(storageKey, JSON.stringify({
          startSelector: $("start-selector").value, startLabel,
          productSelector: $("product-selector").value.trim(),
          inputSelector: $("input-selector").value.trim(),
          keypadSelector: $("keypad-selector").value.trim(),
          confirmSelector: $("confirm-selector").value.trim(),
          errorSelector: $("error-selector").value.trim(),
          finishSelector: $("finish-selector").value.trim(),
          entryMode: $("entry-mode").value, catalogRevision: revision, codes, overrides, learned,
        }));
      } catch { status("Einstellungen konnten im Browser nicht gespeichert werden. Die Hilfe funktioniert in dieser Sitzung weiter."); }
    }

    function elementAt(id) {
      const selector = $(id).value.trim();
      const matches = selector ? [...doc.querySelectorAll(selector)].filter(visibleOnPage) : [];
      if (id === "keypad-selector") {
        return resolveKeypad(matches, [...visibleMatches("confirm-selector"), ...visibleMatches("input-selector")]);
      }
      if (!selector) return null;
      if (matches.length > 1) throw new Error("Die Feldauswahl trifft auf mehrere sichtbare Elemente zu. Bitte den Bereich erneut auswählen.");
      return matches[0] || null;
    }

    const articleReader = createArticleReader(
      () => elementAt("product-selector"),
      () => $("manual-name").value,
      () => { $("manual-name").value = ""; },
    );
    function product() { return articleReader.read(); }

    function lookup() {
      const current = product();
      return { ...current, result: resolveCatalog(current.text, embedded.catalog, codes, overrides, learned) };
    }

    function setupHint(current) {
      if (!current.observed) return "Schritt 1: Auf „Artikelanzeige wählen“ und danach auf den Produktnamen über dem Bild klicken.";
      if (!elementAt("input-selector")) return "Schritt 2: Auf „PLU-Anzeige wählen“ und danach auf das leere Zahlenfeld neben C klicken.";
      if ($("entry-mode").value === "keypad" && !elementAt("keypad-selector")) {
        return "Schritt 3: Auf „Zifferntastatur wählen“ und danach auf eine blaue Zahlentaste klicken.";
      }
      return null;
    }

    function visibleOnPage(el) {
      if (el === host || host.contains(el) || !keypadApi.isVisible(el)) return false;
      for (let node = el; node; node = node.parentElement) {
        const css = win.getComputedStyle(node);
        if (node.hidden || css.display === "none" || css.visibility === "hidden" ||
            css.visibility === "collapse" || css.opacity === "0" || node.getAttribute("aria-hidden") === "true") return false;
      }
      return true;
    }

    function visibleMatches(id) {
      const selector = $(id).value.trim();
      return selector ? [...doc.querySelectorAll(selector)].filter(visibleOnPage) : [];
    }

    let observedError = "";
    function detectPageError() {
      // The completed test shows a "Falsch"/"Wrong" statistics row.
      // Its label is not an answer error, even with separate DOM nodes for the count.
      if (resultPage()) return "";
      const errors = visibleMatches("error-selector");
      if (errors.length) {
        const message = errors.map((el) => (el.innerText || el.textContent || "").trim()).filter(Boolean).join(" | ");
        return `Fehleranzeige erkannt${message ? ": " + message : "."}`;
      }
      // Inspect only visible UI messages; never read private app state.
      const candidates = doc.querySelectorAll('[role="alert"],[role="alertdialog"],[aria-live],dialog,p,span,div,strong,h1,h2,h3,h4,label,li,small,section');
      for (const el of candidates) {
        if (el.closest('button,a,input,select,textarea,nav,header,footer')) continue;
        if (!isErrorMessage(el.textContent) || !visibleOnPage(el)) continue;
        const message = (el.innerText || el.textContent || "").trim();
        // The results may render the counters before their buttons and heading.
        if (/^(wrong|falsch)$/i.test(message)) {
          let row = el;
          while (row && visibleText(row) === message) row = row.parentElement;
          if (row && /^(?:wrong|falsch)\s*:?\s*\d+$/i.test(visibleText(row))) continue;
        }
        if (isErrorMessage(message)) return `Fehleranzeige erkannt: ${message}`;
      }
      return "";
    }

    function pageError() {
      return observedError || detectPageError();
    }

    function confirmButton() {
      const matches = visibleMatches("confirm-selector");
      if (matches.length !== 1) throw new Error("Der grüne PLU-Knopf ist nicht eindeutig sichtbar.");
      const button = matches[0];
      for (let el = button; el; el = el.parentElement) {
        if (el.disabled || el.inert || el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true") {
          throw new Error("Der grüne PLU-Knopf ist gesperrt.");
        }
      }
      if (typeof button.click !== "function") throw new Error("Der grüne PLU-Knopf ist nicht anklickbar.");
      return button;
    }

    // Match both native controls and tiles with nested labels.
    const launchControls = 'button,a[href],[role="button"],[role="link"],[role="tab"],input[type="button"],input[type="submit"],[data-testid],[data-test],div,span,p,strong,label,li,h1,h2,h3,h4';
    const launchKey = storageKey + ".launch";
    const groupNames = {de:"Alle außer Gold PLU", en:"All except GoldPLU"};
    // normalize() maps both "außer" and "AUSSER" to "ausser".
    const groupPattern = /^(?:alle ausser|all except) gold ?plu(?: [0-9]+)?$/;
    const scopePattern = /^(?:alle vorhandenen(?: artikel| plus?)?|all (?:available|existing)(?: items| products| plus?)?)(?: [0-9]+)?$/;
    const scopeName = group => group === groupNames.de ? "Alle vorhandenen" : "All available";
    const expectedGroup = () => /^de(?:-|$)/i.test(doc.documentElement.lang || win.navigator?.language || "")
      ? groupNames.de : groupNames.en;
    const launchLabel = el => normalize(el.innerText?.trim() || el.textContent?.trim() || el.getAttribute("aria-label") ||
      (el.tagName === "INPUT" ? el.value : "") || el.getAttribute("title"));
    function canLaunch(el) {
      if (!visibleOnPage(el) || typeof el.click !== "function" ||
          el.closest?.('form')?.querySelector('input[type="password"]') || el.matches?.(":disabled")) return false;
      for (let node=el; node; node=node.parentElement) {
        if (node.inert || node.disabled || node.getAttribute("aria-disabled")==="true" ||
            node.getAttribute("aria-selected")==="true" || node.getAttribute("aria-current")==="page") return false;
      }
      const link = el.closest?.("a[href]");
      return !link || ((!link.target || link.target==="_self") && link.origin===win.location.origin);
    }

    const dashboardPattern = /^(?:zum dashboard|zuruck zum dashboard|to dashboard|back to dashboard|return to dashboard|dashboard)$/;
    const repeatPattern = /^(?:noch eine runde|nachste runde|next round|one more round|another round|play another round|try another round)$/;
    const summaryPattern = /^(?:gesamtstatistik|overall statistics|total statistics|overall stats|total stats|testergebnis(?:se)?|test results?|test abgeschlossen|test completed)$/;
    const knowledgeLabel = /(?:plu[\s‐‑–-]*(?:wissen|knowledge))/i;
    const percent = /(\d{1,3}(?:[.,]\d+)?)\s*%/;
    const scoreText = new RegExp("^(?:(?:dein|your)\\s+)?" + knowledgeLabel.source + "\\s*:?\\s*" + percent.source + "$", "i");
    const scoreFirst = new RegExp("^" + percent.source + "\\s*(?:(?:dein|your)\\s+)?" + knowledgeLabel.source + "$", "i");
    const visibleText = el => (typeof el.innerText === "string" ? el.innerText : el.textContent || "").replace(/\s+/g," ").trim();
    function resultPage() {
      const elements = [...doc.querySelectorAll(launchControls + ",section,article,dl,dt,dd,td,tr,output")]
        .filter(el => (el.textContent || "").length < 180);
      const matching = pattern => elements.filter(el => pattern.test(normalize(el.textContent || el.getAttribute("aria-label") || el.value || el.getAttribute("title"))) &&
        visibleOnPage(el) && pattern.test(launchLabel(el)));
      const repeat = matching(repeatPattern);
      const summary = matching(summaryPattern).length > 0;
      const back = matching(dashboardPattern).some(el => launchLabel(el) !== "dashboard");
      const resultRoute = /(?:^|[/#])(?:results?|ergebnisse?|summary)(?:[/#?]|$)/i.test(win.location.pathname + (win.location.hash || ""));
      if (!repeat.length && !summary && !resultRoute && !back) return null;
      const score = knowledgeScore(elements);
      if (!repeat.length && !resultRoute && !(summary && back) && score === null) return null;
      const interactive = 'button,a[href],[role="button"],[role="link"],input[type="submit"],input[type="button"]';
      const buttons = [...new Set(repeat.map(el => el.closest?.(interactive) || el)
        .filter(el => repeatPattern.test(launchLabel(el)) && canLaunch(el)))];
      const unique = buttons.filter(el => !buttons.some(other => other !== el && el.contains?.(other)));
      return {score, retry: unique.length === 1 ? unique[0] : null};
    }

    function knowledgeScore(elements) {
      const scores = new Set();
      for (const el of elements) {
        if (!knowledgeLabel.test(el.textContent || "") || !visibleOnPage(el)) continue;
        const text = visibleText(el);
        const match = text.match(scoreText) || text.match(scoreFirst);
        if (!match) continue;
        const score = Number(match[1].replace(",","."));
        if (score > 100) return null;
        scores.add(score);
      }
      return scores.size === 1 ? [...scores][0] : null;
    }

    function setEntryProgress(count, length) {
      const bar = $("entry-progress");
      bar.max = length;
      bar.value = count;
      bar.hidden = false;
    }

    let resultShown = false, idleScore, idleTicks = 0;
    function closeResult() {
      const dialog = $("result-dialog");
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }

    function showResult(score, transient = false) {
      const dialog = $("result-dialog");
      $("result-message").textContent = score === null
        ? "Der Gesamtstand war auf der Ergebnisseite nicht eindeutig lesbar."
        : "Du hast insgesamt " + score.toLocaleString("de-DE", {maximumFractionDigits: 10}) + " % PLU-Wissen erreicht.";
      resultShown = true;
      if (dialog.open) return;
      try {
        if (transient && dialog.show) dialog.show();
        else if (!transient && dialog.showModal) dialog.showModal();
        else dialog.setAttribute("open", "");
      } catch { dialog.setAttribute("open", ""); }
    }

    // A results document can mount after the previous test runtime was unloaded.
    // Only display the outcome here. Starting or repeating still requires a run.
    function observeIdleResult() {
      const result = resultPage();
      const custom = !result && visibleMatches("finish-selector").length > 0;
      if (!result && !custom) {
        resultShown = false;
        idleScore = undefined;
        idleTicks = 0;
        return false;
      }
      const score = result ? result.score : knowledgeScore(doc.querySelectorAll(launchControls));
      idleTicks = score === idleScore ? idleTicks + 1 : 1;
      idleScore = score;
      if (!resultShown && idleTicks >= (score === null ? 6 : 2)) showResult(score);
      else if (resultShown && score !== null && idleTicks === 2 && $("result-dialog").open) showResult(score);
      return true;
    }

    async function repeatIfNeeded(assertActive, checkError) {
      $("entry-progress").hidden = true;
      status("Runde beendet. Prüfe PLU-Wissen …");
      let previous = null, stable = 0;
      for (let poll=0; poll<150; poll++) {
        assertActive();
        const result = resultPage();
        const customFinish = !result && visibleMatches("finish-selector").length > 0;
        const score = customFinish ? knowledgeScore(doc.querySelectorAll(launchControls)) : result?.score;
        if (score != null) {
          stable = score === previous ? stable+1 : 0;
          previous = score;
          if (stable >= 7) {
            if (score === 100 || customFinish) {
              stopTest(score + " % PLU-Wissen erreicht.", true);
              showResult(score);
              return false;
            }
            if (result.retry) {
              showResult(score, true);
              try { await wait(2500); } finally { closeResult(); }
              assertActive();
              const latest = resultPage();
              if (latest?.score !== score || !latest.retry) continue;
              status(`${result.score} % PLU-Wissen · Noch eine Runde …`);
              const pending = {step:"repeat",until:Date.now()+15000};
              try { win.sessionStorage.setItem(launchKey, JSON.stringify(pending)); } catch {}
              latest.retry.click();
              // A new document can continue from this pending step. Within
              // the same document, wait for the results to disappear first.
              await initializeTest(assertActive, checkError, pending);
              clearLaunch();
              return true;
            }
          }
        } else { previous = null; stable = 0; }
        if (customFinish && poll >= 20 && score == null) {
          stopTest("Die gewählte Abschlussanzeige ist sichtbar.", true);
          showResult(null);
          return false;
        }
        await wait(100);
      }
      assertActive();
      showResult(stable >= 7 ? previous : null);
      throw new Error("PLU-Wissen oder „Noch eine Runde“ nicht eindeutig erkennbar. Bitte Ergebnis prüfen.");
    }

    function launchAction(phase) {
      const tiles = {menu:[],group:[],scope:[],start:[]};
      const groupLabels = new Map();
      const custom = $("start-selector").value.trim();
      const names = [...doc.querySelectorAll(launchControls)]
        .filter(el => (el.textContent || "").length < 120)
        .map(el => [el,launchLabel(el)]);
      const visibleLabel = re => names.some(([el,name]) => re.test(name) && visibleOnPage(el));
      if (visibleLabel(/^(?:plu )?(?:learning mode|lernmodus|one of four mode)$/)) {
        throw new Error("Bitte auf der easyPLU-Startseite oder im PLU Test starten.");
      }
      const inTest = phase === "menu" || visibleLabel(/^plu test ?(?:mode|modus)$/) ||
        /(?:^|\/)(?:plu[-_]?)?test(?:\/|$)/i.test(win.location.pathname);
      if (custom && !phase && !inTest) {
        const matches = [...doc.querySelectorAll(custom)].filter(canLaunch);
        if (matches.length > 1) throw new Error("Mehrere Testkacheln gefunden. Bitte PLU Test neu wählen.");
        if (matches.length) {
          if (launchLabel(matches[0]) !== startLabel) throw new Error("Testkachel hat sich geändert. Bitte PLU Test neu wählen.");
          return {button:matches[0], step:"menu"};
        }
      }
      for (const [el,name] of names) {
        let step;
        if ((phase === "group" || phase === "repeat") && scopePattern.test(name)) {
          step = "scope";
        } else if (phase === "scope" && /^(?:start(?:en)?|start (?:plu )?test|(?:plu )?test starten|begin test)$/.test(name)) {
          step = "start";
        } else if ((!phase || phase === "menu" || phase === "repeat") && groupPattern.test(name)) {
          step = "group";
        } else if ((!phase || phase === "repeat") && /^plu ?test$/.test(name) && !el.matches?.('h1,h2,h3,h4')) {
          step = "menu";
        } else continue;
        const interactive = 'button,a[href],[role="button"],[role="link"],[role="tab"],input[type="submit"],input[type="button"]';
        const button = el.closest?.(interactive) || el;
        if (button === el && el.querySelector?.(interactive)) continue;
        if (step === "scope" && !scopePattern.test(launchLabel(button))) continue;
        if (!canLaunch(button)) continue;
        tiles[step].push(button);
        if (step === "group") groupLabels.set(button, name.startsWith("alle ") ? groupNames.de : groupNames.en);
      }
      if (!phase && tiles.group.length && !inTest) {
        throw new Error("Testmodus unklar. Bitte auf der easyPLU-Startseite START drücken.");
      }
      // Never let an early Start button skip the article selection.
      const next = {menu:"group",group:"scope",scope:"start"};
      const step = next[phase] || (tiles.group.length ? "group" : phase === "repeat" && tiles.scope.length ? "scope" : "menu");
      // Clicking the deepest label also bubbles to a surrounding clickable tile.
      const options = [...new Set(tiles[step])];
      const unique = options.filter(el => !options.some(other => other !== el && el.contains?.(other)));
      if (unique.length > 1) throw new Error("Mehrere passende Kacheln sichtbar. Bitte die Auswahl prüfen.");
      return unique.length ? {button:unique[0],step,groupLabel:groupLabels.get(unique[0])} : null;
    }

    function clearLaunch() {
      try { win.sessionStorage.removeItem(launchKey); } catch { /* storage optional */ }
    }
    function takeLaunch() {
      try {
        const pending = JSON.parse(win.sessionStorage.getItem(launchKey));
        clearLaunch();
        if (pending && ["menu","group","scope","start","repeat"].includes(pending.step) &&
            pending.until > Date.now() && pending.until <= Date.now()+15000) return pending;
      } catch { /* continue only within this document */ }
      return null;
    }
    async function initializeTest(assertActive, checkError, pending) {
      let phase = pending?.step || "";
      let scope = scopeName(pending?.groupLabel || expectedGroup());
      const until = pending?.until || Date.now()+15000;
      let readyFingerprint = null, readyTicks = 0;
      status(phase === "repeat" ? "Warte auf die nächste Runde …" :
        phase === "group" ? "Suche „"+scope+"“ …" :
        phase ? "Warte auf den ersten Artikel …" : "Suche den Test in easyPLU …");
      for (let poll=0; poll<150 && Date.now()<until; poll++) {
        assertActive();
        checkError();
        if (resultPage()) {
          if (phase !== "repeat") return;
          readyFingerprint = null; readyTicks = 0;
          await wait(100);
          continue;
        }
        if (visibleMatches("finish-selector").length && phase !== "repeat") return;
        const field = elementAt("input-selector");
        const confirm = elementAt("confirm-selector");
        if (field && confirm && !setupHint(product())) {
          if (phase === "menu") throw new Error(expectedGroup()+" wurde nicht ausgewählt. Bitte die Testgruppe prüfen.");
          if (phase !== "repeat") return;
          const fingerprint = product().fingerprint;
          readyTicks = fingerprint === readyFingerprint ? readyTicks+1 : 0;
          readyFingerprint = fingerprint;
          if (readyTicks >= 7) return;
        } else { readyFingerprint = null; readyTicks = 0; }
        if (!field && !confirm && phase !== "start") {
          if ([...doc.querySelectorAll('input[type="password"]')].some(visibleOnPage)) {
            throw new Error("Bitte zuerst in easyPLU anmelden und dann START drücken.");
          }
          const action = launchAction(phase);
          if (action) {
            assertActive();
            phase = action.step;
            if (phase === "group") scope = scopeName(action.groupLabel);
            status(phase === "menu" ? "PLU Test geöffnet. Suche "+expectedGroup()+" …" :
              phase === "group" ? action.groupLabel+" gewählt. Suche „"+scope+"“ …" :
              phase === "scope" ? "Artikelauswahl übernommen. Warte auf den ersten Artikel …" :
              "Test gestartet. Warte auf den ersten Artikel …");
            try { win.sessionStorage.setItem(launchKey, JSON.stringify({step:phase,until,groupLabel:action.groupLabel})); } catch {}
            action.button.click();
          }
        }
        await wait(100);
      }
      assertActive();
      if (phase === "menu") throw new Error(expectedGroup()+" nicht gefunden. Bitte die Gruppenauswahl prüfen.");
      if (phase === "group") throw new Error("„"+scope+"“ nicht gefunden. Bitte die Artikelauswahl prüfen.");
      throw new Error(phase || elementAt("input-selector") ? "Testansicht nach 15 Sekunden nicht bereit. Bitte Artikelanzeige und PLU-Feld prüfen." :
        "Kein eindeutiger Teststart. Bitte anmelden oder unter Entwickler „PLU Test wählen“ verwenden.");
    }

    function stopTest(message, finished = false) {
      clearLaunch();
      $("entry-progress").hidden = true;
      auto = false;
      runId += 1;
      halted = true;
      updateRunButton();
      status(`${finished ? "Test beendet" : "Automatik gestoppt"} · ${submitted} Bestätigungsversuch(e)\n${message}`);
    }

    async function runTest(pending = null) {
      if (running || updateCheckBusy) { updateRunButton(); return; }
      lockDeveloper(); setExpanded(false);
      running = true;
      auto = true;
      updateRunButton();
      halted = false;
      submitted = 0;
      const token = ++runId;
      const configIds = ["start-selector", "entry-mode", "product-selector", "input-selector", "keypad-selector", "confirm-selector", "error-selector", "finish-selector"];
      const config = configIds.map((id) => $(id).value);
      const assertActive = () => {
        if (!auto || token !== runId || !host.isConnected || picker) throw new Error("Testlauf abgebrochen.");
        if (configIds.some((id, i) => $(id).value !== config[i])) throw new Error("Konfiguration während des Testlaufs geändert.");
      };
      const checkError = () => { const error = pageError(); if (error) throw new Error(error); };
      let errorObserver;
      observedError = "";
      try {
        if (!$("confirm-selector").value.trim()) {
          throw new Error("Bitte den grünen PLU-Knopf konfigurieren.");
        }
        // Validate the optional end selector before the first submission.
        for (const id of ["confirm-selector", "error-selector", "finish-selector"]) {
          if ($(id).value.trim()) doc.querySelectorAll($(id).value.trim());
        }
        persist();
        if (typeof win.MutationObserver === "function") {
          errorObserver = new win.MutationObserver(() => {
            if (!auto || token !== runId || observedError) return;
            try {
              observedError = detectPageError();
              if (observedError) stopTest(observedError);
            } catch (error) {
              stopTest(`Fehler bei der Überwachung: ${error.message}`);
            }
          });
          errorObserver.observe(doc.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
        }
        await initializeTest(assertActive, checkError, pending);
        clearLaunch();
        for (;;) {
          assertActive(); checkError();
          if (resultPage() || visibleMatches("finish-selector").length) {
            if (!await repeatIfNeeded(assertActive, checkError)) return;
            continue;
          }
          const current = lookup();
          const hint = setupHint(current);
          if (hint) throw new Error(hint);
          if (current.result.status !== "match") {
            render(current);
            throw new Error(`Artikel: ${current.text || "unbekannt"}\nKeine eindeutige PLU (${current.result.status}).`);
          }
          const code = current.result.plu;
          setEntryProgress(0, code.length);
          const timing = createEntryTiming();
          status(`Artikel: ${current.text} · PLU-Eingabe folgt …`);
          await wait(timing.articleMs);
          assertActive(); checkError();
          if (!isCurrentCandidate(code, current.fingerprint, lookup())) {
            throw new Error("Artikel oder Zuordnung hat sich während der Wartezeit geändert.");
          }
          // An already entered correct PLU can be reused. Otherwise apply()
          // replaces the old value and verifies the new one before submitting.
          if (readDisplay(elementAt("input-selector")) !== code) {
            if (!await apply(code, current.fingerprint, true, timing)) throw new Error("PLU konnte nicht sicher eingetragen werden.");
          } else setEntryProgress(code.length, code.length);
          assertActive(); checkError();
          if (!isCurrentCandidate(code, current.fingerprint, lookup()) || readDisplay(elementAt("input-selector")) !== code) {
            throw new Error("Artikel oder Zahlenanzeige hat sich vor der Bestätigung geändert.");
          }
          const sameRound = () => {
            assertActive(); checkError();
            const next = lookup();
            const field = elementAt("input-selector");
            return isCurrentCandidate(code, current.fingerprint, next) && !!field && readDisplay(field) === code;
          };
          status(`Artikel: ${current.text} · PLU ${code} eingegeben. Warte auf PLU-Knopf …`);
          await wait(timing.confirmMs);
          if (!sameRound()) throw new Error("Artikel oder PLU vor Bestätigung geändert.");
          const button = await waitForConfirmButton(confirmButton, () => {
            if (!sameRound()) throw new Error("Artikel oder PLU vor Bestätigung geändert.");
          }, wait);
          // Exactly one gesture per round, no automatic retries.
          pressConfirmation(button, sameRound);
          submitted += 1;
          assertActive(); checkError();
          status(`Artikel: ${current.text} · PLU ${code}: Bestätigung ausgelöst\n${submitted} Bestätigungsversuch(e). Warte auf den nächsten Artikel …`);
          const outcome = await waitForAdvance(current.fingerprint, {
            assertActive, wait,
            read: () => {
              const error = pageError();
              if (error) return { error };
              if (resultPage() || visibleMatches("finish-selector").length) return { finished: true };
              const next = product();
              const field = elementAt("input-selector");
              if (field) readDisplay(field); // Reject an invalid display, but accept existing digits.
              return { fingerprint: next.fingerprint, ready: next.observed && !!next.text && !!field };
            },
          });
          if (outcome === "finished" && !await repeatIfNeeded(assertActive, checkError)) return;
        }
      } catch (error) {
        if (token === runId) stopTest(error.message || String(error));
      } finally { clearLaunch(); errorObserver?.disconnect(); running = false; updateRunButton(); }
    }

    async function apply(code, expected, automatic = false, timing = createEntryTiming()) {
      if (entering || updateCheckBusy) { status("Bitte die laufende Eingabe oder Update-Prüfung abwarten."); return false; }
      const current = lookup();
      if (!isCurrentCandidate(code, expected, current)) throw new Error("Artikel oder Zuordnung wurde geändert. Bitte die neue Auswahl prüfen.");
      if (!codes.includes(code)) throw new Error("Diese PLU ist nicht in der geladenen Datei enthalten.");
      if (!current.observed && (automatic || $("entry-mode").value === "keypad")) {
        throw new Error("Bitte zuerst den Artikelnamen oder das Produktbild auf der Website auswählen, damit ein Artikelwechsel erkannt werden kann.");
      }
      const field = elementAt("input-selector");
      if (!field) throw new Error("Das PLU-Feld wurde nicht gefunden. Bitte im geöffneten Test auswählen.");

      const mode = $("entry-mode").value;
      const selectors = [$("product-selector").value, $("input-selector").value, $("keypad-selector").value];
      const isCurrent = () => {
        const error = automatic && pageError();
        if (error) throw new Error(error);
        return host.isConnected && !picker && codes.includes(code) && isCurrentCandidate(code, expected, lookup()) &&
          $("entry-mode").value === mode && (!automatic || auto) &&
          selectors.every((selector, i) => selector === $(
            ["product-selector", "input-selector", "keypad-selector"][i]).value);
      };
      entering = true;
      setEntryProgress(0, code.length);
      try {
        if (mode === "keypad") {
          if (!elementAt("keypad-selector")) throw new Error("Bitte zuerst die Zifferntastatur auswählen und dazu eine ihrer Zahlentasten anklicken.");
          status(`Artikel: ${current.text}\nPLU ${code} wird über die Zifferntastatur eingetragen …`);
          const success = await keypadApi.pressKeypad(code, {
            nextDelayMs: timing.digitMs,
            onDigit: count => setEntryProgress(count, code.length),
            wait,
            getContainer: () => elementAt("keypad-selector"),
            getDisplay: () => readDisplay(elementAt("input-selector")),
            isCurrent,
            clearExisting: true,
          });
          if (!success) { status("PLU konnte nicht eingetragen werden."); return false; }
        } else {
          if (!isCurrent()) throw new Error("Artikel oder Eingabefeld hat gewechselt.");
          let prefix = "";
          for (const digit of code) {
            prefix += digit;
            fillField(field, prefix, prefix === code);
            await wait(timing.digitMs());
            if (!isCurrent() || elementAt("input-selector") !== field || readDisplay(field) !== prefix) {
              throw new Error("Artikel oder Eingabe wurde während des Tippens geändert.");
            }
            setEntryProgress(prefix.length, code.length);
          }
        }
        if (!automatic) autofill.complete();
        status(`Artikel: ${current.text}\nPLU ${code} eingefügt.${automatic ? "" : " Zum Bestätigen den grünen PLU-Knopf selbst drücken."}`);
        return true;
      } catch (error) {
        $("entry-progress").hidden = true;
        throw error;
      } finally { entering = false; }
    }

    function render(current) {
      const { text, result, fingerprint } = current;
      $("choices").replaceChildren();
      const hint = setupHint(current);
      if (hint && !elementAt("input-selector") && !elementAt("confirm-selector")) {
        status("START öffnet PLU Test → "+expectedGroup()+" → "+scopeName(expectedGroup())+".");
        return;
      }
      if (hint) { status(`${text ? `Artikel: ${text}\n` : ""}${hint}`); return; }
      if (!text) {
        status("Artikelanzeige auf der Website auswählen. Bei einem Bild ohne Beschriftung den Artikelnamen oben eintragen.");
      } else if (result.status === "not_found") {
        status(`Artikel: ${text}\nKeine belegte Zuordnung im bereinigten Katalog. Die Nummer in „Learning“ übernehmen oder eine bekannte eigene Zuordnung speichern.`);
      } else if (result.status === "ambiguous") {
        status(`Artikel: ${text}\nNummer oder Verkaufsform ist nicht eindeutig. Die passende Variante auswählen:`);
        const seen = new Set();
        for (const record of result.candidates) {
          const label = `${record.name}${record.variant ? ` · ${record.variant}` : ""} → ${record.plu}`;
          if (seen.has(label)) continue;
          seen.add(label);
          const button = doc.createElement("button");
          button.textContent = label;
          button.addEventListener("click", async () => {
            if (running) { stopTest("Manuelle Auswahl angefordert. Bitte erneut klicken, sobald die Automatik beendet ist."); return; }
            try { await apply(record.plu, fingerprint); } catch (error) { status(error.message); }
          });
          $("choices").append(button);
        }
      } else {
        const source = result.origin === "learning" ? "übernommene Lernliste" :
          result.origin === "manual" ? "eigene Zuordnung" :
          result.candidates.some((r) => r.source_ids?.includes("user_confirmation")) ? "von dir für diesen Test bestätigt" :
          "öffentliche Referenz, Filialstand ungeprüft";
        status(`Artikel: ${text}\nPLU: ${result.plu}\nQuelle: ${source}`);
      }
    }

    async function refresh(force = false) {
      if (running) {
        if (force && auto) stopTest("Einstellung geändert. Bitte den Testlauf erneut starten.");
        return null;
      }
      try {
        if (observeIdleResult() || (halted && !force)) return null;
        const current = lookup();
        const field = elementAt("input-selector");
        const pad = $("entry-mode").value === "keypad" ? elementAt("keypad-selector") : null;
        if (!targetIdentity || targetIdentity.field !== field || targetIdentity.pad !== pad) targetIdentity = { field, pad };
        const changed = autofill.observe(current.fingerprint, targetIdentity);
        if (force) autofill.request();
        if (!changed && !force) return current;
        if (changed || force) render(current);
        if (setupHint(current)) return current;
        return current;
      } catch (error) { status(error.message); return null; }
    }

    function selectorFor(element) {
      const escape = win.CSS.escape;
      const unique = (s) => doc.querySelectorAll(s).length === 1;
      for (const attr of ["id", "data-testid", "data-test", "name"]) {
        const value = element.getAttribute(attr);
        if (!value) continue;
        const candidate = attr === "id" ? `#${escape(value)}` :
          `${element.localName}[${attr}="${escape(value)}"]`;
        if (unique(candidate)) return candidate;
      }
      const parts = [];
      for (let el = element; el && el.nodeType === 1; el = el.parentElement) {
        const siblings = el.parentElement ? [...el.parentElement.children].filter((s) => s.localName === el.localName) : [el];
        parts.unshift(`${el.localName}:nth-of-type(${siblings.indexOf(el) + 1})`);
        const path = parts.join(" > ");
        if (unique(path)) return path;
      }
      throw new Error("Für dieses Element konnte keine eindeutige Feldauswahl erstellt werden.");
    }

    function startPicker(target) {
      if(!devUnlocked) return;
      if (updateCheckBusy) { status("Bitte die Update-Prüfung abwarten."); return; }
      if (running) { stopTest("Feldauswahl angefordert. Bitte nach Ende der laufenden Eingabe erneut auswählen."); return; }
      if (entering) { status("Bitte die laufende PLU-Eingabe abwarten."); return; }
      if (picker) picker();
      const keypad = $("entry-mode").value === "keypad";
      const messages = {
        start: "Jetzt die Kachel „PLU Test“ auf der Startseite auswählen. Der Test wird dabei noch nicht gestartet.",
        input: keypad ? "Jetzt die leere Zahlenanzeige über der Zifferntastatur anklicken. Esc bricht ab." : "Jetzt das PLU-Eingabefeld auf der Website anklicken. Esc bricht ab.",
        keypad: "Jetzt eine Zahlentaste der Bildschirmtastatur anklicken. Esc bricht ab.",
        product: "Jetzt den Artikelnamen oder das Produktbild auf der Website anklicken. Esc bricht ab.",
        confirm: "Jetzt den grünen PLU-Bestätigungsknopf auf der Website anklicken. Esc bricht ab.",
        error: "Jetzt die sichtbare Fehleranzeige einer falschen Antwort anklicken. Esc bricht ab.",
        finish: "Jetzt die sichtbare Abschlussanzeige des Tests anklicken. Esc bricht ab.",
      };
      status(messages[target]);
      setExpanded(true);
      const controller = createElementPicker({
        document: doc, host,
        onPick(element) {
          let selected = target === "input" && !keypad ? element.closest("input,textarea,[contenteditable=true],[contenteditable='']") : element;
          if (target === "input" && !keypad && !isAnswerField(selected)) {
            throw new Error("Bitte direkt ein editierbares PLU-Eingabefeld anklicken. Die Auswahl bleibt aktiv.");
          }
          if (target === "start") {
            selected = element.closest('button,a[href],[role="button"],input[type="button"],input[type="submit"]') || element;
            const label = launchLabel(selected);
            if (!/^plu ?test$/.test(label) || !canLaunch(selected)) throw new Error("Bitte direkt auf „PLU Test“ tippen.");
            $("start-selector").value = selectorFor(selected);
            startLabel = label;
            persist();
            return true;
          }
          if (target === "keypad") selected = keypadApi.findKeypad(selected).container;
          if (target === "confirm") selected = selected.closest("button,[role=button],input[type=button],input[type=submit]") || selected;
          if (target === "input" && keypad) {
            // Prefer the surrounding input when an inner span of its display was clicked.
            selected = selected.closest("input,textarea") || selected;
            readDisplay(selected);
          }
          $({ input: "input-selector", product: "product-selector", keypad: "keypad-selector", confirm: "confirm-selector", error: "error-selector", finish: "finish-selector" }[target]).value = selectorFor(selected);
          persist();
          return true;
        },
        onState(active) {
          picker = active ? () => controller.cancel() : null;
          $("selection-banner").classList.toggle("hidden", !active);
          $("selection-message").textContent = active ? messages[target] : "";
        },
        onComplete() { refresh(true); },
        onCancel() { status("Feldauswahl abgebrochen."); },
        onError(error) { status(`${error.message}\nDie Auswahl bleibt aktiv. Ein anderes Element anklicken oder Esc drücken.`); },
      });
      controller.start();
    }

    function updateCounts() {
      $("count").textContent = String(codes.length);
      $("catalog-status").textContent = String(embedded.catalog.length);
      $("learned-count").textContent = learned.length+" übernommene Artikel · "+overrides.length+" lokale Zuordnungen";
    }
    function importLearning(records, label) {
      if (!records.length) throw new Error("Keine eindeutig beschrifteten Artikelnamen mit PLU gefunden. In Learning eine Liste mit sichtbaren PLU-Angaben öffnen oder eine Artikelliste importieren.");
      learned = mergeLearningRecords(learned, records);
      codes = validateCodes([...codes, ...records.map((r) => r.plu)]);
      persist(); updateCounts();
      $("choices").replaceChildren();
      refresh(true);
      status(`${records.length} Artikel aus ${label} übernommen. Diese Zuordnungen haben Vorrang vor der öffentlichen Referenzliste.`);
    }
    function downloadJson(filename, data) {
      const url = win.URL.createObjectURL(new win.Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" }));
      const anchor = doc.createElement("a");
      anchor.href = url; anchor.download = filename;
      doc.documentElement.append(anchor); anchor.click(); anchor.remove();
      win.setTimeout(() => win.URL.revokeObjectURL(url), 1000);
    }
    updateCounts();
    updateRunButton();
    $("update-check").addEventListener("click", manualUpdate);
    $("collapse").addEventListener("click", () => setExpanded($("body").classList.contains("hidden")));
    $("dev-toggle").addEventListener("click",toggleDeveloper);
    $("pin-form").addEventListener("submit",unlockDeveloper);
    $("pin-cancel").addEventListener("click",lockDeveloper);
    devOn("pick-start","click", () => startPicker("start"));
    devOn("reset-start","click", () => {
      $("start-selector").value = startLabel = "";
      persist();
      status("Teststart wird wieder automatisch erkannt.");
    });
    devOn("pick-product","click", () => startPicker("product"));
    devOn("pick-input","click", () => startPicker("input"));
    devOn("pick-keypad","click", () => startPicker("keypad"));
    devOn("pick-confirm","click", () => startPicker("confirm"));
    devOn("pick-finish","click", () => startPicker("finish"));
    devOn("cancel-pick","click", () => { if (picker) picker(); });
    devOn("entry-mode","change", () => { updateMode(); persist(); refresh(true); });
    devOn("fill","click", async () => {
      if (running) { stopTest("Manuelle Eingabe angefordert. Bitte erneut klicken, sobald die Automatik beendet ist."); return; }
      try {
        const current = lookup(); render(current);
        if (current.result.status === "match") await apply(current.result.plu, current.fingerprint);
      } catch (error) { status(error.message); }
    });
    $("result-close").addEventListener("click", () => {
      closeResult();
      $("auto").focus();
    });
    $("auto").addEventListener("click", () => {
      if (auto) stopTest("Manuell angehalten.");
      else if (!running) runTest();
    });
    devOn("manual-name","input", () => { articleReader.bindManual(); refresh(true); });
    devOn("save-selectors","click", () => { persist(); refresh(true); });
    devOn("file","change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const loaded = validateCodes(JSON.parse(await file.text()));
        if(!devUnlocked) return;
        codes = loaded;
        overrides = overrides.filter((r) => codes.includes(r.plu));
        updateCounts();
        persist(); refresh(true);
      } catch (error) { status(`PLU-Datei konnte nicht geladen werden: ${error.message}`); }
      event.target.value = "";
    });
    devOn("collect-learning","click", () => {
      try {
        if (entering || picker) throw new Error("Zuerst die laufende Eingabe oder Feldauswahl beenden.");
        importLearning(learningApi.collectVisibleLearningRecords(doc, { path: win.location.pathname }), "der sichtbaren Lernansicht");
      } catch (error) { status(error.message); }
    });
    devOn("learning-file","change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        if (entering || picker) throw new Error("Zuerst die laufende Eingabe oder Feldauswahl beenden.");
        const records=learningApi.parseLearningRecords(JSON.parse(await file.text()));
        if(!devUnlocked) return;
        importLearning(records, file.name);
      } catch (error) { status(`Artikelliste konnte nicht übernommen werden: ${error.message}`); }
      event.target.value = "";
    });
    devOn("export-learning","click", () => {
      if (!learned.length) { status("Zuerst Artikel aus Learning oder einer Artikelliste übernehmen."); return; }
      downloadJson("lidl_lernliste.json", learned);
    });
    devOn("export-codes","click", () => downloadJson("lidl_plu.json", codes));
    devOn("save-mapping","click", () => {
      try {
        const current = product();
        const code = $("custom-code").value.trim();
        if (!current.text) throw new Error("Zuerst den aktuellen Artikelnamen festlegen.");
        if (!/^\d+$/.test(code)) throw new Error("Die bekannte PLU muss ausschließlich Ziffern enthalten.");
        codes = validateCodes([...codes, code]);
        overrides = overrides.filter((r) => normalizeArticleName(r.name) !== normalizeArticleName(current.text));
        overrides.push({ name: current.text, variant: null, plu: code, source_ids: ["local"] });
        persist(); updateCounts(); refresh(true);
      } catch (error) { status(error.message); }
    });
    devOn("clear-mapping","click", () => { overrides = []; persist(); refresh(true); });
    let endDrag = null;
    shadow.querySelector("header").addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target.closest("button")) return;
      if (endDrag) endDrag();
      const rect = host.getBoundingClientRect();
      const originX = event.clientX, originY = event.clientY;
      function move(next) {
        host.style.left = `${Math.max(0, Math.min(win.innerWidth - rect.width, rect.left + next.clientX - originX))}px`;
        host.style.top = `${Math.max(0, Math.min(win.innerHeight - 44, rect.top + next.clientY - originY))}px`;
        host.style.bottom = "auto";
      }
      function finish() {
        doc.removeEventListener("pointermove", move, true);
        doc.removeEventListener("pointerup", finish, true);
        doc.removeEventListener("pointercancel", finish, true);
        endDrag = null;
      }
      endDrag = finish;
      doc.addEventListener("pointermove", move, true);
      doc.addEventListener("pointerup", finish, true);
      doc.addEventListener("pointercancel", finish, true);
      event.preventDefault();
    });
    const pending = takeLaunch();
    if (pending) runTest(pending);
    else refresh(true);
    const interval = win.setInterval(() => { if (!picker) refresh(); }, 700);
    return {
      version: VERSION,
      setUpdateStatus(text) {showUpdate(text);},
      show() { setExpanded(true); },
      destroy() { auto = false; runId += 1; if (picker) picker(); if (endDrag) endDrag(); win.clearInterval(interval); host.remove(); delete win.__localPluHelper; },
    };
  }

  return { VERSION, CATALOG_REVISION, installedStatus, checkDeveloperPin, compareVersion, validateRelease, checkCatalogUpdate, downloadCatalog, downloadRuntime, compileRuntime, updateError:describeUpdateError, parseCatalogPayload, DEFAULT_SELECTORS, configuredSelector, resolveKeypad, normalize, articleName, normalizeArticleName, validateCodes, matchCatalog, resolveCatalog, mergeLearningRecords, isCurrentCandidate, initializeCatalogState, createAutofill, readProduct, createArticleReader, readDisplay, fillField, createElementPicker, isErrorMessage, waitForAdvance, pressConfirmation, waitForConfirmButton, mount };
});
