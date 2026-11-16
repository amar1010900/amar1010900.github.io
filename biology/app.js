(function(){
  var Q=window.QZ||[],box=document.getElementById('qz');
  if(!box||!Q.length)return;
  box.innerHTML='<div class="eyebrow" id="qzCount"></div><div class="clue" id="qzClue"></div><div class="opts" id="qzOpts"></div><div class="fb" id="qzFb" role="status"></div><div><button class="primary" id="qzNext" type="button">السؤال التالي</button></div>';
  var i=0,clue=document.getElementById('qzClue'),opts=document.getElementById('qzOpts'),fb=document.getElementById('qzFb'),cnt=document.getElementById('qzCount');
  function show(){var q=Q[i];cnt.textContent='السؤال '+(i+1)+' من '+Q.length;clue.textContent=q.c;fb.textContent='';opts.innerHTML='';
    q.o.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;
      b.onclick=function(){[].forEach.call(opts.children,function(x){x.disabled=true;if(x.textContent===q.a)x.classList.add('right');});
        if(o===q.a){fb.textContent='صح. '+q.w;}else{b.classList.add('wrong');fb.textContent='الإجابة: '+q.a+'. '+q.w;}};
      opts.appendChild(b);});}
  document.getElementById('qzNext').onclick=function(){i=(i+1)%Q.length;show();};
  show();
})();
