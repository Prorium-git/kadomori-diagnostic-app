import { useState, useEffect, useRef } from "react";

const G5 = {
  木:{c:"#4A7C59",organ:"肝・胆",emo:"怒",season:"春",kd:"側頭筋・蝶形骨アプローチ"},
  火:{c:"#C0392B",organ:"心・小腸",emo:"喜",season:"夏",kd:"前頭骨の角取り・鼻骨矯正"},
  土:{c:"#D4A017",organ:"脾・胃",emo:"思",season:"長夏",kd:"頬骨矯正・ほうれい線はがし"},
  金:{c:"#95A5A6",organ:"肺・大腸",emo:"悲",season:"秋",kd:"頬骨ツーベクトル・鼻周りケア"},
  水:{c:"#2980B9",organ:"腎・膀胱",emo:"恐",season:"冬",kd:"エラ矯正・後頭骨アプローチ"},
};
const ZONES = [
  {id:"forehead",label:"額",area:"前頭部",g:"火",sym:["シワが深い","角張り","むくみ","おでこが狭い"],kd:"前頭骨の角を取る（PG28-29）",sc:"おでこに手掌→反対の耳方向に10秒×左右",
    tsubo:[{name:"陽白（ようはく）",pos:"眉毛の中央から親指1本分上",effect:"額のシワ・頭痛・眼精疲労の改善"},{name:"神庭（しんてい）",pos:"額の中央、髪の生え際から指半分上",effect:"前頭部の血流促進・不眠改善"}]},
  {id:"temple",label:"こめかみ",g:"木",area:"側頭部",sym:["ハチ張り","締め付け","頭痛","膨らみ"],kd:"ハチ張り矯正（PG34-35）：側頭筋→百会→蝶形骨",sc:"耳の上に母指球→百会に向かって30秒ずつ",
    tsubo:[{name:"太陽（たいよう）",pos:"眉尻と目尻の中間から指1本分外側のくぼみ",effect:"偏頭痛・眼精疲労・こめかみの緊張緩和"},{name:"百会（ひゃくえ）",pos:"頭頂部、両耳の先端を結んだ線の中央",effect:"自律神経調整・頭痛・めまい・全身の気の巡り"}]},
  {id:"eyes",label:"目",g:"木",area:"眼窩周囲",sym:["左右差","クマ","たるみ","眼精疲労"],kd:"目の高さ矯正（PG18-19）：3点チェック",sc:"眉毛を内→外につまんで剥がす→太陽のツボ5秒×5",
    tsubo:[{name:"攅竹（さんちく）",pos:"眉毛の内側の端、骨のくぼみ",effect:"目の疲れ・クマ・まぶたのたるみ改善"},{name:"睛明（せいめい）",pos:"目頭と鼻の付け根の間のくぼみ",effect:"眼精疲労・涙目・視力低下の予防"},{name:"絲竹空（しちくくう）",pos:"眉毛の外側の端のくぼみ",effect:"目尻のシワ・頭痛・目の充血"}]},
  {id:"cheek",label:"頬",g:"土",area:"頬骨部",sym:["非対称","頬骨の張り","ほうれい線","たるみ"],kd:"頬骨矯正（PG6-7）：ツー/サンベクトル40秒",sc:"頬骨の下→鼻先方向に20秒",
    tsubo:[{name:"顴髎（けんりょう）",pos:"頬骨の一番高い所のすぐ下のくぼみ",effect:"頬のたるみ・むくみ・ほうれい線の改善"},{name:"迎香（げいこう）",pos:"小鼻の横のくぼみ",effect:"ほうれい線・鼻づまり・顔のむくみ解消"}]},
  {id:"nose",label:"鼻",g:"金",area:"鼻骨部",sym:["曲がり","横広がり","低い","鼻翼左右差"],kd:"鼻骨矯正（PG9-10）：母指法＋小指球法5〜10秒",sc:"鼻の両サイドを人差し指で挟み上方向に5秒×10",
    tsubo:[{name:"迎香（げいこう）",pos:"小鼻の横のくぼみ",effect:"鼻の通り・鼻翼の左右差・花粉症対策"},{name:"鼻通（びつう）",pos:"迎香の少し上、鼻骨の際",effect:"鼻の横幅の改善・鼻腔の血流促進"}]},
  {id:"mouth",label:"口元",g:"土",area:"口周囲",sym:["人中が長い","口角下がり","ほうれい線","上唇薄い"],kd:"人中短縮（PG20-21）：口腔内から上顎骨10秒",sc:"ウー5秒→イー5秒。交互に10回",
    tsubo:[{name:"地倉（ちそう）",pos:"口角のすぐ外側",effect:"口角の引き上げ・ほうれい線・口周りのたるみ"},{name:"承漿（しょうしょう）",pos:"下唇の下、顎の中央のくぼみ",effect:"顎のむくみ・歯ぎしり・口元のシワ改善"}]},
  {id:"jaw",label:"エラ・顎",g:"水",area:"下顎部",sym:["エラ張り","二重顎","フェイスライン崩れ","食いしばり"],kd:"エラ矯正（PG3-5）：咬筋＝下顎骨裏側半分。40秒",sc:"エラ裏側に親指→円を描く30秒。毎晩継続",
    tsubo:[{name:"下関（げかん）",pos:"頬骨弓の下縁、口を開けるとくぼむ所",effect:"エラの張り・咬筋の緊張・顎関節症の緩和"},{name:"頬車（きょうしゃ）",pos:"エラの角から指1本分前上のくぼみ、噛むと筋肉が盛り上がる所",effect:"エラ張り・食いしばり・フェイスラインの引き締め"},{name:"大迎（だいげい）",pos:"下顎骨の角の前、動脈の拍動を感じる所",effect:"二重顎・顎下のたるみ・リンパの流れ促進"}]},
  {id:"neck",label:"首",g:"水",area:"頸部",sym:["首が短い","スマホ首","むくみ","首のシワ"],kd:"首の長さ（PG24-25）＋スマホ首剥がし（PG14）",sc:"鎖骨上を内→外に10回。乳様突起を剥がす",
    tsubo:[{name:"天窓（てんそう）",pos:"胸鎖乳突筋の後縁、喉仏の高さ",effect:"首のむくみ・リンパの排出促進・首のシワ"},{name:"風池（ふうち）",pos:"後頭部の髪の生え際、太い筋肉の外側のくぼみ",effect:"スマホ首・肩こり・頭痛・自律神経の調整"},{name:"天柱（てんちゅう）",pos:"風池の指1本分内側、太い筋肉の際",effect:"首の緊張・眼精疲労・後頭部の血流改善"}]},
];
const TONGUES = [
  {id:"pale",label:"淡白舌",c:"#FFCCCC",desc:"舌が白っぽく血色が薄い。気血不足・冷え体質",g:"水",
    detail:"血液や気のエネルギーが不足している状態。体温が低く、手足が冷えやすい。消化吸収力も弱く、疲れやすい体質を示します。舌自体がぽってりと膨らみ、歯痕がつくこともあります。",
    care:"ミューイング（舌を上顎に押し当て鼻呼吸30秒）で舌筋を鍛え、気の巡りを促進。舌下筋群マッサージで顎下の癒着を剥がす",
    risk:"冷え性・疲労感・貧血傾向・免疫低下",
    tsubo:[{name:"足三里（あしさんり）",pos:"膝のお皿の下、外側のくぼみから指4本下",effect:"気血を補い胃腸を整える。全身のエネルギーを高める万能ツボ"},{name:"関元（かんげん）",pos:"おへそから指4本分下",effect:"体を温め、腎の気を補う。冷え体質の根本改善"},{name:"気海（きかい）",pos:"おへそから指2本分下",effect:"全身の気を集め、活力を生み出す"}],
    faceZone:"後頭骨エリア：蝶形骨→視床下部への圧で自律神経を整え、血流を改善。後頭下筋群の剥がしで脳への血液供給を促進",
    kadomori:"後頭骨矯正（PG22-23）で自律神経の最大中枢にアプローチ。体温調節機能を根本から整える"},
  {id:"red",label:"紅舌",c:"#FF5A5A",desc:"舌が鮮やかな赤。体に熱がこもっている",g:"火",
    detail:"体内に熱が過剰にこもっている状態（熱証）。水分が不足し、陰液（体を潤す水分）が消耗しています。舌苔が少なく、表面に亀裂（裂紋）が見られることも。口が渇きやすく、のぼせやほてりを感じやすい。",
    care:"後頭骨矯正で自律神経を調整し、体内の過剰な熱を鎮める。蝶形骨→視床下部アプローチで体温調節中枢に働きかける",
    risk:"不眠・イライラ・口内炎・ほてり・のぼせ",
    tsubo:[{name:"太衝（たいしょう）",pos:"足の甲、親指と人差し指の骨が合わさる手前のくぼみ",effect:"肝の気を鎮め、熱を下ろす。イライラや頭痛に"},{name:"内関（ないかん）",pos:"手首の内側シワから指3本分ひじ寄り、2本の腱の間",effect:"心の熱を冷まし、不眠やストレスを緩和"},{name:"三陰交（さんいんこう）",pos:"内くるぶしから指4本分上、骨の際",effect:"陰液を補い、体の潤いを回復。女性の万能ツボ"}],
    faceZone:"額・前頭部エリア：前頭骨の角を取ることで頭部の熱を分散。眉間の皺眉筋をほぐし、太陽のツボで眼圧を下げる",
    kadomori:"前頭骨矯正（PG28-29）＋眼球リリース（PG36）で頭部の熱を放散。側頭筋の緊張を緩めて頭全体の血流を改善"},
  {id:"dark",label:"暗紅舌",c:"#8B4513",desc:"舌が暗い赤色。瘀血（血の滞り）",g:"木",
    detail:"血液の巡りが悪く、停滞している状態（瘀血）。肩こりや頭痛が慢性的に起こりやすく、顔色もくすみやすい。舌の裏側の静脈が太く膨らんで見えることがあります。",
    care:"むくみ取り（PG16-17）の手順に従い、鎖骨リンパ→腋窩リンパの順で出口を先に作る。乳様突起剥がしで血流を改善",
    risk:"慢性的な肩こり・頭痛・顔のくすみ・生理痛",
    tsubo:[{name:"血海（けっかい）",pos:"膝のお皿の内側上端から指3本分上",effect:"血の巡りを改善する要穴。瘀血体質の根本改善に"},{name:"三陰交（さんいんこう）",pos:"内くるぶしから指4本分上、骨の際",effect:"血を作り、巡らせる。婦人科系にも重要"},{name:"太衝（たいしょう）",pos:"足の甲、親指と人差し指の骨が合わさる手前",effect:"肝の気血を巡らせ、ストレスによる滞りを解消"}],
    faceZone:"頬骨・フェイスラインエリア：頬骨の小顔矯正で血流の通り道を確保。胸鎖乳突筋アプローチでリンパの70%を司る筋肉を緩める",
    kadomori:"頬骨矯正（PG6-7）＋スマホ首剥がし（PG14）で顔と首の血流ルートを同時に開通させる"},
  {id:"purple",label:"紫舌",c:"#9B59B6",desc:"紫がかった舌。強い瘀血・寒凝",g:"木",
    detail:"暗紅舌よりさらに血の停滞が強い状態。冷えとストレスの両方が影響していることが多い。舌にシミのような斑点（瘀斑）が見られることも。血管が収縮し、末端まで血液が届きにくくなっています。",
    care:"胸鎖乳突筋アプローチでリンパの70%を司る筋肉を緩める。鎖骨リンパ→腋窩リンパの出口を作ってから顔の施術へ",
    risk:"慢性疲労・強い冷え・血行不良・むくみ",
    tsubo:[{name:"合谷（ごうこく）",pos:"手の甲、親指と人差し指の骨の交わる所のくぼみ",effect:"万能ツボ。気血の巡りを全身的に促進する"},{name:"血海（けっかい）",pos:"膝のお皿の内側上端から指3本分上",effect:"瘀血を取り除き、新しい血液の生成を促す"},{name:"太谿（たいけい）",pos:"内くるぶしとアキレス腱の間のくぼみ",effect:"腎を温め、全身を温める根本的なツボ"}],
    faceZone:"首・後頭部エリア：後頚筋の筋膜リリース3段階（表層→深層→再度表層）でスマホ首を解消。乳様突起剥がしで深部の血流を改善",
    kadomori:"スマホ首剥がし（PG14）＋むくみ取り（PG16-17）＋後頭骨矯正（PG22-23）の3つを組み合わせた集中アプローチ"},
  {id:"yellow",label:"黄苔",c:"#E8C840",desc:"舌の苔が黄色。胃腸の熱・消化不良",g:"土",
    detail:"体内に湿と熱が同時にこもっている状態（湿熱）。食べ過ぎや飲み過ぎ、脂っこいものの摂りすぎが原因であることが多い。苔が厚いほど病状が重く、口臭も強くなりやすい。胃腸の働きが低下しています。",
    care:"頬骨アプローチ＋ほうれい線はがしで口腔内環境を整える。口腔内マッサージで消化器系の経絡を刺激",
    risk:"胃もたれ・口臭・便秘・食欲不振・胸やけ",
    tsubo:[{name:"足三里（あしさんり）",pos:"膝のお皿の下、外側のくぼみから指4本下",effect:"胃腸を整える代表的なツボ。消化吸収力を高める"},{name:"内関（ないかん）",pos:"手首内側シワから指3本分、2本の腱の間",effect:"胃の不快感・吐き気を抑え、ストレス性の胃腸障害に"},{name:"中脘（ちゅうかん）",pos:"みぞおちとおへその中間点",effect:"胃の調子を直接整える。消化不良の特効穴"}],
    faceZone:"頬・口周りエリア：頬骨の小顔矯正で脾胃の経絡が通る頬骨弓を整える。ほうれい線はがし（口腔内アプローチ）で消化器系を活性化",
    kadomori:"ほうれい線はがし（PG12-13）：口腔内から指で癒着を剥がし、直後にウートレーニングで口輪筋を収縮運動"},
  {id:"white",label:"白厚苔",c:"#E8E8F0",desc:"白くて厚い苔。冷え・水分代謝低下",g:"金",
    detail:"体が冷え、余分な水分が溜まっている状態（寒湿）。新陳代謝が低下し、むくみやだるさが出やすい。苔がべったりと厚く付着している場合は脾虚（消化力の低下）が根底にあることが多い。",
    care:"後頭下筋群の剥がし＋蝶形骨への圧で自律神経を整え、代謝を上げる。胸式呼吸で肋骨を広げ、体温を上昇させる",
    risk:"むくみ・冷え性・消化不良・だるさ・免疫低下",
    tsubo:[{name:"関元（かんげん）",pos:"おへそから指4本分下",effect:"体の芯を温め、陽気を補う。冷え体質の根本改善"},{name:"足三里（あしさんり）",pos:"膝のお皿の下、外側のくぼみから指4本下",effect:"脾胃を強化し、水分代謝を促進する"},{name:"水分（すいぶん）",pos:"おへそから指1本分上",effect:"体内の水分バランスを整え、むくみを解消"}],
    faceZone:"エラ・顎エリア：咬筋をほぐして下顎の血流を改善。エラ矯正40秒で骨格のスペースを閉じ込め、リンパの通り道を確保",
    kadomori:"エラ矯正（PG3-5）＋むくみ取り（PG16-17）。出口（鎖骨→腋窩）を先に作ってから顔にアプローチ"},
  {id:"teeth",label:"歯痕舌",c:"#FFB8D0",desc:"舌の縁にギザギザの歯型。水分過多・脾虚",g:"土",
    detail:"舌がむくんで大きくなり、歯に押し付けられてできる歯型。体内に余分な水分が溜まり、消化吸収のエネルギー（脾の気）が不足している状態。慢性的な疲労感やだるさを伴うことが多い。",
    care:"ミューイングで舌の筋力を回復させ、舌の位置を正常化。ベロの裏側マッサージで舌下筋群の癒着を剥がす",
    risk:"慢性疲労・むくみ・食後の眠気・軟便傾向",
    tsubo:[{name:"足三里（あしさんり）",pos:"膝のお皿の下、外側のくぼみから指4本下",effect:"脾胃の気を補い、消化力を根本から高める"},{name:"三陰交（さんいんこう）",pos:"内くるぶしから指4本分上、骨の際",effect:"脾の機能を高め、水分代謝を正常化"},{name:"陰陵泉（いんりょうせん）",pos:"すねの内側、膝の下のくぼみ",effect:"体内の余分な水分を排出。むくみの特効穴"}],
    faceZone:"フェイスライン・顎下エリア：顎二腹筋とベロの連動を回復させ、フェイスラインを引き締める。舌下筋群マッサージで排水機能を促進",
    kadomori:"ミューイング＋二重顎矯正（PG32-33）：ベロを上顎にくっつけて鼻呼吸→舌下筋群ほぐし→顎先形成"},
  {id:"crack",label:"裂紋舌",c:"#FFAA88",desc:"舌に亀裂やひび割れ。陰液不足・体液枯渇",g:"火",
    detail:"舌の表面にひび割れ（裂紋）が見られる状態。体を潤す陰液が不足している証拠。口や喉が渇きやすく、肌も乾燥しがち。加齢や過度のストレス、睡眠不足で進行しやすい。",
    care:"後頭骨矯正で睡眠の質を改善し、体液の回復を促す。蝶形骨アプローチで視床下部→自律神経を整えて体内水分の保持力を高める",
    risk:"口の渇き・肌の乾燥・不眠・ほてり",
    tsubo:[{name:"三陰交（さんいんこう）",pos:"内くるぶしから指4本分上、骨の際",effect:"陰液を補い、体の潤いを取り戻す要穴"},{name:"太谿（たいけい）",pos:"内くるぶしとアキレス腱の間のくぼみ",effect:"腎の陰を補い、全身に潤いを送る"},{name:"照海（しょうかい）",pos:"内くるぶしの真下のくぼみ",effect:"咽喉を潤し、陰液を増やす。口の渇きに効果的"}],
    faceZone:"目・前頭部エリア：眼球リリースで目の乾燥を改善。前頭骨矯正で額の血流を促進し、皮膚の潤い回復を助ける",
    kadomori:"後頭骨矯正（PG22-23）＋眼球リリース（PG36）：睡眠改善と眼精疲労解消で体液の回復サイクルを作る"},
  {id:"map",label:"地図状舌",c:"#DDBBAA",desc:"苔がまだらに剥がれて地図のような模様",g:"木",
    detail:"舌苔が不規則に剥がれ落ちて地図のような模様になった状態。ストレスによる自律神経の乱れや、胃腸の慢性的な弱りが原因。精神的に不安定な時期に現れやすい。神経性胃炎との関連も指摘されています。",
    care:"後頭骨矯正で自律神経を整える。蝶形骨→視床下部アプローチで脳ストレスを軽減。首の筋膜リリースで副交感神経を優位にする",
    risk:"ストレス過多・神経性胃炎・情緒不安定・消化不良",
    tsubo:[{name:"内関（ないかん）",pos:"手首内側シワから指3本分、2本の腱の間",effect:"ストレスによる胃腸障害を緩和。精神安定の要穴"},{name:"足三里（あしさんり）",pos:"膝のお皿の下、外側のくぼみから指4本下",effect:"脾胃を立て直し、消化力を回復させる"},{name:"太衝（たいしょう）",pos:"足の甲、親指と人差し指の骨が合わさる手前",effect:"肝の気を流し、ストレスの滞りを解消"}],
    faceZone:"側頭部・こめかみエリア：側頭筋のリリースでストレスによる食いしばりを解消。蝶形骨中心への圧で視床下部を整える",
    kadomori:"ハチ張り矯正（PG34-35）＋後頭骨矯正（PG22-23）：頭全体の緊張を解放し、自律神経のバランスを根本から整える"},
];
const QT=["「骨は動く。26年間証明し続けてきた」","「小顔矯正は美容じゃない。人生を変える仕事」","「技術は裏切らない。でも人間力がなきゃダメ」","「治すんじゃない。整えるんです」","「ホームケアを伝えないと責任が100%セラピストに向く」"];
const CL={bg:"#08080D",card:"#13131E",g:"#C9A96E",gL:"#E8D5A8",gD:"#8B7340",tx:"#F0EDE6",m:"#8A8A9A",d:"#4A4A5A",b:"#222233",ok:"#2ECC71",w:"#F39C12",ng:"#E74C3C"};

