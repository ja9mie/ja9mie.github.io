
(function(){
  "use strict";

  /* 移动端导航折叠 */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  toggle.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 1024){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
    }
  });

  /* 导航高亮 */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var sections = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  function markActive(){
    var pos = window.scrollY + 120;
    var idx = 0;
    sections.forEach(function(s, i){
      if(s && s.offsetTop <= pos) idx = i;
    });
    links.forEach(function(a,i){
      if(i === idx) a.classList.add('active'); else a.classList.remove('active');
    });
  }

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
  window.addEventListener('scroll', function(){
    markActive();
    if(window.scrollY > 500) toTop.classList.add('show'); else toTop.classList.remove('show');
  }, {passive:true});

  /* Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2000);
  }

  /* 搜索与标签筛选 */
  var q = document.getElementById('q');
  var searchBtn = document.getElementById('searchBtn');
  var chips = document.getElementById('chips');
  var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
  var empty = document.getElementById('empty');
  var currentTag = 'all';

  function applyFilter(){
    var kw = (q.value || '').trim().toLowerCase();
    var shown = 0;
    items.forEach(function(it){
      var tagOk = (currentTag === 'all') || (it.getAttribute('data-tag') === currentTag);
      var text = (it.getAttribute('data-text') + ' ' + it.textContent).toLowerCase();
      var kwOk = !kw || text.indexOf(kw) !== -1;
      if(tagOk && kwOk){
        it.style.display = '';
        shown++;
      }else{
        it.style.display = 'none';
      }
    });
    if(shown === 0) empty.classList.add('show'); else empty.classList.remove('show');
  }
  chips.addEventListener('click', function(e){
    var btn = e.target.closest('.chip');
    if(!btn) return;
    Array.prototype.slice.call(chips.querySelectorAll('.chip')).forEach(function(c){ c.classList.remove('active'); });
    btn.classList.add('active');
    currentTag = btn.getAttribute('data-tag');
    applyFilter();
  });
  searchBtn.addEventListener('click', applyFilter);
  q.addEventListener('input', function(){
    if(q.value.trim() === '') applyFilter();
  });
  q.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); applyFilter(); }
  });

  /* 点赞 / 收藏 / 复制链接 */
  document.getElementById('list').addEventListener('click', function(e){
    var btn = e.target.closest('button');
    if(!btn) return;

    if(btn.classList.contains('like')){
      var base = parseInt(btn.getAttribute('data-count'), 10);
      var num = btn.querySelector('b');
      var liked = btn.classList.toggle('liked');
      num.textContent = liked ? base + 1 : base;
      btn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      showToast(liked ? '已标记为有用' : '已取消标记');
      return;
    }

    if(btn.classList.contains('save')){
      var saved = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', saved ? 'false' : 'true');
      btn.classList.toggle('saved', !saved);
      btn.textContent = !saved ? '已收藏' : '收藏';
      showToast(!saved ? '已加入收藏列表' : '已取消收藏');
      return;
    }

    if(btn.classList.contains('copy')){
      var item = btn.closest('.item');
      var title = item.querySelector('h3').textContent;
      var url = window.location.href.split('#')[0] + '#topics';
      var text = title + ' - ' + url;
      var done = function(){ showToast('链接已复制，可分享给朋友'); };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text, done); });
      }else{
        fallbackCopy(text, done);
      }
    }
  });

  function fallbackCopy(text, cb){
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try{ document.execCommand('copy'); cb(); }catch(err){ showToast('请手动复制地址栏链接'); }
    document.body.removeChild(ta);
  }

  /* FAQ 展开折叠 */
  document.getElementById('faqList').addEventListener('click', function(e){
    var btn = e.target.closest('.qa-btn');
    if(!btn) return;
    var open = btn.getAttribute('aria-expanded') === 'true';
    var body = btn.parentNode.querySelector('.qa-body');
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    body.classList.toggle('open', !open);
  });

  /* 弹窗 */
  var modal = document.getElementById('modal');
  var modalClose = document.getElementById('modalClose');
  function closeModal(){
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){
    if(e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  markActive();
  applyFilter();
})();
