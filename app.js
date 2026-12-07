const $=id=>document.getElementById(id);
let points=Number(localStorage.getItem('playhub_points')||0);
let todayKey=new Date().toDateString();
let daily=JSON.parse(localStorage.getItem('playhub_daily')||'{}');
if(daily.date!==todayKey) daily={date:todayKey,count:0};
function updateUI(){
  ['headerPoints','bigPoints','leaderPoints'].forEach(id=>$(id).textContent=id==='leaderPoints'?points+' pts':points);
  $('challengeProgress').style.width=Math.min(100,daily.count/2*100)+'%';
  $('challengeText').textContent=Math.min(daily.count,2)+' of 2 games played today';
  localStorage.setItem('playhub_points',points);localStorage.setItem('playhub_daily',JSON.stringify(daily));
}
function award(n){points+=n;daily.count++;updateUI();alert('Nice play! You earned '+n+' points.');}
function showGame(title,html){$('playArea').classList.remove('hidden');$('gameTitle').textContent=title;$('gameContent').innerHTML=html;$('playArea').scrollIntoView({behavior:'smooth'});}
function closeGame(){$('playArea').classList.add('hidden');}
function startMemory(){
 const symbols=['🍎','🚀','🎮','🌟','🐼','⚽'];let deck=[...symbols,...symbols].sort(()=>Math.random()-.5),opened=[],matched=0,locked=false;
 showGame('Memory Match',`<div class="game-center"><p>Match all 6 pairs. Complete the game to earn 10 points.</p><div class="memory-grid" id="memoryGrid"></div><p id="memoryStatus">Find the matching pairs!</p></div>`);
 const grid=$('memoryGrid');deck.forEach((v,i)=>{let b=document.createElement('button');b.className='memory-card';b.textContent='?';b.onclick=()=>{if(locked||b.dataset.done||opened.includes(i))return;b.textContent=v;opened.push(i);if(opened.length===2){locked=true;let [a,c]=opened;if(deck[a]===deck[c]){grid.children[a].dataset.done='1';grid.children[c].dataset.done='1';matched++;opened=[];locked=false;if(matched===6){$('memoryStatus').textContent='All pairs found!';award(10)}}else setTimeout(()=>{grid.children[a].textContent='?';grid.children[c].textContent='?';opened=[];locked=false},700)}};grid.appendChild(b)});
}
function startTic(){
 let board=Array(9).fill(''),turn='X',done=false;
 showGame('Tic Tac Toe — 2 players',`<div class="game-center"><p>Two players can take turns on this device.</p><h3 id="ticStatus">Player X's turn</h3><div class="tic-grid" id="ticGrid"></div><button class="button light" onclick="startTic()">Restart</button></div>`);
 const grid=$('ticGrid');board.forEach((_,i)=>{let b=document.createElement('button');b.className='tic-cell';b.onclick=()=>{if(done||board[i])return;board[i]=turn;b.textContent=turn;let wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];if(wins.some(w=>w.every(k=>board[k]===turn))){done=true;$('ticStatus').textContent='Player '+turn+' wins!';award(5)}else if(board.every(Boolean)){done=true;$('ticStatus').textContent='It is a draw!'}else{turn=turn==='X'?'O':'X';$('ticStatus').textContent="Player "+turn+"'s turn"}};grid.appendChild(b)});
}
function startGuess(){
 let answer=Math.floor(Math.random()*20)+1,tries=0,ended=false;
 showGame('Number Guess',`<div class="game-center"><p>Guess a number from 1 to 20. You have 5 tries.</p><input id="guessInput" type="number" min="1" max="20" placeholder="1–20"><button class="button dark" onclick="submitGuess()">Guess</button><p id="guessStatus">Good luck!</p></div>`);
 window.submitGuess=()=>{if(ended)return;let v=Number($('guessInput').value);if(!Number.isInteger(v)||v<1||v>20){$('guessStatus').textContent='Enter a whole number from 1 to 20.';return}tries++;if(v===answer){ended=true;$('guessStatus').textContent='Correct! You got it in '+tries+' tries.';award(8)}else if(tries>=5){ended=true;$('guessStatus').textContent='Out of tries. The number was '+answer+'. Try again!'}else $('guessStatus').textContent=(v<answer?'Try higher. ':'Try lower. ')+(5-tries)+' tries left.'};
}
updateUI();