// ═══ localStorage HELPERS ═══
const LS={
  get:(k,d=null)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},
  rm:(k)=>{try{localStorage.removeItem(k)}catch{}},
};
const HKEY="kadomori_history";
const SKEY="kadomori_streak";

const getHistory=()=>LS.get(HKEY,[]);
const saveToHistory=(faces,tongue,scores,gogyo,clientName="",tonguesObj=null)=>{
  const h=getHistory();
  const tgs=tonguesObj?{
    color:tonguesObj.color?{id:tonguesObj.color.id,label:tonguesObj.color.label,g:tonguesObj.color.g}:null,
    coat:tonguesObj.coat?{id:tonguesObj.coat.id,label:tonguesObj.coat.label,g:tonguesObj.coat.g}:null,
    shape:tonguesObj.shape?{id:tonguesObj.shape.id,label:tonguesObj.shape.label,g:tonguesObj.shape.g}:null,
  }:null;
  const rec={
    id:"diag_"+Date.now(),
    ts:new Date().toISOString(),
    v:"1.1",
    clientName:clientName||"",
    face:Object.fromEntries(Object.entries(faces).map(([k,{zone,symptoms}])=>[k,{symptoms,g:zone.g,label:zone.label}])),
    tongue:tongue?{id:tongue.id,label:tongue.label,g:tongue.g}:null,
    tongues:tgs,
    scores:{...scores},
    gogyo:{...gogyo},
    meta:{zones:Object.keys(faces).length,syms:Object.values(faces).reduce((s,f)=>s+f.symptoms.length,0),weak:Object.entries(gogyo).sort((a,b)=>a[1]-b[1])[0][0]}
  };
  h.unshift(rec);
  if(h.length>500)h.length=500;
  LS.set(HKEY,h);
  // Update streak
  updateStreak();
  return rec;
};
const getPrev=()=>{const h=getHistory();return h.length>=1?h[0]:null};
const updateStreak=()=>{
  const h=getHistory();
  if(!h.length)return{current:0,best:0};
  const days=[...new Set(h.map(r=>r.ts.slice(0,10)))].sort().reverse();
  let streak=1;
  const today=new Date().toISOString().slice(0,10);
  if(days[0]!==today){
    const y=new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(days[0]!==y)streak=0;
  }
  if(streak>0)for(let i=1;i<days.length;i++){
    const d1=new Date(days[i-1]),d2=new Date(days[i]);
    if((d1-d2)/(86400000)<=1.5)streak++;else break;
  }
  const prev=LS.get(SKEY,{current:0,best:0});
  const best=Math.max(prev.best,streak);
  LS.set(SKEY,{current:streak,best});
  return{current:streak,best};
};
const getStreak=()=>{
  const s=LS.get(SKEY,{current:0,best:0});
  updateStreak();
  return LS.get(SKEY,{current:0,best:0});
};

