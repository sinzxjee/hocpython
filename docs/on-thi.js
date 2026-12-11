const RAW='https://raw.githubusercontent.com/sinzxjee/hocpython/main/';
const $=id=>document.getElementById(id);
let examNo=null, questions=[], answers={}, deadline=0, ticker=null, ended=false;
function parseExam(md){
 const blocks=[...md.matchAll(/^### Câu (\d+)[^\n]*\n\n([\s\S]*?)(?=^### Câu |\s*$)/gm)];
 return blocks.map(m=>{const lines=m[2].trim().split('\n');const cut=lines.findIndex(x=>/^[A-D]\. /.test(x));return{n:+m[1],prompt:lines.slice(0,cut).join('\n'),options:lines.slice(cut).filter(x=>/^[A-D]\. /.test(x)).map(x=>x.slice(3))};}).filter(q=>q.options.length===4);
}
async function start(no){
 examNo=no;ended=false;answers={};$('picker').hidden=true;$('result').hidden=true;$('quiz').hidden=false;$('exam-label').textContent='MÃ ĐỀ '+no;
 $('question-list').innerHTML='<p>Đang tải đề…</p>';
 try{const res=await fetch(RAW+'MA_DE_'+no+'.md');if(!res.ok)throw Error('Không tải được đề.');questions=parseExam(await res.text());if(questions.length!==40)throw Error('Đề không đủ 40 câu.');
 $('question-list').innerHTML=questions.map((q,i)=>'<article class="question" id="q'+i+'"><h3>Câu '+q.n+'</h3><p>'+esc(q.prompt)+'</p><div class="options">'+q.options.map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+String.fromCharCode(65+j)+'"><span><b>'+String.fromCharCode(65+j)+'.</b> '+esc(o)+'</span></label>').join('')+'</div></article>').join('');
 $('question-list').onchange=e=>{if(e.target.matches('input[type=radio]'))answers[e.target.name.slice(1)]=e.target.value;localStorage.setItem('examDraft',JSON.stringify({examNo,answers,deadline}));renderAnswerProgress();};
 deadline=Date.now()+3600000;localStorage.setItem('examDraft',JSON.stringify({examNo,answers,deadline}));tick();ticker=setInterval(tick,1000);renderAnswerProgress();
 }catch(e){$('question-list').innerHTML='<p class="error">'+esc(e.message)+'</p>';}
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderAnswerProgress(){const n=Object.keys(answers).length;$('answer-progress').textContent='Đã trả lời '+n+' / 40 câu';$('progress').textContent='40 câu · '+n+' đã trả lời';$('answer-meter').value=n;const nav=$('question-nav');if(nav&&!nav.childElementCount)nav.innerHTML=questions.map((q,i)=>'<a href="#q'+i+'" aria-label="Đi đến câu '+q.n+'" title="Câu '+q.n+'">'+q.n+'</a>').join('');nav?.querySelectorAll('a').forEach((a,i)=>{a.classList.toggle('answered',Boolean(answers[i]));a.setAttribute('aria-current',i===0?'step':'false');});}\nfunction tick(){const sec=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('timer').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');if(sec===0)finish(true);}
async function finish(auto=false){if(ended||questions.length!==40)return;if(!auto&&!confirm('Nộp bài và kết thúc lượt thi?'))return;ended=true;clearInterval(ticker);localStorage.removeItem('examDraft');document.querySelectorAll('#question-list input').forEach(x=>x.disabled=true);
 try{const r=await fetch(RAW+'KEY.md');if(!r.ok)throw Error('Không tải được đáp án.');const key=await r.text();const section=key.split('## MA_DE_'+examNo)[1]?.split('## MA_DE_')[0]||'';const quick=section.match(/### Đáp án nhanh\s+([\s\S]*?)\s+### Giải thích/);if(!quick)throw Error('Không đọc được đáp án.');
 const correct={};for(const m of quick[1].matchAll(/(\d+)\. ([A-D])/g))correct[+m[1]-1]=m[2];let score=0;
 $('result').innerHTML='<div class="result-card"><p class="eyebrow">KẾT QUẢ / MÃ ĐỀ '+examNo+'</p><h2 id="score"></h2><p id="summary"></p><button id="again" class="primary">Làm mã đề khác</button></div>';
 questions.forEach((q,i)=>{const ok=answers[i]===correct[i];if(ok)score+=.25;const el=document.querySelector('#q'+i);el.classList.add(ok?'correct':'wrong');el.insertAdjacentHTML('beforeend','<p class="reveal">Đáp án: <b>'+correct[i]+'</b>'+(answers[i]?' · Bạn chọn: '+answers[i]:' · Chưa trả lời')+'</p>');});
 $('score').textContent=score.toFixed(2)+' / 10 điểm';$('summary').textContent=Object.keys(answers).length+' / 40 câu đã trả lời'+(auto?' · Hệ thống đã tự nộp khi hết giờ.':'');$('again').onclick=()=>{$('result').hidden=true;$('picker').hidden=false;$('quiz').hidden=true;};$('result').hidden=false;$('result').scrollIntoView({behavior:'smooth'});
 }catch(e){$('result').hidden=false;$('result').innerHTML='<p class="error">'+esc(e.message)+'</p>';}
}
document.querySelectorAll('[data-exam]').forEach(b=>b.onclick=()=>start(b.dataset.exam));$('submit').onclick=()=>{const left=40-Object.keys(answers).length;if(left&&!confirm('Bạn còn '+left+' câu chưa trả lời. Nộp bài luôn?'))return;finish(false);};$('back').onclick=()=>{if(confirm('Rời bài thi? Tiến độ hiện tại sẽ mất.')){clearInterval(ticker);ended=true;$('quiz').hidden=true;$('picker').hidden=false;}};
