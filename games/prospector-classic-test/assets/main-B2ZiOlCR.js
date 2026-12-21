(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={about:`How the browser view feels: walking pace, the attract replay's pace, how long a hold is, how far a run or walk goes before it stops by itself, and how the look cursor moves. Times are in milliseconds. endPauseMs is the pause after a run ends before its score shows. view sets the classic map's tiles: how many fit across the narrower side at most, the fewest pixels a tile may have when fitted, the most, and how far zoom goes in and out with the smallest and largest tile it allows. levelCardMs is the least time a level up's card stays, whatever is pressed, unless it is tapped.`,walkMs:{slow:140,normal:70,fast:25},longPressMs:450,mostRunSteps:80,mostWalkSteps:300,look:{edgeMargin:2,fastStep:8},attract:{stepMs:110,endPauseMs:3500},endPauseMs:700,view:{mostTiles:34,fewestPx:14,mostPx:40,mostZoomedOut:.5,mostZoomedIn:2.5,smallestPx:8,largestPx:80},levelCardMs:3e3},t=class{#e=new Set;connect(e){return this.#e.add(e),()=>this.#e.delete(e)}emit(e){for(let t of[...this.#e])t(e)}clear(){this.#e.clear()}},n=e.longPressMs,r=12,i={ArrowUp:`north`,ArrowDown:`south`,ArrowLeft:`west`,ArrowRight:`east`,q:`northwest`,w:`north`,e:`northeast`,a:`west`,d:`east`,z:`southwest`,x:`south`,c:`southeast`},a={Numpad8:`north`,Numpad2:`south`,Numpad4:`west`,Numpad6:`east`,Numpad7:`northwest`,Numpad9:`northeast`,Numpad1:`southwest`,Numpad3:`southeast`},o={" ":`wait`,s:`wait`,".":`wait`,h:`rest`,g:`pickUp`,",":`pickUp`,u:`use`,W:`wieldWear`,T:`takeOff`,D:`drop`,p:`potion`,r:`scroll`,n:`wand`,v:`swap`,t:`throw`,f:`fire`,C:`name`,i:`bag`,">":`down`,"<":`up`,l:`look`,";":`look`,K:`skills`,J:`journal`,N:`newGame`,Escape:`cancel`,Enter:`confirm`,"+":`zoomIn`,"=":`zoomIn`,"-":`zoomOut`,1:`guard`,2:`steady`,3:`attack`,4:`allOut`};function s(e){if(e.ctrlKey||e.metaKey)return e.key.toLowerCase()===`p`?{kind:`history`}:null;if(e.altKey)return null;let t=a[e.code]??i[e.key]??i[e.key.toLowerCase()];if(t&&!(e.key.length===1&&o[e.key]))return{kind:`move`,direction:t,run:e.shiftKey};if(e.code===`Numpad5`||e.code===`NumpadDecimal`)return{kind:`wait`};let n=o[e.key];return n?{kind:n}:null}function c(e){return e.key===`Tab`||e.ctrlKey||e.metaKey||e.altKey||/^F\d+$/.test(e.key)}function l(e){return e instanceof HTMLElement?e.isContentEditable||e.tagName===`TEXTAREA`||e instanceof HTMLInputElement:!1}var u=class{intent=new t;pressed=new t;hovered=new t;interrupted=new t;button=new t;panned=new t;zoomed=new t;capture=null;#e=new AbortController;constructor(e){let t=this.#e.signal;window.addEventListener(`keydown`,e=>{if(l(e.target)||e.target instanceof HTMLButtonElement&&(e.key===`Enter`||e.key===` `))return;let t=this.capture?.(e)??`game`;if(t===`browser`)return;if(t===`used`){e.preventDefault();return}let n=s(e);n&&(e.preventDefault(),this.interrupted.emit(),this.intent.emit(n))},{signal:t}),d(e,{tap:(e,t)=>this.#n({x:e,y:t,long:!1}),long:(e,t)=>this.#n({x:e,y:t,long:!0}),signal:t}),e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&this.hovered.emit({x:e.clientX,y:e.clientY})},{signal:t}),e.addEventListener(`pointerleave`,()=>this.hovered.emit(null),{signal:t}),this.#t(e,t)}key(e,t){d(e,{tap:()=>this.pressButton(t,!1),long:()=>this.pressButton(t,!0),signal:this.#e.signal})}pressButton(e,t){this.interrupted.emit(),this.button.emit({button:e,long:t})}#t(e,t){let n=new Map,i=!1,a=0,o=()=>{let[e,t]=[...n.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0};e.addEventListener(`pointerdown`,e=>{n.set(e.pointerId,{x:e.clientX,y:e.clientY}),i=!1,a=o()},{signal:t}),e.addEventListener(`pointermove`,e=>{let t=n.get(e.pointerId);if(!t)return;let s={x:e.clientX,y:e.clientY};if(n.size>=2){n.set(e.pointerId,s);let t=o();a>0&&t>0&&this.zoomed.emit(t/a),a=t}else!i&&Math.hypot(s.x-t.x,s.y-t.y)<=r||(i=!0,n.set(e.pointerId,s),this.panned.emit({dx:s.x-t.x,dy:s.y-t.y}))},{signal:t});let s=e=>{n.delete(e.pointerId),a=o()};e.addEventListener(`pointerup`,s,{signal:t}),e.addEventListener(`pointercancel`,s,{signal:t}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoomed.emit(e.deltaY<0?1.12:1/1.12)},{signal:t,passive:!1})}press(e){this.interrupted.emit(),this.intent.emit(e)}dispose(){this.#e.abort()}#n(e){this.interrupted.emit(),this.pressed.emit(e)}};function d(e,t){let i=null,a=null,o=!1,s=()=>{i!==null&&window.clearTimeout(i),i=null},c=t.signal?{signal:t.signal}:{},l=()=>{e.classList.remove(`pressed`),s(),a=null};e.addEventListener(`pointerdown`,r=>{if(r.button!==2&&r.button===0){if(a)l();else if(a={x:r.clientX,y:r.clientY,id:r.pointerId},o=!1,e.classList.add(`pressed`),s(),t.long){let r=t.long;i=window.setTimeout(()=>{o=!0,i=null,e.classList.remove(`pressed`),a&&r(a.x,a.y)},n)}}},c),e.addEventListener(`pointermove`,t=>{a&&t.pointerId===a.id&&Math.hypot(t.clientX-a.x,t.clientY-a.y)>r&&(s(),a=null,e.classList.remove(`pressed`))},c),e.addEventListener(`pointerup`,n=>{e.classList.remove(`pressed`),s(),a&&n.pointerId===a.id&&!o&&t.tap(n.clientX,n.clientY),a=null},c),e.addEventListener(`pointercancel`,l,c),e.addEventListener(`pointerleave`,l,c),e.addEventListener(`click`,n=>{if(n.detail!==0)return;let r=e.getBoundingClientRect();t.tap(r.left+r.width/2,r.top+r.height/2)},c),e.addEventListener(`contextmenu`,e=>{e.preventDefault(),l(),(t.long??t.tap)(e.clientX,e.clientY)},c)}var f={about:`The stage 0 dungeon (spec section 4). Levels 1 to 18 come from the Hack-style generator. Tables are by depth at levels 1, 9 and 18; values between are filled in evenly and rounded. A pair is a least and a most.`,side:{about:`Squares a side: every level is square.`,1:56,9:60,18:64},roomsLeast:{1:7,9:9,18:10},roomsMost:{1:9,9:11,18:13},irregularShare:{about:`The share of rooms that are cross-shaped or round.`,1:.1,9:.125,18:.2},loopsLeast:{1:1,9:2,18:4},loopsMost:{1:2,9:4,18:6},litShare:{1:.9,9:.65,18:.4},secretDoorShare:{1:.05,9:.1,18:.15},stairsDownMost:{about:`Stairs down: 1 up to this many.`,1:1,9:2,18:3},chasmChance:{1:0,9:.2,18:.3},traps:{1:1,9:3,18:5},wellChance:{1:.3,9:.3,18:.3},monsterGroups:{1:4,9:6,18:9},room:{about:`Room sizes inside the walls. Rooms are placed with at least gap squares of rock between their walls. A cross is two crossing bars; a round room is a circle cut from its square. Each room is tried in up to candidates places that fit, and goes in the one farthest from the rooms so far. roundShare: the share of irregular rooms that are round rather than cross-shaped.`,width:[3,12],height:[3,8],irregularSize:[5,9],gap:1,tries:2e3,candidates:10,roundShare:.5},passages:{about:`wander bends dug passages a little. A loop is added between two rooms whose walk is at least loopRatio times their distance on the map, nearest first, up to loopReach squares apart. cornerCost: the extra cost of digging a square that would touch another passage only at a corner.`,wander:.35,loopRatio:2.5,loopReach:24,cornerCost:50},deadEnds:{about:`Dead ends left after pruning: each is a spur of spurLength squares dug off a passage, and usually hides something: an item, a trap or the obelisk. itemShare: the share of hidden things that are an item rather than a trap; a trap there counts towards the level's traps. hiddenItems: the kinds of item hidden there, equally likely.`,count:[1,2],spurLength:[4,8],hideChance:.8,itemShare:.5,hiddenItems:[`potion`,`scroll`,`stone`]},chasm:{about:`A chasm is a patch of this many squares in a room, never cutting the stairs apart.`,size:[3,7]},stairsDownApart:{about:`Stairs down are in rooms at least this share of the longest walk from the stairs up.`,value:.5},shrine:{about:`The obelisk's shrine is 5 by 5 inside with this chance, otherwise 3 by 3.`,largeChance:.25},maze:{about:`The Maze has the level 18 amounts of loose items and monster groups, and the minotaur roams it.`,as:18},keepFromStairsUp:{about:`Squares (in steps of eight ways) kept between the stairs up and a new trap, well or lone obelisk.`,trap:3,well:3,obelisk:4},stairsLanding:{about:`An extra stairs down lands at least this many steps from the stairs up on the level below.`,value:10},ammunition:{about:`The share of ammunition bundles that are arrows; the rest are sling stones.`,arrowShare:.5},digging:{about:`How hard rock is to dig, by its distance in squares from the level as it was made: its rooms, passages and doors. Within normalWithin squares, digging takes the usual time. Within slowWithin, it takes slowTimes as long. Further out the rock cannot be dug, so digging opens shortcuts but never a way round the level's design (Steve, 21 Dec). The Maze and the Temple cannot be dug at all.`,normalWithin:2,slowWithin:4,slowTimes:2,pit:{about:`A pit dug in the floor with the pick (Steve, 21 Dec): it takes timesDig times the turns of digging through rock, and holds a monster that walks into it for depth turns. Held in a pit, a monster cannot defend itself.`,timesDig:2,depth:2}},special:{about:`The depths of the hand-made levels: the Maze, where the minotaur roams, and the Temple, where the amulet lies.`,mazeDepth:19,templeDepth:20},sureWeapon:{about:`On these levels one weapon always lies on a room floor away from the room the prospector arrives in, so the crude starting weapon can be bettered early (Steve, 21 Dec). Its kind is fully random from those found at that depth, but never the pick, which is a tool. It is never worse than leastQuality, and never cursed: its enchantment is at least leastEnchantment. It comes on top of the level's usual items.`,depths:[1,2],leastQuality:`plain`,leastEnchantment:0},lightSpill:{about:`Light spills out of a lit room through its doorways: the doorway and up to this many squares of passage beyond it are lit, so a lit room seen from a dark corridor does not float in the dark (Steve, 21 Dec).`,squares:3},doors:{about:`Closing and jamming doors (Steve, 21 Dec). A closed door blocks the way and the view. Monsters whose letters are listed as openers open a closed door in one turn. A jammed door holds them; monsters of the sizes in breakers bash it, one blow a turn, and break it after jamBlows blows (an unjammed closed door breaks in one). A broken door cannot be closed again. The prospector jams a door with the pick in the bag. safeRest: resting is quiet (no snore risk) when the prospector is shut in by walls and closed doors, in an area of at most regionMost squares with no awake monster in it, or within stairsTurns turns of arriving by the stairs and within stairsWithin squares of the arrival.`,jamBlows:6,openers:[`k`,`o`,`G`,`g`,`h`,`O`,`T`,`H`,`@`,`n`,`l`,`i`,`M`,`&`],breakers:[`large`,`huge`],safeRest:{regionMost:300,stairsTurns:30,stairsWithin:3}},stairsFollow:{about:`Hostile monsters next to the prospector when it takes the stairs follow it, arriving delay turns later next to where it arrived (Steve, 21 Dec: monsters come up, but slower).`,delay:3}},p={about:`How a monster's words become numbers. Every monster in monsters.json is described in words: size, toughness, attack, defence, damage, speed and pack. This file turns those words, and the level the monster is met on, into the numbers the combat rules use. All values are starting points for playtesting. The level used is the dungeon level the monster is met on, held inside its band.`,prospectorAtStart:{about:`For comparison only: roughly where a new heir starts. Attack and defence are base (B) and learned (L) as in the combat rules.`,attackBase:30,attackLearned:10,defenceBase:25,defenceLearned:5,health:20},attack:{about:`Attack base B = core + perLevel x level + the word's bonus. Attack learned L = learnedPerLevel x level. Growth eases off past the knee: each level beyond it counts as lateShare of a level.`,core:15,perLevel:2.5,learnedPerLevel:2,words:{feeble:-10,poor:-5,fair:0,good:8,deadly:16},knee:99,lateShare:1},defence:{about:`Defence base B = core + perLevel x level + the word's bonus. Defence learned L = learnedPerLevel x level.`,core:12,perLevel:2.5,learnedPerLevel:1.5,words:{clumsy:-10,slow:-5,fair:0,nimble:8,elusive:16},knee:99,lateShare:1},health:{about:`Health = the size's base x the toughness multiplier x (1 + growthPerLevel x level), rounded, at least 1.`,growthPerLevel:.05,size:{tiny:3,small:6,medium:10,large:18,huge:30},toughness:{frail:.5,weak:.75,sturdy:1,tough:1.5,"very tough":2.25}},damage:{about:`Damage per hit is the word's dice, plus one for every levelsPerBonus levels.`,levelsPerBonus:4,words:{none:{dice:0,sides:0},scratch:{dice:1,sides:2},light:{dice:1,sides:4},moderate:{dice:1,sides:6},heavy:{dice:2,sides:6},crushing:{dice:3,sides:6}}},speed:{about:`Moves for each of the prospector's turns.`,words:{"very slow":.5,slow:.75,normal:1,fast:1.5,"very fast":2}},pack:{about:`How many come together, from least to most. Packs grow by one, at both ends, for every levelsPerExtra levels below the first level of the monster's band.`,levelsPerExtra:4,words:{alone:[1,1],pair:[1,2],"small group":[2,4],pack:[3,6],swarm:[5,10]}},experience:{about:`Experience for a kill = perLevel x level x the toughness multiplier, plus specialBonus for each special, rounded.`,perLevel:5,specialBonus:5},placement:{about:`How monsters are placed and woken in stage 0. asleepChance: the share of monsters that start asleep. fightNoise: each turn with fighting, the chance each sleeper in the same room wakes, or within passageRange squares in a passage. lateArrivalChance: each turn, the chance a new monster suited to the depth appears out of sight, awake. notInStage0: monsters that wait for stage 1. neutralGroups: the least and most neutral groups on a level, besides the monster groups in levelGen.json. deeperGroupChance: the chance a group comes from up to 3 levels deeper. safeDistance: no group starts within this many steps of the stairs up. groupSpread: a group's members stand within this many steps of each other. minotaurAway: the minotaur starts at least this many steps from the Maze's stairs up.`,asleepChance:.6,fightNoise:.15,fightNoisePassageRange:5,lateArrivalChance:.0142857,notInStage0:[`giant-eel`,`river-crab`,`stray-dwarf`],neutralGroups:[1,3],deeperGroupChance:.05,safeDistance:7,groupSpread:3,minotaurAway:21},specials:{poison:`Its bite or sting poisons. Constitution resists`,"sleep bite":`Its bite can send the prospector to sleep`,"paralysing gaze":`Hitting it in melee can paralyse the attacker`,sticky:`Holds the prospector in place`,"stinging touch":`Stings anyone who hits it in melee`,spreads:`Slowly grows into empty squares next to it`,"corrodes weapons":`Hitting it can corrode a metal weapon`,"rusts metal":`Its touch rusts metal weapons and armour`,"steals gems":`Steals gems, then teleports away`,"steals items":`Steals an item, then teleports away`,teleports:`Teleports away when hurt or cornered`,digs:`Digs through rock`,throws:`Throws weapons or rocks from range`,flies:`Flies, so it crosses chasms and water`,erratic:`Flies erratically and is hard to pin down`,"straight lines only":`Can only move up, down, left and right`,"warns kin":`Warns others of its kind when attacked`,neutral:`Leaves the prospector alone until annoyed`,leads:`Leads a band and makes it braver`,"heals others":`Heals or rallies its band`,webs:`Spins webs that hold whoever walks into them`,grabs:`Grabs and crushes`,engulfs:`Swallows its prey; swallowed items show inside it`,"drains memory":`Makes the prospector forget parts of the map`,regenerates:`Heals each turn, and gets back up unless finished properly`,splits:`Splits in two when hit with a metal weapon`,"through rock":`Moves through rock`,"eats gems":`Eats gems, including the prospector's`,"fire breath":`Breathes fire in a line`,"cold breath":`Breathes cold in a line`,"lightning breath":`Breathes lightning in a line`,"fire touch":`Its touch burns`,"never surprised":`Has two heads, so sneaking past it fails`,"ignores sleep and slow":`Sleep and slow do nothing to it`,wanders:`Roams the whole level, so it can turn up anywhere`,"bane weapon":`One weapon in the level is especially deadly against it`,swallows:`Waits under the floor and swallows its prey whole`,"dims lantern":`Shrinks the lantern's light while it lives`,"shuns light":`Cannot enter the lantern's light; strikes from the edge of it`,"drains health":`Heals itself with the health it drains`,scatters:`Scatters when hurt, and gathers again`,"drops from ceiling":`Waits on the ceiling and drops on whoever passes`,"poses as floor":`Lies flat as the floor until stepped on`,"poses as item":`Poses as an item for sale`,summons:`Calls more of its kind`,berserk:`Fights harder as it is hurt and never runs`,swims:`Lives in water and strikes from it`,"carries gems":`Often carries gems`,"guards hoard":`Stays with its hoard and defends it first`,guardian:`A guardian of the Amulet, released when it is taken`,"fast learner":`Grows tougher deeper down faster than most`},rules:{about:`How monster behaviours and specials work in play (stage 0 spec, sections 9.3 and 9.4). Every number here is a tuning dial. Dice are written as dice, chances as 0 to 1, ranges in squares. digTurns is how many turns a digging monster takes to dig through one square of rock or wall.`,noticeRange:10,fleeBelow:.25,cleverRetreatBelow:.5,returnAbove:.5,cleverHealEvery:10,wanderChance:.3333,lonerRestChance:.5,erraticChance:.3333,hoardRange:5,throws:`1d4+2`,throwRange:6,throwerKeepsAway:3,leadsBonus:10,berserkPerQuarter:10,ambushBonus:20,neverSurprisedRange:3,digTurns:5,dimsLanternRange:10,warnsKinRange:10,teleportBelow:.5,scatterBelow:.5,scatterTurns:5,carriesGems:{chance:.5,count:`1d2`},regenerates:{perTurn:3,downFor:`1d10`},summons:{every:10,count:`1d3`,most:6},spreads:{every:50,chance:.1},webs:{every:10},healsOthers:{every:3,amount:`1d8`,range:8},swallows:`2d6`,engulfs:`1d6`,paralysingGaze:`2d20`,stingingTouch:`1d4`,sleepBite:`1d10`,fireTouch:`1d6`,corrodeChance:.25,rustChance:.5,drainMemoryRange:8,struggle:{perStrength:4,most:95}},tells:{about:`Tells (Steve, 21 Dec): only tough monsters, those of these toughness or damage words, wind up for a heavy blow. Next to the prospector, each turn has this chance of winding up instead of striking; the next blow then has attackBonus more attack and heavyTimes the damage. The halo flashes red and the log says what it does; there is no word over the map. words: the log's words by the blow's kind.`,chance:.3,attackBonus:20,heavyTimes:2,toughness:[`very tough`],damage:[`crushing`],words:{crush:`raises itself for a crushing blow`,slash:`draws back for a raking blow`,pierce:`coils for a lunge`}},greedy:{about:`Gem bait (Steve, 21 Dec): monsters of these letters, or with these specials or behaviours, stop for a gem or a piece of glass thrown within range squares of them. They go to it and stand over it, distracted, for turns turns, and do not fight. A distracted monster cannot defend itself, so a blow on it is an unaware strike.`,letters:[`G`,`h`,`l`,`n`,`k`],specials:[`carries gems`,`steals gems`,`eats gems`,`guards hoard`],behaviours:[`hoarder`],range:4,turns:4}},m={north:{x:0,y:-1},south:{x:0,y:1},east:{x:1,y:0},west:{x:-1,y:0},northeast:{x:1,y:-1},northwest:{x:-1,y:-1},southeast:{x:1,y:1},southwest:{x:-1,y:1}},h=Object.keys(m);function g(e,t){return{x:e.x+t.x,y:e.y+t.y}}function _(e,t){return e.x===t.x&&e.y===t.y}function v(e){return e.x!==0&&e.y!==0}function y(e,t){return Math.max(Math.abs(e.x-t.x),Math.abs(e.y-t.y))}function ee(e,t){let n=t.x-e.x,r=t.y-e.y;for(let e of h){let t=m[e];if(t.x===n&&t.y===r)return e}return null}function b(e){return`${e.x},${e.y}`}var te=class{#e;constructor(e){this.#e=e>>>0}next(){this.#e=this.#e+0x6d2b79f5>>>0;let e=this.#e;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){let t=e[Math.floor(this.next()*e.length)];if(t===void 0)throw Error(`Cannot pick from an empty list`);return t}shuffle(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(this.next()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}direction(){let e=this.range(-1,1),t=this.range(0,Math.PI*2),n=Math.sqrt(1-e*e);return[n*Math.cos(t),n*Math.sin(t),e]}},ne=new Set([`floor`,`corridor`,`door`,`secretDoor`,`stairsUp`,`stairsDown`,`shallowWater`,`bridge`,`web`,`portcullis`]);function re(e){return ne.has(e)}var ie={ground:`rock`,lit:!1,made:`natural`},ae=[{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1},{x:1,y:1},{x:1,y:-1},{x:-1,y:1},{x:-1,y:-1}],oe=ae.slice(0,4),se=class{width;height;random;features=[];monsters=[];items=[];notes=[];start={x:1,y:1};exit=null;#e;#t=new Set;constructor(e,t,n){this.width=e,this.height=t,this.random=new te(n),this.#e=Array.from({length:e*t},()=>ie)}inside(e,t){return e>=0&&t>=0&&e<this.width&&t<this.height}interior(e,t){return e>=1&&t>=1&&e<this.width-1&&t<this.height-1}at(e,t){return this.inside(e,t)?this.#e[t*this.width+e]??ie:ie}ground(e,t){return this.at(e,t).ground}set(e,t,n,r=this.at(e,t).made,i=this.at(e,t).lit){this.inside(e,t)&&(this.#e[t*this.width+e]={ground:n,made:r,lit:i})}light(e,t,n){let r=this.at(e,t);this.set(e,t,r.ground,r.made,n)}fill(e,t,n,r=!1){for(let i=e.y;i<e.y+e.height;i++)for(let a=e.x;a<e.x+e.width;a++)this.set(a,i,t,n,r)}room(e,t,n=`built`){this.fill({x:e.x-1,y:e.y-1,width:e.width+2,height:e.height+2},`wall`,n,t),this.fill(e,`floor`,n,t)}isClear(e,t=1){for(let n=e.y-t;n<e.y+e.height+t;n++)for(let r=e.x-t;r<e.x+e.width+t;r++)if(!this.interior(r,n)||this.ground(r,n)!==`rock`)return!1;return!0}passage(e,t,n={}){let r=n.ground??`corridor`,i=n.made??`dug`,a=n.wander??0,{x:o,y:s}=e,c=()=>{let e=this.ground(o,s);e===`rock`?this.set(o,s,r,i,n.lit??!1):e===`wall`&&n.doors!==!1&&this.set(o,s,`door`)};c();let l=this.random.next()<.5,u=0;for(;(o!==t.x||s!==t.y)&&u++<4e3;){let e=Math.sign(t.x-o),n=Math.sign(t.y-s),r=l?e!==0:n===0;a>0&&this.random.next()<a&&(r=!r),r&&e===0&&(r=!1),!r&&n===0&&(r=!0);let i=o+(r?e||(this.random.next()<.5?1:-1):0),u=s+(r?0:n||(this.random.next()<.5?1:-1));this.interior(i,u)&&(o=i,s=u,c())}}caves(e,t,n=4,r=`natural`,i=!1){let a=new Map,o=(e,t)=>t*this.width+e;for(let n=e.y;n<e.y+e.height;n++)for(let r=e.x;r<e.x+e.width;r++)a.set(o(r,n),this.random.next()<t);let s=(e,t)=>a.get(o(e,t))??!1;for(let t=0;t<n;t++){let t=new Map;for(let n=e.y;n<e.y+e.height;n++)for(let r=e.x;r<e.x+e.width;r++){let e=0;for(let t of ae)s(r+t.x,n+t.y)||e++;t.set(o(r,n),e<5||e===5&&s(r,n))}for(let[e,n]of t)a.set(e,n)}for(let t=e.y;t<e.y+e.height;t++)for(let n=e.x;n<e.x+e.width;n++)s(n,t)&&this.interior(n,t)&&this.set(n,t,`floor`,r,i)}edgeWithWalls(e){let t=[];for(let e=0;e<this.height;e++)for(let n=0;n<this.width;n++)this.ground(n,e)===`rock`&&ae.some(t=>this.ground(n+t.x,e+t.y)!==`rock`&&this.ground(n+t.x,e+t.y)!==`wall`)&&t.push({x:n,y:e});for(let{x:n,y:r}of t){let t=ae.map(e=>this.at(n+e.x,r+e.y)).find(e=>e.ground!==`rock`&&e.ground!==`wall`);this.set(n,r,`wall`,e??t?.made??`natural`,t?.lit??!1)}}walkable(){let e=[];for(let t=0;t<this.height;t++)for(let n=0;n<this.width;n++)re(this.ground(n,t))&&e.push({x:n,y:t});return e}distances(e){let t=new Map([[e.y*this.width+e.x,0]]),n=[e];for(let e=0;e<n.length;e++){let r=n[e];if(!r)break;let i=t.get(r.y*this.width+r.x)??0;for(let e of ae){let a=r.x+e.x,o=r.y+e.y,s=o*this.width+a;t.has(s)||!re(this.ground(a,o))||this.#t.has(s)||(t.set(s,i+1),n.push({x:a,y:o}))}}return t}regions(){let e=new Set,t=[];for(let n of this.walkable()){let r=n.y*this.width+n.x;if(e.has(r))continue;let i=[];for(let t of this.distances(n).keys())e.add(t),i.push({x:t%this.width,y:Math.floor(t/this.width)});t.push(i)}return t.sort((e,t)=>t.length-e.length)}connect(e={}){let t=e.dropBelow??0;for(let n=0;n<200;n++){let n=this.regions(),r=n[0],i=n[1];if(!r||!i)return;if(i.length<t){for(let e of i)this.set(e.x,e.y,`rock`,`natural`,!1);continue}let a=this.random.pick(i),o=r[0]??a,s=1/0;for(let e of r){let t=Math.abs(e.x-a.x)+Math.abs(e.y-a.y);t<s&&(s=t,o=e)}this.tunnel(a,o,e.wander??.25,e.made??`dug`)}}dig(e,t,n={}){let r=n.ground??`corridor`,i=new Set(n.through??[`rock`,r]),a=n.wander??.3,o=this.width*this.height,s=new Float64Array(o).fill(1/0),c=new Int32Array(o).fill(-1),l=e.y*this.width+e.x,u=t.y*this.width+t.x,d=new Float64Array(o);for(let e=0;e<o;e++)d[e]=this.random.next()*a*2;let f=new ce;for(s[l]=0,f.push(l,0);f.size>0;){let e=f.pop();if(e===u)break;let n=e%this.width,a=Math.floor(e/this.width);for(let o of oe){let l=n+o.x,p=a+o.y,m=p*this.width+l;if(m!==u&&(!this.interior(l,p)||!i.has(this.ground(l,p))))continue;let h=(this.ground(l,p)===r?.6:1)+(d[m]??0),g=(s[e]??1/0)+h;g<(s[m]??1/0)&&(s[m]=g,c[m]=e,f.push(m,g+Math.abs(l-t.x)+Math.abs(p-t.y)))}}if(!Number.isFinite(s[u]??1/0))return!1;for(let e=u;e!==-1;e=c[e]??-1){let t=e%this.width,i=Math.floor(e/this.width);this.ground(t,i)===`rock`&&this.set(t,i,r,n.made??`dug`,!1)}return!0}tunnel(e,t,n,r){let{x:i,y:a}=e,o=0;for(;(i!==t.x||a!==t.y)&&o++<4e3;){let e=Math.sign(t.x-i),o=Math.sign(t.y-a),s=e!==0&&(o===0||this.random.next()<.5+(this.random.next()<n?.4:0)),c=i+(s?e:0),l=a+(s?0:o);if(!this.interior(c,l))break;i=c,a=l;let u=this.ground(i,a);u===`wall`?this.set(i,a,this.at(i,a).made===`built`?`door`:`corridor`):re(u)||this.set(i,a,u===`deepWater`||u===`lava`||u===`chasm`?`bridge`:`corridor`,r)}}freeSquare(e=[],t=0,n=[`floor`]){let r=new Set([...this.features,...this.monsters,...this.items].map(e=>e.y*this.width+e.x)),i=re(this.ground(this.start.x,this.start.y))?this.distances(this.start):null,a=this.walkable().filter(a=>(!i||i.has(a.y*this.width+a.x))&&n.includes(this.ground(a.x,a.y))&&!r.has(a.y*this.width+a.x)&&e.every(e=>Math.max(Math.abs(e.x-a.x),Math.abs(e.y-a.y))>=t));return a.length>0?this.random.pick(a):null}placeStairs(e=!0){let t=this.walkable().filter(e=>this.ground(e.x,e.y)===`floor`||this.ground(e.x,e.y)===`corridor`),n=t.length>0?this.random.pick(t):null;if(!n)return!1;let r=e=>{let t=e,n=-1;for(let[r,i]of this.distances(e)){let e={x:r%this.width,y:Math.floor(r/this.width)},a=this.ground(e.x,e.y);i>n&&(a===`floor`||a===`corridor`)&&(n=i,t=e)}return t},i=r(n);if(this.start=i,this.set(i.x,i.y,`stairsUp`),e){let e=r(i);this.exit=e,this.set(e.x,e.y,`stairsDown`)}return!0}feature(e,t,n,r=!1,i=0){return r&&!this.canBlock(t,n)?!1:(r&&this.#t.add(n*this.width+t),this.features.push({id:e,x:t,y:n,blocks:r,turn:i}),!0)}stairsJoined(){return!this.exit||this.distances(this.start).has(this.exit.y*this.width+this.exit.x)}canBlock(e,t){let n=this.ground(e,t);if(n===`stairsUp`||n===`stairsDown`||n===`door`)return!1;for(let n of oe)if(this.ground(e+n.x,t+n.y)===`door`)return!1;let r=t*this.width+e;if(this.#t.has(r))return!1;this.#t.add(r);let i=this.stairsJoined();return this.#t.delete(r),i}setIfSafe(e,t,n,r){let i=this.at(e,t);return this.set(e,t,n,r??i.made,i.lit),this.stairsJoined()?!0:(this.set(e,t,i.ground,i.made,i.lit),!1)}squares(){return[...this.#e]}};function x(e,t){let[n=0,r=n]=t;return e.int(Math.round(n),Math.round(r))}var ce=class{#e=[];#t=[];get size(){return this.#e.length}push(e,t){let n=this.#e,r=this.#t,i=n.length;for(n.push(e),r.push(t);i>0;){let e=i-1>>1;if((r[e]??0)<=t)break;n[i]=n[e]??0,r[i]=r[e]??0,i=e}n[i]=e,r[i]=t}pop(){let e=this.#e,t=this.#t,n=e[0]??-1,r=e.pop()??0,i=t.pop()??0;if(e.length===0)return n;let a=0;for(;;){let n=a*2+1,r=n+1,o=a,s=i;if(n<e.length&&(t[n]??0)<s&&(o=n,s=t[n]??0),r<e.length&&(t[r]??0)<s&&(o=r),o===a)break;e[a]=e[o]??0,t[a]=t[o]??0,a=o}return e[a]=r,t[a]=i,n}},le=[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}];function ue(e,t){let n=t.large?7:5,r=e.width,i=e.height,a=new Set([...e.features,...e.items,...e.monsters].map(e=>e.y*r+e.x)),o=(t,n)=>e.interior(t,n)&&e.ground(t,n)===`rock`&&!a.has(n*r+t),s=re(e.ground(e.start.x,e.start.y))?e.distances(e.start):new Map,c=new Int32Array(r*i).fill(-1),l=new Int32Array(r*i).fill(-1),u=[];for(let t of s.keys()){let n=e.ground(t%r,Math.floor(t/r));(n===`floor`||n===`corridor`)&&(c[t]=0,u.push(t))}for(let e=0;e<u.length;e++){let t=u[e]??0,n=t%r,i=Math.floor(t/r);for(let e of le){let a=n+e.x,s=i+e.y,d=s*r+a;o(a,s)&&(c[d]??0)===-1&&(c[d]=(c[t]??0)+1,l[d]=t,u.push(d))}}let d=new Int32Array((r+1)*(i+1));for(let e=0;e<i;e++)for(let t=0;t<r;t++)d[(e+1)*(r+1)+t+1]=+!!o(t,e)+(d[e*(r+1)+t+1]??0)+(d[(e+1)*(r+1)+t]??0)-(d[e*(r+1)+t]??0);let f=(e,t,n)=>(d[(t+n)*(r+1)+e+n]??0)-(d[t*(r+1)+e+n]??0)-(d[(t+n)*(r+1)+e]??0)+(d[t*(r+1)+e]??0),p=(n-1)/2,m=[];for(let t=1;t+n<=i-1;t++)for(let a=1;a+n<=r-1;a++){if(f(a,t,n)!==n*n)continue;let o=a>=2&&t>=2&&a+n<=r-2&&t+n<=i-2&&f(a-1,t-1,n+2)===(n+2)*(n+2);for(let n of le){let i={x:a+p+n.x*p,y:t+p+n.y*p},l={x:i.x+n.x,y:i.y+n.y},u=l.y*r+l.x,d;if(e.inside(l.x,l.y)&&s.has(u)&&(e.ground(l.x,l.y)===`floor`||e.ground(l.x,l.y)===`corridor`))d=0;else if((c[u]??-1)>0)d=c[u]??0;else continue;m.push({x:a,y:t,door:i,out:l,cost:d+(o?0:4)+(d===0?2:0)})}}let h=e=>{let t=[];for(let n=e.out.y*r+e.out.x;n!==-1&&(c[n]??0)>0;n=l[n]??-1)t.push(n);return t},g=e=>h(e).every(t=>{let i=t%r,a=Math.floor(t/r);return i<e.x||a<e.y||i>=e.x+n||a>=e.y+n});m.sort((e,t)=>e.cost-t.cost);let _=[];for(let e of m){if(_.length>0&&e.cost>(_[0]?.cost??0))break;g(e)&&_.push(e)}if(_.length===0)return null;let v=e.random.pick(_);e.room({x:v.x+1,y:v.y+1,width:n-2,height:n-2},!0,`built`),e.set(v.door.x,v.door.y,`door`,`built`,!0);for(let t of h(v))e.set(t%r,Math.floor(t/r),`corridor`,`dug`,!1);let y={x:v.x+p,y:v.y+p};if(e.feature(`obelisk`,y.x,y.y,!0),t.large)for(let t of[-2,2])for(let n of[-2,2])e.feature(`brazier`,y.x+t,y.y+n,!0);let ee=null;if(t.scroll){let n={x:y.x-Math.sign(v.door.x-y.x),y:y.y-Math.sign(v.door.y-y.y)},r=n.x!==y.x||n.y!==y.y?n:{x:y.x+1,y:y.y};ee=r,e.items.push({id:t.scroll,x:r.x,y:r.y})}return{centre:y,door:v.door,scroll:ee}}function de(e,t,n,r){let i=new Set([...e.features,...e.monsters,...e.items].map(t=>t.y*e.width+t.x)),a=e.distances(e.start),o=new Set(e.features.filter(e=>e.blocks).map(t=>t.y*e.width+t.x)),s=(t,n)=>e.interior(t,n)&&re(e.ground(t,n))&&!o.has(n*e.width+t),c=e=>{let t=[];for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)(r||n)&&s(e.x+r,e.y+n)&&t.push({x:e.x+r,y:e.y+n});return t},l=e.walkable().filter(t=>{let o=e.ground(t.x,t.y);return(o===`floor`||o===`corridor`)&&a.has(t.y*e.width+t.x)&&!i.has(t.y*e.width+t.x)&&n.every(e=>Math.max(Math.abs(e.x-t.x),Math.abs(e.y-t.y))>=r)});for(let n of[1,2,3]){let r=l.filter(e=>c(e).length<=n);for(;r.length>0;){let n=r.splice(e.random.int(0,r.length-1),1)[0];if(!e.feature(`obelisk`,n.x,n.y,!0))continue;let a=c(n).find(t=>!i.has(t.y*e.width+t.x)&&e.ground(t.x,t.y)!==`stairsUp`&&e.ground(t.x,t.y)!==`stairsDown`)??null;return t&&a&&e.items.push({id:t,x:a.x,y:a.y}),{centre:n,door:a??n,scroll:t?a:null}}}return null}var fe=new Map;function pe(e){let t=fe.get(e);if(t)return t;let n=[],r=e.replace(/\s+/g,``),i=/([+-]?)(\d+)(?:d(\d+)(?:k(\d+))?)?/g,a,o=0;for(;(a=i.exec(r))!==null&&a[0]!==``;){o+=a[0].length;let e=a[1]===`-`?-1:1,t=Number(a[2]);a[3]===void 0?n.push({count:t,sides:0,keep:0,sign:e}):n.push({count:t,sides:Number(a[3]),keep:a[4]===void 0?t:Number(a[4]),sign:e})}if(o!==r.length||n.length===0)throw Error(`Not a dice expression: "${e}"`);return fe.set(e,n),n}function S(e,t){let n=0;for(let r of pe(t)){if(r.sides===0){n+=r.sign*r.count;continue}let t=Array.from({length:r.count},()=>e.int(1,r.sides));t.sort((e,t)=>t-e),n+=r.sign*t.slice(0,r.keep).reduce((e,t)=>e+t,0)}return n}function me(e,t){return e.int(t[0],t[1])}function C(e,t){return e.next()<t}function he(e,t){let n=t.reduce((e,[,t])=>e+Math.max(0,t),0);if(n<=0)throw Error(`Nothing to pick from`);let r=e.next()*n;for(let[e,n]of t)if(r-=Math.max(0,n),r<0)return e;return t[t.length-1][0]}function ge(e,t){let n=[...t];for(let t=n.length-1;t>0;t--){let r=e.int(0,t);[n[t],n[r]]=[n[r],n[t]]}return n}function w(e){return Math.round(e*10)/10}function _e(e,t){let n=Object.entries(e).filter(e=>/^\d+$/.test(e[0])&&typeof e[1]==`number`).map(([e,t])=>[Number(e),t]).sort((e,t)=>e[0]-t[0]);if(n.length===0)throw Error(`Empty table`);let r=n[0],i=n[n.length-1];if(t<=r[0])return r[1];if(t>=i[0])return i[1];for(let e=1;e<n.length;e++){let[r,i]=n[e],[a,o]=n[e-1];if(t<=r)return o+(i-o)*(t-a)/(r-a)}return i[1]}var ve={biome:`hack`,variants:[`rooms and passages`],build(e,t,n){return xe(typeof e==`number`?e:1,n)}},ye=[{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}],be=[...ye,{x:1,y:1},{x:1,y:-1},{x:-1,y:1},{x:-1,y:-1}];function T(e,t){return _e(e,t)}function xe(e,t){let n=Ce(e,t);for(let r=1;r<=5&&Se(n)>0;r++)n=Ce(e,t+r*0x9e3779b1>>>0);return n}function Se(e){let t=0;for(let n=0;n<e.height-1;n++)for(let r=1;r<e.width-1;r++)if(e.ground(r,n)===`corridor`)for(let i of[1,-1])e.ground(r+i,n+1)===`corridor`&&e.ground(r+i,n)===`rock`&&e.ground(r,n+1)===`rock`&&t++;return t}function Ce(e,t){let n=Math.round(T(f.side,e)),r=new se(n,n,t),i=r.random,a=Te(r,e),o=[],s=new Set,c=(e,t)=>e<t?`${e}-${t}`:`${t}-${e}`,l=new Set([0]);for(;l.size<a.length;){let e=null,t=1/0;for(let n of l)for(let r=0;r<a.length;r++){if(l.has(r))continue;let i=we(a[n].centre,a[r].centre);i<t&&(t=i,e=[n,r])}if(!e)break;l.add(e[1]),ke(r,a[e[0]],a[e[1]],o)&&s.add(c(e[0],e[1]))}let u=i.int(Math.round(T(f.loopsLeast,e)),Math.round(T(f.loopsMost,e)));for(let e=0;e<u;e++){let e=Ne(a,s),t=null,n=f.passages.loopRatio;for(let r=0;r<a.length;r++)for(let i=r+1;i<a.length;i++){if(s.has(c(r,i)))continue;let o=we(a[r].centre,a[i].centre);if(o>f.passages.loopReach)continue;let l=(e[r][i]??1/0)/o;l>=n&&(n=l,t=[r,i])}if(!t)break;s.add(c(t[0],t[1])),ke(r,a[t[0]],a[t[1]],o)}Ae(r,a,o),Pe(r),Le(r,a,e);let d=ue(r,{large:i.chance(f.shrine.largeChance)}),p=Re(r),m=d!==null,h=f.keepFromStairsUp;if(m||=de(r,void 0,[r.start,...r.exit?[r.exit]:[]],h.obelisk)!==null,!m){let e=r.freeSquare([r.start],h.obelisk);e&&r.feature(`obelisk`,e.x,e.y,!0)}let g=new Set(r.features.map(e=>e.y*r.width+e.x)),_=Math.round(T(f.traps,e));for(let e of p)!g.has(e.y*r.width+e.x)&&i.chance(f.deadEnds.hideChance)&&(_===0||i.chance(f.deadEnds.itemShare)?r.items.push({id:`loose-item`,x:e.x,y:e.y}):(r.feature(`trap`,e.x,e.y,!1),_--));if(i.chance(T(f.chasmChance,e))&&ze(r,a),i.chance(T(f.wellChance,e))){let e=r.freeSquare([r.start],h.well);e&&r.feature(`health-well`,e.x,e.y,!0)}for(let e=0;e<_;e++){let e=r.freeSquare([r.start,...r.exit?[r.exit]:[]],h.trap,[`floor`,`corridor`]);e&&r.feature(`trap`,e.x,e.y,!1)}return Fe(r),Ie(r,o,T(f.secretDoorShare,e)),r.notes.push(`Level ${e}: ${a.length} rooms on a map ${n} squares a side.`),r}function we(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function Te(e,t){let n=e.random,r=f.room,i=n.int(Math.round(T(f.roomsLeast,t)),Math.round(T(f.roomsMost,t))),a=T(f.irregularShare,t),o=T(f.litShare,t),s=[],c=0;for(;s.length<i&&c<r.tries;){let t=null;for(let i=0;i<r.candidates&&c<r.tries;c++){let o=Ee(e,a),c=n.int(2,e.width-o.width-3),l=n.int(2,e.height-o.height-3);if(!e.isClear({x:c-1,y:l-1,width:o.width+2,height:o.height+2},r.gap))continue;i++;let u={x:c+o.width/2,y:l+o.height/2},d=Math.min(1/0,...s.map(e=>we(e.centre,u)));(!t||d>t.gap)&&(t={...o,x:c,y:l,gap:d})}if(!t)break;let i=n.chance(o),l=t.cells.map(e=>({x:t.x+e.x,y:t.y+e.y}));for(let t of l)e.set(t.x,t.y,`floor`,`built`,i);for(let t of l)for(let n of be)e.ground(t.x+n.x,t.y+n.y)===`rock`&&e.set(t.x+n.x,t.y+n.y,`wall`,`built`,i);let u=l[Math.floor(l.length/2)];s.push({cells:l,x:t.x,y:t.y,width:t.width,height:t.height,lit:i,centre:u})}return s}function Ee(e,t){let n=e.random,r=f.room,i=[];if(n.chance(t)){let e=x(n,r.irregularSize)|1,t=(e-1)/2,a=n.chance(r.roundShare),o=Math.max(1,Math.round(e/6));for(let n=0;n<e;n++)for(let r=0;r<e;r++){let e=r-t,s=n-t;(a?e*e+s*s<=(t+.5)*(t+.5):Math.abs(e)<=o||Math.abs(s)<=o)&&i.push({x:r,y:n})}return{cells:i,width:e,height:e}}let a=x(n,r.width),o=x(n,r.height);for(let e=0;e<o;e++)for(let t=0;t<a;t++)i.push({x:t,y:e});return{cells:i,width:a,height:o}}function De(e,t,n){let r=new Set(t.cells.map(t=>t.y*e.width+t.x)),i=[];for(let a of t.cells)for(let t of ye){let o={x:a.x+t.x,y:a.y+t.y},s={x:o.x+t.x,y:o.y+t.y};if(e.ground(o.x,o.y)!==`wall`||!e.interior(s.x,s.y)||e.ground(s.x,s.y)!==`rock`&&e.ground(s.x,s.y)!==`corridor`)continue;let c={x:t.y,y:t.x},l={x:o.x+c.x,y:o.y+c.y},u={x:o.x-c.x,y:o.y-c.y};e.ground(l.x,l.y)===`wall`&&e.ground(u.x,u.y)===`wall`&&(r.has(l.y*e.width+l.x)||r.has(u.y*e.width+u.x)||be.some(t=>Oe(e.ground(o.x+t.x,o.y+t.y)))||i.push({door:o,out:s,score:we(s,n)+e.random.next()*3}))}return i.sort((e,t)=>e.score-t.score),i}function Oe(e){return e===`door`||e===`secretDoor`}function ke(e,t,n,r){for(let i of De(e,t,n.centre).slice(0,4))for(let a of De(e,n,t.centre).slice(0,4))if(Me(e,i.out,a.out))return e.set(i.door.x,i.door.y,`door`,`built`),e.set(a.door.x,a.door.y,`door`,`built`),r.push(i.door,a.door),!0;return!1}function Ae(e,t,n){for(let r=0;r<t.length;r++){let r=e.distances(t[0].centre),i=t.filter(t=>r.has(t.centre.y*e.width+t.centre.x)),a=t.filter(e=>!i.includes(e));if(a.length===0)return;let o=a[0];if(![...i].sort((e,t)=>we(e.centre,o.centre)-we(t.centre,o.centre)).some(t=>ke(e,o,t,n)))return}}function je(e){let t=new Set(e.features.filter(e=>e.blocks).map(t=>t.y*e.width+t.x)),n=e.walkable().filter(n=>!t.has(n.y*e.width+n.x)),r=n[0];return!r||e.distances(r).size===n.length}function Me(e,t,n){let r=e.width,i=r*e.height,a=new Float64Array(i).fill(1/0),o=new Int32Array(i).fill(-1),s=t.y*r+t.x,c=n.y*r+n.x,l=f.passages.wander,u=new Float64Array(i);for(let t=0;t<i;t++)u[t]=e.random.next()*l*2;let d=[s];a[s]=0;let p=e=>(a[e]??1/0)+Math.abs(e%r-n.x)+Math.abs(Math.floor(e/r)-n.y);for(;d.length>0;){let t=0;for(let e=1;e<d.length;e++)p(d[e])<p(d[t])&&(t=e);let n=d.splice(t,1)[0];if(n===c)break;let i=n%r,s=Math.floor(n/r);for(let t of ye){let l=i+t.x,p=s+t.y,m=p*r+l,h=e.ground(l,p);if(!e.interior(l,p)||h!==`rock`&&h!==`corridor`)continue;let g=h===`corridor`?.5:1+(u[m]??0);h===`rock`&&(ye.some(t=>e.ground(l+t.x,p+t.y)===`wall`)&&m!==c&&(g+=1.5),be.some(t=>e.ground(l+t.x,p+t.y)===`corridor`&&l+t.x+(p+t.y)*r!==n)&&(g+=2),be.slice(4).some(t=>e.ground(l+t.x,p+t.y)===`corridor`&&e.ground(l+t.x,p)===`rock`&&e.ground(l,p+t.y)===`rock`)&&(g+=f.passages.cornerCost));let _=(a[n]??1/0)+g;_<(a[m]??1/0)&&(Number.isFinite(a[m]??1/0)||d.push(m),a[m]=_,o[m]=n)}}if(!Number.isFinite(a[c]??1/0))return!1;for(let t=c;t!==-1;t=o[t]??-1){let n=t%r,i=Math.floor(t/r);e.ground(n,i)===`rock`&&e.set(n,i,`corridor`,`dug`,!1)}return!0}function Ne(e,t){let n=e.length,r=Array.from({length:n},(e,t)=>Array.from({length:n},(e,n)=>t===n?0:1/0));for(let n of t){let[t,i]=n.split(`-`).map(Number),a=we(e[t].centre,e[i].centre);r[t][i]=r[i][t]=a}for(let e=0;e<n;e++)for(let t=0;t<n;t++)for(let i=0;i<n;i++){let n=r[t][e]+r[e][i];n<r[t][i]&&(r[t][i]=n)}return r}function Pe(e){for(let t=!0;t;){t=!1;for(let n=1;n<e.height-1;n++)for(let r=1;r<e.width-1;r++){let i=e.ground(r,n);if(i!==`corridor`&&!Oe(i))continue;let a=ye.filter(t=>{let i=e.ground(r+t.x,n+t.y);return i!==`rock`&&i!==`wall`}).length;i===`corridor`&&a<=1?(e.set(r,n,`rock`,`natural`,!1),t=!0):Oe(i)&&a<=1&&(e.set(r,n,`wall`,`built`),t=!0)}}}function Fe(e){let t=(t,n)=>e.ground(t,n)===`corridor`,n=(n,r)=>{if(e.ground(n,r)!==`rock`||!e.interior(n,r)||ye.some(t=>e.ground(n+t.x,r+t.y)===`floor`))return!1;for(let[e,i]of[[0,0],[-1,0],[0,-1],[-1,-1]])if([[0,0],[1,0],[0,1],[1,1]].map(([t,a])=>[n+e+t,r+i+a]).every(([e,i])=>e===n&&i===r||t(e,i)))return!1;return!0};for(let r=1;r<e.height-2;r++)for(let i=1;i<e.width-1;i++)for(let a of[1,-1])t(i,r)&&t(i+a,r+1)&&e.ground(i+a,r)===`rock`&&e.ground(i,r+1)===`rock`&&(n(i+a,r)?e.set(i+a,r,`corridor`,`dug`,!1):n(i,r+1)&&e.set(i,r+1,`corridor`,`dug`,!1))}function Ie(e,t,n){for(let r of t)e.ground(r.x,r.y)===`door`&&e.random.chance(n)&&e.set(r.x,r.y,`secretDoor`,`built`)}function Le(e,t,n){let r=e.random,i=t=>{let n=t.cells.filter(t=>ye.every(n=>!Oe(e.ground(t.x+n.x,t.y+n.y))));return r.pick(n.length>0?n:t.cells)},a=r.pick(t),o=i(a);e.set(o.x,o.y,`stairsUp`),e.start=o;let s=e.distances(o),c=t=>s.get(t.centre.y*e.width+t.centre.x)??-1,l=Math.max(...t.map(c)),u=t.filter(e=>e!==a&&c(e)>=l*f.stairsDownApart.value);u.length===0&&(u=t.filter(e=>e!==a));let d=Math.min(u.length,r.int(1,Math.round(T(f.stairsDownMost,n))));e.exit=null;for(let t of r.shuffle(u).slice(0,d)){let n=i(t);e.set(n.x,n.y,`stairsDown`),e.exit??=n}}function Re(e){let t=e.random,n=f.deadEnds,r=[],i=x(t,n.count),a=t.shuffle(e.walkable().filter(t=>e.ground(t.x,t.y)===`corridor`));for(let o of a){if(r.length>=i)break;for(let i of t.shuffle(ye)){let a=x(t,n.spurLength),s=[],c=!0;for(let t=1;t<=a&&c;t++){let n={x:o.x+i.x*t,y:o.y+i.y*t},r={x:i.y,y:i.x},a=[n,{x:n.x+r.x,y:n.y+r.y},{x:n.x-r.x,y:n.y-r.y},{x:n.x+i.x,y:n.y+i.y}];t>1&&a.push({x:n.x+r.x-i.x,y:n.y+r.y-i.y},{x:n.x-r.x-i.x,y:n.y-r.y-i.y}),a.push({x:n.x+r.x+i.x,y:n.y+r.y+i.y},{x:n.x-r.x+i.x,y:n.y-r.y+i.y}),!e.interior(n.x,n.y)||a.some(t=>!e.interior(t.x,t.y)||e.ground(t.x,t.y)!==`rock`)?c=!1:s.push(n)}if(!(!c||s.length<(n.spurLength[0]??1))){for(let t of s)e.set(t.x,t.y,`corridor`,`dug`,!1);r.push(s[s.length-1]);break}}}return r}function ze(e,t){let n=e.random,r=t.filter(t=>t.cells.every(t=>e.ground(t.x,t.y)===`floor`));if(r.length===0)return;let i=n.pick(r),a=new Set(i.cells.map(t=>t.y*e.width+t.x)),o=x(n,f.chasm.size),s=new Set([...e.features,...e.items].map(t=>t.y*e.width+t.x)),c=n.pick(i.cells),l=[c],u=new Set([c.y*e.width+c.x]),d=0;for(let t=0;t<l.length&&d<o;t++){let r=l[t],i=r.y*e.width+r.x;!be.some(t=>Oe(e.ground(r.x+t.x,r.y+t.y)))&&!s.has(i)&&e.ground(r.x,r.y)===`floor`&&(e.set(r.x,r.y,`chasm`),je(e)?d++:e.set(r.x,r.y,`floor`));for(let t of n.shuffle(ye)){let n={x:r.x+t.x,y:r.y+t.y},i=n.y*e.width+n.x;a.has(i)&&!u.has(i)&&(u.add(i),l.push(n))}}}var E={about:`The Maze, level 19: one maze filling the level, as in Rogue. Sizes are in squares; the maze's passages run on every other square, so width and height should be odd. A pair is a least and a most. loops are extra openings knocked through walls; braidShare is the share of dead ends opened up in the braided maze. The minotaur's chamber is the one room: chamberCells is its size in maze cells (each cell after the first adds two squares), chamberAtEndChance is the chance it sits at one end of the maze rather than the centre, and chamberWays is how many ways in it has. runes, cracks and carvings are pieces on the built walls, bonePiles the bones in dead ends.`,width:59,height:59,loops:[10,15],braidedLoops:[23,34],braidShare:.85,chamberCells:{width:[3,4],height:[2,3]},chamberAtEndChance:.5,chamberWays:[2,3],chamberBones:[2,4],runes:[10,17],cracks:[10,17],carvings:[4,8],bonePiles:[8,13],portcullis:{about:`Iron portcullises in gaps in the maze walls, each with a lever on the wall beside it. count is how many in the maze itself; onRouteShare is the share of them hung on the way from the stairs up through the chamber to the stairs down; apart is the least distance between two gates, in steps; clearOfStairs keeps them that far from the stairs and the fallen hero; chamberChance is the chance one more closes a way into the minotaur's chamber.`,count:[5,7],onRouteShare:.4,apart:12,clearOfStairs:4,chamberChance:.6}},Be={biome:`maze`,variants:[`perfect maze`,`braided maze`,`hewn maze`],build(e,t,n){let r=new se(E.width,E.height,n),i=t===`hewn maze`,a=new He(r,i?`rock`:`wall`,i?`dug`:`built`);a.carve(),t===`braided maze`?(a.braid(E.braidShare),a.loops(x(r.random,E.braidedLoops))):a.loops(x(r.random,E.loops));let o=r.random.chance(E.chamberAtEndChance),s=a.chamber(o);Ue(r,a,s);let c=We(r,a,s),l=Ge(r,a,s,c);Xe(r,a,c,s,!i);let u=a.deadEnds().length;return r.notes.push(`The Maze, ${t}: ${a.columns} by ${a.rows} cells of ${i?`passages hewn through the rock`:`built stone`}, all dark, with ${u} dead ends.`,`The minotaur's chamber, ${s.width} by ${s.height}, is the one room, ${o?`at the far end of the maze`:`at its centre`}.`,`The remains of the fallen hero lie deep in the maze, with the hero’s spear: especially deadly against the minotaur.`),l.count>0&&r.notes.push(`${l.count} iron portcullis${l.count===1?``:`es`} hang in gaps in the maze walls${l.pen?`, one of them at a way into the minotaur’s chamber`:``}. Each has a lever on the wall beside it, in plain sight.${i?` Each gate is set in a frame of built stone.`:``}`),r}},Ve=[{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}],He=class{columns;rows;#e;#t;#n;#r=null;chamberWays=[];constructor(e,t,n){this.#e=e,this.#t=t,this.#n=n,this.columns=Math.floor((e.width-3)/2),this.rows=Math.floor((e.height-3)/2),e.fill({x:1,y:1,width:this.columns*2+1,height:this.rows*2+1},t,n,!1)}square(e,t){return{x:2+e*2,y:2+t*2}}solid(e,t){let n=this.#e.ground(e,t);return n===this.#t||n===`wall`}inRoom(e){let t=this.#r;return!!t&&e.x>=t.x&&e.y>=t.y&&e.x<t.x+t.width&&e.y<t.y+t.height}#i(e,t){return e>=0&&t>=0&&e<this.columns&&t<this.rows}#a(e,t){this.#e.set(e,t,`corridor`,this.#n,!1)}#o(e,t,n){let r=this.square(e,t);return{x:r.x+n.x,y:r.y+n.y}}carve(){let e=this.#e,t=new Set,n={x:e.random.int(0,this.columns-1),y:e.random.int(0,this.rows-1)},r=[n];t.add(n.y*this.columns+n.x);let i=this.square(n.x,n.y);for(this.#a(i.x,i.y);r.length>0;){let n=r[r.length-1];if(!n)break;let i=Ve.filter(e=>this.#i(n.x+e.x,n.y+e.y)&&!t.has((n.y+e.y)*this.columns+n.x+e.x));if(i.length===0){r.pop();continue}let a=e.random.pick(i),o={x:n.x+a.x,y:n.y+a.y},s=this.#o(n.x,n.y,a),c=this.square(o.x,o.y);this.#a(s.x,s.y),this.#a(c.x,c.y),t.add(o.y*this.columns+o.x),r.push(o)}}#s(e,t){return Ve.filter(n=>{if(!this.#i(e+n.x,t+n.y))return!1;let r=this.#o(e,t,n);return this.solid(r.x,r.y)})}loops(e){let t=this.#e;for(let n=0,r=0;n<e&&r<e*20;r++){let e=t.random.int(0,this.columns-1),r=t.random.int(0,this.rows-1),i=this.#s(e,r);if(i.length===0)continue;let a=this.#o(e,r,t.random.pick(i));this.#a(a.x,a.y),n++}}ways(e){return Ve.filter(t=>!this.solid(e.x+t.x,e.y+t.y)).length}deadEnds(){let e=[];for(let t=0;t<this.rows;t++)for(let n=0;n<this.columns;n++){let r=this.square(n,t);this.#e.ground(r.x,r.y)!==`corridor`||this.inRoom(r)||this.ways(r)===1&&e.push({x:n,y:t})}return e}braid(e){let t=this.#e;for(let n of t.random.shuffle(this.deadEnds())){let r=this.square(n.x,n.y);if(this.ways(r)!==1||!t.random.chance(e))continue;let i=this.#s(n.x,n.y);if(i.length===0)continue;let a=i.filter(e=>this.ways(this.square(n.x+e.x,n.y+e.y))===1),o=this.#o(n.x,n.y,t.random.pick(a.length>0?a:i));this.#a(o.x,o.y)}}chamber(e){let t=this.#e,n=x(t.random,E.chamberCells.width),r=x(t.random,E.chamberCells.height),i=Math.floor((this.rows-r)/2)+t.random.int(-1,1),a=e?t.random.chance(.5)?0:this.columns-n:Math.floor((this.columns-n)/2)+t.random.int(-1,1),o=this.square(a,Math.max(0,Math.min(this.rows-r,i))),s={x:o.x,y:o.y,width:n*2-1,height:r*2-1};this.#r=s;for(let e=s.y;e<s.y+s.height;e++)for(let n=s.x;n<s.x+s.width;n++)t.set(n,e,`floor`,this.#n,!1);let c=[];for(let e=s.x;e<s.x+s.width;e+=2)c.push({x:e,y:s.y-1},{x:e,y:s.y+s.height});for(let e=s.y;e<s.y+s.height;e+=2)c.push({x:s.x-1,y:e},{x:s.x+s.width,y:e});let l=c.filter(e=>t.interior(e.x,e.y)&&e.x>1&&e.y>1&&e.x<t.width-2&&e.y<t.height-2),[u=2,d=3]=E.chamberWays,f=t.random.shuffle(l.filter(e=>!this.solid(e.x,e.y)));for(let e of t.random.shuffle(l.filter(e=>this.solid(e.x,e.y)))){if(f.length>=u)break;this.#a(e.x,e.y),f.push(e)}for(let e of[...f]){if(f.length<=d)break;t.set(e.x,e.y,this.#t,this.#n,!1),this.#c()?f=f.filter(t=>t!==e):this.#a(e.x,e.y)}if(this.#t===`wall`)for(let e of f)t.set(e.x,e.y,`door`,`built`,!1);return this.chamberWays=f,s}#c(){let e=this.#e,t=e.walkable(),n=t[0];return!n||e.distances(n).size===t.length}};function Ue(e,t,n){let r={x:n.x+Math.floor(n.width/2),y:n.y+Math.floor(n.height/2)},i=n=>{let r=n,i=-1;for(let[a,o]of e.distances(n)){let n={x:a%e.width,y:Math.floor(a/e.width)};o>i&&e.ground(n.x,n.y)===`corridor`&&!t.inRoom(n)&&(i=o,r=n)}return r},a=i(r);e.start=a,e.set(a.x,a.y,`stairsUp`);let o=i(a);e.exit=o,e.set(o.x,o.y,`stairsDown`)}function We(e,t,n){let r=e.distances(e.start),i=e.exit?e.distances(e.exit):r,a=t=>Math.min(r.get(t.y*e.width+t.x)??0,i.get(t.y*e.width+t.x)??0),o=t.deadEnds().map(e=>t.square(e.x,e.y)).filter(t=>e.ground(t.x,t.y)===`corridor`&&!(t.x>=n.x-1&&t.y>=n.y-1&&t.x<=n.x+n.width&&t.y<=n.y+n.height)).sort((e,t)=>a(t)-a(e)),s=o.slice(0,Math.max(1,Math.ceil(o.length/4))),c=s.length>0?e.random.pick(s):null,l=c??e.freeSquare([e.start],10,[`corridor`])??e.start;e.feature(`fallen-hero`,l.x,l.y,!1);let u=e.random.shuffle(Ve).map(e=>({x:l.x+e.x,y:l.y+e.y})).find(t=>e.ground(t.x,t.y)===`corridor`)??l;return e.items.push({id:`hero-spear`,x:u.x,y:u.y}),e.notes.push(c?`The fallen hero lies in a dead end, far from both stairs.`:`The fallen hero lies in the passages.`),l}function Ge(e,t,n,r){let i=E.portcullis,a=[],o=(e,t,n)=>Math.abs(e.x-t.x)+Math.abs(e.y-t.y)<n,s=[e.start,...e.exit?[e.exit]:[],r],c=e=>e.x%2==1!=(e.y%2==1),l=(n,r)=>c(n)&&(e.ground(n.x,n.y)===`corridor`||e.ground(n.x,n.y)===`door`)&&!t.inRoom(n)&&s.every(e=>!o(n,e,i.clearOfStairs))&&a.every(e=>!o(n,e,r))&&qe(e,t,n,!1)!==null,u=!1;if(e.random.chance(i.chamberChance)){let n=e.random.shuffle(t.chamberWays).find(e=>l(e,0));n&&(Ke(e,t,n),a.push(n),u=!0)}let d=x(e.random,i.count),f={x:n.x+Math.floor(n.width/2),y:n.y+Math.floor(n.height/2)},p=[...Je(e,e.start,f),...e.exit?Je(e,f,e.exit):[]],m=Math.round(d*i.onRouteShare);for(let n of e.random.shuffle(p)){if(a.length-+!!u>=m)break;l(n,i.apart)&&(Ke(e,t,n),a.push(n))}let h=[];for(let t=2;t<e.height-2;t++)for(let n=2;n<e.width-2;n++)h.push({x:n,y:t});for(let n of e.random.shuffle(h)){if(a.length-+!!u>=d)break;l(n,i.apart)&&(Ke(e,t,n),a.push(n))}return{count:a.length,pen:u}}function Ke(e,t,n){let r=n.x%2==1?{x:0,y:1}:{x:1,y:0};for(let t of[1,-1])e.set(n.x+r.x*t,n.y+r.y*t,`wall`,`built`,!1);e.set(n.x,n.y,`portcullis`,`built`,!1),qe(e,t,n,!0)}function qe(e,t,n,r){let i=n.x%2==1?{x:1,y:0}:{x:0,y:1},a={x:i.y,y:i.x},o=[];for(let r of[1,-1]){let s={x:n.x+i.x*r,y:n.y+i.y*r};if(!t.inRoom(s))for(let n of[1,-1]){let r={x:s.x+a.x*n,y:s.y+a.y*n},i={x:-a.x*n,y:-a.y*n},c=i.y===1?0:i.x===1?1:i.y===-1?2:3;t.solid(r.x,r.y)&&!e.features.some(e=>e.x===r.x&&e.y===r.y)&&o.push({spot:r,turn:c})}}if(o.length===0)return null;if(!r)return o[0]?.spot??null;let s=e.random.pick(o);return e.set(s.spot.x,s.spot.y,`wall`,`built`,!1),e.feature(`wall-lever-up`,s.spot.x,s.spot.y,!1,s.turn),s.spot}function Je(e,t,n){let r=new Map([[t.y*e.width+t.x,-1]]),i=[t],a=n.y*e.width+n.x;for(let t=0;t<i.length&&!r.has(a);t++){let n=i[t];for(let t of Ve){let a=n.x+t.x,o=n.y+t.y,s=o*e.width+a;r.has(s)||e.ground(a,o)===`wall`||e.ground(a,o)===`rock`||(r.set(s,n.y*e.width+n.x),i.push({x:a,y:o}))}}let o=[];for(let t=r.has(a)?a:-1;t>=0;t=r.get(t)??-1)o.push({x:t%e.width,y:Math.floor(t/e.width)});return o}function Ye(e,t,n){let r=[[{x:0,y:1},0],[{x:1,y:0},1],[{x:0,y:-1},2],[{x:-1,y:0},3]].filter(([r])=>e.ground(t+r.x,n+r.y)===`corridor`||e.ground(t+r.x,n+r.y)===`floor`);return r.length>0?e.random.pick(r)[1]:null}function Xe(e,t,n,r,i){if(i){let t=new Set(e.features.map(t=>t.y*e.width+t.x)),n=[];for(let t=1;t<e.height-1;t++)for(let r=1;r<e.width-1;r++)e.ground(r,t)===`wall`&&Ye(e,r,t)!==null&&n.push({x:r,y:t});let r=(r,i)=>{for(let a=i,o=0;a>0&&o<i*10&&n.length>0;o++){let i=e.random.pick(n),o=i.y*e.width+i.x;t.has(o)||(t.add(o),e.feature(e.random.pick(r),i.x,i.y,!1,Ye(e,i.x,i.y)??0),a--)}};r([`maze-wall-rune`],x(e.random,E.runes)),r([`maze-wall-cracked`],x(e.random,E.cracks)),r([`maze-wall-face`,`maze-wall-niche`],x(e.random,E.carvings))}let a=Ve.map(e=>({x:n.x+e.x*2,y:n.y+e.y*2})).find(t=>e.ground(t.x,t.y)===`corridor`);a&&e.feature(`bone-pile`,a.x,a.y,!1);let o=[];for(let t=r.y;t<r.y+r.height;t++)for(let n=r.x;n<r.x+r.width;n++)e.ground(n,t)===`floor`&&o.push({x:n,y:t});for(let t of e.random.shuffle(o).slice(0,x(e.random,E.chamberBones)))e.feature(`bone-pile`,t.x,t.y,!1);let s=new Set([...e.features,...e.items].map(t=>t.y*e.width+t.x)),c=x(e.random,E.bonePiles);for(let n of e.random.shuffle(t.deadEnds())){if(c<=0)break;let r=t.square(n.x,n.y);s.has(r.y*e.width+r.x)||e.ground(r.x,r.y)!==`corridor`||(e.feature(`bone-pile`,r.x,r.y,!1),c--)}}var Ze={about:`The Temple of Yoblled, level 20: one hand-made map, the same in every game, 56 squares a side. Each row is one line of squares, north at the top; the legend says what each letter is. Every square is built stone and lit unless its legend entry says otherwise. Yoblled loved gold. From the stairs up in the arrival shrine, the great gate, a portcullis three squares wide, opens on a long processional way three squares wide, lined with golden statues and braziers in alcoves. It runs north to the narthex and the great arch, three squares wide, into the inner sanctum, the one great hall, heaped with gold. At its north end a second portcullis closes the apse where the golden statue stands over the altar and the Amulet. Each portcullis has its lever (L) on the wall beside it. The main ways are two squares wide; side passages to the small shrines are one wide. Tomb robbers' tunnels and old workings are dug through the rock beside it, rough and unlit. Locked doors (D) are iron doors that open when the Amulet is taken; the portal home (T) waits behind them, as do the three guardians.`,motto:`He who dares, wins.`,legend:{" ":{ground:`rock`,made:`natural`,lit:!1,what:`solid rock`},"#":{ground:`wall`,what:`built wall`},".":{ground:`floor`,what:`flagstone floor`},",":{ground:`corridor`,what:`a built passage, walled in dressed stone`},_:{ground:`corridor`,made:`dug`,lit:!1,what:`a tomb robbers' tunnel or an old working, dug through the rock`},o:{ground:`floor`,made:`dug`,lit:!1,what:`the floor of a dug chamber`},t:{ground:`floor`,made:`dug`,lit:!1,feature:`leaning-tools`,what:`the tomb robbers' tools, left in their camp`},h:{ground:`floor`,made:`dug`,lit:!1,feature:`gem-heap`,what:`a heap of stolen gems in the robbers' camp`},C:{ground:`floor`,made:`dug`,lit:!1,feature:`crate`,blocks:!0,what:`old crates in the workings`},"<":{ground:`stairsUp`,what:`the stairs up, where the prospector arrives`},"+":{ground:`door`,what:`an open doorway`},M:{ground:`floor`,feature:`temple-great-arch`,what:`the temple door: the middle square of the great arch, three squares wide, with Yoblled's motto carved over it`},D:{ground:`door`,feature:`iron-door-closed`,what:`a locked iron door: it opens when the Amulet is taken`},I:{ground:`pillar`,what:`a pillar`},P:{ground:`floor`,feature:`carved-pillar`,blocks:!0,what:`a carved pillar`},B:{ground:`floor`,feature:`temple-brazier`,blocks:!0,what:`a temple brazier`},n:{ground:`wall`,feature:`wall-banner`,what:`a wall hung with a banner, facing south`},u:{ground:`wall`,feature:`wall-banner`,turn:2,what:`a wall hung with a banner, facing north`},e:{ground:`wall`,feature:`wall-banner`,turn:1,what:`a wall hung with a banner, facing east`},q:{ground:`wall`,feature:`wall-banner`,turn:3,what:`a wall hung with a banner, facing west`},m:{ground:`floor`,feature:`compass-mosaic`,what:`a mosaic set in the floor`},$:{ground:`floor`,feature:`gem-heap`,what:`a heap of gold and gems`},V:{ground:`floor`,feature:`vault-hoard`,blocks:!0,what:`a hoard: a chest, spilled gems and gold bars`},c:{ground:`floor`,feature:`treasure-chest`,blocks:!0,what:`an open chest heaped with gems`},G:{ground:`floor`,feature:`golden-statue`,blocks:!0,what:`the golden statue of Yoblled, holding out the Amulet`},g:{ground:`floor`,feature:`golden-statue`,blocks:!0,what:`a golden statue of Yoblled`},A:{ground:`floor`,feature:`altar`,item:`amulet-of-yoblled`,what:`the altar, with the Amulet of Yoblled on it`},T:{ground:`floor`,feature:`teleport-trap`,what:`the portal home (a teleport trap stands in for it): it wakes when the Amulet is taken`},k:{ground:`floor`,feature:`carved-bench`,blocks:!0,what:`a carved bench`},F:{ground:`floor`,feature:`fountain`,blocks:!0,what:`a fountain`},1:{ground:`floor`,monster:`gem-golem`,what:`the gem golem, first guardian`},2:{ground:`floor`,monster:`elder-dragon`,what:`the elder dragon, second guardian`},3:{ground:`floor`,monster:`the-collector`,what:`the Collector, third guardian`},a:{ground:`floor`,what:`a side square under the great arch`},Q:{ground:`portcullis`,feature:`portcullis-open`,what:`the great gate: a portcullis three squares wide, raised`},"|":{ground:`portcullis`,feature:`portcullis-closed`,what:`the altar gate: a portcullis, let down, between the inner sanctum and the altar`},L:{ground:`wall`,feature:`wall-lever-up`,what:`a built wall with the lever for the portcullis beside it, facing south`}},rows:`                                                        (                                                        (  ########                              #############   (  #......#           ##n#n###n#n##      #V..$.$.$..V#   (  #......####        #V$$g$G$g$$V#      #.$.......$.#   (  #..1...D,,#        #.....A.....#      #...........#   (  #......##,#        #$c.......c$#      #..$..2..$..#   (  #......##,#        #...........#      #...........#   (  #########,#        #B.$.....$.B#      #.$.......$.#   (          #,#     ##n###n#L|##n###n##   #c.........c#   (    ###n###+n###  #Bc$..$g...g$..$cB#   #########D###   (    #$...VV.c.$#  #.................#           #,# Co  (    #..$...$...####$..P.........P..$#   ####### #,#  _  (    #c.........+,,e........m........q   #.....# #,#  _  (    #.$..$.....+,,+$...............$#####.....# #,#  _  (    #........$.####...P.........P...D,,,+..3..# #,#  _  (    #$..$.....$#  #.................#####.....# #,#  _  (    #_##+#######  e.................q   #.....# #,#  _  (  ____ #,#        #$..P.........P..$#   ####### #,#  _  (  _    #,#        #.................#           #,#  _  (  _    #,#        #B$.............$B#           #,#  _  (  _ ####+######   ###u#u##aMa##u#u###    ########+## _  (  _ #B..$g$..B#    #P..g.......g..P#     #B..$.$..B# _  (  _ #.........######...............#######.........# _  (  _ #.k.....k.+,,,,+.......m.......+,,,,,+........g# _  (  ___.........+,,,,+...............+,,,,,+....m....# _  (    #.k.....k.##+###P.$.........$.P###+###.........# _  (    #.........##,# #######...####### #,# #B.......B# _  (    ###u#+#u####,#      ##...##      #,# ###u#+#u### _  (        #,#  ###+###    #g...g#    ###+###   #,#     _  (        #,#  #.$.$.#    ##.$.##    #.$.$.#   #,#     _  (        #,#  #.....#    ##...##    #.....#   #,#     _  (     ####,#  #B.g.B#    #B...B#    #B.g.B#   #,#     _  (     #,,,,#  #######    ##...##    #######   #,#     _  (  ####D####             ##...##         ######+##### _  (  #......#              #g...g#         #k........k# _  (  #......#              ##.$.##         #..........# _  (  #..T...#              ##...##    ######....F.....___  (  #......#              #B...B#    #,,,,+..........# _  (  #......#              ##...##    #,####..........# _  (  ###D####              ##...##    #,#  #k........k# _  (    #,#                 #g...g#    #,#  ############ _  (    #,#   toooo         ##.$.##    #,#              oC  (    #,#   ooooo         ##...##    #,#              oo  (    #,#   ohooh         #B...B#    #,#              oo  (    #,#     _       #####LQQQ#######,#              oo  (    #,#     _       #B.g.......g.B##,#      ________oo  (    #,#     _       #.............##,#      _       Co  (    #,#     _     ###.$.........$.+,,#      _           (    #,#     _     #,+.............####      _           (    #,#     _     #,#......<......#       ooooo         (    #,#     _     #,#B..$.....$..B#       ooooC         (    #,######_######,###u#u###u#u###                     (    #,,,,,,,,,,,,,,,#                                   (    #################                                   (                                                        `.split(`(`)},Qe={rock:` `,wall:`-`,floor:`.`,corridor:`#`,door:`+`,secretDoor:`S`,stairsUp:`<`,stairsDown:`>`,chasm:`:`,shallowWater:`~`,deepWater:`W`,lava:`=`,bridge:`%`,rubble:`^`,pillar:`I`,web:`"`,portcullis:`|`},$e={biome:`temple`,variants:[`the temple`],populated:!1,build(e,t,n){let r=nt(Ze,n);return r.notes.push(`The Temple of Yoblled: the same in every game. Yoblled loved gold, and it shows.`,`From the stairs, the great gate opens north: a portcullis three squares wide, raised, with its lever on the wall beside it.`,`Beyond it a processional way three squares wide runs north past golden statues and braziers to the narthex and the temple door.`,`The temple door is a great golden arch three squares wide. Carved over it, Yoblled's motto: "${Ze.motto}"`,`The inner sanctum is the one great hall: gold heaped along its walls and two rows of carved pillars.`,`At its north end a second portcullis, let down, closes the apse. Its lever is on the wall beside it. Behind it the golden statue stands over the altar, and the Amulet lies on the altar.`,`The iron doors are locked. Taking the Amulet opens every one: it wakes the portal home and lets out the three guardians, the gem golem, the elder dragon on its hoard, and the Collector.`,`The portal home is a teleport trap for now, standing in for the real thing. Two ways lead to its chamber.`,`Main ways two squares wide lead west to the chapel and east to the east shrine. Narrow passages reach the treasury, two small dead-end shrines and the fountain court.`,`Tomb robbers have dug into the treasury and the chapel. Their camp lies off the old passage to the portal chamber. Old mine workings run down the east side.`),r}},et=new Set(Object.keys(Qe)),tt=new Set([`built`,`dug`,`natural`]);function nt(e,t){let n=e.rows.length,r=Math.max(...e.rows.map(e=>e.length)),i=new se(r,n,t),a=(t,n)=>{let r=e.rows[n]?.[t]??` `,i=e.legend[r];if(!i)throw Error(`Hand-made map: the letter "${r}" at ${t},${n} is not in the legend`);return i};for(let e=0;e<n;e++)for(let t=0;t<r;t++){let o=a(t,e);if(!et.has(o.ground))throw Error(`Hand-made map: unknown ground "${o.ground}"`);let s=o.made??`built`;if(!tt.has(s))throw Error(`Hand-made map: unknown finish "${s}"`);let c=o.ground;if((t===0||e===0||t===r-1||e===n-1)&&c!==`rock`&&c!==`wall`)throw Error(`Hand-made map: open ground on the outer edge at ${t},${e}`);i.set(t,e,c,s,o.lit??c!==`rock`),c===`stairsUp`&&(i.start={x:t,y:e}),c===`stairsDown`&&(i.exit={x:t,y:e})}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=a(t,e);if(n.feature&&!i.feature(n.feature,t,e,n.blocks??!1,n.turn??0))throw Error(`Hand-made map: the ${n.feature} at ${t},${e} would block a doorway or the way through`);n.item&&i.items.push({id:n.item,x:t,y:e}),n.monster&&i.monsters.push({id:n.monster,x:t,y:e})}return i}var rt={about:`Every monster in stage 1, described in words. monsterScales.json turns the words, and the level a monster is met on, into numbers. band is the first and last level it is normally met on. model is its id in the model gallery. A proposal for Steve: bands follow the story doc's level plan. weakness: one weakness in plain words, shown in Monster Lore once one has been killed (Steve, 21 Dec: knowledge is earned).`,monsters:JSON.parse(`{"sewer-rat":{"name":"sewer rat","letter":"r","band":[1,4],"biome":"The Old Mine","behaviour":"pack","size":"tiny","toughness":"weak","attack":"poor","defence":"nimble","damage":"scratch","kind":"pierce","speed":"normal","pack":"small group","specials":[],"model":"sewer-rat","note":"Comes in twos and threes","weakness":"Cannot open doors: shut one between you"},"giant-rat":{"name":"giant rat","letter":"r","band":[4,8],"biome":"The Old Mine","behaviour":"pack","size":"small","toughness":"weak","attack":"fair","defence":"fair","damage":"light","kind":"pierce","speed":"normal","pack":"small group","specials":[],"model":"giant-rat","variantOf":"sewer-rat","weakness":"Cannot open doors: shut one between you"},"plague-rat":{"name":"plague rat","letter":"r","band":[9,13],"biome":"The Wild Deep","behaviour":"pack","size":"small","toughness":"sturdy","attack":"fair","defence":"fair","damage":"light","kind":"pierce","speed":"normal","pack":"small group","specials":["poison"],"model":"plague-rat","variantOf":"sewer-rat","weakness":"Dangerous up close: fight it from range"},"fire-rat":{"name":"fire rat","letter":"r","band":[17,18],"biome":"The Fire Deep","behaviour":"pack","size":"small","toughness":"sturdy","attack":"good","defence":"fair","damage":"moderate","kind":"pierce","speed":"fast","pack":"pack","specials":["fire touch"],"model":"fire-rat","variantOf":"sewer-rat","weakness":"Cannot open doors: shut one between you"},"newt":{"name":"newt","letter":":","band":[1,3],"biome":"The Old Mine","behaviour":"loner","size":"tiny","toughness":"frail","attack":"feeble","defence":"slow","damage":"scratch","kind":"pierce","speed":"slow","pack":"alone","specials":[],"model":"newt","note":"The traditional first kill","weakness":"Slow: step back and strike, and it cannot keep up"},"grid-bug":{"name":"grid bug","letter":"x","band":[1,3],"biome":"The Old Mine","behaviour":"angered","size":"tiny","toughness":"frail","attack":"feeble","defence":"clumsy","damage":"scratch","kind":"crush","speed":"normal","pack":"small group","specials":["straight lines only"],"model":"grid-bug","weakness":"Moves only in straight lines: step diagonally away"},"jackal":{"name":"jackal","letter":"d","band":[1,5],"biome":"The Old Mine","behaviour":"pack","size":"small","toughness":"weak","attack":"poor","defence":"nimble","damage":"light","kind":"pierce","speed":"fast","pack":"pack","specials":[],"model":"jackal","note":"Surrounds the prospector","weakness":"Cannot open doors: shut one between you"},"coyote":{"name":"coyote","letter":"d","band":[4,8],"biome":"The Wild Deep","behaviour":"pack","size":"small","toughness":"weak","attack":"fair","defence":"nimble","damage":"light","kind":"pierce","speed":"fast","pack":"pack","specials":[],"model":"coyote","variantOf":"jackal","weakness":"Cannot open doors: shut one between you"},"wolf":{"name":"wolf","letter":"d","band":[8,12],"biome":"The Wild Deep","behaviour":"pack","size":"medium","toughness":"sturdy","attack":"good","defence":"nimble","damage":"moderate","kind":"pierce","speed":"fast","pack":"pack","specials":[],"model":"wolf","variantOf":"jackal","weakness":"Cannot open doors: shut one between you"},"lichen":{"name":"lichen","letter":"F","band":[1,4],"biome":"The Old Mine","behaviour":"trap","size":"small","toughness":"weak","attack":"poor","defence":"clumsy","damage":"scratch","kind":"crush","speed":"very slow","pack":"alone","specials":["sticky"],"model":"lichen","weakness":"Slow: step back and strike, and it cannot keep up"},"yellow-mould":{"name":"yellow mould","letter":"F","band":[3,8],"biome":"The Old Mine","behaviour":"trap","size":"small","toughness":"sturdy","attack":"poor","defence":"clumsy","damage":"scratch","kind":"crush","speed":"very slow","pack":"alone","specials":["stinging touch","spreads"],"model":"yellow-mould","note":"Never moves","weakness":"Slow: step back and strike, and it cannot keep up"},"creeping-mould":{"name":"creeping mould","letter":"F","band":[11,14],"biome":"The Mushroom Forest","behaviour":"trap","size":"medium","toughness":"tough","attack":"fair","defence":"clumsy","damage":"light","kind":"crush","speed":"very slow","pack":"alone","specials":["stinging touch","spreads","poison"],"model":"creeping-mould","variantOf":"yellow-mould","weakness":"Slow: step back and strike, and it cannot keep up"},"kobold":{"name":"kobold","letter":"k","band":[2,6],"biome":"The Old Mine","behaviour":"thrower","size":"small","toughness":"weak","attack":"poor","defence":"fair","damage":"light","kind":"pierce","speed":"normal","pack":"small group","specials":["throws"],"model":"kobold","note":"Throws darts","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"large-kobold":{"name":"large kobold","letter":"k","band":[4,8],"biome":"The Old Mine","behaviour":"thrower","size":"small","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"pierce","speed":"normal","pack":"small group","specials":["throws"],"model":"large-kobold","variantOf":"kobold","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"kobold-chieftain":{"name":"kobold chieftain","letter":"k","band":[5,9],"biome":"The Mine Town","behaviour":"thrower","size":"medium","toughness":"sturdy","attack":"good","defence":"fair","damage":"moderate","kind":"pierce","speed":"normal","pack":"alone","specials":["throws","leads"],"model":"kobold-chieftain","variantOf":"kobold","note":"Leads a kobold band","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"floating-eye":{"name":"floating eye","letter":"e","band":[2,8],"biome":"The Old Mine","behaviour":"loner","size":"small","toughness":"weak","attack":"feeble","defence":"clumsy","damage":"none","kind":"crush","speed":"very slow","pack":"alone","specials":["paralysing gaze","flies"],"model":"floating-eye","note":"Never hit it in melee","weakness":"Dangerous up close: fight it from range"},"giant-bat":{"name":"giant bat","letter":"B","band":[6,16],"biome":"The Wild Deep","behaviour":"dark dweller","size":"small","toughness":"weak","attack":"fair","defence":"elusive","damage":"light","kind":"pierce","speed":"very fast","pack":"pair","specials":["flies","erratic"],"model":"giant-bat","weakness":"Hates light: it will not follow you into a lit room"},"goblin":{"name":"goblin","letter":"o","band":[1,5],"biome":"The Old Mine","behaviour":"angered","size":"small","toughness":"weak","attack":"poor","defence":"fair","damage":"light","kind":"slash","speed":"normal","pack":"pair","specials":[],"model":"goblin","note":"Hostile from the start","weakness":"No easy weakness: catch it asleep, or fight it in a corridor"},"hobgoblin":{"name":"hobgoblin","letter":"o","band":[2,6],"biome":"The Old Mine","behaviour":"angered","size":"medium","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"slash","speed":"normal","pack":"pair","specials":[],"model":"hobgoblin","variantOf":"goblin","weakness":"No easy weakness: catch it asleep, or fight it in a corridor"},"gnome":{"name":"gnome","letter":"G","band":[1,8],"biome":"The Old Mine","behaviour":"friendly","size":"small","toughness":"weak","attack":"poor","defence":"fair","damage":"light","kind":"pierce","speed":"normal","pack":"small group","specials":["neutral","warns kin","digs","carries gems"],"model":"gnome","note":"The miners who never left","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"gnome-lord":{"name":"gnome lord","letter":"G","band":[3,9],"biome":"The Mine Town","behaviour":"friendly","size":"small","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"pierce","speed":"normal","pack":"alone","specials":["neutral","warns kin","leads","carries gems"],"model":"gnome-lord","variantOf":"gnome","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"leprechaun":{"name":"leprechaun","letter":"l","band":[5,12],"biome":"The Mine Town","behaviour":"hoarder","size":"small","toughness":"weak","attack":"poor","defence":"elusive","damage":"scratch","kind":"crush","speed":"very fast","pack":"alone","specials":["steals gems","teleports"],"model":"leprechaun","note":"The town pickpocket","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"homunculus":{"name":"homunculus","letter":"i","band":[4,8],"biome":"The Mine Town","behaviour":"clever","size":"small","toughness":"weak","attack":"fair","defence":"nimble","damage":"light","kind":"pierce","speed":"normal","pack":"alone","specials":["sleep bite","flies"],"model":"homunculus","note":"Waits beside doors","weakness":"Dangerous up close: fight it from range"},"acid-blob":{"name":"acid blob","letter":"b","band":[4,9],"biome":"The Mine Town","behaviour":"loner","size":"small","toughness":"weak","attack":"poor","defence":"clumsy","damage":"light","kind":"crush","speed":"slow","pack":"alone","specials":["corrodes weapons"],"model":"acid-blob","weakness":"Slow: step back and strike, and it cannot keep up"},"hill-orc":{"name":"hill orc","letter":"o","band":[5,10],"biome":"The Mine Town","behaviour":"pack","size":"medium","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"slash","speed":"normal","pack":"pack","specials":[],"model":"hill-orc","note":"Overruns the town in one variant","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"orc-captain":{"name":"orc captain","letter":"o","band":[6,11],"biome":"The Wild Deep","behaviour":"pack","size":"medium","toughness":"tough","attack":"good","defence":"fair","damage":"heavy","kind":"slash","speed":"normal","pack":"alone","specials":["leads"],"model":"orc-captain","variantOf":"hill-orc","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"cave-orc":{"name":"cave orc","letter":"o","band":[6,10],"biome":"The Wild Deep","behaviour":"pack","size":"medium","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"slash","speed":"normal","pack":"pack","specials":[],"model":"cave-orc","variantOf":"hill-orc","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"killer-bee":{"name":"killer bee","letter":"a","band":[6,12],"biome":"The Wild Deep","behaviour":"pack","size":"tiny","toughness":"frail","attack":"fair","defence":"elusive","damage":"scratch","kind":"pierce","speed":"very fast","pack":"swarm","specials":["poison","flies"],"model":"killer-bee","note":"Lives in hives","weakness":"Dangerous up close: fight it from range"},"queen-bee":{"name":"queen bee","letter":"a","band":[6,12],"biome":"The Wild Deep","behaviour":"hoarder","size":"small","toughness":"sturdy","attack":"good","defence":"nimble","damage":"light","kind":"pierce","speed":"fast","pack":"alone","specials":["poison","flies","summons"],"model":"queen-bee","variantOf":"killer-bee","note":"Guards the royal jelly","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"soldier-ant":{"name":"soldier ant","letter":"a","band":[7,13],"biome":"The Wild Deep","behaviour":"angered","size":"small","toughness":"sturdy","attack":"good","defence":"nimble","damage":"moderate","kind":"pierce","speed":"very fast","pack":"small group","specials":[],"model":"soldier-ant","note":"Fast and relentless","weakness":"Cannot open doors: shut one between you"},"giant-beetle":{"name":"giant beetle","letter":"a","band":[6,10],"biome":"The Wild Deep","behaviour":"angered","size":"medium","toughness":"tough","attack":"fair","defence":"slow","damage":"heavy","kind":"crush","speed":"slow","pack":"alone","specials":[],"model":"giant-beetle","weakness":"Slow: step back and strike, and it cannot keep up"},"scorpion":{"name":"scorpion","letter":"s","band":[7,11],"biome":"The Wild Deep","behaviour":"trap","size":"medium","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"pierce","speed":"normal","pack":"alone","specials":["poison"],"model":"scorpion","weakness":"Dangerous up close: fight it from range"},"rust-monster":{"name":"rust monster","letter":"R","band":[7,13],"biome":"The Wild Deep","behaviour":"angered","size":"medium","toughness":"sturdy","attack":"fair","defence":"fair","damage":"none","kind":"crush","speed":"fast","pack":"alone","specials":["rusts metal"],"model":"rust-monster","weakness":"Dangerous up close: fight it from range"},"nymph":{"name":"nymph","letter":"n","band":[6,12],"biome":"The Wild Deep","behaviour":"loner","size":"medium","toughness":"weak","attack":"poor","defence":"elusive","damage":"none","kind":"crush","speed":"normal","pack":"alone","specials":["steals items","teleports"],"model":"nymph","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"giant-spider":{"name":"giant spider","letter":"s","band":[8,16],"biome":"The Wild Deep","behaviour":"trap","size":"large","toughness":"sturdy","attack":"good","defence":"nimble","damage":"heavy","kind":"pierce","speed":"fast","pack":"alone","specials":["poison","webs"],"model":"giant-spider","note":"Strikes from its hide","weakness":"Dangerous up close: fight it from range"},"gnoll":{"name":"gnoll","letter":"g","band":[9,14],"biome":"The Wild Deep","behaviour":"pack","size":"medium","toughness":"sturdy","attack":"fair","defence":"fair","damage":"moderate","kind":"slash","speed":"normal","pack":"pack","specials":[],"model":"gnoll","note":"Comes as a war band","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"gnoll-chieftain":{"name":"gnoll chieftain","letter":"g","band":[9,14],"biome":"The Wild Deep","behaviour":"pack","size":"large","toughness":"tough","attack":"good","defence":"fair","damage":"heavy","kind":"slash","speed":"normal","pack":"alone","specials":["leads"],"model":"gnoll-chieftain","variantOf":"gnoll","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"gnoll-shaman":{"name":"gnoll shaman","letter":"g","band":[9,14],"biome":"The Wild Deep","behaviour":"pack","size":"medium","toughness":"weak","attack":"fair","defence":"nimble","damage":"light","kind":"crush","speed":"normal","pack":"alone","specials":["heals others"],"model":"gnoll-shaman","variantOf":"gnoll","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"troll":{"name":"troll","letter":"T","band":[10,17],"biome":"The River Argand","behaviour":"angered","size":"large","toughness":"very tough","attack":"good","defence":"fair","damage":"heavy","kind":"slash","speed":"normal","pack":"alone","specials":["regenerates"],"model":"troll","note":"Lives under the bridge","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"rock-troll":{"name":"rock troll","letter":"T","band":[13,18],"biome":"The Defences","behaviour":"angered","size":"large","toughness":"very tough","attack":"good","defence":"slow","damage":"heavy","kind":"crush","speed":"normal","pack":"alone","specials":["regenerates"],"model":"rock-troll","variantOf":"troll","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"ice-troll":{"name":"ice troll","letter":"T","band":[14,18],"biome":"The Twisting Caves","behaviour":"angered","size":"large","toughness":"very tough","attack":"good","defence":"fair","damage":"heavy","kind":"slash","speed":"fast","pack":"alone","specials":["regenerates"],"model":"ice-troll","variantOf":"troll","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"giant-eel":{"name":"giant eel","letter":";","band":[10,10],"biome":"The River Argand","behaviour":"trap","size":"large","toughness":"tough","attack":"good","defence":"nimble","damage":"heavy","kind":"pierce","speed":"fast","pack":"alone","specials":["swims","grabs"],"model":"giant-eel","weakness":"Dangerous up close: fight it from range"},"river-crab":{"name":"river crab","letter":"c","band":[10,10],"biome":"The River Argand","behaviour":"angered","size":"medium","toughness":"tough","attack":"fair","defence":"slow","damage":"moderate","kind":"crush","speed":"slow","pack":"small group","specials":["swims"],"model":"river-crab","weakness":"Slow: step back and strike, and it cannot keep up"},"fog-cloud":{"name":"fog cloud","letter":"v","band":[10,11],"biome":"The River Argand","behaviour":"loner","size":"medium","toughness":"weak","attack":"feeble","defence":"elusive","damage":"scratch","kind":"crush","speed":"slow","pack":"alone","specials":["flies","engulfs"],"model":"fog-cloud","note":"Mist over the water","weakness":"Slow: step back and strike, and it cannot keep up"},"owlbear":{"name":"owlbear","letter":"Y","band":[10,15],"biome":"The Mushroom Forest","behaviour":"angered","size":"large","toughness":"tough","attack":"good","defence":"slow","damage":"heavy","kind":"crush","speed":"normal","pack":"alone","specials":["grabs"],"model":"owlbear","weakness":"Dangerous up close: fight it from range"},"gelatinous-cube":{"name":"gelatinous cube","letter":"b","band":[10,16],"biome":"The Mushroom Forest","behaviour":"loner","size":"large","toughness":"very tough","attack":"fair","defence":"clumsy","damage":"moderate","kind":"crush","speed":"slow","pack":"alone","specials":["engulfs"],"model":"gelatinous-cube","note":"Swallowed items show inside it","weakness":"Slow: step back and strike, and it cannot keep up"},"memory-moth":{"name":"memory moth","letter":"B","band":[10,16],"biome":"The Mushroom Forest","behaviour":"dark dweller","size":"small","toughness":"weak","attack":"fair","defence":"elusive","damage":"scratch","kind":"pierce","speed":"fast","pack":"pair","specials":["drains memory","flies"],"model":"memory-moth","note":"Our own monster","weakness":"Hates light: it will not follow you into a lit room"},"giant-slug":{"name":"giant slug","letter":"w","band":[11,13],"biome":"The Mushroom Forest","behaviour":"loner","size":"medium","toughness":"tough","attack":"poor","defence":"clumsy","damage":"moderate","kind":"crush","speed":"very slow","pack":"alone","specials":["sticky"],"model":"giant-slug","weakness":"Slow: step back and strike, and it cannot keep up"},"violet-fungus":{"name":"violet fungus","letter":"F","band":[11,14],"biome":"The Mushroom Forest","behaviour":"trap","size":"medium","toughness":"sturdy","attack":"fair","defence":"clumsy","damage":"light","kind":"crush","speed":"very slow","pack":"alone","specials":["sticky"],"model":"violet-fungus","note":"Holds on to you","weakness":"Slow: step back and strike, and it cannot keep up"},"stray-dwarf":{"name":"stray dwarf","letter":"h","band":[11,11],"biome":"The Mushroom Forest","behaviour":"loner","size":"medium","toughness":"weak","attack":"fair","defence":"fair","damage":"moderate","kind":"slash","speed":"slow","pack":"alone","specials":["neutral"],"model":"stray-dwarf","variantOf":"dwarf","note":"Lost among the mushrooms","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"dwarf":{"name":"dwarf gone bad","letter":"h","band":[6,13],"biome":"The Defences","behaviour":"hoarder","size":"medium","toughness":"sturdy","attack":"good","defence":"fair","damage":"moderate","kind":"slash","speed":"normal","pack":"small group","specials":["digs","carries gems"],"model":"dwarf","note":"Addicted to the castle's mushrooms","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"dwarf-captain":{"name":"dwarf captain","letter":"h","band":[12,13],"biome":"The Defences","behaviour":"hoarder","size":"medium","toughness":"tough","attack":"good","defence":"nimble","damage":"heavy","kind":"crush","speed":"normal","pack":"alone","specials":["leads"],"model":"dwarf-captain","variantOf":"dwarf","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"dwarf-berserker":{"name":"dwarf berserker","letter":"h","band":[12,14],"biome":"The Defences","behaviour":"angered","size":"medium","toughness":"tough","attack":"deadly","defence":"slow","damage":"heavy","kind":"slash","speed":"fast","pack":"alone","specials":["berserk"],"model":"dwarf-berserker","variantOf":"dwarf","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"ogre":{"name":"ogre","letter":"O","band":[12,17],"biome":"The Defences","behaviour":"thrower","size":"large","toughness":"tough","attack":"good","defence":"slow","damage":"heavy","kind":"crush","speed":"normal","pack":"alone","specials":["throws"],"model":"ogre","note":"The dwarves' hired muscle","weakness":"Clumsy: easy to hit"},"ogre-lord":{"name":"ogre lord","letter":"O","band":[14,18],"biome":"The Defences","behaviour":"thrower","size":"large","toughness":"very tough","attack":"deadly","defence":"slow","damage":"crushing","kind":"crush","speed":"normal","pack":"alone","specials":["throws","leads"],"model":"ogre-lord","variantOf":"ogre","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"mimic":{"name":"mimic","letter":"m","band":[5,20],"biome":"Shops","behaviour":"trap","size":"medium","toughness":"tough","attack":"good","defence":"clumsy","damage":"heavy","kind":"crush","speed":"very slow","pack":"alone","specials":["poses as item"],"model":"mimic","note":"Poses as an item for sale","weakness":"Slow: step back and strike, and it cannot keep up"},"piercer":{"name":"piercer","letter":"p","band":[13,16],"biome":"The Twisting Caves","behaviour":"trap","size":"small","toughness":"sturdy","attack":"good","defence":"clumsy","damage":"heavy","kind":"pierce","speed":"very slow","pack":"alone","specials":["drops from ceiling"],"model":"piercer","weakness":"Slow: step back and strike, and it cannot keep up"},"web-weaver":{"name":"web weaver","letter":"s","band":[16,16],"biome":"The Darkness","behaviour":"trap","size":"medium","toughness":"weak","attack":"fair","defence":"nimble","damage":"light","kind":"pierce","speed":"fast","pack":"small group","specials":["webs","poison"],"model":"web-weaver","variantOf":"giant-spider","weakness":"Dangerous up close: fight it from range"},"great-spider":{"name":"the great spider","letter":"S","band":[16,16],"biome":"The Darkness","behaviour":"hoarder","size":"huge","toughness":"very tough","attack":"deadly","defence":"nimble","damage":"crushing","kind":"pierce","speed":"fast","pack":"alone","specials":["poison","webs","guards hoard"],"model":"great-spider","note":"At the heart of the lair","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"lamp-eater":{"name":"lamp-eater","letter":"y","band":[16,16],"biome":"The Darkness","behaviour":"dark dweller","size":"medium","toughness":"sturdy","attack":"fair","defence":"elusive","damage":"light","kind":"pierce","speed":"fast","pack":"alone","specials":["dims lantern","flies"],"model":"lamp-eater","note":"Replaces the wraith","weakness":"Hates light: it will not follow you into a lit room"},"gloam":{"name":"the Gloam","letter":"v","band":[16,16],"biome":"The Darkness","behaviour":"dark dweller","size":"medium","toughness":"tough","attack":"good","defence":"elusive","damage":"heavy","kind":"slash","speed":"normal","pack":"alone","specials":["shuns light"],"model":"gloam","note":"Replaces the shade. A nod to the grue","weakness":"Hates light: it will not follow you into a lit room"},"vampire-bat-swarm":{"name":"vampire bat swarm","letter":"B","band":[15,18],"biome":"The Twisting Caves","behaviour":"clever","size":"medium","toughness":"weak","attack":"fair","defence":"elusive","damage":"light","kind":"pierce","speed":"very fast","pack":"alone","specials":["drains health","scatters","flies"],"model":"vampire-bat-swarm","note":"Replaces the vampire","weakness":"No easy weakness: catch it asleep, or fight it in a corridor"},"lurker-above":{"name":"lurker above","letter":"t","band":[16,18],"biome":"The Darkness","behaviour":"trap","size":"large","toughness":"tough","attack":"good","defence":"clumsy","damage":"heavy","kind":"crush","speed":"very slow","pack":"alone","specials":["drops from ceiling","engulfs"],"model":"lurker-above","weakness":"Slow: step back and strike, and it cannot keep up"},"trapper":{"name":"trapper","letter":"t","band":[16,18],"biome":"The Darkness","behaviour":"trap","size":"large","toughness":"tough","attack":"good","defence":"clumsy","damage":"heavy","kind":"crush","speed":"very slow","pack":"alone","specials":["poses as floor","engulfs"],"model":"trapper","weakness":"Slow: step back and strike, and it cannot keep up"},"black-pudding":{"name":"black pudding","letter":"P","band":[13,18],"biome":"The Twisting Caves","behaviour":"angered","size":"large","toughness":"very tough","attack":"good","defence":"clumsy","damage":"heavy","kind":"crush","speed":"slow","pack":"alone","specials":["splits","corrodes weapons"],"model":"black-pudding","note":"Use a staff or a sling","weakness":"Slow: step back and strike, and it cannot keep up"},"xorn":{"name":"xorn","letter":"X","band":[14,19],"biome":"The Twisting Caves","behaviour":"loner","size":"medium","toughness":"very tough","attack":"good","defence":"fair","damage":"heavy","kind":"slash","speed":"slow","pack":"alone","specials":["through rock","eats gems"],"model":"xorn","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"fire-dwarf":{"name":"fire dwarf","letter":"h","band":[17,18],"biome":"The Fire Deep","behaviour":"hoarder","size":"medium","toughness":"tough","attack":"good","defence":"fair","damage":"heavy","kind":"slash","speed":"normal","pack":"small group","specials":["fire touch","digs","carries gems"],"model":"fire-dwarf","variantOf":"dwarf","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"salamander":{"name":"salamander","letter":":","band":[17,19],"biome":"The Fire Deep","behaviour":"angered","size":"medium","toughness":"tough","attack":"good","defence":"nimble","damage":"heavy","kind":"slash","speed":"fast","pack":"small group","specials":["fire touch"],"model":"salamander","weakness":"Cannot open doors: shut one between you"},"fire-imp":{"name":"fire imp","letter":"i","band":[17,19],"biome":"The Fire Deep","behaviour":"pack","size":"small","toughness":"weak","attack":"fair","defence":"elusive","damage":"light","kind":"pierce","speed":"very fast","pack":"small group","specials":["fire touch","flies"],"model":"fire-imp","weakness":"Comes in a pack: hold a corridor so they come one at a time"},"fire-imp-conjurer":{"name":"fire imp conjurer","letter":"i","band":[17,19],"biome":"The Fire Deep","behaviour":"clever","size":"medium","toughness":"sturdy","attack":"good","defence":"nimble","damage":"moderate","kind":"crush","speed":"normal","pack":"alone","specials":["summons","teleports","fire touch"],"model":"fire-imp-conjurer","variantOf":"fire-imp","note":"Replaces the lich","weakness":"No easy weakness: catch it asleep, or fight it in a corridor"},"hell-hound":{"name":"hell hound","letter":"d","band":[15,20],"biome":"The Fire Deep","behaviour":"pack","size":"medium","toughness":"tough","attack":"good","defence":"nimble","damage":"heavy","kind":"pierce","speed":"fast","pack":"pack","specials":["fire breath"],"model":"hell-hound","variantOf":"jackal","note":"The deepest step of the jackal family","weakness":"Cannot open doors: shut one between you"},"stone-giant":{"name":"stone giant","letter":"H","band":[15,20],"biome":"The Fire Deep","behaviour":"thrower","size":"huge","toughness":"tough","attack":"good","defence":"slow","damage":"crushing","kind":"crush","speed":"normal","pack":"alone","specials":["throws"],"model":"stone-giant","note":"Throws boulders","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"fire-giant":{"name":"fire giant","letter":"H","band":[17,20],"biome":"The Fire Deep","behaviour":"thrower","size":"huge","toughness":"tough","attack":"good","defence":"slow","damage":"crushing","kind":"crush","speed":"normal","pack":"alone","specials":["throws","fire touch"],"model":"fire-giant","variantOf":"stone-giant","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"frost-giant":{"name":"frost giant","letter":"H","band":[17,20],"biome":"The Fire Deep","behaviour":"thrower","size":"huge","toughness":"tough","attack":"good","defence":"slow","damage":"crushing","kind":"crush","speed":"normal","pack":"alone","specials":["throws"],"model":"frost-giant","variantOf":"stone-giant","note":"Out of place in the heat, and angry about it","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"iron-golem":{"name":"iron golem","letter":"'","band":[16,20],"biome":"The Fire Deep","behaviour":"angered","size":"large","toughness":"very tough","attack":"deadly","defence":"clumsy","damage":"crushing","kind":"crush","speed":"slow","pack":"alone","specials":["ignores sleep and slow"],"model":"iron-golem","note":"Works the forge","weakness":"Slow: step back and strike, and it cannot keep up"},"ettin":{"name":"ettin","letter":"H","band":[15,20],"biome":"The Fire Deep","behaviour":"angered","size":"huge","toughness":"very tough","attack":"good","defence":"fair","damage":"crushing","kind":"crush","speed":"normal","pack":"alone","specials":["never surprised"],"model":"ettin","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"young-red-dragon":{"name":"young red dragon","letter":"D","band":[17,20],"biome":"The Fire Deep","behaviour":"hoarder","size":"huge","toughness":"tough","attack":"deadly","defence":"fair","damage":"crushing","kind":"slash","speed":"normal","pack":"alone","specials":["fire breath","flies","guards hoard"],"model":"young-red-dragon","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"young-white-dragon":{"name":"young white dragon","letter":"D","band":[17,20],"biome":"The Fire Deep","behaviour":"hoarder","size":"huge","toughness":"tough","attack":"deadly","defence":"fair","damage":"crushing","kind":"slash","speed":"normal","pack":"alone","specials":["cold breath","flies","guards hoard"],"model":"young-white-dragon","variantOf":"young-red-dragon","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"young-blue-dragon":{"name":"young blue dragon","letter":"D","band":[17,20],"biome":"The Fire Deep","behaviour":"hoarder","size":"huge","toughness":"tough","attack":"deadly","defence":"fair","damage":"crushing","kind":"slash","speed":"normal","pack":"alone","specials":["lightning breath","flies","guards hoard"],"model":"young-blue-dragon","variantOf":"young-red-dragon","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"purple-worm":{"name":"purple worm","letter":"w","band":[17,20],"biome":"The Fire Deep","behaviour":"trap","size":"huge","toughness":"very tough","attack":"deadly","defence":"clumsy","damage":"crushing","kind":"pierce","speed":"slow","pack":"alone","specials":["swallows","through rock"],"model":"purple-worm","weakness":"Slow: step back and strike, and it cannot keep up"},"jabberwock":{"name":"Jabberwock","letter":"J","band":[18,20],"biome":"The Fire Deep","behaviour":"angered","size":"huge","toughness":"very tough","attack":"deadly","defence":"nimble","damage":"crushing","kind":"slash","speed":"very fast","pack":"alone","specials":["flies"],"model":"jabberwock","note":"Fast and devastating","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"minotaur":{"name":"minotaur","letter":"H","band":[19,19],"biome":"The Maze","behaviour":"angered","size":"huge","toughness":"tough","attack":"deadly","defence":"fair","damage":"crushing","kind":"slash","speed":"fast","pack":"alone","specials":["wanders","bane weapon"],"model":"minotaur","note":"Wanders the Maze. The fallen hero's spear is its bane","weakness":"Winds up before a heavy blow: when its halo flashes red, drop into Guard"},"wumpus":{"name":"wumpus","letter":"q","band":[15,19],"biome":"The Maze","behaviour":"loner","size":"large","toughness":"tough","attack":"good","defence":"fair","damage":"heavy","kind":"pierce","speed":"normal","pack":"alone","specials":[],"model":"wumpus","note":"A nod to Hunt the Wumpus","weakness":"No easy weakness: catch it asleep, or fight it in a corridor"},"gem-golem":{"name":"gem golem","letter":"'","band":[20,20],"biome":"The Temple of Yoblled","behaviour":"angered","size":"huge","toughness":"very tough","attack":"deadly","defence":"clumsy","damage":"crushing","kind":"crush","speed":"slow","pack":"alone","specials":["guardian","carries gems"],"model":"gem-golem","note":"Carries a great gem","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"elder-dragon":{"name":"elder dragon","letter":"D","band":[20,20],"biome":"The Temple of Yoblled","behaviour":"hoarder","size":"huge","toughness":"very tough","attack":"deadly","defence":"nimble","damage":"crushing","kind":"slash","speed":"fast","pack":"alone","specials":["guardian","fire breath","flies","guards hoard"],"model":"elder-dragon","note":"Defends its hoard first, then hunts the Amulet","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"},"the-collector":{"name":"the Collector","letter":"@","band":[20,20],"biome":"The Temple of Yoblled","behaviour":"clever","size":"medium","toughness":"tough","attack":"good","defence":"elusive","damage":"heavy","kind":"crush","speed":"fast","pack":"alone","specials":["guardian","steals gems","teleports"],"model":"the-collector","note":"Wants the Amulet for its collection","weakness":"Greedy: it stops for a thrown gem, or even a piece of glass, and cannot defend itself while it grabs it"}}`)}.monsters,it=p.specials;function at(e,t){let[n,r]=e.band;return Math.min(r,Math.max(n,t))}function ot(e,t){return e<=t.knee?e:t.knee+(e-t.knee)*t.lateShare}function st(e,t){let n=at(e,t),r=p.health.toughness[e.toughness],i=p.damage.words[e.damage],[a,o]=p.pack.words[e.pack],s=a===o?0:Math.floor((n-e.band[0])/p.pack.levelsPerExtra);return{level:n,attackBase:Math.round(p.attack.core+p.attack.perLevel*ot(n,p.attack)+p.attack.words[e.attack]),attackLearned:Math.round(p.attack.learnedPerLevel*ot(n,p.attack)),defenceBase:Math.round(p.defence.core+p.defence.perLevel*ot(n,p.defence)+p.defence.words[e.defence]),defenceLearned:Math.round(p.defence.learnedPerLevel*ot(n,p.defence)),health:Math.max(1,Math.round(p.health.size[e.size]*r*(1+p.health.growthPerLevel*n))),damage:{dice:i.dice,sides:i.sides,bonus:i.dice===0?0:Math.floor(n/p.damage.levelsPerBonus)},speed:p.speed.words[e.speed],pack:[a+s,o+s],experience:Math.round(p.experience.perLevel*n*r+p.experience.specialBonus*e.specials.length)}}function ct(e){let t=[`${e.size}`,e.toughness,`${e.attack} attack`,`${e.defence} defence`];return e.speed!==`normal`&&t.push(e.speed),e.pack!==`alone`&&t.push(`in a ${e.pack}`),t.join(`, `)}var lt={about:`Armour and shields (stage 0 spec, sections 7.3 and 7.4). Each point of armour enchantment adds enchantmentDefence to defence base. Negative is cursed.`,enchantmentDefence:3,enchantmentRange:[-3,5],foundEnchantment:{zero:75,plus:15,minus:10,plusRange:[1,3],minusRange:[-3,-1]},donTurns:5,armour:{light:{name:`light armour`,defence:10,reduction:0,noise:1,firstFound:1,howCommon:10,metal:!1,speed:1.25},medium:{name:`medium armour`,defence:15,reduction:1,noise:1.5,firstFound:3,howCommon:7,metal:!0,speed:1},heavy:{name:`heavy armour`,defence:20,reduction:2,noise:2,firstFound:7,howCommon:4,metal:!0,speed:.75}},shieldSkillBlockDivisor:4,shields:{light:{name:`light shield`,defence:5,block:10,attackPenalty:0,firstFound:1,howCommon:8},medium:{name:`medium shield`,defence:8,block:15,attackPenalty:0,firstFound:3,howCommon:6},heavy:{name:`heavy shield`,defence:12,block:25,attackPenalty:5,firstFound:7,howCommon:3}},shareOfShields:.4,unarmouredSpeed:1.25,speedWords:{about:`The prospector's speed by armour, in words (Steve, 21 Dec): light armour is quick, medium normal, heavy slow but tough. Speed is moves for each turn of the world, as for monsters.`,"1.25":`quick`,1:`normal`,"0.75":`slow`}},ut={about:`The opposed d100 roll. Attack = base + d100 x (100 + learnedMultiplier x learned) / 100, and the same for defence. Every number here is a tuning dial (stage 0 spec, sections 6 and 11.3).`,learnedMultiplier:1.5,fumbleMax:4,openEndedMin:96,fumbleSelfDamageOn:1,unseenAttackBonus:20,criticals:[{level:`light`,margin:50,multiplier:1.5},{level:`hard`,margin:75,multiplier:2},{level:`severe`,margin:100,multiplier:3}],effects:{about:`What a critical does, by the weapon's kind and the critical's level. bleed: damage a turn and turns. stun: turns. knockback: squares. armourIgnored: the share of armour reduction ignored.`,slash:{light:{bleed:[1,3]},hard:{bleed:[2,4]},severe:{bleed:[3,5]}},crush:{light:{knockback:1,stunIfNoRoom:1},hard:{stun:2},severe:{knockback:1,stun:3}},pierce:{light:{armourIgnored:.5},hard:{armourIgnored:1},severe:{armourIgnored:1,bleed:[1,3]}}},sharpnessBleedFrom:2,weightStunFrom:3,ranged:{about:`Ranges in squares. Beyond half range, attack base drops by longRangePenalty.`,slingRange:8,bowRange:12,thrownRange:6,longRangePenalty:10},wands:{about:`A bolt wand attacks with base Intelligence's bonus + boltBase, learned 0. Misfire chance is misfireBase - Intelligence, in percent, at least misfireMin.`,boltBase:40,misfireBase:30,misfireMin:1,emptyZapChance:.00826446},breath:{about:`A monster's breath: every 1d6 + 4 turns, a line 8 squares long, 6d6, attacking with base + perLevel x level against defence base only.`,base:50,perLevel:2,length:8,damage:`6d6`,every:`1d6+4`},unaware:{about:`Unaware strikes (Steve, 21 Dec): a melee blow or a thrown weapon against a monster that is asleep, paralysed, stunned, knocked down, held, in a pit or fleeing always lands and is always a critical. Sneaking sets how severe: light below hardFrom, hard below severeFrom, severe from it. Daggers are daggerSteps levels better, up to severe.`,hardFrom:30,severeFrom:60,daggerSteps:1},stances:{about:`The stance ladder (Steve, 21 Dec; requirements, Combat Skill). attack and defence multiply the totals of the opposed roll. attackLater is Attack's defence from its second turn. attackHold: on this turn in Attack the prospector is forced into Guard. allOutHold: on this turn in All Out the double action is forced. calmAfter: turns with no monster in sight before the prospector settles back to Steady.`,guard:{attack:.75,defence:1.5},steady:{attack:1,defence:1},attack:{attack:1.5,defence:.75},attackLater:.6,allOut:{attack:2,defence:.5},offBalance:{attack:.5,defence:.5},attackHold:2,allOutHold:2,calmAfter:5,pushStun:1,pushBlockedStun:2,maceStun:1,staffDown:1,bladeBleed:[1,3]}},dt={about:`Potions, scrolls, wands, rings, gems, glass, traps, wells and obelisks (stage 0 spec, section 8). howCommon sets how often each type turns up within its kind. Appearances are shuffled once per game from the seed. A potion, scroll, wand or ring marked knownFromStart is identified from the start of every run and is never forgotten.`,potions:{healing:{effect:`Heals 6d4 and stops bleeding. +1 maximum health if it overheals`,howCommon:20,firstFound:1,heal:`6d4`,overheal:1},greaterHealing:{effect:`Heals 12d4 and stops bleeding. +2 maximum health if it overheals`,howCommon:6,firstFound:6,heal:`12d4`,overheal:2},strength:{effect:`Strength +3 for 200 turns`,howCommon:6,firstFound:1,stat:`strength`,amount:3,turns:200},dexterity:{effect:`Dexterity +3 for 200 turns`,howCommon:6,firstFound:1,stat:`dexterity`,amount:3,turns:200},speed:{effect:`Speed 2 for 30 turns`,howCommon:6,firstFound:3,speed:2,turns:30},nightSight:{effect:`Lantern reaches 5 squares for 300 turns`,howCommon:6,firstFound:1,turns:300},detectMonsters:{effect:`Shows every monster on the level for that turn`,howCommon:6,firstFound:1},detectGems:{effect:`Shows every gem and piece of glass on the level, not which is which`,howCommon:6,firstFound:1},levitation:{effect:`Floats for 50 turns`,howCommon:5,firstFound:4,turns:50},poison:{effect:`1d6 damage and Strength -1 for 200 turns, unless Constitution resists`,howCommon:8,firstFound:1,damage:`1d6`,turns:200},confusion:{effect:`Each move goes in a random direction half the time, for 2d10 turns`,howCommon:8,firstFound:1,turns:`2d10`,randomShare:.5},sleep:{effect:`Asleep for 2d10 turns`,howCommon:7,firstFound:1,turns:`2d10`},blindness:{effect:`Sees nothing beyond touch for 50 + 1d50 turns`,howCommon:5,firstFound:2,turns:`50+1d50`},hallucination:{effect:`Monsters and items show as random ones for 100 + 1d100 turns`,howCommon:5,firstFound:3,turns:`100+1d100`},oil:{effect:`A flask of lantern oil. Thrown, it spreads on the floor; fire sets it burning`,howCommon:8,firstFound:1,knownFromStart:!0}},potionLooks:[`fizzy blue`,`murky green`,`bubbling red`,`cloudy white`,`golden`,`smoky grey`,`oily black`,`pink`,`violet`,`amber`,`milky`,`glowing orange`,`clear`,`sparkling silver`,`brown`],scrolls:{identify:{effect:`Names one item type, or all carried items one time in five`,howCommon:25,firstFound:1,allChance:.2,knownFromStart:!0},light:{effect:`Lights the room, or 5 squares around in a passage`,howCommon:10,firstFound:1,radius:5},mapping:{effect:`Shows the whole level, secret doors included`,howCommon:8,firstFound:2},teleport:{effect:`Moves the prospector to a random free square on the level`,howCommon:8,firstFound:1},scareMonsters:{effect:`Every monster within 8 squares flees for 20 turns`,howCommon:6,firstFound:2,radius:8,turns:20},removeCurse:{effect:`Lifts curses from everything worn or wielded`,howCommon:6,firstFound:2},enchantWeapon:{effect:`+1 enchantment to the wielded weapon`,howCommon:8,firstFound:1},honing:{effect:`+1 sharpness to the wielded weapon, up to 6`,howCommon:5,firstFound:3},balancing:{effect:`+1 balance to the wielded weapon, up to 6`,howCommon:5,firstFound:3},enchantArmour:{effect:`+1 enchantment to worn armour, or the shield`,howCommon:7,firstFound:1},recharging:{effect:`+1d4 charges to a wand. A wand recharged twice explodes for 2d6`,howCommon:4,firstFound:5,charges:`1d4`,explode:`2d6`},aggravateMonsters:{effect:`Wakes every monster on the level`,howCommon:5,firstFound:1},summonMonster:{effect:`1d3 monsters from this level appear next to the prospector`,howCommon:5,firstFound:2,count:`1d3`},fire:{effect:`2d4 fire damage to the reader and everything next to them`,howCommon:4,firstFound:3,damage:`2d4`},amnesia:{effect:`Forgets the map of this level and one identified item type`,howCommon:3,firstFound:4}},scrollLabels:[`XOR FEB`,`BLUM TAKKA`,`ORDO VEX`,`MIRA SULT`,`KESSEL DAWN`,`TAVO NIM`,`ARRAK LUME`,`SEFF ORRIN`,`QUAL DEBEN`,`YARRO MITH`,`OSKA VELT`,`DREM PATCH`,`ULLO FENN`,`GRIST ABAR`,`NOVA KEL`],wands:{striking:{effect:`A force bolt at one target: 2d12`,howCommon:15,firstFound:1,charges:[4,8],damage:`2d12`,shape:`bolt`},fire:{effect:`A bolt 8 squares long: 6d6 to each creature it hits`,howCommon:6,firstFound:6,charges:[4,8],damage:`6d6`,shape:`ray`,length:8},cold:{effect:`As fire: 6d6, and slows each creature hit for 10 turns`,howCommon:6,firstFound:6,charges:[4,8],damage:`6d6`,shape:`ray`,length:8,slowTurns:10},lightning:{effect:`As fire: 6d6, bounces off walls. Blinds the prospector for 1d10 turns if it hits them`,howCommon:5,firstFound:8,charges:[4,8],damage:`6d6`,shape:`ray`,length:8,bounces:!0,blind:`1d10`},sleep:{effect:`A ray 8 squares long: every creature hit sleeps for 1d50 turns`,howCommon:8,firstFound:3,charges:[4,8],shape:`ray`,length:8,sleep:`1d50`},digging:{effect:`Tunnels 8 squares through rock, or digs down one stage`,howCommon:8,firstFound:2,charges:[4,8],shape:`dig`,length:8},teleportOther:{effect:`Sends the first creature hit to a random square on the level`,howCommon:8,firstFound:4,charges:[4,8],shape:`bolt`},slowMonster:{effect:`Halves one creature's speed for the rest of the level`,howCommon:10,firstFound:1,charges:[4,8],shape:`bolt`},light:{effect:`Lights the room or 5 squares around`,howCommon:15,firstFound:1,charges:[11,15],shape:`self`,radius:5},speedMonster:{effect:`Doubles one creature's speed for the rest of the level`,howCommon:9,firstFound:1,charges:[4,8],shape:`bolt`}},wandLooks:[`oak`,`ebony`,`bone`,`iron`,`copper`,`glass`,`crystal`,`willow`,`maple`,`silver`,`jade`,`marble`],rings:{strength:{effect:`Strength +1 to +3`,howCommon:15,firstFound:3,stat:`strength`,range:[1,3],cursedChance:.15,cursedRange:[-3,-1]},dexterity:{effect:`Dexterity +1 to +3`,howCommon:15,firstFound:3,stat:`dexterity`,range:[1,3],cursedChance:.15,cursedRange:[-3,-1]},protection:{effect:`Defence base +5 to +15`,howCommon:15,firstFound:3,range:[5,15],cursedChance:.15,cursedRange:[-10,-5]},regeneration:{effect:`Heals 1 health every 2 turns, past half health too`,howCommon:10,firstFound:6,every:2,cursedChance:.1},searching:{effect:`Intuition +25 while worn`,howCommon:15,firstFound:2,amount:25,cursedChance:.1}},ringLooks:[`jade`,`ruby-set`,`plain gold`,`twisted silver`,`onyx`,`coral`,`iron`,`opal`,`wooden`,`pearl`],ringSlots:2,gems:{garnet:{colour:`red`,value:700,firstFound:1},amethyst:{colour:`violet`,value:600,firstFound:1},aquamarine:{colour:`cyan`,value:1500,firstFound:3},topaz:{colour:`yellow`,value:900,firstFound:3},emerald:{colour:`green`,value:2500,firstFound:6},sapphire:{colour:`blue`,value:3e3,firstFound:8},ruby:{colour:`red`,value:3500,firstFound:10},diamond:{colour:`white`,value:4e3,firstFound:12}},glassShare:{about:`The share of stones that are glass: from level 1 to level 20, filled in evenly.`,1:.3,20:.6},touchstoneChance:.05,touchstoneFrom:3,traps:{pit:{effect:`1d6 damage. Climbing out takes 1d4 + 1 turns`,damage:`1d6`,stuck:`1d4+1`,firstFound:1,howCommon:10},dart:{effect:`1d3 damage and poison, unless Constitution resists`,damage:`1d3`,poison:!0,firstFound:2,howCommon:8},alarm:{effect:`A loud squeak wakes every monster within 20 squares`,wakeRange:20,firstFound:1,howCommon:5}},well:{drinks:[2,4],heal:`2d8`,plusLevel:!0},obelisk:{skill:.6,stat:.25,knowledge:.15,skillRise:`1d6+4`,statRise:1},perLevel:{about:`Loose items on each level from 1 to 18, at levels 1, 9 and 18. Values between are filled in evenly. Ranges are least and most; chances are 0 to 1.`,1:{potions:[1,3],scrolls:[1,2],wand:.3,ring:.1,weapons:[1,1],armourOrShield:.4,ammunition:.5,stones:[3,3],rocks:[2,4]},9:{potions:[1,3],scrolls:[1,3],wand:.5,ring:.2,weapons:[1,2],armourOrShield:.5,ammunition:.5,stones:[5,5],rocks:[2,4]},18:{potions:[2,4],scrolls:[2,3],wand:.7,ring:.35,weapons:[1,2],armourOrShield:.6,ammunition:.5,stones:[8,8],rocks:[2,4]}},potionBurst:{about:`A thrown potion bursts where it lands, hit or miss, on every monster within radius squares (Steve, 21 Dec). In Attack or All Out the burst is bigger.`,radius:1,attackRadius:2},oil:{about:`Lantern oil and fire (Steve, 21 Dec). A thrown flask spreads oil on every floor square in its burst, which lasts lastsTurns turns. Fire (a wand or scroll of fire, fire breath, or a fiery monster stepping in) sets it burning for burnTurns turns, and burning spreads to oil next to it. Anything standing in the flames takes damage each turn, and monsters will not step into them.`,lastsTurns:60,burnTurns:5,damage:`1d6`}},ft={about:`The prospector: stats, health, skills, growth and experience (stage 0 spec, section 5).`,stats:{about:`Each stat is rolled as 4d6, keeping the best three. A stat's bonus is (stat - 10) x bonusPerPoint.`,names:[`strength`,`dexterity`,`constitution`,`intelligence`,`wisdom`],roll:`4d6k3`,bonusPerPoint:3,floor:3,strengthDamagePerPoint:.4,poisonResistPerConstitution:3,poisonResistMax:95,obeliskWisdomPerPoint:.05,useGainCap:16,useGainHits:30,useGainChance:.25,means:{about:`What each stat is good for, in one plain line, for the cards and the Character tab (Steve, 21 Dec).`,strength:`Heavy weapons hit more often and harder, and your bag holds more.`,dexterity:`Light weapons and throws hit more often, and you are harder to hit.`,constitution:`More health each level, and poison is easier to shake off.`,intelligence:`Wands strike harder and misfire less.`,wisdom:`Obelisks give you more.`}},bag:{about:`The bag holds baseSlots + Strength slots.`,baseSlots:16},health:{startBase:6,perLevel:`1d8`,perLevelConstitution:.5,perLevelLeast:3},rest:{about:`Resting (stage 0 spec, section 5.2). A rest heals Constitution x healPercentPerConstitution percent of maximum health, spread over its turns, never above cap x maximum. The first rest in a row is safe; the nth further rest snores at snore.step x n percent, less lessPer10Sneaking per 10 Sneaking, at least min. safeAfter turns without resting resets the count. The button says Risky below veryRiskyFrom percent and Very risky from it.`,turns:10,healPercentPerConstitution:1,cap:.75,safeAfter:20,veryRiskyFrom:30,snore:{step:10,lessPer10Sneaking:1,min:2,wakeRange:10,hearRange:20}},skills:{about:`Each skill's starting base and learned value.`,start:{blades:[5,0],axes:[5,0],macesAndHammers:[5,0],spearsAndStaves:[5,0],missiles:[5,0],shields:[0,0],throwing:[5,0],sneaking:[5,0],intuition:[5,0],gemKnowledge:[10,0],mining:[20,0],smithing:[5,0],monsterLore:[5,0],cartography:[0,0]},growth:`1d6`,sneakingWakeChance:25,sneakingRange:6,searchBonus:25,miningTurns:{base:5,perPoint:.04,min:1}},experience:{table:[0,20,40,80,160,320,640,1280,2560,5120,1e4,2e4,4e4,8e4],stepAfterTable:4e4,newDeepestPerLevel:10,obelisk:20,identifyByUse:5},startingKit:[{kind:`weapon`,best:[`shortSword`,`axe`,`mace`,`spear`],quality:`crude`,enchantment:0,wielded:!0,known:!0},{kind:`weapon`,id:`pick`,quality:`plain`,enchantment:0,known:!0},{kind:`armour`,id:`light`,enchantment:0,worn:!0,known:!0},{kind:`potion`,random:!0},{kind:`rock`,count:3}],speed:1,lantern:{about:`The lantern lights this many squares around the prospector in the dark. Night sight raises it.`,radius:2,nightSight:5,dimmed:1,memoryKeep:.5},score:{about:`Score: perLevel for each level of the deepest reached, gems at full value, and amuletEscape for a win.`,perLevel:1e3,amuletEscape:5e4},fallDamage:`1d6`,defenceCore:10,defenceFromSkill:.5,startingKitAbout:`What the prospector starts with. A weapon entry with best gets whichever of those weapons attacks best for the prospector's rolled stats, counting any Strength shortfall; the seed breaks a tie (Steve, 21 Dec). The pick is carried as a tool for digging, ready on the swap key.`,healthAbout:`Starting health is startBase + Constitution. Each level up rolls perLevel, counted as perLevelLeast if lower (Steve, 21 Dec), then adds perLevelConstitution for each point of Constitution over 10 (less under 10), at least 1.`},pt={about:`The 13 weapons (stage 0 spec, section 7.1). damage is dice; null means it fires ammunition. weight is heft, not carry weight. howCommon sets how often each turns up among weapons. family is the weapon skill it uses; null means none: the pick is a tool, so in a fight it uses only its stat and balance, and its blows train no skill (Steve, 21 Dec).`,balancePerPoint:3,balanceFrom:2,sharpnessDamageFrom:3,strengthNeedBase:8,strengthNeedPerWeight:2,strengthShortPenalty:5,maxSharpness:6,maxBalance:6,enchantmentPerPoint:{attackLearned:5,damage:1},enchantmentRange:[-3,5],overEnchantBreak:.3333,quality:{crude:-5,plain:0,fine:5,masterwork:10},qualityByDepth:[{upTo:4,crude:30,plain:60,fine:10,masterwork:0},{upTo:9,crude:20,plain:55,fine:22,masterwork:3},{upTo:14,crude:10,plain:45,fine:35,masterwork:10},{upTo:20,crude:5,plain:35,fine:40,masterwork:20}],foundEnchantment:{zero:75,plus:15,minus:10,plusRange:[1,3],minusRange:[-3,-1]},weapons:{dagger:{name:`dagger`,family:`blades`,hands:1,kind:`pierce`,suits:`dexterity`,damage:`1d4`,weight:1,sharpness:3,balance:4,firstFound:1,howCommon:12,unseenBonus:40,throwable:!0,noThrowPenalty:!0,metal:!0,signature:`quick`},shortSword:{name:`short sword`,family:`blades`,hands:1,kind:`slash`,suits:`dexterity`,damage:`1d6`,weight:2,sharpness:3,balance:3,firstFound:1,howCommon:12,metal:!0,signature:`parry`},broadsword:{name:`broadsword`,family:`blades`,hands:1,kind:`slash`,suits:`strength`,damage:`2d4`,weight:3,sharpness:3,balance:2,firstFound:3,howCommon:8,metal:!0,signature:`parry`},twoHandedSword:{name:`two-handed sword`,family:`blades`,hands:2,kind:`slash`,suits:`strength`,damage:`1d12`,weight:5,sharpness:3,balance:1,firstFound:6,howCommon:5,metal:!0,signature:`parry`},axe:{name:`axe`,family:`axes`,hands:1,kind:`slash`,suits:`strength`,damage:`1d6`,weight:3,sharpness:2,balance:2,firstFound:1,howCommon:10,criticalFrom:40,metal:!0,signature:`cleave`},battleAxe:{name:`battle-axe`,family:`axes`,hands:2,kind:`slash`,suits:`strength`,damage:`1d8+1d4`,weight:5,sharpness:3,balance:1,firstFound:6,howCommon:5,criticalFrom:40,metal:!0,signature:`cleave`},pick:{name:`pick`,family:null,hands:1,kind:`pierce`,suits:`strength`,damage:`1d4`,weight:3,sharpness:2,balance:2,firstFound:1,howCommon:6,digs:!0,metal:!0},mace:{name:`mace`,family:`macesAndHammers`,hands:1,kind:`crush`,suits:`strength`,damage:`1d6+1`,weight:4,sharpness:0,balance:2,firstFound:1,howCommon:10,lightStuns:!0,metal:!0,signature:`stagger`},warHammer:{name:`war hammer`,family:`macesAndHammers`,hands:1,kind:`crush`,suits:`strength`,damage:`1d6`,weight:4,sharpness:0,balance:2,firstFound:3,howCommon:7,hardKnocksBack:!0,metal:!0,signature:`stagger`},spear:{name:`spear`,family:`spearsAndStaves`,hands:1,kind:`pierce`,suits:`dexterity`,damage:`1d6`,weight:2,sharpness:3,balance:3,firstFound:1,howCommon:10,reach:2,throwable:!0,metal:!0,signature:`firstStrike`},staff:{name:`staff`,family:`spearsAndStaves`,hands:2,kind:`crush`,suits:`dexterity`,damage:`1d6`,weight:2,sharpness:0,balance:4,firstFound:1,howCommon:8,defenceBonus:10,metal:!1,signature:`trip`},sling:{name:`sling`,family:`missiles`,hands:1,kind:`crush`,suits:`dexterity`,damage:null,weight:1,sharpness:0,balance:3,firstFound:1,howCommon:7,fires:`shot`,range:8,metal:!1},bow:{name:`bow`,family:`missiles`,hands:2,kind:`pierce`,suits:`dexterity`,damage:null,weight:1,sharpness:0,balance:3,firstFound:2,howCommon:6,fires:`arrow`,range:12,metal:!1}},ammunition:{arrow:{name:`arrow`,damage:`1d6`,bundle:[5,15],kind:`pierce`,breaksOnFumble:!0},shot:{name:`sling stone`,damage:`1d3`,bundle:[5,15],kind:`crush`,alsoFires:[`glass`,`gem`,`rock`]}},rock:{name:`rock`,damage:`1d3`,kind:`crush`},signatures:{about:`Each weapon's signature move (Steve, 21 Dec), so weapons feel different. Its chance in percent is base + perSkill x the weapon family's skill total, at most most. Each shows its word on the map and trains the family's skill. parry turns a monster's melee blow aside. cleave carries a strong hit (margin at least margin) into a second monster beside the prospector, for share of the damage plus sharePerSkill x skill. stagger knocks the monster back a square, or stuns it a turn with no room. firstStrike is a free jab at a monster that steps next to the prospector. trip stuns the monster for a turn. quick is a free second stab after a hit.`,parry:{word:`PARRY`,base:8,perSkill:.3,most:35,line:`Parries: it may turn a blow aside, more often as your skill grows.`},cleave:{word:`CLEAVE`,base:30,perSkill:.4,most:70,margin:20,share:.5,sharePerSkill:.004,line:`Cleaves: a strong hit carries on into a second foe beside you.`},stagger:{word:`STAGGER`,base:12,perSkill:.3,most:40,line:`Staggers: a hit may knock a monster back, or stun it with no room.`},firstStrike:{word:`FIRST STRIKE`,base:25,perSkill:.4,most:65,line:`Strikes first: a free jab at anything that steps next to you.`},trip:{word:`TRIP`,base:12,perSkill:.3,most:40,line:`Trips: a hit may knock a monster off its feet for a turn.`},quick:{word:`QUICK`,base:15,perSkill:.3,most:45,line:`Quick: a hit may bring a free second stab.`}}},D=ut,mt=f,O=ft,k=pt,A=lt,j=dt,ht=O.stats.names,gt=Object.keys(O.skills.start);function M(e){return k.weapons[e]}Object.keys(k.weapons),Object.keys(A.armour),Object.keys(A.shields);var _t=Object.keys(j.potions),vt=Object.keys(j.scrolls),yt=Object.keys(j.wands),bt=Object.keys(j.rings),xt=Object.keys(j.gems);function St(e){return(e-10)*O.stats.bonusPerPoint}var Ct=new Set([`potion`,`scroll`,`wand`,`ring`].flatMap(e=>Object.entries(j[`${e}s`]).filter(([,e])=>e.knownFromStart===!0).map(([t])=>`${e}:${t}`)));function wt(e){return e.kind===`weapon`||e.kind===`armour`||e.kind===`shield`||e.kind===`ring`?e.cursed:!1}function Tt(e,t){return e.kind!==t.kind||e.type!==t.type?!1:[`potion`,`scroll`,`gem`,`glass`,`rock`,`ammo`].includes(e.kind)}var Et=class{potion;scroll;wand;ring;constructor(e){this.potion=Dt(e,_t,j.potionLooks),this.scroll=Dt(e,vt,j.scrollLabels),this.wand=Dt(e,yt,j.wandLooks),this.ring=Dt(e,bt,j.ringLooks)}};function Dt(e,t,n){let r=ge(e,n);if(r.length<t.length)throw Error(`Not enough appearances for every type`);return Object.fromEntries(t.map((e,t)=>[e,r[t]]))}var Ot=class e{#e;#t;constructor(e,t={next:1}){this.#t=e,this.#e=t}withRandom(t){return new e(t,this.#e)}uid(){return this.#e.next++}resume(e){this.#e.next=Math.max(this.#e.next,e)}get nextUid(){return this.#e.next}weapon(e,t,n){let r=M(e),i=n?.enchantment??this.#r(k.foundEnchantment);return{uid:this.uid(),kind:`weapon`,type:e,count:1,quality:n?.quality??this.#n(t),enchantment:i,sharpness:r.sharpness,balance:r.balance,known:n?.known??!1,cursed:i<0}}armour(e,t){let n=t?.enchantment??this.#r(A.foundEnchantment);return{uid:this.uid(),kind:`armour`,type:e,count:1,enchantment:n,known:t?.known??!1,cursed:n<0}}shield(e,t){let n=t?.enchantment??this.#r(A.foundEnchantment);return{uid:this.uid(),kind:`shield`,type:e,count:1,enchantment:n,known:t?.known??!1,cursed:n<0}}potion(e,t=1){return{uid:this.uid(),kind:`potion`,type:e,count:t}}scroll(e,t=1){return{uid:this.uid(),kind:`scroll`,type:e,count:t}}wand(e){let t=me(this.#t,j.wands[e].charges);return{uid:this.uid(),kind:`wand`,type:e,count:1,charges:t,recharged:0,wrested:!1}}ring(e){let t=j.rings[e],n=C(this.#t,t.cursedChance),r=0;return n&&t.cursedRange?r=me(this.#t,t.cursedRange):t.range&&(r=me(this.#t,t.range)),{uid:this.uid(),kind:`ring`,type:e,count:1,amount:r,cursed:n}}gem(e,t=1){return{uid:this.uid(),kind:`gem`,type:e,count:t}}glass(e,t=1){return{uid:this.uid(),kind:`glass`,type:e,count:t}}rock(e=1){return{uid:this.uid(),kind:`rock`,type:`rock`,count:e}}touchstone(){return{uid:this.uid(),kind:`touchstone`,type:`touchstone`,count:1}}amulet(){return{uid:this.uid(),kind:`amulet`,type:`amulet`,count:1}}ammo(e,t){let n=k.ammunition[e].bundle;return{uid:this.uid(),kind:`ammo`,type:e,count:t??me(this.#t,n)}}randomPotion(e){return this.potion(At(this.#t,j.potions,e))}randomScroll(e){return this.scroll(At(this.#t,j.scrolls,e))}randomWand(e){return this.wand(At(this.#t,j.wands,e))}randomRing(e){return this.ring(At(this.#t,j.rings,e))}randomWeapon(e){return this.weapon(At(this.#t,k.weapons,e),e)}randomArmourOrShield(e){return C(this.#t,A.shareOfShields)?this.shield(At(this.#t,A.shields,e)):this.armour(At(this.#t,A.armour,e))}randomStone(e){let t=jt(this.#t,e),n=_e(j.glassShare,e);return C(this.#t,n)?this.glass(j.gems[t].colour):this.gem(t)}#n(e){let t=k.qualityByDepth.find(t=>e<=t.upTo)??k.qualityByDepth[k.qualityByDepth.length-1];return he(this.#t,[[`crude`,t.crude],[`plain`,t.plain],[`fine`,t.fine],[`masterwork`,t.masterwork]])}#r(e){let t=he(this.#t,[[`zero`,e.zero],[`plus`,e.plus],[`minus`,e.minus]]);return t===`zero`?0:me(this.#t,t===`plus`?e.plusRange:e.minusRange)}};function kt(e,t){return Object.values(e).some(e=>e.firstFound<=t)}function At(e,t,n){return he(e,Object.entries(t).filter(([,e])=>e.firstFound<=n).map(([e,t])=>[e,t.howCommon]))}function jt(e,t){let n=xt.filter(e=>j.gems[e].firstFound<=t);return n[e.int(0,n.length-1)]}var Mt=new Set([`floor`,`corridor`,`door`,`stairsUp`,`stairsDown`,`portal`,`altar`]),Nt=f.digging,Pt=f.lightSpill.squares,Ft=new Set([`rock`,`wall`,`secretDoor`,`ironDoor`,`lever`]);function It(e){return Mt.has(e)}function Lt(e){return Ft.has(e)}var Rt={" ":`rock`,"-":`wall`,"|":`wall`,".":`floor`,",":`floor`,"#":`corridor`,"+":`door`,S:`secretDoor`,"<":`stairsUp`,">":`stairsDown`,"{":`well`,0:`obelisk`,":":`chasm`,"=":`ironDoor`,O:`portal`,_:`altar`},zt=class e{depth;width;height;#e;#t;#n;items=new Map;traps=new Map;wells=new Map;obelisks=new Map;monsters=[];seen=new Set;arrival;stairsLead=new Map;stairsBack=new Map;webs=new Set;digs=new Map;undiggable=new Set;noDigging=!1;#r=null;#i=null;noDiggingDown=!1;detectedStones=new Set;oil=new Map;fire=new Map;closedDoors=new Map;brokenDoors=new Set;gates=new Map;levers=new Map;scenery=new Map;constructor(e,t,n,r,i,a,o){if(r.length!==t*n||i.length!==r.length||a.length!==r.length)throw Error(`A level needs one square, light and room for every square`);this.depth=e,this.width=t,this.height=n,this.#e=r,this.#t=i,this.#n=a,this.arrival=o,r.forEach((e,n)=>{let r=b({x:n%t,y:Math.floor(n/t)});e===`well`&&this.wells.set(r,{drinks:0}),e===`obelisk`&&this.obelisks.set(r,{read:!1})})}static parse(t,n,r){let i=n.length,a=Math.max(0,...n.map(e=>e.length)),o=[],s=[],c=[],l=null,u=null;for(let e=0;e<i;e++)for(let t=0;t<a;t++){let r=n[e]?.[t]??` `,i=Rt[r];if(!i)throw Error(`Unknown map letter "${r}"`);o.push(i),s.push(r===`.`),c.push(r===`.`||r===`,`),i===`stairsUp`&&(l={x:t,y:e}),!u&&i===`floor`&&(u={x:t,y:e})}let d=Array(o.length).fill(-1),f=0;for(let e=0;e<o.length;e++){if(!c[e]||d[e]!==-1)continue;let t=[e];for(d[e]=f;t.length>0;){let e=t.pop(),n=e%a,r=Math.floor(e/a);for(let[e,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let s=n+e,l=r+o;if(s<0||l<0||s>=a||l>=i)continue;let u=l*a+s;c[u]&&d[u]===-1&&(d[u]=f,t.push(u))}}f++}for(let e=0;e<o.length;e++){if(s[e]||o[e]===`corridor`||o[e]===`rock`)continue;let t=e%a,r=Math.floor(e/a);for(let l=-1;l<=1&&!s[e];l++)for(let u=-1;u<=1;u++){let f=t+u,p=r+l;if(f<0||p<0||f>=a||p>=i)continue;let m=p*a+f;if(c[m]&&n[p]?.[f]===`.`){s[e]=!0,d[e]===-1&&o[e]!==`wall`&&o[e]!==`door`&&(d[e]=d[m]);break}}}let p=new e(t,a,i,o,s,d,l??u??{x:0,y:0}),[m,h]=j.well.drinks;for(let e of p.wells.values())e.drinks=r?r.int(m,h):Math.round((m+h)/2);return p}inside(e){return e.x>=0&&e.y>=0&&e.x<this.width&&e.y<this.height}#a(e){return e.y*this.width+e.x}square(e){return this.inside(e)?this.#e[this.#a(e)]:`rock`}setSquare(e,t){this.inside(e)&&(this.#e[this.#a(e)]=t)}lit(e){return this.inside(e)&&this.#t[this.#a(e)]}setLit(e,t){this.inside(e)&&(this.#t[this.#a(e)]=t)}room(e){return this.inside(e)?this.#n[this.#a(e)]:-1}diggable(e){let t=this.square(e);return this.noDigging||this.undiggable.has(b(e))||!this.inside(e)||t!==`rock`&&t!==`wall`&&t!==`secretDoor`?!1:this.#o(e)<=Nt.slowWithin}spilled(e){if(!this.#i){let e=new Set,t=[];for(let e=0;e<this.height;e++)for(let n=0;n<this.width;n++){let r={x:n,y:e};this.lit(r)&&this.room(r)>=0&&It(this.square(r))&&t.push(r)}let n=new Set(t.map(b));for(let r=0;r<Pt&&t.length>0;r++){let r=[];for(let i of t)for(let[t,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o={x:i.x+t,y:i.y+a},s=b(o);!n.has(s)&&this.inside(o)&&It(this.square(o))&&!this.lit(o)&&(n.add(s),e.add(s),r.push(o))}t=r}this.#i=e}return this.#i.has(b(e))}digTimes(e){return this.#o(e)<=Nt.normalWithin?1:Nt.slowTimes}#o(e){if(!this.#r){let e=this.width*this.height,t=new Int32Array(this.width*this.height).fill(e),n=[];for(let e=0;e<t.length;e++)(It(this.#e[e])||this.#e[e]===`portcullis`||this.#e[e]===`chasm`)&&(t[e]=0,n.push(e));for(let e=0;e<n.length;e++){let r=n[e],i=r%this.width,a=(r-i)/this.width;for(let e=-1;e<=1;e++)for(let o=-1;o<=1;o++){let s=i+o,c=a+e;if(s<0||c<0||s>=this.width||c>=this.height)continue;let l=c*this.width+s;t[l]>t[r]+1&&(t[l]=t[r]+1,n.push(l))}}this.#r=t}return this.#r[e.y*this.width+e.x]??1/0}walkable(e){let t=this.square(e);return t===`portcullis`?this.gates.get(b(e))?.open??!1:t===`door`&&this.closedDoors.has(b(e))?!1:It(t)}opaque(e){return this.closedDoors.has(b(e))?!0:Lt(this.square(e))}doorState(e){if(this.square(e)!==`door`)return null;let t=this.closedDoors.get(b(e));return t===void 0?`open`:t>0?`jammed`:`closed`}monsterAt(e){return this.monsters.find(t=>t.alive&&t.pos.x===e.x&&t.pos.y===e.y)}itemsAt(e){return this.items.get(b(e))??[]}addItem(e,t){let n=b(e),r=this.items.get(n)??[];r.push(t),this.items.set(n,r)}removeItem(e,t){let n=b(e),r=(this.items.get(n)??[]).filter(e=>e!==t);r.length===0?this.items.delete(n):this.items.set(n,r)}every(e){let t=[];for(let n=0;n<this.height;n++)for(let r=0;r<this.width;r++){let i={x:r,y:n};e(this.square(i),i)&&t.push(i)}return t}};function Bt(){return{asleep:0,paralysed:0,stunned:0,confused:0,blind:0,hallucinating:0,fleeing:0,levitating:0,heldBy:null,swallowedBy:null,inPit:0,bleeds:[]}}function Vt(e){let t=e.conditions;return Ht(e)||(e.downed??0)>0||(e.distracted??0)>0||t.inPit>0||t.fleeing>0}function Ht(e){let t=e.conditions;return t.asleep>0||t.paralysed>0||t.stunned>0||t.heldBy!==null}function Ut(e){let t=e.conditions;return t.asleep===0&&t.paralysed===0&&t.stunned===0}function N(e){return Math.max(0,Math.ceil(e-1e-9))}function Wt(e){let t=p.tells;return t.toughness.includes(e.def.toughness)||t.damage.includes(e.def.damage)}function Gt(e){let t=p.greedy;return t.letters.includes(e.def.letter)||e.def.specials.some(e=>t.specials.includes(e))||t.behaviours.includes(e.def.behaviour)}function P(e,t){return e.def.specials.includes(t)}var F=p.rules,Kt=new Set(p.placement.notInStage0),qt=Object.entries(rt).filter(([e])=>!Kt.has(e));function Jt(e,t,n,r,i,a){let o=rt[n];if(!o)throw Error(`No monster called ${n}`);let s=st(o,r),c=o.specials.some(e=>e===`drops from ceiling`||e===`poses as floor`||e===`poses as item`||e===`swallows`),l={id:`monster-${t}`,kind:n,def:o,stats:s,pos:{...i},health:s.health,maxHealth:s.health,speed:s.speed,baseSpeed:s.speed,actionPoints:0,conditions:Bt(),alive:!0,noticed:!1,hostile:!o.specials.includes(`neutral`)&&o.behaviour!==`friendly`,group:a,home:{...i},carried:[],throws:o.specials.includes(`throws`)||o.behaviour===`thrower`?S(e,p.rules.throws):0,timers:{},downed:0,summoned:0,hidden:c,scattering:0,provoked:!1,lastSeen:null,lore:null,ambush:o.specials.includes(`drops from ceiling`),digging:null};return(P(l,`fire breath`)||P(l,`cold breath`)||P(l,`lightning breath`))&&(l.timers.breath=S(e,D.breath.every)),P(l,`webs`)&&(l.timers.web=p.rules.webs.every),P(l,`summons`)&&(l.timers.summon=p.rules.summons.every),P(l,`heals others`)&&(l.timers.heal=p.rules.healsOthers.every),P(l,`spreads`)&&(l.timers.spread=p.rules.spreads.every),(P(l,`guardian`)||C(e,p.placement.asleepChance))&&(l.conditions.asleep=1/0),l}function Yt(e,t,n=0){let r=C(e,n)?t+e.int(1,3):t,i=qt.filter(([,e])=>!e.specials.includes(`guardian`)),a=i.filter(([,e])=>e.band[0]<=r&&r<=e.band[1]);if(a.length===0){let e=e=>r<e.band[0]?e.band[0]-r:r-e.band[1],t=Math.min(...i.map(([,t])=>e(t)));a=i.filter(([,n])=>e(n)===t)}return a[e.int(0,a.length-1)][0]}function Xt(e){return e.def.behaviour!==`trap`&&!P(e,`berserk`)&&!P(e,`guardian`)}function Zt(e,t){let n=e.stats.attackBase;return t&&(n+=p.rules.leadsBonus),P(e,`berserk`)&&(n+=p.rules.berserkPerQuarter*Math.floor((e.maxHealth-e.health)/e.maxHealth*4)),n}var Qt=f.special.mazeDepth,$t=f.special.templeDepth;function en(e){return e>=$t?$e:e===Qt?Be:ve}function tn(e,t){let n=en(e),r=n.variants.length>1?n.variants[t%n.variants.length]:n.variants[0],i=n.build(e,r,t,{dungeonSeed:t});if(n!==ve&&!i.features.some(e=>e.id===`obelisk`)&&!de(i,void 0,[i.start,...i.exit?[i.exit]:[]],f.keepFromStairsUp.obelisk)){let e=i.freeSquare([i.start],f.keepFromStairsUp.obelisk,[`floor`,`corridor`]);e&&i.feature(`obelisk`,e.x,e.y,!0)}return i}function nn(e,t,n){let r=sn(e,tn(e,t.int(0,0x7fffffff)),t,n);return e===$t&&(r.noDigging=!0),e===Qt&&(r.noDiggingDown=!0,r.noDigging=!0),e!==Qt&&e!==$t&&pn(r),fn(n,r,t),en(e).populated!==!1&&_n(n,r,t),r}var rn={rock:`rock`,wall:`wall`,pillar:`wall`,floor:`floor`,corridor:`corridor`,door:`door`,secretDoor:`secretDoor`,stairsUp:`stairsUp`,stairsDown:`stairsDown`,chasm:`chasm`,portcullis:`portcullis`},an={obelisk:`obelisk`,"health-well":`well`,altar:`altar`,"teleport-trap":`portal`,"iron-door-closed":`ironDoor`,"wall-lever-up":`lever`},on=new Set([`rock`,`wall`,`corridor`,`door`,`secretDoor`,`lever`,`ironDoor`,`portcullis`]);function sn(e,t,n,r){let i=t.width,a=[],o=[];for(let n of t.squares()){let t=rn[n.ground];if(!t)throw Error(`Level ${e}: the game has no square for ${n.ground}`);a.push(t),o.push(n.lit)}let s=new Map,c=[];for(let e of t.features){let t=e.y*i+e.x;e.id===`trap`?c.push({x:e.x,y:e.y}):an[e.id]?a[t]=an[e.id]:e.blocks&&(a[t]=`scenery`),e.id!==`trap`&&s.set(b(e),{id:e.id,turn:e.turn??0})}let l=ln(a,i,t.height),u=new zt(e,i,t.height,a,o,l,{...t.start});for(let[e,t]of s)u.scenery.set(e,t);let[d,f]=j.well.drinks;for(let e of u.wells.values())e.drinks=n.int(d,f);for(let t of c)u.traps.set(b(t),{kind:un(n,e),found:!1});for(let e of u.every(e=>e===`portcullis`))u.gates.set(b(e),{open:u.scenery.get(b(e))?.id!==`portcullis-closed`});cn(u);for(let i of t.items)u.addItem(i,dn(r,i.id,e,n));for(let e of t.monsters)r.spawn(e.id,e,r.newGroup(),!1,u,n);return u}function cn(e){let t=e.every(e=>e===`portcullis`),n=new Set;for(let r of e.every(e=>e===`lever`)){let i=t.map(e=>({g:e,d:Math.max(Math.abs(e.x-r.x),Math.abs(e.y-r.y))})).filter(e=>e.d<=2).sort((e,t)=>Number(n.has(b(e.g)))-Number(n.has(b(t.g)))||e.d-t.d)[0];if(!i)continue;let a=[i.g],o=new Set([b(i.g)]);for(let t=0;t<a.length;t++){let n=a[t];for(let t of[{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}]){let r={x:n.x+t.x,y:n.y+t.y};e.square(r)===`portcullis`&&!o.has(b(r))&&(o.add(b(r)),a.push(r))}}for(let e of a)n.add(b(e));e.levers.set(b(r),a.map(b))}}function ln(e,t,n){let r=Array(e.length).fill(-1),i=0;for(let a=0;a<e.length;a++){if(on.has(e[a])||r[a]!==-1)continue;let o=[a];for(r[a]=i;o.length>0;){let a=o.pop(),s=a%t,c=Math.floor(a/t);for(let[a,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=s+a,d=c+l;if(u<0||d<0||u>=t||d>=n)continue;let f=d*t+u;!on.has(e[f])&&r[f]===-1&&(r[f]=i,o.push(f))}}i++}return r}function un(e,t){let n=Object.entries(j.traps).filter(([,e])=>e.firstFound<=t),r=n.reduce((e,[,t])=>e+t.howCommon,0),i=e.next()*r;for(let[e,t]of n)if(i-=t.howCommon,i<0)return e;return n[0][0]}function dn(e,t,n,r){let i=e.factory.withRandom(r);if(t===`amulet-of-yoblled`)return i.amulet();if(t===`hero-spear`)return{...i.weapon(`spear`,n,{quality:`fine`,enchantment:0}),baneOf:`minotaur`};if(t===`loose-item`){let e=f.deadEnds.hiddenItems,t=e[r.int(0,e.length-1)];return t===`potion`?i.randomPotion(n):t===`scroll`?i.randomScroll(n):i.randomStone(n)}throw Error(`Level ${n}: no item called ${t}`)}function fn(e,t,n){let r=e.levels.get(t.depth-1);if(!r)return;let i=r.every(e=>e===`stairsDown`),a=hn(t,t.arrival),o=new Set([b(t.arrival)]),s=f.stairsLanding.value,c=e=>e===`floor`||t.depth===Qt&&e===`corridor`;i[0]&&t.stairsBack.set(b(t.arrival),i[0]);for(let e of i.slice(1)){let i=t.every((e,n)=>c(e)&&!o.has(b(n))&&!t.traps.has(b(n))&&(a.get(b(n))??0)>=s);if(i.length===0)continue;let l=i[n.int(0,i.length-1)];o.add(b(l)),r.stairsLead.set(b(e),l),t.setSquare(l,`stairsUp`),t.stairsBack.set(b(l),e)}}function pn(e){let t=e.width,n=e=>e.y*t+e.x;for(let r of e.every(e=>e===`stairsDown`)){let i=new Map([[n(e.arrival),0]]),a=new Map,o=[e.arrival];for(;o.length>0;){let t=o.shift(),s=i.get(n(t));if(t.x===r.x&&t.y===r.y)break;for(let[r,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let l={x:t.x+r,y:t.y+c};if(!e.inside(l))continue;let u=e.square(l)===`secretDoor`?1:e.walkable(l)?0:-1;if(u<0)continue;let d=s+u;d>=(i.get(n(l))??1/0)||(i.set(n(l),d),a.set(n(l),n(t)),u===0?o.unshift(l):o.push(l))}}if(i.has(n(r))&&i.get(n(r))!==0)for(let i=n(r);i!==n(e.arrival);i=a.get(i)){let n={x:i%t,y:Math.floor(i/t)};e.square(n)===`secretDoor`&&e.setSquare(n,`door`)}}}var mn=new Set([`door`,`secretDoor`]);function hn(e,t){let n=new Map([[b(t),0]]),r=[t];for(let t=0;t<r.length;t++){let i=r[t],a=n.get(b(i));for(let t=-1;t<=1;t++)for(let o=-1;o<=1;o++){let s={x:i.x+o,y:i.y+t},c=b(s);if(o===0&&t===0||n.has(c))continue;let l=e.square(s);o!==0&&t!==0&&(mn.has(l)||mn.has(e.square(i)))||!e.walkable(s)&&l!==`portcullis`&&l!==`secretDoor`&&l!==`ironDoor`||(n.set(c,a+1),r.push(s))}}return n}function gn(e,t,n){return e.every((r,i)=>(r===`floor`||r===`corridor`)&&(t.get(b(i))??-1)>=n&&!e.monsterAt(i)&&!e.traps.has(b(i)))}function _n(e,t,n){let r=t.depth,i=r===Qt?f.maze.as:r,a=hn(t,t.arrival),o=p.placement,s=o.safeDistance;if(r===Qt){let r=gn(t,a,o.minotaurAway),i=r[n.int(0,r.length-1)];i&&e.spawn(`minotaur`,i,e.newGroup(),!0,t,n)}let c=Math.round(_e(f.monsterGroups,i));for(let i=0;i<c;i++){let i=Yt(n,r,o.deeperGroupChance);for(let e=0;i===`minotaur`&&e<20;e++)i=Yt(n,r,o.deeperGroupChance);i!==`minotaur`&&yn(e,t,n,i,a,s)}let l=n.int(o.neutralGroups[0],o.neutralGroups[1]);for(let i=0;i<l;i++){let i=bn(n,r);i&&yn(e,t,n,i,a,s)}let u=j.perLevel,d=e=>{let t=Math.round(_e({1:u[1][e][0],9:u[9][e][0],18:u[18][e][0]},i)),r=Math.round(_e({1:u[1][e][1],9:u[9][e][1],18:u[18][e][1]},i));return n.int(t,r)},m=e=>C(n,_e({1:u[1][e],9:u[9][e],18:u[18][e]},i)),h=e.factory.withRandom(n),g=[];for(let e=d(`potions`);e>0&&kt(j.potions,r);e--)g.push(h.randomPotion(r));for(let e=d(`scrolls`);e>0&&kt(j.scrolls,r);e--)g.push(h.randomScroll(r));m(`wand`)&&kt(j.wands,r)&&g.push(h.randomWand(r)),m(`ring`)&&kt(j.rings,r)&&g.push(h.randomRing(r));for(let e=d(`weapons`);e>0&&kt(k.weapons,r);e--)g.push(h.randomWeapon(r));m(`armourOrShield`)&&kt(A.armour,r)&&kt(A.shields,r)&&g.push(h.randomArmourOrShield(r)),m(`ammunition`)&&g.push(h.ammo(C(n,f.ammunition.arrowShare)?`arrow`:`shot`));for(let e=d(`stones`);e>0;e--)g.push(h.randomStone(r));let _=d(`rocks`);_>0&&g.push(h.rock(_)),r>=j.touchstoneFrom&&C(n,j.touchstoneChance)&&g.push(h.touchstone());let v=gn(t,a,1).filter(e=>r===Qt||t.square(e)===`floor`);for(let e of g){let r=v[n.int(0,v.length-1)];r&&t.addItem(r,e)}vn(t,h,n,v)}function vn(e,t,n,r){let i=f.sureWeapon;if(!i.depths.includes(e.depth))return;let a=t.randomWeapon(e.depth);for(let n=0;M(a.type).digs&&n<20;n++)a=t.randomWeapon(e.depth);if(M(a.type).digs)return;let o=Object.keys(k.quality);o.indexOf(a.quality)<o.indexOf(i.leastQuality)&&(a.quality=i.leastQuality),a.enchantment<i.leastEnchantment&&(a.enchantment=i.leastEnchantment),a.cursed=!1;let s=e.room(e.arrival),c=r.filter(t=>s<0||e.room(t)!==s),l=c.length>0?c:r,u=l[n.int(0,l.length-1)];u&&e.addItem(u,a)}function yn(e,t,n,r,i,a){let o=rt[r];if(!o)return;let[s,c]=st(o,t.depth).pack,l=n.int(s,c),u=gn(t,i,a),d=u[n.int(0,u.length-1)];if(!d)return;let f=e.newGroup(),m=hn(t,d),h=gn(t,i,a).map(e=>({p:e,d:m.get(b(e))??1/0})).filter(e=>e.d<=p.placement.groupSpread).sort((e,t)=>e.d-t.d);for(let{p:i}of h.slice(0,l))e.spawn(r,i,f,!1,t,n)}function bn(e,t){let n=qt.filter(([,e])=>(e.specials.includes(`neutral`)||e.behaviour===`friendly`)&&!e.specials.includes(`guardian`));if(n.length===0)return null;let r=e=>t<e[0]?e[0]-t:t>e[1]?t-e[1]:0,i=Math.min(...n.map(([,e])=>r(e.band))),a=n.filter(([,e])=>r(e.band)===i);return a[e.int(0,a.length-1)][0]}function xn(e,t,n,r){let i=new Set([`${e.x},${e.y}`]);for(let a of Sn)Cn({depth:1,start:-1,end:1},(t,n)=>a(e,t,n),t,n,i,r);return i}var Sn=[(e,t,n)=>({x:e.x+n,y:e.y-t}),(e,t,n)=>({x:e.x+t,y:e.y+n}),(e,t,n)=>({x:e.x+n,y:e.y+t}),(e,t,n)=>({x:e.x-t,y:e.y+n})];function Cn(e,t,n,r,i,a){if(e.depth>r)return;let o=null,s=En(e.depth*e.start),c=Dn(e.depth*e.end);for(let l=s;l<=c;l++){let s=t(e.depth,l),c=n(s);(c||Tn(e,l)||a?.(s))&&i.add(`${s.x},${s.y}`),o===!0&&!c&&(e.start=wn(e.depth,l)),o===!1&&c&&Cn({depth:e.depth+1,start:e.start,end:wn(e.depth,l)},t,n,r,i,a),o=c}o===!1&&Cn({depth:e.depth+1,start:e.start,end:e.end},t,n,r,i,a)}function wn(e,t){return(2*t-1)/(2*e)}function Tn(e,t){return t>=e.depth*e.start&&t<=e.depth*e.end}function En(e){return Math.floor(e+.5)}function Dn(e){return Math.ceil(e-.5)}function On(e){return Object.fromEntries(ht.map(t=>[t,S(e,O.stats.roll)]))}function kn(e,t=On(e)){let n=Object.fromEntries(gt.map(e=>{let[t,n]=O.skills.start[e];return[e,{base:t,learned:n,ticked:!1}]})),r=O.health.startBase+t.constitution;return{id:`prospector`,pos:{x:0,y:0},health:r,maxHealth:r,speed:O.speed,actionPoints:1,conditions:Bt(),stats:t,rolled:{...t},useGains:Object.fromEntries(ht.map(e=>[e,0])),boosts:[],skills:n,experience:0,level:1,bag:[],wielded:null,previousWielded:null,readied:null,armour:null,shield:null,rings:[null,null],strengthHits:0,dexterityHits:0,restsInARow:0,lastRestTurn:-1/0,regenCounter:0,nightSight:0,speedBoost:0,deepest:1,lanternDimmed:!1,stance:`steady`,stanceTurns:0,stanceChanged:!1,second:null,sureHit:!1,perfectGuard:null,quietTurns:0,facing:null}}function I(e,t){return t===null?void 0:e.bag.find(e=>e.uid===t)}function An(e){let t=I(e,e.wielded);return t?.kind===`weapon`?t:void 0}function jn(e){let t=I(e,e.armour);return t?.kind===`armour`?t:void 0}function Mn(e){let t=I(e,e.shield);return t?.kind===`shield`?t:void 0}function Nn(e){return e.rings.map(t=>I(e,t)).filter(e=>e?.kind===`ring`)}function L(e,t){let n=e.stats[t];for(let r of e.boosts)r.stat===t&&(n+=r.amount);for(let r of Nn(e))(r.type===`strength`||r.type===`dexterity`)&&r.type===t&&(n+=r.amount);return Math.max(O.stats.floor,n)}function R(e,t){let n=e.skills[t],r=n.base+n.learned;if(t===`intuition`)for(let t of Nn(e))t.type===`searching`&&(r+=j.rings.searching.amount);return r}function Pn(e){return O.bag.baseSlots+L(e,`strength`)}function Fn(e){return e.kind===`gem`||e.kind===`glass`}function In(e){let t=+!!e.bag.some(Fn);return e.bag.filter(e=>!Fn(e)).length+t}function Ln(e){return e<26?String.fromCharCode(97+e):e<52?String.fromCharCode(65+e-26):`#${e+1}`}var Rn={name:`bare hands`,family:`macesAndHammers`,hands:1,kind:`crush`,suits:`strength`,damage:`1d2`,weight:0,sharpness:0,balance:2,firstFound:99,howCommon:0,metal:!1};function zn(e){let t=I(e,e.readied);if(t&&t.kind===`weapon`&&M(t.type).fires)return{def:M(t.type),item:t};let n=z(e);return n.item&&n.def.fires?n:null}function z(e){let t=An(e);return t?{def:M(t.type),item:t}:{def:Rn,item:void 0}}function Bn(e,t){let n=t.family?e.skills[t.family]:{base:0,learned:0},r=k.strengthNeedBase+k.strengthNeedPerWeight*t.weight,i=Math.max(0,r-L(e,`strength`));return St(L(e,t.suits))+n.base+n.learned+k.balancePerPoint*(t.balance-k.balanceFrom)-i*k.strengthShortPenalty}function Vn(e,t,n){let r=n??t.def.family,i=r?e.skills[r]:{base:0,learned:0},a=t.item?.balance??t.def.balance,o=St(L(e,t.def.suits))+i.base+k.balancePerPoint*(a-k.balanceFrom),s=k.strengthNeedBase+k.strengthNeedPerWeight*t.def.weight-L(e,`strength`);s>0&&t.item&&(o-=s*k.strengthShortPenalty);let c=Mn(e);c&&(o-=A.shields[c.type].attackPenalty);let l=i.learned;return t.item&&(l+=k.quality[t.item.quality]+k.enchantmentPerPoint.attackLearned*t.item.enchantment),{base:o,learned:l}}function Hn(e){let t=O.defenceCore+St(L(e,`dexterity`)),n=jn(e);n&&(t+=A.armour[n.type].defence+A.enchantmentDefence*n.enchantment);let r=Mn(e);r&&(t+=A.shields[r.type].defence+A.enchantmentDefence*r.enchantment);let i=z(e);t+=i.def.defenceBonus??0;for(let n of Nn(e))n.type===`protection`&&(t+=n.amount);let a=i.def.family?Math.floor(e.skills[i.def.family].learned*O.defenceFromSkill):0;return r&&(a+=e.skills.shields.learned),{base:t,learned:a}}function Un(e){let t=jn(e);return t?A.armour[t.type].reduction:0}function Wn(e){return Math.max(0,L(e,`strength`)-10)*O.stats.strengthDamagePerPoint}function Gn(e){let t=Mn(e);return t?A.shields[t.type].block+R(e,`shields`)/A.shieldSkillBlockDivisor:0}function Kn(e){let t=jn(e);return t?A.armour[t.type].noise:1}function qn(e){return Math.min(O.stats.poisonResistMax,L(e,`constitution`)*O.stats.poisonResistPerConstitution)}function Jn(e){let t=O.experience.table;return e<=t.length?t[e-1]:t[t.length-1]+(e-t.length)*O.experience.stepAfterTable}function Yn(e){return e.lanternDimmed?O.lantern.dimmed:e.nightSight>0?O.lantern.nightSight:O.lantern.radius}function Xn(e){return e.speedBoost>0?j.potions.speed.speed:Zn(e)}function Zn(e){let t=jn(e);return t?A.armour[t.type].speed:A.unarmouredSpeed}function Qn(e){return e>1?`quick`:e<1?`slow`:`normal`}var $n=k.signatures;function er(e){let t=An(e.prospector);if(!t)return null;let n=M(t.type);return!n.signature||!n.family?null:{move:n.signature,name:n.name,family:n.family}}function tr(e,t,n){let r=$n[t],i=Math.min(r.most,r.base+r.perSkill*R(e.prospector,n));return C(e.random,i/100)}function nr(e,t){let n=er(e);return!n||n.move!==`parry`||!tr(e,`parry`,n.family)?!1:(e.emit({kind:`signature`,move:`parry`,who:`prospector`,weapon:n.name}),e.tick(n.family),!0)}function rr(e,t,n,r){let i=er(e);if(!i)return null;let a=e.prospector;switch(i.move){case`cleave`:{let o=$n.cleave;if(r<o.margin)return null;let s=e.level.monsters.find(e=>e!==t&&e.alive&&e.hostile&&y(e.pos,a.pos)===1);if(!s||!tr(e,`cleave`,i.family))return null;let c=Math.min(1,o.share+o.sharePerSkill*R(a,i.family));return e.emit({kind:`signature`,move:`cleave`,who:s.id,weapon:i.name}),e.tick(i.family),e.hurtMonster(s,w(Math.max(1,n*c)),`a cleaving ${i.name}`,!0),null}case`stagger`:{if(!t.alive||!tr(e,`stagger`,i.family))return null;e.emit({kind:`signature`,move:`stagger`,who:t.id,weapon:i.name}),e.tick(i.family);let n=g(t.pos,{x:Math.sign(t.pos.x-a.pos.x),y:Math.sign(t.pos.y-a.pos.y)});return e.level.walkable(n)&&!e.level.monsterAt(n)&&!e.isProspectorAt(n)?(t.pos=n,e.emit({kind:`knockedBack`,who:t.id,to:n})):(t.conditions.stunned=Math.max(t.conditions.stunned,1),e.emit({kind:`condition`,who:t.id,condition:`stunned`,turns:1,cause:`a stagger`})),null}case`trip`:return!t.alive||!tr(e,`trip`,i.family)||(e.emit({kind:`signature`,move:`trip`,who:t.id,weapon:i.name}),e.tick(i.family),t.conditions.stunned=Math.max(t.conditions.stunned,1),e.emit({kind:`condition`,who:t.id,condition:`stunned`,turns:1,cause:`a trip`})),null;case`quick`:return!t.alive||!tr(e,`quick`,i.family)?null:(e.emit({kind:`signature`,move:`quick`,who:t.id,weapon:i.name}),e.tick(i.family),`quick`);default:return null}}function ir(e,t){let n=er(e);return!n||n.move!==`firstStrike`||!t.hostile||!tr(e,`firstStrike`,n.family)?!1:(e.emit({kind:`signature`,move:`firstStrike`,who:t.id,weapon:n.name}),!0)}var B=D.stances,ar=[`guard`,`steady`,`attack`,`allOut`,`offBalance`];function or(e){return B[e.stance].attack}function sr(e){return e.stance===`attack`&&e.stanceTurns>=1?B.attackLater:B[e.stance].defence}function cr(e){if(e.stanceChanged&&e.second===null)return[];switch(e.stance){case`guard`:return[`steady`];case`steady`:return[`guard`,`attack`];case`attack`:return e.stanceTurns>=1?[`guard`,`steady`,`allOut`]:[`guard`,`allOut`];case`allOut`:return[`guard`,`steady`];case`offBalance`:return[]}}function V(e,t,n,r=null,i=e.prospector.stance){let a=e.prospector;a.stance=t,a.stanceTurns=0,e.emit({kind:`stance`,from:i,to:t,cause:n,effect:r})}function lr(e){let t=e.prospector;return e.level.monsters.filter(n=>n.alive&&n.hostile&&!n.hidden&&y(n.pos,t.pos)===1&&e.sees(n))}function ur(e){let t=e.prospector,n=lr(e);if(n.length===0)return null;if(t.facing){let e=g(t.pos,m[t.facing]),r=n.find(t=>t.pos.x===e.x&&t.pos.y===e.y);if(r)return r}return[...n].sort((e,t)=>e.health-t.health)[0]}function dr(e,t){return e.level.walkable(t)&&!e.level.monsterAt(t)&&!e.isProspectorAt(t)}function fr(e,t){let n=e.prospector;if(!cr(n).includes(t))return e.emit({kind:`blocked`,why:`stance`}),!1;let r=n.stance;n.stanceChanged=!0;let i=n.second===null?`chosen`:`secondAction`;if(r===`steady`&&t===`attack`){V(e,t,i,null,r);let n=pr(e);n&&e.emit({kind:`stanceEffect`,effect:n})}else if(r===`attack`&&t===`guard`){V(e,t,i,null);let n=gr(e);n&&e.emit({kind:`stanceEffect`,effect:n})}else if(r===`guard`&&t===`steady`){let r=e.level.monsters.some(e=>e.alive&&e.hostile&&y(e.pos,n.pos)<=2);r&&(n.sureHit=!0),V(e,t,i,r?`recover`:null)}else V(e,t,i,null);return!0}function pr(e){let t=e.prospector;t.stance=`attack`;let n=ur(e);if(n){let r=ee(t.pos,n.pos);if(Vt(n))return H(e,n,{...Mr(e,n),forceCritical:`severe`}),`finishingBlow`;let i=g(n.pos,m[r]),a=e.level.monsterAt(i);return a&&a.hostile?(hr(e,[a,n],r),`push`):(mr(e,n),`heavyBlow`)}if((z(t).def.reach??1)>=2)for(let n of h){let r=g(t.pos,m[n]),i=g(r,m[n]),a=e.level.monsterAt(i);if(a&&a.hostile&&e.sees(a)&&e.level.walkable(r)&&!e.level.monsterAt(r))return t.facing=n,H(e,a,Mr(e,a)),`jab`}return null}function mr(e,t){let n=e.prospector,r=t.health;H(e,t,Mr(e,t));let i=t.health<r||!t.alive,a=z(n).def;if(a.family===`axes`)for(let n of lr(e))n!==t&&H(e,n,Mr(e,n));else if(i&&t.alive){if(a.family===`macesAndHammers`)t.conditions.stunned=Math.max(t.conditions.stunned,B.maceStun),e.emit({kind:`condition`,who:t.id,condition:`stunned`,turns:B.maceStun,cause:`a heavy blow`});else if(a.family===`blades`){let[n,r]=B.bladeBleed;t.conditions.bleeds.push({amount:1,turns:n+e.random.int(0,r-n),byProspector:!0}),e.emit({kind:`condition`,who:t.id,condition:`bleeding`,turns:r,cause:`a heavy blow`})}else An(n)?.type===`staff`&&(t.downed=Math.max(t.downed,B.staffDown),e.emit({kind:`condition`,who:t.id,condition:`stunned`,turns:B.staffDown,cause:`a sweep of the staff`}))}}function hr(e,t,n){let r=dr(e,g(t[0].pos,m[n]));for(let i of t){r&&(i.pos=g(i.pos,m[n]),e.emit({kind:`knockedBack`,who:i.id,to:{...i.pos}}));let t=r?B.pushStun:B.pushBlockedStun;i.conditions.stunned=Math.max(i.conditions.stunned,t),e.emit({kind:`condition`,who:i.id,condition:`stunned`,turns:t,cause:`a push`})}}function gr(e){let t=e.prospector,n=ur(e);if(!n)return null;if(n.windingUp)return t.perfectGuard=n.id,`perfectGuard`;let r=ee(n.pos,t.pos),i=g(t.pos,m[r]);return dr(e,i)&&e.level.doorState(i)!==`closed`?(H(e,n,Mr(e,n)),e.ending||(e.emit({kind:`moved`,who:`prospector`,from:{...t.pos},to:{...i}}),t.pos={...i}),`stepBack`):`brace`}function _r(e,t){if(e.second!==null)return null;let n=t.kind;if(e.stance===`allOut`)return n===`rest`||n===`wait`?null:`allOut`;let r=n===`throw`||n===`fire`||n===`drink`||n===`read`||n===`zap`||n===`wield`;return e.stance===`attack`?r?`attack`:null:e.stance===`guard`&&(n===`throw`||n===`fire`)?`guard`:null}function vr(e,t){let n=e.prospector;t===`allOut`&&n.stance===`allOut`?V(e,`offBalance`,`spent`):t===`attack`&&n.stance===`attack`&&V(e,`guard`,`secondAction`)}function yr(e){return e.stance===`guard`}function br(e){let t=e.prospector;if(t.stanceChanged=!1,t.stanceTurns++,t.quietTurns=e.level.monsters.some(t=>t.alive&&t.hostile&&e.sees(t))?0:t.quietTurns+1,(t.conditions.stunned>0||t.conditions.paralysed>0||t.conditions.asleep>0)&&t.stance!==`steady`)V(e,`steady`,`stunned`);else{switch(t.stance){case`attack`:t.stanceTurns>=B.attackHold&&V(e,`guard`,`tired`);break;case`allOut`:if(t.stanceTurns>=B.allOutHold){let t=ur(e);t&&H(e,t,Mr(e,t)),e.ending||V(e,`offBalance`,`spent`)}break;case`offBalance`:t.stanceTurns>=2&&V(e,`steady`,`recovered`)}t.quietTurns>=B.calmAfter&&(t.stance===`guard`||t.stance===`attack`||t.stance===`allOut`)&&V(e,`steady`,`calm`)}}function xr(e){let t=e.prospector;(t.stance===`attack`||t.stance===`allOut`)&&(t.second=null,V(e,`guard`,`thrownBack`))}function Sr(e,t,n){let r=e.prospector;return r.perfectGuard===t.id&&(r.perfectGuard=null,e.emit({kind:`perfectGuard`,who:t.id}),e.hurtMonster(t,Math.max(1,n()),`its own blow turned back`,!0),t.alive&&(t.conditions.stunned=Math.max(t.conditions.stunned,1),e.emit({kind:`condition`,who:t.id,condition:`stunned`,turns:1,cause:`a perfect guard`})),!0)}function Cr(e){return(100+D.learnedMultiplier*e)/100}function wr(e){let t=[e.int(1,100)];for(;t[t.length-1]>=D.openEndedMin;)t.push(e.int(1,100));return{dice:t,sum:t.reduce((e,t)=>e+t,0)}}function Tr(e,t,n=!1){let r=Cr(t.learned);if(n)return{dice:[],d100:0,scale:r,total:t.base,fumble:!1,openEnded:!1};let{dice:i,sum:a}=wr(e),o=i[0]<=D.fumbleMax;return{dice:i,d100:a,scale:r,total:w(t.base+a*r),fumble:o,openEnded:i.length>1}}function Er(e,t=D.criticals[0].margin){let n=null;for(let r of D.criticals)e>=(r.level===`light`?t:r.margin)&&(n=r.level);return n}function Dr(e){return e?D.criticals.find(t=>t.level===e).multiplier:1}function Or(e,t,n,r={}){let i=Tr(e,t),a=Tr(e,n,r.helpless===!0);a.fumble&&(a={...a,total:n.base}),r.attackTimes!==void 0&&r.attackTimes!==1&&(i={...i,total:w(i.total*r.attackTimes)}),r.defenceTimes!==void 0&&r.defenceTimes!==1&&(a={...a,total:w(a.total*r.defenceTimes)});let o=w(i.total-a.total),s=!i.fumble&&o>0,c=i.fumble&&i.dice[0]===D.fumbleSelfDamageOn&&r.melee===!0,l=s?Er(o,r.criticalFrom):null;return{attack:i,defence:a,hit:s,margin:o,selfHit:c,critical:l}}function kr(e,t){return D.effects[e][t]}function Ar(e,t,n,r=0){let i=e*t-n*(1-r);return w(Math.max(1,i))}function jr(e){return/^the /i.test(e)?e:/^[aeiou]/i.test(e)?`an ${e}`:`a ${e}`}function Mr(e,t){let n=e.prospector,r=z(n),i=Vn(n,r),a=!t.noticed&&!P(t,`never surprised`),o=a?r.def.unseenBonus??D.unseenAttackBonus:0,s=r.item?.sharpness??r.def.sharpness,c=r.item?.enchantment??0;return{with:r.def.name,attack:{base:i.base+o,learned:i.learned},damage:()=>S(e.random,r.def.damage??`1d2`)+Wn(n)+k.enchantmentPerPoint.damage*c+Math.max(0,s-k.sharpnessDamageFrom),kind:r.def.kind,melee:!0,ranged:!1,unseen:a,criticalFrom:r.def.criticalFrom,sharpness:s,weight:r.def.weight,lightStuns:r.def.lightStuns,hardKnocksBack:r.def.hardKnocksBack}}function Nr(e){let t=D.unaware,n=R(e,`sneaking`),r=[`light`,`hard`,`severe`],i=n>=t.severeFrom?2:+(n>=t.hardFrom);return An(e)?.type===`dagger`&&(i+=t.daggerSteps),r[Math.min(2,i)]}function H(e,t,n,r,i=!1){let a=e.prospector,o=a.conditions.swallowedBy===t.id,s=Or(e.random,n.attack,{base:t.stats.defenceBase,learned:t.stats.defenceLearned},{helpless:Ht(t)||t.downed>0||o||n.defenceBaseOnly===!0,melee:n.melee,criticalFrom:n.criticalFrom,attackTimes:or(a)});n.forceCritical?s={...s,hit:!0,selfHit:!1,critical:n.forceCritical}:a.sureHit&&n.melee&&!s.hit&&(s={...s,hit:!0,selfHit:!1}),n.melee&&(a.sureHit=!1),n.noCritical||n.forceCritical||!n.melee&&r?.kind!==`weapon`||o||!Vt(t)||(s={...s,hit:!0,selfHit:!1,critical:Nr(a)},e.emit({kind:`unaware`,who:t.id}));let c=n.noCritical?null:s.critical;if(e.emit({kind:`attacked`,attacker:`prospector`,defender:t.id,with:n.with,exchange:{...s,critical:c},unseen:n.unseen===!0,ranged:n.ranged,from:{...a.pos},to:{...t.pos},blow:n.kind}),e.fightAt(a.pos),Rr(e,t),s.selfHit&&(e.hurtProspector(w(n.damage()/2),`their own blow`,null),e.ending)||!s.hit)return s;let l=c?kr(n.kind,c):{},u=n.damage(),d=n.melee?An(a):r?.kind===`weapon`?r:void 0;d?.baneOf===t.kind&&(u*=2);let f=Ar(u,Dr(c),0,0),p=d?Ir(d):!1;e.hurtMonster(t,f,`${n.with}`,!0),t.alive&&c&&qr(e,a,t,n,c,l);let m=z(a);return n.melee?(m.def.family&&e.tick(m.def.family),m.def.suits===`strength`?a.strengthHits++:a.dexterityHits++):a.dexterityHits++,n.melee&&Pr(e,t,p),t.alive&&zr(e,t),n.melee&&!i&&!e.ending&&rr(e,t,f,s.margin)===`quick`&&t.alive&&H(e,t,n,void 0,!0),s}function Pr(e,t,n){let r=e.prospector;if(P(t,`paralysing gaze`)&&r.conditions.blind===0){let n=S(e.random,F.paralysingGaze);r.conditions.paralysed=Math.max(r.conditions.paralysed,n),e.emit({kind:`condition`,who:`prospector`,condition:`paralysed`,turns:n,cause:`the gaze of ${jr(t.def.name)}`})}P(t,`stinging touch`)&&e.hurtProspector(S(e.random,F.stingingTouch),`touching ${jr(t.def.name)}`,t.kind);let i=An(r);if(P(t,`corrodes weapons`)&&i&&n&&C(e.random,F.corrodeChance)&&Fr(e,i,`corroded`),P(t,`splits`)&&n&&t.alive&&t.health>=2){let n=e.freeNeighbour(t.pos);if(n){t.health=w(t.health/2);let i=e.spawn(t.kind,n,t.group,!0);i.health=t.health,i.noticed=!0,i.lastSeen={...r.pos},e.emit({kind:`appeared`,who:i.id,at:n,why:`split`})}}}function Fr(e,t,n){if(t.kind!==`weapon`&&t.kind!==`armour`&&t.kind!==`shield`)return;let r=k.enchantmentRange[0];t.enchantment<=r||(t.enchantment--,e.emit({kind:`effect`,code:n,detail:e.name(t).shown,value:t.enchantment}))}function Ir(e){return e.kind===`weapon`?k.weapons[e.type].metal:e.kind===`armour`&&Lr(e.type)}function Lr(e){return A.armour[e].metal}function Rr(e,t){if(e.wake(t,`it was attacked`),t.noticed=!0,t.lastSeen={...e.prospector.pos},t.provoked=!0,t.hostile=!0,P(t,`warns kin`)||t.def.behaviour===`friendly`)for(let n of e.level.monsters)n!==t&&n.alive&&n.kind===t.kind&&Math.max(Math.abs(n.pos.x-t.pos.x),Math.abs(n.pos.y-t.pos.y))<=F.warnsKinRange&&(e.wake(n,`its kin was attacked`),n.hostile=!0,n.provoked=!0,n.noticed=!0,n.lastSeen={...e.prospector.pos})}function zr(e,t){if(t.health<=0)return;if(P(t,`teleports`)&&t.health<t.maxHealth*F.teleportBelow){let n=e.randomFreeSquare();n&&(t.pos=n,e.emit({kind:`teleported`,who:t.id,to:n}))}P(t,`scatters`)&&t.health<t.maxHealth*F.scatterBelow&&t.timers.scattered===void 0&&(t.scattering=F.scatterTurns,t.timers.scattered=1/0);let n=t.def.behaviour===`clever`?F.cleverRetreatBelow:F.fleeBelow;Xt(t)&&t.health<t.maxHealth*n&&t.conditions.fleeing===0&&(t.conditions.fleeing=1/0,e.emit({kind:`fled`,who:t.id}))}function Br(e,t){return e.level.monsters.some(e=>e!==t&&e.alive&&e.group===t.group&&P(e,`leads`))}function Vr(e,t){let n=t.stats.damage;return n.dice===0?0:S(e.random,`${n.dice}d${n.sides}`)+n.bonus}function Hr(e,t,n,r=!1){let i=t.ambush,a=(i?F.ambushBonus:0)+(r?p.tells.attackBonus:0);return t.ambush=!1,Ur(e,t,{with:n===`throw`?`a thrown missile`:t.def.name,attack:{base:Zt(t,Br(e,t))+a,learned:t.stats.attackLearned},damage:()=>Vr(e,t)*(r?p.tells.heavyTimes:1),kind:t.def.kind,melee:n===`melee`,ranged:n===`throw`,unseen:i})}function Ur(e,t,n){let r=e.prospector;if(n.melee&&Sr(e,t,n.damage))return{attack:{dice:[],d100:0,scale:1,total:0,fumble:!1,openEnded:!1},defence:{dice:[],d100:0,scale:1,total:0,fumble:!1,openEnded:!1},hit:!1,margin:0,selfHit:!1,critical:null};let i=Hn(r),a=Or(e.random,n.attack,i,{helpless:Ht(r)||n.defenceBaseOnly===!0,melee:n.melee,defenceTimes:sr(r)}),o=n.noCritical?null:a.critical;if(a.hit&&o&&xr(e),e.emit({kind:`attacked`,attacker:t.id,defender:`prospector`,with:n.with,exchange:{...a,critical:o},unseen:n.unseen===!0,ranged:n.ranged,from:{...t.pos},to:{...r.pos}}),e.fightAt(t.pos),a.selfHit&&e.hurtMonster(t,w(Math.max(1,n.damage())/2),`its own blow`,!1),!a.hit||!t.alive)return a;if(!n.unblockable){let t=Gn(r);if(t>0&&C(e.random,t/100))return e.emit({kind:`shieldBlocked`,who:`prospector`,chance:t}),e.tick(`shields`),a}if(n.melee&&nr(e,t))return a;let s=o?kr(n.kind,o):{},c=Math.max(0,n.damage()),l=Ar(c,Dr(o),Un(r),s.armourIgnored??0),u=Ar(c,Dr(o),0,0)-l;return e.hurtProspector(l,jr(t.def.name),t.kind,u),e.ending||(o&&qr(e,t,r,n,o,s),P(t,`drains health`)&&e.heal(t,l,`draining health`),n.melee&&Wr(e,t)),a}function Wr(e,t){let n=e.prospector,r=jr(t.def.name);if(P(t,`poison`)&&e.poison(`${r}'s poison`,t.kind),!e.ending&&(P(t,`fire touch`)&&e.hurtProspector(S(e.random,F.fireTouch),`${r}'s fiery touch`,t.kind),!e.ending)){if(P(t,`sleep bite`)&&!e.resists()){let t=S(e.random,F.sleepBite);n.conditions.asleep=Math.max(n.conditions.asleep,t),e.emit({kind:`condition`,who:`prospector`,condition:`asleep`,turns:t,cause:`${r}'s bite`})}if((P(t,`sticky`)||P(t,`grabs`))&&!n.conditions.heldBy&&(n.conditions.heldBy=t.id,e.emit({kind:`condition`,who:`prospector`,condition:`held`,turns:0,cause:r})),(P(t,`engulfs`)||P(t,`swallows`))&&!n.conditions.swallowedBy&&(n.conditions.swallowedBy=t.id,n.conditions.heldBy=null,n.pos={...t.pos},e.emit({kind:`condition`,who:`prospector`,condition:`swallowed`,turns:0,cause:r})),P(t,`drains memory`)){let r=e.level;for(let e of[...r.seen]){let[t,i]=e.split(`,`).map(Number);Math.max(Math.abs(t-n.pos.x),Math.abs(i-n.pos.y))<=F.drainMemoryRange&&r.seen.delete(e)}e.emit({kind:`effect`,code:`memoryDrained`,who:t.id})}if(P(t,`rusts metal`)&&C(e.random,F.rustChance)){let t=jn(n),r=An(n);t&&Lr(t.type)?Fr(e,t,`rusted`):!t&&r&&Ir(r)&&Fr(e,r,`rusted`)}if(P(t,`eats gems`)){let r=n.bag.filter(e=>e.kind===`gem`),i=r[e.random.int(0,r.length-1)];if(i){let n=e.name(i);Kr(e,i,1),e.emit({kind:`stolen`,by:t.id,item:n})}}(P(t,`steals gems`)||P(t,`steals items`))&&Gr(e,t)}}function Gr(e,t){let n=e.prospector,r=new Set([n.wielded,n.armour,n.shield,...n.rings]),i=P(t,`steals gems`)?n.bag.filter(e=>e.kind===`gem`||e.kind===`glass`):n.bag.filter(e=>!r.has(e.uid)),a=i[e.random.int(0,i.length-1)];if(!a)return;let o=e.name(a);n.bag.splice(n.bag.indexOf(a),1),t.carried.push(a),e.emit({kind:`stolen`,by:t.id,item:o}),a.kind===`amulet`&&(e.amuletTaken=!0);let s=e.randomFreeSquare();s&&(t.pos=s,e.emit({kind:`teleported`,who:t.id,to:s}))}function Kr(e,t,n){let r=e.prospector;t.count-=n,t.count<=0&&(r.bag.splice(r.bag.indexOf(t),1),r.wielded===t.uid&&(r.wielded=null),r.armour===t.uid&&(r.armour=null),r.shield===t.uid&&(r.shield=null),r.rings.forEach((e,n)=>{e===t.uid&&(r.rings[n]=null)}))}function qr(e,t,n,r,i,a){let o=n.id,s=Math.max(0,(r.sharpness??0)-D.sharpnessBleedFrom),c=Math.max(0,(r.weight??0)-D.weightStunFrom),l=a.knockback??0,u=a.stun??0;if(r.lightStuns&&i===`light`&&(l=0,u=1),r.hardKnocksBack&&i===`hard`&&(l=1),a.bleed){let[r,c]=a.bleed,l=c+s;n.conditions.bleeds.push({amount:r,turns:l,byProspector:t.id===`prospector`}),e.emit({kind:`condition`,who:o,condition:`bleeding`,turns:l,cause:`a ${i} critical`})}if(l>0){let r={x:Math.sign(n.pos.x-t.pos.x),y:Math.sign(n.pos.y-t.pos.y)},i=g(n.pos,r);e.level.walkable(i)&&!e.level.monsterAt(i)&&!e.isProspectorAt(i)?(n.pos=i,e.emit({kind:`knockedBack`,who:o,to:i})):a.stunIfNoRoom&&(u=Math.max(u,a.stunIfNoRoom))}if(u>0){let t=u+c;n.conditions.stunned=Math.max(n.conditions.stunned,t),e.emit({kind:`condition`,who:o,condition:`stunned`,turns:t,cause:`a ${i} critical`})}}function Jr(e,t,n,r,i=!1){let a=[],o=m[n],s=t,c=0;for(;a.length<r;){let t=g(s,o);if(e.level.opaque(t)||e.level.square(t)===`rock`){if(!i||c>3)break;o={x:-o.x,y:-o.y},c++}else a.push(t),s=t}return a}function Yr(e,t){return e.isProspectorAt(t)&&!e.prospector.conditions.swallowedBy?e.prospector:e.level.monsterAt(t)}var Xr=j.oil;function Zr(e){let[t,n]=e.split(`,`).map(Number);return{x:t,y:n}}function Qr(e,t,n){let r=e.level,i=!1;for(let e=-n;e<=n;e++)for(let a=-n;a<=n;a++){let o={x:t.x+a,y:t.y+e};!r.walkable(o)||y(o,t)>n||(r.oil.set(b(o),Xr.lastsTurns),i=!0)}i&&e.emit({kind:`oil`,how:`spilt`,at:{...t}})}function $r(e,t){let n=e.level,r=b(t);if(!n.oil.has(r))return;let i=[r];n.oil.delete(r),n.fire.set(r,Xr.burnTurns);for(let e=0;e<i.length;e++){let t=Zr(i[e]);for(let e of h){let r=b(g(t,m[e]));n.oil.has(r)&&(n.oil.delete(r),n.fire.set(r,Xr.burnTurns),i.push(r))}}e.emit({kind:`oil`,how:`caught`,at:{...t}})}function ei(e){return P(e,`fire touch`)||P(e,`fire breath`)}function ti(e){let t=e.level;for(let[n,r]of[...t.fire]){let i=Zr(n),a=t.monsterAt(i);if(a&&!ei(a)&&e.hurtMonster(a,S(e.random,Xr.damage),`the flames`,!0),e.isProspectorAt(i)&&e.hurtProspector(S(e.random,Xr.damage),`the flames`,null),e.ending)return;r<=1?t.fire.delete(n):t.fire.set(n,r-1)}for(let[e,n]of[...t.oil])n<=1?t.oil.delete(e):t.oil.set(e,n-1)}function ni(e,t){return t.count<=1?(Kr(e,t,1),t.count=1,t):(t.count--,{...t,uid:e.factory.uid(),count:1})}function ri(e,t){let n=I(e.prospector,t);if(!n||n.kind!==`potion`)return U(e,`noItem`);let r=e.name(n);return ni(e,n),e.emit({kind:`used`,item:r,how:`drink`}),ii(e,n.type)&&e.identify(n,`drinking it`,!0),1}function ii(e,t){let n=e.prospector,r=j.potions[t],i=()=>typeof r.turns==`string`?S(e.random,r.turns):r.turns??0,a=(t,r)=>{let a=i();return n.conditions[t]=Math.max(n.conditions[t],a),ai(e,n,r,a,`a potion`),!0};switch(t){case`healing`:case`greaterHealing`:{let t=S(e.random,r.heal);return t>n.maxHealth-n.health&&(n.maxHealth=w(n.maxHealth+r.overheal),e.emit({kind:`effect`,code:`maxHealthUp`,who:`prospector`,value:r.overheal})),e.heal(n,t,`a potion`),n.conditions.bleeds.length>0&&(n.conditions.bleeds=[],e.emit({kind:`recovered`,who:`prospector`,condition:`bleeding`})),!0}case`strength`:case`dexterity`:return n.boosts.push({source:`potion of ${t}`,stat:r.stat,amount:r.amount,turns:i()}),e.emit({kind:`statChanged`,stat:r.stat,by:r.amount,why:`a potion`}),!0;case`speed`:return n.speedBoost=i(),ai(e,n,`hasted`,n.speedBoost,`a potion`),!0;case`nightSight`:return n.nightSight=i(),ai(e,n,`nightSight`,n.nightSight,`a potion`),!0;case`detectMonsters`:{e.monstersDetected=!0;let t=e.level.monsters.filter(e=>e.alive).length;return e.emit({kind:`effect`,code:`detectMonsters`,value:t}),t>0}case`detectGems`:{let t=0;for(let[n,r]of e.level.items)r.some(e=>e.kind===`gem`||e.kind===`glass`)&&(e.level.detectedStones.add(n),t++);return e.emit({kind:`effect`,code:`detectGems`,value:t}),t>0}case`levitation`:return a(`levitating`,`levitating`);case`poison`:return e.poison(`a potion of poison`,null),!0;case`confusion`:return a(`confused`,`confused`);case`sleep`:return a(`asleep`,`asleep`);case`blindness`:return a(`blind`,`blind`);case`hallucination`:return a(`hallucinating`,`hallucinating`);case`oil`:return!1}}function ai(e,t,n,r,i){e.emit({kind:`condition`,who:t.id,condition:n,turns:r,cause:i})}function oi(e,t,n){let r=j.potions[n.type],i=()=>typeof r.turns==`string`?S(e.random,r.turns):r.turns??0;switch(n.type){case`healing`:case`greaterHealing`:return e.heal(t,S(e.random,r.heal),`a potion`),!0;case`poison`:return e.hurtMonster(t,S(e.random,r.damage),`a potion of poison`,!0),!0;case`sleep`:return!P(t,`ignores sleep and slow`)&&(t.conditions.asleep=Math.max(t.conditions.asleep,i()),ai(e,t,`asleep`,t.conditions.asleep,`a potion`),!0);case`confusion`:return t.conditions.confused=i(),ai(e,t,`confused`,t.conditions.confused,`a potion`),!0;case`blindness`:return t.conditions.blind=i(),ai(e,t,`blind`,t.conditions.blind,`a potion`),!0;case`speed`:return t.speed*=2,e.emit({kind:`effect`,code:`monsterFaster`,who:t.id}),!0;default:return!1}}function si(e,t,n){let r=e.prospector,i=I(r,t);if(!i||i.kind!==`scroll`)return U(e,`noItem`);if(r.conditions.blind>0)return U(e,`cannot`);let a=e.name(i);return ni(e,i),e.emit({kind:`used`,item:a,how:`read`}),ci(e,i.type,n)&&e.identify(i,`reading it`,!0),1}function ci(e,t,n){let r=e.prospector,i=e.level,a=j.scrolls;switch(t){case`identify`:{let t=t=>(t.kind===`weapon`||t.kind===`armour`||t.kind===`shield`)&&!t.known||[`potion`,`scroll`,`wand`,`ring`,`gem`,`glass`].includes(t.kind)&&!e.isKnown(t),i=t=>{t.kind===`weapon`||t.kind===`armour`||t.kind===`shield`?(t.known=!0,e.emit({kind:`identified`,what:e.name(t).shown,how:`a scroll of identify`})):e.identify(t,`a scroll of identify`)};if(C(e.random,a.identify.allChance))r.bag.filter(t).forEach(i);else{let e=(n===void 0?void 0:r.bag.find(e=>e.uid===n&&t(e)))??r.bag.find(t);e&&i(e)}return!0}case`light`:return ui(e,r.pos,a.light.radius),!0;case`mapping`:return Qi(e),e.emit({kind:`effect`,code:`mapped`}),!0;case`teleport`:{let t=e.randomFreeSquare();return t&&(r.pos=t,r.conditions.heldBy=null,r.conditions.inPit=0,r.conditions.swallowedBy&&(r.conditions.swallowedBy=null,e.emit({kind:`recovered`,who:`prospector`,condition:`swallowed`})),e.emit({kind:`teleported`,who:`prospector`,to:t})),!0}case`scareMonsters`:for(let t of i.monsters)t.alive&&y(t.pos,r.pos)<=a.scareMonsters.radius&&t.def.behaviour!==`trap`&&(t.conditions.fleeing=Math.max(t.conditions.fleeing,a.scareMonsters.turns),e.emit({kind:`fled`,who:t.id}));return!0;case`removeCurse`:for(let e of[r.wielded,r.armour,r.shield,...r.rings]){let t=I(r,e);t&&(t.kind===`weapon`||t.kind===`armour`||t.kind===`shield`||t.kind===`ring`)&&(t.cursed=!1)}return e.emit({kind:`effect`,code:`cursesLifted`}),!0;case`enchantWeapon`:{let t=An(r);return t?(li(e,t,`enchantment`),!0):!1}case`honing`:case`balancing`:{let n=An(r);if(!n)return!1;let i=t===`honing`?`sharpness`:`balance`,a=t===`honing`?k.maxSharpness:k.maxBalance;return n[i]<a&&n[i]++,e.emit({kind:`effect`,code:t,detail:e.name(n).shown,value:n[i]}),!0}case`enchantArmour`:{let t=jn(r)??Mn(r);return t?(li(e,t,`enchantment`),!0):!1}case`recharging`:{let t=(n===void 0?void 0:r.bag.find(e=>e.uid===n&&e.kind===`wand`))??r.bag.find(e=>e.kind===`wand`);return!t||t.kind!==`wand`||(t.recharged>=1?(Kr(e,t,1),e.emit({kind:`effect`,code:`wandExploded`,detail:e.name(t).shown}),e.hurtProspector(S(e.random,a.recharging.explode),`an exploding wand`,null)):(t.charges+=S(e.random,a.recharging.charges),t.recharged++,t.wrested=!1,e.emit({kind:`effect`,code:`recharged`,detail:e.name(t).shown,value:t.charges}))),!0}case`aggravateMonsters`:for(let t of i.monsters)t.alive&&!P(t,`guardian`)&&(e.wake(t,`a scroll of aggravate monsters`),t.noticed=!0,t.lastSeen={...r.pos});return!0;case`summonMonster`:{let t=S(e.random,a.summonMonster.count),n=e.newGroup();for(let i=0;i<t;i++){let t=e.freeNeighbour(r.pos);if(!t)break;let i=e.spawn(Yt(e.random,e.depth),t,n,!0);i.noticed=!0,i.lastSeen={...r.pos},e.emit({kind:`appeared`,who:i.id,at:t,why:`summoned`})}return!0}case`fire`:{let t=()=>S(e.random,a.fire.damage);e.hurtProspector(t(),`a scroll of fire`,null);for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)$r(e,{x:r.pos.x+n,y:r.pos.y+t});for(let n of[...i.monsters])n.alive&&y(n.pos,r.pos)<=1&&(Rr(e,n),e.hurtMonster(n,t(),`fire`,!0));return!0}case`amnesia`:{i.seen.clear();let t=[...e.known].filter(e=>!e.startsWith(`gem:`)&&!e.startsWith(`glass:`)&&!Ct.has(e)),n=t[e.random.int(0,t.length-1)];return n&&n!==`scroll:amnesia`&&e.known.delete(n),e.emit({kind:`effect`,code:`amnesia`}),!0}default:return!1}}function li(e,t,n){if(t.kind!==`weapon`&&t.kind!==`armour`&&t.kind!==`shield`)return;let r=k.enchantmentRange[1];if(t.enchantment>=r&&C(e.random,k.overEnchantBreak)){let n=e.name(t);Kr(e,t,1),e.emit({kind:`effect`,code:`destroyed`,detail:n.shown})}else t.enchantment++,e.emit({kind:`effect`,code:`enchanted`,detail:e.name(t).shown,value:t.enchantment})}function ui(e,t,n){let r=e.level,i=r.room(t);if(i>=0)for(let e of r.every((e,t)=>r.room(t)===i)){r.setLit(e,!0);for(let t of Object.values(m))r.setLit(g(e,t),!0)}else for(let e of r.every((e,r)=>y(r,t)<=n))r.setLit(e,!0);e.emit({kind:`effect`,code:`lit`})}function di(e,t,n){let r=e.prospector,i=I(r,t);if(!i||i.kind!==`wand`)return U(e,`noItem`);let a=e.name(i);if(e.emit({kind:`used`,item:a,how:`zap`}),i.charges<=0){let t=C(e.random,D.wands.emptyZapChance);if(Kr(e,i,1),e.emit({kind:`effect`,code:`wandCrumbles`,detail:a.shown}),!t)return 1}else i.charges--;let o=Math.max(D.wands.misfireMin,D.wands.misfireBase-L(r,`intelligence`));return C(e.random,o/100)?(e.emit({kind:`effect`,code:`misfire`,value:o}),1):(pi(e,i,n)&&e.identify(i,`zapping it`,!0),1)}function fi(e){return{base:St(L(e.prospector,`intelligence`))+D.wands.boltBase,learned:0}}function pi(e,t,n){let r=e.prospector,i=j.wands[t.type],a=`wand of ${t.type}`;if(i.shape===`self`)return ui(e,r.pos,i.radius??5),!0;if(i.shape===`dig`)return gi(e,n,i.length??8);if(n===`down`)return!1;if(i.shape===`bolt`){let o=Jr(e,r.pos,n,8).map(t=>e.level.monsterAt(t)).find(e=>e!==void 0);if(!o)return!1;let s=e.sees(o),c=Ht(o)||o.downed>0;switch(Rr(e,o),t.type){case`striking`:{let t=Or(e.random,fi(e),{base:o.stats.defenceBase,learned:o.stats.defenceLearned},{helpless:c});return e.emit({kind:`attacked`,attacker:`prospector`,defender:o.id,with:a,exchange:t,unseen:!1,ranged:!0}),t.hit?(e.hurtMonster(o,S(e.random,i.damage),`a force bolt`,!0),zr(e,o),s):!1}case`teleportOther`:{let t=e.randomFreeSquare();return t&&(o.pos=t,e.emit({kind:`teleported`,who:o.id,to:t})),s}case`slowMonster`:return!P(o,`ignores sleep and slow`)&&(o.speed/=2,e.emit({kind:`condition`,who:o.id,condition:`slowed`,turns:0,cause:a}),s);case`speedMonster`:return o.speed*=2,e.emit({kind:`condition`,who:o.id,condition:`hasted`,turns:0,cause:a}),s;default:return!1}}let o=Jr(e,r.pos,n,i.length??8,i.bounces===!0||t.type===`lightning`),s=new Set;for(let n of o){t.type===`fire`&&mi(e,n);let r=Yr(e,n);if(r&&!s.has(r.id)&&(s.add(r.id),hi(e,r,t.type,i,a),e.ending))break}return!0}function mi(e,t){$r(e,t);let n=e.level.itemsAt(t).filter(e=>e.kind===`scroll`);for(let r of n)e.level.removeItem(t,r);n.length>0&&e.emit({kind:`effect`,code:`scrollsBurnt`,value:n.length})}function hi(e,t,n,r,i){let a=e.prospector;if(n===`sleep`){let n=S(e.random,r.sleep);t===a?(a.conditions.asleep=Math.max(a.conditions.asleep,n),ai(e,a,`asleep`,n,i)):P(t,`ignores sleep and slow`)||(t.conditions.asleep=Math.max(t.conditions.asleep,n),ai(e,t,`asleep`,n,i));return}if(t===a){let t=Hn(a),o=Or(e.random,fi(e),t,{helpless:Ht(a)});if(e.emit({kind:`attacked`,attacker:`prospector`,defender:`prospector`,with:i,exchange:o,unseen:!1,ranged:!0}),!o.hit)return;if(e.hurtProspector(S(e.random,r.damage),`their own ${i}`,null),n===`lightning`&&r.blind&&!e.ending){let t=S(e.random,r.blind);a.conditions.blind=Math.max(a.conditions.blind,t),ai(e,a,`blind`,t,i)}return}let o=t,s=Ht(o)||o.downed>0;Rr(e,o);let c=Or(e.random,fi(e),{base:o.stats.defenceBase,learned:o.stats.defenceLearned},{helpless:s});e.emit({kind:`attacked`,attacker:`prospector`,defender:o.id,with:i,exchange:{...c,critical:null},unseen:!1,ranged:!0}),c.hit&&(e.hurtMonster(o,S(e.random,r.damage),i,!0),o.alive&&n===`cold`&&!P(o,`ignores sleep and slow`)&&(o.timers.slowed=r.slowTurns??10,o.speed=o.baseSpeed/2,ai(e,o,`slowed`,o.timers.slowed,i)),o.alive&&zr(e,o))}function gi(e,t,n){let r=e.prospector,i=e.level;if(t===`down`){if(i.noDigging||i.noDiggingDown||e.depth>=20)return e.emit({kind:`blocked`,why:`cannotDig`}),!0;let t=b(r.pos),n=(i.digs.get(t)??0)+1;return i.digs.set(t,n),e.emit({kind:`dug`,at:{...r.pos},turns:n}),n>=4&&(i.digs.delete(t),e.changeLevel(e.depth+1,`dug`),e.hurtProspector(S(e.random,O.fallDamage),`a fall`,null)),!0}let a=r.pos;for(let r=0;r<n;r++)if(a=g(a,m[t]),i.diggable(a))i.setSquare(a,`corridor`),e.emit({kind:`dug`,at:a,turns:0});else if(!i.walkable(a))break;return!0}function _i(e,t,n){let r=e.prospector,i=I(r,t);if(!i)return U(e,`noItem`);if(Vi(e,i)){if(wt(i))return e.emit({kind:`cursedStuck`,item:e.name(i)}),0;if(r.armour===i.uid||r.shield===i.uid||r.rings.includes(i.uid))return U(e,`cannot`)}if(i.kind===`amulet`)return U(e,`cannot`);let a=e.name(i),o=ni(e,i);e.emit({kind:`used`,item:a,how:`throw`});let s=o.kind===`weapon`?M(o.type):void 0,c=D.ranged.thrownRange;return bi(e,o,n,c,(t,n)=>{let i=!t.noticed&&!P(t,`never surprised`),l=n>c/2&&!s?.noThrowPenalty?D.ranged.longRangePenalty:0,u=r.skills.throwing,d=Mn(r),f=St(L(r,`dexterity`))+u.base-l-(d?A.shields[d.type].attackPenalty:0),p=u.learned;i&&(f+=s?.unseenBonus??D.unseenAttackBonus);let m=()=>S(e.random,`1d2`),h=`crush`;if(o.kind===`weapon`&&s){f+=k.balancePerPoint*(o.balance-k.balanceFrom);let t=k.strengthNeedBase+k.strengthNeedPerWeight*s.weight-L(r,`strength`);t>0&&(f-=t*k.strengthShortPenalty),p+=k.quality[o.quality]+k.enchantmentPerPoint.attackLearned*o.enchantment,s.throwable&&(m=()=>S(e.random,s.damage??`1d2`)+Wn(r)+k.enchantmentPerPoint.damage*o.enchantment+Math.max(0,o.sharpness-k.sharpnessDamageFrom),h=s.kind)}else o.kind===`rock`||o.kind===`gem`||o.kind===`glass`?m=()=>S(e.random,k.rock.damage)+Wn(r):o.kind===`potion`&&(m=()=>1);return{with:a.shown,attack:{base:f,learned:p},damage:m,kind:h,melee:!1,ranged:!0,unseen:i,sharpness:o.kind===`weapon`?o.sharpness:0,weight:s?.weight}},`throwing`),1}function vi(e,t){return e===`arrow`?t.kind===`ammo`&&t.type===`arrow`:t.kind===`ammo`&&t.type===`shot`||t.kind===`rock`||t.kind===`glass`||t.kind===`gem`}function yi(e,t,n){let r=e.prospector,i=zn(r),a=i?.def.fires;if(!i||!a||!i.item)return U(e,`cannot`);if(a===`arrow`&&Mn(r))return U(e,`twoHanded`);let o=e=>vi(a,e),s=n===void 0?r.bag.find(e=>e.kind===`ammo`&&(a===`arrow`?e.type===`arrow`:e.type===`shot`))??(a===`shot`?r.bag.find(e=>e.kind===`rock`):void 0):r.bag.find(e=>e.uid===n&&o(e));if(!s)return U(e,`noAmmo`);let c=e.name(s),l=ni(e,s);e.emit({kind:`used`,item:c,how:`fire`});let u=i.def.range??(a===`arrow`?D.ranged.bowRange:D.ranged.slingRange),d=i.item;return bi(e,l,t,u,(t,n)=>{let i=!t.noticed&&!P(t,`never surprised`),a=r.skills.missiles,o=St(L(r,`dexterity`))+a.base+k.balancePerPoint*(d.balance-k.balanceFrom);n>u/2&&(o-=D.ranged.longRangePenalty),i&&(o+=D.unseenAttackBonus);let s=a.learned+k.quality[d.quality]+k.enchantmentPerPoint.attackLearned*d.enchantment,f=l.kind===`ammo`?k.ammunition[l.type]:k.ammunition.shot;return{with:c.shown,attack:{base:o,learned:s},damage:()=>S(e.random,f.damage)+k.enchantmentPerPoint.damage*d.enchantment,kind:f.kind,melee:!1,ranged:!0,unseen:i}},`missiles`),1}function bi(e,t,n,r,i,a){let o=e.prospector,s=Jr(e,o.pos,n,r),c=s[s.length-1]??o.pos;for(let[n,r]of s.entries()){let o=e.level.monsterAt(r);if(!o)continue;c=r;let s=H(e,o,i(o,n+1),t);if(s.hit&&e.tick(a),t.kind===`potion`){xi(e,t,o.alive?o.pos:r,o);return}if(t.kind===`ammo`&&t.type===`arrow`&&s.attack.fumble){e.emit({kind:`effect`,code:`arrowBroke`});return}break}t.kind===`potion`&&s.length>0?xi(e,t,c,null):(e.level.addItem(c,t),(t.kind===`gem`||t.kind===`glass`)&&Si(e,c))}function xi(e,t,n,r){let i=j.potionBurst,a=e.prospector.stance,o=a===`attack`||a===`allOut`?i.attackRadius:i.radius;if(t.type===`oil`){Qr(e,n,o);return}e.emit({kind:`effect`,code:`shattered`,...r?{who:r.id}:{},detail:e.name(t).shown});let s=!1;for(let r of[...e.level.monsters])!r.alive||y(r.pos,n)>o||oi(e,r,t)&&e.sees(r)&&(s=!0);s&&e.identify(t,`throwing it`,!0)}function Si(e,t){let n=p.greedy;for(let r of e.level.monsters)!r.alive||!Gt(r)||r.conditions.asleep>0||y(r.pos,t)>n.range||(r.distracted=n.turns,r.baitAt={...t},r.windingUp=!1,e.emit({kind:`baited`,who:r.id}))}function Ci(e,t){t.throws--,Ur(e,t,{with:`${jr(t.def.name)}'s missile`,attack:{base:t.stats.attackBase,learned:t.stats.attackLearned},damage:()=>Math.max(1,Vr(e,t)),kind:t.def.kind,melee:!1,ranged:!0})}function wi(e,t,n){let r=D.breath,i=P(t,`fire breath`)?`fire`:P(t,`cold breath`)?`cold`:`lightning`;e.emit({kind:`effect`,code:`breath`,who:t.id,detail:i});let a=Jr(e,t.pos,n,r.length,i===`lightning`),o={with:`${i} breath`,attack:{base:r.base+r.perLevel*t.stats.level,learned:0},damage:()=>S(e.random,r.damage),kind:`crush`,melee:!1,ranged:!0,defenceBaseOnly:!0,unblockable:!0,noCritical:!0},s=new Set;for(let n of a){i===`fire`&&mi(e,n);let r=Yr(e,n);if(r&&!s.has(r.id)&&r!==t){if(s.add(r.id),r===e.prospector)Ur(e,t,o);else{let n=r;Or(e.random,o.attack,{base:n.stats.defenceBase,learned:0},{helpless:!0}).hit&&e.hurtMonster(n,o.damage(),`${jr(t.def.name)}'s breath`,!1)}if(e.ending)return}}}function Ti(e,t){switch(t.kind){case`move`:return ki(e,t.direction);case`attack`:return Fi(e,t.direction);case`wait`:return e.spot(R(e.prospector,`intuition`)+O.skills.searchBonus,`search`),1;case`rest`:return 0;case`pickUp`:return Li(e,t.item,t.auto);case`drop`:return Bi(e,t.item,t.count);case`wield`:return Ui(e,t.item);case`ready`:return Hi(e,t.item);case`wear`:return Wi(e,t.item);case`takeOff`:return Gi(e,t.item);case`putOn`:return Ki(e,t.item);case`remove`:return qi(e,t.item);case`drink`:return ri(e,t.item);case`read`:return si(e,t.item,t.target);case`zap`:return di(e,t.item,t.aim);case`throw`:return _i(e,t.item,t.direction);case`fire`:return yi(e,t.direction,t.item);case`descend`:return Ji(e);case`climb`:return Yi(e);case`readObelisk`:return Zi(e);case`drinkWell`:return $i(e);case`stance`:return 0;case`close`:return Di(e,t.direction);case`jam`:return Oi(e,t.direction);case`dig`:return ea(e,t.direction);case`call`:return ta(e,t.item,t.name)}}function Ei(e,t,n){return!1}function Di(e,t){let n=e.level,r=g(e.prospector.pos,m[t]);return n.doorState(r)!==`open`||n.brokenDoors.has(b(r))?U(e,`noDoor`,r):n.monsterAt(r)||n.itemsAt(r).length>0?U(e,`doorBlocked`,r):(n.closedDoors.set(b(r),0),e.emit({kind:`door`,who:`prospector`,at:r,how:`closed`}),1)}function Oi(e,t){let n=e.level,r=g(e.prospector.pos,m[t]);return n.doorState(r)===`closed`?e.prospector.bag.some(e=>e.kind===`weapon`&&M(e.type).digs)?(n.closedDoors.set(b(r),mt.doors.jamBlows),e.emit({kind:`door`,who:`prospector`,at:r,how:`jammed`}),1):U(e,`noPick`,r):U(e,`noDoor`,r)}function U(e,t,n){return e.emit({kind:`blocked`,why:t,at:n}),0}function ki(e,t){let n=e.prospector,r=e.level,i=e.monster(n.conditions.swallowedBy);if(i)return H(e,i,Mr(e,i)),1;let a=n.conditions.confused>0&&C(e.random,j.potions.confusion.randomShare),o=a?h[e.random.int(0,h.length-1)]:t,s=g(n.pos,m[o]),c=r.monsterAt(s),l=+!!a;if(Ei(e,n.pos,s))return U(e,`doorway`,s)+l;if(c)return c.hidden?(e.reveal(c),1):(H(e,c,Mr(e,c)),1);if(n.conditions.heldBy)return Mi(e);if(n.conditions.inPit>0)return n.conditions.inPit--,e.emit({kind:`blocked`,why:`pit`}),n.conditions.inPit===0&&e.emit({kind:`recovered`,who:`prospector`,condition:`inPit`}),1;let u=r.square(s);if(u===`lever`)return Ai(e,s);if(u===`portcullis`&&!r.walkable(s))return U(e,`gateDown`,s)+l;let d=n.conditions.levitating>0;if(u===`chasm`&&!d)return ji(e,s),Pi(e,`fell`),1;let f=r.doorState(s);return f===`jammed`||f===`closed`?(f===`jammed`?r.closedDoors.set(b(s),0):r.closedDoors.delete(b(s)),e.emit({kind:`door`,who:`prospector`,at:s,how:f===`jammed`?`unjammed`:`opened`}),1):!r.walkable(s)&&!(u===`chasm`&&d)?U(e,`wall`,s)+l:(ji(e,s),Ni(e,s),1)}function Ai(e,t){let n=e.level,r=(n.levers.get(b(t))??[]).map(e=>{let[t,n]=e.split(`,`).map(Number);return{x:t,y:n}});if(r.length===0)return U(e,`wall`,t);let i=!(n.gates.get(b(r[0]))?.open??!1);if(!i&&r.some(t=>n.monsterAt(t)||e.isProspectorAt(t)))return U(e,`gateBlocked`,t);for(let e of r)n.gates.set(b(e),{open:i});return e.emit({kind:`leverPulled`,at:t,gates:r,open:i}),1}function ji(e,t){let n=e.prospector;e.emit({kind:`moved`,who:`prospector`,from:{...n.pos},to:t}),n.pos={...t}}function Mi(e){let t=e.prospector;return C(e.random,Math.min(F.struggle.most,F.struggle.perStrength*L(t,`strength`))/100)?(t.conditions.heldBy===`web`&&e.level.webs.delete(b(t.pos)),t.conditions.heldBy=null,e.emit({kind:`recovered`,who:`prospector`,condition:`held`})):e.emit({kind:`blocked`,why:`held`}),1}function Ni(e,t){let n=e.prospector,r=e.level,i=n.conditions.levitating>0;r.webs.has(b(t))&&!i&&(n.conditions.heldBy=`web`,e.emit({kind:`condition`,who:`prospector`,condition:`held`,turns:0,cause:`a web`}));let a=r.traps.get(b(t));if(a&&!i){a.found=!0,e.emit({kind:`trapSprung`,trap:a.kind,at:t,who:`prospector`});let r=j.traps[a.kind];a.kind===`pit`?(n.conditions.inPit=S(e.random,r.stuck),e.emit({kind:`condition`,who:`prospector`,condition:`inPit`,turns:n.conditions.inPit,cause:`a pit`}),e.hurtProspector(S(e.random,r.damage),`a fall into a pit`,null)):a.kind===`dart`?(e.hurtProspector(S(e.random,r.damage),`a dart trap`,null),!e.ending&&r.poison&&e.poison(`a poisoned dart`,null)):a.kind===`alarm`&&(e.emit({kind:`effect`,code:`alarm`}),e.wakeAround(t,r.wakeRange??20,`an alarm`))}let o=r.digs.get(b(t))??0;if(o>0&&o<3&&!i)n.conditions.inPit=o,e.emit({kind:`condition`,who:`prospector`,condition:`inPit`,turns:o,cause:`a dug pit`});else if(o>=3&&!i){Pi(e,`dug`);return}r.square(t)===`portal`&&e.amuletTaken&&n.bag.some(e=>e.kind===`amulet`)&&e.win()}function Pi(e,t){e.depth>=20||(e.changeLevel(e.depth+1,t),e.hurtProspector(S(e.random,O.fallDamage),`a fall`,null))}function Fi(e,t){let n=e.prospector,r=m[t],i=g(n.pos,r);if(Ei(e,n.pos,i))return U(e,`doorway`,i);let a=e.level.monsterAt(i);if(a)return a.hidden&&e.reveal(a),H(e,a,Mr(e,a)),1;if((z(n).def.reach??1)>=2&&e.level.walkable(i)){let t=g(i,r),n=e.level.monsterAt(t);if(n&&e.sees(n)&&!Ei(e,i,t))return H(e,n,Mr(e,n)),1}return U(e,`nothingHere`,i)}function Ii(e,t){let n=e.prospector,r=n.bag.find(e=>Tt(e,t));return r?(t.dropped=!1,r.count+=t.count,Ln(n.bag.indexOf(r))):!(Fn(t)&&n.bag.some(Fn))&&In(n)>=Pn(n)?null:(t.dropped=!1,n.bag.push(t),Ln(n.bag.length-1))}function Li(e,t,n=!1){let r=e.prospector;if(r.conditions.levitating>0)return U(e,`levitating`);let i=e.level.itemsAt(r.pos),a=n?i.filter(e=>!e.dropped):t===void 0?[...i]:i.filter(e=>e.uid===t);if(a.length===0)return U(e,`nothingHere`);let o=0;for(let t of a){let n=e.name(t),i=Ii(e,t);if(!i){e.emit({kind:`blocked`,why:`bagFull`});break}e.level.removeItem(r.pos,t),o++;let a=r.bag.find(e=>e.uid===t.uid)??r.bag.find(e=>Tt(e,t));e.emit({kind:`pickedUp`,item:n,count:t.count,letter:i}),Ri(e,a),t.kind===`amulet`&&e.takeAmulet()}return+(o>0&&!n)}function Ri(e,t){let n=e.prospector,r=n.bag.some(e=>e.kind===`touchstone`);if(t.kind===`touchstone`)for(let t of n.bag)(t.kind===`gem`||t.kind===`glass`)&&zi(e,t,`touchstone`);else t.kind===`gem`||t.kind===`glass`?r?zi(e,t,`touchstone`):!e.isKnown(t)&&C(e.random,R(n,`gemKnowledge`)/100)&&(zi(e,t,`gemKnowledge`),e.tick(`gemKnowledge`)):(t.kind===`weapon`||t.kind===`armour`||t.kind===`shield`)&&!t.known&&C(e.random,R(n,`smithing`)/100)&&(t.known=!0,e.tick(`smithing`),e.emit({kind:`identified`,what:e.name(t).shown,how:`smithing`}))}function zi(e,t,n){e.isKnown(t)||(e.identify(t,n===`touchstone`?`the touchstone`:`gem knowledge`),e.emit({kind:`gemSorted`,item:e.name(t),real:t.kind===`gem`,how:n}))}function Bi(e,t,n){let r=e.prospector,i=I(r,t);if(!i)return U(e,`noItem`);if(Vi(e,i)&&wt(i))return e.emit({kind:`cursedStuck`,item:e.name(i)}),0;let a=Math.min(i.count,n??i.count),o=e.name(i),s;return a>=i.count?(Kr(e,i,i.count),i.count=a,s=i):(i.count-=a,s={...i,uid:e.factory.uid(),count:a}),s.dropped=!0,e.level.addItem(r.pos,s),e.emit({kind:`dropped`,item:o,count:a}),1}function Vi(e,t){let n=e.prospector;return n.wielded===t.uid||n.readied===t.uid||n.armour===t.uid||n.shield===t.uid||n.rings.includes(t.uid)}function Hi(e,t){let n=e.prospector;if(t===null||t===n.readied)return n.readied===null?U(e,`cannot`):(n.readied=null,1);let r=I(n,t);return!r||r.kind!==`weapon`||!M(r.type).fires?U(e,`noItem`):(n.wielded===r.uid&&(n.wielded=null),n.readied=r.uid,e.emit({kind:`equipped`,item:e.name(r),how:`ready`}),r.known||(r.known=!0,e.emit({kind:`identified`,what:e.name(r).shown,how:`readying it`})),1)}function Ui(e,t){let n=e.prospector,r=An(n);if(r&&r.uid===t)return U(e,`cannot`);if(r&&wt(r))return e.emit({kind:`cursedStuck`,item:e.name(r)}),0;if(t===null)return r&&(n.previousWielded=r.uid),n.wielded=null,1;let i=I(n,t);if(!i||i.kind!==`weapon`)return U(e,`noItem`);let a=M(i.type);return(a.hands>=2||a.fires===`arrow`)&&Mn(n)?U(e,`twoHanded`):(r&&(n.previousWielded=r.uid),n.readied===i.uid&&(n.readied=null),n.wielded=i.uid,e.emit({kind:`equipped`,item:e.name(i),how:`wield`}),i.known||(i.known=!0,e.emit({kind:`identified`,what:e.name(i).shown,how:`wielding it`})),1)}function Wi(e,t){let n=e.prospector,r=I(n,t);if(!r||r.kind!==`armour`&&r.kind!==`shield`)return U(e,`noItem`);if(r.kind===`armour`){if(n.armour!==null)return U(e,`cannot`);n.armour=r.uid}else{if(n.shield!==null)return U(e,`cannot`);let t=z(n).def;if(t.hands>=2||t.fires===`arrow`)return U(e,`twoHanded`);n.shield=r.uid}return e.emit({kind:`equipped`,item:e.name(r),how:`wear`}),r.known||(r.known=!0,e.emit({kind:`identified`,what:e.name(r).shown,how:`wearing it`})),r.kind===`armour`?A.donTurns:1}function Gi(e,t){let n=e.prospector,r=I(n,t);return!r||n.armour!==t&&n.shield!==t?U(e,`noItem`):wt(r)?(e.emit({kind:`cursedStuck`,item:e.name(r)}),0):(n.armour===t?n.armour=null:n.shield=null,e.emit({kind:`equipped`,item:e.name(r),how:`takeOff`}),r.kind===`armour`?A.donTurns:1)}function Ki(e,t){let n=e.prospector,r=I(n,t);if(!r||r.kind!==`ring`)return U(e,`noItem`);if(n.rings.includes(t))return U(e,`cannot`);let i=n.rings.indexOf(null);return i<0?U(e,`cannot`):(n.rings[i]=t,e.emit({kind:`equipped`,item:e.name(r),how:`putOn`}),(r.type===`strength`||r.type===`dexterity`||r.type===`protection`)&&e.identify(r,`wearing it`,!0),1)}function qi(e,t){let n=e.prospector,r=I(n,t),i=n.rings.indexOf(t);return!r||i<0?U(e,`noItem`):wt(r)?(e.emit({kind:`cursedStuck`,item:e.name(r)}),0):(n.rings[i]=null,e.emit({kind:`equipped`,item:e.name(r),how:`remove`}),1)}function Ji(e){let t=e.prospector;return e.level.square(t.pos)===`stairsDown`?t.conditions.levitating>0?U(e,`levitating`):(e.changeLevel(e.depth+1,`stairs`,t.pos),1):U(e,`notHere`)}function Yi(e){let t=e.prospector;return e.level.square(t.pos)===`stairsUp`?e.depth===1?U(e,`sealed`):(e.changeLevel(e.depth-1,`stairs`,t.pos),1):U(e,`notHere`)}function Xi(e,t){let n=e.prospector;for(let r of h){let i=g(n.pos,m[r]);if(e.level.square(i)===t)return i}return null}function Zi(e){let t=Xi(e,`obelisk`);if(!t)return U(e,`notHere`);let n=e.level.obelisks.get(b(t));if(!n||n.read)return U(e,`alreadyRead`,t);n.read=!0,e.record.obelisksRead++;let r=e.prospector,i=j.obelisk,a=1+(L(r,`wisdom`)-10)*O.stats.obeliskWisdomPerPoint,o=i.stat*a,s=e.random.next();if(s<i.knowledge){let t=r.bag.filter(t=>[`potion`,`scroll`,`wand`,`ring`].includes(t.kind)&&!e.isKnown(t));if(t.length>0&&C(e.random,.5)){let n=t[e.random.int(0,t.length-1)];e.identify(n,`the obelisk`),e.emit({kind:`obeliskRead`,gift:`knowledge`,detail:e.name(n).shown})}else Qi(e),e.emit({kind:`obeliskRead`,gift:`knowledge`,detail:`the map of the level`})}else if(s<i.knowledge+o){let t=ht[e.random.int(0,ht.length-1)];r.stats[t]+=i.statRise,e.emit({kind:`statChanged`,stat:t,by:i.statRise,why:`the obelisk`}),e.emit({kind:`obeliskRead`,gift:`stat`,detail:t})}else{let t=gt[e.random.int(0,gt.length-1)],n=Math.ceil(S(e.random,i.skillRise)*a),o=r.skills[t].base;r.skills[t].base+=n,e.emit({kind:`skillImproved`,skill:t,part:`base`,from:o,to:o+n}),e.emit({kind:`obeliskRead`,gift:`skill`,detail:t})}let c=w(r.maxHealth-r.health);return r.conditions.bleeds.length=0,c>0&&(r.health=r.maxHealth,e.emit({kind:`healed`,who:`prospector`,amount:c,health:r.health,cause:`the obelisk`})),e.gainExperience(O.experience.obelisk,`reading an obelisk`),1}function Qi(e){let t=e.level;for(let e of t.every(e=>e!==`rock`))t.seen.add(b(e)),t.square(e)===`secretDoor`&&t.setSquare(e,`door`)}function $i(e){let t=Xi(e,`well`);if(!t)return U(e,`notHere`);let n=e.level.wells.get(b(t));if(!n||n.drinks<=0)return U(e,`dry`,t);n.drinks--;let r=S(e.random,j.well.heal)+(j.well.plusLevel?e.depth:0),i=e.heal(e.prospector,r,`the well`);return e.emit({kind:`wellDrunk`,healed:i,left:n.drinks}),1}function ea(e,t){let n=e.prospector;if(!z(n).def.digs)return U(e,`cannotDig`);let r=g(n.pos,m[t]),i=e.level.square(r);if((i===`floor`||i===`corridor`)&&!e.level.monsterAt(r)&&e.level.itemsAt(r).length===0&&!e.level.digs.has(b(r))&&!e.level.noDiggingDown){let t=O.skills.miningTurns,i=mt.digging.pit,a=Math.max(t.min,Math.ceil(t.base-R(n,`mining`)*t.perPoint))*i.timesDig;return e.level.digs.set(b(r),i.depth),e.emit({kind:`dug`,at:r,turns:a,pit:!0}),e.tick(`mining`),a}if(!e.level.diggable(r))return U(e,`cannotDig`,r);let a=O.skills.miningTurns,o=Math.max(a.min,Math.ceil(a.base-R(n,`mining`)*a.perPoint))*e.level.digTimes(r);return e.level.square(r),e.level.setSquare(r,`corridor`),e.emit({kind:`dug`,at:r,turns:o}),e.tick(`mining`),o}function ta(e,t,n){let r=I(e.prospector,t);return r?(e.called.set(`${r.kind}:${r.type}`,n.trim().slice(0,30)),0):U(e,`noItem`)}function na(e,t,n,r=4e3){if(_(e,t))return[];let i=new Map,a=[e],o=new Set([b(e)]);for(let s=0;s<a.length&&o.size<=r;s++){let r=a[s];if(!r)break;for(let s of h){let c=g(r,m[s]),l=b(c);if(!o.has(l)&&n(r,c)){if(o.add(l),i.set(l,r),_(c,t))return ra(e,c,i);a.push(c)}}}return null}function ra(e,t,n){let r=[],i=t;for(;i&&!_(i,e);)r.push(i),i=n.get(b(i));return r.reverse()}var ia=p.tells;function aa(e,t){if(!Ut(t)||t.downed>0)return;let n=e.prospector,r=y(t.pos,n.pos);if((t.distracted??0)>0){if(--t.distracted,t.baitAt&&!_(t.pos,t.baitAt)){let n=ga(e,t,e=>-y(e,t.baitAt),!1);n&&fa(e,t,n)}t.distracted===0&&delete t.baitAt;return}if(t.windingUp&&r>1&&(t.windingUp=!1),t.hidden){r<=1&&(P(t,`drops from ceiling`)||P(t,`swallows`))&&(e.reveal(t),Hr(e,t,`melee`));return}if(n.conditions.swallowedBy===t.id)return;let i=n.conditions.swallowedBy===null;if(ya(e,t),!t.alive||e.ending)return;if(!t.hostile||t.def.behaviour===`loner`&&!t.provoked){if(t.def.behaviour===`loner`&&C(e.random,F.lonerRestChance))return;va(e,t);return}if(!t.noticed||!t.lastSeen||!i){(P(t,`wanders`)||C(e.random,F.wanderChance))&&va(e,t);return}if(t.conditions.inPit>0){t.conditions.inPit--,r<=1&&oa(e,t,n.pos)&&Hr(e,t,`melee`);return}if(n.conditions.heldBy===t.id&&P(t,`grabs`)&&r<=1){e.hurtProspector(Math.max(1,Vr(e,t)),`the grip of ${t.def.name}`,t.kind);return}if(t.conditions.fleeing>0||t.scattering>0){!_a(e,t)&&r<=1&&oa(e,t,n.pos)&&Hr(e,t,`melee`);return}let a=e.lineOfSight.has(b(t.pos))&&r<=F.noticeRange;if((t.timers.breath??1)<=0&&a){let i=ba(t.pos,n.pos);if(i&&r<=D.breath.length&&xa(e,t.pos,n.pos)){wi(e,t,i),t.timers.breath=S(e.random,D.breath.every);return}}if((t.def.behaviour===`thrower`||P(t,`throws`))&&t.throws>0&&a&&r>=2&&r<=F.throwRange&&ba(t.pos,n.pos)&&xa(e,t.pos,n.pos)){Ci(e,t);return}if(t.def.behaviour===`thrower`&&t.throws>0&&r<F.throwerKeepsAway&&_a(e,t))return;if(r<=1&&oa(e,t,n.pos)){if(t.windingUp){t.windingUp=!1,Hr(e,t,`melee`,!0);return}if(Wt(t)&&t.hostile&&C(e.random,ia.chance)){t.windingUp=!0,e.emit({kind:`windUp`,who:t.id,words:ia.words[t.def.kind]??`winds up`});return}Hr(e,t,`melee`);return}if(t.def.behaviour===`trap`||t.stats.damage.dice===0&&t.def.behaviour!==`thrower`||t.def.behaviour===`clever`&&!a)return;if(P(t,`erratic`)&&C(e.random,F.erraticChance)){va(e,t);return}let o=a?n.pos:t.lastSeen;if(t.def.behaviour===`pack`&&a&&r>1){let r=h.map(e=>g(n.pos,m[e])).filter(n=>sa(e,t,n,n)&&e.level.walkable(n));r.sort((e,n)=>y(t.pos,e)-y(t.pos,n)),r[0]&&(o=r[0])}if(_(t.pos,o)&&!a){t.lastSeen=null,t.noticed=!1;return}let s=t.def.behaviour===`hoarder`||P(t,`guards hoard`);pa(e,t,o,s?t.home:null)}function oa(e,t,n){return v({x:n.x-t.pos.x,y:n.y-t.pos.y})&&P(t,`straight lines only`)?!1:t.stats.damage.dice>0||t.def.specials.length>0}function sa(e,t,n,r,i=!1){let a=e.level;if(!a.inside(r)||e.isProspectorAt(r)||a.monsterAt(r)||v({x:r.x-n.x,y:r.y-n.y})&&P(t,`straight lines only`))return!1;let o=a.square(r),s=a.walkable(r),c=a.doorState(r);if(c===`closed`&&(s=la(t)||ua(t)),a.fire.has(b(r))&&!ei(t)&&(s=!1),c===`jammed`&&(s=ua(t)),o===`chasm`&&P(t,`flies`)&&(s=!0),i&&(P(t,`through rock`)||P(t,`digs`))&&a.diggable(r)&&(s=!0),!s||t.def.behaviour===`dark dweller`&&a.lit(r)&&!a.lit(n))return!1;if(P(t,`shuns light`)){let t=e.prospector;if(a.lit(r)||y(r,t.pos)<=Yn(t))return!1}return!0}function ca(e){return P(e,`digs`)&&!P(e,`through rock`)}function la(e){return mt.doors.openers.includes(e.def.letter)}function ua(e){return mt.doors.breakers.includes(e.def.size)}function da(e,t,n){let r=e.level,i=b(n),a=r.closedDoors.get(i)??0;a===0&&la(t)?(r.closedDoors.delete(i),e.emit({kind:`door`,who:t.id,at:{...n},how:`opened`})):a>1?(r.closedDoors.set(i,a-1),e.emit({kind:`door`,who:t.id,at:{...n},how:`bashed`})):(r.closedDoors.delete(i),r.brokenDoors.add(i),e.emit({kind:`door`,who:t.id,at:{...n},how:`broken`}))}function fa(e,t,n){let r=e.level;if(r.closedDoors.has(b(n))){da(e,t,n);return}if(!r.diggable(n))t.digging=null;else if(ca(t)){let i=t.digging&&_(t.digging.at,n)?t.digging:null;if(i?--i.left:(t.digging={at:{...n},left:F.digTurns*r.digTimes(n)-1},e.emit({kind:`digging`,who:t.id,at:{...n}})),e.emit({kind:`digBlow`,who:t.id,at:{...n}}),t.digging.left>0)return;t.digging=null,r.setSquare(n,`corridor`),e.emit({kind:`dugThrough`,who:t.id,at:{...n}})}let i={...t.pos};t.pos={...n},e.emit({kind:`moved`,who:t.id,from:i,to:{...n}});let a=e.prospector;if(y(t.pos,a.pos)===1&&y(i,a.pos)>1&&t.hostile&&ir(e,t)&&(H(e,t,Mr(e,t)),!t.alive))return;ei(t)&&r.oil.has(b(n))&&$r(e,n);let o=r.digs.get(b(n))??0;o>0&&!P(t,`flies`)&&(t.conditions.inPit=o,e.emit({kind:`trapSprung`,trap:`pit`,at:{...n},who:t.id}))}function pa(e,t,n,r){let i=y(t.pos,n),a=null;if(xa(e,t.pos,n)&&(a=ga(e,t,e=>-y(e,n),!ca(t)),a&&y(a,n)>=i&&(a=null)),!a){let r=(ca(t)?ma(e,t,n):na(t.pos,n,(r,i)=>_(i,n)||sa(e,t,r,i,!0),400))?.[0];if(r&&_(r,n))return;let i=ca(t)?t=>-y(t,n)-(e.level.diggable(t)?.5:0):e=>-y(e,n);a=r??ga(e,t,i,!0)}a&&ca(t)&&(a=ha(e,t,a,n)),a&&(r&&y(a,r)>F.hoardRange||fa(e,t,a))}function ma(e,t,n){let r=e.level,i=r=>na(t.pos,n,(i,a)=>_(a,n)||sa(e,t,i,a,r),400),a=i(!1),o=i(!0),s=a;return(o&&!a||o&&a&&o.length+o.filter(e=>r.diggable(e)).reduce((e,t)=>e+F.digTurns*r.digTimes(t)-1,0)<a.length)&&(s=o),s}function ha(e,t,n,r){let i=e.level,a=t.digging;return!a||!i.diggable(n)||_(n,a.at)?n:i.diggable(a.at)&&y(t.pos,a.at)<=1&&sa(e,t,t.pos,a.at,!0)&&y(a.at,r)<=y(n,r)?a.at:n}function ga(e,t,n,r=!1){let i=[],a=-1/0;for(let o of h){let s=g(t.pos,m[o]);if(!sa(e,t,t.pos,s,r))continue;let c=n(s);c>a?(a=c,i=[s]):c===a&&i.push(s)}return i.length>0?i[e.random.int(0,i.length-1)]:null}function _a(e,t){let n=e.prospector,r=y(t.pos,n.pos),i=ga(e,t,e=>y(e,n.pos));return!i||y(i,n.pos)<r?!1:(fa(e,t,i),!0)}function va(e,t){let n=t.def.behaviour===`loner`,r=t.def.behaviour===`hoarder`||P(t,`guards hoard`)||t.def.behaviour===`trap`;if(t.def.behaviour===`trap`)return;let i=ga(e,t,i=>{let a=e.random.next();return n&&e.level.monsters.some(e=>e!==t&&e.alive&&y(e.pos,i)<=1)&&(a-=2),r&&y(i,t.home)>F.hoardRange&&(a-=10),a});i&&!(r&&y(i,t.home)>F.hoardRange)&&fa(e,t,i)}function ya(e,t){let n=e.level,r=F;if(P(t,`summons`)&&(t.timers.summon??1)<=0&&(t.timers.summon=r.summons.every,t.noticed&&t.summoned<r.summons.most)){let n=Math.min(r.summons.most-t.summoned,S(e.random,r.summons.count));for(let i=0;i<n;i++){let n=e.freeNeighbour(t.pos);if(!n)break;let i=e.spawn(t.kind,n,t.group,!0);i.summoned=r.summons.most,i.noticed=!0,i.lastSeen=t.lastSeen?{...t.lastSeen}:null,t.summoned++,e.emit({kind:`appeared`,who:i.id,at:n,why:`summoned`})}}if(P(t,`spreads`)&&(t.timers.spread??1)<=0&&(t.timers.spread=r.spreads.every,C(e.random,r.spreads.chance))){let n=e.freeNeighbour(t.pos);if(n){let r=e.spawn(t.kind,n,t.group,!0);delete r.timers.spread,e.emit({kind:`appeared`,who:r.id,at:n,why:`spread`})}}if(P(t,`webs`)&&(t.timers.web??1)<=0){t.timers.web=r.webs.every;let i=e.freeNeighbour(t.pos);i&&(n.webs.add(b(i)),e.emit({kind:`effect`,code:`web`,who:t.id,detail:b(i)}))}if(P(t,`heals others`)&&(t.timers.heal??1)<=0){t.timers.heal=r.healsOthers.every;let i=n.monsters.find(n=>n!==t&&n.alive&&n.hostile===t.hostile&&n.health<n.maxHealth&&y(n.pos,t.pos)<=r.healsOthers.range&&xa(e,t.pos,n.pos));i&&e.heal(i,S(e.random,r.healsOthers.amount),`${t.def.name}'s healing`)}}function ba(e,t){let n=t.x-e.x,r=t.y-e.y;return n===0&&r===0||n!==0&&r!==0&&Math.abs(n)!==Math.abs(r)?null:ee({x:0,y:0},{x:Math.sign(n),y:Math.sign(r)})}function xa(e,t,n){let r=t.x,i=t.y,a=Math.abs(n.x-t.x),o=-Math.abs(n.y-t.y),s=t.x<n.x?1:-1,c=t.y<n.y?1:-1,l=a+o;for(;;){if(r===n.x&&i===n.y)return!0;if((r!==t.x||i!==t.y)&&e.level.opaque({x:r,y:i}))return!1;let u=2*l;u>=o&&(l+=o,r+=s),u<=a&&(l+=a,i+=c)}}function Sa(e){return`${e.kind}:${e.type}`}var Ca=e=>e.replace(/([A-Z])/g,` $1`).toLowerCase();function wa(e,t,n=`${t}s`){return e===1?t:`${e} ${n}`}function W(e){return/^[aeiou]/i.test(e)?`an ${e}`:`a ${e}`}function Ta(e){return e>=0?`+${e}`:`${e}`}function Ea(e){switch(e.kind){case`weapon`:return`${e.quality} ${Ta(e.enchantment)} ${M(e.type).name}${e.cursed?` (cursed)`:``}`;case`armour`:return`${Ta(e.enchantment)} ${A.armour[e.type].name}${e.cursed?` (cursed)`:``}`;case`shield`:return`${Ta(e.enchantment)} ${A.shields[e.type].name}${e.cursed?` (cursed)`:``}`;case`potion`:return e.type===`oil`?`flask of lantern oil`:`potion of ${Ca(e.type)}`;case`scroll`:return`scroll of ${Ca(e.type)}`;case`wand`:return`wand of ${Ca(e.type)} (${e.charges})`;case`ring`:return`ring of ${Ca(e.type)}${e.amount?` ${Ta(e.amount)}`:``}${e.cursed?` (cursed)`:``}`;case`gem`:return e.type;case`glass`:return`${e.type} glass`;case`ammo`:return k.ammunition[e.type].name;default:return e.type}}function Da(e,t){let n=t.known.has(Sa(e)),r=t.called.get(Sa(e)),i=e.count;switch(e.kind){case`weapon`:{let t=M(e.type).name;return e.known?W(`${e.quality} ${Ta(e.enchantment)} ${t}`):W(t)}case`armour`:return e.known?W(`${Ta(e.enchantment)} ${A.armour[e.type].name}`):A.armour[e.type].name;case`shield`:return e.known?W(`${Ta(e.enchantment)} ${A.shields[e.type].name}`):W(A.shields[e.type].name);case`potion`:{let a=t.appearances.potion[e.type];if(e.type===`oil`)return i===1?`a flask of lantern oil`:`${i} flasks of lantern oil`;if(n)return i===1?`a potion of ${Ca(e.type)}`:`${i} potions of ${Ca(e.type)}`;let o=i===1?W(`${a} potion`):`${i} ${a} potions`;return r?`${o} called ${r}`:o}case`scroll`:{let a=t.appearances.scroll[e.type];if(n)return i===1?`a scroll of ${Ca(e.type)}`:`${i} scrolls of ${Ca(e.type)}`;let o=i===1?`a scroll labelled ${a}`:`${i} scrolls labelled ${a}`;return r?`${o} called ${r}`:o}case`wand`:{if(n)return`a wand of ${Ca(e.type)} (${e.charges})`;let i=W(`${t.appearances.wand[e.type]} wand`);return r?`${i} called ${r}`:i}case`ring`:{if(n)return`a ring of ${Ca(e.type)}${e.amount?` ${Ta(e.amount)}`:``}`;let i=W(`${t.appearances.ring[e.type]} ring`);return r?`${i} called ${r}`:i}case`gem`:{let t=j.gems[e.type].colour;return n?i===1?W(e.type):`${i} ${e.type===`topaz`?`topazes`:`${e.type}s`}`:i===1?W(`${t} stone`):`${i} ${t} stones`}case`glass`:return n?i===1?`a piece of ${e.type} glass`:`${i} pieces of ${e.type} glass`:i===1?W(`${e.type} stone`):`${i} ${e.type} stones`;case`rock`:return wa(i,`a rock`,`rocks`);case`ammo`:{let t=k.ammunition[e.type].name;return i===1?W(t):`${i} ${t}s`}case`touchstone`:return`a touchstone`;case`amulet`:return`the Amulet of Yoblled`}}function Oa(e,t){return{uid:e.uid,shown:Da(e,t),real:Ea(e)}}var ka=class{seed;random;prospector;factory;appearances;known=new Set;called=new Map;levels=new Map;record={kills:new Map,damageTaken:new Map,identified:[],obelisksRead:0,skillsImproved:0,levels:[],met:new Map};turn=0;depth=1;ending=null;lastSkill=null;amuletTaken=!1;visible=new Set;lineOfSight=new Set;actionEvents=0;monstersDetected=!1;#e;#t;#n=0;#r=0;#i=[];#a=0;#o=[];#s=new Map;#c=null;#l=[];constructor(e){this.seed=e.seed>>>0,this.random=new te(this.seed),this.appearances=new Et(new te(this.seed^0x5eed1e55)),this.factory=new Ot(this.random),this.#e=e.makeLevel,this.#t=e.noLateArrivals!==!0,this.prospector=kn(this.random,e.stats);for(let e of Ct)this.known.add(e);e.noKit||this.#O();let t=this.#C(1);this.prospector.pos={...t.arrival},this.emit({kind:`started`,seed:this.seed,stats:{...this.prospector.stats}}),this.updateSight()}act(e){if(this.#i=[],this.ending)return this.emit({kind:`blocked`,why:`cannot`}),this.#i;this.monstersDetected=!1;let t=this.prospector;if(e.kind===`stance`){let n=t.second,r=fr(this,e.to);this.actionEvents=this.#i.length,r&&n!==null&&(t.second=null,--t.actionPoints,this.#u())}else if(e.kind===`rest`&&t.stance===`allOut`)Ti(this,{kind:`wait`}),this.actionEvents=this.#i.length,--t.actionPoints,this.#u();else if(e.kind===`rest`&&t.stance!==`steady`)this.emit({kind:`blocked`,why:`notSteady`}),this.actionEvents=this.#i.length;else if(e.kind===`rest`)this.#d(),this.actionEvents=this.#i.length;else{let n=t.second,r=_r(t,e),i=e.kind===`wield`&&n===null&&yr(t),a=Ti(this,e);this.actionEvents=this.#i.length,a>0&&((e.kind===`move`||e.kind===`attack`)&&(t.facing=e.direction),n===null?r!==null&&!this.ending?(t.second=r,this.emit({kind:`secondAction`,after:r})):i||(t.actionPoints-=a,this.#u()):(t.second=null,vr(this,n),t.actionPoints-=a,this.#u()))}return this.updateSight(),this.#i}#u(){let e=this.prospector;for(;!this.ending;)if(e.actionPoints>=1){if(Ut(e))break;--e.actionPoints,this.#g(e)}else this.#m()}restRisk(){let e=this.prospector,t=O.rest,n=this.turn-e.lastRestTurn>=t.safeAfter?0:e.restsInARow;if(n===0||this.safeToRest())return{percent:0,word:`safe`};let r=t.snore,i=Math.max(r.min,r.step*n-r.lessPer10Sneaking*Math.floor(R(e,`sneaking`)/10));return{percent:i,word:i<t.veryRiskyFrom?`risky`:`veryRisky`}}#d(){let e=this.prospector,t=O.rest,n=e.maxHealth*t.cap;if(e.health>=n){this.emit({kind:`blocked`,why:`notHurt`});return}if(this.#f()){this.emit({kind:`blocked`,why:`monsterInView`});return}let r=this.restRisk();e.restsInARow=r.percent===0?1:e.restsInARow+1,r.percent>0&&C(this.random,r.percent/100)&&this.#p();let i=e.maxHealth*L(e,`constitution`)*t.healPercentPerConstitution/100/t.turns,a=0,o=0,s=0,c=`done`;for(;a<t.turns&&!this.ending;){let t=e.health;if(--e.actionPoints,this.#u(),a++,this.ending)break;if(e.health<t){c=`hit`;break}s+=i;let r=Math.min(Math.floor(s*10+1e-9),Math.floor((n-e.health)*10+1e-9))/10;if(r>0&&(s-=r,e.health=w(e.health+r),o=w(o+r)),e.health>=w(n)||n-e.health<.1){c=`healed`;break}if(this.updateSight(),this.#f()){c=`monster`;break}}e.lastRestTurn=this.turn,o>0&&this.emit({kind:`healed`,who:`prospector`,amount:o,health:e.health,cause:`rest`}),this.emit({kind:`rested`,turns:a,healed:o,ended:c})}safeToRest(){let e=this.prospector,t=mt.doors.safeRest;if(this.#c&&this.#a<=t.stairsTurns&&y(e.pos,this.#c)<=t.stairsWithin)return!0;let n=this.level,r=new Set([b(e.pos)]),i=[e.pos],a=!1;for(let e=0;e<i.length;e++){if(i.length>t.regionMost)return!1;let o=i[e];for(let e of h){let t=g(o,m[e]),s=b(t);r.has(s)||(r.add(s),n.closedDoors.has(s)&&(a=!0),(n.walkable(t)||n.square(t)===`chasm`)&&i.push(t))}}return a?!n.monsters.some(e=>e.alive&&e.conditions.asleep===0&&r.has(b(e.pos))):!1}#f(){return this.level.monsters.some(e=>e.alive&&this.sees(e))}#p(){let e=this.prospector,t=O.rest.snore;this.emit({kind:`snored`}),this.wakeAround(e.pos,t.wakeRange,`a loud snore`);for(let n of this.level.monsters)n.alive&&n.conditions.asleep===0&&y(n.pos,e.pos)<=t.hearRange&&(n.lastSeen={...e.pos},n.noticed=!0)}#m(){let e=this.level;for(let t of[...e.monsters])if(t.alive&&!this.ending)for(t.actionPoints+=t.speed;t.alive&&t.actionPoints>=1&&!this.ending;)--t.actionPoints,Ut(t)&&t.downed===0?aa(this,t):this.#g(t);if(this.ending||(this.#b(),this.#x(),this.#v(),br(this),ti(this),this.ending))return;for(let t of e.monsters)t.alive&&this.#y(t);this.#S(),this.#h();for(let t=e.monsters.length-1;t>=0;t--)e.monsters[t].alive||e.monsters.splice(t,1);this.turn++,this.#a++;let t=this.prospector;t.actionPoints+=Xn(t),this.#o=[],this.#E(e=>xa(this,e.pos,t.pos))}#h(){let e=this.level;for(let t=this.#l.length-1;t>=0;t--){let n=this.#l[t];if(n.depth!==this.depth||this.turn<n.at)continue;let r=this.#c??e.arrival,i=e.walkable(r)&&!e.monsterAt(r)&&!this.isProspectorAt(r)?r:this.freeNeighbour(r);i&&(this.#l.splice(t,1),n.monster.pos={...i},n.monster.actionPoints=0,e.monsters.push(n.monster),this.emit({kind:`followed`,who:n.monster.id,up:n.monster.cameFromDepth!==void 0&&n.monster.cameFromDepth>this.depth}))}}#g(e){let t=e.conditions;for(let n of[`asleep`,`paralysed`,`stunned`]){let r=t[n];r>0&&Number.isFinite(r)&&(t[n]=r-1,r-1==0&&this.emit({kind:`recovered`,who:e.id,condition:n}))}}#_(e){let t=e.conditions,n=[[`confused`,t.confused],[`blind`,t.blind],[`hallucinating`,t.hallucinating],[`fleeing`,t.fleeing],[`levitating`,t.levitating]];for(let[r,i]of n)i>0&&Number.isFinite(i)&&(t[r]=i-1,i-1==0&&this.emit({kind:`recovered`,who:e.id,condition:r}));if(t.bleeds.length>0){let n=t.bleeds.reduce((e,t)=>e+t.amount,0),r=t.bleeds.some(e=>e.byProspector);for(let e of t.bleeds)e.turns--;t.bleeds=t.bleeds.filter(e=>e.turns>0),t.bleeds.length===0&&this.emit({kind:`recovered`,who:e.id,condition:`bleeding`}),e.id===`prospector`?this.hurtProspector(n,`bleeding`,null):this.hurtMonster(e,n,`bleeding`,r)}}#v(){let e=this.prospector,t=e.conditions.levitating>0;if(this.#_(e),this.ending||t&&e.conditions.levitating===0&&this.level.square(e.pos)===`chasm`&&(Pi(this,`fell`),this.ending))return;for(let t of e.boosts)t.turns--;for(let t of e.boosts.filter(e=>e.turns<=0))this.emit({kind:`statChanged`,stat:t.stat,by:-t.amount,why:`${t.source} wore off`});e.boosts.splice(0,e.boosts.length,...e.boosts.filter(e=>e.turns>0)),e.nightSight>0&&--e.nightSight===0&&this.emit({kind:`recovered`,who:`prospector`,condition:`nightSight`}),e.speedBoost>0&&--e.speedBoost===0&&this.emit({kind:`recovered`,who:`prospector`,condition:`hasted`});let n=this.monster(e.conditions.swallowedBy);if(n){e.pos={...n.pos};let t=P(n,`swallows`)?F.swallows:F.engulfs;if(this.hurtProspector(S(this.random,t),jr(n.def.name),n.kind),this.ending)return}else e.conditions.swallowedBy&&(e.conditions.swallowedBy=null);let r=e.conditions.heldBy;if(r&&r!==`web`){let t=this.monster(r);(!t||y(t.pos,e.pos)>1)&&(e.conditions.heldBy=null,this.emit({kind:`recovered`,who:`prospector`,condition:`held`}))}Nn(e).some(e=>e.type===`regeneration`)&&(e.regenCounter++,e.regenCounter>=j.rings.regeneration.every&&(e.regenCounter=0,this.heal(e,1,`ring of regeneration`))),this.spot(R(e,`intuition`),`intuition`),e.lanternDimmed=this.level.monsters.some(t=>t.alive&&P(t,`dims lantern`)&&y(t.pos,e.pos)<=F.dimsLanternRange)}#y(e){if(this.#_(e),e.alive){for(let t of Object.keys(e.timers))e.timers[t]--;e.timers.slowed!==void 0&&e.timers.slowed<=0&&(delete e.timers.slowed,e.speed=e.baseSpeed),e.scattering>0&&e.scattering--,P(e,`regenerates`)&&(e.downed>0?(e.downed--,e.downed===0&&(e.health=w(e.maxHealth/2),this.emit({kind:`effect`,code:`getsUp`,who:e.id,value:e.health}))):e.health<e.maxHealth&&(e.health=Math.min(e.maxHealth,w(e.health+F.regenerates.perTurn)))),e.conditions.fleeing>0&&e.def.behaviour===`clever`&&this.turn%F.cleverHealEvery===0&&(e.health=Math.min(e.maxHealth,e.health+1)),e.conditions.fleeing===1/0&&e.health>e.maxHealth*F.returnAbove&&(e.conditions.fleeing=0,this.emit({kind:`recovered`,who:e.id,condition:`fleeing`}))}}#b(){if(this.#o.length===0)return;let e=this.level,t=new Set(this.#o.map(t=>e.room(t)).filter(e=>e>=0)),n=p.placement.fightNoisePassageRange;for(let r of e.monsters){if(!r.alive||r.conditions.asleep===0||Number.isFinite(r.conditions.asleep)||P(r,`guardian`))continue;let i=this.#o.some(t=>e.room(t)<0&&y(t,r.pos)<=n);(t.has(e.room(r.pos))||i)&&C(this.random,p.placement.fightNoise)&&this.wake(r,`the noise of fighting`)}}#x(){let e=this.prospector,t=R(e,`sneaking`),n=O.skills.sneakingWakeChance/100,r=Math.max(0,n*((100-t)/100)*Kn(e));for(let t of this.level.monsters){if(!t.alive||t.conditions.asleep===0||Number.isFinite(t.conditions.asleep)||P(t,`guardian`))continue;let n=y(t.pos,e.pos);P(t,`never surprised`)&&n<=F.neverSurprisedRange?this.wake(t,`it is never surprised`):n<=O.skills.sneakingRange&&C(this.random,r)&&this.wake(t,`it heard the prospector`)}}#S(){if(!this.#t||!C(this.random,p.placement.lateArrivalChance))return;let e=this.level,t=e.every((t,n)=>t===`floor`&&!this.lineOfSight.has(b(n))&&!e.monsterAt(n));if(t.length===0)return;let n=t[this.random.int(0,t.length-1)],r=this.spawn(Yt(this.random,this.depth),n,this.newGroup(),!0);this.emit({kind:`appeared`,who:r.id,at:n,why:`arrived`})}get level(){return this.#C(this.depth)}#C(e){let t=this.levels.get(e);return t||(t=this.#e(e,new te((this.seed^Math.imul(e,0x9e3779b1))>>>0),this),this.levels.set(e,t)),t}changeLevel(e,t,n){let r=this.prospector,i=this.level;if(t===`stairs`)for(let t of[...i.monsters])!t.alive||!t.hostile||!t.noticed||t.conditions.asleep>0||t.def.behaviour===`trap`||t.speed<=0||y(t.pos,r.pos)>1||!Ut(t)||(i.monsters.splice(i.monsters.indexOf(t),1),t.cameFromDepth=this.depth,this.#l.push({monster:t,depth:e,at:this.turn+mt.stairsFollow.delay}));this.record.levels.push({depth:this.depth,turns:this.#a,healthOnLeaving:r.health}),this.#a=0,this.#w(i),e>this.depth&&n&&t===`stairs`&&this.#s.set(this.depth,n);let a=e<this.depth;this.depth=e;let o=this.level,s;s=a?(n&&i.stairsBack.get(b(n)))??this.#s.get(e)??o.every(e=>e===`stairsDown`)[0]??o.arrival:t===`stairs`?(n&&i.stairsLead.get(b(n)))??o.arrival:this.randomFreeSquare(o)??o.arrival;let c=o.monsterAt(s);if(c){let e=h.map(e=>g(s,m[e])).find(e=>o.walkable(e)&&!o.monsterAt(e));e&&(c.pos=e)}r.pos={...s},this.#c=t===`stairs`?{...s}:null,r.conditions.heldBy=null,r.conditions.inPit=0,this.emit({kind:`changedLevel`,depth:e,how:t}),e>r.deepest&&(r.deepest=e,this.emit({kind:`newDeepest`,depth:e}),this.gainExperience(O.experience.newDeepestPerLevel*e,`reaching level ${e}`),this.rollSkills()),this.updateSight()}#w(e){let t=O.lantern.memoryKeep+R(this.prospector,`cartography`)/100;if(!(t>=1))for(let n of[...e.seen])C(this.random,t)||e.seen.delete(n)}randomFreeSquare(e=this.level){let t=e.every((t,n)=>(t===`floor`||t===`corridor`)&&!e.monsterAt(n)&&!(e===this.level&&this.isProspectorAt(n)));return t.length>0?t[this.random.int(0,t.length-1)]:null}freeNeighbour(e){let t=h.map(t=>g(e,m[t])).filter(e=>this.level.walkable(e)&&!this.level.monsterAt(e)&&!this.isProspectorAt(e));return t.length>0?t[this.random.int(0,t.length-1)]:null}isProspectorAt(e){return this.prospector.pos.x===e.x&&this.prospector.pos.y===e.y}updateSight(){let e=this.prospector,t=this.level;if(this.lineOfSight=e.conditions.swallowedBy?new Set([b(e.pos)]):xn(e.pos,e=>t.opaque(e),40),e.conditions.blind>0||e.conditions.swallowedBy)this.visible=new Set([b(e.pos)]);else{let n=Yn(e);this.visible=new Set;let r=xn(e.pos,e=>t.opaque(e),40,e=>t.square(e)===`door`);for(let i of r){let[r,a]=i.split(`,`).map(Number),o={x:r,y:a};(t.lit(o)||t.spilled(o)||y(o,e.pos)<=n)&&this.visible.add(i)}}for(let e of this.visible)t.seen.add(e);for(let e of this.visible)t.detectedStones.has(e)&&!t.items.get(e)?.some(e=>e.kind===`gem`||e.kind===`glass`)&&t.detectedStones.delete(e);this.#T(),this.#E(e=>this.lineOfSight.has(b(e.pos)))}#T(){if(!(this.prospector.conditions.hallucinating>0))for(let e of this.level.monsters)e.alive&&!e.hidden&&this.visible.has(b(e.pos))&&!this.record.met.has(e.kind)&&this.record.met.set(e.kind,{depth:this.depth,turn:this.turn})}#E(e){let t=this.prospector,n=this.level;if(!t.conditions.swallowedBy){for(let r of n.monsters)if(!(!r.alive||r.hidden||!Ut(r)||r.conditions.blind>0)&&y(r.pos,t.pos)<=F.noticeRange&&e(r)&&(r.lastSeen={...t.pos},!r.noticed&&(r.noticed=!0,this.emit({kind:`noticed`,who:r.id}),r.def.behaviour===`pack`)))for(let e of n.monsters)e!==r&&e.alive&&e.group===r.group&&Ut(e)&&!e.noticed&&(e.noticed=!0,e.lastSeen={...t.pos})}}sees(e){return this.monstersDetected||!e.hidden&&this.visible.has(b(e.pos))}spot(e,t){let n=this.prospector,r=this.level;for(let t of h){let i=g(n.pos,m[t]),a=r.traps.get(b(i));a&&!a.found&&C(this.random,e/100)&&(a.found=!0,this.emit({kind:`trapFound`,trap:a.kind,at:i}),this.tick(`intuition`)),r.square(i)===`secretDoor`&&C(this.random,e/100)&&(r.setSquare(i,`door`),this.emit({kind:`secretDoorFound`,at:i}),this.tick(`intuition`))}for(let i of r.monsters){if(!i.alive||!i.hidden)continue;let r=y(i.pos,n.pos);P(i,`drops from ceiling`)&&r<=1?this.reveal(i):r<=(t===`intuition`?3:1)&&C(this.random,e/100)&&(this.reveal(i),this.tick(`intuition`))}}look(e){return e.lore===null&&(e.lore=C(this.random,R(this.prospector,`monsterLore`)/100),e.lore&&this.tick(`monsterLore`)),{id:e.id,name:e.def.name,letter:e.def.letter,attack:{base:e.stats.attackBase,learned:e.stats.attackLearned},defence:{base:e.stats.defenceBase,learned:e.stats.defenceLearned},health:e.lore?{now:e.health,most:e.maxHealth}:null,specials:e.lore?[...e.def.specials]:null,asleep:e.conditions.asleep>0,fleeing:e.conditions.fleeing>0}}reveal(e){e.hidden&&(e.hidden=!1,this.emit({kind:`appeared`,who:e.id,at:{...e.pos},why:`revealed`}))}monster(e){if(e)return this.level.monsters.find(t=>t.id===e&&t.alive)}newGroup(){return++this.#r}spawn(e,t,n,r=!1,i=this.level,a=this.random){let o=Jt(a,++this.#n,e,i.depth,t,n);if(r&&!P(o,`guardian`)&&(o.conditions.asleep=0),P(o,`carries gems`)&&C(a,F.carriesGems.chance)){let e=S(a,F.carriesGems.count),t=this.factory.withRandom(a);for(let n=0;n<e;n++)o.carried.push(t.randomStone(i.depth))}return i.monsters.push(o),o}wake(e,t){e.conditions.asleep!==0&&(e.conditions.asleep=0,this.emit({kind:`woke`,who:e.id,why:t}))}wakeAround(e,t,n){for(let r of this.level.monsters)r.alive&&!P(r,`guardian`)&&y(r.pos,e)<=t&&this.wake(r,n)}fightAt(e){this.#o.push({...e})}hurtProspector(e,t,n,r=0){let i=this.prospector,a=w(e);i.health=w(i.health-a),n&&this.record.damageTaken.set(n,w((this.record.damageTaken.get(n)??0)+a)),this.emit({kind:`damaged`,who:`prospector`,amount:a,health:i.health,cause:t,...r>0?{soaked:w(r)}:{}}),i.health<=0&&this.die(t)}hurtMonster(e,t,n,r){if(!e.alive)return;let i=w(t);e.downed>0?this.killMonster(e,n,r):(e.health=w(e.health-i),this.emit({kind:`damaged`,who:e.id,amount:i,health:e.health,cause:n}),e.health>0||(P(e,`regenerates`)?(e.health=0,e.downed=S(this.random,F.regenerates.downFor),this.emit({kind:`condition`,who:e.id,condition:`stunned`,turns:e.downed,cause:`it falls, but it is not dead yet`})):this.killMonster(e,n,r)))}killMonster(e,t,n){if(!e.alive)return;e.alive=!1,e.health=Math.min(e.health,0),this.emit({kind:`died`,who:e.id,cause:t});for(let t of e.carried.splice(0))this.level.addItem(e.pos,t);let r=this.prospector;r.conditions.swallowedBy===e.id&&(r.conditions.swallowedBy=null,r.pos={...e.pos},this.emit({kind:`recovered`,who:`prospector`,condition:`swallowed`})),r.conditions.heldBy===e.id&&(r.conditions.heldBy=null,this.emit({kind:`recovered`,who:`prospector`,condition:`held`})),n&&(this.record.kills.set(e.kind,(this.record.kills.get(e.kind)??0)+1),this.gainExperience(e.stats.experience,`killing ${e.def.name}`))}heal(e,t,n){let r=e.health;e.health=w(Math.min(e.maxHealth,e.health+t));let i=w(e.health-r);return i>0&&this.emit({kind:`healed`,who:e.id,amount:i,health:e.health,cause:n}),i}poison(e,t){let n=j.potions.poison.damage,r=this.prospector;this.resists()?this.emit({kind:`effect`,code:`poisonResisted`,who:`prospector`}):(r.boosts.push({source:`poison`,stat:`strength`,amount:-1,turns:j.potions.poison.turns}),this.emit({kind:`condition`,who:`prospector`,condition:`poisoned`,turns:j.potions.poison.turns,cause:e}),this.emit({kind:`statChanged`,stat:`strength`,by:-1,why:`poison`}),this.hurtProspector(S(this.random,n),e,t))}resists(){return C(this.random,qn(this.prospector)/100)}tick(e){this.prospector.skills[e].ticked=!0,this.lastSkill=e}gainExperience(e,t){if(e<=0)return;let n=this.prospector;for(n.experience+=e,this.emit({kind:`experience`,amount:e,total:n.experience,why:t});n.experience>=Jn(n.level+1);)this.#D()}#D(){let e=this.prospector;e.level++;let t=O.health.perLevelConstitution*(L(e,`constitution`)-10),n=Math.max(O.health.perLevelLeast,S(this.random,O.health.perLevel)),r=w(Math.max(1,n+t));e.maxHealth=w(e.maxHealth+r),e.health=e.maxHealth,this.emit({kind:`levelledUp`,level:e.level,healthGained:r}),this.rollSkills();let i=O.stats,a=(t,n)=>{n>=i.useGainHits&&e.rolled[t]+e.useGains[t]<i.useGainCap&&C(this.random,i.useGainChance)&&(e.stats[t]++,e.useGains[t]++,this.emit({kind:`statChanged`,stat:t,by:1,why:`use`}))};a(`strength`,e.strengthHits),a(`dexterity`,e.dexterityHits),e.strengthHits=0,e.dexterityHits=0}rollSkills(){let e=this.prospector;for(let[t,n]of Object.entries(e.skills))if(n.ticked&&(n.ticked=!1,this.random.int(1,100)>n.learned)){let e=n.learned;n.learned+=S(this.random,O.skills.growth),this.record.skillsImproved++,this.emit({kind:`skillImproved`,skill:t,part:`learned`,from:e,to:n.learned})}}get knowledge(){return{appearances:this.appearances,known:this.known,called:this.called}}name(e){return Oa(e,this.knowledge)}identify(e,t,n=!1){let r=Sa(e);this.known.has(r)||(this.known.add(r),this.record.identified.push(r),this.emit({kind:`identified`,what:this.name(e).shown,how:t}),n&&this.gainExperience(O.experience.identifyByUse,`learning what something is`))}isKnown(e){return this.known.has(Sa(e))}score(e){let t=this.prospector,n=O.score.perLevel*t.deepest,r=0;for(let e of t.bag)e.kind===`gem`&&(r+=j.gems[e.type].value*e.count);let i=e?O.score.amuletEscape:0;return{deepest:t.deepest,depthPoints:n,gems:r,amulet:i,total:n+r+i}}die(e){if(this.ending)return;let t=`killed by ${e} on level ${this.depth}`;this.emit({kind:`died`,who:`prospector`,cause:t}),this.ending={how:`died`,cause:t,score:this.score(!1)},this.record.levels.push({depth:this.depth,turns:this.#a,healthOnLeaving:this.prospector.health}),this.emit({kind:`ended`,how:`died`,cause:t,score:this.ending.score})}win(){if(this.ending)return;let e=`escaped through the portal with the Amulet of Yoblled`;this.ending={how:`won`,cause:e,score:this.score(!0)},this.record.levels.push({depth:this.depth,turns:this.#a,healthOnLeaving:this.prospector.health}),this.emit({kind:`ended`,how:`won`,cause:e,score:this.ending.score})}takeAmulet(){if(this.amuletTaken)return;this.amuletTaken=!0;let e=this.level;for(let t of e.every(e=>e===`ironDoor`))e.setSquare(t,`door`);this.emit({kind:`effect`,code:`ironDoorsOpen`});for(let t of e.monsters)t.alive&&P(t,`guardian`)&&(this.wake(t,`the amulet was taken`),t.noticed=!0,t.lastSeen={...this.prospector.pos});this.emit({kind:`effect`,code:`portalAwake`})}emit(e){this.#i.push(e)}#O(){let e=this.prospector;for(let t of O.startingKit)if(t.kind===`weapon`){let n=t.id;if(t.best){let r=t.best.map(t=>Bn(e,M(t))),i=Math.max(...r),a=t.best.filter((e,t)=>r[t]===i);n=a[this.random.int(0,a.length-1)]}let r=this.factory.weapon(n,1,{quality:t.quality,enchantment:t.enchantment??0,known:t.known??!0});e.bag.push(r),t.wielded?e.wielded=r.uid:e.wielded!==null&&(e.previousWielded=r.uid)}else if(t.kind===`armour`){let n=this.factory.armour(t.id,{enchantment:t.enchantment??0,known:t.known??!0});e.bag.push(n),t.worn&&(e.armour=n.uid)}else t.kind===`potion`?e.bag.push(this.factory.randomPotion(1)):t.kind===`rock`&&e.bag.push(this.factory.rock(t.count??1))}},Aa={n:`north`,s:`south`,e:`east`,w:`west`,ne:`northeast`,nw:`northwest`,se:`southeast`,sw:`southwest`};function ja(e){if(!e)return null;let t=e.toLowerCase().replace(/[-_ ]/g,``);return h.includes(t)?t:Aa[t]??null}var Ma=[`Commands, one per line. Items in the bag are named by letter.`,`  move <dir>            step, or attack whatever is there (dir: n s e w ne nw se sw, or in full)`,`  attack <dir>          attack without moving (a spear reaches 2 squares)`,`  wait | search         one turn, searching around you`,`  rest                  rest up to 10 turns to heal`,`  pickup [n]            pick up everything here, or the nth thing listed under "Here"`,`  pickup auto           pick up everything here that you did not drop yourself`,`  drop <l> [count]      drop an item`,`  wield <l> | wield nothing`,`  wear <l>   takeoff <l>   puton <l>   remove <l>`,`  drink <l> | drink well`,`  read <l> [<l>]       read a scroll; name a second item for identify | read obelisk`,`  zap <l> <dir|down>    throw <l> <dir>    fire <dir> [l]`,`  dig <dir>             dig sideways with the pick`,`  stance <name>         guard, steady, attack or allout (no turn)`,`  close <dir>           close the door next to you`,`  jam <dir>             jam the closed door next to you with the pick`,`  down | up             take the stairs`,`  call <l> <name>       name an unknown kind of item`,`  look <x> <y>          describe a square (no time)`,`  inventory | skills | map | help   (no time)`];function Na(e,t){let[n=``,...r]=e.trim().split(/\s+/).filter(Boolean).map(e=>e.toLowerCase()),i=e.trim().split(/\s+/).slice(1),a=e=>({ok:!0,command:{kind:`act`,action:e}}),o=e=>({ok:!1,error:e}),s=e=>{if(!e)return null;let n=t.prospector.bag.findIndex((t,n)=>Ln(n)===e);return n>=0?t.prospector.bag[n].uid:null},c=e=>i[e],l=(e,t)=>{let n=s(c(e));return n===null?o(`No item with the letter "${c(e)??``}". Type "inventory" to see the bag.`):t(n)},u=(e,t)=>{let n=ja(e);return n?t(n):o(`"${e??``}" is not a direction. Use n s e w ne nw se sw.`)};switch(n){case``:return o(`Type a command, or "help".`);case`move`:case`go`:return u(r[0],e=>a({kind:`move`,direction:e}));case`attack`:case`fight`:return u(r[0],e=>a({kind:`attack`,direction:e}));case`wait`:case`search`:return a({kind:`wait`});case`rest`:return a({kind:`rest`});case`pickup`:case`pick`:{let e=n===`pick`&&r[0]===`up`?r.slice(1):r;if(e.length===0)return a({kind:`pickUp`});if(e[0]===`auto`)return a({kind:`pickUp`,auto:!0});let i=Number(e[0]),s=t.level.itemsAt(t.prospector.pos),c=Number.isInteger(i)?s[i-1]:void 0;return c?a({kind:`pickUp`,item:c.uid}):o(`There is no thing ${e[0]} here.`)}case`drop`:return l(0,e=>{if(r[1]===void 0)return a({kind:`drop`,item:e});let t=Number(r[1]);return Number.isInteger(t)&&t>0?a({kind:`drop`,item:e,count:t}):o(`The count must be a whole number.`)});case`wield`:return r[0]===`nothing`||r[0]===`-`?a({kind:`wield`,item:null}):l(0,e=>a({kind:`wield`,item:e}));case`ready`:return r[0]===`nothing`||r[0]===`-`?a({kind:`ready`,item:null}):l(0,e=>a({kind:`ready`,item:e}));case`wear`:return l(0,e=>a({kind:`wear`,item:e}));case`takeoff`:return l(0,e=>a({kind:`takeOff`,item:e}));case`puton`:return l(0,e=>a({kind:`putOn`,item:e}));case`remove`:return l(0,e=>a({kind:`remove`,item:e}));case`drink`:return r[0]===`well`?a({kind:`drinkWell`}):l(0,e=>a({kind:`drink`,item:e}));case`read`:return r[0]===`obelisk`?a({kind:`readObelisk`}):l(0,e=>{if(i[1]===void 0)return a({kind:`read`,item:e});let t=s(i[1]);return t===null?o(`No item with the letter "${i[1]}".`):a({kind:`read`,item:e,target:t})});case`zap`:return l(0,e=>r[1]===`down`?a({kind:`zap`,item:e,aim:`down`}):u(r[1],t=>a({kind:`zap`,item:e,aim:t})));case`throw`:return l(0,e=>u(r[1],t=>a({kind:`throw`,item:e,direction:t})));case`fire`:return u(r[0],e=>i[1]===void 0?a({kind:`fire`,direction:e}):l(1,t=>a({kind:`fire`,direction:e,item:t})));case`dig`:return u(r[0],e=>a({kind:`dig`,direction:e}));case`stance`:{let e={guard:`guard`,steady:`steady`,attack:`attack`,allout:`allOut`}[(r[0]??``).toLowerCase()];return e?a({kind:`stance`,to:e}):o(`Which stance? guard, steady, attack or allout.`)}case`close`:return u(r[0],e=>a({kind:`close`,direction:e}));case`jam`:return u(r[0],e=>a({kind:`jam`,direction:e}));case`down`:case`descend`:case`>`:return a({kind:`descend`});case`up`:case`climb`:case`<`:return a({kind:`climb`});case`call`:{let e=i.slice(1).join(` `);return e?l(0,t=>a({kind:`call`,item:t,name:e})):o(`Give a name, such as "call b fizzy one".`)}case`look`:{let e=Number(r[0]),t=Number(r[1]);return!Number.isInteger(e)||!Number.isInteger(t)?o(`Look needs a square: "look x y", from the map's ruler.`):{ok:!0,command:{kind:`look`,at:{x:e,y:t}}}}case`inventory`:case`i`:return{ok:!0,command:{kind:`show`,what:`inventory`}};case`skills`:return{ok:!0,command:{kind:`show`,what:`skills`}};case`map`:return{ok:!0,command:{kind:`show`,what:`map`}};case`help`:case`?`:return{ok:!0,command:{kind:`show`,what:`help`}};default:{let e=ja(n);return e&&r.length===0?a({kind:`move`,direction:e}):o(`Unknown command "${n}". Type "help".`)}}}function Pa(e,t){let n=e=>{let n=t.prospector.bag.findIndex(t=>t.uid===e);if(n<0)throw Error(`No item ${e} in the bag`);return Ln(n)};switch(e.kind){case`move`:return`move ${e.direction}`;case`attack`:return`attack ${e.direction}`;case`wait`:return`search`;case`rest`:return`rest`;case`pickUp`:return e.auto?`pickup auto`:e.item===void 0?`pickup`:`pickup ${t.level.itemsAt(t.prospector.pos).findIndex(t=>t.uid===e.item)+1}`;case`drop`:return e.count===void 0?`drop ${n(e.item)}`:`drop ${n(e.item)} ${e.count}`;case`wield`:return e.item===null?`wield nothing`:`wield ${n(e.item)}`;case`ready`:return e.item===null?`ready nothing`:`ready ${n(e.item)}`;case`wear`:return`wear ${n(e.item)}`;case`takeOff`:return`takeoff ${n(e.item)}`;case`putOn`:return`puton ${n(e.item)}`;case`remove`:return`remove ${n(e.item)}`;case`drink`:return`drink ${n(e.item)}`;case`read`:return e.target===void 0?`read ${n(e.item)}`:`read ${n(e.item)} ${n(e.target)}`;case`zap`:return`zap ${n(e.item)} ${e.aim}`;case`throw`:return`throw ${n(e.item)} ${e.direction}`;case`fire`:return e.item===void 0?`fire ${e.direction}`:`fire ${e.direction} ${n(e.item)}`;case`descend`:return`down`;case`climb`:return`up`;case`readObelisk`:return`read obelisk`;case`drinkWell`:return`drink well`;case`dig`:return`dig ${e.direction}`;case`stance`:return`stance ${e.to===`allOut`?`allout`:e.to}`;case`close`:return`close ${e.direction}`;case`jam`:return`jam ${e.direction}`;case`call`:return`call ${n(e.item)} ${e.name}`}}var Fa={potion:`!`,scroll:`?`,wand:`/`,ring:`=`,gem:`*`,glass:`*`,rock:`*`,touchstone:`*`,weapon:`)`,ammo:`)`,armour:`[`,shield:`[`,amulet:`"`},Ia=new Set([`wall`,`secretDoor`,`door`,`ironDoor`,`lever`,`portcullis`]);function La(e,t){switch(e.square(t)){case`rock`:return` `;case`wall`:case`secretDoor`:{let n=n=>e.seen.has(b({x:n,y:t.y}))&&Ia.has(e.square({x:n,y:t.y}));return n(t.x-1)||n(t.x+1)?`-`:`|`}case`floor`:return`.`;case`corridor`:return`#`;case`door`:return e.doorState(t)===`open`?`+`:`=`;case`ironDoor`:return`+`;case`stairsUp`:return`<`;case`stairsDown`:return`>`;case`well`:return`{`;case`obelisk`:return`0`;case`chasm`:return`:`;case`portal`:return`O`;case`altar`:return`_`;case`portcullis`:return e.gates.get(b(t))?.open?`'`:`+`;case`lever`:return`\\`;case`scenery`:return`&`}}function Ra(e,t){let n=e.level,r=b(t),i=e.prospector;if(t.x===i.pos.x&&t.y===i.pos.y)return`@`;let a=e.visible.has(r);if(a||e.monstersDetected){let r=n.monsterAt(t);if(r&&e.sees(r))return r.def.letter}if(!n.seen.has(r))return n.detectedStones.has(r)?`*`:` `;if(a){let e=n.itemsAt(t),i=e[e.length-1];if(i)return Fa[i.kind];if(n.webs.has(r))return`%`}else if(n.detectedStones.has(r))return`*`;let o=n.traps.get(r);return o&&o.found||(n.digs.get(r)??0)>0?`^`:La(n,t)}function za(e){let t=e.level,n=t.width,r=t.height,i=-1,a=-1,o=(e,t)=>{n=Math.min(n,e),i=Math.max(i,e),r=Math.min(r,t),a=Math.max(a,t)};for(let e of[...t.seen,...t.detectedStones]){let[n,r]=e.split(`,`).map(Number);t.inside({x:n,y:r})&&o(n,r)}return o(e.prospector.pos.x,e.prospector.pos.y),{left:n,top:r,right:i,bottom:a}}function Ba(e){let{left:t,top:n,right:r,bottom:i}=za(e),a=`    `,o=[],s=[];for(let e=t;e<=r;e++)o.push(e%10==0?String(Math.floor(e/10)%10):` `),s.push(String(e%10));let c=[`${a}${o.join(``)}`.trimEnd(),`${a}${s.join(``)}`];for(let a=n;a<=i;a++){let n=``;for(let i=t;i<=r;i++)n+=Ra(e,{x:i,y:a});c.push(`${String(a).padStart(3)} ${n}`.trimEnd())}return c}var Va={guard:`Guard`,steady:`Steady`,attack:`Attack`,allOut:`All Out`,offBalance:`Off Balance`},Ha={wall:`Something solid is in the way.`,doorway:`You cannot go diagonally through a doorway.`,monster:`Something is in the way.`,held:`You are held fast and cannot get free.`,pit:`You try to climb out of the pit.`,swallowed:`You cannot do that from inside.`,bagFull:`Your bag is full.`,nothingHere:`There is nothing there.`,notHere:`You cannot do that here.`,cursed:`It is cursed and will not come off.`,twoHanded:`Your weapon needs both hands.`,noAmmo:`You have nothing to fire.`,outOfRange:`That is out of range.`,levitating:`You are floating and cannot reach.`,sealed:`The way up is sealed. There is no going home without the amulet.`,cannotDig:`You cannot dig there.`,alreadyRead:`You have already read this obelisk.`,dry:`The well is dry.`,noItem:`You have no such item.`,notHurt:`You are not hurt, so there is no need to rest.`,gateDown:`The portcullis is down.`,gateBlocked:`Something stands under the gate, so it will not come down.`,monsterInView:`You cannot rest with a monster in view.`,noDoor:`There is no door there to do that to.`,doorBlocked:`Something is in the doorway.`,noPick:`You need the pick to jam a door.`,stance:`You cannot change to that stance from here.`,notSteady:`You can only rest when Steady.`,cannot:`You cannot do that.`},Ua={asleep:`asleep`,paralysed:`paralysed`,stunned:`stunned`,confused:`confused`,blind:`blind`,hallucinating:`seeing things`,fleeing:`fleeing`,levitating:`floating`,held:`held`,swallowed:`swallowed`,inPit:`stuck in a pit`,bleeding:`bleeding`,poisoned:`poisoned`,slowed:`slowed`,hasted:`fast`,nightSight:`able to see in the dark`},Wa={alarm:()=>`An alarm rings out!`,amnesia:()=>`Your memory of this level fades.`,arrowBroke:()=>`The arrow breaks.`,breath:e=>`A blast of ${e}!`,cursesLifted:()=>`You feel as if someone is watching over you.`,destroyed:e=>`${G(e)} is destroyed.`,detectGems:(e,t)=>`You sense ${t} stones on this level.`,detectMonsters:(e,t)=>`You sense ${t} monsters on this level.`,enchanted:e=>`${G(e)} glows blue.`,getsUp:()=>`It gets back up!`,ironDoorsOpen:()=>`Somewhere, iron doors grind open.`,lit:()=>`The room fills with light.`,mapped:()=>`A map of the level forms in your mind.`,maxHealthUp:()=>`You feel healthier than ever.`,memoryDrained:()=>`You feel your skills slip away.`,misfire:()=>`The shot misfires.`,monsterFaster:()=>`It speeds up.`,poisonResisted:()=>`You shrug off the poison.`,portalAwake:()=>`The portal hums into life.`,recharged:e=>`${G(e)} is recharged.`,scrollsBurnt:(e,t)=>`${t} of your scrolls burn up!`,shattered:e=>`${G(e)} shatters.`,wandCrumbles:e=>`${G(e)} crumbles to dust.`,wandExploded:e=>`${G(e)} explodes!`,web:()=>`A web is spun.`,rusted:e=>`${G(e)} rusts.`,corroded:e=>`${G(e)} corrodes.`,honing:(e,t)=>`${G(e)} is sharper (sharpness ${t}).`,balancing:(e,t)=>`${G(e)} is better balanced (balance ${t}).`};function G(e){return e.charAt(0).toUpperCase()+e.slice(1)}function Ga(e){return Number.isInteger(e)?String(e):e.toFixed(1)}function Ka(e,t){if(t.dice.length===0)return`${e} ${Ga(t.total)} (no roll)`;let n=t.dice.join(`+`),r=[t.fumble?`fumble`:``,t.openEnded?`open-ended`:``].filter(Boolean).join(`, `);return`${e} d100 ${n} → ${Ga(t.total)}${r?` (${r})`:``}`}function qa(e){switch(e.kind){case`attacked`:return e.attacker===`prospector`?e.exchange.hit&&!e.exchange.selfHit?`good`:`plain`:e.exchange.hit?`bad`:`plain`;case`damaged`:case`died`:case`ended`:return e.kind===`ended`?e.how===`won`?`good`:`bad`:e.who===`prospector`?`bad`:`good`;case`condition`:case`stolen`:case`trapSprung`:case`snored`:case`cursedStuck`:return`bad`;case`levelledUp`:case`skillImproved`:return`grow`;case`signature`:case`perfectGuard`:case`secondAction`:return`good`;case`windUp`:return`bad`;case`statChanged`:return e.by>0?`grow`:`bad`;case`healed`:case`wellDrunk`:case`rested`:case`newDeepest`:case`experience`:return`good`;case`pickedUp`:case`identified`:case`gemSorted`:case`trapFound`:case`secretDoorFound`:case`obeliskRead`:case`appeared`:case`noticed`:case`digging`:return`found`;default:return`plain`}}var Ja=class{#e;#t=new Set;#n=new Map;constructor(e){this.#e=e}noteBefore(){this.#n=new Map;for(let e of this.#e.level.monsters)this.#n.set(e.id,{name:e.def.name,seen:e.alive&&this.#e.sees(e)})}describe(e){return this.describeWithTone(e).map(e=>e.text)}describeWithTone(e){this.#t=new Set;for(let t of e)t.kind===`attacked`&&(t.attacker===`prospector`||t.defender===`prospector`)&&(this.#t.add(t.attacker),this.#t.add(t.defender));let t=[];for(let n of e){let e=this.#s(n);e&&t.push({text:e,tone:qa(n)})}return t}#r(e){return this.#e.level.monsters.find(t=>t.id===e)}#i(e){return e===`prospector`||this.#t.has(e)||this.#a(e)}#a(e){let t=this.#r(e);return t!==void 0&&t.alive&&this.#e.sees(t)||this.#n.get(e)?.seen===!0}#o(e){return e===`prospector`?`you`:this.#a(e)?`the ${this.#r(e)?.def.name??this.#n.get(e)?.name??`something`}`:`something`}#s(e){switch(e.kind){case`started`:return`A new run, seed ${e.seed}. You go down the stairs into the dark.`;case`moved`:return null;case`blocked`:return Ha[e.why];case`attacked`:{let t=this.#o(e.attacker),n=this.#o(e.defender),r=e.exchange,i=r.selfHit?`fumbles and hits`:r.hit?`hits`:`misses`;return`${G(t)} ${e.attacker===`prospector`?r.selfHit?`fumble and hit yourself`:r.hit?`hit`:`miss`:i}${r.selfHit?e.attacker===`prospector`?``:` itself`:` ${n}`}${e.ranged?` with ${e.with}`:``}.${e.unseen?` An unseen attack.`:``}${r.critical?` A ${r.critical} critical!`:``} [${Ka(`attack`,r.attack)}; ${Ka(`defence`,r.defence)}; margin ${Ga(r.margin)}]`}case`damaged`:return e.who===`prospector`?`You take ${Ga(e.amount)} damage from ${e.cause}. Health ${N(e.health)}.`:this.#i(e.who)?`${G(this.#o(e.who))} takes ${Ga(e.amount)} damage.`:null;case`healed`:return e.who===`prospector`?`You heal ${Ga(e.amount)} from ${e.cause}. Health ${N(e.health)}.`:this.#i(e.who)?`${G(this.#o(e.who))} looks healthier.`:null;case`shieldBlocked`:return e.who===`prospector`?`Your shield takes the blow (${e.chance}% chance).`:`${G(this.#o(e.who))} blocks with a shield.`;case`condition`:{if(!this.#i(e.who))return null;let t=e.turns>0?` for ${e.turns} turns`:``;return e.who===`prospector`?`You are ${Ua[e.condition]}${t}, from ${e.cause}.`:`${G(this.#o(e.who))} is ${Ua[e.condition]}${t}.`}case`recovered`:return this.#i(e.who)?e.who===`prospector`?`You are no longer ${Ua[e.condition]}.`:`${G(this.#o(e.who))} is no longer ${Ua[e.condition]}.`:null;case`knockedBack`:return this.#i(e.who)?`${G(this.#o(e.who))} ${e.who===`prospector`?`are`:`is`} knocked back.`:null;case`died`:return e.who===`prospector`?`You die: ${e.cause}.`:this.#i(e.who)?`${G(this.#o(e.who))} dies.`:null;case`woke`:return e.who===`prospector`?`You wake up.`:this.#i(e.who)?`${G(this.#o(e.who))} wakes up.`:null;case`noticed`:return this.#i(e.who)?`${G(this.#o(e.who))} notices you.`:null;case`digging`:return this.#i(e.who)?`${G(this.#o(e.who))} starts digging.`:null;case`signature`:return Ya(e.move,e.who===`prospector`?``:this.#o(e.who),e.weapon);case`digBlow`:case`dugThrough`:return null;case`door`:{if(e.who===`prospector`)return{closed:`You close the door.`,opened:`You open the door.`,jammed:`You hammer a wedge into the door with the pick.`,unjammed:`You knock the wedge out of the door.`,bashed:``,broken:``}[e.how]||null;let t=this.#e.visible.has(`${e.at.x},${e.at.y}`)||this.#i(e.who);return e.how===`bashed`?t?`${G(this.#o(e.who))} bashes at the door.`:`You hear something bash at a door.`:e.how===`broken`?t?`${G(this.#o(e.who))} breaks the door down.`:`You hear a door splinter.`:e.how===`opened`&&t?`${G(this.#o(e.who))} opens the door.`:null}case`stance`:{let t=Va[e.to],n={chosen:e.to===`guard`?`You take Guard.`:e.to===`steady`?`You stand Steady.`:e.to===`attack`?`You go on the Attack.`:`You go ${t}.`,secondAction:e.to===`guard`?`You drop back into Guard.`:`You change to ${t}.`,tired:`You tire, and fall back into Guard.`,spent:`You are Off Balance.`,recovered:`You find your feet again.`,calm:`You settle back to Steady.`,stunned:`You lose your stance.`,thrownBack:`The blow throws you back into Guard.`},r=e.effect===`push`?` You drive them back.`:e.effect===`recover`?` Your next blow will land.`:e.effect===`finishingBlow`?` A finishing blow.`:``;return`${n[e.cause]??`You change to ${t}.`}${r}`}case`stanceEffect`:return e.effect===`push`?`You drive them back.`:e.effect===`finishingBlow`?`A finishing blow.`:e.effect===`perfectGuard`?`You watch for the blow.`:e.effect===`stepBack`?`You strike and step back.`:e.effect===`brace`?`You brace against the wall.`:null;case`oil`:return e.how===`spilt`?`Oil spreads across the floor.`:this.#e.visible.has(`${e.at.x},${e.at.y}`)?`The oil bursts into flame.`:`You hear a roar of flame.`;case`windUp`:return`${G(this.#o(e.who))} ${e.words}.`;case`baited`:return`${G(this.#o(e.who))} stops to grab the shiny stone.`;case`perfectGuard`:return`You turn ${this.#o(e.who)}'s blow back on it.`;case`secondAction`:return e.after===`allOut`?`One more action, then you are Off Balance, unless you drop to Guard.`:e.after===`attack`?`One more action, then you fall back into Guard.`:`One more action.`;case`unaware`:return`You catch ${this.#o(e.who)} unable to defend itself.`;case`followed`:return`${G(this.#o(e.who))} follows you ${e.up?`up`:`down`} the stairs.`;case`fled`:return this.#i(e.who)?`${G(this.#o(e.who))} turns to flee.`:null;case`appeared`:{if(!this.#i(e.who))return null;let t={summoned:`is summoned`,arrived:`arrives`,spread:`spreads`,split:`splits in two`,revealed:`was hiding here`}[e.why];return`${G(this.#o(e.who))} ${t}!`}case`teleported`:return e.who===`prospector`?`You feel yourself pulled elsewhere.`:this.#i(e.who)?`${G(this.#o(e.who))} vanishes.`:null;case`pickedUp`:return`${e.letter} - ${e.item.shown}.`;case`dropped`:return`You drop ${e.item.shown}.`;case`used`:return`You ${{drink:`drink`,read:`read`,zap:`zap`,throw:`throw`,fire:`fire`}[e.how]} ${e.item.shown}.`;case`equipped`:return`${{wield:`You wield`,ready:`You ready, to fire,`,wear:`You put on`,putOn:`You put on`,takeOff:`You take off`,remove:`You take off`}[e.how]} ${e.item.shown}.`;case`cursedStuck`:return`${G(e.item.shown)} is cursed. You cannot let go of it.`;case`identified`:return`You now know this is ${e.what} (from ${e.how}).`;case`effect`:{if(e.who&&e.who!==`prospector`&&!this.#i(e.who))return null;let t=Wa[e.code];return t?t(e.detail??``,e.value===void 0?``:String(e.value)):`Effect: ${e.code}${e.detail?` (${e.detail})`:``}.`}case`stolen`:return`${G(this.#o(e.by))} steals ${e.item.shown}!`;case`gemSorted`:return e.real?`${G(e.item.shown)}: a real gem (${e.how===`touchstone`?`the touchstone`:`gem knowledge`}).`:`${G(e.item.shown)}: only glass.`;case`levelledUp`:return`Welcome to experience level ${e.level}. You gain ${Ga(e.healthGained)} health.`;case`experience`:return`+${e.amount} experience for ${e.why} (total ${e.total}).`;case`skillImproved`:return`Your ${Xa(e.skill)} ${e.part===`base`?`base`:`learning`} rises from ${e.from} to ${e.to}.`;case`statChanged`:return`Your ${e.stat} ${e.by>0?`rises`:`falls`} by ${Math.abs(e.by)} (${e.why}).`;case`obeliskRead`:return`The obelisk's words give you ${e.gift===`knowledge`?`knowledge: ${e.detail}`:`a gift of ${e.gift}: ${Xa(e.detail)}`}.`;case`trapSprung`:return e.who!==`prospector`&&!this.#i(e.who)?null:`${G(this.#o(e.who))} ${e.who===`prospector`?`set`:`sets`} off a ${e.trap} trap!`;case`trapFound`:return`You find a ${e.trap} trap at ${e.at.x} ${e.at.y}.`;case`secretDoorFound`:return`You find a secret door at ${e.at.x} ${e.at.y}.`;case`wellDrunk`:return`You drink from the well and heal ${Ga(e.healed)}.${e.left>0?``:` The well runs dry.`}`;case`snored`:return`You snore! Monsters nearby may have heard.`;case`leverPulled`:return`You pull the lever. A portcullis ${e.open?`rises`:`comes down`}.`;case`rested`:{let t={done:``,healed:` You feel fully rested.`,monster:` A monster comes into view!`,hit:` Something hits you!`}[e.ended];return`You rest for ${e.turns} turns and heal ${Ga(e.healed)}.${t}`}case`dug`:return e.pit?`You dig a pit in ${e.turns} turns. A monster that walks into it is stuck.`:`You dig through in ${e.turns} turn${e.turns===1?``:`s`}.`;case`changedLevel`:return`${{stairs:`You take the stairs`,fell:`You fall`,dug:`You fall through the hole`}[e.how]} to level ${e.depth}.`;case`newDeepest`:return`Deeper than ever: level ${e.depth}.`;case`ended`:return e.how===`won`?`You escape with the Amulet of Yoblled! Score ${e.score.total}.`:`The run is over: ${e.cause}. Score ${e.score.total} (depth ${e.score.depthPoints}, gems ${e.score.gems}).`}}};function Ya(e,t,n){switch(e){case`parry`:return`Your ${n} parries the blow.`;case`cleave`:return`Your ${n} cleaves on into ${t}.`;case`stagger`:return`Your ${n} staggers ${t}.`;case`firstStrike`:return`Your ${n} strikes first at ${t}.`;case`trip`:return`Your ${n} trips ${t}.`;case`quick`:return`A quick second stab with your ${n}!`;default:return``}}function Xa(e){return e.replace(/([A-Z])/g,` $1`).toLowerCase()}var Za={about:`Feedback on the map as things happen: words that rise over a square, flashes, and phone vibration. A look and feel decision: Steve can change any of these. A blow shows one line: the critical's adjective if it was one, the strength word, then the damage, such as BRUTAL STRIKE 12. Strength words are chosen by the share of the victim's most health that one blow took; the prospector's heaviest are named by how they struck. Digging is seen as a lunge at the rock and a puff of grit each turn, and a bigger puff when it breaks through. Vibration patterns are milliseconds of buzz and pause, in turn; iPhones do not vibrate for web pages, so they get none. Words close together stack upwards by spacing.up pixels, and each later word in a turn starts staggerMs after the one before. Halos: a monster with a condition gets a coloured ring, one colour per family of conditions, listed in order of which shows when it has several. Looking at it names the condition and, the first time, what the colour means. Blows against the prospector use their own words (strengthAgainst), so a word says whose blow it was. In melee the attacker lunges lungeShare of the way to its target and back over lungeMs, reaching it lungePeak of the way through (the classic view's lunge in style.css peaks at the same 45%), and the status strip shakes for shakeMs when the prospector is hurt. Creatures slide from square to square over slideMs, or over one walking step when walking or running, whichever is shorter; teleports fade out and in. Words and lunges wait for the slide.`,strength:[{below:.25,word:`HIT`},{below:.5,word:`STRIKE`},{below:99,word:`BYKIND`}],words:{blocked:`BLOCKED`,knockedBack:`KNOCKED BACK`,digging:`DIGGING`},conditions:{asleep:`ASLEEP`,paralysed:`PARALYSED`,stunned:`STUNNED`,confused:`CONFUSED`,blind:`BLIND`,hallucinating:`SEEING THINGS`,fleeing:`FLEEING`,held:`HELD`,swallowed:`SWALLOWED`,inPit:`IN A PIT`,bleeding:`BLEEDING`,poisoned:`POISONED`,slowed:`SLOWED`,levitating:`FLOATING`},colours:{yourHit:`#ffd23a`,theirHit:`#ff3b3b`,critical:`#ffc21f`,condition:`#5fe8ff`,reward:`#7cff6b`,monsterFlash:`#ffffff`,prospectorFlash:`#ff3a5a`,healthBar:`#7cff6b`,healthBarLow:`#ff6a9a`,healthBarBack:`#2d1b4f`,blocked:`#b9a6c4`},riseMs:900,flashMs:260,lowHealth:.34,vibrate:{hurt:[40],criticalAgainst:[60,40,60],yourCriticalOrKill:[15],lowHealth:[80,120,80],levelUp:[20,40,40,40,60]},staggerMs:140,spacing:{across:70,up:20},halos:[{id:`still`,colour:`#4a7bff`,colourName:`Blue`,meaning:`it cannot act`},{id:`wild`,colour:`#ffe14a`,colourName:`Yellow`,meaning:`it is acting wildly`},{id:`stuck`,colour:`#b45cff`,colourName:`Purple`,meaning:`it is stuck`},{id:`hurting`,colour:`#ff4a4a`,colourName:`Red`,meaning:`it is losing health`},{id:`fleeing`,colour:`#ff9a3a`,colourName:`Orange`,meaning:`it is running away`}],strengthAgainst:[{below:.1,word:`SCRATCH`},{below:.25,word:`GRAZE`},{below:.5,word:`INJURY`},{below:99,word:`WOUND`}],lungeMs:140,lungeShare:.35,lungePeak:.45,shakeMs:320,slideMs:110,strengthByKind:{about:`The prospector's heaviest blows, half or more of the victim's health, are named by how they struck.`,crush:`CRUSH`,slash:`SLASH`,pierce:`IMPALE`,other:`STRIKE`},criticalWords:{about:`The adjective that starts a blow's line when it is a critical, by the critical's level. A plain blow has none, so the adjective alone marks a critical (Steve, 21 Dec).`,light:`SOLID`,hard:`BRUTAL`,severe:`DEADLY`},grit:{about:`The puff of grit when rock is struck: how many bits, how far they fly in tiles, and for how long.`,bits:7,reach:.6,ms:420,colour:`#b9a6c4`,mostBlows:5}},Qa=Za.halos;function $a(e){let t=e.conditions,n=e=>e.filter(([e])=>e).map(([,e])=>e);return{still:n([[t.asleep>0,`asleep`],[t.paralysed>0,`paralysed`],[t.stunned>0,`stunned`],[(e.downed??0)>0,`knocked down`]]),wild:n([[t.confused>0,`confused`],[t.blind>0,`blind`],[t.hallucinating>0,`seeing things`],[(e.distracted??0)>0,`distracted`]]),stuck:n([[t.heldBy!==null,`held`],[t.swallowedBy!==null,`swallowed`],[t.inPit>0,`stuck in a pit`],[e.speed!==void 0&&e.baseSpeed!==void 0&&e.speed<e.baseSpeed,`slowed`]]),hurting:n([[t.bleeds.length>0,`bleeding`]]),fleeing:n([[t.fleeing>0,`running away`]])}}var eo={"stuck in a pit":`in a pit`,"running away":`fleeing`};function to(e){let t=$a(e),n=Qa.flatMap(e=>(t[e.id]??[]).map(t=>({word:(eo[t]??t).toUpperCase(),colour:e.colour})));return e.conditions.levitating>0&&n.push({word:`FLOATING`,colour:null}),n}function no(e){let t=$a(e);return Qa.find(e=>(t[e.id]?.length??0)>0)??null}function ro(e){return Object.values($a(e)).flat()}function io(e,t){let n=no(e);return!n||t.has(n.id)?null:(t.add(n.id),`${n.colourName} halo: ${n.meaning}.`)}var ao={rock:`solid rock`,wall:`a wall`,floor:`floor`,corridor:`a passage`,door:`a doorway`,secretDoor:`a wall`,stairsUp:`stairs up`,stairsDown:`stairs down`,well:`a health well`,obelisk:`an obelisk`,chasm:`a chasm`,ironDoor:`an iron door`,portal:`a portal`,altar:`an altar`,portcullis:`a portcullis`,lever:`a lever on the wall`,scenery:`something in the way`},oo=[[`asleep`,`Asleep`],[`paralysed`,`Paralysed`],[`stunned`,`Stunned`],[`confused`,`Confused`],[`blind`,`Blind`],[`hallucinating`,`Seeing things`],[`levitating`,`Floating`],[`inPit`,`In a pit`]];function so(e){let t=e.prospector,n=[`Dlvl ${e.depth}`,`Turn ${e.turn}`,`HP ${N(t.health)}/${N(t.maxHealth)}`,`XL ${t.level} (${t.experience}/${Jn(t.level+1)})`,`Str ${L(t,`strength`)} Dex ${L(t,`dexterity`)} Con ${L(t,`constitution`)} Int ${L(t,`intelligence`)} Wis ${L(t,`wisdom`)}`],r=t.conditions;for(let[e,t]of oo)r[e]>0&&n.push(t);r.heldBy&&n.push(`Held`),r.swallowedBy&&n.push(`Swallowed`),r.bleeds.length>0&&n.push(`Bleeding`);let i=e.restRisk();return n.push(`Rest: ${i.word===`veryRisky`?`very risky`:i.word}${i.percent>0?` (${i.percent}%)`:``}`),n.join(`  `)}function co(e){let t=e.prospector,n=[],r=e.level.square(t.pos);r!==`floor`&&r!==`corridor`&&n.push(`You are on ${ao[r]}.`);let i=e.level.itemsAt(t.pos);return i.length===1?n.push(`Here: ${e.name(i[0]).shown}.`):i.length>1&&n.push(`Here: ${i.map((t,n)=>`${n+1}) ${e.name(t).shown}`).join(`; `)}.`),n}function lo(e){let t=e.prospector,n=[`Bag (${In(t)}/${Pn(t)} slots, the gem pouch as one):`];return t.bag.forEach((r,i)=>{let a=``;Vi(e,r)&&(a=t.wielded===r.uid?` (wielded)`:t.armour===r.uid?` (worn)`:t.shield===r.uid?` (on arm)`:` (on finger)`),n.push(`  ${Ln(i)} - ${e.name(r).shown}${a}`)}),t.bag.length===0&&n.push(`  (empty)`),n}function uo(e){let t=e.prospector,n=z(t),r=Vn(t,n),i=Hn(t),a=[`Stats: ${ht.map(e=>`${e} ${L(t,e)}`).join(`, `)}`,`Attack ${r.base} + d100 x${Cr(r.learned).toFixed(2)} (learned ${r.learned}) with ${n.def.name}. Defence ${i.base} (learned ${i.learned}).`,`Skills (base + learned = total):`];for(let e of gt){let n=t.skills[e];a.push(`  ${Xa(e).padEnd(20)} ${String(n.base).padStart(3)} + ${String(n.learned).padStart(3)} = ${R(t,e)}`)}return a}function fo(e,t){let n=e.level;if(!n.inside(t))return[`That is off the map.`];let r=b(t);if(!n.seen.has(r)&&!e.visible.has(r))return[`${t.x} ${t.y}: you have not seen that square.`];let i=[`${t.x} ${t.y} (${Ra(e,t)}): ${ao[n.square(t)]}.`],a=n.monsterAt(t);if(a&&e.sees(a)){let t=e.look(a),n=e.prospector.conditions.hallucinating>0?[]:ro(a),r=a.speed<a.baseSpeed?`${a.def.speed}, slowed`:a.def.speed,o=[...n,`${r} pace`,a.hostile?``:`not hostile`].filter(Boolean).join(`, `);i.push(`A ${t.name} (${t.letter})${o?`, ${o}`:``}. Attack ${t.attack.base} (learned ${t.attack.learned}), defence ${t.defence.base} (learned ${t.defence.learned}).`),t.health&&i.push(`Monster lore: health ${N(t.health.now)}/${N(t.health.most)}; ${t.specials&&t.specials.length>0?t.specials.join(`, `):`nothing special`}.`)}if(e.visible.has(r))for(let r of n.itemsAt(t))i.push(`There is ${e.name(r).shown}.`);let o=n.traps.get(r);return o?.found&&i.push(`A ${o.kind} trap.`),n.square(t)===`well`&&i.push((n.wells.get(r)?.drinks??0)>0?`It holds clear water.`:`It is dry.`),n.square(t)===`obelisk`&&i.push(n.obelisks.get(r)?.read?`You have read it.`:`You have not read it yet.`),i}function po(e,t){let n=e.level,r=b(t);if(!n.inside(t)||!n.seen.has(r)&&!e.visible.has(r))return``;let i=[],a=e.prospector;t.x===a.pos.x&&t.y===a.pos.y&&i.push(`you`);let o=n.monsterAt(t);if(o&&e.sees(o)){let t=o.stats,n=`${mo(o.def.name)}: attack ${t.attackBase}+${t.attackLearned}, defence ${t.defenceBase}+${t.defenceLearned}`;if(o.lore&&(n+=`, health ${N(o.health)}/${N(o.maxHealth)}`),n+=`, ${o.def.speed} pace`,e.prospector.conditions.hallucinating===0)for(let e of ro(o))n+=`, ${e}`;o.hostile||(n+=`, not hostile`),i.push(n)}if(e.visible.has(r))for(let r of n.itemsAt(t))i.push(e.name(r).shown);let s=n.traps.get(r);return s?.found&&i.push(`a ${s.kind} trap`),i.push(ao[n.square(t)]),`${t.x} ${t.y}: ${i.join(`; `)}`}function mo(e){return/^[aeiou]/i.test(e)?`an ${e}`:`a ${e}`}function ho(e,t){return[...Ba(e),``,so(e),...t,...co(e)]}var go=`prospector-run`;function _o(e){return JSON.stringify({format:e.format,version:e.version,seed:e.seed,player:e.player})}function vo(e){return JSON.stringify(e)}function yo(e){return[_o(e),...e.entries.map(vo)].join(`
`)+`
`}var bo=class e{game;player;#e=[];#t;#n=[];constructor(e,t=`claude`,n=nn){this.game=new ka({seed:e,makeLevel:n}),this.player=t,this.#t=new Ja(this.game),this.#n=[`Seed ${this.game.seed}. You start on level 1. Type "help" for the commands.`]}static replay(t,n=!0){if(t.format!==`prospector-run`)throw Error(`This is not a Prospector run log`);if(t.version!==1)throw Error(`Run log version ${t.version} cannot be read; this build reads version 1`);let r=new e(t.seed,t.player);return t.entries.forEach((e,t)=>{let i=r.run(e.command);if(!i.ok)throw Error(`Command ${t+1} "${e.command}" is no longer understood`);if(n&&JSON.stringify(i.events)!==JSON.stringify(e.events))throw Error(`The replay differs from the log at command ${t+1} "${e.command}"`)}),r}get seed(){return this.game.seed}get commandCount(){return this.#e.length}run(e){let t=e.trim(),n=Na(t,this.game);if(!n.ok)return this.#n=[n.error],{command:t,ok:!1,lines:this.#n,messages:[{text:n.error,tone:`plain`}],events:[]};let r=n.command,i=[],a,o=null;return r.kind===`act`?(this.#t.noteBefore(),i=this.game.act(r.action),o=this.#t.describeWithTone(i),o.length===0&&r.action.kind===`wait`&&(o=[{text:`You search around you.`,tone:`plain`}]),a=o.map(e=>e.text)):a=r.kind===`look`?fo(this.game,r.at):r.what===`inventory`?lo(this.game):r.what===`skills`?uo(this.game):r.what===`map`?Ba(this.game):[...Ma],this.#e.push({command:t,events:i}),this.#n=a,{command:t,ok:!0,lines:a,messages:o??a.map(e=>({text:e,tone:`plain`})),events:i}}act(e){return this.run(Pa(e,this.game))}monstersInSight(){return new Set(this.game.level.monsters.filter(e=>e.alive&&this.game.sees(e)).map(e=>e.id))}interruption(e,t){return e.ok?this.game.ending?`the run is over`:e.events.some(e=>e.kind===`blocked`)?`a command could not be done`:e.events.some(e=>e.kind===`damaged`&&e.who===`prospector`)?`you were hurt`:[...this.monstersInSight()].some(e=>!t.has(e))?`a monster came into sight`:null:`a command was not understood`}runBatch(e,t=!1,n=()=>{}){let r=e.filter(e=>e.trim()),i=[];for(let e=0;e<r.length;e++){let a=this.monstersInSight(),o=this.run(r[e]);i.push(o),n(o);let s=r.length-e-1,c=this.game.ending?`the run is over`:t?null:this.interruption(o,a);if(c&&s>0)return{results:i,stopped:c,left:s}}return{results:i,stopped:null,left:0}}get lastEntry(){return this.#e[this.#e.length-1]}screen(){return ho(this.game,this.#n)}toLog(){return{format:go,version:1,seed:this.game.seed,player:this.player,entries:[...this.#e]}}},xo={about:`Recordings for the start screen, made by npm run attract. Each is a seed and its commands.`,recordings:[{player:`diver bot`,seed:5,how:`died`,cause:`killed by a memory moth on level 10`,deepest:10,commands:`move east
move east
move east
move east
move southeast
pickup
move east
move northeast
move east
move east
move northeast
move east
move east
move east
move northeast
move north
move northeast
move east
move northeast
move south
move southeast
move south
move south
move south
pickup
move north
move north
move northwest
move northwest
move west
move southwest
read g d
move south
move southwest
move west
move west
move west
move southwest
move west
move west
move west
move west
move west
move northwest
move northwest
move northwest
move northwest
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move east
search
search
search
throw e west
search
throw e west
search
throw e west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
move west
attack southwest
attack southwest
move west
pickup
move west
attack west
attack west
attack west
attack west
attack west
attack west
move east
move east
move west
attack southwest
attack southwest
throw f southwest
throw f west
move west
move west
pickup
move south
move south
pickup
move north
move northwest
move northwest
move northwest
move northwest
move northwest
pickup
move north
move north
throw f north
attack north
attack north
move northeast
move northwest
pickup
move north
move northeast
move east
move northeast
move north
move northeast
move north
move north
move northeast
throw f north
attack north
move north
move west
move west
move east
move northeast
pickup
move north
move northwest
move west
move northwest
move northwest
move north
move north
move north
move northeast
move north
move north
move north
move northeast
move northeast
move northeast
move northeast
move east
move east
move southeast
move east
move east
move east
move east
move east
move east
move northeast
move southeast
move southeast
move southeast
move east
move northeast
move northeast
move east
move east
move southeast
move northeast
move northeast
move east
move east
move northeast
move northeast
move east
move northeast
move east
pickup
move east
move east
move southeast
move southeast
pickup
move southeast
pickup
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southwest
move west
move southwest
move south
move north
move northeast
move east
move northeast
move north
move north
move north
move north
move north
move north
move northwest
move west
move west
move northwest
move northwest
move northwest
move northwest
move west
move southwest
move southwest
move west
move west
move southwest
move southwest
move south
move south
read obelisk
move north
move north
move northeast
move northeast
move east
move east
move northeast
move northeast
move east
move east
move east
move southeast
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move southwest
move west
move southwest
move south
move south
move southeast
move southeast
move southeast
move southeast
attack east
attack east
down
move north
move northwest
move north
move north
move northwest
move northwest
throw f north
move north
throw f north
throw f north
throw f north
move north
move north
pickup
move north
pickup
move northeast
move northwest
pickup
move northwest
move west
move west
move west
move west
move northwest
move northwest
move northwest
move northwest
move west
attack southwest
attack southwest
attack southwest
attack west
attack west
attack west
attack west
attack southwest
drink d
attack southwest
attack west
attack northwest
attack southwest
attack southwest
attack southwest
move northwest
move south
move south
move south
move west
move north
move north
move west
move south
move south
move west
move north
move northwest
pickup
read i h
move south
move south
move west
move north
move north
move west
move southwest
move west
move southwest
move south
move southwest
move south
move south
move north
move south
move south
move south
move southwest
move west
move south
move south
move south
move south
move southeast
move east
move southeast
move south
move southeast
move southwest
move south
move southeast
move east
move southeast
move south
move south
move south
move south
move southeast
move south
move southwest
move south
move south
throw e south
throw e south
move southeast
move south
move south
move south
throw e west
move southwest
pickup
move west
move northwest
pickup
move north
move north
move northeast
move northeast
move north
move northwest
move west
move west
move west
move southwest
move west
move west
move west
move southwest
move southwest
move south
move southwest
move northeast
move north
move northeast
move northeast
move east
move east
move east
move northeast
move east
move east
move east
move east
move northeast
move north
move northeast
move east
move east
move northeast
pickup
read i
move north
move north
move northeast
move east
move east
move northeast
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move west
move northwest
move north
move northeast
move east
move east
move east
move east
move east
move east
move west
move west
move west
move west
move west
move west
move northwest
move north
move northwest
move west
move northwest
move north
move north
move north
move northeast
move west
move east
move west
search
search
move east
move northeast
move north
move north
move north
move north
move northeast
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move east
move southeast
move southeast
move southeast
move southeast
move east
move east
move east
move east
throw e east
throw e east
move northeast
move north
move northeast
move northeast
move northeast
pickup
move east
move southeast
pickup
move south
move south
move south
move south
pickup
move west
move west
move southwest
move southwest
move southwest
move south
move south
move south
move south
move southeast
move southeast
move south
move south
move southwest
move west
move west
move west
pickup
move south
move south
move south
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move southeast
move south
move south
move south
move southeast
move south
move south
move southwest
pickup
move east
move east
move north
move north
move east
attack east
move south
move south
move southeast
move south
move south
move south
move south
move south
move southwest
move southwest
move south
move south
pickup
move southwest
pickup
move northwest
move west
move west
move west
move southwest
move southwest
move west
move west
move west
move east
move east
move east
move northeast
move northeast
move east
move east
move east
move east
move northeast
move north
move northeast
move northeast
move north
move north
move north
move north
move north
move north
move northwest
move northwest
move northwest
move northwest
move north
move north
move north
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move northeast
move north
move north
move northwest
move northwest
move north
move north
move north
move north
move north
move north
move northwest
move west
move west
move west
move west
move northwest
move northwest
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move west
move southwest
move south
move south
move southwest
move south
move south
move south
move southwest
move southwest
move south
move south
move south
move southeast
move east
move southeast
move south
attack southeast
attack southeast
move south
move south
move south
move southeast
move east
move southeast
move south
move south
move south
move south
move southeast
move south
move south
move southwest
move south
move south
move south
read obelisk
move north
move north
move north
move north
move northeast
move north
move north
move north
move north
move north
move northwest
move northwest
move west
move northwest
move north
move north
move north
move north
move northwest
move west
move northwest
move north
move north
move north
move northeast
move northeast
move north
move north
move north
move north
move northeast
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move east
move southeast
move southeast
move southeast
move southeast
move east
move east
move east
move east
move southeast
move south
move south
move south
move south
move south
move south
move southeast
move southeast
move south
move south
throw e southwest
attack southwest
move south
move south
move south
move south
move southwest
move southwest
move south
move south
move south
move south
move south
move south
move south
move southeast
move south
move south
move south
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move southwest
move southwest
move south
move southwest
move west
move west
move west
move west
move southwest
move southwest
move west
move west
throw e west
attack west
attack west
attack west
attack west
attack west
move west
move northwest
move northwest
attack west
attack west
attack northwest
attack northwest
attack northwest
attack northwest
attack northwest
attack northwest
attack northwest
attack northwest
attack northwest
attack west
attack west
attack southwest
attack southwest
attack southwest
attack southwest
move northwest
move northwest
drink i
down
move north
move northeast
move north
move northeast
pickup
move southeast
move southeast
move east
move east
move north
move north
move northeast
move north
move north
move northeast
move northeast
move north
move north
move north
move north
move north
move north
read obelisk
move south
move south
move southeast
move east
move east
move east
move northeast
move northeast
move northeast
move northeast
move north
move north
move north
move north
move north
pickup
read l
move south
move south
move south
move south
move south
move southwest
move southwest
move southwest
move southwest
move west
move west
move west
move southwest
move south
move southwest
move south
move southwest
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move south
move southwest
move southwest
move south
move south
move south
move southwest
move south
move south
move south
move south
move southeast
move southeast
move southeast
attack east
attack east
attack east
attack east
attack east
attack east
attack east
move east
move east
move east
move east
move east
move east
move east
down
move north
move north
move north
move west
move west
pickup
move southwest
move southeast
move south
move southwest
move southeast
move east
move south
move southeast
move south
move south
move south
move southeast
move southeast
move east
move southeast
move east
move east
move east
move east
move southeast
move south
move southeast
move east
pickup
move southeast
move southeast
move south
move south
move southwest
move southwest
move north
move west
move west
move north
move north
move north
move north
pickup
read n i
move west
move southwest
move south
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move southeast
move east
move southeast
move southeast
move southeast
move southeast
move southeast
move east
move east
move southeast
move southeast
move southeast
move south
move southeast
move east
move southeast
move southeast
down
move south
move south
move southwest
pickup
move east
move east
move east
move east
move east
move east
move east
move northeast
move northeast
move northeast
move northeast
move north
move north
move northeast
move east
move northeast
move east
move east
move southeast
move northeast
move northeast
move north
move north
move northeast
move north
move north
move east
move south
move east
move north
move east
move south
move east
move north
move east
move north
move northeast
move southeast
move south
move southeast
move southwest
move northeast
move east
move east
move southeast
move east
move east
move northeast
move south
throw e east
move south
move southeast
pickup
move north
move northeast
pickup
move northeast
move northeast
move north
move northeast
move east
move east
move northeast
move north
move north
move northeast
move east
move northeast
move north
move northeast
move north
move north
move north
move north
move north
move northwest
pickup
move southwest
move southwest
move southwest
move southeast
move southeast
move east
move east
move east
move north
move north
move north
move east
move south
move west
move west
move west
move west
move west
move west
move west
move northwest
move north
move north
move northwest
move northwest
move northwest
move north
move northwest
move northwest
move northwest
move northwest
move southeast
move southeast
move southeast
move northwest
move northwest
move southeast
move northwest
move north
move northwest
move north
throw e northwest
attack northwest
attack northwest
move northwest
pickup
attack northwest
move northwest
pickup
move west
move southwest
move southwest
move south
move southeast
move south
move south
move south
move south
move southeast
attack south
attack south
attack south
move south
throw e south
throw e south
throw e south
attack south
attack south
attack south
move south
move south
pickup
move south
throw e east
pickup
move east
attack southeast
attack southeast
attack southeast
move east
move east
pickup
move south
move southeast
pickup
move south
move southwest
pickup
move south
pickup
move west
move west
move west
move west
move northwest
pickup
move west
move southwest
move southwest
move west
move southwest
move south
move south
move southeast
move east
move southeast
move south
move south
attack southwest
attack southwest
read q
read s
move southeast
move southeast
move east
move east
move east
move southeast
move east
move southeast
move southwest
move west
move west
move west
move southwest
move southwest
move southwest
move south
move south
move south
move southeast
move southeast
move southeast
move south
move southeast
move east
move east
move east
move northeast
move southeast
move southeast
move southeast
move east
move southeast
move northwest
move west
move northwest
move west
move northwest
move west
move west
move west
move east
move east
move west
move east
move northeast
move north
move south
move north
move northeast
move southwest
move south
move southwest
move west
move west
search
move west
move northwest
search
move southeast
move northwest
move north
move northwest
move northwest
move northwest
move north
move north
move north
move northeast
move northeast
move northeast
move east
move east
move east
move northeast
move northwest
move west
move west
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
move south
move south
move southwest
move southwest
move south
move south
move north
move north
move northeast
move northeast
move north
move north
move northeast
move east
move east
move northeast
move northeast
move northeast
move northeast
move north
move northwest
move west
move northwest
move north
move north
move northeast
move east
move northeast
move north
move north
move northeast
move northeast
move northeast
move northeast
move north
move north
move north
move northwest
move north
move north
move north
move north
move northwest
move north
move northwest
attack northeast
attack northeast
move west
move west
move west
move west
move west
move west
move west
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move southeast
move south
move south
move south
move south
move southeast
move south
move south
move south
move south
move southwest
move southwest
move southwest
move southwest
move southwest
move west
move southwest
move south
move south
move southeast
move east
move southeast
move south
move south
move southeast
move southeast
move east
move east
move east
move southeast
throw q east
move east
move southeast
move southwest
move west
move west
move west
move southwest
move southwest
move southwest
move south
move south
move south
move southeast
move south
move southeast
move southeast
move southeast
move east
move east
move east
move west
move east
move west
move east
move northeast
move southwest
move northeast
move north
move north
read obelisk
move east
move southwest
move south
move southwest
move west
move west
move west
move east
move west
move northwest
move southeast
move northwest
move north
move northwest
move northwest
move northwest
move north
move north
move north
move northeast
move northeast
move northeast
move east
move east
move east
move northeast
move northwest
move west
move west
move northwest
move west
move west
move northwest
move north
move northwest
move north
move northwest
move west
move northwest
move north
move north
move northeast
move east
move northeast
move north
move north
move northeast
move northeast
move northeast
move northeast
move north
move north
move north
move northwest
move north
move north
move north
move north
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move west
move west
move southwest
move southwest
down
move south
pickup
read r j
move east
move southeast
move north
move northeast
pickup
move south
move southwest
move south
move south
move south
move southeast
move east
move east
move west
move west
move west
move west
move west
move west
move southwest
move west
move southwest
move south
move southeast
move south
pickup
move east
move east
move east
move east
move east
move southeast
move east
move southeast
move east
move east
move southeast
move south
move south
move southeast
move southeast
down
throw e southwest
throw e southwest
throw e southwest
throw e southwest
throw e southwest
throw e southwest
attack southwest
attack south
attack south
move south
throw e south
throw e south
throw e south
move south
move south
move south
move southwest
move southwest
down
move north
move north
move north
move northeast
pickup
move southeast
move north
move south
move south
move east
down
move west
pickup
move south
move southeast
pickup
move south
move southwest
pickup
move west
move southwest
move southwest
read t r
move southwest
move northwest
move northwest
move southwest
move south
move south
move southwest
move southwest
move southwest
move southwest
down
move north
move north
move northeast
pickup
move north
move north
move north
move northeast
move east
move northeast
move north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
throw e north
rest
attack north
attack north
attack north
attack north
attack north
attack north`},{player:`diver bot`,seed:44,how:`died`,cause:`killed by a killer bee on level 9`,deepest:9,commands:`move south
move south
move southeast
move south
move southwest
move southeast
move south
move southeast
move south
move south
move south
move south
move southeast
move south
move south
move south
move south
move south
move south
move south
move southeast
move south
move southeast
pickup
read f
move south
move southwest
move southwest
move southwest
move south
move southwest
move south
move south
move south
move south
move south
move southeast
move south
move south
move south
throw e northwest
move south
move west
attack northwest
attack west
attack west
move west
attack northwest
attack northwest
attack northwest
attack northwest
throw e west
move north
attack west
attack west
attack west
move north
move north
pickup
throw e west
throw e west
move west
move west
pickup
move south
throw e northwest
throw e northwest
move south
move south
pickup
move west
move north
throw e west
attack west
move north
move northwest
attack northeast
attack south
pickup
move north
pickup
move south
move south
move southwest
pickup
move west
move northwest
attack west
attack west
attack west
attack west
move west
move northwest
move west
pickup
move northeast
move north
move northwest
move northwest
pickup
move west
move west
move west
move west
pickup
move west
move west
move west
move southwest
move west
move west
move west
move west
move west
move northwest
move northwest
move southeast
move northwest
move north
move south
move southeast
move northwest
move north
move north
move northwest
move west
move west
move east
move east
move northeast
move north
move north
move north
read obelisk
move south
move south
move south
move southwest
move west
move west
move west
move west
move west
move west
move west
move southwest
throw f west
down
move north
move north
move northeast
pickup
move east
move east
pickup
move north
pickup
move northeast
move east
move northeast
attack north
move northeast
move north
move north
move north
move north
move north
move northeast
move northwest
move northwest
move west
move northwest
move west
move northwest
move north
move north
move north
move northeast
move northwest
move northwest
move north
move northwest
move northwest
move southeast
move southeast
move south
move southeast
move southeast
move east
move northeast
move east
move northeast
pickup
move west
move southwest
move southwest
move west
move southwest
move south
move south
move south
move southeast
move east
move southeast
move east
move east
move east
move east
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move south
move southeast
move southeast
move south
move southeast
move southeast
move southeast
pickup
move west
move southwest
move southwest
pickup
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move northeast
pickup
move south
move south
move southeast
move southwest
pickup
move northeast
move east
move southeast
read l
move southeast
move east
move east
move east
move northeast
move east
move east
move northeast
move north
move north
move north
move northwest
move north
move north
move north
move northwest
move north
move north
move north
move south
move south
move south
move southeast
move south
move south
move south
move southeast
move south
move south
move south
move southwest
move west
move west
move southwest
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move northwest
move west
move northwest
move northwest
move northwest
move northwest
move northwest
move north
move northwest
move northwest
move north
move north
move north
move north
move north
move north
move north
move northwest
move west
move west
move west
move northwest
move northwest
move west
move west
move northwest
move northwest
move north
move north
move north
move northeast
move east
move east
move east
read obelisk
move west
move west
move west
move southwest
move south
move south
move south
move southeast
move east
move southeast
move east
move east
move east
move east
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move south
move southeast
move southeast
move south
move southeast
move east
move east
move east
move east
move east
move east
move south
move southeast
move east
move southeast
move southeast
move southeast
move east
move southeast
move southeast
move east
move east
move east
move east
move east
move northeast
move northeast
move north
move north
move north
move north
move northwest
move north
move north
move north
move northwest
move north
move north
move north
move north
move north
move north
move north
move northeast
down
move south
move southeast
move east
move east
move east
move northeast
move north
move northeast
move northeast
move northeast
move east
move east
move southeast
throw f east
throw f east
throw f east
throw f east
throw f east
throw f southeast
attack southeast
attack southeast
attack southeast
throw f south
throw f east
attack east
attack east
move north
move northeast
pickup
move northeast
throw f southeast
move south
move north
move south
move south
move northwest
move south
move southeast
pickup
move south
move south
pickup
move west
move southwest
pickup
move southeast
move southeast
move southeast
move south
move southwest
move south
move south
move south
move southwest
move southwest
move southeast
move south
move south
move southeast
move east
pickup
move south
move south
move south
move south
move south
move south
move west
move north
move west
move north
move northwest
move north
move north
move west
move south
move south
move south
move southwest
pickup
move south
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move northwest
move west
move west
move west
move west
move west
move east
move east
move east
move east
move east
move southeast
move south
move south
move south
read obelisk
move north
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
pickup
read p d
move northwest
down
move northeast
move northeast
pickup
move north
move north
move northeast
move east
move east
move east
pickup
move west
move west
move west
move west
move northwest
move northwest
move northeast
move north
move north
move north
move north
move northeast
attack west
attack west
attack northwest
attack northwest
attack northwest
attack northwest
attack northwest
attack north
attack west
move west
move northwest
move west
move west
move west
move west
move southwest
move west
move west
move west
move west
move northwest
move north
move west
move south
move south
move south
move southwest
move northwest
move north
move north
move north
move south
move south
move south
move southeast
move south
move south
move southwest
move south
move south
zap n south
throw m south
attack south
attack south
attack south
attack south
attack south
attack south
attack south
zap n south
zap n south
zap n south
zap n south
attack south
move south
move south
attack southwest
attack southwest
attack southwest
attack southwest
attack south
attack southwest
attack southwest
attack southwest
pickup
move southeast
move west
move west
pickup
move southwest
throw m west
move southwest
throw m west
pickup
move southeast
pickup
move west
move west
move northwest
move northwest
move northwest
pickup
move southwest
pickup
move south
pickup
move east
move east
move east
move east
move east
move north
move east
move east
move north
move northeast
move north
move north
move north
move north
move northeast
move north
move north
move northeast
move east
move northeast
move east
move east
move east
move east
move northeast
move east
move east
move east
move east
move east
move northeast
move northeast
move north
move northeast
move northeast
move northeast
move north
move north
move north
move north
move north
throw m north
throw m north
move north
move north
move north
pickup
move north
pickup
move east
move northeast
move northeast
pickup
read t g
move north
move northeast
move east
move east
move northeast
move northeast
move north
move northeast
move east
move northeast
move northeast
move east
move east
move northeast
move southwest
move west
move west
move southwest
move southwest
move west
move southwest
move south
move southwest
move southwest
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move northwest
move northwest
pickup
move north
move north
move northwest
move south
move south
move south
move south
move south
move south
move west
move north
move north
move north
move north
move north
move north
move west
move west
move south
move south
pickup
move south
move south
move west
pickup
move north
move north
move west
move south
move south
move southwest
pickup
move east
move southeast
move east
move east
move east
move east
move north
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move southeast
move east
move east
move east
move east
move east
move east
throw m southeast
throw m southeast
move southeast
move southeast
move southeast
throw m south
throw m south
pickup
throw m south
move southeast
pickup
move south
move south
move southwest
pickup
move west
move southwest
move south
move south
move south
move south
move south
move south
move south
move southwest
move southwest
move southwest
move south
move southeast
move east
move southeast
move southeast
move east
move southeast
move south
move south
move south
move south
move north
move north
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move southwest
move south
move south
move south
move south
move southwest
move west
move west
read obelisk
read w
move east
move east
move northeast
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move south
move south
move southeast
move east
move east
move west
move east
attack southeast
attack southeast
attack southeast
attack southeast
attack east
attack east
attack east
move southeast
throw m east
move southeast
move southeast
attack northeast
drink h
drink k
down
drink n
drink q
drink s
move west
move west
move southwest
pickup
move south
move southeast
move southeast
move south
move southeast
move southeast
move south
move southeast
move south
move south
move south
move southeast
move east
move southeast
move south
move south
move south
pickup
wield t
move east
move southeast
move southeast
move southeast
move east
move east
move northeast
move north
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move west
search
search
zap s east
zap s east
zap s east
zap s east
attack east
attack east
search
attack east
attack east
attack east
attack east
attack east
move east
attack east
throw k east
throw k east
throw k east
move east
pickup
move east
pickup
move east
pickup
move east
move east
throw k east
throw k east
attack east
attack east
move east
throw k east
throw k east
attack east
attack east
attack east
attack east
attack east
move east
pickup
down
move north
move north
move north
pickup
read u
move north
move northeast
move northeast
move north
move north
move northeast
move east
move east
move east
move east
read obelisk
move west
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
down
move southeast
move north
move northeast
pickup
move north
move north
move northwest
pickup
move west
throw k southwest
throw k southwest
throw k southwest
move west
move west
pickup
move south
throw k south
takeoff c
wear v
read u
pickup
move south
move southwest
pickup
move southeast
pickup
move east
move east
move southeast
move south
move south
move southwest
move southeast
move southeast
move east
move northeast
move southwest
move west
move southwest
move south
move southwest
move south
move south
move southeast
move northwest
move north
move north
move northeast
move north
move north
move north
move northwest
move west
move west
move west
move west
pickup
read w
move east
move east
move east
move east
move northeast
move north
move north
move north
move northeast
move northeast
move northeast
move northeast
move northeast
pickup
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
move southwest
move southwest
move southwest
throw k west
throw k west
throw k west
throw k west
throw k west
throw k west
move west
move west
attack west
move west
move west
throw k southwest
pickup
throw w southwest
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move south
move south
move southeast
move east
move east
read obelisk
move west
move west
move northwest
move north
move north
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
pickup
move west
move southwest
move south
move south
move southwest
throw w south
throw w south
throw w south
throw w south
move west
pickup
move south
move southeast
pickup
move south
pickup
move northwest
move northwest
move northwest
move northwest
throw w south
move north
move north
move north
move northwest
move north
move north
move north
move northwest
move northwest
move northwest
move northwest
move east
move east
move northeast
move northeast
pickup
ready x
move west
move west
move southwest
move southwest
move west
move west
move west
move west
move northwest
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move northwest
move northwest
move northwest
move north
move north
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move north
move north
move north
move northeast
move northeast
down
move east
move northeast
move east
move northeast
move north
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move east
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move north
move south
move north
move north
move north
move northwest
move northeast
down
move southwest
move southeast
move south
move south
move south
move south
move southeast
move northeast
move north
move north
move north
move northeast
pickup
move north
move north
move east
move south
move south
move south
move south
pickup
move south
move east
move north
move north
move north
move north
move north
move east
move south
move south
move south
move south
move south
move east
move southeast
pickup
move north
move north
move north
move north
move north
move north
move east
move south
move south
move south
move south
move south
move east
move north
move north
move north
move north
move north
move west
move west
move southwest
move southwest
move southwest
move southwest
move southwest
move southwest
move southwest
move south
move southwest
move southwest
move southwest
move southwest
move south
attack south
attack south
attack south
attack south
attack south`},{player:`diver bot`,seed:42,how:`died`,cause:`killed by a giant spider on level 8`,deepest:8,commands:`move west
move northwest
move west
move west
move southwest
move northwest
move north
move northwest
move northeast
move north
move north
move northwest
move west
move northwest
move north
pickup
move south
move southeast
move east
move southeast
move south
read f d
move south
move southwest
move west
move west
move east
move east
move southeast
move south
move southeast
move south
move south
move south
move north
move north
move north
move northeast
move east
move east
move east
move northeast
move northeast
move south
move southeast
move southeast
move southeast
pickup
move south
move southwest
move southwest
move south
move south
move southeast
move southeast
move east
throw e east
move east
throw e southeast
attack southeast
throw e east
move west
attack east
attack east
attack east
attack east
move east
move northeast
move south
move south
pickup
move east
move northeast
pickup
move east
pickup
move north
attack south
attack south
attack east
move southeast
move southeast
pickup
move north
move northeast
move northeast
move south
move north
move north
move northeast
move southwest
move northeast
move southwest
move south
move south
move south
move north
move north
move north
move south
move south
move north
move south
move north
move south
move south
move north
move north
move south
move north
move north
move south
move north
move south
move north
move northeast
move southwest
move northeast
move northeast
move east
move northeast
move east
move east
move east
move northeast
move west
move east
move east
move east
move northeast
move northeast
down
move northwest
move west
move southwest
move west
move west
move west
move west
move northwest
move southeast
move west
move northwest
move south
move west
move west
move west
move west
move west
move west
move northwest
move south
move west
move northwest
pickup
move north
move north
attack north
attack north
attack north
attack north
move north
move north
move northwest
move west
move northwest
move northwest
move north
move north
move northwest
move northwest
move north
move southwest
move west
move northwest
move southeast
move east
move northeast
move south
move southeast
move northwest
move north
move north
move north
move north
move north
move west
move west
move west
move west
move southwest
move west
move west
move southwest
move southwest
move west
move west
move southwest
move southwest
move south
move southwest
move south
move south
throw i south
throw g south
throw g south
move south
attack south
move south
move southwest
move south
pickup
read h f
move east
pickup
move south
pickup
move west
move west
move southwest
pickup
move west
move northwest
pickup
move east
move east
move northeast
move northeast
move northeast
move north
move north
move north
move north
move northeast
move north
move northeast
move northeast
move east
move east
move northeast
move northeast
move east
move east
move northeast
move east
move northeast
move north
move north
move northeast
move north
move northwest
move northwest
move west
move west
move northwest
move north
move northwest
move northwest
move north
move northwest
move northwest
move northwest
move northwest
attack west
attack west
attack west
attack northwest
attack northwest
attack west
move northwest
throw i west
throw h west
attack west
attack west
throw h west
move west
move west
pickup
attack west
move east
move east
move southeast
move southeast
move southeast
move southeast
move southeast
move south
move southeast
move southeast
move south
move southeast
move east
move west
move east
move east
move southeast
move south
move south
move south
move south
move south
move southeast
move southeast
move south
move south
move south
move southwest
move west
move west
read obelisk
move east
move east
move northeast
move north
move north
move north
move south
move north
move south
move north
move north
move south
move north
move north
move north
move north
move north
move northwest
move northwest
move northwest
move west
move west
move northwest
move southeast
move northwest
move north
move south
move north
move south
move southeast
move east
move west
move east
move west
move northwest
move southeast
move east
move west
move east
move west
move northwest
move north
move south
move north
move south
move southeast
move northwest
move north
move northwest
move northwest
move north
move northwest
move northwest
move northwest
move west
move northwest
move northwest
move west
move west
move northwest
down
move west
move west
move west
move northwest
move northwest
move west
move southwest
move northwest
move west
move west
move west
move northwest
move south
move southwest
move southwest
move northwest
pickup
read k i
move southeast
move south
move southeast
move south
move south
attack south
attack south
attack south
attack south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northwest
move north
move northwest
attack west
move west
move west
move west
move west
move northwest
pickup
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move south
move south
move south
pickup
read l
move north
move north
move north
move north
move north
move northeast
move east
move southeast
move southeast
move east
move east
move east
move southeast
move southeast
move southeast
move southeast
move southeast
move southeast
move southeast
move south
move southwest
move west
move west
move west
move southwest
move south
move southeast
move south
move south
attack east
attack east
attack east
attack southeast
attack southeast
attack south
attack east
attack east
attack east
move south
move south
move south
move south
move south
move south
move southeast
move southeast
move east
move east
move southeast
move south
move south
move southwest
move south
attack south
move south
move south
move south
move southeast
move south
move southeast
move east
move east
move east
move east
move east
move east
move southeast
move south
move southeast
move east
move southeast
move west
move northwest
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move west
move northwest
throw i north
attack north
attack north
attack north
move north
move north
pickup
move west
move west
move north
move north
move north
move west
move west
move west
down
move north
move north
pickup
move east
move east
pickup
move south
move south
move south
move southwest
move southwest
move south
move southwest
move west
move southwest
move southwest
move west
move west
move southwest
move southwest
move southwest
move west
move southwest
move north
move northwest
throw k south
throw i south
throw i south
move northwest
move south
move south
move south
move south
attack southeast
move southeast
pickup
move south
move southwest
move southwest
move southwest
move south
move south
move south
move southwest
move south
move south
move southwest
attack west
attack west
move east
throw l southeast
move southeast
move southeast
pickup
move east
throw m east
move east
move east
pickup
move east
move east
move southeast
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move south
move south
move southeast
move southeast
move south
move southeast
move east
move southeast
move southeast
move southeast
move south
move southeast
move south
move southeast
move south
move south
move southeast
move south
move east
move west
move west
move north
move north
move north
move north
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
pickup
read n
move east
move east
move east
move east
move east
move east
move east
move northeast
move north
move northwest
move northwest
move northwest
move west
move northwest
move north
move northwest
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move south
move southeast
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move west
move west
move west
pickup
move southwest
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move northwest
move west
move west
attack west
attack west
attack west
attack northwest
attack northwest
attack southwest
attack southwest
attack southwest
attack northwest
attack northwest
drink d
attack west
attack west
attack west
drink d
attack west
attack west
move northwest
throw l southwest
throw k southwest
move southwest
move southwest
pickup
move north
move north
move north
throw m north
move north
move north
pickup
move north
move south
move south
move north
move southeast
move north
move south
move south
move north
move north
move south
move northeast
move north
move north
move northwest
move north
move north
move north
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move northeast
move northeast
move southwest
move north
move south
move north
move south
move southwest
move southwest
move northeast
move northeast
attack north
move southwest
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move northeast
move north
move south
move north
move northeast
move south
move north
move south
move southwest
move southwest
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move south
move north
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move south
move north
move south
move south
move north
move south
move north
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move south
move north
move south
move north
move south
move north
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move south
move north
move south
move north
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move southwest
move northeast
move southwest
move south
move north
move northeast
move southwest
move northeast
move northeast
move north
move northeast
move north
move south
move south
move southwest
move north
move northeast
move south
move north
move south
move north
move south
move north
move north
move north
move north
move south
move south
move south
move south
move north
throw m north
throw k north
attack north
move south
move north
move south
move north
move south
move north
move north
move south
move south
move southwest
move southwest
move southwest
move south
move north
move northeast
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southeast
move southeast
move east
move east
move southeast
move east
move east
move east
move southeast
attack southeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
read obelisk
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move northwest
move east
move west
move west
move northwest
throw k north
move north
move north
attack north
pickup
move north
move north
move north
move northwest
throw l north
move north
move north
pickup
move north
move north
attack northeast
move northeast
move northeast
move north
move northeast
move north
move north
move north
pickup
move northeast
move southwest
throw m northeast
move northeast
move east
throw l north
attack north
move east
move northeast
move northeast
down
move north
move northeast
move northeast
move north
move northeast
move east
move northeast
move east
move southeast
move southeast
pickup
move west
move west
move west
move northwest
move west
move southwest
move south
move southwest
move west
move west
move southwest
pickup
ready n
move south
move south
move southwest
move northwest
move north
move north
move northwest
pickup
move northwest
attack north
move southwest
move south
move southwest
move southeast
move northwest
move west
move northwest
move south
move south
move south
move north
move south
move southwest
move southwest
move northeast
move northeast
move southwest
move southwest
move west
move west
move northwest
move west
move east
move west
move west
move northwest
move west
move northwest
move southwest
move northeast
move north
move north
move south
move south
move southwest
move west
move west
move northwest
move north
move northwest
move west
move northwest
move south
move southwest
move west
pickup
move north
move north
move northwest
pickup
move north
move northwest
move northwest
pickup
move south
move south
move south
move south
move south
move south
move south
move southwest
move south
move southwest
move northeast
move north
move northeast
move east
move east
move east
move northeast
move northeast
move east
move east
move southeast
move south
move south
move south
move south
move south
move south
read obelisk
move north
move north
move north
move north
move north
move north
move northwest
move west
move west
move west
move east
move west
move west
move west
move southwest
move southwest
move east
move east
move west
move west
move southwest
move south
move south
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move north
move south
move south
move south
move south
move southeast
move southeast
move south
move southwest
move west
down
move north
move north
move north
move north
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move north
move north
move north
move north
move north
move north
move north
move south
search
zap o north
move north
attack north
attack northwest
attack northwest
attack northwest
attack northwest
attack north
attack north
attack north
attack north
attack northwest
fire north
fire north
fire north
fire north
fire north
fire north
fire north
fire north
fire north
fire north
move northeast
move northwest
pickup
move north
pickup
move north
pickup
move north
move north
move north
pickup
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move north
move south
move north
move north
move south
move south
move north
move north
move south
move north
move north
move south
move north
move south
move north
move south
move south
move south
move north
move south
move north
move south
move north
move south
move south
move south
move south
move north
move north
move north
move north
move south
move north
move north
move north
move south
move north
move south
move north
move north
move north
move northeast
move north
move north
move east
move south
move east
move northeast
move northeast
down
move north
move west
move south
move west
move southwest
pickup
move southwest
move northwest
move north
move northwest
pickup
move south
move west
move north
move west
move west
move south
move northeast
move east
move west
move west
move southwest
move west
move west
wield b
dig south
move west
move west
move east
move west
move east
move west
move east
move west
move west
move west
move east
move east
move east
move west
move east
move west
move east
move west
move west
move west
move east
move east
move west
move east
move west
move west
move east
move west
move east
move west
move west
move east
move west
move west
move west
move northwest
fire west
fire west
fire west
wield a
attack northwest
attack west
attack west
fire west
fire west
fire west
fire west
attack southeast
attack southeast
move northwest
pickup
move west
pickup
move south
pickup
move south
pickup
move northwest
pickup
move northwest
attack southwest
attack southwest
pickup
move southwest
pickup
move west
move northwest
move west
move northwest
move northwest
move west
move west
move west
move west
move southwest
move northwest
move west
move west
move southwest
move northeast
move east
move east
move southeast
move south
move south
move south
move south
move south
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move southeast
move southeast
move east
move northeast
move north
pickup
move east
move east
move east
move east
move east
pickup
move south
move south
move southeast
move southeast
move east
move east
move east
move east
move east
move east
move southeast
move northeast
move east
move east
move east
move east
move east
move southeast
move southeast
move south
move south
move southwest
move south
move southwest
move west
move west
move west
read obelisk
read r
move southwest
move south
move southwest
down
move west
pickup
wield r
move southwest
pickup
move southeast
pickup
read t
move west
move west
pickup
move northwest
pickup
move west
move northwest
move northwest
move north
move northwest
move northeast
move north
move northwest
move northwest
move north
move north
move northeast
move west
move west
pickup
read u
move west
move northwest
move northwest
move northwest
move west
move west
move southwest
fire west
fire west
move west
fire west
fire west
attack west
attack west
attack west
attack west
attack west
attack west
move west
move west
pickup
move west
pickup
move west
move west
pickup
move west
move northwest
move northwest
move west
move west
move west
move west
move northwest
move northwest
move northwest
move west
attack southwest
attack southwest`},{player:`cautious bot`,seed:60,how:`died`,cause:`killed by a cave orc on level 7`,deepest:7,commands:`move south
move southwest
move south
move south
move south
move southwest
move west
move southwest
move west
move west
move north
move north
move north
move north
move north
move north
move south
move south
move south
move south
move south
move southwest
move southwest
move south
move southeast
attack south
attack east
attack east
attack southwest
attack southeast
attack southeast
attack east
attack east
attack west
attack west
attack west
attack west
attack west
attack west
drink d
attack west
attack west
attack south
attack southwest
move southeast
attack southeast
move east
attack east
attack east
attack east
attack west
pickup
move east
move east
move south
move east
move east
move east
move south
move south
move southeast
move east
move southeast
move south
move southeast
move southeast
move northeast
move northeast
move east
move southeast
move southeast
move east
move east
move southeast
move southeast
move southeast
pickup
move south
move south
move southeast
pickup
move west
move southwest
move southwest
move south
move south
wield f
read e
move south
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move southeast
move south
attack south
move south
move south
move south
move southeast
throw a east
attack east
attack east
attack east
move south
pickup
move east
move northeast
pickup
move east
move southeast
pickup
move west
move west
move west
move west
move west
move west
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move northwest
move northwest
move northwest
pickup
move northwest
move north
move north
move northwest
move northwest
move north
move northwest
move north
move north
move northeast
move southwest
move south
move southwest
move west
move west
move east
move east
move northeast
move north
move north
move north
move north
move north
move northeast
move northeast
move northeast
move northwest
move west
move northwest
move north
move northeast
move north
move north
move northwest
move north
move northwest
move northwest
move west
move northwest
move east
move west
move northwest
move north
move south
move north
move northwest
move south
move southeast
wield a
dig east
move southeast
move southeast
move east
dig east
move southeast
wield d
move southeast
move south
move southeast
move east
move south
move east
move east
move northeast
move east
move northeast
move southeast
move southeast
move southeast
move northwest
move southeast
move northwest
move southeast
move southeast
move southeast
move northeast
move northeast
move southwest
move northeast
move east
move west
move east
move west
move southwest
move southwest
move northeast
move northeast
move east
move west
move southwest
move northeast
move east
move southeast
move south
move south
move south
move south
move south
move southeast
move southeast
pickup
move southeast
move southeast
move south
move south
move south
move southeast
move southeast
move southeast
move east
move southeast
move east
move northeast
move southwest
move west
move southwest
move south
move south
move south
move southeast
move south
move south
move south
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
attack north
move north
move northwest
move west
zap g northwest
move west
move west
move west
move west
move west
move west
move west
move west
pickup
move north
move north
move north
move north
move north
move north
move northwest
move northwest
move north
move north
move northwest
move north
move north
move north
move north
move north
move northeast
move northeast
move northeast
move northwest
move west
move northwest
move north
move northeast
attack northwest
attack northwest
move east
move east
move northeast
move east
move northeast
move northeast
move north
move northeast
move southwest
move northeast
move east
move east
move east
move northeast
move east
move west
move east
move west
move east
move west
move west
move east
move west
move east
move east
move west
move east
move west
move east
move northeast
move north
move north
move north
throw f north
throw c north
move north
throw c north
throw c north
move north
move north
throw c north
pickup
move north
pickup
move north
move north
pickup
move east
move southeast
move southeast
pickup
read k g
move south
move south
move southeast
move east
move east
move southeast
move south
move southeast
move southeast
move east
move east
move east
move east
move northeast
move east
move southeast
pickup
move southeast
move southeast
pickup
move north
move north
move north
move northwest
move northwest
pickup
move southwest
move southwest
move southwest
move west
move west
move west
move west
move northwest
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move southwest
move south
move south
move south
move southwest
move west
move west
move southwest
move west
move west
move southwest
move south
move southeast
move southeast
move southeast
move southeast
move southeast
move northeast
move northeast
move east
move southeast
move south
move south
move south
move south
move southeast
move south
move southeast
move southeast
move southeast
move south
move south
move south
move southeast
move southeast
move southeast
move east
move southeast
move east
move east
read obelisk
move west
move west
move west
move northwest
move northwest
move northwest
move northwest
move north
move north
move north
move north
move northwest
move northwest
move northwest
move northwest
down
move west
move west
move west
move northwest
move west
move northwest
move west
move west
move southwest
throw j west
throw k west
attack west
attack west
attack west
attack west
attack west
attack west
move west
move west
move west
throw c southwest
attack southwest
pickup
move west
pickup
move south
move southwest
pickup
move south
move south
move south
move southwest
throw l northwest
throw k northwest
throw c northwest
throw c northwest
throw c northwest
throw c northwest
throw c northwest
throw c northwest
move south
move southeast
move southwest
move southwest
move south
move south
move south
move south
move south
attack southwest
attack southwest
move southeast
move west
move southwest
pickup
move south
move south
move south
move south
move south
move south
move southwest
move south
drink j
move south
move southwest
move southwest
move south
move southwest
move west
move west
move southwest
move south
move south
move southeast
move south
move south
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move southeast
move southeast
move southeast
pickup
move southwest
pickup
move northwest
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move northwest
throw c west
attack west
pickup
move west
move west
pickup
move east
move east
move east
move east
move east
move northeast
move north
move north
move northeast
move east
move east
move northeast
move north
move northeast
move northeast
move north
move north
move northeast
move east
throw m northeast
move northeast
move northeast
move north
move east
move northeast
attack northeast
move northeast
pickup
move east
move northeast
move northeast
pickup
move south
move south
move southwest
move south
move south
move southeast
pickup
move west
move northwest
move northwest
move northwest
move north
move west
move northwest
move northwest
move northwest
move north
move north
move north
move north
move north
move northeast
move northeast
move east
move east
move east
move west
move west
move west
move northwest
move north
move northwest
move northwest
move northwest
pickup
move west
move west
move west
attack west
move west
move northwest
throw o west
throw o west
throw m west
throw m west
throw m south
drink f
attack south
attack south
attack south
attack south
attack west
move south
move south
move south
move south
move south
read obelisk
read i
move north
move north
move north
pickup
move north
move northwest
move west
pickup
move north
move north
move north
move north
move north
pickup
move south
move south
move south
move south
move southwest
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
pickup
move south
move southeast
pickup
move northwest
move northwest
move northwest
pickup
move south
move south
move south
move southwest
move west
move southwest
move west
move southwest
move west
move west
move east
move east
wield a
dig east
move east
dig east
move east
dig east
move east
search
search
search
search
search
dig east
move east
search
search
search
search
search
dig east
move east
search
search
search
search
search
dig east
move east
search
search
search
search
search
dig east
move east
search
search
search
search
search
dig east
move east
search
search
search
search
search
dig east
move east
dig east
move east
dig east
move east
dig east
move east
search
search
search
search
search
dig east
move east
wield c
move northeast
move north
move northeast
move northeast
move north
move northeast
move east
move east
move east
move east
move southeast
move southeast
move southeast
move south
move south
move south
move southwest
move south
move south
move south
move south
move south
move north
search
search
search
search
throw m south
throw m south
throw k south
attack south
attack south
move south
attack southwest
move south
pickup
move south
move south
move south
pickup
move south
move south
move southwest
move south
move southwest
move south
move south
move south
move southwest
move southwest
move southwest
move west
move west
move southwest
move south
move south
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
move south
move southwest
move northeast
move north
move northeast
move northeast
move east
move east
move southeast
down
move west
move northwest
move north
move north
move north
move northeast
move east
move northeast
move east
move northeast
move north
move northeast
move northeast
move northeast
move northeast
pickup
move west
move northwest
move north
move northeast
move northeast
move northeast
move north
move northeast
move northeast
move north
move north
move north
move northeast
move north
move north
move north
move north
pickup
move south
move south
move south
move south
move southwest
move south
move south
move south
move south
move south
move south
move north
move south
move north
move northwest
move southwest
move northeast
move southeast
move northwest
move southwest
move northeast
move southwest
move northeast
move southeast
move south
move north
move northwest
move southwest
move northeast
move southwest
move northeast
move southeast
move south
move north
move south
move north
move northwest
move southwest
move northeast
move southwest
move northeast
move southeast
move northwest
move southeast
move south
move north
move northwest
move southeast
move northwest
move southwest
move northeast
move southwest
move northeast
move southeast
move south
move south
move north
move north
move northwest
move southwest
move south
move southwest
move southwest
move southwest
move south
move south
move southeast
move southeast
move southeast
move east
move northeast
throw o east
throw o east
throw k east
throw k east
throw k east
throw k east
attack east
move east
move east
pickup
move east
pickup
throw q east
attack east
attack east
move east
move east
pickup
move east
pickup
move west
move west
move west
move west
move west
move west
move southwest
move west
move west
move west
move west
move west
move southwest
move south
move southwest
move west
move southwest
move west
move southwest
move south
move south
move south
move southwest
move west
move west
move southwest
pickup
move west
pickup
read t
move north
move north
move northwest
move west
move west
move northwest
move northwest
move west
move northwest
pickup
wear t
move north
move northeast
move northeast
move north
move northwest
move north
move north
move north
move north
move north
move north
throw q northeast
throw q northeast
throw k northeast
attack northeast
attack northeast
attack northeast
attack northeast
attack northeast
move northeast
move northeast
pickup
move northeast
pickup
move northwest
pickup
move north
move northeast
pickup
move west
move southwest
move southwest
pickup
move west
move northwest
move northwest
move northwest
move north
move northeast
move northeast
throw t northwest
throw s northwest
attack northwest
attack northwest
attack northwest
attack north
attack northwest
attack northwest
move south
search
attack north
attack north
attack north
attack north
attack north
throw k north
move north
move north
pickup
move west
move west
pickup
move north
pickup
move northwest
pickup
move west
move west
move west
pickup
move east
move east
move east
move southeast
move southeast
move southeast
move southwest
move southwest
move south
move south
move south
move south
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move southeast
move south
move south
move south
move south
move south
move southeast
move southeast
move east
move east
move southeast
move south
move south
move south
move southwest
move west
move southwest
move south
move south
move south
move south
move south
move southeast
move southwest
move west
move west
move north
move north
move north
move north
move south
move south
move south
move southwest
move west
move west
move west
throw u southwest
throw t southwest
attack southwest
move southwest
move southwest
pickup
move southwest
pickup
move northwest
move north
move northwest
pickup
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move east
move northeast
move east
pickup
read obelisk
move west
move southwest
move west
move northwest
move north
move north
move north
move north
move north
move northeast
throw u east
move east
move east
move east
pickup
move north
move north
move north
move northwest
move northwest
move west
move west
move northwest
move north
move north
move north
move north
move northwest
move north
move north
move northwest
move north
move north
move north
move north
move north
move northwest
move west
move west
move northwest
down
move northeast
pickup
takeoff b
wear w
move north
move north
move northeast
pickup
move north
move north
move north
move northeast
move north
move northeast
move northeast
move north
move north
move northeast
move north
move northeast
move east
move northeast
move north
move north
move north
move northeast
move northeast
pickup
move northwest
move northwest
move north
move northwest
move west
move northwest
move north
move north
move north
move north
move north
move northwest
move northwest
move northwest
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move southeast
move east
move southeast
move south
move southeast
move east
move east
move southeast
move southeast
attack east
pickup
move east
attack east
attack east
attack east
attack east
move east
move east
move southeast
move south
move south
move south
move southwest
move southeast
move southeast
move east
move east
move southeast
move east
move east
move east
move east
move east
move east
move east
pickup
move east
move east
move southeast
move southeast
move east
move east
move southeast
move southeast
move south
move southeast
move east
move southeast
move northwest
move west
move northwest
move north
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move northwest
move west
move west
move northwest
move northwest
move west
move northwest
read obelisk
move southeast
move east
move east
move southeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move southeast
move southeast
move east
move east
move southeast
move southeast
move northwest
move southeast
move northwest
move southeast
move northwest
move southeast
move northwest
move southeast
move south
move southeast
move east
move southeast
move northwest
move southeast
move southeast
down
move south
move south
move south
move south
move east
move north
move north
move northeast
pickup
move north
move northeast
pickup
move south
move south
move south
move south
move south
move east
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move east
move east
move northeast
move east
move east
move east
pickup
read A
move southeast
move southeast
move southeast
pickup
move east
move northeast
search
move northeast
throw v east
attack east
throw t east
throw k east
move east
move east
pickup
move east
move east
move southeast
move southeast
move east
move east
move east
move northeast
move east
move northeast
move north
move north
move northeast
move north
move north
move northeast
move north
move northeast
move north
move north
pickup
move northwest
move west
move south
move west
move south
move west
move south
move southeast
move south
move southeast
move south
move south
move southwest
move south
move south
move south
move south
move south
move south
move south
pickup
ready A
move southwest
move south
throw y southeast
throw y southeast
throw k southeast
throw k southeast
throw k southeast
throw k southeast
move southeast
attack southeast
move southeast
pickup
move south
move southeast
move east
move southeast
pickup
move south
move south
move south
move south
move south
move south
pickup
move south
move south
move south
move south
move southwest
move southeast
move east
move southeast
move south
move southeast
move northwest
move south
move north
move south
move south
move south
move southwest
move west
move west
move west
move southwest
move south
move southwest
move southwest
move west
move west
move southwest
move south
move southwest
move west
throw z northwest
throw z northwest
throw k northwest
throw k northwest
throw k northwest
throw k northwest
throw k northwest
move northwest
move northwest
pickup
move south
move south
move south
move west
move north
move north
move west
move south
move south
move west
move north
move north
move west
move south
move south
move west
move north
move north
move west
move south
move south
move north
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move northwest
move west
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move northeast
move north
move northeast
move northeast
move north
move northeast
move east
move east
move east
move east
move northeast
move southeast
move east
move northeast
move northeast
move north
move north
move northeast
move west
move northwest
pickup
move south
move southeast
move south
move southeast
move east
move east
move northeast
move northeast
move northeast
move east
move east
move east
move east
move east
pickup
move east
move east
move east
move east
move southeast
move southeast
move southeast
move south
move south
move south
move southwest
move west
move west
move west
move west
move east
move east
move east
move east
move northeast
move north
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move southwest
move southwest
move southwest
move west
move west
move west
move southwest
move west
move southwest
move northwest
move north
move north
move north
move south
move south
move south
move southwest
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move east
move west
throw A northwest
throw A northwest
throw k northwest
move northwest
attack north
pickup
move northwest
pickup
move northwest
pickup
move south
move south
move south
down
move west
move west
move west
move northwest
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northwest
move northwest
move northwest
move north
move north
attack northwest
attack northwest
attack northwest
attack northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move northwest
move northwest
move west
move west
move northwest
move south
move southwest
move southwest
move south
attack southwest
attack southwest
attack southwest
move southwest
move west
move southwest
move southwest
throw B south
move south
move south
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
throw k southwest
throw k southwest
move southeast
throw k south
throw k south
throw k south
drink p
drink p
drink v
move southwest
pickup
move south
move south
move southeast
pickup
move south
pickup
move south
pickup
move northeast
move east
move southeast
move southeast
move south
move southeast
move south
move south
move south
move southeast
move east
move southeast
attack east
attack east
attack east
attack east
attack east
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
move northwest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
move west
move northwest
move north
move north
move north
move northwest
move north
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move northwest
pickup
move southwest
pickup
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move north
move north
move northeast
move northeast
move east
move northeast
move north
move north
move north
move north
move north
pickup
move east
move southeast
move southeast
move east
move east
move southeast
move southeast
move east
move northeast
move north
pickup
move east
move east
move east
move east
pickup
move east
move east
move east
move southeast
pickup
move south
move southeast
move southeast
move southeast
move south
move south
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southeast
throw y southeast
attack southeast
attack southeast
attack southeast
attack southeast
drink t
attack south
attack south
attack south
attack south
attack south
attack south
attack south
read x
pickup
move southeast
move southeast
pickup
move west
move west
move west
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
pickup
move south
move southwest
move southwest
pickup
move south
move southeast
move southeast
move southeast
move south
move southeast
move south
move south
move south
move south
move south
move south
move south
move north
move north
move north
move north
move north
move north
move northeast
move east
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
throw x south
throw x south
move south
move south
pickup
move south
move southeast
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northwest
move west
move northwest
move northwest
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northwest
move northwest
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
down
move north
move northwest
move north
move northeast
move northeast
move northeast
move northwest
move north
move north
move north
move north
move south
move south
move south
move south
move southeast
move east
move northeast
move north
move northeast
move east
throw x northwest
attack northwest
attack northwest
throw x north
attack west
attack northwest
attack north
attack north
attack north
attack north
attack north
rest
move northeast
move northwest
pickup
move northwest
move north
move north
move north
move northeast
move north
move north
move north
move northwest
move north
move north
move north
move west
move south
move south
move west
move north
move north
move west
move south
move south
move west
move north
move north
move west
move south
move south
move west
move southwest
move west
move southwest
move south
move south
move southwest
move southwest
move west
move west
move northwest
move west
move west
throw k southwest
throw k southwest
attack southwest
move southwest
move southwest
pickup
move southwest
pickup
move west
move southwest
move southwest
move south
move southeast
move south
move south
move south
move south
move southwest
move east
move southeast
move southeast
move south
move south
move south
move southeast
move east
move northeast
move northeast
move northeast
move north
move north
read obelisk
move south
move south
move southeast
move east
move east
move east
move east
move southeast
move south
move south
move southeast
move southeast
pickup
move south
move southeast
move south
throw k southeast
throw k southeast
throw k southeast
throw k southeast
throw k southeast
throw k southeast
move southeast
move southeast
move southeast
pickup
move south
move south
move southeast
move west
move east
move east
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
move southeast
move south
move south
move southwest
move west
move west
move west
move west
move southwest
move southwest
move west
throw k southwest
attack southwest
attack southwest
attack southwest
attack southwest
attack west
attack west
attack west
attack west
attack west
attack west
attack northwest
attack northwest
attack northwest
attack northwest`},{player:`diver bot`,seed:18,how:`died`,cause:`killed by a killer bee on level 7`,deepest:7,commands:`move north
move northwest
pickup
move west
move northwest
move north
move north
move northwest
move west
move northwest
move north
move north
move northwest
move north
move north
move northeast
move northeast
move east
move east
move northeast
move north
move north
move north
move northeast
move northeast
move east
move east
move east
move northeast
move east
move east
move east
pickup
attack north
attack north
attack north
attack north
move south
pickup
move north
move north
move north
move north
move northwest
move north
move northeast
move north
attack north
attack north
attack north
move north
move north
move north
move northeast
attack north
attack north
attack north
attack north
attack north
attack north
move north
move north
move northeast
move west
throw e north
throw e north
throw e north
throw e north
throw e north
throw e north
move north
attack north
attack north
attack north
attack north
move southwest
move west
move west
search
search
search
search
attack east
attack east
attack east
move north
attack southeast
attack southeast
attack southeast
move north
move north
move northwest
move east
move west
attack west
attack west
attack west
attack west
attack west
move northwest
move southeast
move southeast
move south
move south
move southeast
move northeast
move northeast
pickup
move north
pickup
move north
pickup
move north
pickup
move north
pickup
move west
pickup
move north
pickup
move south
move south
move south
move south
move south
move south
move southwest
move northwest
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
throw g southwest
attack southwest
attack southwest
attack southwest
move southwest
move southwest
pickup
move west
move west
move west
move west
move west
move southwest
move south
move south
move south
move south
move south
move southwest
move west
move west
move southwest
move north
move northwest
move northwest
move southwest
move west
move northwest
move northwest
move north
move northwest
move north
move northwest
move north
move north
move northwest
move northwest
down
move east
move east
move northeast
move east
move east
move east
move southeast
move east
move east
move east
move east
move east
move northeast
move north
pickup
move east
move south
move south
move east
move east
move east
move south
move southeast
pickup
move north
move northeast
pickup
move east
pickup
move north
move north
attack northwest
move north
pickup
move west
move west
move west
move west
move west
move southwest
move southwest
move southwest
move northeast
move southwest
move west
move west
move west
move west
move west
move east
move east
move west
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move west
move northwest
move northwest
move west
move northwest
move northwest
move west
move west
move west
move northwest
move west
move northwest
pickup
move north
move north
move north
pickup
move north
move northeast
move northeast
move north
move north
move north
move north
move northeast
move east
move northeast
move northeast
pickup
move southwest
move southwest
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move northeast
move north
move north
move northeast
move east
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move east
move northeast
move southwest
move west
move southwest
move southwest
move southwest
move southwest
move southwest
move southwest
move west
move southwest
move south
move south
move southwest
move south
move south
move south
move south
move south
move south
move southeast
move east
move east
move east
move east
read obelisk
move west
move west
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move northeast
move east
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move east
move northeast
move north
move north
move north
move north
move north
move northeast
down
move east
move northeast
move northeast
move north
move northwest
move northwest
move north
move north
move north
move north
move north
move north
move northeast
move east
move northeast
move northeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move southeast
move northeast
move northeast
move east
move east
move east
move northeast
move east
move east
move east
move northeast
move east
move east
move west
move east
move west
move east
throw g east
move west
move east
move west
move east
throw g northeast
throw g northeast
attack northeast
move northeast
move northeast
pickup
move east
move east
move east
move southeast
pickup
move south
throw g southwest
attack northeast
attack southwest
attack southwest
pickup
move southwest
move southwest
move southwest
pickup
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
read o d
move northeast
move east
move northeast
throw g south
down
move east
move east
move southeast
move east
move southeast
move east
move east
move east
move northeast
move north
pickup
read o f
move north
move east
move south
move south
move east
move north
move north
move east
move south
move south
move east
move north
move north
move east
move south
move south
move east
move north
move north
move east
move northeast
pickup
move south
move south
move south
move south
move south
move south
move southeast
move east
move east
move northeast
move north
move north
move north
move south
move south
move south
move south
move south
move southeast
throw g east
throw g east
move east
throw g southeast
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
attack east
attack northeast
attack northeast
attack east
attack southeast
attack southeast
attack east
attack east
attack east
move northeast
move east
move southeast
pickup
move south
move southwest
pickup
throw g south
throw g south
throw g south
throw g south
throw g south
move south
move southeast
move southeast
pickup
move south
move southeast
move south
move southeast
move southwest
move south
move southwest
move southwest
move south
throw g south
attack south
attack south
attack south
move southeast
move southwest
pickup
move south
move south
move south
move south
move east
move south
move southeast
move north
move northeast
move northeast
move north
move northeast
move east
move northeast
move northeast
move north
move north
move north
attack north
attack north
move north
move northeast
move southwest
move south
move south
move south
move south
move southwest
move southwest
move west
move west
move northwest
pickup
takeoff c
wear q
move west
move west
move west
move west
move southwest
move south
move southeast
move southeast
move southeast
move southeast
move south
move southwest
move southwest
move southwest
move south
move southwest
move south
move southeast
pickup
move south
move south
move south
move south
move south
move west
move north
move west
move north
move north
move north
move north
move north
move west
move south
move south
move south
move south
move south
move south
move west
move northwest
move north
move north
move north
move northwest
pickup
wield r
move west
move west
move west
move west
move west
move northwest
move northwest
move north
move northwest
move northwest
move west
move northwest
move north
move northwest
move west
move northwest
move north
move northwest
move south
move southeast
move southeast
move east
move southeast
move south
move southeast
move east
move southeast
move southeast
move south
move southeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move south
move south
move south
move east
move northeast
move east
move southeast
move south
move southeast
move southeast
move east
move east
move east
move east
move east
move east
down
move north
move northeast
move north
move northwest
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move northeast
throw g northeast
throw g northeast
throw g northeast
move north
move north
move north
move north
attack southeast
attack southeast
move east
move south
attack south
attack south
move southeast
pickup
move north
move north
move northeast
pickup
move south
move south
move south
move south
move south
move east
move north
move north
move northeast
pickup
move north
move east
move south
move south
move south
move south
move east
move north
move northeast
pickup
move north
move north
move south
move south
move south
move south
move southeast
move east
move southeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move southeast
move east
move east
move northeast
move north
move north
read obelisk
read s
move south
move south
move southwest
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move southeast
move east
move east
move east
throw r east
throw r east
move east
move east
pickup
move east
move east
throw r southeast
pickup
move southeast
down
move east
move east
move east
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
attack southeast
move southeast
move east
throw r east
attack east
attack east
attack east
attack east
attack east
attack east
throw r east
move east
move east
pickup
throw r east
move east
throw r east
attack east
attack east
attack east
move east
move east
pickup
move east
pickup
move east
move northeast
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move northwest
move west
move west
move west
move northwest
move west
move northwest
move northwest
move west
move northwest
move north
move north
move north
move north
move west
attack southwest
throw r south
move south
move south
pickup
move south
move south
move west
move north
move north
move north
move north
move west
move south
move south
move south
move south
move west
move west
move west
move west
move west
move north
move north
move north
move north
move west
move south
move south
move south
move south
move west
move north
move north
move north
attack northwest
attack northwest
attack north
attack north
attack north
attack north
attack north
attack west
move north
move west
move south
move south
move south
move south
move west
move north
move north
move north
move north
move north
move northwest
move southwest
move south
move south
move south
move south
move south
throw r north
attack north
attack north
move south
pickup
move north
move north
move north
pickup
move north
move north
move north
move northeast
move north
move north
move north
move north
move north
move northeast
move northwest
move north
move north
move north
move northwest
move east
move northeast
pickup
move northeast
pickup
drink t
move north
move northwest
pickup
move north
move northeast
pickup
move west
move west
move west
move west
pickup
move north
move north
move northwest
move southwest
move southwest
move southwest
pickup
move south
move south
move south
pickup
move east
move east
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move southeast
move east
move east
move west
move west
move northwest
move north
move north
move north
move north
move northeast
move northeast
search
move north
move north
move north
move north
search
move west
move west
move west
move west
move west
move west
move west
move west
search
search
move east
move east
move east
move east
move southeast
move southeast
move southeast
move southeast
search
move southwest
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southeast
move east
move east
move east
move southeast
move southeast
move southeast
move southeast
move southeast
move southeast
move east
move southeast
move southeast
move east
move southeast
move east
move east
move east
move east
move east
move east
move east
throw r southeast
throw r southeast
throw r southeast
throw r southeast
move southeast
drink f
attack southeast
attack southeast
move southeast
move southeast
pickup
move east
move east
search
move west
move west
move west
move west
move west
move northwest
move northwest
move northwest
search
search
move east
move east
move east
move east
move east
move southeast
move southeast
move southeast
search
move west
move west
move west
search
move west
move west
search
move north
move north
move north
search
move east
move east
search
move east
move southeast
move southeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
search
search
move west
move west
move west
move west
move west
move west
move west
move west
move west
search
move west
move west
move west
move west
move west
move west
search
move northwest
move northwest
move northwest
move west
move west
move west
move west
move northwest
move northwest
move northwest
move west
search
move northwest
move north
search
move north
move north
move north
search
move west
move west
move west
move west
move west
move west
move northwest
search
move south
move south
move south
move southwest
move southwest
move southwest
search
search
move north
move northeast
move northeast
move northeast
move northeast
move northeast
search
move west
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
search
move north
move north
move north
move north
move north
move northeast
move northeast
search
move west
move west
move west
move west
move northwest
move northwest
move northeast
move north
move north
move north
move north
move north
move northeast
move east
move east
move northeast
move northeast
move north
move north
move northeast
move east
pickup
read w i
move north
move north
move northwest
move northwest
pickup
move east
move east
move east
move east
move east
move east
move northeast
move east
throw v east
attack east
attack east
attack east
attack east
attack east
attack east
throw v east
attack east
throw v east
drink f
attack east
attack east
move east
move east
pickup
move east
move east
move east
attack southeast
attack southeast
attack southeast
move southeast
move southeast
move east
move northeast
throw u south
throw u south
throw u south
throw u south
move south
move south
move south
pickup
move south
move southeast
move south
move south
move south
move south
move south
move south
move southwest
move west
move west
move west
read obelisk
read u
move east
move east
move east
move southeast
move south
move southeast
move south
move south
move southeast
move southeast
down
move south
move south
move south
move south
move southeast
move southeast
move southeast
move south
move south
move southwest
move southeast
move south
move south
move south
throw u south
throw u south
attack south
attack south
throw u south
throw u south
attack south
attack south
attack south
attack south
attack south`},{player:`cautious bot`,seed:48,how:`died`,cause:`killed by a queen bee on level 6`,deepest:6,commands:`move south
pickup
move west
move west
move west
move west
move west
move west
move southwest
pickup
wield g
move west
move west
move northwest
move west
move northwest
move west
move southwest
pickup
move west
move southwest
move south
move west
move northwest
pickup
move south
move south
move south
move southwest
move west
move northwest
read i
move north
move north
move north
move north
move north
move north
pickup
move south
move south
move south
move south
move south
move southwest
move west
throw a west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
attack west
throw d west
throw d west
drink c
move west
throw c west
move west
pickup
move west
throw g west
pickup
throw g west
attack west
attack west
move west
throw g west
move west
pickup
move west
pickup
move west
move northwest
move west
move west
move northwest
move north
move north
move north
attack north
attack north
attack north
move north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
attack north
throw h north
attack north
attack north
move north
move north
pickup
move northeast
move north
move north
move north
throw h northeast
throw g northeast
move northeast
move northeast
pickup
move north
move north
move north
move north
move north
move north
move northwest
move north
move north
move north
move northwest
move north
move northwest
move north
move north
move northwest
move northwest
move north
move north
move north
move northwest
move north
move north
pickup
move north
move north
move northeast
pickup
move east
move east
move east
throw h east
attack east
attack east
attack east
attack east
throw g east
drink c
move east
move east
pickup
move east
move east
move east
move east
move east
move east
move northeast
throw h southeast
attack southeast
attack southeast
attack southeast
attack east
attack east
attack east
attack east
attack east
attack east
attack northeast
attack northeast
throw f southeast
move northeast
pickup
move south
move south
pickup
move southeast
pickup
move northeast
pickup
move southeast
move southeast
pickup
move west
move west
move west
move west
move northwest
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move south
move south
move south
move south
move west
move north
move north
move north
move north
move west
move south
move south
move south
move south
move west
move northwest
pickup
read l
move north
move north
move north
pickup
move southeast
move southeast
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move southeast
move southeast
move south
move south
move southeast
move south
move south
move south
move south
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move southwest
move southwest
move south
move south
move south
move south
move southwest
move south
move south
move south
attack south
attack south
attack south
attack south
move south
move south
move south
move south
move south
move southwest
pickup
move north
move northeast
move northeast
move east
move east
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move east
move east
move east
move east
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move northeast
move east
move southeast
drink j
drink j
move east
move northeast
move north
move north
move north
move north
move north
move northeast
move northwest
move north
move northeast
move southwest
move southwest
move west
move northwest
move southeast
move east
move east
move southeast
move east
move east
move east
move east
move east
pickup
read j
move west
move northwest
move northwest
move northwest
move northwest
move north
move north
move north
move north
move north
move northeast
move north
move north
move north
move north
move north
move north
move northeast
move southwest
move south
move south
move south
move south
move south
move south
move southwest
move southwest
move west
move west
read obelisk
move east
move east
move southeast
move south
move south
move south
move south
move south
move south
move southwest
move west
move west
move northwest
move west
move west
move west
move south
move northeast
move west
move southwest
move southwest
move southwest
move southwest
move southwest
move west
move west
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move west
move northwest
move north
move north
move north
move north
move north
move north
move northeast
move north
move north
move north
move northeast
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northwest
move northwest
move north
move north
move northwest
move north
move north
move northwest
move northwest
move north
move north
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move southeast
down
move south
move south
move south
move southeast
pickup
move southwest
pickup
move east
move east
move east
move east
move east
move east
pickup
move north
move north
move north
move north
move north
move northeast
move north
move north
move north
move north
move north
move north
move northwest
move north
move north
move north
move north
move north
move north
move north
move northeast
move north
move north
move north
move north
move northwest
move north
move north
move northwest
move west
move west
move west
move northwest
move northwest
move southeast
move southeast
move northwest
move southeast
move east
move west
move east
move west
move east
move west
move northwest
move southeast
move northwest
move north
move northwest
move north
move northeast
move north
move north
move northeast
pickup
move south
move south
move southwest
move southwest
move south
move south
move southeast
read k d
move southeast
move east
move east
move east
move west
move west
move east
move west
move east
move east
move southeast
move south
move south
move southwest
move southwest
move southwest
move southwest
move west
move southwest
move southwest
move southeast
move south
move southeast
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move west
move east
move west
throw i northwest
move northwest
attack west
attack west
attack west
move southeast
move east
move west
move east
move west
attack northwest
attack northwest
attack northwest
move northwest
move northwest
pickup
move southwest
move southwest
move southwest
move southwest
move south
move southwest
move southwest
move south
move south
move southeast
move west
move southwest
move south
move south
move southeast
move south
move south
move southwest
pickup
move west
move west
move west
move west
move southwest
pickup
move northwest
pickup
move south
move south
move south
move southwest
move south
move southwest
move west
move west
move west
move southwest
move south
move southwest
zap l west
throw j west
throw f west
throw f west
move west
move west
pickup
move west
pickup
move west
pickup
move west
move west
move west
move west
move southwest
move southwest
move east
move southwest
move west
pickup
move east
move east
move east
move east
move east
move east
move northeast
move northeast
move northeast
move east
ready n
move east
move northeast
move north
move northeast
move east
move east
move east
move northeast
move north
move north
move northeast
move northeast
move northeast
fire north
fire north
fire north
move north
move north
move north
pickup
move east
move east
move east
move northeast
move north
move northeast
move northeast
move east
move east
move east
move east
pickup
move west
move west
move west
move west
move northwest
move north
move north
move northeast
move northeast
move north
fire northeast
move northeast
move northeast
pickup
move west
move northwest
move northwest
move west
move northwest
move northwest
move west
move west
move west
move northwest
move south
move south
pickup
move west
move west
move west
move west
move northwest
move northwest
move northwest
move northwest
move west
pickup
move east
move east
move east
move east
move east
move east
move east
move southeast
move southeast
move southeast
move east
move east
move east
move southeast
move southeast
move east
move east
move east
fire southeast
fire southeast
fire southeast
fire southeast
fire southeast
fire southeast
move southeast
attack southeast
attack southeast
move southeast
pickup
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
read obelisk
move north
move north
move north
move north
move northeast
move east
move northeast
move northeast
move northeast
move northeast
move north
move north
move northwest
move west
move west
move west
move northwest
move north
move northwest
move north
move north
move north
move northwest
down
move north
move north
move north
move northeast
move east
move northeast
move northeast
move northeast
move east
move northeast
move east
move east
move east
move east
move east
move northeast
move northeast
pickup
move east
move east
move east
move northeast
move north
pickup
move north
move south
move northeast
attack northeast
attack northeast
move northwest
fire northeast
fire east
move north
move north
move northwest
move west
move west
move west
move northwest
move north
move northwest
move west
move west
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move south
move south
move south
move south
move south
move south
move south
move southwest
move west
move southwest
attack west
attack west
attack west
attack west
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southwest
move west
move west
move southwest
move southwest
move southwest
move southwest
move southeast
move south
move south
move south
move south
move southwest
move west
move northwest
move southeast
move east
move northeast
move north
move north
move north
move north
move northwest
move west
move northwest
move southeast
move east
move northeast
move northeast
move northeast
move northeast
move east
move east
move east
move east
move east
move northeast
move northeast
move northeast
move northeast
move east
move northeast
move northeast
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move southwest
move southwest
move south
move south
move south
move south
move southeast
move south
move south
move south
move south
move south
move southeast
pickup
move southwest
move south
move south
move south
move south
move south
move south
pickup
move west
move west
move west
pickup
move west
move west
move west
move west
pickup
move east
move east
move east
move east
move east
move east
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move northwest
move north
move north
move north
move north
move northeast
move northeast
move north
move north
move north
move north
move northeast
move east
move east
move northeast
move northeast
move northeast
move northeast
pickup
move north
move northwest
pickup
move west
move west
move northwest
move west
move west
move west
move northwest
move north
move north
move north
move north
move north
move north
pickup
move west
move southwest
move southwest
move southeast
move west
move west
move west
move west
move west
move west
move east
move east
move east
move west
move east
move east
move east
move west
move east
move east
move northwest
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
fire northeast
fire northeast
fire northeast
move north
attack southeast
attack southeast
attack southeast
move northeast
move east
pickup
move northeast
pickup
move west
move west
move southwest
move northwest
move west
move southwest
move southwest
move southwest
pickup
move east
move northeast
move east
move east
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move southwest
read u
wield l
move west
move southwest
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southwest
move west
move west
move southwest
move southwest
move southwest
move southwest
move west
move west
read obelisk
move east
move east
move northeast
move northeast
move northeast
move northeast
move east
move east
move east
move east
move east
move northeast
move northeast
attack east
attack east
attack east
move northeast
move northeast
move east
move northeast
move northeast
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move southwest
move southwest
move south
move south
move south
move south
move southeast
down
move north
move northeast
move northeast
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move east
move east
move northeast
move east
move east
attack east
fire east
fire east
attack east
move east
move east
pickup
move north
move north
move north
move north
move north
move north
move north
pickup
move north
move north
move northeast
move east
move east
move east
move northeast
move north
move northeast
move northeast
pickup
move northeast
move northeast
pickup
move northeast
move east
move east
move east
attack east
fire east
fire east
fire east
fire east
attack east
attack east
move east
fire northeast
fire northeast
fire northeast
fire northeast
fire northeast
fire northeast
move east
drink j
drink t
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
pickup
move north
move northeast
pickup
move east
fire east
fire east
move east
fire east
move east
pickup
move east
attack east
search
search
search
search
search
search
search
search
search
search
search
search
rest
pickup
move north
move north
move north
move north
move east
move south
move south
move south
move south
move east
move north
move north
move north
move north
move east
move south
move south
move south
move south
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
move west
move west
move west
move west
move west
attack southwest
attack southwest
move west
move west
move northwest
move northwest
move north
move north
move north
move north
move north
move northeast
move northeast
fire west
fire west
fire west
fire west
attack west
attack west
attack west
attack north
attack north
attack north
attack north
attack north
attack north
attack west
attack northwest
attack northwest
fire west
fire west
pickup
move north
pickup
move southwest
pickup
move west
move northwest
pickup
move west
pickup
move west
move west
attack southwest
move southwest
pickup
move west
move southwest
move west
move west
move west
zap u west
attack west
attack west
rest
move west
fire west
attack west
search
move west
move west
search
pickup
move west
move west
search
search
move west
move west
move west
move west
move northwest
move southwest
move northeast
move north
move northeast
read obelisk
move southwest
move south
attack southwest
attack southwest
attack southwest
move southwest
move west
move southwest
move west
move west
attack west
move northwest
move south
move south
move south
move south
move west
move north
move north
move north
move south
move south
move south
move south
move south
move north
move north
move north
move northeast
move northeast
move east
move east
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move north
move north
move northeast
pickup
move northwest
pickup
move southeast
move southeast
move southeast
move southeast
move southeast
move southeast
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southwest
move west
move west
move west
move southwest
move south
move southeast
move south
move south
move south
move south
move south
move south
move south
move southeast
move northeast
move north
move north
move north
move north
move north
move north
move south
move south
move south
move south
move south
move southwest
move south
move south
move southeast
move south
move southeast
move east
move east
move east
move east
move east
move southeast
move northeast
move southeast
move south
move southeast
move south
move southeast
move southeast
move east
move east
move southeast
move northwest
move west
move west
move northwest
move northwest
move north
move northwest
move north
move northwest
move southwest
move south
move south
move south
move south
move south
move north
move north
move north
move north
move north
move northwest
move west
move west
move west
move west
move west
move northwest
move north
move northwest
move north
move northwest
move west
move west
move west
move west
move west
move southwest
move west
move west
move southwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move southwest
move south
move south
move south
move south
move south
move southeast
move east
move east
move southeast
move southeast
move southeast
move south
move southeast
move east
fire southeast
fire southeast
fire southeast
attack southeast
fire southeast
attack southeast
move southeast
move southeast
pickup
move southeast
fire southwest
fire southwest
pickup
move southwest
pickup
move southwest
pickup
move east
move east
move east
move east
move northeast
move northeast
pickup
move east
pickup
move east
move northeast
pickup
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move northwest
move west
move northwest
move north
move northwest
move northwest
move northwest
move west
move west
move northwest
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move east
move northeast
move east
move east
move northeast
move east
move east
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move northeast
move east
move east
move east
move northeast
move north
move north
move north
move north
move northeast
move north
move north
move northwest
move north
move north
move north
move north
move north
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move west
move east
move east
move east
move west
move east
move west
move northwest
move southwest
move west
move west
move southwest
move west
move southwest
move south
move southwest
down
move south
move south
move south
move south
move southwest
pickup
move north
move north
move north
move north
move north
move west
move northwest
move west
move west
move west
move west
fire west
fire west
move west
move west
pickup
move west
move west
move west
move northwest
move northwest
move northwest
move north
move north
move northeast
move north
move north
move north
move north
move north
move north
move northwest
move north
move north
move north
move north
move north
move north
move northeast
move southwest
move south
move south
move south
move south
move south
move south
move southwest
move southwest
move southwest
move southwest
move southwest
move southwest
move southwest
move southwest
move south
move southeast
move southeast
move south
move southwest
pickup
move west
move west
move west
move west
move west
move southwest
pickup
move west
pickup
move west
move west
move west
move west
move northwest
move north
move north
move north
move northwest
move west
move northwest
move west
move west
fire west
attack west
attack west
move west
move west
pickup
move north
move northwest
pickup
move northwest
move northwest
pickup
move south
attack southwest
attack southwest
read E r
move south
move south
move south
move southwest
move southwest
move south
move south
move south
move south
move south
move south
move south
move south
move south
move south
move southwest
attack west
move southwest
move southwest
attack south
attack south
fire south
fire south
fire south
move south
fire south
fire south
fire south
attack south
fire south
attack south
move south
attack south
attack south
search
search
search
search
fire south
search
attack south
pickup
move south
attack south
attack south
attack south
rest
pickup
move south
pickup
move east
move east
move east
move east
move southeast
move east
move east
move east
move east
move northeast
move north
move north
move north
read obelisk
move south
move south
move south
move southeast
move southeast
move east
move southeast
move east
move east
move east
move southeast
move south
move south
move southeast
move east
move northeast
move east
move northeast
move north
move north
move north
move northeast
move east
move east
move northeast
move north
move northeast
move north
move northeast
move northeast
pickup
move southeast
move southeast
move southeast
pickup
attack west
attack west
move west
move west
move west
move northwest
move northwest
move northwest
move northwest
move northwest
move northwest
search
move northwest
search
search
search
search
search
move north
move north
search
search
search
move north
move northeast
move north
move northeast
move northeast
move northeast
move north
move northwest
move northeast
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move southeast
move southeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move east
move east
move southeast
move south
move south
move south
move south
move south
move southeast
move southeast
move south
move south
move south
move southwest
move west
move west
move west
move west
move west
move west
move west
move southwest
move southwest
move south
move southwest
move south
move south
move south
move southeast
move south
move south
move south
move west
move west
move north
move north
move west
move south
move south
move west
move north
move north
move west
move south
move south
move west
move northwest
move west
move west
move west
move northwest
move southeast
move east
move east
move east
move east
move east
move east
move northeast
move northeast
move northeast
move north
move north
move northeast
move northeast
move east
move east
move west
move west
move southwest
move southwest
move south
move south
move southwest
move west
move west
move west
move southwest
move southwest
move west
move west
fire west
fire west
attack west
attack west
attack west
move west
move west
pickup
move northwest
move west
move west
move west
move west
move west
move west
move west
move west
move northwest
move north
move north
move northwest
move west
move west
move west
move northwest
move west
move west
move northwest
move west
move west
move west
move west
move west
fire west
move west
move north
fire west
fire west
move west
move east
move west
move east
move west
move east
move west
move west
move west
move west
fire southwest
move west
move west
pickup
move south
pickup
move south
pickup
move north
move northeast
move northeast
move north
move north
move north
move northeast
move northeast
move northeast
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
move north
attack northwest
attack northwest
attack northwest
attack northwest
fire north
move north
move north
pickup
move north
move north
move northwest
down
move east
pickup
move northeast
pickup
move east
move east
move southeast
move southeast
move east
move east
move east
move southeast
move east
move east
move southeast
move east
move east
pickup
move east
move northeast
move east
move northeast
move southeast
move east
move east
move east
move east
move east
move east
move east
move northeast
attack east
attack east
attack east
attack east
attack east
drink i
attack northeast
attack northeast
attack northeast
drink i
attack northeast
attack northeast
attack northeast
attack east
attack east
read C
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
move east
move northeast
pickup
move north
pickup
move west
move northwest
move northwest
move north
move northeast
move north
move south
move southwest
move south
move south
move south
move south
move south
move southwest
move southwest
move southwest
move south
move south
move south
move southwest
move west
move west
fire west
fire west
move west
fire west
fire west
fire west
fire west
attack west
move west
pickup
move west
pickup
move south
move south
attack southeast
fire south
fire south
fire south
fire south
fire south
fire south
move southeast
attack southwest
fire east
fire east
attack southwest
fire southwest
fire southwest
fire southwest
fire southwest
fire southwest
fire southwest
move southwest
attack north
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
search
rest
pickup
move southwest
fire south
fire south
pickup
move south
move southwest
attack west
attack west
attack southwest
attack southwest
attack southwest
attack southwest
attack southwest
attack south
attack south
attack south
attack south
attack south`}]},So=[`potion`,`scroll`,`wand`,`throw`,`fire`,`weapon`,`armour`,`ring`],Co=[`potion`,`scroll`,`wand`],wo={potion:`Drink`,scroll:`Read`,wand:`Zap`};function To(e){return zn(e.prospector)?.def.fires??null}function Eo(e,t){let n=t.prospector.bag;switch(e){case`potion`:case`scroll`:case`wand`:case`ring`:case`weapon`:return n.filter(t=>t.kind===e);case`armour`:return n.filter(e=>e.kind===`armour`||e.kind===`shield`);case`throw`:{let e=n.filter(e=>!Vi(t,e)&&e.kind!==`amulet`),r=e=>e.kind===`rock`||e.kind===`ammo`?0:e.kind===`weapon`||e.kind===`glass`?1:2;return[...e].sort((e,t)=>r(e)-r(t))}case`fire`:{let e=To(t);return e?n.filter(t=>vi(e,t)):[]}}}function Do(e,t){return Eo(e,t).reduce((e,t)=>e+(t.kind===`weapon`||t.kind===`armour`||t.kind===`shield`?1:t.count),0)}var Oo=class{#e=new Map;shown(e,t){let n=Eo(e,t),r=this.#e.get(e);return n.find(e=>e.uid===r)??n[0]}remember(e,t){this.#e.set(e,t)}forget(){this.#e.clear()}};function ko(e,t,n){let r=n.prospector,i=t.uid;switch(e){case`potion`:return{kind:`now`,action:{kind:`drink`,item:i}};case`scroll`:if(t.kind===`scroll`&&t.type===`identify`&&n.isKnown(t)){let e=r.bag.filter(e=>e.uid!==i&&!Ao(n,e));if(e.length>0)return{kind:`pick`,title:`Identify which?`,choices:e,make:e=>({kind:`read`,item:i,target:e})}}return{kind:`now`,action:{kind:`read`,item:i}};case`wand`:return{kind:`aim`,verb:`Zap`,down:!0,make:e=>({kind:`zap`,item:i,aim:e})};case`throw`:return{kind:`aim`,verb:`Throw`,down:!1,make:e=>({kind:`throw`,item:i,direction:e===`down`?`north`:e})};case`fire`:return{kind:`aim`,verb:`Fire`,down:!1,make:e=>({kind:`fire`,item:i,direction:e===`down`?`north`:e})};case`weapon`:return{kind:`now`,action:{kind:`wield`,item:r.wielded===i?null:i}};case`armour`:return{kind:`now`,action:r.armour===i||r.shield===i?{kind:`takeOff`,item:i}:{kind:`wear`,item:i}};case`ring`:return{kind:`now`,action:r.rings.includes(i)?{kind:`remove`,item:i}:{kind:`putOn`,item:i}}}}function Ao(e,t){return t.kind===`weapon`||t.kind===`armour`||t.kind===`shield`?t.known:![`potion`,`scroll`,`wand`,`ring`,`gem`,`glass`].includes(t.kind)||e.isKnown(t)}function jo(e,t){let n=t.prospector,r=[],i=Vi(t,e);switch(e.kind){case`potion`:case`scroll`:case`wand`:r.push({word:wo[e.kind],key:e.kind});break;case`ring`:r.push({word:n.rings.includes(e.uid)?`Remove`:`Put on`,key:`ring`});break;case`weapon`:e.kind===`weapon`&&M(e.type).fires&&r.push({word:n.readied===e.uid?`Unready`:`Ready`,action:{kind:`ready`,item:n.readied===e.uid?null:e.uid}}),r.push({word:n.wielded===e.uid?`Put away`:`Wield`,key:`weapon`});break;case`armour`:case`shield`:r.push({word:i?`Take off`:`Wear`,key:`armour`})}let a=To(t);return a&&vi(a,e)&&r.push({word:`Fire`,key:`fire`}),!i&&e.kind!==`amulet`&&r.push({word:`Throw`,key:`throw`}),i||r.push({word:`Drop`,special:`drop`}),[`potion`,`scroll`,`wand`,`ring`].includes(e.kind)&&!t.isKnown(e)&&r.push({word:`Name`,special:`name`}),r}function Mo(e){return e.key!==`wand`&&e.key!==`throw`&&e.key!==`fire`}function No(e){let t=e.prospector,n=t.previousWielded;if(n!==null&&n!==t.wielded)return t.bag.find(e=>e.uid===n&&e.kind===`weapon`)}var Po=xo.recordings,Fo=e.attract.stepMs,Io=e.attract.endPauseMs,Lo=class{#e;#t=0;#n=null;#r=null;#i=[];#a=0;#o=new Oo;constructor(e){this.#e=e}get session(){return this.#r}start(){this.stop(),Po.length!==0&&this.#s(this.#t)}stop(){this.#n!==null&&window.clearTimeout(this.#n),this.#n=null}draw(){let e=this.#r;e&&(this.#e.view.draw(e.game),this.#e.console.update(e.game,this.#o),this.#e.frame(e.game.ending?.score.total??e.game.score(!1).total,e.game.depth),this.#e.foot.textContent=`TURN ${e.game.turn}   SEED ${e.game.seed}`)}#s(e){let t=Po[e];this.#t=e,this.#r=new bo(t.seed,t.player),this.#i=t.commands.split(`
`),this.#a=0,this.#e.console.clear();let n=t.how===`won`?`WON`:`${t.cause.replace(/ on level \d+$/,``).toUpperCase()} ON DEPTH ${t.deepest}`;this.#e.label(`RUN ${e+1} OF ${Po.length} · ${t.player.toUpperCase()} · SEED ${t.seed} · ${n}`),this.draw(),this.#n=window.setTimeout(()=>this.#c(),Fo)}#c(){let e=this.#r,t=this.#i[this.#a++];if(t===void 0||e.game.ending){this.#n=window.setTimeout(()=>this.#s((this.#t+1)%Po.length),Io);return}let n=e.run(t);n.events.length>0&&this.#e.console.say(n.messages),this.draw(),this.#n=window.setTimeout(()=>this.#c(),Fo)}},K=Za;function Ro(e){let t=new Map,n=e.prospector;t.set(`prospector`,{at:{...n.pos},most:n.maxHealth,letter:`@`,kind:`prospector`,inSight:!0});for(let n of e.level.monsters)n.alive&&t.set(n.id,{at:{...n.pos},most:n.maxHealth,letter:n.def.letter,kind:n.kind,inSight:e.sees(n)});let r=new Map(n.bag.map(e=>[e.uid,{...e}]));return{creatures:t,health:n.health,depth:e.depth,bag:r}}function zo(e,t,n=!1,r){let i=t>0?e/t:1,a=n?K.strengthAgainst:K.strength,o=(a.find(e=>i<e.below)??a[a.length-1]).word;if(o!==`BYKIND`)return o;let s=K.strengthByKind;return s[r??`other`]??s.other}function Bo(e,t,n,r,i,a=0){let o=[r?K.criticalWords[r]:void 0,zo(e,t,n,i),String(Math.max(1,Math.round(e)))],s=Math.round(a);return o.filter(Boolean).join(` `)+(s>0?` (ARMOUR ${s})`:``)}var Vo=K.colours,Ho=K.words,Uo=K.conditions;function Wo(e,t,n){let r=[],i=e.prospector,a=e.depth===n.depth&&!t.some(e=>e.kind===`changedLevel`),o=t=>{let r=n.creatures.get(t);if(t===`prospector`)return{at:{...i.pos},seen:r};let a=e.level.monsters.find(e=>e.id===t),o=a!==void 0&&a.alive&&e.sees(a);return!o&&!r?.inSight?null:a?.alive&&!o?r?{at:r.at,seen:r}:null:{at:a?.alive?{...a.pos}:r?.at??a?.pos??i.pos,seen:r}},s=(e,t,n,i=!1)=>{if(!a)return;let s=o(e);s&&r.push({kind:`word`,at:s.at,text:t,colour:n,big:i,prospector:e===`prospector`})},c=!1,l=!1,u=!1;for(let d of t)switch(d.kind){case`attacked`:{let e=d.exchange;if(a&&!d.ranged&&!e.selfHit&&d.from&&d.to){let e=o(d.attacker);e?.seen&&o(d.defender)&&r.push({kind:`lunge`,who:d.attacker,from:d.from,to:d.to,letter:e.seen.letter,prospector:d.attacker===`prospector`,monster:e.seen.kind})}e.critical&&e.hit&&(d.defender===`prospector`?l=!0:d.attacker===`prospector`&&(u=!0));break}case`damaged`:{let e=n.creatures.get(d.who)?.most??d.health+d.amount,i=d.who!==`prospector`,l=[...t.slice(0,t.indexOf(d))].reverse().find(e=>e.kind===`attacked`&&e.defender===d.who),u=l?.kind===`attacked`?l.blow:void 0,f=d.critical!==void 0||e>0&&d.amount/e>=.5;if(s(d.who,Bo(d.amount,e,!i,d.critical,u,d.soaked??0),i?Vo.yourHit:Vo.theirHit,f),i||r.push({kind:`shake`}),a){let e=o(d.who);e&&r.push({kind:`flash`,at:e.at,colour:i?Vo.monsterFlash:Vo.prospectorFlash})}i||(c=!0);break}case`shieldBlocked`:s(d.who,Ho.blocked,Vo.blocked);break;case`condition`:{let e=Uo[d.condition];e&&s(d.who,e,Vo.condition);break}case`knockedBack`:s(d.who,Ho.knockedBack,Vo.condition);break;case`digging`:s(d.who,Ho.digging,Vo.condition);break;case`signature`:{let e=k.signatures[d.move];s(d.who,e.word,Vo.critical,!0);break}case`digBlow`:{if(!a)break;let e=o(d.who);if(!e?.seen)break;r.push({kind:`lunge`,who:d.who,from:e.at,to:d.at,letter:e.seen.letter,prospector:!1,monster:e.seen.kind}),r.push({kind:`grit`,at:d.at,big:!1});break}case`dugThrough`:a&&e.visible.has(`${d.at.x},${d.at.y}`)&&r.push({kind:`grit`,at:d.at,big:!0});break;case`door`:{if(!a||d.how!==`bashed`&&d.how!==`broken`||d.who===`prospector`)break;let t=o(d.who);t?.seen&&r.push({kind:`lunge`,who:d.who,from:t.at,to:d.at,letter:t.seen.letter,prospector:!1,monster:t.seen.kind}),e.visible.has(`${d.at.x},${d.at.y}`)&&r.push({kind:`grit`,at:d.at,big:d.how===`broken`});break}case`dug`:{if(!a)break;let e=Math.min(d.turns,K.grit.mostBlows);for(let t=0;t<e;t++)r.push({kind:`lunge`,who:`prospector`,from:{...i.pos},to:d.at,letter:`@`,prospector:!0,monster:`prospector`}),r.push({kind:`grit`,at:d.at,big:t===e-1});break}case`died`:{if(d.who===`prospector`||!a)break;let e=o(d.who);if(!e?.seen)break;r.push({kind:`vanish`,at:e.at,letter:e.seen.letter,monster:e.seen.kind}),t.some(e=>e.kind===`attacked`&&e.attacker===`prospector`&&e.defender===d.who)&&(u=!0);break}case`experience`:r.push({kind:`reward`,text:`+${d.amount} XP`,big:!1})}let d=K.lowHealth,f=n.health/i.maxHealth>=d&&i.health/i.maxHealth<d&&i.health>0,p=K.vibrate,m=t.some(e=>e.kind===`levelledUp`)?p.levelUp:l?p.criticalAgainst:f?p.lowHealth:c?p.hurt:u?p.yourCriticalOrKill:null;return m&&r.push({kind:`buzz`,pattern:m}),r}function Go(e){let t=e.prospector;return t.health>0&&t.health/t.maxHealth<K.lowHealth}var Ko={about:`The stage 0 tile view's colours. A look decision: Steve can change any of these. Squares in sight are drawn in these colours; remembered squares are drawn dim and colourless, but never darker than the least brightness (0 to 255), so remembered passages stay visible against unseen rock. Weapons and ammunition are steel blue and scrolls parchment, so they are not mistaken for the prospector, who is white. figures names the silhouette each monster is drawn with in the classic view; monsters of one family share one and differ by colour. Unread obelisks have a gold glowing edge; read ones are plain grey stone with no glow (Steve, 21 Dec). Stairs keep their full colour once seen, in sight or not, so the way on is easy to find.`,squares:{rock:`#06040c`,wall:`#4a4260`,wallEdge:`#5f567a`,litFloor:`#cfc6b4`,darkFloor:`#3e3b48`,passage:`#2e2b36`,door:`#8a5a2e`,doorEdge:`#c98a4a`,stairs:`#ede6d8`,stairsMark:`#24124a`,chasm:`#000000`,chasmRim:`#4a4260`,portcullis:`#9a96a8`,obelisk:`#050309`,obeliskRim:`#ffd23a`,well:`#5fa8ff`,trap:`#ff3a3a`,portal:`#b45cff`,altar:`#c9a24a`,lever:`#c9a24a`,scenery:`#6a5a8a`,web:`#c9d2e0`,obeliskRead:`#4a4458`,dryWell:`#5e586c`},remembered:{brightness:.5,least:30,tint:`#b9a6c4`},prospector:`#ffffff`,items:{weapon:`#6f9fdc`,ammo:`#6f9fdc`,armour:`#c98a4a`,shield:`#c98a4a`,rock:`#a89a8a`,touchstone:`#4a4260`,amulet:`#ffe08a`,scroll:`#e6d2a0`},colourWords:{red:`#ff3a5a`,blue:`#5fa8ff`,green:`#3acb6a`,white:`#f2ecff`,golden:`#ffc21f`,gold:`#ffc21f`,grey:`#a89a8a`,black:`#4a4260`,pink:`#ff6a9a`,violet:`#b45cff`,amber:`#e09a10`,milky:`#ede6d8`,orange:`#ff7a3a`,clear:`#c9d2e0`,silver:`#c9d2e0`,brown:`#8a5a2e`,yellow:`#e8d33a`,cyan:`#5fe8ff`,oak:`#c98a4a`,ebony:`#4a4260`,bone:`#ede6d8`,iron:`#8f8a9c`,copper:`#ff7a3a`,glass:`#9cd0ff`,crystal:`#9cd0ff`,willow:`#b9875a`,maple:`#c98a4a`,jade:`#3acb6a`,marble:`#ede6d8`,ruby:`#ff3a5a`,onyx:`#4a4260`,coral:`#ff6a9a`,opal:`#c9d2e0`,wooden:`#8a5a2e`,pearl:`#ede6d8`},monsters:{"sewer-rat":`#B98A5E`,"giant-rat":`#8A6A4A`,"plague-rat":`#7CFF6B`,"fire-rat":`#FF6A3A`,newt:`#E8D33A`,"grid-bug":`#B45CFF`,jackal:`#C98A4A`,coyote:`#B9875A`,wolf:`#A89A8A`,lichen:`#7CFF6B`,"yellow-mould":`#E8D33A`,"creeping-mould":`#3ACB6A`,kobold:`#C98A4A`,"large-kobold":`#FF6A3A`,"kobold-chieftain":`#B45CFF`,"floating-eye":`#5FA8FF`,"giant-bat":`#FF3A5A`,goblin:`#A89A8A`,hobgoblin:`#C98A4A`,gnome:`#8A6A4A`,"gnome-lord":`#5FA8FF`,leprechaun:`#3ACB6A`,homunculus:`#3ACB6A`,"acid-blob":`#7CFF6B`,"hill-orc":`#E8D33A`,"orc-captain":`#B45CFF`,"cave-orc":`#A89A8A`,"killer-bee":`#E8D33A`,"queen-bee":`#B45CFF`,"soldier-ant":`#5FA8FF`,"giant-beetle":`#4A4260`,scorpion:`#FF3A3A`,"rust-monster":`#C98A4A`,nymph:`#3ACB6A`,"giant-spider":`#B45CFF`,gnoll:`#C98A4A`,"gnoll-chieftain":`#FF6A3A`,"gnoll-shaman":`#5FE8FF`,troll:`#8A6A4A`,"rock-troll":`#A89A8A`,"ice-troll":`#F2ECFF`,"giant-eel":`#5FE8FF`,"river-crab":`#FF6A3A`,"fog-cloud":`#B9AFA2`,owlbear:`#8A6A4A`,"gelatinous-cube":`#5FE8FF`,"memory-moth":`#FF6A9A`,"giant-slug":`#E8D33A`,"violet-fungus":`#B45CFF`,"stray-dwarf":`#FF3A3A`,dwarf:`#FF3A3A`,"dwarf-captain":`#5FA8FF`,"dwarf-berserker":`#FF6A3A`,ogre:`#8A6A4A`,"ogre-lord":`#FF3A3A`,mimic:`#8A6A4A`,piercer:`#F2ECFF`,"web-weaver":`#A89A8A`,"great-spider":`#B45CFF`,"lamp-eater":`#E8D33A`,gloam:`#4A4260`,"vampire-bat-swarm":`#C02040`,"lurker-above":`#4A4260`,trapper:`#3ACB6A`,"black-pudding":`#6A5A8A`,xorn:`#8A6A4A`,"fire-dwarf":`#FF6A3A`,salamander:`#FF6A3A`,"fire-imp":`#FF3A3A`,"fire-imp-conjurer":`#FF6A9A`,"hell-hound":`#FF3A3A`,"stone-giant":`#A89A8A`,"fire-giant":`#E8D33A`,"frost-giant":`#F2ECFF`,"iron-golem":`#5E586C`,ettin:`#5FA8FF`,"young-red-dragon":`#FF3A3A`,"young-white-dragon":`#F2ECFF`,"young-blue-dragon":`#5FA8FF`,"purple-worm":`#B45CFF`,jabberwock:`#FF6A9A`,minotaur:`#8A6A4A`,wumpus:`#C98A4A`,"gem-golem":`#5FE8FF`,"elder-dragon":`#FFE08A`,"the-collector":`#FF6A9A`},figures:{"sewer-rat":`rat`,"giant-rat":`rat`,"plague-rat":`rat`,"fire-rat":`rat`,newt:`newt`,"grid-bug":`gridBug`,jackal:`dog`,coyote:`dog`,wolf:`dog`,lichen:`mould`,"yellow-mould":`mould`,"creeping-mould":`mould`,kobold:`kobold`,"large-kobold":`kobold`,"kobold-chieftain":`kobold`,"floating-eye":`eye`,"giant-bat":`bat`,goblin:`goblin`,hobgoblin:`goblin`,gnome:`gnome`,"gnome-lord":`gnome`,leprechaun:`leprechaun`,homunculus:`imp`,"acid-blob":`blob`,"hill-orc":`orc`,"orc-captain":`orc`,"cave-orc":`orc`,"killer-bee":`bee`,"queen-bee":`bee`,"soldier-ant":`ant`,"giant-beetle":`beetle`,scorpion:`scorpion`,"rust-monster":`rustMonster`,nymph:`nymph`,"giant-spider":`spider`,gnoll:`gnoll`,"gnoll-chieftain":`gnoll`,"gnoll-shaman":`gnoll`,troll:`troll`,"rock-troll":`troll`,"ice-troll":`troll`,"giant-eel":`eel`,"river-crab":`crab`,"fog-cloud":`cloud`,owlbear:`owlbear`,"gelatinous-cube":`cube`,"memory-moth":`moth`,"giant-slug":`slug`,"violet-fungus":`mushroom`,"stray-dwarf":`dwarf`,dwarf:`dwarf`,"dwarf-captain":`dwarf`,"dwarf-berserker":`dwarf`,ogre:`ogre`,"ogre-lord":`ogre`,mimic:`mimic`,piercer:`piercer`,"web-weaver":`spider`,"great-spider":`spider`,"lamp-eater":`lampEater`,gloam:`cloud`,"vampire-bat-swarm":`batSwarm`,"lurker-above":`lurker`,trapper:`lurker`,"black-pudding":`blob`,xorn:`xorn`,"fire-dwarf":`dwarf`,salamander:`salamander`,"fire-imp":`imp`,"fire-imp-conjurer":`imp`,"hell-hound":`dog`,"stone-giant":`giant`,"fire-giant":`giant`,"frost-giant":`giant`,"iron-golem":`golem`,ettin:`ettin`,"young-red-dragon":`dragon`,"young-white-dragon":`dragon`,"young-blue-dragon":`dragon`,"purple-worm":`worm`,jabberwock:`jabberwock`,minotaur:`minotaur`,wumpus:`wumpus`,"gem-golem":`golem`,"elder-dragon":`dragon`,"the-collector":`collector`},monsterDefault:`#f2ecff`,marks:{hover:`rgba(255,224,138,0.55)`,target:`#ff6a9a`,detectedStone:`#c9d2e0`,badge:`#0d0618`,prospectorBadge:`#1c1040`,lanternGlow:`rgba(255,214,140,0.16)`,lanternEdge:`rgba(255,214,140,0)`,itemHalo:`#0b0516`,itemHaloSize:.18,windUp:`#ff2a2a`,oil:`#1d1408`,fire:`#ff7a1a`,fireCore:`#ffd23a`},itemDefault:`#f2ecff`},q=Ko,qo=Ko.colourWords,Jo=Ko.monsters;function Yo(e,t=Ko.itemDefault){let n=e.toLowerCase().split(/[\s-]+/).map(e=>qo[e]).filter(e=>e!==void 0);return n[n.length-1]??t}function Xo(e){return Jo[e]??Ko.monsterDefault}function Zo(e,t){let n=Ko.items;switch(e.kind){case`potion`:return Yo(t.appearances.potion[e.type]);case`wand`:return Yo(t.appearances.wand[e.type]);case`ring`:return Yo(t.appearances.ring[e.type]);case`gem`:return Yo(j.gems[e.type].colour);case`glass`:return Yo(e.type);default:return n[e.kind]??Ko.itemDefault}}function Qo(e){let t=parseInt(e.slice(1,7),16);return[t>>16&255,t>>8&255,t&255]}function $o(e,t,n){let r=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function es(e){let[t,n,r]=Qo(e),{brightness:i,least:a}=Ko.remembered,o=a+(.3*t+.59*n+.11*r)*i*(1-a/255),[s,c,l]=Qo(Ko.remembered.tint);return $o(s/255*o*1.1,c/255*o*1.1,l/255*o*1.1)}function ts(e,t){let[n,r,i]=Qo(e),a=e=>t>=0?e+(255-e)*t:e*(1+t);return $o(a(n),a(r),a(i))}var J=(e,t,n)=>`M${e-n} ${t} a${n} ${n} 0 1 0 ${n*2} 0 a${n} ${n} 0 1 0 ${-n*2} 0 Z`,ns={"weapon:dagger":[{d:`M16 6 L10 12`,w:2.6},{d:`M8 10 L12 14`,w:2},{d:`M9.5 12.5 L6.5 15.5`,w:2.2}],"weapon:shortSword":[{d:`M19 4 L10 13`,w:2.8},{d:`M7.5 10.5 L12.5 15.5`,w:2},{d:`M9.5 13.5 L5.5 17.5`,w:2.2}],"weapon:broadsword":[{d:`M20 3 L10 13`,w:4.2},{d:`M6.5 10 L13 16.5`,w:2.2},{d:`M9.5 13.5 L5 18`,w:2.2},{d:J(4.3,18.7,1.4)}],"weapon:twoHandedSword":[{d:`M21.5 2.5 L9 15`,w:3.4},{d:`M5 11 L13 19`,w:2.2},{d:`M9 15 L3 21`,w:2.4}],"weapon:axe":[{d:`M5 20 L15 8`,w:2.2},{d:`M12 5 C16 2 21 5 20 11 L15.5 8.5 Z`}],"weapon:battleAxe":[{d:`M4 21 L17 6`,w:2.2},{d:`M13 4 C16 1 21 3 21 8 L16.5 7 Z`},{d:`M18 7.5 C21.5 9 21.5 13.5 18 15 L16.5 9.5 Z`}],"weapon:pick":[{d:`M6 21 L15 9`,w:2.2},{d:`M6 7 Q13 2 21 9`,w:2.6}],"weapon:mace":[{d:`M5 21 L13 12`,w:2.4},{d:J(15.5,8.5,4.2)},{d:`M15.5 2.5 L15.5 4.5 M21.5 8.5 L19.5 8.5 M19.8 4.2 L18.5 5.5`,w:1.6}],"weapon:warHammer":[{d:`M5 21 L14 11`,w:2.4},{d:`M10.5 5.5 L16.5 11.5 L20.5 7.5 L14.5 1.5 Z`}],"weapon:spear":[{d:`M3 21 L16.5 7.5`,w:2},{d:`M14 5 L21.5 2.5 L19 10 Z`}],"weapon:staff":[{d:`M5 19 L19 5`,w:2.6},{d:J(19.5,4.5,2.2)},{d:J(4.5,19.5,1.8)}],"weapon:sling":[{d:`M5 3 Q8 12 12 17 M19 3 Q16 12 12 17`,w:1.5},{d:`M8.5 17 Q12 22 15.5 17 Q12 15 8.5 17 Z`}],"weapon:bow":[{d:`M7 3 Q23 12 7 21`,w:2.4},{d:`M7 3 L7 21`,w:1}],"ammo:arrow":[{d:`M4 20 L18 6`,w:1.8},{d:`M20.5 3.5 L14 5.5 L18.5 10 Z`},{d:`M4 20 L4 16 M4 20 L8 20 M6 18 L6 14.5 M6 18 L9.5 18`,w:1.4}],"ammo:shot":[{d:J(8,9,3)},{d:J(16,9,3)},{d:J(12,16,3)}],"armour:light":[{d:`M7 4 L10 5 Q12 7 14 5 L17 4 L21 8 L18 11 L18 20 L6 20 L6 11 L3 8 Z`,w:2}],"armour:medium":[{d:`M7 4 L10 5 Q12 7 14 5 L17 4 L21 8 L18 11 L18 20 L6 20 L6 11 L3 8 Z`}],"armour:heavy":[{d:`M6.5 6 L17.5 6 L18 18 Q12 22 6 18 Z`},{d:`M2 9 Q2 4.5 7.5 4.5 L7 9 Z M22 9 Q22 4.5 16.5 4.5 L17 9 Z`}],"shield:light":[{d:J(12,12,7.5),w:2.4},{d:J(12,12,2.4)}],"shield:medium":[{d:`M5 5 L19 5 L18 13 Q16 18 12 21 Q8 18 6 13 Z`}],"shield:heavy":[{d:`M6 5 Q12 1 18 5 L18 21 L6 21 Z`}]};function rs(e,t){let n=`${e}:${t}`;return ns[n]?n:void 0}function is(e){return e.map(e=>e.w===void 0?`<path d="${e.d}"${e.even?` fill-rule="evenodd"`:``}/>`:`<path d="${e.d}" fill="none" stroke="currentColor" stroke-width="${e.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join(``)}var as=(e,t,n,r)=>`M${e-n} ${t} a${n} ${r} 0 1 0 ${n*2} 0 a${n} ${r} 0 1 0 ${-n*2} 0 Z`;function os(e,t){let n=e.match(/[A-Za-z]|-?\d*\.?\d+/g)??[],r=[],i=null;for(let e of n)if(/[A-Za-z]/.test(e)){if(!`MLCQZ`.includes(e))throw Error(`placed() cannot move a path with ${e}`);r.push(e)}else if(i===null)i=Number(e);else{let[n,a]=t(i,Number(e));r.push(`${+n.toFixed(2)} ${+a.toFixed(2)}`),i=null}return r.join(` `)}var ss=e=>os(e,(e,t)=>[24-e,t]),cs=(e,t,n,r)=>os(e,(e,i)=>[e*t+n,i*t+r]);function ls(e,t,n,r,i){let a=[];for(let o=0;o<r*2;o++){let s=Math.PI*o/r-Math.PI/2,c=o%2==0?n:n-i;a.push(`${+(e+Math.cos(s)*c).toFixed(2)} ${+(t+Math.sin(s)*c).toFixed(2)}`)}return`M${a.join(` L`)} Z`}var us=`M12 9 C13.5 9 14 10 14 11 C16 8 19 7 22.5 8 C21 9.5 21 11 21.5 13 C19.5 12 18 12.5 17 14 C16 13 15 13 14 14 L12 16 L10 14 C9 13 8 13 7 14 C6 12.5 4.5 12 2.5 13 C3 11 3 9.5 1.5 8 C5 7 8 8 10 11 C10 10 10.5 9 12 9 Z M10.8 9.6 L10.4 7 L11.9 9.1 Z M13.2 9.6 L13.6 7 L12.1 9.1 Z`,ds=`M11.4 11 C8 4 3 3.5 2.5 7.5 C2 11.5 7 13 11.4 12.2 Z`,fs=`M11.4 12.8 C8 13 4.5 15 5.5 18.5 C7 20.5 10 17.5 11.4 14.2 Z`,ps=`M13 10 C10 8 9 3 11.5 2.5 C14 2 15 7 13 10 Z M14 10 C14 6 17 3 18.5 4.5 C20 6 17 9 14 10 Z`,ms=`M2.5 7.5 C1 4 4 1.5 6 3.5 L4.4 5 L6.3 6 C5.6 8 3.6 8.6 2.5 7.5 Z`,hs=`M10.5 8.5 L6.5 5.5 L4.5 1.5 M10.2 10 L5.5 9.5 L2 6.5 M10.2 12.5 L5.5 14 L2.5 18.5 M10.8 14.5 L7.5 18.5 L6.5 22.5`,gs={prospector:[{d:`M8.6 6.2 C8.6 2.6 14.6 2.6 14.6 6.2 Z`},{d:`M7.4 6.2 L15.8 6.2`,w:1.4},{d:J(15.2,4.6,1.2)},{d:J(11.6,8.3,2.3)},{d:`M8 10.8 L15.2 10.8 L15.7 17 L7.5 17 Z`},{d:`M9.6 17 L9.1 21.6 M13.6 17 L14.1 21.6`,w:2.1},{d:`M15 11.6 L18 15`,w:1.5},{d:`M16.8 15.4 L19.8 15.4 L20.2 19.8 L16.4 19.8 Z`},{d:`M8.6 11.2 L4.6 3`,w:1.3},{d:`M1.8 5.6 Q4.6 1.8 8.2 2.6`,w:1.5}],rat:[{d:`M3.5 15 C3.5 10.5 8.5 8.5 12.5 9 C16 9.5 18 11 20.5 13 L22.5 14.6 L19.5 15.6 C17 16.6 14 17.2 10 17.2 C6.5 17.2 3.5 17 3.5 15 Z`},{d:J(15.6,9.6,1.9)},{d:`M4 15.6 C1.5 16.2 1.2 19.2 3.6 20.2 C5.8 21 8 20.2 9.2 19.2`,w:1.2},{d:`M8 17 L7.4 19.4 M14.2 16.6 L14.8 19`,w:1.5}],newt:[{d:`M1.5 14 C5 12.6 8 12.6 11 13 C14 12 17 11.5 19.2 12 C21.4 12.4 22.8 13 22.4 14 C21.6 15 19.4 15.1 17 15.1 C14 15.6 11 15.6 8 15.3 C5.5 15.4 3.5 15.4 1.5 14 Z`},{d:`M9 15 L7 17.8 M16 15 L18 17.8 M9.5 13 L7.5 10.4 M16 12.4 L18 10.2`,w:1.4}],salamander:[{d:`M1.5 15 C5 13.6 8 13.6 11 14 C14 13 17 12.5 19.2 13 C21.4 13.4 22.8 14 22.4 15 C21.6 16 19.4 16.1 17 16.1 C14 16.6 11 16.6 8 16.3 C5.5 16.4 3.5 16.4 1.5 15 Z`},{d:`M7.5 14 L8.6 9 L10.2 12.6 L11.8 6.5 L13.6 12.4 L15.2 8 L16.4 12.8 Z`},{d:`M9 16 L7 18.8 M16 16 L18 18.8`,w:1.4}],gridBug:[{d:`M7 9 L17 9 L17 15 L7 15 Z`},{d:`M7 10.2 L3 10.2 M7 13.8 L3 13.8 M17 10.2 L21 10.2 M17 13.8 L21 13.8 M10 9 L10 5 M14 9 L14 5 M10 15 L10 19 M14 15 L14 19`,w:1.4}],dog:[{d:`M5 11 C8 10 13 10 16 10.5 L17 8 L18 4.8 L19.6 7.5 L22.2 8.5 L22.6 10.1 L19.6 11 L18.6 13 C18 15 17 15 16 15 L16 20 L14.4 20 L13.9 15.5 L8.6 15.5 L8.1 20 L6.5 20 L6 15 C5 14 4.5 12.5 5 11 Z`},{d:`M5.6 11.5 C3.5 11 2.4 9 2 6.8`,w:1.7}],mould:[{d:J(7,16,4)},{d:J(13,14.2,5)},{d:J(18.4,17,3.4)},{d:`M2 20.2 L22 20.2`,w:1.4},{d:J(9.5,6.8,1.1)},{d:J(15,5.2,.9)},{d:J(19.6,9,.9)}],mushroom:[{d:`M3.6 12.4 C3.6 5.6 20.4 5.6 20.4 12.4 Z`},{d:`M10 12 L9.4 20.6 L14.6 20.6 L14 12 Z`},{d:`M7 12.2 C6 15 7 17 4.8 19.4 M17 12.2 C18 15 17 17 19.2 19.4`,w:1.2}],kobold:[{d:J(11,7,2.9)},{d:`M8.6 6.2 L4.2 3.8 L8.4 8.4 Z M13.4 6.2 L17.2 3.4 L13.8 8.4 Z`},{d:`M8 10.2 L14 10.2 L15 16 L7 16 Z`},{d:`M9 16 L8.5 21 M13 16 L13.5 21`,w:2},{d:`M8 15 C5 16 4 18 2.8 20.2`,w:1.3},{d:`M14 11 L18 13`,w:1.6},{d:`M18.2 22 L18.2 4`,w:1.2},{d:`M17 4.6 L18.2 1.4 L19.4 4.6 Z`}],eye:[{d:J(12,10.5,7.6)+J(13.4,10.5,4),even:!0},{d:J(13.8,10.5,2)},{d:`M8 18 C8 20 7 21 6 22.4 M12 18.6 L12 22.8 M16 18 C16 20 17 21 18 22.4`,w:1.2}],bat:[{d:us}],batSwarm:[{d:cs(us,.55,.5,0)},{d:cs(us,.55,10.5,3.5)},{d:cs(us,.55,3,10.5)}],moth:[{d:ds},{d:ss(ds)},{d:fs},{d:ss(fs)},{d:`M12 8 L12 18.4`,w:2},{d:`M12 8 C11 5 9.5 4 8.4 3.4 M12 8 C13 5 14.5 4 15.6 3.4`,w:.9}],goblin:[{d:J(10,7.6,3.1)},{d:`M7.2 7 L2.8 5.4 L7.2 9.2 Z M12.8 7 L17.2 5.4 L12.8 9.2 Z`},{d:`M7 11 L13 11 L14 17 L6 17 Z`},{d:`M8 17 L7.5 21.6 M12 17 L12.5 21.6`,w:2},{d:`M13.5 12 L17 14`,w:1.8},{d:`M16 15.5 L19.8 6.5`,w:2.4},{d:J(20.2,6,2)}],gnome:[{d:`M7.6 8 L11 1.2 L14.4 8 Z`},{d:J(11,9.2,2.5)},{d:`M8.4 10.2 C9 15.4 13 15.4 13.6 10.2 Z`},{d:`M7 12.4 L15 12.4 L16 18.2 L6 18.2 Z`},{d:`M8.5 18 L8.5 21.6 M13.5 18 L13.5 21.6`,w:2},{d:`M16 19.4 L19 7`,w:1.5},{d:`M15.4 7.2 Q19 4.8 22.2 8.6`,w:1.6}],leprechaun:[{d:`M8 6 L8 1.4 L14 1.4 L14 6 Z`},{d:`M5.8 6 L16.2 6`,w:1.6},{d:J(11,8.5,2.4)},{d:`M8 11 L14 11 L14.5 17 L7.5 17 Z`},{d:`M9 17 L8.5 21.6 M13 17 L13 21.6`,w:1.8},{d:`M14.6 16.2 C14.6 21.4 21.4 21.4 21.4 16.2 Z`},{d:`M14 16.2 L22 16.2`,w:1.4},{d:J(16.8,14.6,1.2)},{d:J(19.2,14.4,1.2)}],imp:[{d:J(12,8,2.8)},{d:`M10 6.4 L8.4 2.8 L11 5.4 Z M14 6.4 L15.6 2.8 L13 5.4 Z`},{d:`M10 11 C6 7 3 8 2 10 C4 10.5 4.5 12 4.5 13.5 C6 12.5 8 13 10 14 Z`},{d:ss(`M10 11 C6 7 3 8 2 10 C4 10.5 4.5 12 4.5 13.5 C6 12.5 8 13 10 14 Z`)},{d:`M10 10.6 L14 10.6 L14.5 16 L9.5 16 Z`},{d:`M10.5 16 L10 20.6 M13.5 16 L14 20.6`,w:1.6},{d:`M13.4 15.4 C17 17 19 16 20 18.8`,w:1.2},{d:`M19 18.4 L21.8 20.4 L19.4 20.9 Z`}],blob:[{d:`M3 19 C3 13 7 8 12 8 C17 8 21 13 21 19 C19 20.5 17 19 15 20 C13 21 11 19.5 9 20.5 C7 21 5 19.5 3 19 Z`+J(9,13,1.3)+J(14.6,12,1)+J(12.2,16,.9),even:!0}],cube:[{d:`M4 9 L8 5 L20 5 L20 17 L16 21 L4 21 Z M4 9 L16 9 L16 21 M16 9 L20 5`,w:1.5},{d:J(10,13.4,2.3)},{d:`M8.8 15 L11.2 15 L11 17 L9 17 Z`}],orc:[{d:J(11,6.4,3)},{d:`M9.6 8.6 L9.2 10.8 L10.4 9.2 Z M12.4 8.6 L12.8 10.8 L11.6 9.2 Z`},{d:`M4.8 10 L17.2 10 L16 17 L6 17 Z`},{d:`M5.4 10.5 L3.4 16 M16.6 10.5 L18.6 14`,w:2.2},{d:`M8 17 L7.5 21.6 M14 17 L14.5 21.6`,w:2.4},{d:`M18.6 20.4 L19.6 4.8`,w:1.4},{d:`M19.4 4.8 C23 4.8 23.6 9 22.6 11.2 L19.5 10.2 Z`}],bee:[{d:as(8.6,13,5.4,3.8)+`M6.8 9.8 L8 9.8 L8 16.2 L6.8 16.2 Z M9.8 9.4 L11 9.4 L11 16.6 L9.8 16.6 Z`,even:!0},{d:J(14.2,12,2.6)},{d:J(17.6,11.2,2.3)},{d:`M3.6 12.6 L1.2 13.6 L3.6 14.2 Z`},{d:ps},{d:`M11.4 16 L10.4 19.2 M13.6 14.6 L13.6 18.6 M15.6 13.8 L17 17.6`,w:1},{d:`M18.4 9.4 L20.4 6.6`,w:.9}],ant:[{d:J(6,13,3.4)},{d:J(11.6,12.6,2)},{d:J(16.6,11,2.5)},{d:`M18.6 12 L21.2 13.6 M18.6 10.6 L21.6 10.4`,w:1.2},{d:`M11 13.6 L8 18.6 M11.8 14 L12 19 M12.8 13.6 L16 18.6`,w:1.2},{d:`M17 8.8 C18 6 20 5 21.6 5.4`,w:.9}],beetle:[{d:`M2.6 15 C2.6 8 8 6 13 6 C17 6 19 9 19 13 L19 15 Z`},{d:`M18.4 10 C21 10 22.6 11.6 22 14.2 L18.8 14.6 Z`},{d:`M21 11 L23.2 7.4`,w:1.4},{d:`M6 15 L4.4 19.2 M10.4 15 L10.4 19.6 M15 15 L16.6 19.2`,w:1.4}],scorpion:[{d:as(11,16,6,2.6)},{d:`M5.6 15.6 C2 14 2 8 5 5.6 C7 4 10 5 10.6 7.6`,w:1.9},{d:`M10.4 7.2 L12.8 9 L10 9.6 Z`},{d:`M16.4 15 L19 13`,w:1.5},{d:`M18 13 C19 10 22.6 10 22.6 12.6 L20.6 12.6 L22.6 14 C21.6 15.6 19 15 18 13 Z`},{d:`M8 17.6 L6.4 20.2 M11 18.2 L10.6 20.8 M14 17.6 L15 20.2`,w:1}],rustMonster:[{d:`M3 16 C3 11 7 9 12 9 C16 9 19 11 20 14 L21 16 Z`},{d:`M6 16 L6 20 M10 16 L10 20 M14 16 L14 20 M18 16 L18 20`,w:2},{d:`M19 11 C20 7 21.6 5 23 4 M18 10.6 C18 6 17 4 15.4 3`,w:1},{d:`M23 4 C21 2 19.8 4.4 21.2 6 Z M15.4 3 C17.6 1.4 18.4 3.8 16.8 5 Z`},{d:`M3.6 14 L1.2 11.6`,w:1.4},{d:`M1.2 11.6 L-0.2 10 L2.4 10.2 Z`}],nymph:[{d:J(12,5.4,2.3)},{d:`M9.8 5 C9 9 8 12 6.4 14.2 L10.2 12 Z`},{d:`M10.4 8 L13.6 8 L17 20.6 L7 20.6 Z`},{d:`M10.6 9 L7.6 13 M13.4 9 L17 6`,w:1.1}],spider:[{d:J(12,14.6,4)},{d:J(12,8.8,2.5)},{d:hs,w:1.3},{d:ss(hs),w:1.3}],gnoll:[{d:`M9 7 C9 4 12 3 14 4 L18.6 6 L18.2 7.6 L14 8.6 C12 9.6 9.5 9.2 9 7 Z`},{d:`M10 4.6 L9 1.4 L12 3.6 Z`},{d:`M9.2 6 L7 8 L9.4 10 Z`},{d:`M8 9.6 L13 9.6 L14 16 L7 16 Z`},{d:`M8.5 16 L7.5 21.6 M12.5 16 L13.5 21.6`,w:2},{d:`M12.6 11 L16.2 12.2`,w:1.6},{d:`M16.6 21.6 L16.6 4.4`,w:1.2},{d:`M15.4 5 L16.6 1.8 L17.8 5 Z`}],troll:[{d:`M6 6.4 C9 3 15 4 16 8 L17 15 L13 16 L9 16 L6 14 Z`},{d:`M15 6 C17 5 20 6 20 8.6 L22.2 9.6 L20 10.6 C18.6 11.6 16 11 15 9.6 Z`},{d:`M8 8 L4 15 L3.6 20.4 M15.6 10 L18 16 L19.6 21`,w:2.2},{d:`M9.6 16 L9 21.6 M13.6 16 L14 21.6`,w:2.6}],eel:[{d:`M2 18.6 C6 10 10 22 14 14 C17 8 19 9 20.6 7.4`,w:3},{d:`M19.2 5.6 C22 5 23.6 6.6 22.6 8.6 L20 9.2 Z`},{d:`M7.6 14.6 L6.6 12 L9.2 13.4 Z M13.4 12.6 L13.8 9.8 L15.4 11.6 Z`}],crab:[{d:`M5 13 C5 9.8 19 9.8 19 13 C19 16.2 5 16.2 5 13 Z`},{d:`M6 11 L4.4 7.4 M18 11 L19.6 7.4`,w:1.6},{d:ms},{d:ss(ms)},{d:`M6.6 15 L3.4 18 M8.6 15.6 L6.6 19.6 M17.4 15 L20.6 18 M15.4 15.6 L17.4 19.6`,w:1.2},{d:`M10.6 10.6 L10 8.4 M13.4 10.6 L14 8.4`,w:1},{d:J(10,8,1)},{d:J(14,8,1)}],cloud:[{d:J(7,13,4)},{d:J(12,10,5)},{d:J(17,12.6,4)},{d:J(12,15,4.4)},{d:`M3.6 19.4 L10 19.4 M13 21 L20.4 21`,w:1.3}],owlbear:[{d:as(11,14.2,6,6.4)},{d:J(12,6,3.6)+J(10.8,5.8,.9)+J(13.3,5.8,.9),even:!0},{d:`M9 3.8 L8 0.8 L10.8 2.8 Z M15 3.8 L16 0.8 L13.2 2.8 Z`},{d:`M15.2 6 L18 7.2 L15.2 8.2 Z`},{d:`M6 11 L3 16 M16 11 L19 15.6`,w:2.4},{d:`M8.6 19.6 L8 22.6 M13.4 19.6 L14 22.6`,w:2.6}],slug:[{d:`M2 19.4 C2 16 6 15 10 15 C14 15 16 13 18 12 C20.6 11 22 13 21.6 16 C21 19 19 19.6 17 19.6 Z`},{d:`M19 12 L19.6 8 M21 12.6 L22.6 9`,w:1},{d:J(19.6,7.8,.9)},{d:J(22.6,8.8,.9)},{d:`M2 21 L10 21`,w:.8}],worm:[{d:`M3.6 21 C3.6 13 8 10 12 10 C16 10 17 7 17.4 5`,w:5},{d:J(17.6,3.8,3.2)+J(17.6,3.8,1.6),even:!0},{d:`M1 22.4 L8 22.4`,w:1.4}],dwarf:[{d:`M8 6.4 C8 2.6 14 2.6 14 6.4 Z`},{d:J(11,7.2,2.5)},{d:`M8 7.6 C7.6 13 10 15 11 15.6 C12 15 14.4 13 14 7.6 Z`},{d:`M6.4 10.6 L15.6 10.6 L16 17.6 L6 17.6 Z`},{d:`M8.6 17.6 L8.6 21.6 M13.4 17.6 L13.4 21.6`,w:2.4},{d:`M18.2 21 L18.2 7.4`,w:1.4},{d:`M15.6 4.4 L20.8 4.4 L20.8 8.2 L15.6 8.2 Z`}],ogre:[{d:as(11,14,7,6)},{d:J(11,5.6,3)},{d:`M8 19 L7.5 22.6 M14 19 L14.5 22.6`,w:3},{d:`M15 11 L17 12.2 M5 11 L3.6 16`,w:2.4},{d:`M16.4 12.4 L20 3.6`,w:3},{d:J(20.4,3.2,2.5)}],mimic:[{d:`M3 13 L5 11 L7 13 L9 11 L11 13 L13 11 L15 13 L17 11 L19 13 L21 11 L21 21 L3 21 Z`+J(12,16.4,1.2),even:!0},{d:`M3 10 L4.6 3.4 L21 5.6 L21 9 L19 7.6 L17 9.6 L15 7.6 L13 9.6 L11 7.6 L9 9.6 L7 7.6 L5 9.6 Z`}],piercer:[{d:`M4 3 L20 3`,w:2.2},{d:`M7 3.4 L17 3.4 L15.2 9 L14 13.4 L12.6 21.4 L11.4 21.4 L10 13.4 L8.8 9 Z`+J(12,8,1.3),even:!0}],lampEater:[{d:`M3 20.4 C2 12 5 5 11 4 C17 3.4 21 7 21 12 L16 11 L18 14 L21 14.6 C21 18 19 20.4 17 20.4 Z`+J(14,7.6,1.1),even:!0},{d:`M17.4 11.6 L17.4 9.6 M19.2 12 L19.4 10.2 M18.4 14.2 L18.6 16`,w:.9}],lurker:[{d:`M2 12 C5 7 9 9 12 8 C15 9 19 7 22 12 C19 14 17 13.6 16 15 L12 13.6 L8 15 C7 13.6 5 14 2 12 Z`},{d:`M6 13.8 L6 16.6 M9 14.6 L9 17.2 M12 14 L12 17.6 M15 14.6 L15 17.2 M18 13.8 L18 16.6`,w:1}],xorn:[{d:`M6 21 L5 10 C5 6 19 6 19 10 L18 21 Z`+J(12,9.4,1.6)+J(8.6,12.4,.9)+J(15.4,12.4,.9),even:!0},{d:`M5.4 12 L2 9.4 L1.6 6 M18.6 12 L22 9.4 L22.4 6`,w:1.6},{d:`M7.6 21 L7 23 M12 21 L12 23 M16.4 21 L17 23`,w:1.6}],giant:[{d:as(11.6,3.4,5.4,3)},{d:J(11.6,9.4,2.4)},{d:`M7.4 12 L15.6 12 L16 18 L7 18 Z`},{d:`M8 12.6 L6 6 M15.2 12.6 L17.2 6`,w:2.2},{d:`M9 18 L8.5 22.6 M14 18 L14.5 22.6`,w:2.6}],golem:[{d:`M9 3 L15 3 L15 8.2 L9 8.2 Z M10 5 L11.4 5 L11.4 6 L10 6 Z M12.6 5 L14 5 L14 6 L12.6 6 Z`,even:!0},{d:`M6 9 L18 9 L17 16 L7 16 Z`},{d:`M3 9.6 L5.4 9.6 L5.4 17 L3 17 Z M18.6 9.6 L21 9.6 L21 17 L18.6 17 Z`},{d:`M8 16.6 L11 16.6 L11 22 L8 22 Z M13 16.6 L16 16.6 L16 22 L13 22 Z`}],ettin:[{d:J(8.4,5,2.4)},{d:J(14.6,5,2.4)},{d:`M5.4 8 L17.6 8 L16.6 16 L6.4 16 Z`},{d:`M8.4 16 L8 22 M14 16 L14.4 22`,w:2.6},{d:`M6 9 L3 15 M17 9 L20 14`,w:2.2},{d:`M19.2 15 L21.6 6.4`,w:2.6},{d:J(21.8,5.6,1.9)}],dragon:[{d:`M6 15 C6 12 9 11 12 11.5 C14 12 15 11 16 9 L17 6 C17.5 4.5 19.5 4 21 5 L23 6 L21 7 C20 7.5 19 8 18.5 10 L17.5 13 C17 16 15 17 12 17 C9 17 6.5 17 6 15 Z`},{d:`M10 12 L7 3 L10.4 5 L12.6 2.4 L13 6 L15.6 5 L13.6 12 Z`},{d:`M9 16.6 L8.4 20.6 M14 16.6 L14.6 20.6`,w:1.8},{d:`M6.6 15.6 C3 16 2 13 3.6 11 C4.6 9.6 3 8 1.4 8.6`,w:1.6},{d:`M19 4.6 L18 2`,w:1}],jabberwock:[{d:as(11,14,4,5)},{d:`M13 11 C15 7 15 5 17 3.6`,w:2.2},{d:`M16 2.6 C18 1.6 21 2 22.6 3.6 L19.6 5 C18 5.6 16.6 5 16 3.6 Z`},{d:`M21 4 C22 6 22 8 21 9 M19.6 5 C19.6 7 19 8.6 18 9.4 M17 2.6 C16 0.6 14.4 0.6 14 1.6`,w:.8},{d:`M9.6 11 L3 4 L4.6 8 L2 9 L4.6 11 L2.6 13 L9 14 Z`},{d:`M9.6 18.6 L8.6 22.6 M12.4 18.6 L13.4 22.6`,w:2},{d:`M8 17 C4 19 3 21 1.4 21`,w:1.4},{d:`M14 13 L17 14.6`,w:1.4}],minotaur:[{d:`M9 6 C9 3.6 13 3.6 13 6 L13.6 8.6 L11 10 L8.4 8.6 Z`},{d:`M9.6 4.6 C7 4.6 5.6 3 5.6 1 M12.4 4.6 C15 4.6 16.4 3 16.4 1`,w:1.6},{d:`M6 10 L16 10 L15 16.6 L7 16.6 Z`},{d:`M8.6 16.6 L8 22 M13.4 16.6 L14 22`,w:2.4},{d:`M6.6 10.6 L4 16 M15.4 10.6 L18 13`,w:2.2},{d:`M19.4 21.4 L19.4 4.6`,w:1.3},{d:`M19.4 5.6 C22.8 4.6 23.8 9 22.8 11 L19.4 10 Z`}],wumpus:[{d:ls(12,11.6,8.4,16,1.6)+J(9.4,9.4,1.1)+J(14.6,9.4,1.1)+`M8.6 13.4 L15.4 13.4 L12 15.6 Z`,even:!0},{d:`M6 18.6 L4 22.4 L9.4 22.4 Z M18 18.6 L20 22.4 L14.6 22.4 Z`}],collector:[{d:`M7.6 21.4 L9 11 C9 6 10.6 3 12.6 1.6 C14.6 3 16.2 6 16.2 11 L17.6 21.4 Z`+as(13.4,8.2,1.4,2),even:!0},{d:J(5.6,10,3.4)},{d:`M5.6 6.6 L6.6 5 L4.6 5 Z`},{d:`M7.6 8 L10.4 10.6`,w:1.2}]},_s=Ko.figures;function vs(e){return gs[e===`prospector`?`prospector`:_s[e]??``]??gs.prospector}var ys={potion:`<rect x="10" y="3" width="4" height="5" rx="1"/><rect x="6" y="8" width="12" height="13" rx="4"/>`,scroll:`<rect x="4" y="6" width="16" height="12" rx="2"/><rect x="7" y="10" width="10" height="1.6" fill="#150a28"/><rect x="7" y="13.4" width="7" height="1.6" fill="#150a28"/>`,wand:`<path d="M5 20 L18 7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="19" cy="5" r="2.4"/>`,throw:`<ellipse cx="12" cy="14" rx="8" ry="5.5"/>`,fire:`<path d="M6 4 Q18 12 6 20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 12 H20 M16 9 L20 12 L16 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,weapon:`<path d="M19 4 L9 14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M6 13 L11 18 M5 19 L8 16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,armour:`<path d="M7 4 L10 5 Q12 7 14 5 L17 4 L21 8 L18 11 L18 20 L6 20 L6 11 L3 8 Z"/>`,shield:`<path d="M5 5 L19 5 L18 13 Q16 18 12 21 Q8 18 6 13 Z"/>`,ring:`<circle cx="12" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M10 4 L14 4 L12 7 Z"/>`,bag:`<path d="M8 8 Q8 3 12 3 Q16 3 16 8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="8" width="16" height="13" rx="3"/>`,look:`<path d="M2 12 Q12 3 22 12 Q12 21 2 12 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5"/>`,search:`<circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M14.5 14.5 L20 20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,wait:`<path d="M6 3 H18 L12 12 L18 21 H6 L12 12 Z"/>`,rest:`<path d="M15 3 A9 9 0 1 0 21 15 A7 7 0 1 1 15 3 Z"/>`,swap:`<path d="M4 8 H17 M13 4 L17 8 L13 12 M20 16 H7 M11 12 L7 16 L11 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,menu:`<rect x="4" y="5" width="16" height="2.6" rx="1"/><rect x="4" y="10.7" width="16" height="2.6" rx="1"/><rect x="4" y="16.4" width="16" height="2.6" rx="1"/>`,gem:`<path d="M12 3 L20 10 L12 21 L4 10 Z"/>`,stone:`<ellipse cx="12" cy="13" rx="7" ry="5"/>`,amulet:`<path d="M6 4 Q12 14 18 4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="15" r="4.5"/>`,arrow:`<path d="M12 4 L19 12 H15 V20 H9 V12 H5 Z"/>`,pickUp:`<path d="M12 3 V12 M8 8.5 L12 3 L16 8.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 14 H20 L18 21 H6 Z"/>`,stairsDown:`<path d="M3 5 H8 V10 H13 V15 H18 V20 H21 V22 H3 Z"/><path d="M15 3 L20 8 M20 4 V8 H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,stairsUp:`<path d="M3 20 H8 V15 H13 V10 H18 V5 H21 V22 H3 Z"/><path d="M4 9 L9 4 M5 4 H9 V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,aimDown:`<path d="M12 19 L19 11 H15 V3 H9 V11 H5 Z"/><rect x="3" y="20.5" width="18" height="2" rx="0.6"/>`,cancel:`<path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,obelisk:`<rect x="7.55" y="2" width="8.9" height="20" rx="0.4"/>`,doorClose:`<rect x="5" y="3" width="14" height="18" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><rect x="7.5" y="5.5" width="9" height="13" rx="0.6"/>`,doorJam:`<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 17 L16 21 L8 21 Z" fill="#150a28"/>`};function bs(e,t){let n=ns[e],r=n?is(n):ys[e]??ys.stone;return`<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"${t?` style="color:${t}"`:``}>${r}</svg>`}function xs(e,t){let n=t===void 0?void 0:rs(e,t);if(n)return n;switch(e){case`potion`:case`scroll`:case`wand`:case`ring`:case`armour`:case`shield`:case`gem`:case`amulet`:return e;case`glass`:return`gem`;case`weapon`:return`weapon`;case`ammo`:return`fire`;default:return`stone`}}function Ss(e){return`<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${is(vs(e))}</svg>`}var Cs=[{id:`potion`,word:`POTION`,icon:`potion`,letter:`p`},{id:`scroll`,word:`SCROLL`,icon:`scroll`,letter:`r`},{id:`wand`,word:`WAND`,icon:`wand`,letter:`n`},{id:`swap`,word:`SWAP`,icon:`swap`,letter:`v`},{id:`throw`,word:`THROW`,icon:`throw`,letter:`t`},{id:`fire`,word:`FIRE`,icon:`fire`,letter:`f`},{id:`look`,word:`LOOK`,icon:`look`,letter:`;`},{id:`bag`,word:`BAG`,icon:`bag`,letter:`i`},{id:`rest`,word:`REST`,icon:`rest`,letter:`h`}],ws=[{direction:`northwest`,letter:`q`,turn:-45},{direction:`north`,letter:`w`,turn:0},{direction:`northeast`,letter:`e`,turn:45},{direction:`west`,letter:`a`,turn:-90},{direction:null,letter:`↵`,turn:0},{direction:`east`,letter:`d`,turn:90},{direction:`southwest`,letter:`z`,turn:-135},{direction:`south`,letter:`x`,turn:180},{direction:`southeast`,letter:`c`,turn:135}],Ts=6,Es={strength:`STR`,dexterity:`DEX`,constitution:`CON`,intelligence:`INT`,wisdom:`WIS`},Ds={safe:`Safe`,risky:`Risky`,veryRisky:`Very risky`};function Os(e){let[t,n=``]=e.split(`:`);if(t===`bar`&&Cs.some(e=>e.id===n))return{kind:`bar`,key:n};if(t===`pad`){let e=ws.find(e=>(e.direction??`here`)===n);return e?{kind:`pad`,direction:e.direction}:null}return t===`status`?{kind:`status`}:t===`stance`&&ar.includes(n)&&n!==`offBalance`?{kind:`stance`,stance:n}:t===`log`?{kind:`log`}:null}var ks=class{history=[];#e;#t;#n;#r;#i=null;#a=new Map;#o=new Map;#s=null;#c=null;#l=``;#u=0;constructor(e,t){this.#e=e.status,this.#t=e.conditions,this.#n=e.messages,this.#r=e.log;for(let n of Cs){let r=Ms(n.word,n.icon,n.letter);r.dataset.key=n.id,t.key(r,`bar:${n.id}`),e.actions.append(r),this.#a.set(n.id,r)}for(let n of ar){let r=document.createElement(n===`offBalance`?`span`:`button`);if(r instanceof HTMLButtonElement&&(r.type=`button`),r.className=`stance`,r.dataset.stance=n,r.textContent=Va[n].toUpperCase(),n!==`offBalance`){let e=String(ar.indexOf(n)+1);r.title=`${Va[n]} (${e})`,t.key(r,`stance:${n}`)}e.stances.append(r),this.#o.set(n,r)}this.#s=document.createElement(`span`),this.#s.className=`second`,e.stances.append(this.#s);for(let n of ws){let r=Ms(``,n.direction?`arrow`:`search`,n.letter);r.dataset.direction=n.direction??`here`,r.setAttribute(`aria-label`,n.direction?`Move ${n.direction}`:`Search`);let i=r.querySelector(`.icon`);i&&n.direction&&(i.style.transform=`rotate(${n.turn}deg)`),t.key(r,`pad:${n.direction??`here`}`),e.pad.append(r),n.direction||(this.#c=r,this.#l=`search`)}t.key(e.status,`status`),e.log.tabIndex=0,e.log.setAttribute(`role`,`button`),e.log.setAttribute(`aria-label`,`Message log: open Messages`),t.key(e.log,`log`),typeof ResizeObserver<`u`&&(new ResizeObserver(()=>this.#m()).observe(e.log),new ResizeObserver(()=>this.#p()).observe(e.status))}clear(){this.history.length=0,this.#u=0,this.#i=null,this.#m()}say(e){this.#u=this.history.length,this.history.push(...e),this.#m()}setActive(e){for(let[t,n]of this.#a)n.classList.toggle(`active`,t===e)}setHere(e){let t=this.#c;t&&(t.setAttribute(`aria-label`,e.label),t.title=e.label,t.dataset.here=e.icon,this.#l!==e.icon&&(this.#l=e.icon,t.querySelector(`.icon`).outerHTML=bs(e.icon)))}update(e,t,n=!1){this.#f(e,n),this.#d(e);for(let n of Cs){let r=this.#a.get(n.id),i=r.querySelector(`.count`);if(As(n.id)&&Co.includes(n.id)){let t=Do(n.id,e);r.classList.toggle(`none`,t===0),i.textContent=t>0?String(t):``,r.title=t>0?`${n.word.toLowerCase()}: choose one`:`No ${n.word.toLowerCase()}`}else if(As(n.id)){let a=t.shown(n.id,e),o=Do(n.id,e);r.classList.toggle(`none`,!a),i.textContent=o>0?String(o):``,r.querySelector(`.icon`).outerHTML=bs(a?xs(a.kind,a.type):n.icon,a?Zo(a,e):void 0),r.title=a?`${n.word.toLowerCase()}: ${e.name(a).shown}`:`No ${n.word.toLowerCase()}`}else if(n.id===`swap`){let t=No(e);r.classList.toggle(`none`,!t),i.textContent=``,r.querySelector(`.icon`).outerHTML=bs(t?xs(t.kind,t.type):`swap`,t?Zo(t,e):void 0),r.title=t?`Swap to ${e.name(t).shown}`:`Swap: wield a second weapon from the bag first`}else if(n.id===`rest`){let t=e.restRisk();r.dataset.risk=t.word,i.textContent=``,r.title=`Rest: ${Ds[t.word]}`,r.querySelector(`.word`).textContent=t.word===`safe`?`REST`:t.word===`risky`?`RISKY`:`V.RISKY`,e.prospector.stance===`allOut`&&(r.querySelector(`.word`).textContent=`HOLD`,r.title=`Hold All Out for a turn`,r.dataset.risk=`safe`)}}}#d(e){let t=e.prospector,n=cr(t);for(let[e,r]of this.#o)r.classList.toggle(`current`,t.stance===e),r.classList.toggle(`open`,n.includes(e)),r instanceof HTMLButtonElement&&(r.disabled=!n.includes(e)&&t.stance!==e);this.#s&&(this.#s.textContent=t.second?`+1 ACTION`:``)}#f(e,t){let n=e.prospector,r=N(n.health),i=N(n.maxHealth),a=i>0?Math.max(0,Math.min(1,n.health/n.maxHealth)):0,o=to(n),s=o.map(e=>e.word),c=o.map(e=>`<span class="cond"${e.colour?` style="color:${e.colour}"`:``}>${e.word}</span>`).join(``);this.#e.classList.toggle(`news`,t);let l=e.lastSkill,u=l?R(n,l):0,d=l!==null&&this.#i?.name===l&&u>this.#i.total;this.#i=l?{name:l,total:u}:null;let f=l?`<span class="skill${d?` grew`:``}">${Xa(l).toUpperCase()} <span class="num">${u}</span></span>`:``,p=`<span class="guard">DEF <span class="num">${Hn(n).base}</span></span><span class="guard">ARM <span class="num">${Un(n)}</span></span>`,m=ht.map(e=>`<span>${Es[e]??e} <span class="num">${L(n,e)}</span></span>`).join(``);this.#e.innerHTML=`
      <span class="row"><span class="label">HP</span><span class="bar${a<K.lowHealth?` low`:``}"><span style="width:${(a*100).toFixed(1)}%"></span></span><span class="num">${r}/${i}</span><span>LV <span class="num">${n.level}</span></span><span>XP <span class="num">${n.experience}/${Jn(n.level+1)}</span></span>${p}${c}${f}<span class="stats">${m}</span></span>`,this.#p();let h=s.join(` `);this.#t.dataset.said!==h&&(this.#t.dataset.said=h,this.#t.replaceChildren(...s.map(e=>{let t=document.createElement(`span`);return t.textContent=String(e),t})))}#p(){let e=this.#e.querySelector(`.row`);if(e&&e.clientWidth!==0){e.classList.remove(`no-stats`,`no-skill`,`tight`);for(let t of[`no-stats`,`no-skill`,`no-guard`,`tight`]){if(e.scrollWidth<=e.clientWidth)return;e.classList.add(t)}}}#m(){let e=Math.max(0,this.history.length-Ts);if(this.#n.replaceChildren(...this.history.slice(e).map((t,n)=>{let r=document.createElement(`li`);return r.textContent=js(t.text),r.className=`${t.tone}${e+n>=this.#u?` new`:``}`,r})),this.#r.clientHeight!==0)for(;this.#n.childElementCount>1&&this.#r.scrollHeight>this.#r.clientHeight;)this.#n.firstElementChild?.remove()}};function As(e){return e!==`swap`&&e!==`bag`&&e!==`look`&&e!==`rest`}function js(e){return e.replace(/\s*\[[^\]]*\]\s*$/,``)}function Ms(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=`key`,r.innerHTML=`<span class="letter">${n??``}</span><span class="count"></span>${bs(t)}${e?`<span class="word">${e}</span>`:``}`,r}function Ns(e,t){let n=URL.createObjectURL(new Blob([e],{type:`application/jsonl`})),r=document.createElement(`a`);r.href=n,r.download=`prospector-seed-${t}.jsonl`,r.click(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}var Ps={0:[{o:[[.15,0],[.85,0],[1,.15],[1,1.15],[.85,1.3],[.15,1.3],[0,1.15],[0,.15]],h:[[[.3,.3],[.7,.3],[.7,1],[.3,1]]]}],1:[{o:[[.15,0],[.85,0],[.85,.3],[.65,.3],[.65,1.3],[.4,1.3],[.15,1.05],[.35,.95],[.35,.3],[.15,.3]],h:[]}],2:[{o:[[0,0],[1,0],[1,.3],[.3,.3],[.3,.5],[.85,.5],[1,.65],[1,1.15],[.85,1.3],[.15,1.3],[0,1.15],[0,1],[.7,1],[.7,.8],[.15,.8],[0,.65]],h:[]}],3:[{o:[[.15,0],[.85,0],[1,.15],[1,1.15],[.85,1.3],[0,1.3],[0,1],[.7,1],[.7,.8],[.25,.8],[.25,.5],[.7,.5],[.7,.3],[0,.3],[0,.15]],h:[]}],4:[{o:[[.6,0],[.9,0],[.9,.35],[1,.35],[1,.6],[.9,.6],[.9,1.3],[.6,1.3],[0,.55],[0,.35],[.6,.35]],h:[[[.6,.6],[.6,.95],[.3,.6]]]}],5:[{o:[[.15,0],[.85,0],[1,.15],[1,.65],[.85,.8],[.3,.8],[.3,1],[1,1],[1,1.3],[0,1.3],[0,.5],[.7,.5],[.7,.3],[0,.3],[0,.15]],h:[]}],6:[{o:[[.15,0],[.85,0],[1,.15],[1,.65],[.85,.8],[.3,.8],[.3,1],[1,1],[1,1.3],[.15,1.3],[0,1.15],[0,.15]],h:[[[.3,.3],[.7,.3],[.7,.5],[.3,.5]]]}],7:[{o:[[.3,0],[.6,0],[1,1],[1,1.3],[0,1.3],[0,1],[.65,1]],h:[]}],8:[{o:[[.15,0],[.85,0],[1,.15],[1,.5],[.9,.65],[1,.8],[1,1.15],[.85,1.3],[.15,1.3],[0,1.15],[0,.8],[.1,.65],[0,.5],[0,.15]],h:[[[.3,.3],[.7,.3],[.7,.5],[.3,.5]],[[.3,.8],[.7,.8],[.7,1],[.3,1]]]}],9:[{o:[[0,0],[.85,0],[1,.15],[1,1.15],[.85,1.3],[.15,1.3],[0,1.15],[0,.65],[.15,.5],[.7,.5],[.7,.3],[0,.3]],h:[[[.3,.8],[.7,.8],[.7,1],[.3,1]]]}],S:[{o:[[0,0],[.85,0],[1,.15],[1,.65],[.85,.8],[.3,.8],[.3,1],[1,1],[1,1.3],[.15,1.3],[0,1.15],[0,.65],[.15,.5],[.7,.5],[.7,.3],[0,.3]],h:[]}],P:[{o:[[0,0],[.3,0],[.3,.5],[.85,.5],[1,.65],[1,1.15],[.85,1.3],[0,1.3]],h:[[[.3,.8],[.7,.8],[.7,1],[.3,1]]]}],A:[{o:[[0,0],[.3,0],[.3,.455],[.7,.455],[.7,0],[1,0],[1,1],[.7,1.3],[.3,1.3],[0,1]],h:[[[.3,.755],[.7,.755],[.7,.92],[.62,1],[.38,1],[.3,.92]]]}],C:[{o:[[.15,0],[1,0],[1,.3],[.3,.3],[.3,1],[1,1],[1,1.3],[.15,1.3],[0,1.15],[0,.15]],h:[]}],E:[{o:[[.15,0],[1,0],[1,.3],[.3,.3],[.3,.5],[.8,.5],[.8,.8],[.3,.8],[.3,1],[1,1],[1,1.3],[.15,1.3],[0,1.15],[0,.15]],h:[]}],H:[{o:[[0,0],[.3,0],[.3,.5],[.7,.5],[.7,0],[1,0],[1,1.3],[.7,1.3],[.7,.8],[.3,.8],[.3,1.3],[0,1.3]],h:[]}],R:[{o:[[0,0],[.3,0],[.3,.45],[.55,.45],[.7,0],[1,0],[.82,.52],[1,.62],[1,1.15],[.85,1.3],[0,1.3]],h:[[[.3,.75],[.7,.75],[.7,1],[.3,1]]]}],D:[{o:[[0,0],[.7,0],[1,.3],[1,1],[.7,1.3],[0,1.3]],h:[[[.3,.3],[.6,.3],[.7,.4],[.7,.9],[.6,1],[.3,1]]]}],B:[{o:[[0,0],[.85,0],[1,.15],[1,.5],[.9,.65],[1,.8],[1,1.15],[.85,1.3],[0,1.3]],h:[[[.3,.3],[.7,.3],[.7,.5],[.3,.5]],[[.3,.8],[.7,.8],[.7,1],[.3,1]]]}],F:[{o:[[0,0],[.3,0],[.3,.5],[.8,.5],[.8,.8],[.3,.8],[.3,1],[1,1],[1,1.3],[.15,1.3],[0,1.15]],h:[]}],G:[{o:[[.15,0],[.85,0],[1,.15],[1,.65],[.5,.65],[.5,.42],[.7,.42],[.7,.3],[.3,.3],[.3,1],[1,1],[1,1.3],[.15,1.3],[0,1.15],[0,.15]],h:[]}],I:[{o:[[.1,0],[.9,0],[.9,.3],[.65,.3],[.65,1],[.9,1],[.9,1.3],[.1,1.3],[.1,1],[.35,1],[.35,.3],[.1,.3]],h:[]}],J:[{o:[[.15,0],[.85,0],[1,.15],[1,1.3],[.4,1.3],[.4,1],[.7,1],[.7,.3],[.3,.3],[.3,.45],[0,.45],[0,.15]],h:[]}],K:[{o:[[0,0],[.3,0],[.3,.5],[.65,0],[1,0],[.55,.65],[1,1.3],[.65,1.3],[.3,.8],[.3,1.3],[0,1.3]],h:[]}],L:[{o:[[.15,0],[1,0],[1,.3],[.3,.3],[.3,1.3],[0,1.3],[0,.15]],h:[]}],M:[{o:[[0,0],[.3,0],[.3,.8],[.5,.55],[.7,.8],[.7,0],[1,0],[1,1.3],[.75,1.3],[.5,.9],[.25,1.3],[0,1.3]],h:[]}],N:[{o:[[0,0],[.3,0],[.3,.75],[.7,0],[1,0],[1,1.3],[.7,1.3],[.7,.55],[.3,1.3],[0,1.3]],h:[]}],O:[{o:[[.3,0],[.7,0],[1,.3],[1,1],[.7,1.3],[.3,1.3],[0,1],[0,.3]],h:[[[.3,.4],[.4,.3],[.6,.3],[.7,.4],[.7,.9],[.6,1],[.4,1],[.3,.9]]]}],Q:[{o:[[.3,0],[1,0],[1,1],[.7,1.3],[.3,1.3],[0,1],[0,.3]],h:[[[.3,.4],[.4,.3],[.5,.3],[.7,.5],[.7,.9],[.6,1],[.4,1],[.3,.9]]]}],T:[{o:[[.35,0],[.65,0],[.65,1],[1,1],[1,1.3],[0,1.3],[0,1],[.35,1]],h:[]}],U:[{o:[[.15,0],[.85,0],[1,.15],[1,1.3],[.7,1.3],[.7,.3],[.3,.3],[.3,1.3],[0,1.3],[0,.15]],h:[]}],V:[{o:[[.3,0],[.7,0],[1,1.3],[.7,1.3],[.5,.35],[.3,1.3],[0,1.3]],h:[]}],W:[{o:[[.1,0],[.4,0],[.5,.35],[.6,0],[.9,0],[1,1.3],[.72,1.3],[.68,.45],[.5,.85],[.32,.45],[.28,1.3],[0,1.3]],h:[]}],X:[{o:[[0,0],[.3,0],[.5,.45],[.7,0],[1,0],[.68,.65],[1,1.3],[.7,1.3],[.5,.85],[.3,1.3],[0,1.3],[.32,.65]],h:[]}],Y:[{o:[[.35,0],[.65,0],[.65,.55],[1,1.3],[.7,1.3],[.5,.85],[.3,1.3],[0,1.3],[.35,.55]],h:[]}],Z:[{o:[[0,0],[1,0],[1,.3],[.45,.3],[1,1],[1,1.3],[0,1.3],[0,1],[.55,1],[0,.3]],h:[]}],".":[{o:[[.35,0],[.65,0],[.65,.3],[.35,.3]],h:[]}],",":[{o:[[.25,0],[.45,0],[.65,.2],[.65,.45],[.35,.45],[.35,.2]],h:[]}],"-":[{o:[[.15,.5],[.85,.5],[.85,.8],[.15,.8]],h:[]}],"©":[{o:[[.3,.15],[.7,.15],[1,.45],[1,.85],[.7,1.15],[.3,1.15],[0,.85],[0,.45]],h:[[[.36,.3],[.64,.3],[.85,.51],[.85,.79],[.64,1],[.36,1],[.15,.79],[.15,.51]]]},{o:[[.35,.42],[.68,.42],[.68,.54],[.47,.54],[.47,.76],[.68,.76],[.68,.88],[.35,.88]],h:[]}]},Fs=1.3,Is=1.28,Ls=`http://www.w3.org/2000/svg`;function Rs(e){let t=``,n=e.toUpperCase();for(let e=0;e<n.length;e++){let r=Ps[n[e]];if(!r)continue;let i=e*Is;for(let e of r)for(let n of[e.o,...e.h])n.forEach(([e,n],r)=>{t+=`${r===0?`M`:`L`}${(i+e).toFixed(3)} ${(Fs-n).toFixed(3)}`}),t+=`Z`}return{d:t,width:Math.max(0,n.length*Is-.28)}}var zs=0;function Bs(e,t=`letters`){let{d:n,width:r}=Rs(e),i=document.createElementNS(Ls,`svg`);i.setAttribute(`class`,t),i.setAttribute(`viewBox`,`0 0 ${(r+.06).toFixed(3)} 1.36`),i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,e);let a=`gold-${++zs}`;return i.innerHTML=`<defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="0.5" stop-color="#FFC21F"/><stop offset="1" stop-color="#E09A10"/></linearGradient></defs><path d="${n}" fill="#7A2E0C" fill-rule="evenodd" transform="translate(0.045 0.045)"/><path d="${n}" fill="url(#${a})" fill-rule="evenodd"/>`,i}var Vs=class{#e;#t;#n=null;#r=null;#i=null;constructor(e,t){this.#e=e,this.#t=t,e.addEventListener(`pointerdown`,t=>{t.target===e&&this.close()}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}get open(){return!this.#e.hidden}show(e,t={}){this.close(),this.#e.replaceChildren(e),this.#e.classList.toggle(`dim`,t.dim??!0),this.#e.hidden=!1,this.#n=t.onClose??null,this.#r=this.#t.capture,this.#i=document.activeElement instanceof HTMLElement?document.activeElement:null;let n=t.onKey;this.#t.capture=e=>(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`p`?(n?.(e),`used`):c(e)?`browser`:e.key===`Escape`?(this.close(),`used`):(n?.(e),`used`)}close(){if(this.#e.hidden)return;this.#e.hidden=!0,this.#e.replaceChildren(),this.#t.capture=this.#r,this.#r=null,this.#i?.isConnected&&this.#i.focus({preventScroll:!0}),this.#i=null;let e=this.#n;this.#n=null,e?.()}list(e,t,n,r){let i=document.createElement(`div`);i.className=`popup`,i.setAttribute(`role`,`menu`);let a=document.createElement(`h3`);a.textContent=e,i.append(a);let o=t.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`choice`,t.disabled=e.disabled??!1,t.setAttribute(`role`,`menuitem`),t.innerHTML=`${e.letter?`<span class="letter">${e.letter}</span>`:``}${e.icon??``}<span class="label"></span>${e.note?`<span class="note"></span>`:``}`,t.querySelector(`.label`).textContent=e.label,e.note&&(t.querySelector(`.note`).textContent=e.note),t.addEventListener(`click`,()=>{this.close(),e.pick()}),i.append(t),t}),s=t.findIndex(e=>!e.disabled),c=e=>{s=e,o.forEach((t,n)=>t.classList.toggle(`selected`,n===e)),o[e]?.focus({preventScroll:!0}),o[e]?.scrollIntoView({block:`nearest`})};this.show(i,{dim:!1,...r?{onClose:r}:{},onKey:e=>{let n=e.key===`ArrowDown`?1:e.key===`ArrowUp`?-1:0;if(n!==0&&t.length>0){let e=s;for(let r=0;r<t.length&&(e=(e+n+t.length)%t.length,t[e].disabled);r++);return c(e),!0}if(e.key===`Enter`||e.key===` `)return o[s]?.click(),!0;let r=t.findIndex(t=>t.letter===e.key&&!t.disabled);return r>=0&&(o[r].click(),!0)}}),Hs(i,n),c(s)}panel(e,t,n,r,i){let a=document.createElement(`div`);a.className=`panel`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-label`,e);let o=document.createElement(`div`);o.className=`head`;let s=document.createElement(`div`);s.className=`title`,e&&s.append(Bs(e.toUpperCase()));let c=document.createElement(`div`);c.className=`sub`,c.textContent=t;let l=Y(`Close`,()=>this.close());l.classList.add(`close`),o.append(s,c,l);let u=document.createElement(`div`);return u.className=`body`,u.append(n),a.append(o,u),this.show(a,{dim:!0,...r?{onKey:r}:{},...i?{onClose:i}:{}}),(u.querySelector(`button, input`)??l).focus({preventScroll:!0}),a}};function Hs(e,t){let n=window.innerWidth,r=window.innerHeight,i=e.getBoundingClientRect();if(!t){e.style.left=`${Math.max(4,(n-i.width)/2)}px`,e.style.top=`${Math.max(4,(r-i.height)/2)}px`;return}let a=Math.min(Math.max(4,t.x-i.width/2),n-i.width-4),o=t.y-i.height-12>=4?t.y-i.height-12:Math.min(t.y+12,r-i.height-4);e.style.left=`${a}px`,e.style.top=`${Math.max(4,o)}px`}function Y(e,t,n=!1){let r=document.createElement(`button`);return r.type=`button`,r.className=`button${n?` primary`:``}`,r.textContent=e,d(r,{tap:t}),r}var Us=class{#e;#t=0;constructor(e){this.#e=e,e.addEventListener(`click`,e=>{e.target instanceof HTMLElement&&e.target.closest(`.button`)||this.hide(!0)})}show(t,n,r){this.#t=t.centre?performance.now()+e.levelCardMs:0;let i=document.createElement(`div`);i.className=`card`;let a=document.createElement(`div`);a.className=`head`;let o=t.item;if(a.innerHTML=`${o?bs(xs(o.kind,o.type),Zo(o,n)):t.picture?bs(t.picture,`var(--gold-hi)`):``}<span class="title"></span>${t.learned?`<span class="learned">LEARNED</span>`:``}`,a.querySelector(`.title`).textContent=t.title,i.append(a),t.changes&&t.changes.length>0){let e=document.createElement(`div`);e.className=`changes`;for(let n of t.changes){let t=document.createElement(`div`);t.className=`change`,t.innerHTML=`<span class="label"></span><span class="from">${n.from}</span><span class="to">→ ${n.to}</span>`,t.querySelector(`.label`).textContent=n.label,e.append(t)}i.append(e)}for(let e of t.lines){let t=document.createElement(`p`);t.setAttribute(`aria-hidden`,`true`),t.textContent=e,i.append(t)}let s=t.nameable;if(s!==void 0){let e=document.createElement(`div`);e.className=`buttons`,e.append(Y(`Name it`,()=>{this.hide(!0),r(s)})),i.append(e)}let c=document.createElement(`div`);c.className=`hint`,c.textContent=`TAP TO CLOSE`,i.append(c),this.#e.classList.toggle(`centre`,t.centre===!0),this.#e.replaceChildren(i)}hide(e=!1){!e&&performance.now()<this.#t||(this.#t=0,this.#e.replaceChildren())}},Ws=class{#e;#t;#n;#r;#i=0;constructor(e,t,n,r){this.#e=e,this.#t=t,this.#n=n,this.#r=r}play(e,t){let n=[],r=this.#t.tileSize,i=this.#t.canvas.getBoundingClientRect(),a=e=>e.x>=i.left&&e.x<=i.right&&e.y>=i.top&&e.y<=i.bottom,o=0,s=0;for(let i of e)switch(i.kind){case`word`:{let e=this.#t.pageOf(i.at);if(!a(e))break;let t=i.prospector?1:-1,o=e.y+t*r*.5;for(;n.some(t=>Math.abs(t.x-e.x)<K.spacing.across&&Math.abs(t.y-o)<K.spacing.up);)o+=t*K.spacing.up;n.push({x:e.x,y:o});let c=this.#o(i.prospector?`float-word sink`:`float-word`,i.text,i.colour,e.x,o,i.big,K.riseMs,s*K.staggerMs);c.style.animationDelay=`${s*K.staggerMs}ms`,s++;break}case`flash`:{let e=this.#t.pageOf(i.at);if(!a(e))break;let t=this.#o(`float-flash`,``,i.colour,e.x,e.y,!1,K.flashMs);t.style.width=t.style.height=`${r}px`;break}case`vanish`:{let e=this.#t.pageOf(i.at);if(!a(e)||this.#t.vanish?.(i.at,i.monster,i.letter,K.riseMs))break;let t=this.#o(`float-vanish`,``,Xo(i.monster),e.x,e.y,!1,K.riseMs);this.#a(t,i.monster,i.letter),t.style.width=t.style.height=`${r*.8}px`,t.style.fontSize=`${r*.64}px`;break}case`reward`:{let e=(i.big?this.#r:this.#n).getBoundingClientRect(),t=i.big?e.top+e.height*.4:e.top-o*22;o++,this.#o(`float-word reward`,i.text,K.colours.reward,e.left+e.width/2,t,i.big,K.riseMs*(i.big?1.6:1));break}case`lunge`:{let e=this.#t.pageOf(i.from),t=this.#t.pageOf(i.to);if(!a(e))break;let n=s*K.staggerMs;if(s++,this.#t.lunge?.(i.who,i.from,i.to,n,K.lungeMs))break;let o=this.#o(`float-lunge`,``,i.prospector?q.prospector:Xo(i.monster),e.x,e.y,!1,K.lungeMs,n);this.#a(o,i.prospector?`prospector`:i.monster,i.letter),o.style.animationDelay=`${n}ms`,o.style.background=i.prospector?q.marks.prospectorBadge:q.marks.badge,o.style.width=o.style.height=`${r*.8}px`,o.style.fontSize=`${r*.64}px`,o.style.setProperty(`--dx`,`${(t.x-e.x)*K.lungeShare}px`),o.style.setProperty(`--dy`,`${(t.y-e.y)*K.lungeShare}px`);break}case`grit`:{let e=this.#t.pageOf(i.at);if(!a(e))break;let t=K.grit,n=Math.max(0,s-1)*K.staggerMs+K.lungeMs*K.lungePeak,o=t.ms*(i.big?1.5:1),c=this.#o(`float-grit`,``,t.colour,e.x,e.y,i.big,o,n),l=t.bits*(i.big?2:1);for(let e=0;e<l;e++){let a=document.createElement(`span`),u=e/l*Math.PI*2+s*.7,d=r*t.reach*(i.big?1.3:1)*(.6+.4*(e*7%5)/4);a.style.setProperty(`--gx`,`${Math.cos(u)*d}px`),a.style.setProperty(`--gy`,`${Math.sin(u)*d}px`),a.style.animationDuration=`${o}ms`,a.style.animationDelay=`${n}ms`,c.append(a)}break}case`shake`:this.#n.classList.remove(`shake`),this.#n.offsetWidth,this.#n.style.animationDuration=`${K.shakeMs}ms`,this.#n.classList.add(`shake`),window.clearTimeout(this.#i),this.#i=window.setTimeout(()=>this.#n.classList.remove(`shake`),K.shakeMs);break;case`buzz`:t&&typeof navigator.vibrate==`function`&&navigator.vibrate([...i.pattern])}}#a(e,t,n){this.#t.pictures?e.innerHTML=Ss(t):e.textContent=n}#o(e,t,n,r,i,a,o,s=0){let c=document.createElement(`div`);return c.className=`${e}${a?` big`:``}`,c.textContent=t,c.style.left=`${r}px`,c.style.top=`${i}px`,c.style.setProperty(`--cue`,n),c.style.animationDuration=`${o}ms`,c.setAttribute(`aria-hidden`,`true`),this.#e.append(c),window.setTimeout(()=>c.remove(),o+s+50),c}};function Gs(e,t,n){return!1}function Ks(e,t){let n=e.level,r=b(t);if(!n.seen.has(r)||!n.walkable(t)&&n.doorState(t)!==`closed`||n.traps.get(r)?.found||n.digs.has(r))return!1;let i=n.monsterAt(t);return!(i&&e.sees(i))}function qs(e,t,n=t=>Ks(e,t),r=!1){if(t.size===0)return null;let i=e.prospector.pos,a=b(i),o=new Map,s=[i],c=new Set([a]);for(let i=0;i<s.length;i++){let l=s[i],u=b(l);for(let i of h){let d=g(l,m[i]),f=b(d);if(c.has(f)||Gs(e,l,d))continue;c.add(f);let p=u===a?i:o.get(u);if(r&&t.has(f))return p;if(n(d)){if(t.has(f))return p;o.set(f,p),s.push(d)}}}return null}function Js(e,t){let n=t.x-e.x,r=t.y-e.y;if(n===0&&r===0)return null;let i=h[0],a=-1/0,o=Math.hypot(n,r);for(let e of h){let t=m[e],s=(t.x*n+t.y*r)/(Math.hypot(t.x,t.y)*o);s>a&&(a=s,i=e)}return i}var Ys={strength:`STR`,dexterity:`DEX`,constitution:`CON`,intelligence:`INT`,wisdom:`WIS`};function Xs(e,t){let n=t.filter(e=>e.kind===`levelledUp`),r=n[n.length-1];if(!r||r.kind!==`levelledUp`)return null;let i=e.prospector,a=n.reduce((e,t)=>e+(t.kind===`levelledUp`?t.healthGained:0),0),o=[{label:`MAX HP`,from:N(i.maxHealth-a),to:N(i.maxHealth)}];for(let e of t)if(e.kind===`statChanged`&&e.by>0&&o.push({label:Ys[e.stat]??e.stat,from:L(i,e.stat)-e.by,to:L(i,e.stat)}),e.kind===`skillImproved`){let t=R(i,e.skill);o.push({label:Xa(e.skill).toUpperCase(),from:t-(e.to-e.from),to:t})}return{item:void 0,picture:`arrow`,title:`Level ${r.level}`,learned:!1,lines:[...ec(t),`Fully healed.`],nameable:void 0,changes:o,centre:!0}}function Zs(e,t){let n=e.name({...t,count:1}).shown.replace(/^(a|an|the) /i,``);return`${n.charAt(0).toUpperCase()}${n.slice(1)}`}var Qs=new Set([`drinking it`,`reading it`,`zapping it`,`wielding it`,`wearing it`]);function $s(e){switch(e.kind){case`effect`:return e.who===void 0||e.who===`prospector`;case`statChanged`:case`gemSorted`:case`cursedStuck`:return!0;case`healed`:case`condition`:case`teleported`:case`damaged`:return e.who===`prospector`;case`identified`:return!Qs.has(e.how);default:return!1}}function ec(e){let t=O.stats.means,n=[];for(let r of e)r.kind===`statChanged`&&r.by>0&&t[r.stat]&&n.push(`${Ys[r.stat]??r.stat}: ${t[r.stat]}`);return[...new Set(n)]}function tc(e,t){let n=t.find(e=>e.kind===`obeliskRead`);if(!n||n.kind!==`obeliskRead`)return null;let r=new Ja(e).describe(t.filter(e=>e.kind===`obeliskRead`||e.kind===`statChanged`||e.kind===`skillImproved`||e.kind===`identified`));return r.push(...ec(t)),r.push(`You feel whole again.`),{item:void 0,picture:`obelisk`,title:`Obelisk: ${{skill:`a skill grows`,stat:`a stat grows`,knowledge:`knowledge`}[n.gift]}`,learned:n.gift===`knowledge`,lines:r,nameable:void 0}}var nc=new WeakMap;function rc(e,t){let n=nc.get(e)??new Set;nc.set(e,n);let r=(e,t,r)=>n.has(e)?null:(n.add(e),{item:void 0,picture:`weapon`,title:t,learned:!0,lines:r,nameable:void 0});for(let e of t){if(e.kind===`unaware`){let e=r(`unaware`,`Unaware strike`,[`A monster that cannot defend itself is hit for sure, and always a critical.`,`Asleep, stunned, knocked down, held, in a pit or running away all count.`,`Sneaking makes it harder. A dagger is best.`]);if(e)return e}if(e.kind===`stance`&&e.to===`offBalance`){let e=r(`offBalance`,`Off Balance`,[`After All Out, you are Off Balance for a turn: your attack and defence are halved.`,`Use the second action to drop to Guard, and you skip it.`]);if(e)return e}if(e.kind===`secondAction`&&e.after===`allOut`){let e=r(`double`,`Double action`,[`All Out hits twice as hard, and gives you a second action.`,`Then you are Off Balance, unless the second action is a drop to Guard.`]);if(e)return e}if(e.kind===`stance`&&e.cause===`chosen`){let e=r(`stances`,`Stances`,[`Guard, Steady, Attack and All Out. A change costs no turn, one each turn, along the ladder.`,`Guard is harder to hit. Attack hits harder and leaves you open. All Out gives a double action.`,`What a change does depends on the moment: going into Attack strikes, and a stunned monster takes a finishing blow.`]);if(e)return e}}return null}function ic(e,t,n){let r=rc(e,t);if(r)return r;let i=tc(e,t),a=Xs(e,t);if(a)return i?{...a,lines:[...i.lines,...a.lines]}:a;if(i)return i;let o=t.find(e=>e.kind===`used`&&(e.how===`drink`||e.how===`read`||e.how===`zap`)),s=t.some(e=>e.kind===`identified`||e.kind===`gemSorted`),c=t.some(e=>e.kind===`cursedStuck`);if(!o&&!s&&!c)return null;let l=(()=>{for(let e of t)if(e.kind===`used`)return e.item.uid;for(let e of t)if(e.kind===`equipped`||e.kind===`cursedStuck`||e.kind===`gemSorted`)return e.item.uid})(),u=l===void 0?void 0:e.prospector.bag.find(e=>e.uid===l),d=u??(l===void 0?void 0:n.bag.get(l)),f=t.find(e=>e.kind===`identified`),p=d?Zs(e,d):f?.kind===`identified`?`${f.what.charAt(0).toUpperCase()}${f.what.slice(1)}`:`Something new`,m=new Ja(e).describe(t.filter($s));m.push(...ec(t));let h=d!==void 0&&[`potion`,`scroll`,`wand`,`ring`].includes(d.kind)&&!e.isKnown(d);if(o&&m.length===0&&m.push(h?`Nothing obvious happened.`:`Nothing more happened.`),!o&&m.length===0&&u&&(u.kind===`weapon`||u.kind===`armour`||u.kind===`shield`)&&u.known){let e=u.enchantment>=0?`+${u.enchantment}`:String(u.enchantment);m.push(u.kind===`weapon`?`Quality ${u.quality}, enchantment ${e}.`:`Enchantment ${e}.`),u.cursed&&m.push(`It is cursed, and will not come off.`)}return{item:d,title:p,learned:s,lines:m,nameable:h?e.prospector.bag.find(e=>e.kind===d.kind&&e.type===d.type)?.uid:void 0}}var ac={ways:new Map,fades:new Map,leaving:new Set,viewJumps:!1};function oc(e,t,n){if(e.depth!==n.depth||t.some(e=>e.kind===`changedLevel`))return ac;let r=new Map,i=new Map,a=new Map,o=e=>a.get(e)??n.creatures.get(e)?.at,s=(e,t)=>{let n=o(e);if(!n||(a.set(e,{...t}),i.has(e)))return;if(y(n,t)>2){r.delete(e);return}let s=r.get(e)??[{...n}];s.push({...t}),r.set(e,s)};for(let e of t)if(e.kind===`moved`)s(e.who,e.to);else if(e.kind===`knockedBack`)s(e.who,e.to);else if(e.kind===`teleported`){let t=o(e.who);t&&i.set(e.who,{from:{...t},to:{...e.to}}),r.delete(e.who),a.set(e.who,{...e.to})}let c=new Set;for(let t of[...r.keys(),...i.keys()]){if(t===`prospector`)continue;let a=n.creatures.get(t),o=e.level.monsters.find(e=>e.id===t),s=o!==void 0&&o.alive&&e.sees(o);a?.inSight?s||c.add(t):(r.delete(t),i.delete(t))}return{ways:r,fades:i,leaving:c,viewJumps:i.has(`prospector`)}}function sc(e,t){if(e.length===1||t<=0)return e[0];if(t>=1)return e[e.length-1];let n=e.length-1,r=Math.min(n-1,Math.floor(t*n)),i=t*n-r,a=e[r],o=e[r+1];return{x:a.x+(o.x-a.x)*i,y:a.y+(o.y-a.y)*i}}function cc(e){let t=e.prospector,n=z(t),r=Vn(t,n),i=Hn(t),a=O.skills.start;return{level:t.level,experience:t.experience,nextLevel:Jn(t.level+1),health:N(t.health),mostHealth:N(t.maxHealth),deepest:t.deepest,stats:ht.map(e=>({name:e,now:L(t,e),gained:Math.max(0,t.stats[e]-t.rolled[e])})),attack:{base:r.base,learned:r.learned,weapon:n.def.name},defence:{base:i.base,learned:i.learned},armour:Un(t),skills:gt.map(e=>{let n=t.skills[e],[r=0,i=0]=a[e];return{name:e,words:Xa(e),base:n.base,learned:n.learned,total:R(t,e),gained:Math.max(0,n.base+n.learned-r-i)}})}}var lc=[`potion`,`scroll`,`wand`,`ring`,`gem`,`glass`],uc=e=>e.replace(/([A-Z])/g,` $1`).toLowerCase();function dc(e){let t=e=>lc.indexOf(e.kind),n=[];for(let t of e.known){let r=fc(e,t,!0);r&&n.push(r)}let r=[];for(let[t,n]of e.called){if(e.known.has(t))continue;let i=fc(e,t,!1,n);i&&r.push(i)}return[...n.sort((e,n)=>t(e)-t(n)),...r.sort((e,n)=>t(e)-t(n))]}function fc(e,t,n,r){let[i,a=``]=t.split(`:`);if(!lc.includes(i))return null;let o=i,s=e.appearances,c=r?`you call it "${r}"`:null;switch(o){case`potion`:{let e=s.potion[a];return{id:t,kind:o,looks:e,appearance:`${e} potion`,is:c??`potion of ${uc(a)}`,known:n}}case`scroll`:return{id:t,kind:o,looks:`scroll`,appearance:`scroll labelled ${s.scroll[a]}`,is:c??`scroll of ${uc(a)}`,known:n};case`wand`:{let e=s.wand[a];return{id:t,kind:o,looks:e,appearance:`${e} wand`,is:c??`wand of ${uc(a)}`,known:n}}case`ring`:{let e=s.ring[a];return{id:t,kind:o,looks:e,appearance:`${e} ring`,is:c??`ring of ${uc(a)}`,known:n}}case`gem`:{let e=j.gems[a].colour;return{id:t,kind:o,looks:e,appearance:`${e} stone`,is:c??a,known:n}}case`glass`:return{id:t,kind:o,looks:a,appearance:`${a} stone`,is:c??`worthless glass`,known:n}}}var pc={slash:`slashing`,crush:`crushing`,pierce:`piercing`};function mc(e){let t=e.record;return[...t.met.entries()].sort((e,t)=>e[1].turn-t[1].turn).map(([e,n])=>{let r=rt[e],i=t.kills.get(e)??0,a=[];if(r&&i>0){a.push(`${ct(r).charAt(0).toUpperCase()}${ct(r).slice(1)}.`),a.push(r.damage===`none`?`Its blows do no harm.`:`Its blows: ${r.damage}, ${pc[r.kind]}.`);for(let e of r.specials)a.push(`${it[e]??e}.`);r.note&&a.push(`${r.note}.`),r.weakness&&a.push(`Weakness: ${r.weakness}.`)}return{kind:e,name:r?.name??e,letter:r?.letter??`?`,metOn:n.depth,kills:i,lore:a,hurt:Math.round(t.damageTaken.get(e)??0)}})}function hc(e){let t=dc(e).map(e=>`${e.id}${e.known?``:`:named`}`);for(let[n]of e.record.met)t.push(`met:${n}`);for(let[n,r]of e.record.kills)r>0&&e.record.met.has(n)&&t.push(`killed:${n}`);return t}function gc(e){let t=cc(e);return new Map([...t.stats,...t.skills].map(e=>[e.name,e.gained]))}var _c=class{#e=new Map;#t=new Set;newInJournal(e){return new Set(hc(e).filter(e=>!this.#t.has(e)))}newInCharacter(e){for(let[t,n]of gc(e))if(n>(this.#e.get(t)??0))return!0;return!1}any(e){return this.newInCharacter(e)||this.newInJournal(e).size>0}startOf(e){for(let t of dc(e))this.#t.add(`${t.id}${t.known?``:`:named`}`)}look(e,t){if(e===`character`)for(let[e,n]of gc(t))this.#e.set(e,n);if(e===`journal`)for(let e of hc(t))this.#t.add(e)}};function vc(e){if(!e)return 0;let t=0;for(let n of e.split(`+`).map(e=>e.trim())){let e=/^(\d+)d(\d+)$/.exec(n);e?t+=Number(e[1])*(Number(e[2])+1)/2:/^\d+$/.test(n)&&(t+=Number(n))}return t}function yc(e,t){if(t.kind!==`weapon`)return-1/0;let n=M(t.type);if(!n.family||n.fires||t.known&&t.cursed)return-1/0;let r=e.prospector,i=n.hands>=2&&r.shield!==null?10:0,a=t.known?{crude:-5,plain:0,fine:5,masterwork:10}[t.quality]??0:0,o=t.known?t.enchantment*5:0;return Bn(r,n)+vc(n.damage)*4+a+o-i}function bc(e){let t,n=-1/0;for(let r of e.prospector.bag){let i=yc(e,r);i>n&&(t=r,n=i)}return t}function xc(e,t){if(t.kind!==`weapon`)return{hit:0,damage:0};let n=e.prospector,r=M(t.type),i=t.known?t:{...t,quality:`plain`,enchantment:0},a=Vn(n,{def:r,item:i}),o=vc(r.damage)+Wn(n)+i.enchantment*k.enchantmentPerPoint.damage+Math.max(0,t.sharpness-k.sharpnessDamageFrom);return{hit:Math.round(a.base+a.learned),damage:o}}var Sc=[{title:`WEAPONS`,kinds:[`weapon`,`ammo`]},{title:`ARMOUR`,kinds:[`armour`,`shield`]},{title:`POTIONS`,kinds:[`potion`]},{title:`SCROLLS`,kinds:[`scroll`]},{title:`WANDS`,kinds:[`wand`]},{title:`RINGS`,kinds:[`ring`]},{title:`GEM POUCH: ONE SLOT`,kinds:[`gem`,`glass`]},{title:`STONES`,kinds:[`rock`,`touchstone`]},{title:`TREASURE`,kinds:[`amulet`]}];function Cc(e,t,n,r,i=!1){let a=e.prospector,o=bc(e),s=document.createElement(`div`);s.className=`bag`;let c=document.createElement(`div`);c.className=`list`;let l=document.createElement(`div`);l.className=`detail`,s.append(c,l);let u=t.picking;if(u){let e=document.createElement(`div`);e.className=`picking`,e.innerHTML=`<span class="what"></span><span class="hint"></span>`,e.querySelector(`.what`).textContent=u.title.toUpperCase(),e.querySelector(`.hint`).textContent=u.hint,e.append(Y(`Cancel`,()=>u.cancel())),c.append(e)}let d=new Map,f=a.bag.find(e=>e.uid===r)??(t.picking?a.bag.find(e=>t.picking.choices.has(e.uid)):void 0)??a.bag[0];for(let t of Sc){let n=a.bag.filter(e=>t.kinds.includes(e.kind));if(n.length===0)continue;let r=document.createElement(`div`);r.className=`group`,r.textContent=t.title,c.append(r);for(let t of n){let n=document.createElement(`button`);if(n.type=`button`,n.className=`choice`,n.innerHTML=`<span class="letter">${Ln(a.bag.indexOf(t))}</span>${bs(xs(t.kind,t.type),Zo(t,e))}<span class="label"></span>`,n.querySelector(`.label`).textContent=e.name(t).shown,u){let e=u.choices.has(t.uid);n.classList.toggle(`dim`,!e),n.disabled=!e,e&&n.insertAdjacentHTML(`beforeend`,`<span class="mark">?</span>`),n.addEventListener(`click`,()=>{e&&u.pick(t)}),d.set(t.uid,n),c.append(n)}else Vi(e,t)?n.insertAdjacentHTML(`beforeend`,`<span class="in-use">${wc(e,t)}</span>`):o&&t.uid===o.uid&&n.insertAdjacentHTML(`beforeend`,`<span class="best">BEST FOR YOU</span>`),n.addEventListener(`click`,()=>p(t)),d.set(t.uid,n),c.append(n)}}a.bag.length===0&&(c.textContent=`The bag is empty.`);function p(r,i=!1){f=r;for(let[e,t]of d)t.classList.toggle(`selected`,e===r?.uid);if(d.get(r?.uid??-1)?.scrollIntoView({block:`nearest`}),l.replaceChildren(),!r)return;let a=document.createElement(`h4`);a.textContent=e.name(r).shown,l.append(a);let o=document.createElement(`div`);o.className=`buttons`;for(let i of jo(r,e))o.append(Y(i.word,()=>{i.special===`name`?p(r,!0):(Mo(i)||n(),t.use(r,i))}));l.append(o);for(let t of Tc(e,r)){let e=document.createElement(`p`);e.textContent=t,l.append(e)}if(i){let e=document.createElement(`input`);e.type=`text`,e.maxLength=30,e.placeholder=`Type a name, then Enter`,e.setAttribute(`aria-label`,`Name for this kind of item`),e.addEventListener(`keydown`,n=>{n.stopPropagation(),n.key===`Enter`&&n.preventDefault(),n.key===`Enter`&&e.value.trim()?t.name(r,e.value.trim()):n.key===`Escape`&&p(r)}),l.append(e),e.focus()}}return p(f,i),{body:s,sub:`${In(a)} OF ${Pn(a)} SLOTS`,onKey:e=>{let t=a.bag.findIndex((t,n)=>Ln(n)===e.key);if(t>=0)return p(a.bag[t]),!0;let n=[...d.keys()],r=f?n.indexOf(f.uid):-1;if(e.key===`ArrowDown`||e.key===`ArrowUp`){let t=n[(r+(e.key===`ArrowDown`?1:-1)+n.length)%n.length];return p(a.bag.find(e=>e.uid===t)),!0}return e.key===`Enter`&&f?(l.querySelector(`.button`)?.focus(),!0):!1},chosen:()=>f?.uid}}function wc(e,t){let n=e.prospector;return n.wielded===t.uid?`IN HAND`:n.readied===t.uid?`READY TO FIRE`:n.armour===t.uid?`WORN`:n.shield===t.uid?`ON ARM`:`ON FINGER`}function Tc(e,t){let n=[];if(t.count>1&&n.push(`${t.count} of them.`),Vi(e,t)&&n.push(`${wc(e,t).charAt(0)}${wc(e,t).slice(1).toLowerCase()}.`),[`potion`,`scroll`,`wand`,`ring`,`gem`,`glass`].includes(t.kind)&&!e.isKnown(t)){let r=e.called.get(`${t.kind}:${t.type}`);n.push(r?`Unknown. You call it "${r}".`:`Unknown. Not yet tried.`)}let r=e=>e>=0?`+${e}`:String(e);if(t.kind===`weapon`){let i=M(t.type),a=e.prospector,o=i.hands===2?`Two hands`:`One hand`,s=i.family?Xa(i.family):`a tool, with no fighting skill`;n.push(`${s.charAt(0).toUpperCase()}${s.slice(1)}. ${o}.`);let c=i.suits===`strength`?`Strength`:`Dexterity`;n.push(`Suits ${c} (yours ${L(a,i.suits)}).`);let l=k.strengthNeedBase+k.strengthNeedPerWeight*i.weight,u=L(a,`strength`);n.push(u>=l?`Needs Strength ${l} (yours ${u}).`:`Needs Strength ${l} (yours ${u}): it hits less often in your hands.`),i.signature&&n.push(k.signatures[i.signature].line),n.push(`Damage ${i.damage??`none`} (${i.kind}). Weight ${i.weight}. Sharpness ${t.sharpness}. Balance ${t.balance}.`),n.push(t.known?`Quality ${t.quality}, enchantment ${r(t.enchantment)}.`:`Its quality and enchantment you do not yet know: it may be better or worse than it looks.`);let d=a.bag.find(e=>e.uid===a.wielded);if(d&&d.uid!==t.uid&&d.kind===`weapon`&&!i.fires){let r=xc(e,t),i=xc(e,d),a=r.hit>i.hit+2?`hits more often`:r.hit<i.hit-2?`hits less often`:`hits about as often`,o=r.damage>i.damage+.5?`hits harder`:r.damage<i.damage-.5?`hits less hard`:`hits about as hard`;n.push(`Against your ${e.name(d).shown.replace(/^(a|an|the) /,``)}: ${a}, ${o}. Hit ${r.hit} against ${i.hit}; average damage ${r.damage.toFixed(1)} against ${i.damage.toFixed(1)}.`)}}if(t.kind===`armour`){let i=A.armour[t.type],a=e.prospector;n.push(`Monsters hit you less often: defence ${i.defence}.`),n.push(i.reduction>0?`Each blow against you does ${i.reduction} less damage.`:`It does not soften blows against you.`),n.push(`In it you move at ${Qn(i.speed)===`normal`?`a normal`:`a ${Qn(i.speed)}`} pace.`),n.push(i.noise>1?`Louder: sleeping monsters near you wake more easily (×${i.noise}).`:`Quiet: it does not wake sleeping monsters.`),n.push(t.known?`Enchantment ${r(t.enchantment)}.`:`Its enchantment you do not yet know.`);let o=a.bag.find(e=>e.uid===a.armour);if(o&&o.uid!==t.uid&&o.kind===`armour`){let e=A.armour[o.type],t=i.defence>e.defence?`harder to hit`:i.defence<e.defence?`easier to hit`:`as hard to hit`,r=i.reduction-e.reduction,a=r>0?`takes ${r} more off each blow`:r<0?`takes ${-r} less off each blow`:`softens blows the same`,s=i.noise>e.noise?`, but noisier`:i.noise<e.noise?`, and quieter`:``;n.push(`Against your ${e.name}: ${t}, ${a}${s}.`)}}if(t.kind===`shield`){let e=A.shields[t.type];n.push(`Monsters hit you less often: defence ${e.defence}. It blocks ${e.block}% of blows.${e.attackPenalty?` You hit a little less often with it (${-e.attackPenalty}).`:``}`),n.push(t.known?`Enchantment ${r(t.enchantment)}.`:`Its enchantment you do not yet know.`)}return n}var Ec=[{id:`bag`,word:`BAG`},{id:`character`,word:`CHARACTER`},{id:`journal`,word:`JOURNAL`},{id:`messages`,word:`MESSAGES`},{id:`game`,word:`GAME`}],Dc={bag:`Bag`,character:`Character`,journal:`Journal`,messages:`Messages`,game:`Game`},Oc=class{#e;#t;#n;#r;#i;#a;#o;#s=null;#c=null;#l=null;#u=`bag`;#d=null;constructor(e,t,n,r,i,a,o){this.#a=a,this.#o=o,this.#r=r,this.#i=i,this.#e=e,this.#t=t,this.#n=n}get open(){return this.#s?.isConnected??!1}show(e,t,n,r,i=!1){this.#c=t,this.#l=n;let a=document.createElement(`div`);a.className=`book`;let o=document.createElement(`div`);o.className=`tabs`,o.setAttribute(`role`,`tablist`);for(let e of Ec){let t=document.createElement(`button`);t.type=`button`,t.className=`tab`,t.dataset.tab=e.id,t.setAttribute(`role`,`tab`),t.id=`book-tab-${e.id}`,t.setAttribute(`aria-controls`,`book-page`),t.innerHTML=`<span class="word">${e.word}</span><span class="dot" aria-hidden="true"></span>`,t.addEventListener(`click`,()=>{e.id!==this.#u&&this.#m(e.id)}),o.append(t)}let s=document.createElement(`div`);s.className=`page`,s.id=`book-page`,s.tabIndex=0,s.setAttribute(`role`,`tabpanel`);let c=document.createElement(`ol`);c.className=`said`,a.append(o,s,c),this.#s=this.#e.panel(Dc[e],``,a,e=>this.#f(e),()=>{this.#s=null,this.#d=null}),this.#s.classList.add(`book-panel`),this.#m(e,r,i)}refresh(e=[]){if(!this.open)return;this.#m(this.#u,this.#d?.chosen?.(),!1,!0);let t=this.#s.querySelector(`.said`);this.#u!==`messages`&&t.replaceChildren(...e.map(e=>{let t=document.createElement(`li`);return t.className=e.tone,t.textContent=js(e.text),t}))}close(){this.open&&this.#e.close()}#f(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`p`)return this.#u!==`messages`&&this.#m(`messages`),!0;if(e.key===`ArrowLeft`||e.key===`ArrowRight`){let t=Ec[(Ec.findIndex(e=>e.id===this.#u)+(e.key===`ArrowRight`?1:-1)+Ec.length)%Ec.length];return this.#m(t.id),!0}return this.#d?.onKey?.(e)?!0:this.#p(e.key)}#p(e){let t=this.#s?.querySelector(`.page`);if(!t)return!1;let n={ArrowUp:-54,ArrowDown:54,PageUp:-(t.clientHeight-18),PageDown:t.clientHeight-18,Home:-t.scrollHeight,End:t.scrollHeight}[e];return n!==void 0&&(t.scrollTop+=n,!0)}#m(e,t,n=!1,r=!1){let i=this.#s,a=this.#c;if(!i||!a||!this.#l)return;let o=e!==this.#u;o&&i.querySelector(`.said`)?.replaceChildren(),this.#u=e;let s=this.#t.newInJournal(a),c=this.#t.newInCharacter(a),l=e===`bag`?Cc(a,this.#l,()=>this.close(),t,n):e===`character`?jc(a):e===`journal`?Mc(a,s,this.#r,this.#i()):e===`messages`?Nc(this.#n(),this.#o):this.#a();this.#d=l,this.#t.look(e,a);let u=i.querySelector(`.page`);u.replaceChildren(l.body),e===`messages`?u.scrollTop=u.scrollHeight:o&&!r&&(u.scrollTop=0),i.querySelector(`.head .title`).replaceChildren(Bs(Dc[e].toUpperCase())),i.querySelector(`.head .sub`).textContent=l.sub,i.setAttribute(`aria-label`,Dc[e]),i.querySelector(`.page`).setAttribute(`aria-labelledby`,`book-tab-${e}`);for(let t of i.querySelectorAll(`.tab`)){let n=t.dataset.tab;t.classList.toggle(`selected`,n===e),t.setAttribute(`aria-selected`,String(n===e)),t.tabIndex=n===e?0:-1;let r=n===`character`?c:n===`journal`&&s.size>0;t.classList.toggle(`news`,r&&n!==e)}((n?i.querySelector(`.detail input`):r?i.querySelector(`.detail .button`)??i.querySelector(`.choice.selected`):null)??i.querySelector(`.tab[data-tab="${e}"]`))?.focus({preventScroll:!0})}};function kc(e){let t=document.createElement(`h5`);return t.textContent=e,t}function Ac(e,t=``){let n=document.createElement(`p`);return t&&(n.className=t),n.textContent=e,n}function jc(e){let t=cc(e),n=document.createElement(`div`);n.className=`sheet`;let r=document.createElement(`div`);r.className=`top`,r.innerHTML=`<span>LEVEL <b>${t.level}</b></span><span>XP <b>${t.experience}/${t.nextLevel}</b></span><span>HEALTH <b>${t.health}/${t.mostHealth}</b></span><span>DEEPEST <b>${t.deepest}</b></span>`,n.append(r),n.append(kc(`STATS`));let i=document.createElement(`div`);i.className=`stats`;for(let e of t.stats){let t=document.createElement(`div`);t.className=`stat${e.gained>0?` up`:``}`,t.innerHTML=`<span class="label">${Es[e.name]??e.name}</span><b>${e.now}</b>${e.gained>0?`<span class="gain">+${e.gained}</span>`:``}`,t.title=e.name,i.append(t)}n.append(i);let a=O.stats.means,o=document.createElement(`div`);o.className=`meanings`;for(let e of t.stats)a[e.name]&&o.append(Ac(`${Es[e.name]??e.name}: ${a[e.name]}`));n.append(o),n.append(kc(`FIGHTING`)),n.append(Ac(`Attack ${t.attack.base} + ${t.attack.learned} learned, with ${t.attack.weapon}.`)),n.append(Ac(`Defence ${t.defence.base} + ${t.defence.learned} learned. Armour takes ${t.armour} off each blow against you.`)),n.append(Ac(`You move at a ${Qn(Xn(e.prospector))} pace. Light armour is quick, medium normal, heavy slow.`)),n.append(kc(`SKILLS`));let s=document.createElement(`table`);s.className=`skills`,s.innerHTML=`<tr><th></th><th>BASE</th><th>LEARNED</th><th>TOTAL</th><th></th></tr>`;for(let e of t.skills){let t=document.createElement(`tr`);e.gained>0&&(t.className=`up`),[e.words,String(e.base),String(e.learned),String(e.total),e.gained>0?`+${e.gained}`:``].forEach((e,n)=>{let r=document.createElement(`td`);r.textContent=e,n===4&&(r.className=`gain`),t.append(r)}),s.append(t)}return n.append(s),n.append(Ac(`Gold shows what has improved since the run began.`,`note`)),{body:n,sub:`STATS AND SKILLS`}}function Mc(e,t,n,r){let i=document.createElement(`div`);i.className=`journal`;let a=dc(e);i.append(kc(`ITEMS`)),a.length===0&&i.append(Ac(`Nothing identified yet. Try things to learn what they are.`,`note`));for(let e of a){let n=document.createElement(`div`);n.className=`entry${e.known?``:` named`}`;let r=e.kind===`scroll`?q.items.scroll:Yo(e.looks),a=t.has(`${e.id}${e.known?``:`:named`}`);n.innerHTML=`${bs(e.kind===`glass`?`gem`:e.kind,r)}<span class="looks"></span><span class="is"></span>${a?`<span class="new">NEW</span>`:``}`,n.querySelector(`.looks`).textContent=e.appearance,n.querySelector(`.is`).textContent=e.is,i.append(n)}let o=mc(e);i.append(kc(`MONSTERS`)),o.length===0&&i.append(Ac(`No monsters met yet.`,`note`));for(let e of o){let n=document.createElement(`div`);n.className=`monster`;let a=t.has(`met:${e.kind}`)||t.has(`killed:${e.kind}`),o=document.createElement(`div`);o.className=`name`,o.innerHTML=`<span class="badge" style="color:${Xo(e.kind)}"></span><b></b><span class="where"></span>${a?`<span class="new">NEW</span>`:``}`;let s=o.querySelector(`.badge`);r?s.innerHTML=Ss(e.kind):s.textContent=e.letter,o.querySelector(`b`).textContent=e.name,o.querySelector(`.where`).textContent=`First met on level ${e.metOn}. ${e.kills>0?`Killed ${e.kills}.`:`Not yet beaten.`}`,n.append(o);for(let t of e.lore)n.append(Ac(t));e.hurt>0&&n.append(Ac(`It has hurt you for ${e.hurt} this run.`)),e.kills===0&&n.append(Ac(`Kill one to learn how it fights.`,`note`)),i.append(n)}i.append(kc(`HALOS`));let s=Qa.filter(e=>n.has(e.id));s.length===0&&i.append(Ac(`A coloured ring round a monster means it has a condition. Look at one to learn what its colour means.`,`note`));for(let e of s){let t=document.createElement(`div`);t.className=`entry`,t.innerHTML=`<span class="halo" style="--halo:${e.colour}"></span><span class="looks"></span><span class="is"></span>`,t.querySelector(`.looks`).textContent=e.colourName,t.querySelector(`.is`).textContent=e.meaning,i.append(t)}return{body:i,sub:`WHAT YOU HAVE LEARNED`}}function Nc(e,t){let n=document.createElement(`div`),r=document.createElement(`div`);r.className=`buttons`,r.append(Y(`Save run log`,t));let i=document.createElement(`ol`);i.className=`history`;for(let t of e){let e=document.createElement(`li`);e.className=t.tone,e.textContent=t.text,i.append(e)}return n.append(r,i),{body:n,sub:`${e.length} THIS RUN`}}function Pc(e){let t=e.level,n=e.prospector.pos;if(t.itemsAt(n).length>0)return{kind:`pickUp`,icon:`pickUp`,label:`Pick up`};let r=t.square(n);if(r===`stairsDown`)return{kind:`descend`,icon:`stairsDown`,label:`Go down the stairs`};if(r===`stairsUp`&&e.depth>1)return{kind:`climb`,icon:`stairsUp`,label:`Go up the stairs`};for(let e of h){let r=g(n,m[e]);if(t.square(r)===`obelisk`){if(t.seen.has(b(r))&&t.obelisks.get(b(r))?.read===!1)return{kind:`readObelisk`,icon:`obelisk`,label:`Read the obelisk`};break}}let i=e.prospector.bag.some(e=>e.kind===`weapon`&&M(e.type).digs);for(let e of h){let r=g(n,m[e]),a=t.doorState(r);if(a===`open`&&!t.brokenDoors.has(b(r))&&!t.monsterAt(r)&&t.itemsAt(r).length===0&&t.square(n)!==`door`)return{kind:`close`,icon:`doorClose`,label:`Close the door`,direction:e};if(a===`closed`&&i)return{kind:`jam`,icon:`doorJam`,label:`Jam the door with the pick`,direction:e}}return{kind:`search`,icon:`search`,label:`Search`}}function Fc(e){switch(e.kind){case`descend`:return{kind:`descend`};case`climb`:return{kind:`climb`};case`readObelisk`:return{kind:`readObelisk`};case`close`:return{kind:`close`,direction:e.direction};case`jam`:return{kind:`jam`,direction:e.direction};case`search`:return{kind:`wait`};case`pickUp`:return null}}var Ic=()=>Promise.reject(Error(`Prospector Classic has no 3D view`));function Lc(e){let t=document.createElement(`div`);t.className=`text`;for(let n of e){let e=document.createElement(`p`);e.textContent=n,t.append(e)}return t}var Rc=[`Go down through the dungeon. Gather gems on the way. The Amulet of Yoblled waits on the deepest level: bring it back up to win.`,`Tap a square next to you to step there, or to attack what is there. Tap a square further off to walk to it by the way you know. A walk stops when a monster comes into view.`,`The middle key of the pad does what suits your square, and its picture shows what: pick up, take the stairs, read an obelisk next to you, or search. Tapping yourself does the same. Hold it, or hold a finger on any square, or right-click it, for more choices: look, walk, throw or zap.`,`Autopickup picks up what lies where you stop, after a step, a walk or a run, as part of the step and at no cost in time, but not what you dropped yourself. Things you throw or fire are picked up again. Turn it off in Options.`,`Look moves a cursor with the pad, so you can see the whole map without touching it. The middle key looks at the square under the cursor; hold it to walk, throw or zap there. Press Look again to stop. Zoom in and out from the Game tab.`,`You start with a crude weapon in hand and the pick in your bag. Swap to the pick and walk into a wall to dig through it: you are asked first, and a second push digs. Rock far from the rooms is too hard to dig.`,`Potion, Scroll and Wand list what you carry: tap one to use it. Swap changes back to the weapon you held before, and shows it. Throw and Fire use the item they show; hold one to choose another, and it is shown from then on. Wands, throw and fire then ask for a square or a direction.`,`The Bag opens one screen with five tabs. Bag: wield, wear, put on rings and drop, and the bag stays open while you do. Character: your stats and skills, with what has improved this run in gold. Journal: what you have identified, and a manual of the monsters you have met. Messages: everything said this run. Game: a new run, the title screen, zoom, Options, high scores and this guide; Escape opens it. Tap the status strip to open Character, or the message log to open Messages. A dot on a tab marks something new.`,`The middle key searches for traps, hidden doors and hidden monsters when there is nothing else to do. Rest heals, up to three quarters of your health. A level up, and the first read of each obelisk, heal you to full. The first rest is safe; rest again soon after and you may snore and wake what is near. The Rest key shows the risk.`,`Options, on the Game tab, can show monsters as their classic letters instead of pictures.`,`Keys: arrows, the number pad, or q w e a d z x c to move; Shift with them to run. Space, s or . to search. Enter does what the middle key does. h rest. g or comma to pick up. p potion, r scroll, n wand, v swap. u use. t throw. f fire. Shift W wield or wear, Shift T take off, Shift D drop, Shift C name. i the bag. > and < the stairs. ; or l look; while looking, Enter looks and Space gives more choices. + and - zoom. Shift K character. Shift J journal. Left and right arrows change tab. Ctrl P messages. Shift N new run. Escape cancels, or opens the Game tab.`];function zc(){return Lc(Rc)}function Bc(e){e.panel(`How to play`,`TAP, HOLD, OR USE THE KEYS`,zc())}function Vc(e,t,n,r){e.panel(`Options`,`KEPT IN THIS BROWSER`,Hc(t,n,r))}function Hc(e,t,n){let r=e(),i=document.createElement(`div`);if(i.className=`options`,n!==void 0){let e=document.createElement(`div`);e.className=`row`;let t=document.createElement(`span`);t.className=`label`,t.textContent=`SEED`;let r=document.createElement(`span`);r.className=`seed num`,r.textContent=String(n);let a=Y(`copy`,()=>{navigator.clipboard?.writeText(String(n)).then(()=>a.textContent=`copied`,()=>a.textContent=`not copied`)});e.append(t,r,a),i.append(e)}let a=(e,n,r,i,a)=>{let o=document.createElement(`div`);o.className=`row`;let s=document.createElement(`span`);s.className=`label`,s.textContent=e,o.append(s);let c=n.map((e,n)=>{let o=Y(r[n],()=>{t(a(e)),c.forEach((e,t)=>e.classList.toggle(`selected`,t===n))});return o.classList.toggle(`selected`,e===i),o});return o.append(...c),o},o=[`slow`,`normal`,`fast`];return i.append(a(`WALK SPEED`,o,o,r.walkSpeed,t=>({...e(),walkSpeed:t}))),i.append(a(`AUTOPICKUP`,[!0,!1],[`on`,`off`],r.autopickup,t=>({...e(),autopickup:t}))),i.append(a(`MONSTERS`,[`pictures`,`letters`],[`pictures`,`letters`],r.monsters,t=>({...e(),monsters:t}))),typeof navigator.vibrate==`function`&&i.append(a(`VIBRATION`,[!0,!1],[`on`,`off`],r.vibrate,t=>({...e(),vibrate:t}))),i}function Uc(e,t){e.panel(`High scores`,`BEST IN THIS BROWSER`,Wc(t))}function Wc(e){let t=document.createElement(`div`);if(e.length===0)t.append(Lc([`No runs yet. Yours will be the first.`]));else{let n=document.createElement(`table`);n.className=`scores`,n.innerHTML=`<tr><th></th><th>SCORE</th><th>DEPTH</th><th>HOW IT ENDED</th><th>SEED</th></tr>`,e.forEach((e,t)=>{let r=document.createElement(`tr`);[String(t+1),e.score.toLocaleString(`en-GB`),String(e.depth),e.how===`won`?`Won: ${e.cause}`:e.cause,String(e.seed)].forEach((e,t)=>{let n=document.createElement(`td`);n.textContent=e,(t===1||t===2)&&(n.className=`num`),r.append(n)}),n.append(r)}),t.append(n)}return t}function Gc(e,t,n,r){let i=t.ending;if(!i)return;let a=document.createElement(`div`);a.className=`end`;let o=document.createElement(`div`);o.className=`cause`,o.append(Bs(i.how===`won`?`YOU GOT RICH`:Kc(i.cause)));let s=document.createElement(`div`);s.className=`where`,s.textContent=`ON DEPTH ${t.depth}, TURN ${t.turn}, SEED ${t.seed}`.toUpperCase();let c=i.score,l=t.record,u=[...l.kills.values()].reduce((e,t)=>e+t,0),d=[[`Deepest level ${c.deepest}`,c.depthPoints.toLocaleString(`en-GB`)],[`Gems`,c.gems.toLocaleString(`en-GB`)],...c.amulet>0?[[`The Amulet of Yoblled`,c.amulet.toLocaleString(`en-GB`)]]:[],[`Experience level`,String(t.prospector.level)],[`Kills`,String(u)],[`Obelisks read`,String(l.obelisksRead)],[`Skills improved`,String(l.skillsImproved)]],f=document.createElement(`table`);for(let[e,t]of d){let n=document.createElement(`tr`);n.innerHTML=`<td></td><td></td>`,n.children[0].textContent=e,n.children[1].textContent=t,f.append(n)}let p=document.createElement(`tr`);p.className=`total`,p.innerHTML=`<td>SCORE</td><td></td>`,p.children[1].textContent=c.total.toLocaleString(`en-GB`),f.append(p);let m=document.createElement(`div`);m.className=`where`,m.textContent=n>0?`NUMBER ${n} IN THE HIGH SCORES`:``;let h=document.createElement(`div`);h.className=`buttons`;let g=!1,_=e=>()=>{g=!0,e()};h.append(Y(`Play again`,_(r.again),!0),Y(`Same seed`,_(r.same)),Y(`Save run log`,r.save),Y(`Title`,_(r.title))),a.append(o,s,f,m,h),e.panel(``,``,a,e=>e.key===`Enter`&&(_(r.again)(),!0),()=>{g||r.title()}).setAttribute(`aria-label`,`The end of the run`)}function Kc(e){return e.replace(/ on level \d+$/i,``).toUpperCase().replace(/[^A-Z0-9 .,-]/g,``)}var qc=e.walkMs,Jc=10,Yc=20,Xc={scores:`prospector.stage0.scores`,options:`prospector.stage0.options`,run:`prospector.stage0.run`,past:`prospector.stage0.pastRuns`},Zc={walkSpeed:`normal`,autopickup:!0,vibrate:!0,monsters:`pictures`,map:`classic`},Qc=class{#e;#t=null;constructor(e){this.#e=e}highScores(){let e=this.#n(Xc.scores);return Array.isArray(e)?e.filter(e=>typeof e?.score==`number`):[]}addScore(e){let t=[...this.highScores(),e].sort((e,t)=>t.score-e.score).slice(0,Jc);return this.#r(Xc.scores,t),t.indexOf(e)+1}pastRuns(){let e=this.#n(Xc.past);return Array.isArray(e)?e.filter(e=>typeof e?.seed==`number`&&typeof e?.log==`string`):[]}addPastRun(e){this.#r(Xc.past,[e,...this.pastRuns()].slice(0,Yc))}options(){let e=this.#n(Xc.options);return{walkSpeed:e?.walkSpeed&&e.walkSpeed in qc?e.walkSpeed:Zc.walkSpeed,autopickup:typeof e?.autopickup==`boolean`?e.autopickup:Zc.autopickup,vibrate:typeof e?.vibrate==`boolean`?e.vibrate:Zc.vibrate,monsters:e?.monsters===`letters`||e?.monsters===`pictures`?e.monsters:Zc.monsters,map:e?.map===`3d`||e?.map===`classic`?e.map:Zc.map}}setOptions(e){this.#r(Xc.options,e)}savedRun(){let e=this.#n(Xc.run);return!e||typeof e.seed!=`number`||!Array.isArray(e.commands)||e.commands.length===0?null:e}startRun(e,t=[]){this.#t={seed:e,commands:[...t]},this.#r(Xc.run,this.#t)}addCommand(e){this.#t&&(this.#t.commands.push(e),this.#r(Xc.run,this.#t))}endRun(){this.#t=null,this.#e?.removeItem(Xc.run)}#n(e){try{let t=this.#e?.getItem(e);return t?JSON.parse(t):null}catch{return null}}#r(e,t){try{this.#e?.setItem(e,JSON.stringify(t))}catch{}}};function $c(){try{return window.localStorage}catch{return null}}function el(e){let t=e.trim();if(!/^\d{1,10}$/.test(t))return null;let n=Number(t);return n<=0xffffffff?n:null}function tl(){return Math.floor(Math.random()*1e6)}function nl(){return typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var rl=class{#e;#t;#n;#r=null;#i=`classic`;#a=!0;#o=0;constructor(e,t,n){this.#e=e,this.#t=t,this.#n=n}get canvas(){return this.#e.canvas}get#s(){return this.#r??this.#e}get tileSize(){return this.#s.tileSize}get pictures(){return this.#a}set pictures(e){this.#a=e,this.#e.pictures=e,this.#r&&(this.#r.pictures=e)}async use(e,t,n){let r=++this.#o;if(this.#i=e,e===`classic`){this.#r?.dispose?.(),this.#r=null,t();return}if(this.#r)return;let i;try{i=await this.#n()}catch{r===this.#o&&(this.#i=`classic`,n(`download`));return}if(r===this.#o&&this.#i===`3d`){try{let e=i(this.#t);e.pictures=this.#a,this.#r=e,this.#e.clear()}catch{this.#i=`classic`,n(`device`)}t()}}squareAt(e,t,n){return this.#s.squareAt(e,t,n)}pageOf(e){return this.#s.pageOf(e)}pan(e,t){this.#s.pan(e,t)}zoom(e){this.#s.zoom(e)}slide(e,t){this.#s.slide(e,t)}draw(e,t={}){this.#s.draw(e,t)}lunge(e,t,n,r,i){return this.#s.lunge?.(e,t,n,r,i)??!1}vanish(e,t,n,r){return this.#s.vanish?.(e,t,n,r)??!1}},il=e.mostRunSteps,al=e.mostWalkSteps,ol=e.look.fastStep,sl=class{session;items=new Oo;halos=new Set;noticed=new _c;#e;#t;#n;#r={kind:`normal`};#i=null;#a=null;#o=null;#s=!1;#c=0;#l=null;#u=!1;constructor(e,t,n){this.session=e,this.#e=t,this.#n=n,this.#t=new Oc(t.layer,this.noticed,()=>t.console.history,this.halos,()=>t.view.pictures,()=>this.#E(),()=>this.#n.saveLog()),e.game.turn===0&&this.noticed.startOf(e.game)}get game(){return this.session.game}get walking(){return this.#i!==null}draw(){let e=this.game,t=this.#e,n=this.#r,r=n.kind===`look`?n.cursor:null,i=r??(n.kind===`normal`?null:this.#l);t.view.draw(e,{hover:this.#l,target:i,focus:r}),t.console.update(e,this.items,this.noticed.any(e)),t.console.setHere(this.#d()),t.frame(e.ending?.score.total??e.score(!1).total,e.depth),t.foot.textContent=`TURN ${e.turn}`,t.frameEl.classList.toggle(`low`,Go(e));let a=r??this.#l;t.hoverLine.textContent=a?po(e,a).replace(/^\d+ \d+: /,``):``}#d(){let e=this.#r;return e.kind===`look`?{icon:`look`,label:`Look here`}:e.kind===`aim`?e.down?{icon:`aimDown`,label:`${e.verb} down`}:{icon:`cancel`,label:`Cancel`}:Pc(this.game)}doHere(){let e=Fc(Pc(this.game));e?this.act(e):this.pickUp()}act(e){if(this.#u)return null;e.kind!==`dig`&&(this.#o=null),this.#e.card.hide();let t=Ro(this.game);return this.#f(this.session.act(e),t)}command(e){if(this.#u)return null;this.#e.card.hide();let t=Ro(this.game);return this.#f(this.session.run(e),t)}#f(e,t){e.ok&&this.#e.store.addCommand(e.command),this.#e.console.say(e.messages),this.#t.refresh(e.messages);let n=oc(this.game,e.events,t),r=n.ways.size>0||n.fades.size>0,i=performance.now(),a=i-this.#c;this.#c=i;let o=this.#s?qc[this.#e.store.options().walkSpeed]:K.slideMs,s=r&&!nl()?Math.min(K.slideMs,o,a):0;this.#e.view.slide(s>0?n:ac,s),this.draw();let c=Wo(this.game,e.events,t),l=this.#e.store.options().vibrate;s>0?window.setTimeout(()=>this.#e.feedback.play(c,l),s):this.#e.feedback.play(c,l);let u=ic(this.game,e.events.slice(0,this.game.actionEvents),t);return u&&!this.game.ending&&this.#e.card.show(u,this.game,e=>this.openBook(`bag`,e,!0)),this.game.ending&&!this.#u&&(this.#u=!0,this.#e.store.endRun(),this.stopWalk(),this.#C({kind:`normal`}),this.#t.close(),this.#e.frameEl.classList.remove(`low`),this.#n.ended()),e}stopWalk(){this.#i!==null&&window.clearTimeout(this.#i),this.#i=null}dispose(){this.stopWalk(),this.#e.card.hide(!0),this.#e.view.slide(ac,0),this.#e.frameEl.classList.remove(`low`),this.#e.prompt.hidden=!0,this.#e.console.setActive(null)}intent(e){if(this.#u)return;let t=this.#r;if(e.kind===`cancel`){let e=t.kind!==`normal`||this.walking;this.stopWalk(),this.#C({kind:`normal`}),e||this.openBook(`game`)}else if(e.kind===`confirm`)this.pad(null,!1);else if(t.kind===`aim`&&e.kind===`move`)this.#S(e.direction);else if(t.kind===`aim`&&e.kind===`wait`&&t.down)this.#S(`down`);else{if(t.kind===`look`)switch(e.kind){case`move`:this.#h(e.direction,e.run?ol:1);return;case`wait`:this.#g(t.cursor);return;case`look`:this.#C({kind:`normal`});return}switch(t.kind!==`normal`&&this.#C({kind:`normal`}),e.kind){case`move`:e.run?this.run(e.direction):this.step(e.direction);return;case`wait`:this.act({kind:`wait`});return;case`rest`:this.act({kind:`rest`});return;case`pickUp`:this.pickUp();return;case`use`:this.#T(`Use which?`,this.game.prospector.bag.filter(e=>[`potion`,`scroll`,`wand`,`ring`].includes(e.kind)),e=>this.useItem(e.kind,e));return;case`wieldWear`:this.#T(`Wield or wear which?`,this.game.prospector.bag.filter(e=>[`weapon`,`armour`,`shield`].includes(e.kind)&&!Vi(this.game,e)),e=>this.useItem(e.kind===`weapon`?`weapon`:`armour`,e));return;case`takeOff`:{let e=this.game.prospector;this.#T(`Take off which?`,e.bag.filter(t=>t.uid===e.armour||t.uid===e.shield||e.rings.includes(t.uid)),e=>this.useItem(e.kind===`ring`?`ring`:`armour`,e));return}case`drop`:this.#T(`Drop which?`,this.game.prospector.bag.filter(e=>!Vi(this.game,e)),e=>this.act({kind:`drop`,item:e.uid}));return;case`throw`:this.bar(`throw`,!1);return;case`fire`:this.bar(`fire`,!1);return;case`potion`:case`scroll`:case`wand`:case`swap`:this.bar(e.kind,!1);return;case`guard`:case`steady`:case`attack`:case`allOut`:this.stance(e.kind);return;case`name`:{let e=this.game.prospector.bag.filter(e=>[`potion`,`scroll`,`wand`,`ring`].includes(e.kind)&&!this.game.isKnown(e));this.#T(`Name which?`,e,e=>this.openBook(`bag`,e.uid,!0));return}case`bag`:this.openBook(`bag`);return;case`down`:this.act({kind:`descend`});return;case`up`:this.act({kind:`climb`});return;case`look`:this.#m();return;case`skills`:this.openBook(`character`);return;case`journal`:this.openBook(`journal`);return;case`history`:this.openBook(`messages`);return;case`newGame`:this.#O();return;case`zoomIn`:case`zoomOut`:this.#e.view.zoom(e.kind===`zoomIn`?1.25:.8),this.draw();return}}}press(e){if(this.#u)return;let t=this.#e.view.squareAt(e.x,e.y,this.game.level);if(!t)return;this.stopWalk();let n=this.#r;if(n.kind===`aim`){let e=this.game.prospector.pos;if(_(t,e)){n.down&&this.#S(`down`);return}this.#S(Js(e,t))}else n.kind===`look`?(this.#C({kind:`normal`}),this.#_(t)):e.long?this.squareOptions(t,e):this.tap(t)}hover(e){let t=e?this.#e.view.squareAt(e.x,e.y,this.game.level):null;t===this.#l||t&&this.#l&&_(t,this.#l)||(this.#l=t,this.draw())}tap(e){let t=this.game,n=t.level,r=t.prospector.pos;if(_(e,r)){this.doHere();return}let i=ee(r,e);if(i){let t=n.seen.has(b(e))?n.square(e):`floor`;t===`obelisk`?this.act({kind:`readObelisk`}):t===`well`?this.act({kind:`drinkWell`}):this.step(i)}else this.walkTo(e)}walkTo(e){this.stopWalk();let t=this.game,n=b(e),r=t.level.monsterAt(e),i=r!==void 0&&t.sees(r);if(!t.level.seen.has(n)||!i&&!Ks(t,e)){this.#e.console.say([{text:`You know no way there.`,tone:`plain`}]);return}let a=new Set([n]),o=0,s={...t.prospector.pos},c=()=>{if(this.#u||o++>=al)return!1;let n=t.prospector.pos;if(_(n,e)||i&&y(n,e)<=1)return!1;let r=qs(t,a,void 0,!0);if(!r)return this.#e.console.say([{text:`You know no way there.`,tone:`plain`}]),!1;let s=this.session.monstersInSight();this.#s=!0;let c=this.act({kind:`move`,direction:r});return this.#s=!1,!(!c||this.session.interruption(c,s)||c.events.some(e=>e.kind===`levelledUp`)||_(t.prospector.pos,n))},l=()=>{this.#i=null,c()?this.#i=window.setTimeout(l,qc[this.#e.store.options().walkSpeed]):this.#p(s)};l()}run(e){this.stopWalk();let t=this.game,n=0,r={...t.prospector.pos},i=()=>{if(this.#u||n++>=il)return!1;let r=g(t.prospector.pos,m[e]);if(!Ks(t,r)&&n>1)return!1;let i=this.session.monstersInSight(),a=t.prospector.pos;this.#s=!0;let o=this.act({kind:`move`,direction:e});if(this.#s=!1,!o||this.session.interruption(o,i)||o.events.some(e=>e.kind===`levelledUp`))return!1;let s=t.prospector.pos;if(_(s,a))return!1;let c=t.level.square(s);return!(t.level.itemsAt(s).length>0||c!==`floor`&&c!==`corridor`)},a=()=>{this.#i=null,i()?this.#i=window.setTimeout(a,qc[this.#e.store.options().walkSpeed]):this.#p(r)};a()}step(e){let t=this.game,n={...t.prospector.pos},r=g(n,m[e]);if(z(t.prospector).def.digs&&[`rock`,`wall`,`secretDoor`].includes(t.level.square(r))&&t.level.seen.has(b(r))){if(!t.level.diggable(r)){this.#o=null,this.#e.console.say([{text:`The rock here is too hard to dig.`,tone:`plain`}]);return}if(this.#o!==b(r)){this.#o=b(r),this.#e.console.say([{text:`Dig through? Move that way again to dig.`,tone:`plain`}]);return}this.#o=null,this.act({kind:`dig`,direction:e})}else this.act({kind:`move`,direction:e}),this.#p(n)}#p(e){let t=this.game,n=t.prospector.pos;this.#u||!this.#e.store.options().autopickup||_(n,e)||t.prospector.conditions.levitating>0||t.level.itemsAt(n).some(e=>!e.dropped)&&this.act({kind:`pickUp`,auto:!0})}pickUp(){let e=this.game.level.itemsAt(this.game.prospector.pos);if(e.length<=1){this.act({kind:`pickUp`});return}let t=[{label:`Everything`,pick:()=>this.act({kind:`pickUp`})},...e.map(e=>({label:this.game.name(e).shown,icon:bs(xs(e.kind,e.type),Zo(e,this.game)),pick:()=>this.act({kind:`pickUp`,item:e.uid})}))];this.#e.layer.list(`Pick up what?`,t,this.#e.view.pageOf(this.game.prospector.pos))}squareOptions(e,t){let n=this.game,r=n.prospector.pos,i=[];if(_(e,r)){let e=n.level;e.itemsAt(r).length>0&&i.push({label:`Pick up`,pick:()=>this.pickUp()}),e.square(r)===`stairsDown`&&i.push({label:`Go down the stairs`,pick:()=>this.act({kind:`descend`})}),e.square(r)===`stairsUp`&&i.push({label:`Go up the stairs`,pick:()=>this.act({kind:`climb`})});for(let t of h){let n=g(r,m[t]);if(!e.seen.has(b(n)))continue;let a=e.square(n);a===`well`&&i.push({label:`Drink from the well`,pick:()=>this.act({kind:`drinkWell`})}),a===`obelisk`&&i.push({label:`Read the obelisk`,pick:()=>this.act({kind:`readObelisk`})})}let a=n.restRisk();i.push({label:`Rest`,note:a.word===`safe`?`Safe`:a.word===`risky`?`Risky`:`Very risky`,pick:()=>this.act({kind:`rest`})}),i.push({label:`Search`,pick:()=>this.act({kind:`wait`})});let o=this.items.shown(`wand`,n);o&&i.push({label:`Zap down`,icon:bs(`wand`,Zo(o,n)),pick:()=>this.#x(o,`wand`,`down`)}),this.#e.layer.list(`Here`,i,t);return}let a=po(n,e).replace(/^\d+ \d+: /,``)||`Unknown`;i.push({label:`Look`,pick:()=>this.#_(e)}),i.push({label:`Walk here`,pick:()=>this.walkTo(e)});let o=Js(r,e),s=n.level.square(e);o&&y(r,e)===1&&z(n.prospector).def.digs&&(s===`floor`||s===`corridor`)&&!n.level.digs.has(b(e))&&i.push({label:`Dig a pit here`,pick:()=>this.act({kind:`dig`,direction:o})});for(let[t,a]of[[`throw`,`Throw here`],[`fire`,`Fire here`],[`wand`,`Zap here`]]){let o=this.items.shown(t,n);o&&i.push({label:a,icon:bs(xs(o.kind,o.type),Zo(o,n)),note:n.name(o).shown,pick:()=>this.#x(o,t,Js(r,e))})}this.#e.layer.list(a.length>60?`${a.slice(0,57)}...`:a,i,t)}bar(e,t){if(this.#u)return;if(this.stopWalk(),So.includes(e)){this.#v(e,t);return}let n=this.#r.kind===`look`;switch(this.#C({kind:`normal`}),e){case`bag`:this.openBook(`bag`);return;case`look`:n||this.#m();return;case`rest`:this.act({kind:`rest`});return;case`swap`:{let e=No(this.game);e?this.act({kind:`wield`,item:e.uid}):this.#e.console.say([{text:`You have no other weapon to swap to. Wield a second one from the bag, and SWAP changes between them.`,tone:`plain`}]);return}}}stance(e){this.#u||(this.stopWalk(),this.#C({kind:`normal`}),this.act({kind:`stance`,to:e}))}pad(e,t){if(this.#u)return;let n=this.#r;if(e===null){if(n.kind===`look`){t?this.#g(n.cursor):this.#_(n.cursor);return}if(t){this.stopWalk(),this.#C({kind:`normal`}),this.squareOptions(this.game.prospector.pos,this.#e.view.pageOf(this.game.prospector.pos));return}if(n.kind===`aim`){n.down?this.#S(`down`):this.#C({kind:`normal`});return}this.stopWalk(),this.#C({kind:`normal`}),this.doHere()}else this.intent({kind:`move`,direction:e,run:t})}#m(){this.stopWalk(),this.#C({kind:`look`,cursor:{...this.game.prospector.pos}})}#h(e,t){let n=this.#r;if(n.kind!==`look`)return;let r=n.cursor;for(let n=0;n<t;n++){let t=g(r,m[e]);if(!this.game.level.inside(t))break;r=t}this.#C({kind:`look`,cursor:r})}#g(e){let t=this.#e.view.pageOf(e);this.#C({kind:`normal`}),this.squareOptions(e,t)}#_(e){let t=this.game.level.monsterAt(e),n=t&&this.game.sees(t)?io(t,this.halos):null;this.command(`look ${e.x} ${e.y}`),n&&this.#e.console.say([{text:n,tone:`found`}])}#v(e,t){let n=this.game,r=Eo(e,n);if(Co.includes(e)){let t=wo[e];if(r.length===0){this.#e.console.say([{text:`You have no ${e}.`,tone:`plain`}]);return}this.#T(`${t} which?`,r,t=>this.useItem(e,t),this.#w(e));return}if(t){this.#T(`${e.charAt(0).toUpperCase()}${e.slice(1)} which?`,r,t=>this.useItem(e,t),this.#w(e));return}let i=this.items.shown(e,n);if(i)this.useItem(e,i);else{let t=e===`fire`?`You have nothing to fire. Ready a sling or a bow in the bag, and carry shot, stones or arrows.`:`You have no ${e===`throw`?`thing to throw`:e}.`;this.#e.console.say([{text:t,tone:`plain`}])}}useItem(e,t){this.items.remember(e,t.uid),this.#y(ko(e,t,this.game),e)}#y(e,t){switch(e.kind){case`now`:this.#C({kind:`normal`}),this.act(e.action);return;case`aim`:this.#C({kind:`aim`,verb:e.verb,down:e.down,make:e.make,key:t});return;case`pick`:this.#b(e.title,e.choices,e.make);return}}#b(e,t,n){this.#a={title:e,hint:`Tap something you do not know yet.`,choices:new Set(t.map(e=>e.uid)),pick:e=>{this.act(n(e.uid)),this.openBook(`bag`,e.uid)},cancel:()=>this.openBook(`bag`)},this.openBook(`bag`)}#x(e,t,n){this.items.remember(t,e.uid);let r=ko(t,e,this.game);r.kind===`aim`?this.act(r.make(n)):this.#y(r,t)}#S(e){let t=this.#r;t.kind===`aim`&&(this.#C({kind:`normal`}),this.act(t.make(e)))}#C(e){this.#r=e;let t=this.#e.prompt;e.kind===`aim`?(t.textContent=`${e.verb} where? Tap a square or a direction${e.down?`, or yourself for down`:``}. Esc to cancel.`,t.hidden=!1,this.#e.console.setActive(e.key)):e.kind===`look`?(t.textContent=`Look: move with the pad. The middle key looks; hold it for more. Esc to stop.`,t.hidden=!1,this.#e.console.setActive(`look`)):(t.hidden=!0,this.#e.console.setActive(null)),this.draw()}#w(e){let t=document.querySelector(`#actions [data-key="${e}"]`);if(!t)return;let n=t.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top}}#T(e,t,n,r,i){let a=this.game;if(t.length===0){this.#e.console.say([{text:`You have nothing for that.`,tone:`plain`}]);return}let o=t.map(e=>({label:a.name(e).shown,letter:Ln(a.prospector.bag.indexOf(e)),icon:bs(xs(e.kind,e.type),Zo(e,a)),...Vi(a,e)?{note:`in use`}:{},pick:()=>n(e)}));this.#e.layer.list(e,o,r,i)}openBook(e,t,n=!1){if(this.#u)return;this.stopWalk();let r=this.#a;this.#a=null,this.#t.show(e,this.game,{use:(e,t)=>{if(t.special===`drop`)this.act({kind:`drop`,item:e.uid});else if(t.key){let n=ko(t.key,e,this.game);n.kind===`pick`?(this.items.remember(t.key,e.uid),this.#b(n.title,n.choices,n.make)):this.useItem(t.key,e)}else t.action&&this.act(t.action)},name:(e,t)=>this.act({kind:`call`,item:e.uid,name:t}),...r?{picking:r}:{}},t,n),this.draw()}#E(){let e=document.createElement(`div`);e.className=`game-page`;let t=(...e)=>{let t=document.createElement(`div`);return t.className=`buttons`,t.append(...e),t};return e.append(kc(`RUN`),t(Y(`New run`,()=>this.#O()),Y(`Title screen`,()=>this.#n.title()),Y(`Save run log`,()=>this.#n.saveLog())),kc(`VIEW`),t(Y(`Zoom in`,()=>this.intent({kind:`zoomIn`})),Y(`Zoom out`,()=>this.intent({kind:`zoomOut`}))),kc(`OPTIONS`),Hc(()=>this.#e.store.options(),this.#e.setOptions,this.game.seed),kc(`HIGH SCORES`),Wc(this.#e.store.highScores()),kc(`PAST RUNS`),this.#D(),kc(`HOW TO PLAY`),zc()),{body:e,sub:`SEED ${this.game.seed}`}}#D(){let e=document.createElement(`div`);e.className=`past-runs`;let t=this.#e.store.pastRuns();t.length===0&&e.append(Object.assign(document.createElement(`p`),{textContent:`No runs have ended yet in this browser.`}));for(let n of t){let t=document.createElement(`details`),r=document.createElement(`summary`);r.textContent=`${n.date}: ${n.cause}. Level ${n.level}, turn ${n.turn}, score ${n.score.toLocaleString(`en-GB`)}, seed ${n.seed}.`,t.append(r);let i=document.createElement(`ol`);i.className=`history`;for(let e of n.messages){let t=document.createElement(`li`);t.className=e.tone,t.textContent=e.text,i.append(t)}t.append(i,Y(`Save run log`,()=>Ns(n.log,n.seed))),e.append(t)}return e}#O(){this.#e.layer.list(`Start a new run? This one ends.`,[{label:`Yes, start again`,pick:()=>this.#n.newRun()},{label:`No, keep playing`,pick:()=>{}}])}};function cl(e,t,n,r,i){e.save(),e.translate(n,r),e.scale(i/24,i/24),e.lineCap=`round`,e.lineJoin=`round`;for(let n of t){let t=ul(n.d);n.w===void 0?e.fill(t,n.even?`evenodd`:`nonzero`):(e.lineWidth=n.w,e.stroke(t))}e.restore()}var ll=new Map;function ul(e){let t=ll.get(e);return t||(t=new Path2D(e),ll.set(e,t)),t}var X=q.squares,dl=e.view.mostTiles,fl=e.view.fewestPx,pl=e.view.mostPx,ml=e.view.mostZoomedOut,hl=e.view.mostZoomedIn,gl=e.view.smallestPx,_l=e.view.largestPx,vl=class{canvas;pictures=!0;#e;#t=24;#n={x:0,y:0};#r={x:0,y:0};#i=0;#a=0;#o=1;#s={x:0,y:0};#c=null;#l=ac;#u=0;#d=0;#f=null;#p=null;#m=0;constructor(e){this.canvas=e;let t=e.getContext(`2d`);if(!t)throw Error(`This browser cannot draw the map`);this.#e=t}get tileSize(){return this.#t}clear(){cancelAnimationFrame(this.#m),this.#l=ac,this.#p=null,this.#v(),this.#e.clearRect(0,0,this.#i,this.#a)}squareAt(e,t,n){let r=this.canvas.getBoundingClientRect(),i=Math.floor((e-r.left)/this.#t+this.#n.x),a=Math.floor((t-r.top)/this.#t+this.#n.y);return n.inside({x:i,y:a})?{x:i,y:a}:null}pageOf(e){let t=this.canvas.getBoundingClientRect();return{x:t.left+(e.x-this.#r.x+.5)*this.#t,y:t.top+(e.y-this.#r.y+.5)*this.#t}}pan(e,t){this.#s={x:this.#s.x-e/this.#t,y:this.#s.y-t/this.#t}}zoom(e){this.#o=Math.max(ml,Math.min(hl,this.#o*e))}slide(e,t){this.#l=e,this.#d=t,this.#u=performance.now(),this.#f={...this.#n}}#h(){if(this.#l===ac||this.#d<=0)return 1;let e=Math.min(1,(performance.now()-this.#u)/this.#d);return 1-(1-e)*(1-e)}#g(e){return this.#l.ways.has(e)||this.#l.fades.has(e)}draw(e,t={}){this.#p={game:e,marks:t};let n=this.#h();n>=1&&(this.#l=ac),this.#v();let r=this.#e,i=e.level,a=this.#t,o=this.#i/a,s=this.#a/a,c=e.prospector.pos;t.focus?this.#s={x:xl(this.#n.x,t.focus.x,o)-yl(c.x,o,i.width),y:xl(this.#n.y,t.focus.y,s)-yl(c.y,s,i.height)}:this.#c&&this.#c.x===c.x&&this.#c.y===c.y||(this.#s={x:0,y:0}),this.#c={...c};let l=(e,t,n,r)=>Math.max(-t/2,Math.min(n-t/2,e+r)),u={x:l(yl(c.x,o,i.width),o,i.width,this.#s.x),y:l(yl(c.y,s,i.height),s,i.height,this.#s.y)};this.#r=u;let d=this.#f;this.#n=n<1&&d&&!this.#l.viewJumps?{x:d.x+(u.x-d.x)*n,y:d.y+(u.y-d.y)*n}:u,r.fillStyle=X.rock,r.fillRect(0,0,this.#i,this.#a);let f=Math.floor(this.#n.x),p=Math.floor(this.#n.y);for(let t=p;t<=p+s+1;t++)for(let n=f;n<=f+o+1;n++)i.inside({x:n,y:t})&&this.#b(e,{x:n,y:t});let m=this.#l.ways.get(`prospector`);this.#M(m?sc(m,n):c),this.#_(e,n),t.hover&&this.#N(t.hover,q.marks.hover,1.5),t.target&&this.#N(t.target,q.marks.target,2.5),cancelAnimationFrame(this.#m),n<1&&(this.#m=requestAnimationFrame(()=>{let e=this.#p;e&&this.draw(e.game,e.marks)}))}#_(e,t){let n=this.#e,r=(t,r,i)=>{if(!(i<=0)){if(n.save(),n.globalAlpha=Math.min(1,i),t===`prospector`)this.#j(r,`prospector`,`@`,q.prospector,!0);else{let n=e.level.monsters.find(e=>e.id===t);if(n?.alive){let t=e.prospector.conditions.hallucinating>0?null:no(n);t&&this.#x(r,t.colour),this.#j(r,n.kind,n.def.letter,Xo(n.kind),!1),n.lore&&this.#w(r,n.health/n.maxHealth)}}n.restore()}};for(let[e,n]of this.#l.ways)r(e,sc(n,t),this.#l.leaving.has(e)?1-t:1);for(let[e,n]of this.#l.fades)t<.5?r(e,n.from,1-t*2):this.#l.leaving.has(e)||r(e,n.to,t*2-1)}#v(){let e=this.canvas.getBoundingClientRect(),t=window.devicePixelRatio||1,n=Math.max(1,Math.round(e.width)),r=Math.max(1,Math.round(e.height));(this.canvas.width!==Math.round(n*t)||this.canvas.height!==Math.round(r*t))&&(this.canvas.width=Math.round(n*t),this.canvas.height=Math.round(r*t)),this.#i=n,this.#a=r,this.#e.setTransform(t,0,0,t,0,0);let i=Math.max(fl,Math.min(pl,Math.floor(Math.min(n,r*1.6)/dl)));this.#t=Math.max(gl,Math.min(_l,Math.round(i*this.#o)))}#y(e){return{x:(e.x-this.#n.x)*this.#t,y:(e.y-this.#n.y)*this.#t}}#b(e,t){let n=e.level,r=b(t),i=e.visible.has(r),a=n.seen.has(r),o=t.x===e.prospector.pos.x&&t.y===e.prospector.pos.y,s=e=>i?e:es(e);if((a||i)&&(this.#T(n,t,n.square(t),s,e),(n.traps.get(r)?.found||(n.digs.get(r)??0)>0)&&!o&&this.#E(t,s(X.trap)),i&&n.webs.has(r)&&this.#D(t,s(X.web)),n.oil.has(r)&&this.#S(t,s(q.marks.oil)),i&&n.fire.has(r)&&this.#C(t),i&&!o)){let r=n.itemsAt(t),i=r[r.length-1];i&&this.#k(t,i,Zo(i,e))}if(n.detectedStones.has(r)&&!(i&&n.itemsAt(t).length>0)&&this.#O(t,es(q.marks.detectedStone)),o){if(!this.#g(`prospector`)){let n=no(e.prospector);n&&this.#x(t,n.colour),this.#j(t,`prospector`,`@`,q.prospector,!0)}return}let c=n.monsterAt(t);if(c&&!this.#g(c.id)&&(i||e.monstersDetected)&&e.sees(c)){let n=e.prospector.conditions.hallucinating>0?null:no(c);c.windingUp?this.#x(t,q.marks.windUp):n&&this.#x(t,n.colour),this.#j(t,c.kind,c.def.letter,Xo(c.kind),!1),c.lore&&this.#w(t,c.health/c.maxHealth)}}#x(e,t){let n=this.#e,r=this.#t,{x:i,y:a}=this.#y(e),o=Math.max(2.5,r*.14);n.save(),n.beginPath(),n.roundRect(i+r*.02,a+r*.02,r*.96,r*.96,r*.3),n.strokeStyle=q.marks.itemHalo,n.lineWidth=o+2,n.stroke(),n.shadowColor=t,n.shadowBlur=r*.5,n.strokeStyle=t,n.lineWidth=o,n.stroke(),n.restore()}#S(e,t){let n=this.#e,r=this.#t,{x:i,y:a}=this.#y(e);n.save(),n.globalAlpha=.55,n.fillStyle=t,n.beginPath(),n.ellipse(i+r*.5,a+r*.55,r*.44,r*.36,0,0,Math.PI*2),n.fill(),n.restore()}#C(e){let t=this.#e,n=this.#t,{x:r,y:i}=this.#y(e);t.save(),t.shadowColor=q.marks.fire,t.shadowBlur=n*.4;for(let[e,a]of[[q.marks.fire,1],[q.marks.fireCore,.55]])t.fillStyle=e,t.beginPath(),t.moveTo(r+n*.5,i+n*(.5-.42*a)),t.quadraticCurveTo(r+n*(.5+.38*a),i+n*.55,r+n*.5,i+n*(.5+.38*a)),t.quadraticCurveTo(r+n*(.5-.38*a),i+n*.55,r+n*.5,i+n*(.5-.42*a)),t.fill();t.restore()}#w(e,t){let n=this.#e,r=this.#t,{x:i,y:a}=this.#y(e),o=Za.colours,s=Math.max(2,r*.1),c=r*.72,l=i+(r-c)/2,u=a+r-s-1;n.fillStyle=o.healthBarBack,n.fillRect(l,u,c,s),n.fillStyle=t<Za.lowHealth?o.healthBarLow:o.healthBar,n.fillRect(l,u,c*Math.max(0,Math.min(1,t)),s)}#T(e,t,n,r,i){let a=this.#e,o=this.#t,{x:s,y:c}=this.#y(t),l=e.room(t)>=0&&e.lit(t)?X.litFloor:n===`corridor`?X.passage:X.darkFloor,u=(e,t=!0)=>{a.fillStyle=r(e),a.fillRect(s,c,o,o),t&&(a.strokeStyle=r(ts(e,-.18)),a.lineWidth=1,a.strokeRect(s+.5,c+.5,o-1,o-1))},d=()=>{u(X.passage,!1);let i=n===`ironDoor`?X.portcullis:X.door;a.fillStyle=r(i),a.fillRect(s+o*.12,c+o*.08,o*.76,o*.84),a.strokeStyle=r(n===`ironDoor`?ts(i,.3):X.doorEdge),a.lineWidth=Math.max(1,o*.06),a.strokeRect(s+o*.12,c+o*.08,o*.76,o*.84),a.beginPath(),a.moveTo(s+o*.5,c+o*.1),a.lineTo(s+o*.5,c+o*.9),a.stroke(),n===`door`&&e.doorState(t)===`jammed`&&(a.fillStyle=r(X.doorEdge),a.beginPath(),a.moveTo(s+o*.3,c+o*.72),a.lineTo(s+o*.72,c+o*.92),a.lineTo(s+o*.3,c+o*.92),a.closePath(),a.fill())};switch(n){case`rock`:return;case`wall`:case`secretDoor`:u(X.wall,!1),a.fillStyle=r(X.wallEdge),a.fillRect(s,c,o,Math.max(2,o*.18));return;case`lever`:u(X.wall,!1),a.strokeStyle=r(X.lever),a.lineWidth=Math.max(2,o*.1),a.beginPath(),a.moveTo(s+o*.35,c+o*.75),a.lineTo(s+o*.62,c+o*.3),a.stroke();return;case`floor`:case`corridor`:u(l);return;case`door`:if(e.doorState(t)===`open`){u(X.passage,!1),a.fillStyle=r(e.brokenDoors.has(b(t))?ts(X.door,-.35):X.door),a.fillRect(s+o*.06,c+o*.08,o*.16,o*.84),a.strokeStyle=r(X.doorEdge),a.lineWidth=Math.max(1,o*.05),a.strokeRect(s+o*.06,c+o*.08,o*.16,o*.84);return}d();return;case`ironDoor`:d();return;case`stairsUp`:case`stairsDown`:{a.fillStyle=X.stairs,a.fillRect(s,c,o,o),a.strokeStyle=ts(X.stairs,-.18),a.lineWidth=1,a.strokeRect(s+.5,c+.5,o-1,o-1),a.strokeStyle=X.stairsMark,a.lineWidth=Math.max(2,o*.12),a.lineJoin=`round`,a.beginPath();let e=n===`stairsUp`;a.moveTo(s+o*.28,c+o*(e?.62:.4)),a.lineTo(s+o*.5,c+o*(e?.38:.64)),a.lineTo(s+o*.72,c+o*(e?.62:.4)),a.stroke();return}case`chasm`:a.fillStyle=X.chasm,a.fillRect(s,c,o,o),a.strokeStyle=r(X.chasmRim),a.lineWidth=Math.max(1,o*.08),a.strokeRect(s+o*.08,c+o*.08,o*.84,o*.84);return;case`portcullis`:{u(l);let n=e.gates.get(b(t))?.open??!1;a.strokeStyle=r(X.portcullis),a.globalAlpha=n?.35:1,a.lineWidth=Math.max(1.5,o*.08);for(let e=1;e<=4;e++)a.beginPath(),a.moveTo(s+o*e/5,c+1),a.lineTo(s+o*e/5,c+o-1),a.stroke();a.beginPath(),a.moveTo(s+1,c+o*.5),a.lineTo(s+o-1,c+o*.5),a.stroke(),a.globalAlpha=1;return}case`obelisk`:{u(l);let n=e.obelisks.get(b(t))?.read??!1,i=o*.4,d=o*.9,f=s+(o-i)/2,p=c+(o-d)/2,m=r(n?X.obeliskRead:X.obeliskRim);a.save(),a.shadowColor=m,a.shadowBlur=n?0:o*.5,a.fillStyle=r(n?X.obeliskRead:X.obelisk),a.fillRect(f,p,i,d),a.restore(),a.strokeStyle=m,a.lineWidth=Math.max(1,o*.05),a.strokeRect(f+.5,p+.5,i-1,d-1);return}case`well`:{u(l);let n=(e.wells.get(b(t))?.drinks??0)<=0,i=s+o/2,d=c+o/2,f=Math.max(1,o*.05);a.beginPath(),a.arc(i,d,o*.44,0,Math.PI*2),a.fillStyle=r(ts(X.wall,.35)),a.fill(),a.strokeStyle=r(ts(X.wall,-.55)),a.lineWidth=f,a.stroke(),a.beginPath();for(let e=0;e<8;e++){let t=e*Math.PI/4+Math.PI/8;a.moveTo(i+Math.cos(t)*o*.3,d+Math.sin(t)*o*.3),a.lineTo(i+Math.cos(t)*o*.44,d+Math.sin(t)*o*.44)}a.stroke(),a.beginPath(),a.arc(i,d,o*.29,0,Math.PI*2),a.fillStyle=r(`#0b0716`),a.fill(),a.stroke(),n||(a.beginPath(),a.arc(i,d+o*.02,o*.22,0,Math.PI*2),a.fillStyle=r(X.well),a.fill(),a.beginPath(),a.arc(i-o*.06,d-o*.05,o*.08,Math.PI*1.05,Math.PI*1.6),a.strokeStyle=r(ts(X.well,.7)),a.lineWidth=Math.max(1,o*.045),a.stroke());return}case`portal`:u(l),a.strokeStyle=r(X.portal),a.lineWidth=Math.max(2,o*.1),a.globalAlpha=i.amuletTaken?1:.5,a.beginPath(),a.arc(s+o/2,c+o/2,o*.32,0,Math.PI*2),a.stroke(),a.globalAlpha=1;return;case`altar`:u(l),a.fillStyle=r(X.altar),a.fillRect(s+o*.15,c+o*.3,o*.7,o*.4);return;case`scenery`:u(l),a.fillStyle=r(X.scenery),a.fillRect(s+o*.2,c+o*.2,o*.6,o*.6);return}}#E(e,t){let n=this.#e,r=this.#t,{x:i,y:a}=this.#y(e);n.strokeStyle=t,n.lineWidth=Math.max(1.5,r*.09),n.lineJoin=`round`,n.beginPath(),n.moveTo(i+r*.5,a+r*.24),n.lineTo(i+r*.78,a+r*.74),n.lineTo(i+r*.22,a+r*.74),n.closePath(),n.stroke()}#D(e,t){let n=this.#e,r=this.#t,{x:i,y:a}=this.#y(e);n.strokeStyle=t,n.lineWidth=1,n.beginPath(),n.moveTo(i+2,a+2),n.lineTo(i+r-2,a+r-2),n.moveTo(i+r-2,a+2),n.lineTo(i+2,a+r-2),n.moveTo(i+r/2,a+1),n.lineTo(i+r/2,a+r-1),n.stroke()}#O(e,t){let n=this.#e,r=this.#t,{x:i,y:a}=this.#y(e);n.fillStyle=t,n.beginPath(),n.moveTo(i+r*.5,a+r*.24),n.lineTo(i+r*.74,a+r*.46),n.lineTo(i+r*.5,a+r*.78),n.lineTo(i+r*.26,a+r*.46),n.closePath(),n.fill(),n.strokeStyle=ts(t,-.5),n.lineWidth=1,n.stroke()}#k(e,t,n){let r=this.#e;r.save(),r.shadowColor=q.marks.itemHalo,r.shadowBlur=Math.max(3,this.#t*q.marks.itemHaloSize),this.#A(e,t,n),this.#A(e,t,n),r.restore()}#A(e,t,n){let r=this.#e,i=this.#t,{x:a,y:o}=this.#y(e);switch(r.fillStyle=n,r.strokeStyle=n,r.lineWidth=Math.max(1.5,i*.08),r.lineCap=`round`,t.kind){case`potion`:r.fillRect(a+i*.44,o+i*.22,i*.12,i*.16),r.beginPath(),r.roundRect(a+i*.32,o+i*.36,i*.36,i*.42,i*.1),r.fill();return;case`scroll`:r.fillRect(a+i*.26,o+i*.32,i*.48,i*.36),r.fillStyle=ts(n,-.4),r.fillRect(a+i*.32,o+i*.42,i*.36,i*.05),r.fillRect(a+i*.32,o+i*.53,i*.28,i*.05);return;case`wand`:r.beginPath(),r.moveTo(a+i*.28,o+i*.74),r.lineTo(a+i*.72,o+i*.26),r.stroke();return;case`ring`:r.beginPath(),r.arc(a+i/2,o+i/2,i*.2,0,Math.PI*2),r.stroke();return;case`gem`:case`glass`:this.#O(e,n);return;case`rock`:case`touchstone`:r.beginPath(),r.ellipse(a+i/2,o+i*.56,i*.2,i*.14,0,0,Math.PI*2),r.fill();return;case`weapon`:case`ammo`:case`armour`:case`shield`:{let e=ns[rs(t.kind,t.type)??``]??[],n=i*.78;cl(r,e,a+(i-n)/2,o+(i-n)/2,n);return}case`amulet`:r.beginPath(),r.arc(a+i/2,o+i*.42,i*.16,Math.PI*.1,Math.PI*.9,!0),r.stroke(),r.beginPath(),r.arc(a+i/2,o+i*.62,i*.12,0,Math.PI*2),r.fill();return}}#j(e,t,n,r,i){let a=this.#e,o=this.#t,{x:s,y:c}=this.#y(e);if(a.fillStyle=i?q.marks.prospectorBadge:q.marks.badge,a.strokeStyle=r,a.lineWidth=Math.max(1.5,o*.08),a.beginPath(),a.roundRect(s+o*.1,c+o*.1,o*.8,o*.8,o*.26),a.fill(),a.stroke(),a.fillStyle=r,this.pictures){let e=o*.76;cl(a,vs(t),s+(o-e)/2,c+(o-e)/2,e)}else a.font=`700 ${Math.round(o*.64)}px 'Chakra Petch', 'Arial Narrow', sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(n,s+o/2,c+o/2+o*.03)}#M(e){let t=this.#e,n=this.#t,r=this.#y(e),i=r.x+n/2,a=r.y+n/2,o=t.createRadialGradient(i,a,n*.5,i,a,n*4);o.addColorStop(0,q.marks.lanternGlow),o.addColorStop(1,q.marks.lanternEdge),t.fillStyle=o,t.fillRect(i-n*4,a-n*4,n*8,n*8)}#N(e,t,n){let r=this.#e,i=this.#t,{x:a,y:o}=this.#y(e);r.strokeStyle=t,r.lineWidth=n,r.strokeRect(a+1,o+1,i-2,i-2)}};function yl(e,t,n){return n<=t?(n-t)/2:Math.max(0,Math.min(n-t,e+.5-t/2))}var bl=e.look.edgeMargin;function xl(e,t,n){let r=Math.min(bl,Math.max(0,(n-1)/2));return t<e+r?t-r:t+1>e+n-r?t+1-n+r:e}var Sl=`player`;function Z(e){let t=document.querySelector(e);if(!t)throw Error(`The page is missing ${e}`);return t}var Cl=Z(`#game`),wl=Z(`#map`),Tl=Z(`#start`),El=Z(`#map-foot`),Dl=Z(`#score`),Ol=Z(`#depth`),Q=new Qc($c()),kl=new u(wl),Al=new Vs(Z(`#layer`),kl),jl=new rl(new vl(wl),Z(`#frame-inner`),Ic),$=null;function Ml(e){Q.setOptions(e),Nl(e)}function Nl(e){jl.pictures=e.monsters===`pictures`,jl.use(`classic`,Pl,e=>{e===`device`&&Q.setOptions({...Q.options(),map:`classic`});let t=e===`device`?`The 3D view cannot start on this device, so the classic view stays.`:`The 3D view could not be downloaded, so the classic view stays. Check the connection and choose 3D again in Options.`;Ll.say([{text:t,tone:`plain`}])}),Pl()}function Pl(){$?$.draw():Vl.draw()}var Fl=new Ws(Z(`#floats`),jl,Z(`#status`),Z(`#frame`)),Il=new Us(Z(`#card`)),Ll=new ks({status:Z(`#status`),stances:Z(`#stances`),conditions:Z(`#conditions`),log:Z(`#log`),messages:Z(`#messages`),actions:Z(`#actions`),pad:Z(`#pad`)},kl),Rl=``;function zl(e,t){let n=`${e}:${t}`;n!==Rl&&(Rl=n,Dl.replaceChildren(Bs(String(e).padStart(6,`0`))),Ol.replaceChildren(Bs(`DEPTH ${String(t).padStart(2,`0`)}`)))}var Bl=null,Vl=new Lo({view:jl,console:Ll,frame:zl,foot:El,label:e=>Bl&&(Bl.textContent=e)}),Hl=null;function Ul(){$?.dispose(),$=null,Al.close(),Cl.dataset.screen=`start`,Tl.hidden=!1,Tl.replaceChildren();let e=document.createElement(`div`);e.className=`title`,e.append(Bs(`PROSPECTOR`));let t=document.createElement(`div`);t.className=`tagline`,t.textContent=`GATHER GEMS. FETCH THE AMULET OF YOBLLED. GET RICH.`;let n=document.createElement(`div`);n.className=`high`;let r=Q.highScores()[0]?.score??0;n.append(Bs(`HIGH ${String(r).padStart(6,`0`)}`));let i=document.createElement(`div`);i.className=`replay`,i.innerHTML=`<span class="tag">REPLAY</span><span class="what"></span>`,Bl=i.querySelector(`.what`);let a=document.createElement(`nav`);a.className=`menu`,a.setAttribute(`aria-label`,`Start menu`);let o=Q.savedRun(),s=[];o&&s.push(Y(`Carry on`,()=>Kl(),!0)),s.push(Y(`New run`,()=>Gl(Hl??tl()),!o));let l=Y(Hl===null?`Seed - random`:`Seed - ${Hl}`,()=>d());s.push(l),s.push(Y(`How to play`,()=>Bc(Al))),s.push(Y(`Options`,()=>Vc(Al,()=>Q.options(),Ml))),s.push(Y(`High scores`,()=>Uc(Al,Q.highScores()))),a.append(...s);let u=document.createElement(`div`);u.className=`hint`,u.textContent=`CLICK OR TAP A KEY, OR ARROWS AND ENTER`,a.append(u);function d(){let e=document.createElement(`input`);e.type=`text`,e.inputMode=`numeric`,e.placeholder=`Seed, then Enter`,e.setAttribute(`aria-label`,`Seed`),e.addEventListener(`keydown`,t=>{if(t.stopPropagation(),t.key===`Enter`){if(t.preventDefault(),Hl=e.value.trim()===``?null:el(e.value),e.value.trim()!==``&&Hl===null){e.value=``,e.placeholder=`A whole number, please`;return}Ul()}else t.key===`Escape`&&Ul()}),l.replaceWith(e),e.focus()}let f=0,p=e=>{f=(e+s.length)%s.length,s.forEach((e,t)=>e.classList.toggle(`selected`,t===f)),(Tl.contains(document.activeElement)||document.activeElement===document.body)&&s[f].focus({preventScroll:!0})};kl.capture=e=>e.key===`ArrowDown`||e.key===`ArrowUp`?(p(f+(e.key===`ArrowDown`?1:-1)),`used`):e.key===`Enter`||e.key===` `?(s[f].click(),`used`):c(e)?`browser`:`used`,Tl.append(e,t,n,a,i),p(0),Vl.start()}function Wl(t,n){Vl.stop(),Al.close(),kl.capture=null,Tl.hidden=!0,Cl.dataset.screen=`play`,Ll.clear(),$?.dispose(),$=new sl(t,{view:jl,console:Ll,layer:Al,store:Q,setOptions:Ml,prompt:Z(`#prompt`),hoverLine:Z(`#hover-line`),foot:El,frame:zl,feedback:Fl,card:Il,frameEl:Z(`#frame`)},{ended:()=>window.setTimeout(ql,e.endPauseMs),newRun:()=>Gl(tl()),title:()=>Ul(),saveLog:()=>Jl()}),Ll.say([{text:n,tone:`plain`}]),$.draw()}function Gl(e){Q.startRun(e),Wl(new bo(e,Sl),`Seed ${e}. You stand at the top of the dungeon. Tap a square to walk. Help and Options are on the Game tab of the bag, or press Escape.`)}function Kl(){let e=Q.savedRun();if(!e)return;let t=new bo(e.seed,Sl),n=[];for(let r of e.commands){if(t.game.ending)break;t.run(r).ok&&n.push(r)}t.game.ending?(Q.endRun(),Wl(t,`Your run on seed ${e.seed} is over.`),ql()):(Q.startRun(e.seed,n),Wl(t,`Your run on seed ${e.seed} carries on from where you left it.`),$?.noticed.look(`character`,t.game),$?.noticed.look(`journal`,t.game),$?.draw())}function ql(){let e=$;if(!e||!e.game.ending)return;let t=e.game;Q.endRun();let n=Q.addScore({score:t.ending.score.total,depth:t.prospector.deepest,how:t.ending.how,cause:t.ending.cause,seed:t.seed,turn:t.turn,date:new Date().toISOString().slice(0,10)});Q.addPastRun({date:new Date().toISOString().slice(0,16).replace(`T`,` `),seed:t.seed,how:t.ending.how,cause:t.ending.cause,depth:t.depth,turn:t.turn,level:t.prospector.level,score:t.ending.score.total,messages:Ll.history.slice(-30).map(e=>({text:js(e.text),tone:e.tone})),log:yo(e.session.toLog())}),Cl.dataset.screen=`end`,Gc(Al,t,n,{again:()=>Gl(tl()),same:()=>Gl(t.seed),title:()=>Ul(),save:()=>Jl()})}function Jl(){$&&Ns(yo($.session.toLog()),$.session.seed)}kl.intent.connect(e=>{Cl.dataset.screen===`play`&&$&&$.intent(e)}),kl.pressed.connect(e=>{Cl.dataset.screen===`play`&&$&&$.press(e)}),kl.hovered.connect(e=>{Cl.dataset.screen===`play`&&$&&$.hover(e)}),kl.button.connect(e=>{let t=Os(e.button);t&&Cl.dataset.screen===`play`&&$&&(t.kind===`bar`?$.bar(t.key,e.long):t.kind===`pad`?$.pad(t.direction,e.long):t.kind===`status`?$.openBook(`character`):t.kind===`stance`?$.stance(t.stance):$.intent({kind:`history`}))}),kl.panned.connect(({dx:e,dy:t})=>{jl.pan(e,t),$?$.draw():Vl.draw()}),kl.zoomed.connect(e=>{jl.zoom(e),$?$.draw():Vl.draw()}),kl.interrupted.connect(()=>$?.stopWalk()),window.addEventListener(`resize`,()=>{$?$.draw():Vl.draw()});var Yl=el(new URLSearchParams(window.location.search).get(`seed`)??``);document.fonts.ready.then(()=>{Rl=``,$?$.draw():Vl.draw()}),Nl(Q.options()),Yl===null?Ul():Gl(Yl),window.stage0={get screen(){return Cl.dataset.screen??``},get session(){return $?.session??null},get attract(){return Vl.session},pageOf:(e,t)=>jl.pageOf({x:e,y:t}),newRun:Gl,command:e=>$?.command(e)?.ok??!1};