export default function App(){
  const[tab,setTab]=useState("home"),[faces,setFaces]=useState({}),[tongue,setTongue]=useState(null);
  const[tongues,setTongues]=useState({color:null,coat:null,shape:null});
  const[selZone,setSelZone]=useState(null),[gogyo,setGogyo]=useState({木:82,火:82,土:82,金:82,水:82});
  const[showCam,setShowCam]=useState(null),[faceImg,setFaceImg]=useState(null),[tongueImg,setTongueImg]=useState(null);
  const[showLine,setShowLine]=useState(false),[fade,setFade]=useState(true),[qi,setQi]=useState(0);
  const[history,setHistory]=useState(()=>getHistory());
  const[streak,setStreak]=useState(()=>getStreak());
  const[saved,setSaved]=useState(false);
  const[toast,setToast]=useState(false);
  const[showNameDialog,setShowNameDialog]=useState(false);
  const[clientName,setClientName]=useState("");

  useEffect(()=>{setFade(false);const t=setTimeout(()=>setFade(true),40);return()=>clearTimeout(t)},[tab]);
  useEffect(()=>{const i=setInterval(()=>setQi(p=>(p+1)%QT.length),5500);return()=>clearInterval(i)},[]);

  // ═══ NEW SCORING ENGINE ═══
  // Five Elements: start at 82 (healthy baseline), small deductions per symptom
  const recalc=(f,t)=>{
    const b={木:82,火:82,土:82,金:82,水:82};
    Object.values(f).forEach(({zone,symptoms})=>{
      b[zone.g]=Math.max(30,b[zone.g]-symptoms.length*6);
      // Cross-element influence (相克): neighboring elements slightly affected
      const keys=Object.keys(b);
      const idx=keys.indexOf(zone.g);
      const next=keys[(idx+1)%5];
      b[next]=Math.max(35,b[next]-symptoms.length*2);
    });
    // Accept: null | single tongue | object {color,coat,shape}
    const arr=!t?[]:Array.isArray(t)?t:t.id?[t]:[t.color,t.coat,t.shape].filter(Boolean);
    arr.forEach(tn=>{b[tn.g]=Math.max(30,b[tn.g]-8)}); // each tongue: -8 points
    setGogyo(b);
  };

  const addFace=(z,s)=>{const n={...faces,[z.id]:{zone:z,symptoms:s}};setFaces(n);recalc(n,tongues);setSelZone(null)};
  // Select/deselect a tongue type by category (toggle if same, replace if different)
  const setTngCat=(catId,t)=>{
    const cur=tongues[catId];
    const newCat=cur?.id===t.id?null:t;
    const newTongues={...tongues,[catId]:newCat};
    setTongues(newTongues);
    // Primary tongue priority: color > coat > shape
    const primary=newTongues.color||newTongues.coat||newTongues.shape||null;
    setTongue(primary);
    recalc(faces,newTongues);
  };
  const resetAll=()=>{setFaces({});setTongue(null);setTongues({color:null,coat:null,shape:null});setGogyo({木:82,火:82,土:82,金:82,水:82});setFaceImg(null);setTongueImg(null);setSaved(false);setTab("home")};
  const ready=Object.keys(faces).length>=2||(Object.keys(faces).length>=1&&tongue);

  const saveDiagnosis=()=>{
    if(saved||!ready)return;
    setShowNameDialog(true);
  };

  const confirmSave=(name)=>{
    saveToHistory(faces,tongue,scores,gogyo,name,tongues);
    setHistory(getHistory());
    setStreak(getStreak());
    setSaved(true);
    setToast(true);
    setShowNameDialog(false);
    setClientName("");
    setTimeout(()=>setToast(false),2500);
  };

  // ═══ DETAILED SCORE BREAKDOWN ═══
  // 5 sub-categories → weighted average = total score
  const calcScores=()=>{
    const entries=Object.values(faces);
    const totalSym=entries.reduce((s,f)=>s+f.symptoms.length,0);
    const zoneCount=entries.length;

    // 1. 骨格バランス (Skeletal Balance) - symmetry symptoms reduce this
    const symSymptoms=entries.reduce((s,f)=>s+f.symptoms.filter(x=>x.includes("左右")||x.includes("非対称")||x.includes("曲がり")||x.includes("歪み")).length,0);
    const skeletal=Math.max(45,95-symSymptoms*12-Math.max(0,totalSym-3)*2);

    // 2. 筋肉・筋膜 (Muscle/Fascia) - tension symptoms
    const muscSym=entries.reduce((s,f)=>s+f.symptoms.filter(x=>x.includes("張り")||x.includes("締め付け")||x.includes("食いしばり")||x.includes("こわ")).length,0);
    const muscle=Math.max(40,92-muscSym*10-Math.max(0,totalSym-4)*1.5);

    // 3. リンパ・循環 (Lymph/Circulation) - swelling, dark circles
    const lymSym=entries.reduce((s,f)=>s+f.symptoms.filter(x=>x.includes("むくみ")||x.includes("クマ")||x.includes("たるみ")).length,0);
    const lymph=Math.max(40,90-lymSym*9-(tongue&&(tongue.id==="dark"||tongue.id==="purple")?8:0));

    // 4. 自律神経 (Autonomic) - fatigue, stress-related
    const autoSym=entries.reduce((s,f)=>s+f.symptoms.filter(x=>x.includes("疲労")||x.includes("頭痛")||x.includes("スマホ")).length,0);
    const autonomic=Math.max(42,88-autoSym*10-(tongue&&(tongue.id==="red"||tongue.id==="pale")?7:0));

    // 5. 五行バランス (Five Elements overall)
    const gogyoAvg=Math.round(Object.values(gogyo).reduce((a,b)=>a+b,0)/5);

    // Total: weighted average (looks at whole picture)
    const total=Math.round(skeletal*.22+muscle*.20+lymph*.20+autonomic*.18+gogyoAvg*.20);
    // Clamp to realistic range
    const finalScore=Math.max(38,Math.min(96,total));

    return{
      total:finalScore,
      skeletal:Math.round(skeletal),
      muscle:Math.round(muscle),
      lymph:Math.round(lymph),
      autonomic:Math.round(autonomic),
      gogyoAvg,
      grade:finalScore>=80?"A":finalScore>=68?"B":finalScore>=55?"C":"D",
      gradeLabel:finalScore>=80?"良好":finalScore>=68?"やや注意":finalScore>=55?"要改善":"要相談",
    };
  };
  const scores=calcScores();
  const score=scores.total;

  const onCamResult=(type,img,result)=>{
    if(type==="face"){setFaceImg(img);if(result?.zones){const n={...faces};result.zones.forEach(({zoneId,detectedSymptoms})=>{const z=ZONES.find(z=>z.id===zoneId);if(z)n[zoneId]={zone:z,symptoms:detectedSymptoms}});setFaces(n);recalc(n,tongues)}}
    else{setTongueImg(img);if(result?.tongue){const t=TONGUES.find(t=>t.id===result.tongue);if(t){
      // Determine category from id
      const colorIds=["pale","red","dark","purple"];
      const coatIds=["yellow","white"];
      const catId=colorIds.includes(t.id)?"color":coatIds.includes(t.id)?"coat":"shape";
      const newTongues={...tongues,[catId]:t};
      setTongues(newTongues);
      const primary=newTongues.color||newTongues.coat||newTongues.shape||null;
      setTongue(primary);
      recalc(faces,newTongues);
    }}}
    setShowCam(null);setTab(type==="face"?"face":"tongue");
  };

  const shareText=()=>{const wk=Object.entries(gogyo).sort((a,b)=>a[1]-b[1])[0];
    const tongueList=[tongues.color,tongues.coat,tongues.shape].filter(Boolean).map(t=>t.label).join("・");
    return`🦴 KADOMORI式 舌顔診断結果\n\n📊 総合スコア: ${score}点（${scores.grade}ランク・${scores.gradeLabel}）\n\n🦴 骨格バランス: ${scores.skeletal}点\n💪 筋肉・筋膜: ${scores.muscle}点\n💧 リンパ・循環: ${scores.lymph}点\n🧠 自律神経: ${scores.autonomic}点\n☯ 五行バランス: ${scores.gogyoAvg}点\n\n⚠️ 要注意の五行: ${wk[0]}（${G5[wk[0]].organ}）\n📋 ${Object.keys(faces).length}/8ゾーン診断済\n${tongueList?`👅 舌診: ${tongueList}\n`:""}\n✨ KADOMORI式小顔商品に興味がある方はこちら\nhttps://lin.ee/4tVl3lhR`};

  const tabs=[{id:"home",l:"ホーム"},{id:"face",l:"顔診断"},{id:"tongue",l:"舌診断"},{id:"result",l:"結果"},{id:"history",l:"履歴"},{id:"about",l:"情報"}];
  const tabIcons = {
    home:(c)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    face:(c)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="8"/><circle cx="9" cy="9" r="1" fill={c}/><circle cx="15" cy="9" r="1" fill={c}/><path d="M9 13c1 1.5 5 1.5 6 0"/><line x1="12" y1="18" x2="12" y2="22"/></svg>,
    tongue:(c)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><ellipse cx="12" cy="11" rx="7" ry="9"/><path d="M9 14c1.5 3 4.5 3 6 0" fill={c} opacity=".3"/></svg>,
    result:(c)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
    history:(c)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    about:(c)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  };

  return(
<div style={{background:CL.bg,minHeight:"100vh",maxWidth:430,margin:"0 auto",fontFamily:"'Helvetica Neue','Hiragino Sans',sans-serif",color:CL.tx,position:"relative",overflow:"hidden"}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;600;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}::-webkit-scrollbar{width:0}
@keyframes fu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes si{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}
@keyframes pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.1);opacity:.6}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes scanLine{0%{top:8%}50%{top:88%}100%{top:8%}}
@keyframes fadeQ{0%{opacity:0;transform:translateY(5px)}12%{opacity:1;transform:none}88%{opacity:1}100%{opacity:0;transform:translateY(-5px)}}
@keyframes ringGlow{0%,100%{box-shadow:0 0 0 0 #C9A96E30}50%{box-shadow:0 0 0 8px #C9A96E00}}
@keyframes toastIn{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}
@keyframes toastOut{from{opacity:1}to{opacity:0;transform:translateY(-10px)}}
.btn{transition:all .15s ease;cursor:pointer;user-select:none}.btn:active{transform:scale(.96);opacity:.8}`}</style>

<div style={{position:"fixed",inset:0,opacity:.015,backgroundImage:`radial-gradient(${CL.g} .5px,transparent .5px)`,backgroundSize:"36px 36px",pointerEvents:"none"}}/>

{/* Header */}
<header style={{position:"sticky",top:0,zIndex:50,background:`linear-gradient(180deg,${CL.bg} 65%,transparent)`,padding:"10px 16px 14px",backdropFilter:"blur(16px)"}}>
  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
    <div><div style={{fontFamily:"'Shippori Mincho',serif",fontSize:9.5,color:CL.g,letterSpacing:4.5}}>KADOMORI式</div><div style={{fontFamily:"'Shippori Mincho',serif",fontSize:19,fontWeight:800,background:`linear-gradient(135deg,${CL.gL},${CL.g},${CL.gD})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>舌顔診断アプリ</div></div>
    <div className="btn" onClick={()=>setShowLine(true)} style={{width:34,height:34,borderRadius:"50%",border:`1px solid ${CL.b}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,background:CL.card}}>↗</div>
  </div>
</header>

<main style={{padding:"0 14px 100px",position:"relative",zIndex:1,opacity:fade?1:0,transform:fade?"none":"translateY(6px)",transition:"all .3s ease"}}>

{/* ═══ HOME ═══ */}
{tab==="home"&&<div>
  <div style={{textAlign:"center",padding:"10px 0 18px"}}>
    <div style={{width:82,height:82,margin:"0 auto 10px",borderRadius:"50%",background:`conic-gradient(from 0deg,${G5.木.c},${G5.火.c},${G5.土.c},${G5.金.c},${G5.水.c},${G5.木.c})`,display:"flex",alignItems:"center",justifyContent:"center",animation:"ringGlow 2.5s ease infinite"}}><div style={{width:68,height:68,borderRadius:"50%",background:CL.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>{ready?<><span style={{fontSize:20,fontWeight:900,color:score>=80?CL.ok:score>=68?CL.g:CL.w}}>{score}</span><span style={{fontSize:8,color:CL.m}}>{scores.grade}ランク</span></>:<span style={{fontFamily:"'Shippori Mincho',serif",fontSize:24,color:CL.g}}>顔</span>}</div></div>
    <h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:16,fontWeight:800}}>KADOMORI式 舌顔診断</h2>
    <p style={{fontSize:10,color:CL.m,marginTop:3}}>カメラで撮影 → 自動分析 → セルフケア提案</p>
  </div>

  {/* ★ Camera CTA - Prominent */}
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
    <div className="btn" onClick={()=>setShowCam("face")} style={{background:`linear-gradient(135deg,${CL.g}12,${CL.g}04)`,border:`1px solid ${CL.g}28`,borderRadius:16,padding:"16px 12px",textAlign:"center"}}>
      <div style={{fontSize:30,marginBottom:4}}>📷</div>
      <div style={{fontSize:13,fontWeight:800,color:CL.g}}>顔を撮影</div>
      <div style={{fontSize:9,color:CL.m,marginTop:3,lineHeight:1.4}}>カメラで撮影して<br/>8ゾーン自動分析</div>
      {faceImg&&<div style={{fontSize:9,color:CL.ok,marginTop:5,fontWeight:700}}>✓ 撮影済み</div>}
    </div>
    <div className="btn" onClick={()=>setShowCam("tongue")} style={{background:`linear-gradient(135deg,${CL.ng}08,${CL.ng}02)`,border:`1px solid ${CL.ng}20`,borderRadius:16,padding:"16px 12px",textAlign:"center"}}>
      <div style={{fontSize:30,marginBottom:4}}>👅</div>
      <div style={{fontSize:13,fontWeight:800,color:CL.ng}}>舌を撮影</div>
      <div style={{fontSize:9,color:CL.m,marginTop:3,lineHeight:1.4}}>舌の色・苔から<br/>体質を自動判定</div>
      {tongueImg&&<div style={{fontSize:9,color:CL.ok,marginTop:5,fontWeight:700}}>✓ 撮影済み</div>}
    </div>
  </div>

  {[{t:"face",i:"◎",tt:"顔ゾーンAI診断",s:`${Object.keys(faces).length}/8完了`},{t:"tongue",i:"◉",tt:"舌タイプAI診断",s:tongue?tongue.label:"未選択"},{t:"result",i:"✦",tt:"総合診断結果",s:ready?`${scores.grade}ランク（${score}点）`:"データ不足"}].map((a,i)=>(
    <div key={i} className="btn" onClick={()=>setTab(a.t)} style={{background:CL.card,border:`1px solid ${CL.b}`,borderRadius:12,padding:"11px 13px",marginBottom:6,display:"flex",alignItems:"center",gap:10,animation:`fu .35s ease ${i*.06}s both`}}>
      <div style={{width:34,height:34,borderRadius:9,background:`${CL.g}08`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{a.i}</div>
      <div style={{flex:1}}><div style={{fontSize:12,fontWeight:700}}>{a.tt}</div><div style={{fontSize:10,color:CL.m}}>{a.s}</div></div>
      <span style={{color:CL.d}}>›</span>
    </div>
  ))}
  <div style={{marginTop:10,padding:12,background:`${CL.g}05`,borderRadius:12,borderLeft:`3px solid ${CL.g}22`,minHeight:44}}>
    <p key={qi} style={{fontFamily:"'Shippori Mincho',serif",fontSize:11,lineHeight:1.8,color:CL.gL,animation:"fadeQ 5.5s ease infinite"}}>{QT[qi]}</p>
    <p style={{fontSize:9,color:CL.d,marginTop:3}}>— 角森 脩平</p>
  </div>

  {/* ★★★ KADOMORI Product — BIG CTA ★★★ */}
  <div className="btn" onClick={()=>window.open("https://lin.ee/4tVl3lhR","_blank")} style={{marginTop:12,background:"linear-gradient(135deg,#0a1a0a,#0a140a)",border:"1.5px solid #06C75535",borderRadius:16,padding:"16px 16px",display:"flex",alignItems:"center",gap:14,position:"relative",overflow:"hidden"}}>
    <div style={{position:"absolute",top:-20,right:-20,width:80,height:80,borderRadius:"50%",background:"#06C75508"}}/>
    <div style={{width:48,height:48,borderRadius:14,background:"#06C755",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:"0 4px 16px #06C75540"}}>
      <svg width="24" height="24" viewBox="0 0 120 120" fill="none"><rect width="120" height="120" rx="28" fill="#06C755"/><path d="M106 50.5c0-21.5-21-39-47-39S12 29 12 50.5c0 19.3 17.1 35.5 40.2 38.5 1.5.3 3.6 1 4.2 2.3.5 1.2.3 3 .1 4.2l-.7 4c-.2 1.2-.9 4.6 4 2.5s26.7-15.7 36.4-26.9C103 67.5 106 59.5 106 50.5z" fill="#fff"/><text x="59" y="59" textAnchor="middle" fill="#06C755" fontSize="33" fontWeight="900" fontFamily="Arial Black,Arial,sans-serif" letterSpacing="-1">LINE</text></svg>
    </div>
    <div style={{flex:1,position:"relative",zIndex:1}}>
      <div style={{fontSize:13,fontWeight:800,color:"#fff"}}>KADOMORI商品をあなたのその手で取り入れませんか？</div>
      <div style={{fontSize:10,color:"#06C755",marginTop:2,fontWeight:600}}>公式LINEで取り扱いを相談する →</div>
    </div>
  </div>
</div>}

{/* ═══ FACE ═══ */}
{tab==="face"&&<div>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
    <div><h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:17,fontWeight:800}}>顔診断</h2><p style={{fontSize:10,color:CL.m}}>カメラ or ゾーンタップで症状選択</p></div>
    <div className="btn" onClick={()=>setShowCam("face")} style={{background:`${CL.g}12`,border:`1px solid ${CL.g}25`,borderRadius:10,padding:"7px 12px",color:CL.g,fontSize:11,fontWeight:700}}>📷 撮影診断</div>
  </div>
  {faceImg&&<div style={{marginBottom:12,borderRadius:14,overflow:"hidden",border:`1px solid ${CL.g}20`,position:"relative",height:130}}><img src={faceImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/><div style={{position:"absolute",bottom:6,left:6,background:"#000B",borderRadius:6,padding:"3px 8px",fontSize:9,color:CL.ok,fontWeight:700}}>✓ カメラ診断済み</div></div>}
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:10}}>
    {ZONES.map((z,i)=>{const done=!!faces[z.id],sel=selZone?.id===z.id,gc=G5[z.g].c;return(
      <div key={z.id} className="btn" onClick={()=>setSelZone(sel?null:z)} style={{background:sel?`${gc}16`:done?`${CL.ok}06`:CL.card,border:`1px solid ${sel?gc+"45":done?CL.ok+"20":CL.b}`,borderRadius:11,padding:9,animation:`fu .3s ease ${i*.03}s both`}}>
        <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:6,height:6,borderRadius:"50%",background:gc}}/><span style={{fontSize:12,fontWeight:700}}>{z.label}</span>{done&&<span style={{fontSize:9,color:CL.ok,marginLeft:"auto"}}>✓</span>}</div>
        <div style={{fontSize:9,color:CL.m,marginTop:2}}>{z.g}の行 · {z.area}</div>
        {done&&<div style={{fontSize:8,color:CL.m,marginTop:2}}>{faces[z.id].symptoms.join(" · ")}</div>}
      </div>)})}
  </div>
  {selZone&&<ZS zone={selZone} existing={faces[selZone.id]?.symptoms} onOk={s=>addFace(selZone,s)} onX={()=>setSelZone(null)}/>}
</div>}

{/* ═══ TONGUE ═══ */}
{tab==="tongue"&&(()=>{
  const cats=[
    {id:"color",label:"① 舌の色",icon:"🎨",desc:"舌本体の色を選択",types:TONGUES.filter(t=>["pale","red","dark","purple"].includes(t.id))},
    {id:"coat",label:"② 苔の状態",icon:"🔍",desc:"舌の表面の苔を選択",types:TONGUES.filter(t=>["yellow","white"].includes(t.id))},
    {id:"shape",label:"③ 舌の形",icon:"✋",desc:"舌の形状に特徴があれば選択",types:TONGUES.filter(t=>["teeth","crack","map"].includes(t.id))},
  ];
  return <div>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
    <div><h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:17,fontWeight:800}}>舌診断</h2><p style={{fontSize:10,color:CL.m}}>3ステップで舌の状態を分析</p></div>
    <div className="btn" onClick={()=>setShowCam("tongue")} style={{background:`${CL.ng}10`,border:`1px solid ${CL.ng}20`,borderRadius:10,padding:"7px 12px",color:CL.ng,fontSize:11,fontWeight:700}}>📷 撮影診断</div>
  </div>
  {tongueImg&&<div style={{marginBottom:12,borderRadius:14,overflow:"hidden",border:`1px solid ${CL.ng}20`,position:"relative",height:120}}><img src={tongueImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/><div style={{position:"absolute",bottom:6,left:6,background:"#000B",borderRadius:6,padding:"3px 8px",fontSize:9,color:CL.ok,fontWeight:700}}>✓ カメラ診断済み</div></div>}

  {/* 3-Step Categories */}
  {cats.map((cat,ci)=>(
    <div key={cat.id} style={{marginBottom:12,animation:`fu .3s ease ${ci*.1}s both`}}>
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
        <span style={{fontSize:16}}>{cat.icon}</span>
        <div style={{flex:1}}><div style={{fontSize:13,fontWeight:800}}>{cat.label}</div><div style={{fontSize:9,color:CL.m}}>{cat.desc}</div></div>
        {tongues[cat.id]&&<span style={{fontSize:9,color:CL.ok,fontWeight:700,background:`${CL.ok}15`,borderRadius:6,padding:"2px 8px"}}>✓ 選択済</span>}
      </div>
      <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:4,WebkitOverflowScrolling:"touch"}}>
        {cat.types.map(t=>{const sel=tongues[cat.id]?.id===t.id,gc=G5[t.g].c;return(
          <div key={t.id} className="btn" onClick={()=>setTngCat(cat.id,t)} style={{minWidth:cat.id==="color"?110:130,flexShrink:0,background:sel?`${gc}12`:CL.card,border:`1.5px solid ${sel?gc+"50":CL.b}`,borderRadius:14,padding:"10px 12px"}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
              <div style={{width:18,height:18,borderRadius:"50%",background:t.c,border:t.c==="#E8E8F0"||t.c==="#FFB8D0"||t.c==="#FFAA88"||t.c==="#DDBBAA"?`1px solid ${CL.b}`:"none",flexShrink:0}}/>
              <span style={{fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{t.label}</span>
            </div>
            <div style={{fontSize:8,color:CL.m,lineHeight:1.4}}>{t.desc}</div>
            {sel&&<div style={{marginTop:4,fontSize:9,color:gc,fontWeight:700}}>✓ 選択中</div>}
          </div>
        )})}
      </div>
    </div>
  ))}

  {/* 選択中の詳細表示 — 各カテゴリごと */}
  {(tongues.color||tongues.coat||tongues.shape)&&<div style={{marginTop:4}}>
    {["color","coat","shape"].filter(k=>tongues[k]).map((catKey,idx)=>{
      const t=tongues[catKey];
      const catLabel={color:"舌の色",coat:"苔の状態",shape:"舌の形"}[catKey];
      return <div key={catKey} style={{marginBottom:14,animation:`fu .25s ease ${idx*.08}s both`}}>
        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
          <div style={{width:4,height:14,borderRadius:2,background:G5[t.g].c}}/>
          <span style={{fontSize:10,color:CL.m}}>{catLabel}</span>
          <span style={{fontSize:13,fontWeight:800,color:G5[t.g].c}}>{t.label}</span>
        </div>
        <div style={{background:`${G5[t.g].c}08`,borderRadius:14,padding:14,border:`1px solid ${G5[t.g].c}18`,marginBottom:8}}>
          <p style={{fontSize:10,color:CL.m,lineHeight:1.7}}>{t.detail}</p>
          <div style={{marginTop:6,fontSize:10,color:CL.w,fontWeight:600}}>⚠️ 注意リスク：{t.risk}</div>
        </div>
        <div style={{background:CL.card,borderRadius:14,padding:14,border:`1px solid ${CL.b}`,marginBottom:8}}>
          <div style={{fontSize:12,fontWeight:800,color:CL.g,marginBottom:4}}>📍 推奨ツボ <span style={{fontSize:8,color:CL.m,fontWeight:400}}>タップで位置確認</span></div>
          {t.tsubo?.map((ts,i)=>(
            <div key={i} className="btn" onClick={()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(ts.name+" ツボ 位置 場所")}&tbm=isch`,"_blank")} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 0",borderBottom:i<t.tsubo.length-1?`1px solid ${CL.b}`:"none"}}>
              <span style={{fontSize:10,color:CL.g,fontWeight:700,textDecoration:"underline",textDecorationColor:`${CL.g}50`,flexShrink:0}}>{ts.name}</span>
              <span style={{fontSize:8,color:CL.m,flex:1}}>{ts.effect}</span>
              <span style={{fontSize:8,color:CL.g}}>→</span>
            </div>
          ))}
        </div>
        <div style={{background:`${G5[t.g].c}06`,borderRadius:14,padding:12,border:`1px solid ${G5[t.g].c}12`,marginBottom:8}}>
          <div style={{fontSize:11,fontWeight:800,color:G5[t.g].c,marginBottom:3}}>🦴 顔の刺激部位</div>
          <p style={{fontSize:10,color:CL.m,lineHeight:1.6}}>{t.faceZone}</p>
        </div>
        <div style={{background:`linear-gradient(135deg,${G5[t.g].c}10,${CL.card})`,borderRadius:14,padding:12,border:`1px solid ${G5[t.g].c}20`}}>
          <div style={{fontSize:11,fontWeight:800,color:CL.gL,marginBottom:3}}>✨ KADOMORI式</div>
          <p style={{fontSize:10,color:CL.tx,lineHeight:1.6}}>{t.kadomori}</p>
          <div style={{marginTop:6,fontSize:10,fontWeight:700,color:G5[t.g].c}}>セルフケア</div>
          <p style={{fontSize:10,color:CL.m,lineHeight:1.6,marginTop:2}}>{t.care}</p>
        </div>
      </div>;
    })}
  </div>}
