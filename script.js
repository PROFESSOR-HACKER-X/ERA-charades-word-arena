const $=id=>document.getElementById(id);
const WORDS={
 animals:['Elephant','Penguin','Kangaroo','Octopus','Giraffe','Crocodile','Butterfly','Monkey','Owl','Snake','Horse','Frog','Shark','Panda','Spider','Chicken'],
 jobs:['Firefighter','Chef','Doctor','Pilot','Teacher','Photographer','Dentist','Farmer','DJ','Barber','Lifeguard','Magician','Painter','Mechanic','Librarian','Boxer'],
 movies:['Titanic pose','Superhero landing','Zombie walk','Robot dance','Cowboy duel','Pirate treasure','Ninja sneak','Astronaut float','Vampire bite','Wizard spell','Race car driver','Treasure map','Haunted house','Time machine','Dragon ride','Secret agent'],
 actions:['Brushing teeth','Riding a bicycle','Fishing','Playing guitar','Eating noodles','Flying a kite','Skateboarding','Swimming','Taking a selfie','Juggling','Climbing a tree','Playing drums','Ice skating','Baking a cake','Catching a butterfly','Tightrope walking']};
let scores=[0,0],turn=0,used=new Set(),timer=null,left=0,playing=false,roundScore=0;
function names(){return[$('teamA').value.trim()||'Team Alpha',$('teamB').value.trim()||'Team Bravo'];}
function syncLabels(){const n=names();$('labelA').textContent=n[0];$('labelB').textContent=n[1];
 $('scoreA').textContent=scores[0];$('scoreB').textContent=scores[1];}
function nextWord(){const pool=WORDS[$('category').value].filter(w=>!used.has(w));
 if(!pool.length){used.clear();return nextWord();}
 const w=pool[Math.floor(Math.random()*pool.length)];used.add(w);return w;}
function startRound(){if(playing)return;playing=true;roundScore=0;
 left=+$('roundTime').value;$('clock').textContent=left;
 $('turnLabel').textContent=names()[turn]+' — your turn to act';
 $('wordBig').textContent=nextWord();
 $('wordSub').textContent='Act it out — your team shouts guesses!';
 $('gotBtn').disabled=false;$('skipBtn').disabled=false;$('startBtn').disabled=true;
 $('status').className='status';$('status').textContent=names()[turn]+' is acting. Every correct guess is 1 point.';
 clearInterval(timer);timer=setInterval(()=>{left--;$('clock').textContent=Math.max(0,left);
  if(left<=0)endRound();},1000);}
function endRound(){clearInterval(timer);playing=false;
 $('gotBtn').disabled=true;$('skipBtn').disabled=true;$('startBtn').disabled=false;
 const n=names();
 if(scores[turn]>=10){$('wordBig').textContent='★ '+n[turn].toUpperCase()+' WINS ★';
  $('turnLabel').textContent='Arena champions';
  $('status').className='status ok';
  $('status').textContent=n[turn]+' reached '+scores[turn]+' points and wins the arena! Reset to play again.';
  return;}
 $('wordBig').textContent='Time Up!';
 $('wordSub').textContent=n[turn]+' scored '+roundScore+' this round.';
 turn=1-turn;
 $('turnLabel').textContent='Next up: '+n[turn];
 $('status').textContent=n[turn]+', get your actor ready and press Start Round.';}
$('startBtn').onclick=startRound;
$('gotBtn').onclick=()=>{if(!playing)return;scores[turn]++;roundScore++;syncLabels();
 $('wordBig').textContent=nextWord();
 $('status').className='status ok';$('status').textContent='✓ Point! '+names()[turn]+' now has '+scores[turn]+'. Next word…';
 if(scores[turn]>=10)endRound();};
$('skipBtn').onclick=()=>{if(!playing)return;$('wordBig').textContent=nextWord();
 $('status').className='status';$('status').textContent='Skipped. New word — keep acting!';};
$('resetBtn').onclick=()=>{clearInterval(timer);scores=[0,0];turn=0;used.clear();playing=false;
 $('clock').textContent='—';$('wordBig').textContent='★ CHARADES ★';
 $('turnLabel').textContent='Ready when you are';
 $('wordSub').textContent='One player acts, their team guesses. No talking, no pointing at objects!';
 $('gotBtn').disabled=true;$('skipBtn').disabled=true;$('startBtn').disabled=false;
 $('status').className='status';$('status').textContent='Game reset. First team to 10 points wins.';
 syncLabels();};
$('teamA').addEventListener('input',syncLabels);$('teamB').addEventListener('input',syncLabels);
syncLabels();
