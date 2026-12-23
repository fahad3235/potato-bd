"use strict";
const P=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":JSON.stringify(a)+" != "+JSON.stringify(b));};
const ok=(n,c)=>eq(n,!!c,true);
eq("8 facts",P.FACTS.length,8);eq("8 types",P.TYPES.length,8);eq("6 quality",P.QUALITY.length,6);eq("8 quiz",P.QUIZ.length,8);
for(const f of [...P.FACTS,...P.QUALITY]){ok(f.id+" en",f.en.t&&f.en.b&&f.en.s);ok(f.id+" bn",f.bn.t&&f.bn.b&&f.bn.s);}
for(const t of P.TYPES){ok(t.id+" names",t.en.n&&t.bn.n&&t.en.d&&t.bn.d);}
for(const q of P.QUIZ){eq("quiz opts",q.en.o.length,4);eq("quiz bn opts",q.bn.o.length,4);ok("quiz answer range",q.answer>=0&&q.answer<4);ok("quiz why",q.en.why&&q.bn.why);}
eq("bnNum",P.bnNum("2026"),"২০২৬");
eq("kitchen bhorta 4",P.kitchenCalc("bhorta",4),{grams:600,potLow:4,potHigh:6});
eq("kitchen soup 4",P.kitchenCalc("soup",4),{grams:320,potLow:3,potHigh:4});
ok("kitchen bad dish",P.kitchenCalc("x",4).error);ok("kitchen 0",P.kitchenCalc("curry",0).error);ok("kitchen 201",P.kitchenCalc("curry",201).error);ok("kitchen fractional",P.kitchenCalc("curry",2.5).error);
const f=P.fieldCalc(100,25,"diamant");eq("field ha",f.ha,0.4047);
eq("field yield diamant",[f.yieldLow,f.yieldHigh],[10117,14164]);eq("field value",[f.valueLow,f.valueHigh],[252925,354100]);
ok("field bad dec",P.fieldCalc(0,25,"diamant").error);ok("field bad var",P.fieldCalc(10,25,"x").error);
ok("field form not variety",P.fieldCalc(10,25,"seed").error);ok("field bad price",P.fieldCalc(10,-1,"diamant").error);
eq("loss cold",P.lossCalc(1000,"cold"),{lostLow:50,lostHigh:100,remainLow:900,remainHigh:950});
eq("loss home",P.lossCalc(1000,"home"),{lostLow:200,lostHigh:350,remainLow:650,remainHigh:800});
ok("loss bad kg",P.lossCalc(0,"cold").error);ok("loss bad scenario",P.lossCalc(10,"x").error);
eq("store calc",P.storeCalc(10,400,6),{total:24000,perKg:40});
ok("store bad sacks",P.storeCalc(0,400,6).error);ok("store bad months",P.storeCalc(10,400,25).error);ok("store fractional sacks",P.storeCalc(1.5,400,6).error);
eq("nutrition 100g",P.nutritionCalc(100),{kcal:77,protein:2.1,carbs:17.5,fibre:2.2,vitC:19.7,potassium:421});
eq("nutrition 200g kcal",P.nutritionCalc(200).kcal,154);ok("nutrition bad",P.nutritionCalc(0).error);
const today="2026-12-23";
eq("log valid",P.validateLog({kind:"buy",form:"table",grams:1000,tk:25,date:today},today),null);
ok("log future",P.validateLog({kind:"buy",form:"table",grams:1,tk:0,date:"2027-01-01"},today));
ok("log bad kind",P.validateLog({kind:"press",form:"table",grams:1,tk:0,date:today},today));
ok("log bad form",P.validateLog({kind:"buy",form:"paste",grams:1,tk:0,date:today},today));
ok("log bad grams",P.validateLog({kind:"buy",form:"seed",grams:0,tk:0,date:today},today));
eq("totals",P.totals([{kind:"buy",grams:1000,tk:25},{kind:"sell",grams:500,tk:40},{kind:"store",grams:300,tk:0}]),
 {count:3,buy:1000,harvest:0,store:300,sell:500,spent:25,earned:40});
eq("import valid",P.validateImport({app:"potato-bd",version:1,log:[],favs:["diamant"],best:3},today),null);
ok("import wrong app",P.validateImport({app:"onion-bd",version:1,log:[]},today));
ok("import bad fav",P.validateImport({app:"potato-bd",version:1,log:[],favs:["zzz"]},today));
ok("import bad best",P.validateImport({app:"potato-bd",version:1,log:[],best:99},today));
console.log(`${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