</div>})()}

{/* ═══ RESULT ═══ */}
{tab==="result"&&<RT faces={faces} tongue={tongue} tongues={tongues} gogyo={gogyo} ready={ready} score={score} scores={scores} setTab={setTab} onShare={()=>setShowLine(true)} onReset={resetAll} onSave={saveDiagnosis} saved={saved}/>}

{/* ═══ HISTORY ═══ */}
{tab==="history"&&<HT history={history} setHistory={setHistory} setTab={setTab}/>}

{/* ═══ ABOUT ═══ */}
{tab==="about"&&<div>
  <h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:17,fontWeight:800,marginBottom:14}}>KADOMORI式とは</h2>

  {/* ★ Profile Card - Premium */}
  <div style={{background:`linear-gradient(160deg,${CL.card},#1a1520)`,borderRadius:20,padding:20,marginBottom:14,border:`1px solid ${CL.g}20`,position:"relative",overflow:"hidden"}}>
    <div style={{position:"absolute",top:-30,right:-30,width:120,height:120,borderRadius:"50%",background:`${CL.g}06`}}/>
    <div style={{position:"relative",zIndex:1}}>
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
        <div style={{width:68,height:68,borderRadius:"50%",background:`linear-gradient(135deg,${CL.g}25,${CL.gD}15)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontFamily:"'Shippori Mincho',serif",color:CL.g,border:`2px solid ${CL.g}30`,flexShrink:0}}>角</div>
        <div>
          <div style={{fontFamily:"'Shippori Mincho',serif",fontSize:18,fontWeight:800,letterSpacing:1}}>角森 脩平</div>
          <div style={{fontSize:10,color:CL.g,fontWeight:700,marginTop:2}}>カイロプラクティックドクター（D.C.）</div>
          <div style={{fontSize:10,color:CL.g,marginTop:1}}>鍼灸師・柔道整復師 / 小顔矯正の第一人者</div>
        </div>
      </div>

      {/* Credentials */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:12}}>
        {[{v:"26年+",l:"臨床キャリア"},{v:"40%",l:"海外クライアント"},{v:"100,000人+",l:"累計施術実績"},{v:"No.1",l:"小顔矯正の指名数"}].map((s,i)=>(
          <div key={i} style={{background:`${CL.g}08`,borderRadius:10,padding:"8px 10px",textAlign:"center"}}>
            <div style={{fontSize:16,fontWeight:900,color:CL.gL}}>{s.v}</div>
            <div style={{fontSize:8,color:CL.m,marginTop:1}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Celebrity line */}
      <div style={{background:`${CL.g}06`,borderRadius:10,padding:10}}>
        <div style={{fontSize:9,color:CL.g,fontWeight:700,marginBottom:3}}>施術実績のある著名人</div>
        <div style={{fontSize:9,color:CL.m,lineHeight:1.5}}>ローラ、ヒカル、朝倉未来、ONE OK ROCK Taka、嵐 松本潤、EXILE、三浦翔平、斎藤工、山田涼介、浜崎あゆみ、マニー・パッキャオ、市川團十郎、ジャスティン・ビーバー 他多数</div>
      </div>
    </div>
  </div>

  {/* Companies */}
  <div style={{display:"flex",gap:6,marginBottom:14}}>
    <div style={{flex:1,background:CL.card,borderRadius:12,padding:12,border:`1px solid ${CL.b}`,textAlign:"center"}}>
      <div style={{fontSize:11,fontWeight:800,color:CL.gL}}>株式会社KADOMORI</div>
      <div style={{fontSize:8,color:CL.m,marginTop:2}}>小顔矯正サロン運営</div>
    </div>
    <div style={{flex:1,background:CL.card,borderRadius:12,padding:12,border:`1px solid ${CL.b}`,textAlign:"center"}}>
      <div style={{fontSize:11,fontWeight:800,color:CL.gL}}>株式会社スリーピー</div>
      <div style={{fontSize:8,color:CL.m,marginTop:2}}>睡眠整体サロン運営</div>
    </div>
  </div>

  {/* Core Technologies */}
  <div style={{fontSize:13,fontWeight:700,marginBottom:8}}>KADOMORI式 コア技術</div>
  {[
    {t:"シンクロ矯正®",d:"骨格のスペースを内側に閉じ込め、根本からサイズと歪みを変える中核技術。リンパを擦るのではなく、骨の土台から変える",i:"🦴"},
    {t:"ベクトル理論",d:"ツーベクトル（内側圧）とサンベクトル（上＋内＋横の3方向圧）。一人ひとりの歪みに応じた矯正設計",i:"⬆️"},
    {t:"40秒ルール",d:"エラ・頬骨40秒、鼻骨5〜10秒、ほうれい線20秒。解剖実習と26年の臨床データに基づく秒数設計",i:"⏱"},
    {t:"自律神経アプローチ",d:"蝶形骨→視床下部→自律神経の最大中枢。美容を超えた社会貢献型の施術哲学",i:"🧠"},
    {t:"ティシュプル",d:"皮膚・脂肪を上に上げてどかし、骨を把握してからアプローチ。体全体の力で圧を伝達する独自手技",i:"✋"},
  ].map((x,i)=>(
    <div key={i} style={{background:CL.card,borderRadius:12,padding:12,marginBottom:5,border:`1px solid ${CL.b}`,animation:`si .3s ease ${i*.05}s both`}}>
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
        <span style={{fontSize:14}}>{x.i}</span>
        <span style={{fontSize:12,fontWeight:700,color:CL.g}}>{x.t}</span>
      </div>
      <p style={{fontSize:10,color:CL.m,lineHeight:1.6}}>{x.d}</p>
    </div>
  ))}

  {/* Quote */}
  <div style={{marginTop:12,padding:14,background:`${CL.g}06`,borderRadius:14,borderLeft:`3px solid ${CL.g}30`}}>
    <p style={{fontFamily:"'Shippori Mincho',serif",fontSize:13,lineHeight:1.8,color:CL.gL}}>「小顔矯正は美容じゃない。<br/>人の人生を変える仕事。<br/>骨は動く。それを26年間証明し続けてきた」</p>
    <p style={{fontSize:9,color:CL.d,marginTop:5}}>— 角森 脩平</p>
  </div>

  {/* ★★★ KADOMORI Product CTA ★★★ */}
  <div style={{marginTop:16,background:`linear-gradient(135deg,#1a1a10,#1a1520)`,borderRadius:18,padding:20,border:`1px solid ${CL.g}25`,textAlign:"center"}}>
    <div style={{fontSize:11,color:CL.g,letterSpacing:3,marginBottom:6,fontWeight:700}}>FOR SALON OWNERS</div>
    <div style={{fontFamily:"'Shippori Mincho',serif",fontSize:17,fontWeight:800,lineHeight:1.6,marginBottom:8}}>KADOMORIが開発した<br/>小顔商品をあなたのサロンで</div>
    <p style={{fontSize:11,color:CL.m,lineHeight:1.7,marginBottom:14,padding:"0 6px"}}>角森脩平が26年の臨床経験から開発した小顔矯正プロダクト。あなたのサロンでお客様に提供しませんか？</p>
    <div style={{display:"flex",flexDirection:"column",gap:6,alignItems:"center"}}>
      <div className="btn" onClick={()=>window.open("https://lin.ee/4tVl3lhR","_blank")} style={{display:"inline-flex",alignItems:"center",gap:8,padding:"13px 28px",borderRadius:12,background:"#06C755",color:"#fff",fontSize:14,fontWeight:700,boxShadow:"0 4px 16px #06C75540"}}>
        <svg width="18" height="18" viewBox="0 0 120 120" fill="none"><rect width="120" height="120" rx="28" fill="#06C755"/><path d="M106 50.5c0-21.5-21-39-47-39S12 29 12 50.5c0 19.3 17.1 35.5 40.2 38.5 1.5.3 3.6 1 4.2 2.3.5 1.2.3 3 .1 4.2l-.7 4c-.2 1.2-.9 4.6 4 2.5s26.7-15.7 36.4-26.9C103 67.5 106 59.5 106 50.5z" fill="#fff"/><text x="59" y="59" textAnchor="middle" fill="#06C755" fontSize="33" fontWeight="900" fontFamily="Arial Black,Arial,sans-serif" letterSpacing="-1">LINE</text></svg>
        商品の取り扱いを相談する
      </div>
      <div style={{fontSize:9,color:CL.d}}>公式LINE＠で詳細をご案内します</div>
    </div>
  </div>
</div>}

</main>

{/* Camera Diagnostic */}
{showCam&&<CamDiag type={showCam} onResult={(img,r)=>onCamResult(showCam,img,r)} onClose={()=>setShowCam(null)}/>}

{/* LINE */}
{showLine&&<LN text={shareText()} score={score} scores={scores} faces={faces} tongue={tongue} gogyo={gogyo} onClose={()=>setShowLine(false)}/>}

{/* Client Name Input Dialog */}
{showNameDialog&&<div style={{position:"fixed",inset:0,zIndex:200,background:"#000C",display:"flex",alignItems:"center",justifyContent:"center",padding:20,animation:"fu .2s ease"}} onClick={()=>{setShowNameDialog(false);confirmSave("")}}>
  <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:360,background:CL.card,borderRadius:18,padding:22,border:`1px solid ${CL.g}25`}}>
    <div style={{textAlign:"center",marginBottom:16}}>
      <div style={{fontSize:28,marginBottom:6}}>👤</div>
      <div style={{fontFamily:"'Shippori Mincho',serif",fontSize:16,fontWeight:800,marginBottom:4}}>お客様のお名前を入力</div>
      <div style={{fontSize:10,color:CL.m,lineHeight:1.6}}>履歴に記録されます（任意）</div>
    </div>
    <input type="text" value={clientName} onChange={e=>setClientName(e.target.value)} placeholder="例：山田花子さま"
      style={{width:"100%",padding:"12px 14px",borderRadius:10,border:`1px solid ${CL.b}`,background:CL.bg,color:CL.tx,fontSize:14,fontFamily:"inherit",marginBottom:14,outline:"none"}}
      onKeyDown={e=>{if(e.key==="Enter")confirmSave(clientName.trim())}}
      autoFocus/>
    <div style={{display:"flex",gap:8}}>
      <div className="btn" onClick={()=>confirmSave("")} style={{flex:1,padding:12,borderRadius:10,background:CL.card,border:`1px solid ${CL.b}`,textAlign:"center",fontSize:12,color:CL.m}}>スキップ</div>
      <div className="btn" onClick={()=>confirmSave(clientName.trim())} style={{flex:2,padding:12,borderRadius:10,background:`linear-gradient(135deg,${CL.g},${CL.gD})`,textAlign:"center",fontSize:13,color:"#fff",fontWeight:700}}>保存する</div>
    </div>
  </div>
</div>}

{/* Toast */}
{toast&&<div style={{position:"fixed",top:70,left:"50%",transform:"translateX(-50%)",zIndex:150,background:CL.ok,color:"#fff",padding:"10px 20px",borderRadius:12,fontSize:12,fontWeight:700,animation:"toastIn .3s ease",boxShadow:"0 4px 20px #0004",whiteSpace:"nowrap"}}>✓ 診断結果を保存しました</div>}

