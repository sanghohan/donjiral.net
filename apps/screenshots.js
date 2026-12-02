/* 링크는 JS 없이도 원본을 연다. 지원 브라우저에서는 모달로 확대한다. */
(function(){
  const links=Array.from(document.querySelectorAll('.screenshot-link'));
  if(!links.length||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;

  const dialog=document.createElement('dialog');
  dialog.className='screenshot-dialog';
  dialog.setAttribute('aria-labelledby','screenshot-title');
  dialog.innerHTML=`
    <header>
      <h2 id="screenshot-title">스크린샷 크게 보기</h2>
      <button type="button" class="screenshot-close" autofocus>닫기</button>
    </header>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <footer>
      <button type="button" class="screenshot-prev">이전</button>
      <span class="screenshot-position" role="status"></span>
      <button type="button" class="screenshot-next">다음</button>
    </footer>`;
  document.body.appendChild(dialog);

  const image=dialog.querySelector('img');
  const caption=dialog.querySelector('figcaption');
  const position=dialog.querySelector('.screenshot-position');
  const prev=dialog.querySelector('.screenshot-prev');
  const next=dialog.querySelector('.screenshot-next');
  let current=0;

  function show(index){
    current=index;
    const link=links[index];
    image.src=link.href;
    image.alt=link.querySelector('img').alt;
    caption.textContent=link.closest('figure').querySelector('figcaption').textContent;
    position.textContent=(index+1)+' / '+links.length;
    prev.disabled=index===0;
    next.disabled=index===links.length-1;
  }
  links.forEach(function(link,index){
    link.addEventListener('click',function(event){
      if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      show(index);
      dialog.showModal();
      document.body.classList.add('screenshot-open');
    });
  });
  prev.addEventListener('click',function(){if(current>0)show(current-1);});
  next.addEventListener('click',function(){if(current<links.length-1)show(current+1);});
  dialog.querySelector('.screenshot-close').addEventListener('click',function(){dialog.close();});
  dialog.addEventListener('click',function(event){if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',function(){document.body.classList.remove('screenshot-open');});
  dialog.addEventListener('keydown',function(event){
    if(event.key==='ArrowLeft'&&current>0){event.preventDefault();show(current-1);}
    if(event.key==='ArrowRight'&&current<links.length-1){event.preventDefault();show(current+1);}
  });
})();
