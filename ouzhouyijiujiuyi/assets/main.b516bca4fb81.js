
(function(){
  /* 导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* 搜索与分类筛选 */
  var searchInput = document.getElementById('searchInput');
  var searchBtn = document.getElementById('searchBtn');
  var chips = document.querySelectorAll('.chip');
  var entries = document.querySelectorAll('.entry');
  var emptyTip = document.getElementById('emptyTip');
  var currentCat = 'all';

  function applyFilter(){
    var kw = searchInput.value.trim().toLowerCase();
    var visible = 0;
    entries.forEach(function(el){
      var cat = el.getAttribute('data-cat') || '';
      var key = (el.getAttribute('data-key') || '').toLowerCase();
      var titleText = el.querySelector('h3') ? el.querySelector('h3').textContent.toLowerCase() : '';
      var catOk = (currentCat === 'all') || (cat.indexOf(currentCat) !== -1);
      var kwOk = (!kw) || key.indexOf(kw) !== -1 || titleText.indexOf(kw) !== -1;
      if(catOk && kwOk){
        el.style.display = '';
        visible++;
      }else{
        el.style.display = 'none';
      }
    });
    emptyTip.classList.toggle('show', visible === 0);
  }

  searchInput.addEventListener('input', applyFilter);
  searchBtn.addEventListener('click', function(){
    applyFilter();
    showToast('已应用关键词筛选');
  });
  searchInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ applyFilter(); }
  });

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      currentCat = chip.getAttribute('data-cat');
      applyFilter();
    });
  });

  /* 点赞与收藏 */
  document.querySelectorAll('.like-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var span = btn.querySelector('.count');
      var base = parseInt(btn.getAttribute('data-count'),10);
      if(btn.classList.contains('liked')){
        btn.classList.remove('liked');
        span.textContent = base;
        btn.innerHTML = '♡ 点赞 <span class="count">' + base + '</span>';
        showToast('已取消点赞');
      }else{
        btn.classList.add('liked');
        span.textContent = base + 1;
        btn.innerHTML = '♥ 已赞 <span class="count">' + (base + 1) + '</span>';
        showToast('点赞成功');
      }
    });
  });

  document.querySelectorAll('.save-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      if(btn.classList.contains('saved')){
        btn.classList.remove('saved');
        btn.textContent = '☆ 收藏';
        showToast('已取消收藏');
      }else{
        btn.classList.add('saved');
        btn.textContent = '★ 已收藏';
        showToast('已加入收藏列表');
      }
    });
  });

  /* FAQ 折叠 */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var item = q.parentElement;
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 420){
      toTop.classList.add('show');
    }else{
      toTop.classList.remove('show');
    }
  }, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

  /* Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){
      toastEl.classList.remove('show');
    }, 1800);
  }

  /* 分享弹窗 */
  var shareBtn = document.getElementById('shareBtn');
  var modalMask = document.getElementById('modalMask');
  var modalClose = document.getElementById('modalClose');
  shareBtn.addEventListener('click', function(){
    modalMask.classList.add('show');
  });
  modalClose.addEventListener('click', function(){
    modalMask.classList.remove('show');
  });
  modalMask.addEventListener('click', function(e){
    if(e.target === modalMask){
      modalMask.classList.remove('show');
    }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
      modalMask.classList.remove('show');
      if(siteNav.classList.contains('open')){
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
      }
    }
  });
})();