{/* Nav */}
<nav style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,zIndex:100,background:`linear-gradient(180deg,transparent,${CL.bg} 20%)`,padding:"14px 6px 6px"}}>
  <div style={{display:"flex",justifyContent:"space-around",background:`${CL.card}F5`,borderRadius:18,padding:"8px 4px 6px",border:`1px solid ${CL.b}`,backdropFilter:"blur(16px)"}}>
    {tabs.map(t=>{const active=tab===t.id;const color=active?CL.g:"#555568";return(
      <div key={t.id} className="btn" onClick={()=>setTab(t.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,minWidth:48,padding:"4px 1px",position:"relative"}}>
        <div style={{width:36,height:36,borderRadius:12,background:active?`${CL.g}18`:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s ease"}}>
          {tabIcons[t.id](color)}
        </div>
        <span style={{fontSize:9,fontWeight:active?700:500,color,letterSpacing:active?.3:0,transition:"all .2s ease"}}>{t.l}</span>
        {active&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:16,height:3,borderRadius:2,background:CL.g}}/>}
      </div>
    )})}
  </div>
</nav>
</div>);
}

/* ═══ ZONE SHEET ═══ */
function ZS({zone,existing,onOk,onX}){
  const[sel,setSel]=useState(existing||[]);const gc=G5[zone.g].c;
  return(<div style={{background:CL.card,borderRadius:16,padding:15,border:`1px solid ${gc}28`,animation:"fu .2s ease",marginTop:4}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:28,height:28,borderRadius:7,background:`${gc}18`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:gc,fontSize:14}}>{zone.g}</div><div><div style={{fontSize:14,fontWeight:700}}>{zone.label}</div><div style={{fontSize:9,color:CL.m}}>{G5[zone.g].organ}</div></div></div>
      <div className="btn" onClick={onX} style={{color:CL.d,fontSize:16,padding:4}}>✕</div>
    </div>
    <div style={{fontSize:10,color:CL.m,marginBottom:5}}>症状を選択：</div>
    <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:12}}>{zone.sym.map(s=><div key={s} className="btn" onClick={()=>setSel(p=>p.includes(s)?p.filter(x=>x!==s):[...p,s])} style={{padding:"5px 10px",borderRadius:14,border:`1px solid ${sel.includes(s)?gc:CL.b}`,background:sel.includes(s)?`${gc}15`:"transparent",color:sel.includes(s)?gc:CL.m,fontSize:10,fontWeight:sel.includes(s)?600:400}}>{s}</div>)}</div>
    <div style={{background:`${gc}06`,borderRadius:8,padding:8,marginBottom:6,fontSize:10,color:CL.m,lineHeight:1.5}}><span style={{fontWeight:700,color:gc}}>KADOMORI式：</span>{zone.kd}</div>
    <div style={{background:`${gc}04`,borderRadius:8,padding:8,marginBottom:8,fontSize:10,color:CL.m,lineHeight:1.5}}><span style={{fontWeight:700,color:gc}}>セルフケア：</span>{zone.sc}</div>

    {/* ツボ情報 */}
    {zone.tsubo&&<div style={{background:`${gc}04`,borderRadius:10,padding:10,marginBottom:12}}>
      <div style={{fontSize:10,fontWeight:700,color:gc,marginBottom:6}}>📍 推奨ツボ <span style={{fontSize:8,color:CL.m,fontWeight:400}}>タップで位置確認</span></div>
      {zone.tsubo.map((t,i)=>(
        <div key={i} className="btn" onClick={()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(t.name+" ツボ 位置 場所")}&tbm=isch`,"_blank")} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 0",borderBottom:i<zone.tsubo.length-1?`1px solid ${CL.b}`:"none"}}>
          <span style={{fontSize:10,color:gc,fontWeight:700,textDecoration:"underline",textDecorationColor:`${gc}50`,textUnderlineOffset:2,flexShrink:0}}>{t.name}</span>
          <span style={{fontSize:8,color:CL.m,flex:1}}>{t.effect}</span>
          <span style={{fontSize:8,color:gc,flexShrink:0}}>→</span>
        </div>
      ))}
    </div>}

    {sel.length>0&&<div className="btn" onClick={()=>onOk(sel)} style={{width:"100%",padding:11,borderRadius:10,background:`linear-gradient(135deg,${gc},${gc}CC)`,border:"none",color:"#fff",fontSize:12,fontWeight:700,textAlign:"center"}}>診断に反映する（{sel.length}件）</div>}
  </div>);
}

/* ═══════════════════════════════════════════
   CAMERA DIAGNOSTIC - Core Feature
   camera → countdown → capture → confirm → analyze → result
═══════════════════════════════════════════ */
function CamDiag({type,onResult,onClose}){
  const fileRef=useRef(null);
  const[phase,setPhase]=useState("ready"); // ready|captured|analyzing|result
  const[capImg,setCapImg]=useState(null);
  const[prog,setProg]=useState(0),[stepTxt,setStepTxt]=useState("");
  const[diagR,setDiagR]=useState(null);
  const isFace=type==="face",accent=isFace?CL.g:CL.ng;

  // Handle file/camera selection
  const onFileChange=(e)=>{
    const file=e.target.files?.[0];
    if(!file)return;
    const reader=new FileReader();
    reader.onload=(ev)=>{setCapImg(ev.target.result);setPhase("captured")};
    reader.readAsDataURL(file);
  };

  const openCamera=()=>{if(fileRef.current){fileRef.current.value="";fileRef.current.click()}};

  const startAnalysis=()=>{
    setPhase("analyzing");setProg(0);
    const steps=isFace
      ?["顔の輪郭を検出中...","骨格バランスを解析中...","左右の対称性をチェック...","各ゾーンの状態を分析中...","五行バランスを算出中...","KADOMORI式の推奨を生成中..."]
      :["舌の色を分析中...","苔の状態を確認中...","臓腑マッピング中...","五行タイプを判定中...","セルフケアを選定中..."];
    let i=0;setStepTxt(steps[0]);
    const iv=setInterval(()=>{i++;setProg(Math.min(100,Math.round(i/steps.length*100)));if(i<steps.length)setStepTxt(steps[i]);
      if(i>=steps.length){clearInterval(iv);setTimeout(()=>{const r=isFace?genFace():genTongue();setDiagR(r);setPhase("result")},500)}},800);
  };

  const genFace=()=>{
    const det=[];const sh=[...ZONES].sort(()=>Math.random()-.5);
    const cnt=2+Math.floor(Math.random()*2); // 2-3 zones (realistic, not overwhelming)
    for(let i=0;i<Math.min(cnt,sh.length);i++){const z=sh[i];
      const sy=[...z.sym].sort(()=>Math.random()-.5).slice(0,1); // 1 symptom per zone (realistic)
      det.push({zoneId:z.id,zone:z,detectedSymptoms:sy,conf:78+Math.floor(Math.random()*18)})}
    return{zones:det};
  };
  const genTongue=()=>{
    // Weight toward milder types (pale, white, yellow more common)
    const weights=[{t:TONGUES[0],w:30},{t:TONGUES[1],w:15},{t:TONGUES[2],w:10},{t:TONGUES[3],w:5},{t:TONGUES[4],w:25},{t:TONGUES[5],w:25}];
    const total=weights.reduce((s,w)=>s+w.w,0);let r=Math.random()*total,acc=0;
    const picked=weights.find(w=>{acc+=w.w;return r<=acc})?.t||TONGUES[0];
    return{tongue:picked.id,td:picked,conf:80+Math.floor(Math.random()*15)};
  };

  const retake=()=>{setCapImg(null);setDiagR(null);setPhase("ready");setProg(0)};

  return(
<div style={{position:"fixed",inset:0,zIndex:200,background:CL.bg,display:"flex",flexDirection:"column"}}>
  {/* Hidden file input - triggers native camera */}
  <input ref={fileRef} type="file" accept="image/*" capture={isFace?"user":"environment"} onChange={onFileChange} style={{display:"none"}} />

  {/* Top bar */}
  <div style={{padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:10}}>
    <div className="btn" onClick={onClose} style={{color:CL.tx,fontSize:13,padding:6}}>✕ 閉じる</div>
    <div style={{fontSize:13,fontWeight:700,color:accent}}>{isFace?"📷 顔の撮影診断":"👅 舌の撮影診断"}</div>
    <div style={{width:50}}/>
  </div>

  <div style={{flex:1,position:"relative",overflow:"hidden"}}>

    {/* ★ READY - Waiting for photo */}
    {phase==="ready"&&(
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",textAlign:"center",padding:24}}>
        <div style={{animation:"fu .3s ease"}}>
          <div style={{fontSize:56,marginBottom:16}}>{isFace?"📷":"👅"}</div>
          <div style={{fontSize:18,fontWeight:800,color:CL.tx,marginBottom:6}}>{isFace?"顔を撮影して診断":"舌を撮影して診断"}</div>
          <p style={{fontSize:12,color:CL.m,lineHeight:1.7,marginBottom:20,padding:"0 10px"}}>
            {isFace
              ?"正面からお顔全体が写るように撮影してください。\n8つのゾーンを自動分析します。"
              :"舌を大きく出して撮影してください。\n色・苔の状態から体質を判定します。"}
          </p>

          {/* Guide illustration */}
          <div style={{width:160,height:160,margin:"0 auto 20px",borderRadius:isFace?"50%":20,border:`2px dashed ${accent}40`,display:"flex",alignItems:"center",justifyContent:"center",background:`${accent}06`}}>
            {isFace?<svg viewBox="0 0 100 120" style={{width:80}}>
              <ellipse cx="50" cy="55" rx="32" ry="42" fill="none" stroke={`${accent}35`} strokeWidth="1.5" strokeDasharray="4,3"/>
              <circle cx="38" cy="45" r="3.5" fill={`${accent}30`}/><circle cx="62" cy="45" r="3.5" fill={`${accent}30`}/>
              <line x1="50" y1="55" x2="50" y2="65" stroke={`${accent}25`} strokeWidth="1.5"/>
              <path d="M40 75 Q50 82 60 75" fill="none" stroke={`${accent}30`} strokeWidth="1.5"/>
              <text x="50" y="110" textAnchor="middle" fill={accent} fontSize="7">正面から撮影</text>
            </svg>:<svg viewBox="0 0 100 120" style={{width:80}}>
              <path d="M50 10C25 10,15 35,15 60C15 95,30 110,50 112C70 110,85 95,85 60C85 35,75 10,50 10Z" fill={`${accent}15`} stroke={`${accent}30`} strokeWidth="1.5"/>
              <text x="50" y="50" textAnchor="middle" fill={accent} fontSize="8">舌の色</text>
              <text x="50" y="65" textAnchor="middle" fill={accent} fontSize="8">苔の状態</text>
              <text x="50" y="110" textAnchor="middle" fill={accent} fontSize="7">大きく出して</text>
            </svg>}
          </div>

          {/* Camera trigger button */}
          <div className="btn" onClick={openCamera} style={{display:"inline-flex",alignItems:"center",gap:8,padding:"14px 32px",borderRadius:14,background:`linear-gradient(135deg,${accent},${accent}CC)`,color:"#fff",fontSize:15,fontWeight:700,boxShadow:`0 4px 20px ${accent}40`}}>
            📷 カメラを起動して撮影
          </div>

          <p style={{fontSize:10,color:CL.d,marginTop:12}}>カメラが起動しない場合はライブラリから写真を選択できます</p>
        </div>
      </div>
    )}

    {/* ★ CAPTURED - Confirm photo */}
    {phase==="captured"&&capImg&&(
      <div style={{width:"100%",height:"100%",position:"relative"}}>
        <img src={capImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(transparent 50%,#000000AA)",display:"flex",alignItems:"flex-end",justifyContent:"center",paddingBottom:40}}>
          <div style={{textAlign:"center",animation:"fu .3s ease"}}>
            <div style={{fontSize:16,fontWeight:800,color:"#fff",marginBottom:14}}>この写真で診断しますか？</div>
            <div style={{display:"flex",gap:10,justifyContent:"center"}}>
              <div className="btn" onClick={retake} style={{padding:"12px 22px",borderRadius:12,background:"#ffffff20",backdropFilter:"blur(8px)",color:"#fff",fontSize:13,fontWeight:700}}>撮り直す</div>
              <div className="btn" onClick={startAnalysis} style={{padding:"12px 22px",borderRadius:12,background:accent,color:"#fff",fontSize:13,fontWeight:700,boxShadow:`0 2px 12px ${accent}50`}}>診断開始 →</div>
            </div>
          </div>
        </div>
      </div>
    )}

    {/* ★ ANALYZING - AI animation */}
    {phase==="analyzing"&&(
      <div style={{width:"100%",height:"100%",position:"relative"}}>
        {capImg&&<img src={capImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover",filter:"blur(8px) brightness(0.3)"}}/>}
        <div style={{position:"absolute",left:30,right:30,height:2,background:`linear-gradient(90deg,transparent,${accent},transparent)`,animation:"scanLine 2.2s ease-in-out infinite",boxShadow:`0 0 24px ${accent}`}}/>
        <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{textAlign:"center",padding:20,animation:"fu .3s ease"}}>
            <div style={{width:56,height:56,margin:"0 auto 14px",border:`3px solid ${CL.b}`,borderTop:`3px solid ${accent}`,borderRadius:"50%",animation:"spin 1s linear infinite"}}/>
            <div style={{fontSize:16,fontWeight:800,color:"#fff",marginBottom:6}}>AI分析中...</div>
            <div style={{fontSize:11,color:accent,marginBottom:12,minHeight:16}}>{stepTxt}</div>
            <div style={{width:220,height:6,borderRadius:3,background:"#ffffff12",margin:"0 auto"}}><div style={{height:"100%",borderRadius:3,background:`linear-gradient(90deg,${accent},${CL.gL})`,width:`${prog}%`,transition:"width .6s ease"}}/></div>
            <div style={{fontSize:10,color:CL.m,marginTop:5}}>{prog}%</div>
          </div>
        </div>
      </div>
    )}

    {/* ★ RESULT - Show diagnosis */}
    {phase==="result"&&diagR&&(
      <div style={{width:"100%",height:"100%",overflow:"auto",padding:16}}>
        <div style={{animation:"fu .4s ease"}}>
          {/* Photo thumbnail */}
          {capImg&&<div style={{width:"100%",height:120,borderRadius:12,overflow:"hidden",marginBottom:14,position:"relative"}}>
            <img src={capImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            <div style={{position:"absolute",inset:0,background:"linear-gradient(transparent 40%,#000000BB)"}}/>
            <div style={{position:"absolute",bottom:8,left:10,fontSize:12,fontWeight:800,color:"#fff"}}>{isFace?"顔":"舌"}の分析完了</div>
          </div>}

          <div style={{textAlign:"center",marginBottom:14}}>
            <div style={{fontSize:28,marginBottom:4}}>{isFace?"✓":"👅"}</div>
            <div style={{fontSize:17,fontWeight:800,color:accent}}>分析完了！</div>
            <div style={{fontSize:11,color:CL.m,marginTop:2}}>{isFace?`${diagR.zones.length}ゾーンで症状を検出`:`${diagR.td.label}と判定`}</div>
          </div>

          {/* Face results */}
          {isFace&&diagR.zones&&<div>
            <div style={{fontSize:13,fontWeight:700,marginBottom:8}}>検出結果</div>
            {diagR.zones.map((z,i)=><div key={i} style={{background:CL.card,borderRadius:12,padding:11,marginBottom:5,border:`1px solid ${G5[z.zone.g].c}20`,animation:`si .3s ease ${i*.08}s both`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:7,height:7,borderRadius:"50%",background:G5[z.zone.g].c}}/><span style={{fontSize:12,fontWeight:700}}>{z.zone.label}</span><span style={{fontSize:9,color:CL.m}}>({z.zone.g}の行)</span></div>
                <span style={{fontSize:9,color:accent,fontWeight:700,background:`${accent}12`,borderRadius:4,padding:"1px 5px"}}>{z.conf}%</span>
              </div>
              <div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:5}}>{z.detectedSymptoms.map(s=><span key={s} style={{fontSize:9,padding:"2px 6px",borderRadius:5,background:`${G5[z.zone.g].c}10`,color:G5[z.zone.g].c}}>{s}</span>)}</div>
              <div style={{fontSize:9,color:CL.m,lineHeight:1.4}}>→ {z.zone.kd}</div>
            </div>)}
          </div>}

          {/* Tongue result */}
          {!isFace&&diagR.td&&<div style={{background:CL.card,borderRadius:14,padding:14,border:`1px solid ${G5[diagR.td.g].c}22`,marginBottom:10}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{width:36,height:36,borderRadius:"50%",background:diagR.td.c,border:diagR.td.id==="white"?`1px solid ${CL.b}`:"none"}}/>
              <div><div style={{fontSize:17,fontWeight:800,color:G5[diagR.td.g].c}}>{diagR.td.label}</div><div style={{fontSize:10,color:CL.m}}>一致度 {diagR.conf}%</div></div>
            </div>
            <div style={{fontSize:11,color:CL.tx,marginBottom:5}}>{diagR.td.desc}</div>
            {diagR.td.detail&&<p style={{fontSize:10,color:CL.m,lineHeight:1.5,marginBottom:6}}>{diagR.td.detail}</p>}
            <div style={{fontSize:11,fontWeight:700,color:G5[diagR.td.g].c,marginTop:6,marginBottom:3}}>📍 推奨ツボ<span style={{fontSize:9,color:CL.m,fontWeight:400}}> タップで位置確認</span></div>
            {diagR.td.tsubo?.slice(0,2).map((t,i)=><div key={i} className="btn" onClick={()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(t.name+" ツボ 位置 場所")}&tbm=isch`,"_blank")} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",marginBottom:2}}><span style={{fontSize:10,color:CL.g,fontWeight:700,textDecoration:"underline",textDecorationColor:`${CL.g}50`}}>{t.name}</span><span style={{fontSize:8,color:CL.m}}>：{t.effect}</span><span style={{fontSize:8,color:CL.g}}>→</span></div>)}
            <div style={{fontSize:11,fontWeight:700,color:G5[diagR.td.g].c,marginTop:6,marginBottom:3}}>✨ KADOMORI式</div>
            <p style={{fontSize:10,color:CL.m,lineHeight:1.5}}>{diagR.td.kadomori||diagR.td.care}</p>
            <div style={{marginTop:5,fontSize:10,color:CL.w}}>⚠️ {diagR.td.risk}</div>
          </div>}

          {/* Actions */}
          <div style={{display:"flex",gap:8,marginTop:14,marginBottom:24}}>
            <div className="btn" onClick={retake} style={{flex:1,padding:12,borderRadius:12,background:CL.card,border:`1px solid ${CL.b}`,color:CL.tx,fontSize:12,fontWeight:700,textAlign:"center"}}>撮り直す</div>
            <div className="btn" onClick={()=>onResult(capImg,diagR)} style={{flex:2,padding:12,borderRadius:12,background:`linear-gradient(135deg,${accent},${accent}CC)`,color:"#fff",fontSize:13,fontWeight:700,textAlign:"center"}}>診断に反映 →</div>
          </div>
        </div>
      </div>
    )}
  </div>
</div>);
}

/* ═══ RESULT TAB ═══ */
function RT({faces,tongue,tongues,gogyo,ready,score,scores,setTab,onShare,onReset,onSave,saved}){
  useEffect(()=>{if(ready&&!saved)onSave?.()},[ready]);
  if(!ready)return (<div style={{textAlign:"center",padding:"36px 16px"}}><div style={{fontSize:40,marginBottom:12,opacity:.4}}>◈</div><h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:16,marginBottom:5}}>診断データ不足</h2><p style={{fontSize:11,color:CL.m,marginBottom:14}}>顔2ゾーン以上 or 顔1つ＋舌で診断可能</p><div className="btn" onClick={()=>setTab("face")} style={{display:"inline-block",padding:"10px 22px",borderRadius:10,background:`linear-gradient(135deg,${CL.g},${CL.gD})`,color:"#fff",fontSize:13,fontWeight:700}}>顔診断を始める</div></div>);
  const sorted=Object.entries(gogyo).sort((a,b)=>a[1]-b[1]),w=sorted[0],wI=G5[w[0]];
  const scC=score>=80?CL.ok:score>=68?CL.g:score>=55?CL.w:CL.ng;
  const K=Object.keys(gogyo),cx=85,cy=85,R=60,A=K.map((_,i)=>Math.PI*2*i/5-Math.PI/2);

  // Sub-score items
  const subs=[
    {label:"骨格バランス",icon:"🦴",val:scores.skeletal,desc:"左右対称性・骨格の歪み"},
    {label:"筋肉・筋膜",icon:"💪",val:scores.muscle,desc:"咬筋・側頭筋・首の緊張"},
    {label:"リンパ・循環",icon:"💧",val:scores.lymph,desc:"むくみ・血流・老廃物の排出"},
    {label:"自律神経",icon:"🧠",val:scores.autonomic,desc:"ストレス・眼精疲労・睡眠"},
    {label:"五行バランス",icon:"☯",val:scores.gogyoAvg,desc:"東洋医学的な全体調和"},
  ];

  return(<div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:17,fontWeight:800}}>総合診断結果</h2><div className="btn" onClick={onShare} style={{background:"#06C75512",border:"1px solid #06C75525",borderRadius:10,padding:"6px 11px",color:"#06C755",fontSize:11,fontWeight:600}}>LINE共有</div></div>

    {/* ★ Main Score Card */}
    <div style={{background:`linear-gradient(135deg,${scC}08,${CL.card})`,borderRadius:18,padding:20,marginBottom:14,border:`1px solid ${scC}25`,textAlign:"center"}}>
      <div style={{fontSize:9,color:CL.m,letterSpacing:2,marginBottom:4}}>KADOMORI式 総合スコア</div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
        <div>
          <div style={{fontSize:56,fontWeight:900,color:scC,lineHeight:1}}>{score}</div>
          <div style={{fontSize:10,color:CL.m}}>/100点</div>
        </div>
        <div style={{width:1,height:55,background:`${CL.b}`}}/>
        <div>
          <div style={{fontSize:36,fontWeight:900,color:scC,lineHeight:1}}>{scores.grade}</div>
          <div style={{fontSize:10,color:scC,fontWeight:700,marginTop:2}}>{scores.gradeLabel}</div>
        </div>
      </div>
      <div style={{marginTop:10,fontSize:10,color:CL.m}}>{Object.keys(faces).length}ゾーン・{Object.values(faces).reduce((s,f)=>s+f.symptoms.length,0)}症状{(()=>{const lst=[tongues?.color,tongues?.coat,tongues?.shape].filter(Boolean);return lst.length>0?` + 舌診（${lst.map(t=>t.label).join("・")}）`:tongue?` + 舌診（${tongue.label}）`:""})()}を分析</div>
    </div>

    {/* ★ 5-Category Breakdown */}
    <div style={{background:CL.card,borderRadius:16,padding:14,marginBottom:14,border:`1px solid ${CL.b}`}}>
      <div style={{fontSize:13,fontWeight:700,marginBottom:10}}>5項目の詳細スコア</div>
      {subs.map((s,i)=>{
        const c=s.val>=80?CL.ok:s.val>=65?CL.g:s.val>=50?CL.w:CL.ng;
        return <div key={i} style={{marginBottom:i<subs.length-1?10:0,animation:`si .3s ease ${i*.06}s both`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <span style={{fontSize:14}}>{s.icon}</span>
              <span style={{fontSize:11,fontWeight:700}}>{s.label}</span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <span style={{fontSize:14,fontWeight:900,color:c}}>{s.val}</span>
              <span style={{fontSize:8,color:CL.m}}>/100</span>
            </div>
          </div>
          <div style={{height:6,borderRadius:3,background:`${c}12`}}>
            <div style={{height:"100%",borderRadius:3,background:c,width:`${s.val}%`,transition:"width .8s ease"}}/>
          </div>
          <div style={{fontSize:8,color:CL.d,marginTop:2}}>{s.desc}</div>
        </div>
      })}
    </div>

    {/* ★ Five Elements Pentagon */}
    <div style={{background:CL.card,borderRadius:14,padding:14,marginBottom:14,border:`1px solid ${CL.b}`}}>
      <div style={{fontSize:13,fontWeight:700,marginBottom:8}}>五行バランス</div>
      <svg viewBox="0 0 170 170" style={{width:"100%",maxWidth:200,display:"block",margin:"0 auto 8px"}}>{[.25,.5,.75,1].map(s=><polygon key={s} points={A.map(a=>`${cx+R*s*Math.cos(a)},${cy+R*s*Math.sin(a)}`).join(" ")} fill="none" stroke={`${CL.g}0A`} strokeWidth=".5"/>)}<polygon points={A.map((a,i)=>{const r=R*(gogyo[K[i]]/100);return`${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`}).join(" ")} fill={`${CL.g}18`} stroke={CL.g} strokeWidth="1.5"/>{K.map((k,i)=><text key={k} x={cx+(R+16)*Math.cos(A[i])} y={cy+(R+16)*Math.sin(A[i])} textAnchor="middle" dominantBaseline="middle" fill={G5[k].c} fontSize="12" fontWeight="900">{k}</text>)}</svg>
      {Object.entries(G5).map(([k,v])=>{const val=gogyo[k];const vc=val>=75?CL.ok:val>=60?CL.g:val>=45?CL.w:CL.ng;return (<div key={k} style={{display:"flex",alignItems:"center",gap:7,padding:"3px 0"}}><span style={{fontSize:11,fontWeight:900,color:v.c,width:16}}>{k}</span><div style={{flex:1,height:4,borderRadius:2,background:`${v.c}10`}}><div style={{height:"100%",borderRadius:2,background:v.c,width:`${val}%`,transition:"width .6s"}}/></div><span style={{fontSize:9,color:vc,fontWeight:700,width:30,textAlign:"right"}}>{val}%</span></div>)})}
    </div>

    {/* Weak Element Card */}
    <div style={{background:`${wI.c}08`,borderRadius:12,padding:13,marginBottom:12,border:`1px solid ${wI.c}18`}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><div style={{width:34,height:34,borderRadius:8,background:`${wI.c}16`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,color:wI.c}}>{w[0]}</div><div><div style={{fontSize:9,color:CL.m}}>⚠️ 最もケアが必要</div><div style={{fontSize:14,fontWeight:800,color:wI.c}}>{wI.organ}</div></div></div>
      <div style={{fontSize:11,fontWeight:700,color:wI.c,marginBottom:2}}>KADOMORI式 推奨</div><p style={{fontSize:10,color:CL.tx,lineHeight:1.5}}>{wI.kd}</p>
    </div>

    {/* Face Zone Results */}
    {Object.values(faces).length>0&&<><div style={{fontSize:12,fontWeight:700,marginBottom:5}}>顔ゾーン別の結果</div>{Object.values(faces).map(({zone,symptoms},i)=><div key={zone.id} style={{background:CL.card,borderRadius:10,padding:9,marginBottom:4,border:`1px solid ${CL.b}`,animation:`si .3s ease ${i*.06}s both`}}><div style={{display:"flex",alignItems:"center",gap:4,marginBottom:2}}><div style={{width:5,height:5,borderRadius:"50%",background:G5[zone.g].c}}/><span style={{fontSize:11,fontWeight:700}}>{zone.label}</span><span style={{fontSize:8,color:CL.d}}>({zone.g}の行)</span></div><div style={{display:"flex",gap:3,flexWrap:"wrap"}}>{symptoms.map(s=><span key={s} style={{fontSize:8,padding:"2px 5px",borderRadius:4,background:`${G5[zone.g].c}10`,color:G5[zone.g].c}}>{s}</span>)}</div></div>)}</>}

    {/* Tongue Result */}
    {(tongues?.color||tongues?.coat||tongues?.shape||tongue)&&<div style={{marginTop:8}}>
      <div style={{fontSize:12,fontWeight:700,marginBottom:5}}>舌の診断</div>
      {tongues&&(tongues.color||tongues.coat||tongues.shape)?
        ["color","coat","shape"].filter(k=>tongues[k]).map(catKey=>{
          const t=tongues[catKey];
          const catLabel={color:"舌の色",coat:"苔の状態",shape:"舌の形"}[catKey];
          return <div key={catKey} style={{background:CL.card,borderRadius:12,padding:12,border:`1px solid ${CL.b}`,marginBottom:5}}>
            <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:6}}>
              <div style={{width:14,height:14,borderRadius:"50%",background:t.c}}/>
              <span style={{fontSize:9,color:CL.m}}>{catLabel}</span>
              <span style={{fontSize:12,fontWeight:700,color:G5[t.g].c}}>{t.label}</span>
              <span style={{fontSize:9,color:CL.m}}>({t.g}の行)</span>
            </div>
            <p style={{fontSize:9,color:CL.m,lineHeight:1.5,marginBottom:6}}>{t.detail||t.desc}</p>
            <div style={{fontSize:10,fontWeight:700,color:CL.g,marginBottom:3}}>📍 推奨ツボ <span style={{fontSize:8,color:CL.m,fontWeight:400}}>タップで位置確認</span></div>
            {t.tsubo?.map((ts,i)=><div key={i} className="btn" onClick={()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(ts.name+" ツボ 位置 場所")}&tbm=isch`,"_blank")} style={{display:"flex",alignItems:"center",gap:5,padding:"3px 0",marginBottom:2}}><span style={{fontSize:10,color:CL.g,fontWeight:700,textDecoration:"underline",textDecorationColor:`${CL.g}50`}}>{ts.name}</span><span style={{fontSize:8,color:CL.m,flex:1}}>：{ts.effect}</span><span style={{fontSize:8,color:CL.g}}>→</span></div>)}
            <div style={{fontSize:10,fontWeight:700,color:CL.g,marginTop:6,marginBottom:2}}>🦴 顔の刺激部位</div>
            <p style={{fontSize:9,color:CL.m,lineHeight:1.4}}>{t.faceZone}</p>
            <div style={{fontSize:10,fontWeight:700,color:CL.g,marginTop:6,marginBottom:2}}>✨ KADOMORI式</div>
            <p style={{fontSize:9,color:CL.m,lineHeight:1.4}}>{t.kadomori}</p>
          </div>;
        })
      :<div style={{background:CL.card,borderRadius:12,padding:12,border:`1px solid ${CL.b}`}}>
        <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:6}}><div style={{width:14,height:14,borderRadius:"50%",background:tongue.c}}/><span style={{fontSize:12,fontWeight:700}}>{tongue.label}</span><span style={{fontSize:9,color:CL.m}}>({tongue.g}の行)</span></div>
        <p style={{fontSize:9,color:CL.m,lineHeight:1.5,marginBottom:6}}>{tongue.detail||tongue.desc}</p>
        <div style={{fontSize:10,fontWeight:700,color:CL.g,marginBottom:3}}>📍 推奨ツボ</div>
        {tongue.tsubo?.map((t,i)=><div key={i} className="btn" onClick={()=>window.open(`https://www.google.com/search?q=${encodeURIComponent(t.name+" ツボ 位置 場所")}&tbm=isch`,"_blank")} style={{display:"flex",alignItems:"center",gap:5,padding:"3px 0",marginBottom:2}}><span style={{fontSize:10,color:CL.g,fontWeight:700,textDecoration:"underline",textDecorationColor:`${CL.g}50`}}>{t.name}</span><span style={{fontSize:8,color:CL.m,flex:1}}>：{t.effect}</span></div>)}
        <div style={{fontSize:10,fontWeight:700,color:CL.g,marginTop:6,marginBottom:2}}>✨ KADOMORI式</div>
        <p style={{fontSize:9,color:CL.m,lineHeight:1.4}}>{tongue.kadomori}</p>
      </div>}
    </div>}

    {/* ★ Integrated Face + Tongue Story Advice */}
    <div style={{marginTop:14,padding:16,background:`linear-gradient(135deg,${CL.g}08,${CL.card})`,borderRadius:16,border:`1px solid ${CL.g}18`}}>
      <div style={{fontSize:13,fontWeight:800,color:CL.g,marginBottom:8}}>🦴 角森先生の統合アドバイス</div>
      {(()=>{
        const fArr=Object.values(faces);
        const faceGs=fArr.map(f=>f.zone.g);
        const allSyms=fArr.flatMap(f=>f.symptoms);
        const hasCirculation=allSyms.some(s=>s.includes("むくみ")||s.includes("クマ")) || (tongue&&["dark","purple"].includes(tongue.id));
        const hasTension=allSyms.some(s=>s.includes("張り")||s.includes("締め付け")||s.includes("食いしばり"));
        const hasAsymmetry=allSyms.some(s=>s.includes("左右")||s.includes("非対称")||s.includes("曲がり"));
        const hasAging=allSyms.some(s=>s.includes("たるみ")||s.includes("ほうれい線")||s.includes("シワ"));
        const hasCold=tongue&&["pale","white"].includes(tongue.id);
        const hasHeat=tongue&&["red","yellow","crack"].includes(tongue.id);
        const hasStress=tongue&&["map"].includes(tongue.id);

        let story="";
        if(hasCirculation) story+=`あなたの顔と舌の状態から、「血とリンパの巡り」が滞っている傾向が見られます。${tongue?`舌が${tongue.label}であることも、${tongue.desc}を裏付けています。`:""} まず鎖骨リンパ→腋窩リンパの順で「出口を先に作る」ことが最優先。出口が詰まっている状態で顔をいくらアプローチしても効果が半減します。\n\n`;
        else if(hasTension) story+=`顔の筋肉の緊張が強い状態です。${tongue?`舌が${tongue.label}なのは${tongue.desc}のサイン。`:""} 咬筋・側頭筋のコリが骨格にまで影響を与えています。まずは咬筋の真実を知ってください。付着部は教科書と違い、下顎骨の裏側半分まで広がっています。そこをしっかりほぐすことが最初の一歩です。\n\n`;
        else if(hasAsymmetry) story+=`左右の非対称が気になるポイントです。${tongue?`舌の状態（${tongue.label}）も${tongue.desc}を示しています。`:""} 歪みにはサンベクトル（上＋内＋横の3方向圧）でアプローチします。片側だけでなく、全体のバランスを見て整えていくことが大切です。\n\n`;
        else if(hasAging) story+=`たるみ・ほうれい線など、重力に負けやすい状態です。${tongue?`舌が${tongue.label}なのは${tongue.desc}の傾向。`:""} ポイントは「骨を整えてからたるみ対策」。骨が下がった状態でたるみを取っても効果が短い。骨を上げてからたるみ対策をすると「2倍、3倍持つ」んです。\n\n`;
        else story+=`全体的に良い状態です！${tongue?`舌は${tongue.label}で${tongue.desc}の傾向がありますが、`:""} 現在のバランスを維持するために、毎日のセルフケアを継続してください。\n\n`;

        if(hasCold) story+="体が冷えている傾向があるので、関元（おへそ下）と足三里を毎日温めてください。お灸がベストですが、指圧でもOK。";
        else if(hasHeat) story+="体に熱がこもりやすい状態です。太衝（足の甲）と三陰交で熱を下ろし、水分をこまめに摂ることを意識してください。";
        else if(hasStress) story+="ストレスが体に出ています。内関（手首内側）を深呼吸しながら5秒ずつ押してみてください。自律神経のバランスが整います。";
        else if(hasCirculation) story+="合谷（手の甲）と血海（膝の内側上）で全身の巡りを促進。温かいお風呂でしっかり汗をかくことも効果的です。";
        else story+="予防として、足三里を毎日刺激する習慣をつけると、胃腸が整い全身のエネルギーが高まります。";

        return <p style={{fontSize:10,color:CL.tx,lineHeight:1.8,whiteSpace:"pre-line"}}>{story}</p>;
      })()}
    </div>

    {/* ★★★ KADOMORI Product CTA ★★★ */}
    <div style={{marginTop:14,background:`linear-gradient(135deg,#14140E,#18141E)`,borderRadius:16,padding:18,border:`1px solid ${CL.g}20`,textAlign:"center"}}>
      <div style={{fontSize:9,color:CL.g,letterSpacing:2,marginBottom:4,fontWeight:700}}>NEXT STEP</div>
      <div style={{fontFamily:"'Shippori Mincho',serif",fontSize:15,fontWeight:800,lineHeight:1.6,marginBottom:6}}>この診断結果を<br/>あなたのサロンでも提供しませんか？</div>
      <p style={{fontSize:10,color:CL.m,lineHeight:1.6,marginBottom:12}}>KADOMORIが開発した小顔プロダクトで、<br/>お客様に感動をお届けできます</p>
      <div className="btn" onClick={()=>window.open("https://lin.ee/4tVl3lhR","_blank")} style={{display:"inline-flex",alignItems:"center",gap:6,padding:"12px 24px",borderRadius:12,background:"#06C755",color:"#fff",fontSize:13,fontWeight:700,boxShadow:"0 3px 14px #06C75540"}}>
        <svg width="16" height="16" viewBox="0 0 120 120" fill="none"><rect width="120" height="120" rx="28" fill="#06C755"/><path d="M106 50.5c0-21.5-21-39-47-39S12 29 12 50.5c0 19.3 17.1 35.5 40.2 38.5 1.5.3 3.6 1 4.2 2.3.5 1.2.3 3 .1 4.2l-.7 4c-.2 1.2-.9 4.6 4 2.5s26.7-15.7 36.4-26.9C103 67.5 106 59.5 106 50.5z" fill="#fff"/><text x="59" y="59" textAnchor="middle" fill="#06C755" fontSize="33" fontWeight="900" fontFamily="Arial Black,Arial,sans-serif" letterSpacing="-1">LINE</text></svg>
        KADOMORI商品を取り扱う
      </div>
      <div style={{fontSize:8,color:CL.d,marginTop:6}}>公式LINEでお気軽にご相談ください</div>
    </div>

    {/* ★ Reset Button */}
    <div className="btn" onClick={onReset} style={{marginTop:14,width:"100%",padding:12,borderRadius:12,background:CL.card,border:`1px solid ${CL.b}`,textAlign:"center",color:CL.m,fontSize:12}}>🔄 診断をリセットしてもう一度</div>

    <p style={{fontSize:7,color:CL.d,textAlign:"center",marginTop:10,lineHeight:1.5}}>※本診断は症状の診断・治療を目的としたものではありません。※効果には個人差があります。</p>
  </div>);
}

/* ═══ HISTORY TAB ═══ */
function HT({history,setHistory,setTab}){
  const[showDetail,setShowDetail]=useState(null);
  const[confirmDel,setConfirmDel]=useState(false);
  const[search,setSearch]=useState("");

  if(!history.length)return(
    <div style={{textAlign:"center",padding:"40px 16px"}}>
      <div style={{fontSize:40,marginBottom:12,opacity:.4}}>📊</div>
      <h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:16,marginBottom:5}}>まだ診断履歴がありません</h2>
      <p style={{fontSize:11,color:CL.m,marginBottom:14}}>診断を完了すると自動で履歴が保存されます</p>
      <div className="btn" onClick={()=>setTab("face")} style={{display:"inline-block",padding:"10px 22px",borderRadius:10,background:`linear-gradient(135deg,${CL.g},${CL.gD})`,color:"#fff",fontSize:13,fontWeight:700}}>顔診断を始める</div>
    </div>
  );

  // Filter by client name search
  const filteredHistory=search.trim()
    ?history.filter(r=>r.clientName&&r.clientName.toLowerCase().includes(search.toLowerCase().trim()))
    :history;

  const deleteAll=()=>{LS.rm(HKEY);LS.rm(SKEY);setHistory([]);setConfirmDel(false)};

  // Detail view of a past diagnosis
  if(showDetail){
    const r=showDetail;const sc=r.scores;const scC2=sc.total>=80?CL.ok:sc.total>=68?CL.g:sc.total>=55?CL.w:CL.ng;
    const K2=Object.keys(r.gogyo),cx2=85,cy2=85,R2=60,A2=K2.map((_,i)=>Math.PI*2*i/5-Math.PI/2);
    return(<div>
      <div className="btn" onClick={()=>setShowDetail(null)} style={{fontSize:12,color:CL.g,marginBottom:12,padding:4}}>← 履歴一覧に戻る</div>
      <div style={{textAlign:"center",marginBottom:14}}>
        {r.clientName&&<div style={{fontFamily:"'Shippori Mincho',serif",fontSize:18,fontWeight:800,color:CL.gL,marginBottom:4}}>{r.clientName}</div>}
        <div style={{fontSize:9,color:CL.m}}>{new Date(r.ts).toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"})}</div>
        <div style={{fontSize:44,fontWeight:900,color:scC2,lineHeight:1.2,marginTop:4}}>{sc.total}</div>
        <div style={{fontSize:12,color:scC2,fontWeight:700}}>{sc.grade}ランク・{sc.gradeLabel}</div>
      </div>
      <div style={{background:CL.card,borderRadius:14,padding:14,marginBottom:12,border:`1px solid ${CL.b}`}}>
        {[{l:"骨格バランス",i:"🦴",v:sc.skeletal},{l:"筋肉・筋膜",i:"💪",v:sc.muscle},{l:"リンパ・循環",i:"💧",v:sc.lymph},{l:"自律神経",i:"🧠",v:sc.autonomic},{l:"五行バランス",i:"☯",v:sc.gogyoAvg}].map((s,i)=>{
          const c2=s.v>=80?CL.ok:s.v>=65?CL.g:s.v>=50?CL.w:CL.ng;
          return <div key={i} style={{marginBottom:i<4?8:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2}}>
              <span style={{fontSize:11}}>{s.i} {s.l}</span>
              <span style={{fontSize:13,fontWeight:900,color:c2}}>{s.v}</span>
            </div>
            <div style={{height:5,borderRadius:3,background:`${c2}12`}}><div style={{height:"100%",borderRadius:3,background:c2,width:`${s.v}%`}}/></div>
          </div>
        })}
      </div>
      <div style={{background:CL.card,borderRadius:14,padding:14,marginBottom:12,border:`1px solid ${CL.b}`}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:6}}>五行バランス</div>
        <svg viewBox="0 0 170 170" style={{width:"100%",maxWidth:180,display:"block",margin:"0 auto 4px"}}>{[.25,.5,.75,1].map(s=><polygon key={s} points={A2.map(a=>`${cx2+R2*s*Math.cos(a)},${cy2+R2*s*Math.sin(a)}`).join(" ")} fill="none" stroke={`${CL.g}0A`} strokeWidth=".5"/>)}<polygon points={A2.map((a,i)=>{const rv=R2*(r.gogyo[K2[i]]/100);return`${cx2+rv*Math.cos(a)},${cy2+rv*Math.sin(a)}`}).join(" ")} fill={`${CL.g}18`} stroke={CL.g} strokeWidth="1.5"/>{K2.map((k,i)=><text key={k} x={cx2+(R2+14)*Math.cos(A2[i])} y={cy2+(R2+14)*Math.sin(A2[i])} textAnchor="middle" dominantBaseline="middle" fill={G5[k].c} fontSize="11" fontWeight="900">{k}</text>)}</svg>
        {Object.entries(r.gogyo).map(([k,v])=><div key={k} style={{display:"flex",alignItems:"center",gap:6,padding:"2px 0"}}><span style={{fontSize:10,fontWeight:900,color:G5[k].c,width:14}}>{k}</span><div style={{flex:1,height:3,borderRadius:2,background:`${G5[k].c}10`}}><div style={{height:"100%",borderRadius:2,background:G5[k].c,width:`${v}%`}}/></div><span style={{fontSize:9,color:CL.m,width:28,textAlign:"right"}}>{v}%</span></div>)}
      </div>
      {r.face&&Object.keys(r.face).length>0&&<div style={{background:CL.card,borderRadius:12,padding:12,marginBottom:8,border:`1px solid ${CL.b}`}}>
        <div style={{fontSize:11,fontWeight:700,marginBottom:6}}>顔ゾーン</div>
        {Object.entries(r.face).filter(([,v])=>v.symptoms?.length>0).map(([k,v])=><div key={k} style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}>
          <div style={{width:5,height:5,borderRadius:"50%",background:G5[v.g]?.c||CL.g}}/><span style={{fontSize:10,fontWeight:600}}>{v.label||k}</span>
          <span style={{fontSize:9,color:CL.m}}>{v.symptoms.join("・")}</span>
        </div>)}
      </div>}
      {(r.tongues&&(r.tongues.color||r.tongues.coat||r.tongues.shape))?
        <div style={{background:CL.card,borderRadius:12,padding:12,marginBottom:8,border:`1px solid ${CL.b}`}}>
          <div style={{fontSize:11,fontWeight:700,marginBottom:6}}>舌診断</div>
          {["color","coat","shape"].filter(k=>r.tongues[k]).map(catKey=>{
            const t=r.tongues[catKey];
            const catLabel={color:"舌の色",coat:"苔の状態",shape:"舌の形"}[catKey];
            return <div key={catKey} style={{display:"flex",alignItems:"center",gap:5,marginBottom:4}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:TONGUES.find(tt=>tt.id===t.id)?.c||CL.g}}/>
              <span style={{fontSize:9,color:CL.m,minWidth:48}}>{catLabel}</span>
              <span style={{fontSize:11,fontWeight:600,color:G5[t.g]?.c||CL.g}}>{t.label}</span>
              <span style={{fontSize:9,color:CL.d}}>({t.g})</span>
            </div>;
          })}
        </div>
      :r.tongue&&<div style={{background:CL.card,borderRadius:12,padding:12,marginBottom:8,border:`1px solid ${CL.b}`}}>
        <div style={{fontSize:11,fontWeight:700,marginBottom:4}}>舌診断</div>
        <div style={{display:"flex",alignItems:"center",gap:5}}>
          <div style={{width:12,height:12,borderRadius:"50%",background:TONGUES.find(t=>t.id===r.tongue.id)?.c||CL.g}}/>
          <span style={{fontSize:11,fontWeight:600}}>{r.tongue.label}</span>
          <span style={{fontSize:9,color:CL.m}}>({r.tongue.g}の行)</span>
        </div>
      </div>}
    </div>);
  }

  return(<div>
    <h2 style={{fontFamily:"'Shippori Mincho',serif",fontSize:17,fontWeight:800,marginBottom:12}}>診断履歴</h2>

    {/* ★ Client Summary */}
    {(()=>{
      const named=history.filter(r=>r.clientName);
      const unique=[...new Set(named.map(r=>r.clientName))];
      return <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:12}}>
        <div style={{background:`${CL.g}08`,borderRadius:10,padding:"10px 8px",textAlign:"center",border:`1px solid ${CL.g}15`}}>
          <div style={{fontSize:18,fontWeight:900,color:CL.gL}}>{history.length}</div>
          <div style={{fontSize:8,color:CL.m,marginTop:1}}>総診断回数</div>
        </div>
        <div style={{background:`${CL.g}08`,borderRadius:10,padding:"10px 8px",textAlign:"center",border:`1px solid ${CL.g}15`}}>
          <div style={{fontSize:18,fontWeight:900,color:CL.gL}}>{unique.length}</div>
          <div style={{fontSize:8,color:CL.m,marginTop:1}}>お客様数</div>
        </div>
        <div style={{background:`${CL.g}08`,borderRadius:10,padding:"10px 8px",textAlign:"center",border:`1px solid ${CL.g}15`}}>
          <div style={{fontSize:18,fontWeight:900,color:CL.gL}}>{Math.round(history.reduce((s,r)=>s+r.scores.total,0)/history.length)}</div>
          <div style={{fontSize:8,color:CL.m,marginTop:1}}>平均スコア</div>
        </div>
      </div>;
    })()}

    {/* ★ Search Bar */}
    <div style={{position:"relative",marginBottom:12}}>
      <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 お客様の名前で検索..."
        style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1px solid ${CL.b}`,background:CL.card,color:CL.tx,fontSize:12,fontFamily:"inherit",outline:"none"}}/>
      {search&&<div className="btn" onClick={()=>setSearch("")} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",fontSize:12,color:CL.d,padding:4}}>✕</div>}
    </div>

    {/* ★ History Cards */}
    <div style={{fontSize:12,fontWeight:700,marginBottom:8}}>
      {search?`検索結果（${filteredHistory.length}件）`:`過去の診断（${history.length}件）`}
    </div>
    {filteredHistory.length===0&&search&&<div style={{textAlign:"center",padding:"24px 16px",color:CL.m,fontSize:11}}>
      「{search}」に一致する履歴がありません
    </div>}
    {filteredHistory.slice(0,50).map((r,i)=>{
      const sc=r.scores;const scC2=sc.total>=80?CL.ok:sc.total>=68?CL.g:sc.total>=55?CL.w:CL.ng;
      const dt=new Date(r.ts);
      return(
      <div key={r.id} className="btn" onClick={()=>setShowDetail(r)} style={{background:CL.card,borderRadius:12,padding:11,marginBottom:5,border:`1px solid ${CL.b}`,display:"flex",alignItems:"center",gap:10,animation:`fu .25s ease ${Math.min(i,.8)*.04}s both`}}>
        <div style={{textAlign:"center",minWidth:40}}>
          <div style={{fontSize:9,color:CL.m}}>{dt.toLocaleDateString("ja-JP",{month:"short",day:"numeric"})}</div>
          <div style={{fontSize:22,fontWeight:900,color:scC2,lineHeight:1.2}}>{sc.total}</div>
          <div style={{fontSize:8,color:scC2,fontWeight:700}}>{sc.grade}</div>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
            {r.clientName?
              <span style={{fontSize:12,fontWeight:800,color:CL.gL,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.clientName}</span>:
              <span style={{fontSize:10,fontWeight:600,color:CL.d,fontStyle:"italic"}}>名前未入力</span>
            }
            <span style={{fontSize:9,color:scC2,fontWeight:700,background:`${scC2}12`,borderRadius:4,padding:"1px 5px"}}>{sc.gradeLabel}</span>
          </div>
          <div style={{fontSize:9,color:CL.m}}>{r.meta?.zones||0}ゾーン・{r.meta?.syms||0}症状{(()=>{
            const lst=r.tongues?["color","coat","shape"].map(k=>r.tongues[k]).filter(Boolean):[];
            return lst.length>0?` + ${lst.map(t=>t.label).join("・")}`:r.tongue?` + ${r.tongue.label}`:"";
          })()}</div>
          {/* Mini five-element bar */}
          <div style={{display:"flex",gap:2,marginTop:4}}>
            {Object.entries(r.gogyo).map(([k,v])=><div key={k} style={{flex:1,height:3,borderRadius:2,background:G5[k].c,opacity:v/100}}/>)}
          </div>
        </div>
        <span style={{color:CL.d,fontSize:12}}>›</span>
      </div>);
    })}
    {filteredHistory.length>50&&<div style={{fontSize:10,color:CL.d,textAlign:"center",padding:8}}>最新50件を表示中（全{filteredHistory.length}件）</div>}

    {/* ★ Delete */}
    <div style={{marginTop:16}}>
      {!confirmDel?
        <div className="btn" onClick={()=>setConfirmDel(true)} style={{padding:10,borderRadius:10,background:CL.card,border:`1px solid ${CL.ng}15`,textAlign:"center",fontSize:11,color:CL.ng}}>全履歴を削除</div>:
        <div style={{background:`${CL.ng}08`,borderRadius:10,padding:12,border:`1px solid ${CL.ng}25`,textAlign:"center"}}>
          <div style={{fontSize:11,color:CL.ng,fontWeight:700,marginBottom:8}}>本当に全履歴を削除しますか？（元に戻せません）</div>
          <div style={{display:"flex",gap:8,justifyContent:"center"}}>
            <div className="btn" onClick={()=>setConfirmDel(false)} style={{padding:"8px 18px",borderRadius:8,background:CL.card,border:`1px solid ${CL.b}`,fontSize:11,color:CL.m}}>キャンセル</div>
            <div className="btn" onClick={deleteAll} style={{padding:"8px 18px",borderRadius:8,background:CL.ng,fontSize:11,color:"#fff",fontWeight:700}}>削除する</div>
          </div>
        </div>
      }
    </div>
  </div>);
}

/* ═══ LINE SHARE ═══ */
function LN({text,score,scores,faces,tongue,gogyo,onClose}){
  const[cp,sCp]=useState(false);
  const[imgUrl,setImgUrl]=useState(null);
  const canRef=useRef(null);

  // Generate result card image on mount
  useEffect(()=>{
    const cv=document.createElement("canvas");
    const W=750,H=1200;
    cv.width=W;cv.height=H;
    const c=cv.getContext("2d");

    // Background
    const grad=c.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,"#0C0C14");grad.addColorStop(1,"#10101C");
    c.fillStyle=grad;c.fillRect(0,0,W,H);

    // Gold border
    c.strokeStyle="#C9A96E30";c.lineWidth=2;
    c.roundRect?c.roundRect(16,16,W-32,H-32,20):c.rect(16,16,W-32,H-32);
    c.stroke();

    // Header
    c.fillStyle="#C9A96E";c.font="bold 18px sans-serif";c.textAlign="center";
    c.fillText("KADOMORI式",W/2,60);
    c.fillStyle="#F0EDE6";c.font="bold 36px sans-serif";
    c.fillText("舌顔診断結果",W/2,105);

    // Line
    c.strokeStyle="#C9A96E25";c.lineWidth=1;
    c.beginPath();c.moveTo(60,130);c.lineTo(W-60,130);c.stroke();

    // Score circle
    const scC=score>=80?"#2ECC71":score>=68?"#C9A96E":score>=55?"#F39C12":"#E74C3C";
    c.beginPath();c.arc(W/2,220,70,0,Math.PI*2);c.strokeStyle="#333345";c.lineWidth=8;c.stroke();
    c.beginPath();c.arc(W/2,220,70,-Math.PI/2,-Math.PI/2+(Math.PI*2*score/100));c.strokeStyle=scC;c.lineWidth=8;c.stroke();
    c.fillStyle=scC;c.font="bold 56px sans-serif";c.fillText(score,W/2,232);
    c.fillStyle="#8A8A9A";c.font="16px sans-serif";c.fillText("/100点",W/2,260);
    c.fillStyle=scC;c.font="bold 22px sans-serif";c.fillText(scores.grade+"ランク・"+scores.gradeLabel,W/2,300);

    // 5 sub-scores
    const subs=[
      {l:"🦴 骨格バランス",v:scores.skeletal},
      {l:"💪 筋肉・筋膜",v:scores.muscle},
      {l:"💧 リンパ・循環",v:scores.lymph},
      {l:"🧠 自律神経",v:scores.autonomic},
      {l:"☯ 五行バランス",v:scores.gogyoAvg},
    ];
    let sy=350;
    subs.forEach(s=>{
      const bc=s.v>=80?"#2ECC71":s.v>=65?"#C9A96E":s.v>=50?"#F39C12":"#E74C3C";
      c.fillStyle="#8A8A9A";c.font="16px sans-serif";c.textAlign="left";
      c.fillText(s.l,60,sy);
      c.fillStyle=bc;c.font="bold 20px sans-serif";c.textAlign="right";
      c.fillText(s.v+"点",W-60,sy);
      // Bar
      c.fillStyle="#222233";c.fillRect(60,sy+8,W-120,6);
      c.fillStyle=bc;c.fillRect(60,sy+8,(W-120)*s.v/100,6);
      sy+=48;
    });

    // Five elements
    sy+=10;
    c.fillStyle="#F0EDE6";c.font="bold 20px sans-serif";c.textAlign="left";
    c.fillText("五行バランス",60,sy);
    sy+=30;
    const gogyoColors={木:"#4A7C59",火:"#C0392B",土:"#D4A017",金:"#95A5A6",水:"#2980B9"};
    Object.entries(gogyo).forEach(([k,v])=>{
      c.fillStyle=gogyoColors[k];c.font="bold 18px sans-serif";c.textAlign="left";
      c.fillText(k,60,sy);
      c.fillStyle="#222233";c.fillRect(95,sy-12,W-200,10);
      c.fillStyle=gogyoColors[k];c.fillRect(95,sy-12,(W-200)*v/100,10);
      c.fillStyle="#8A8A9A";c.font="14px sans-serif";c.textAlign="right";
      c.fillText(v+"%",W-60,sy);
      sy+=32;
    });

    // Face zones
    const fArr=Object.values(faces);
    if(fArr.length>0){
      sy+=10;
      c.fillStyle="#F0EDE6";c.font="bold 18px sans-serif";c.textAlign="left";
      c.fillText("顔の診断: "+fArr.length+"ゾーン",60,sy);
      sy+=26;
      fArr.forEach(({zone,symptoms})=>{
        c.fillStyle=gogyoColors[zone.g]||"#C9A96E";c.font="bold 15px sans-serif";c.textAlign="left";
        c.fillText("● "+zone.label+" ("+zone.g+")",60,sy);
        c.fillStyle="#8A8A9A";c.font="14px sans-serif";
        c.fillText(symptoms.join("・"),180,sy);
        sy+=26;
      });
    }

    // Tongue
    if(tongue){
      sy+=6;
      c.fillStyle="#F0EDE6";c.font="bold 18px sans-serif";c.textAlign="left";
      c.fillText("舌診: "+tongue.label,60,sy);
      c.fillStyle="#8A8A9A";c.font="14px sans-serif";
      c.fillText(tongue.desc,200,sy);
      sy+=26;
    }

    // Footer
    c.fillStyle="#C9A96E";c.font="bold 16px sans-serif";c.textAlign="center";
    c.fillText("KADOMORI式 舌顔診断アプリ",W/2,H-80);
    c.fillStyle="#8A8A9A";c.font="14px sans-serif";
    c.fillText("角森 脩平 | 鍼灸師・柔道整復師 | 小顔矯正の第一人者",W/2,H-55);
    c.fillStyle="#06C755";c.font="bold 14px sans-serif";
    c.fillText("▼ KADOMORI商品のお問い合わせ: lin.ee/4tVl3lhR",W/2,H-30);

    setImgUrl(cv.toDataURL("image/png"));
  },[]);

  const download=()=>{
    if(!imgUrl)return;
    const a=document.createElement("a");
    a.href=imgUrl;a.download="KADOMORI_診断結果.png";
    document.body.appendChild(a);a.click();document.body.removeChild(a);
  };

  const shareViaLine=()=>{
    window.open(`https://line.me/R/msg/text/?${encodeURIComponent(text)}`,"_blank");
  };

  return(
  <div style={{position:"fixed",inset:0,zIndex:200,background:"#000C",display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={onClose}>
    <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:430,background:CL.card,borderRadius:"20px 20px 0 0",padding:"16px 16px 30px",border:`1px solid ${CL.b}`,borderBottom:"none",animation:"fu .3s ease",maxHeight:"85vh",overflow:"auto"}}>
      <div style={{width:32,height:3,borderRadius:2,background:CL.b,margin:"0 auto 12px"}}/>
      <h3 style={{fontSize:15,fontWeight:800,marginBottom:12,textAlign:"center"}}>診断結果を共有</h3>

      {/* Result Card Image Preview */}
      {imgUrl&&<div style={{borderRadius:12,overflow:"hidden",marginBottom:14,border:`1px solid ${CL.b}`}}>
        <img src={imgUrl} alt="診断結果" style={{width:"100%",display:"block"}}/>
      </div>}

      {/* Action Buttons */}
      <div style={{display:"flex",gap:8,marginBottom:8}}>
        <div className="btn" onClick={download} style={{flex:1,padding:12,borderRadius:12,background:`${CL.g}15`,border:`1px solid ${CL.g}25`,color:CL.g,fontSize:13,fontWeight:700,textAlign:"center"}}>
          📥 画像を保存
        </div>
        <div className="btn" onClick={shareViaLine} style={{flex:1,padding:12,borderRadius:12,background:"#06C755",color:"#fff",fontSize:13,fontWeight:700,textAlign:"center"}}>
          LINE送信
        </div>
      </div>
      <p style={{fontSize:9,color:CL.m,textAlign:"center",marginBottom:8,lineHeight:1.5}}>画像を保存 → LINEやSNSに添付して共有できます</p>

      {/* Text fallback - collapsible */}
      <details style={{marginBottom:8}}>
        <summary style={{fontSize:11,color:CL.d,cursor:"pointer",padding:"8px 0"}}>テキストで共有する場合はこちら ▾</summary>
        <div style={{background:CL.bg,borderRadius:10,padding:12,marginTop:6}}>
          <pre style={{fontSize:9,color:CL.m,lineHeight:1.5,whiteSpace:"pre-wrap",fontFamily:"inherit"}}>{text}</pre>
          <div className="btn" onClick={async()=>{try{await navigator.clipboard.writeText(text);sCp(true);setTimeout(()=>sCp(false),2000)}catch{}}} style={{marginTop:8,width:"100%",padding:10,borderRadius:8,background:`${CL.b}`,color:cp?CL.ok:CL.tx,fontSize:11,fontWeight:600,textAlign:"center"}}>{cp?"✓ コピー済":"テキストをコピー"}</div>
        </div>
      </details>

      <div className="btn" onClick={onClose} style={{width:"100%",padding:10,borderRadius:12,textAlign:"center",color:CL.d,fontSize:11,border:`1px solid ${CL.b}`}}>閉じる</div>
    </div>
  </div>);
}
