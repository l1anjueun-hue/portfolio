/**
 * main.js — 作品集交互逻辑
 * 修改 js/data.js 中的项目数据即可更新网站内容
 */

/* ================================================================
   Loading Progress Bar
   ================================================================ */
(function initLoader() {
  const bar = document.getElementById('loaderBar');
  if (!bar) return;

  let progress = 0;
  const interval = setInterval(() => {
    const remaining = 100 - progress;
    const increment = Math.max(remaining * 0.08, 0.5);
    progress = Math.min(progress + increment, 92);
    bar.style.width = progress + '%';

    if (progress >= 92) {
      clearInterval(interval);
      window.addEventListener('load', () => finish());
      setTimeout(finish, 5000);
    }
  }, 80);

  function finish() {
    if (!bar.parentNode) return;
    bar.style.width = '100%';
    bar.classList.add('done');
    setTimeout(() => { if (bar.parentNode) bar.remove(); }, 600);
  }
})();

/* ================================================================
   导航栏滚动效果
   ================================================================ */
(function initNav() {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  if (navToggle && navList) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navToggle.classList.toggle('active');
      navList.classList.toggle('active');
    });

    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navList.classList.remove('active');
      });
    });

    // 点击 nav 外部区域关闭菜单
    document.addEventListener('click', (e) => {
      if (navList.classList.contains('active') &&
          !navList.contains(e.target) &&
          !navToggle.contains(e.target)) {
        navToggle.classList.remove('active');
        navList.classList.remove('active');
      }
    });
  }
})();

/* ================================================================
   回到顶部按钮
   ================================================================ */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ================================================================
   Scroll Reveal
   ================================================================ */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ================================================================
   Hero 鼠标追踪聚光灯 (desktop only)
   ================================================================ */
(function initHeroSpotlight() {
  const hero = document.getElementById('hero');
  const spotlight = document.getElementById('heroSpotlight');
  if (!hero || !spotlight) return;

  // 触摸设备跳过聚光灯效果
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) {
    spotlight.style.display = 'none';
    return;
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlight.style.left = x + 'px';
    spotlight.style.top = y + 'px';
    spotlight.classList.add('active');
  });

  hero.addEventListener('mouseleave', () => {
    spotlight.classList.remove('active');
  });
})();


/* ================================================================
   检测当前页面类型
   ================================================================ */
const isDetailPage = !!document.getElementById('projectDetail');

/* ================================================================
   长图自动检测阈值
   图片 高度/宽度 > 此值 → 自动显示「长图」徽章（仅视觉标识）
   ================================================================ */
var LONG_IMAGE_RATIO = 1.8;

/* ================================================================
   首页：渲染个人资料 & 工作经历
   ================================================================ */
if (!isDetailPage) {
  // --- 关于我（含工作经历，可展开卡片） ---
  (function renderAbout() {
    var aboutEl = document.getElementById('aboutInner');
    if (!aboutEl) return;

    var info = window.personalInfo || (typeof personalInfo !== 'undefined' ? personalInfo : null);
    if (!info) return;
    var exps = window.experiences || (typeof experiences !== 'undefined' ? experiences : []);

    // 技能标签
    var skillsHTML = '';
    if (info.skills) {
      info.skills.forEach(function(s) {
        skillsHTML += '<span class="skill-tag">' + s + '</span>';
      });
    }

    // 头像
    var avatarHTML;
    if (info.avatar) {
      avatarHTML = '<img src="' + info.avatar + '" alt="' + info.name + '" class="about__avatar-img">';
    } else {
      avatarHTML = '<span class="about__avatar-text">照片</span><span class="about__avatar-hint">替换为你的照片</span>';
    }

    // 个人描述段落
    var descHTML = '';
    if (info.description) {
      info.description.forEach(function(d) {
        descHTML += '<p>' + d + '</p>';
      });
    }

    // 工作经历卡片
    var expCardsHTML = '';
    if (exps.length) {
      expCardsHTML = exps.map(function(e) {
        return '<div class="info-card reveal">' +
          '<div class="info-card__header">' +
          '  <div class="info-card__header-left">' +
          '    <span class="info-card__period">' + e.period + '</span>' +
          '    <span class="info-card__company">' + e.company + '</span>' +
          '  </div>' +
          '  <div class="info-card__header-right">' +
          '    <span class="info-card__role">' + e.role + '</span>' +
          '    <svg class="info-card__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 6l4 4 4-4"/></svg>' +
          '  </div>' +
          '</div>' +
          '<div class="info-card__body">' +
          '  <p>' + e.desc + '</p>' +
          '</div>' +
          '</div>';
      }).join('');
    }

    aboutEl.innerHTML =
      // 第一行：头像 + 名字/角色/简介
      '<div class="about__top">' +
      '  <div class="about__image reveal">' +
      '    <div class="about__avatar">' + avatarHTML + '</div>' +
      '  </div>' +
      '  <div class="about__intro reveal delay-1">' +
      '    <h2 class="about__name">' + info.name + '</h2>' +
      '    <p class="about__role-text">' + info.role + '</p>' +
      '    <p class="about__tagline-text">' + info.tagline + '</p>' +
      '    <div class="about__skills">' + skillsHTML + '</div>' +
      '  </div>' +
      '</div>' +
      // 第二行：可展开卡片
      '<div class="about__cards">' +
      '  <div class="info-card reveal">' +
      '    <div class="info-card__header">' +
      '      <div class="info-card__header-left">' +
      '        <span class="info-card__title">关于我</span>' +
      '      </div>' +
      '      <div class="info-card__header-right">' +
      '        <svg class="info-card__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 6l4 4 4-4"/></svg>' +
      '      </div>' +
      '    </div>' +
      '    <div class="info-card__body">' + descHTML + '</div>' +
      '  </div>' +
      '  ' + expCardsHTML +
      '</div>';

    // 卡片：滚动进入自动展开，滚出自动缩回，也支持点击切换
    var cards = aboutEl.querySelectorAll('.info-card');
    cards.forEach(function(card) {
      // 点击切换
      var header = card.querySelector('.info-card__header');
      if (header) {
        header.addEventListener('click', function() {
          card.classList.toggle('expanded');
        });
      }
      // 滚入展开 / 滚出缩回
      var scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('expanded');
          } else {
            entry.target.classList.remove('expanded');
          }
        });
      }, { threshold: 0.4 });
      scrollObserver.observe(card);
    });

    // 为新注入的 .reveal 元素绑定滚动显示
    aboutEl.querySelectorAll('.reveal').forEach(function(el) {
      var ro = new IntersectionObserver(function(entries, obs) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      ro.observe(el);
    });
  })();

  // --- 英雄区名字 & 联系方式 ---
  (function renderHeroName() {
    var info = window.personalInfo || (typeof personalInfo !== 'undefined' ? personalInfo : null);
    if (!info) return;
    var nameEl = document.getElementById('heroName');
    var roleEl = document.getElementById('heroRole');
    var tagEl = document.getElementById('heroTagline');
    if (nameEl && info.name) nameEl.textContent = info.name;
    if (roleEl && info.role) roleEl.textContent = info.role;
    if (tagEl && info.tagline) tagEl.textContent = info.tagline;
    // 联系邮箱
    var emailEl = document.getElementById('contactEmail');
    if (emailEl && info.email) {
      emailEl.href = 'mailto:' + info.email;
      emailEl.textContent = info.email;
    }
  })();
}

/* ================================================================
   首页：作品网格 & 卡片弹出动画
   ================================================================ */
if (!isDetailPage) {
  (function initWorks() {
    const worksGrid = document.getElementById('worksGrid');
    const cardOverlay = document.getElementById('cardOverlay');
    const cardPopout = document.getElementById('cardPopout');
    if (!worksGrid) return;

    // 渲染卡片（极简网格态，交互由 card-popout 居中弹出处理）
    function renderCards() {
      var projs = window.projects || (typeof projects !== 'undefined' ? projects : []);
      if (!projs.length) return;

      worksGrid.innerHTML = projs.map((p, i) => {
        var firstImg = p.images && p.images.length > 0 ? p.images[0] : '';
        var isLong = p.hasLongImage;
        var hasVideo = !!(p.video || (p.videos && p.videos.length > 0));

        var imageHTML;
        if (firstImg) {
          imageHTML = '<img src="' + firstImg + '" alt="' + p.title + '" loading="lazy" decoding="async" onerror="this.style.display=\'none\';this.parentElement.style.background=\'var(--surface)\';">';
        } else if (hasVideo) {
          imageHTML = '<div class="works-card__video-placeholder"><svg viewBox="0 0 80 80" width="40" height="40"><circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/><polygon points="33,25 58,40 33,55" fill="rgba(255,255,255,0.7)"/></svg></div>';
        } else {
          imageHTML = '';
        }

        return [
          '<article class="works-card reveal delay-' + Math.min(i % 5, 5) + '" data-category="' + p.category + '" data-project-id="' + p.id + '" data-has-long="' + isLong + '" data-has-video="' + hasVideo + '">',
          '  <div class="works-card__image">',
          '    ' + imageHTML,
          '    ' + (hasVideo ? '<span class="works-card__badge works-card__badge--video">▶ 视频</span>' : ''),
          '    ' + (isLong && !hasVideo ? '<span class="works-card__badge">长图</span>' : ''),
          '    ' + (!isLong && !hasVideo ? '<span class="works-card__badge" style="display:none"></span>' : ''),
          '  </div>',
          '  <div class="works-card__body">',
          '    <div class="works-card__category">' + p.category + '</div>',
          '    <h3 class="works-card__title">' + p.title + '</h3>',
          '  </div>',
          '</article>'
        ].join('\n');
      }).join('');

      // 绑定 reveal observer
      document.querySelectorAll('.works-grid .reveal').forEach(el => {
        el.classList.remove('visible');
        var ro = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        ro.observe(el);
      });

      // 自动检测长图
      autoDetectLongImages(worksGrid);
    }

    // 自动检测：图片加载后，高宽比 > 阈值 → 显示长图徽章
    function autoDetectLongImages(grid) {
      var cards = grid.querySelectorAll('.works-card');
      cards.forEach(function(card) {
        var img = card.querySelector('.works-card__image img');
        if (!img) return;

        var alreadyLong = card.dataset.hasLong === 'true';
        if (alreadyLong) return;

        var checkImage = function() {
          var w = img.naturalWidth;
          var h = img.naturalHeight;
          if (!w || !h) return;

          if (h / w > LONG_IMAGE_RATIO) {
            card.dataset.hasLong = 'true';
            var badge = card.querySelector('.works-card__badge');
            if (badge) {
              badge.textContent = '长图';
              badge.style.display = '';
            }
          }
        };

        if (img.complete && img.naturalWidth) {
          checkImage();
        } else {
          img.addEventListener('load', checkImage, { once: true });
        }
      });
    }

    // 无筛选，直接渲染全部作品

    // 初始渲染
    renderCards();

    /* ================================================================
       卡片弹出动画 — FLIP 从网格位置飞到屏幕中心
       ================================================================ */
    if (cardOverlay && cardPopout) {
      (function initCardPopout() {
        var currentProject = null;
        var isOpen = false;
        var popoutW, popoutH;
	        var hoverTimer = null;
	        var hoveredCard = null;
	        var isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

        // 弹出内容元素
        var popoutImage = document.getElementById('popoutImage');
        var popoutCategory = document.getElementById('popoutCategory');
        var popoutTitle = document.getElementById('popoutTitle');
        var popoutMeta = document.getElementById('popoutMeta');
        var popoutDesc = document.getElementById('popoutDesc');

        function showPopout(card, project) {
          if (isOpen) return;
          currentProject = project;
          isOpen = true;

          var cardRect = card.getBoundingClientRect();

          // 判断是否有视频 — 动态切换左侧内容
          var imageContainer = cardPopout.querySelector('.card-popout__image');
          var videos = project.videos || (project.video ? [{ title: project.title, src: project.video }] : []);

          if (videos.length > 0) {
            var firstV = videos[0];
            var isVertical = firstV.vertical;
            var vidClass = isVertical ? 'popout-video popout-video--vertical' : 'popout-video';

            var listHTML = videos.map(function(v, idx) {
              var cls = (idx === 0 ? ' active' : '') + (v.vertical ? ' is-vertical' : '');
              return '<label class="popout-video-item' + cls + '" data-video-src="' + v.src + '" data-vertical="' + (v.vertical ? '1' : '0') + '">' +
                '<span class="popout-video-dot"></span>' + v.title +
                (v.vertical ? '<span class="popout-video-ratio">9:16</span>' : '<span class="popout-video-ratio">16:9</span>') +
                '</label>';
            }).join('');
            imageContainer.innerHTML =
              '<video src="' + firstV.src + '" autoplay muted loop playsinline class="' + vidClass + '" id="popoutVideo"></video>' +
              '<div class="popout-video-list">' + listHTML + '</div>';
          } else if (project.images && project.images.length > 0) {
            imageContainer.innerHTML = '<img src="' + project.images[0] + '" alt="" id="popoutImage">';
            popoutImage = document.getElementById('popoutImage');
          }

          if (popoutImage && videos.length === 0) popoutImage.src = project.images[0];
          if (popoutCategory) popoutCategory.textContent = project.category + ' / ' + project.theme;
          if (popoutTitle) popoutTitle.textContent = project.title;
          if (popoutMeta) popoutMeta.textContent = [project.client, project.year].filter(Boolean).join(' · ');
          if (popoutDesc) popoutDesc.textContent = project.description;

          // 读取实际宽高
          popoutW = cardPopout.offsetWidth;
          popoutH = cardPopout.offsetHeight;

          // 初始：缩放到卡片大小，定位到卡片位置
          var scaleX = cardRect.width / popoutW;
          var scaleY = cardRect.height / popoutH;

          cardPopout.style.transition = 'none';
          cardPopout.style.transform = 'translate(' + cardRect.left + 'px, ' + cardRect.top + 'px) scale(' + scaleX + ', ' + scaleY + ')';

          // 显示遮罩和弹出卡片
          cardOverlay.classList.add('active');
          cardPopout.classList.add('active');

          // 强制回流后，动画到屏幕中心 scale(1,1)
          cardPopout.offsetHeight;

          var endX = (window.innerWidth - popoutW) / 2;
          var endY = (window.innerHeight - popoutH) / 2;

          cardPopout.style.transition = 'transform 0.55s cubic-bezier(0.32, 0.72, 0, 1)';
          cardPopout.style.transform = 'translate(' + endX + 'px, ' + endY + 'px) scale(1, 1)';
        }

        function hidePopout() {
          if (!isOpen) return;
          isOpen = false;
          currentProject = null;

          cardOverlay.classList.remove('active');

          // 停止视频播放
          var vid = cardPopout.querySelector('video');
          if (vid) { vid.pause(); vid.removeAttribute('src'); }

          // 缩小淡出关闭
          var endX = (window.innerWidth - popoutW) / 2;
          var endY = (window.innerHeight - popoutH) / 2;
          cardPopout.style.transition = 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.2s ease';
          cardPopout.style.transform = 'translate(' + endX + 'px, ' + endY + 'px) scale(0.95)';
          cardPopout.style.opacity = '0';

          setTimeout(function() {
            cardPopout.classList.remove('active');
            cardPopout.style.opacity = '';
            cardPopout.style.transform = '';
            cardPopout.style.transition = '';
          }, 300);
        }

        // 鼠标进入卡片 → 延迟250ms后弹出（防止掠过边缘卡片误触发）
        worksGrid.addEventListener('mouseover', function(e) {
          if (isTouch || isOpen) return;
          var card = e.target.closest('.works-card');
          if (!card) { clearTimeout(hoverTimer); hoveredCard = null; return; }
          if (hoveredCard === card) return;

          clearTimeout(hoverTimer);
          hoveredCard = card;

          var projectId = card.dataset.projectId;
          var project = (window.projects || projects).find(function(p) { return p.id === projectId; });
          if (!project) return;

          hoverTimer = setTimeout(function() {
            if (hoveredCard === card && !isOpen) {
              showPopout(card, project);
            }
          }, 400);
        });

        // 鼠标离开卡片 → 取消计时
        worksGrid.addEventListener('mouseout', function(e) {
          var card = e.target.closest('.works-card');
          if (!card) return;
          var related = e.relatedTarget;
          if (related && card.contains(related)) return;
          clearTimeout(hoverTimer);
          hoveredCard = null;
        });

        // 触摸设备: 点击卡片打开弹出层
        worksGrid.addEventListener('click', function(e) {
          if (!isTouch) return;
          var card = e.target.closest('.works-card');
          if (!card || isOpen) return;
          var projectId = card.dataset.projectId;
          var project = (window.projects || projects).find(function(p) { return p.id === projectId; });
          if (project) showPopout(card, project);
        });

        // 鼠标离开遮罩 → 关闭
        // 弹出层内切换视频
        cardPopout.addEventListener('click', function(e) {
          var label = e.target.closest('.popout-video-item');
          if (!label) return;
          var src = label.dataset.videoSrc;
          var vertical = label.dataset.vertical === '1';
          var vidEl = document.getElementById('popoutVideo');
          if (vidEl && src) {
            vidEl.src = src;
            vidEl.className = vertical ? 'popout-video popout-video--vertical' : 'popout-video';
            vidEl.play();
            cardPopout.querySelectorAll('.popout-video-item').forEach(function(l) { l.classList.remove('active'); });
            label.classList.add('active');
          }
          e.stopPropagation();
        });

        cardOverlay.addEventListener('mouseleave', function() {
          if (!isTouch) hidePopout();
        });

        // 点击遮罩空白处 → 关闭
        cardOverlay.addEventListener('click', function(e) {
          if (e.target === cardOverlay) hidePopout();
        });

        // 点击弹出卡片 → 跳转详情页
        cardPopout.addEventListener('click', function(e) {
          if (currentProject) {
            location.href = 'project.html?id=' + currentProject.id;
          }
        });

        // ESC 关闭
        document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape' && isOpen) hidePopout();
        });

        // 窗口大小变化 → 关闭
        window.addEventListener('resize', function() {
          if (isOpen) hidePopout();
        });
      })();
    }
  })();
}

/* ================================================================
   全局：手机 Mockup 长图查看器
   ================================================================ */
window.openMockupViewer = function(images) {
  var overlay = document.getElementById('mockupOverlay');
  var screen = document.getElementById('mockupScreen');
  var mockupImage = document.getElementById('mockupImage');
  var closeBtn = document.getElementById('mockupClose');

  if (!overlay || !screen || !mockupImage) return;

  var currentImgIndex = 0;

  function showImage(index) {
    currentImgIndex = index;
    mockupImage.src = images[index];
    screen.scrollTop = 0;
  }

  showImage(0);
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  function closeMockup() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    closeBtn.removeEventListener('click', closeMockup);
  }

  closeBtn.addEventListener('click', closeMockup);
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeMockup();
  });
  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') {
      closeMockup();
      document.removeEventListener('keydown', escHandler);
    }
  });

  // 手机框内滚动到底 → 自动切下一张
  var scrollTimeout;
  screen.addEventListener('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(function() {
      var atBottom = screen.scrollTop + screen.clientHeight >= screen.scrollHeight - 20;
      if (atBottom && currentImgIndex < images.length - 1) {
        showImage(currentImgIndex + 1);
      }
    }, 300);
  }, { passive: true });
};

/* ================================================================
   项目详情页
   ================================================================ */
if (isDetailPage) {
  (function initProjectDetail() {
    var container = document.getElementById('projectDetail');
    if (!container) return;

    var params = new URLSearchParams(window.location.search);
    var projectId = params.get('id');
    var project = (window.projects || projects).find(function(p) { return p.id === projectId; });

    if (!project) {
      container.innerHTML = '<div style="text-align:center;padding:120px 20px;"><h2 style="font-size:28px;margin-bottom:16px;">项目未找到</h2><a href="index.html" class="back-link">← 返回作品列表</a></div>';
      return;
    }

    var projList = window.projects || (typeof projects !== 'undefined' ? projects : []);
    var currentIndex = projList.indexOf(project);
    var prevProject = currentIndex > 0 ? projList[currentIndex - 1] : null;
    var nextProject = currentIndex < projList.length - 1 ? projList[currentIndex + 1] : null;

    document.title = project.title + ' — PORTFOLIO';

    var videos = project.videos || (project.video ? [{ title: project.title, src: project.video, vertical: false }] : []);
    var heroClass = (videos.length > 0) ? 'project-hero project-hero--video' : 'project-hero';
    var html = '';
    html += '<a href="index.html" class="back-link">← 返回作品列表</a>';
    html += '<div class="' + heroClass + '">';
    html += '  <div class="project-hero__image">';
    if (videos.length > 0) {
      var v0 = videos[0];
      var vClass = v0.vertical ? 'project-hero__video project-hero__video--vertical' : 'project-hero__video';
      html += '    <div class="project-hero__video-gallery">';
      html += '      <video src="' + v0.src + '" controls autoplay muted loop playsinline class="' + vClass + '" id="heroVideo"></video>';
      html += '      <div class="video-gallery-list">';
      videos.forEach(function(v, idx) {
        html += '        <button class="video-gallery-btn' + (idx === 0 ? ' active' : '') + '" data-src="' + v.src + '" data-vertical="' + (v.vertical ? '1' : '0') + '">' + v.title + '</button>';
      });
      html += '      </div>';
      html += '    </div>';
    } else if (project.images && project.images.length > 0) {
      html += '    <img src="' + project.images[0] + '" alt="' + project.title + '" decoding="async" onerror="this.style.display=\'none\';this.parentElement.style.background=\'var(--surface)\';this.parentElement.style.minHeight=\'300px\';">';
    }
    html += '  </div>';
    html += '  <div class="project-hero__info">';
    html += '    <span class="project-hero__category">' + project.category + ' / ' + project.theme + '</span>';
    html += '    <h1 class="project-hero__title">' + project.title + '</h1>';
    html += '    <div class="project-hero__meta">' + (project.client ? '<span>客户：' + project.client + '</span>' : '') + (project.year ? '<span>年份：' + project.year + '</span>' : '') + '</div>';
    html += '    <p class="project-hero__desc">' + project.description + '</p>';
    if (project.hasLongImage) {
      html += '    <button class="project-hero__mockup-btn" id="openMockupBtn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>手机框内查看长图</button>';
    }
    html += '  </div>';
    html += '</div>';
    html += '<div class="project-gallery" id="projectGallery">';
    project.images.forEach(function(img, i) {
      html += '<div class="project-gallery__item" data-img="' + img + '" data-index="' + i + '"><img src="' + img + '" alt="' + project.title + ' - ' + (i + 1) + '" loading="lazy" decoding="async" onerror="this.style.display=\'none\';this.parentElement.style.background=\'var(--surface)\';this.parentElement.style.minHeight=\'200px\';">';
      html += '</div>';
    });
    html += '</div>';
    html += '<div style="display:flex;justify-content:space-between;margin-top:48px;padding-top:32px;border-top:0.5px solid var(--border);">';
    html += prevProject ? '<a href="project.html?id=' + prevProject.id + '" class="back-link">← ' + prevProject.title + '</a>' : '<span></span>';
    html += nextProject ? '<a href="project.html?id=' + nextProject.id + '" class="back-link">' + nextProject.title + ' →</a>' : '<span></span>';
    html += '</div>';

    container.innerHTML = html;

    // ========== 视频切换（详情页） ==========
    container.querySelectorAll('.video-gallery-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var src = this.dataset.src;
        var vertical = this.dataset.vertical === '1';
        var vid = document.getElementById('heroVideo');
        if (vid) {
          vid.src = src;
          vid.className = vertical ? 'project-hero__video project-hero__video--vertical' : 'project-hero__video';
          vid.play();
        }
        container.querySelectorAll('.video-gallery-btn').forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');
      });
    });

    // ========== 灯箱（支持滚轮左右切换） ==========
    var lightbox = document.getElementById('lightbox');
    var lightboxImage = document.getElementById('lightboxImage');
    var lightboxClose = document.getElementById('lightboxClose');

    var prevBtn = document.createElement('button');
    prevBtn.className = 'lightbox__nav lightbox__nav--prev';
    prevBtn.innerHTML = '◀';
    prevBtn.setAttribute('aria-label', '上一张');
    var nextBtn = document.createElement('button');
    nextBtn.className = 'lightbox__nav lightbox__nav--next';
    nextBtn.innerHTML = '▶';
    nextBtn.setAttribute('aria-label', '下一张');
    var counter = document.createElement('span');
    counter.className = 'lightbox__counter';
    lightbox.appendChild(prevBtn);
    lightbox.appendChild(nextBtn);
    lightbox.appendChild(counter);

    var lbImages = [];
    var lbIndex = 0;
    var galleryEl = document.getElementById('projectGallery');

    function openLightbox(imagesArray, startIndex) {
      lbImages = imagesArray;
      lbIndex = startIndex;
      updateLightboxImage();
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function updateLightboxImage() {
      lightboxImage.classList.add('fade-out');
      setTimeout(function() {
        lightboxImage.src = lbImages[lbIndex];
        lightboxImage.classList.remove('fade-out');
      }, 200);
      counter.textContent = (lbIndex + 1) + ' / ' + lbImages.length;
      prevBtn.style.visibility = lbIndex > 0 ? 'visible' : 'hidden';
      nextBtn.style.visibility = lbIndex < lbImages.length - 1 ? 'visible' : 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    function lightboxPrev() {
      if (lbIndex > 0) { lbIndex--; updateLightboxImage(); }
    }

    function lightboxNext() {
      if (lbIndex < lbImages.length - 1) { lbIndex++; updateLightboxImage(); }
    }

    galleryEl.addEventListener('click', function(e) {
      var item = e.target.closest('.project-gallery__item');
      if (!item) return;
      var idx = parseInt(item.dataset.index);
      openLightbox(project.images, idx);
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) closeLightbox();
    });
    prevBtn.addEventListener('click', function(e) { e.stopPropagation(); lightboxPrev(); });
    nextBtn.addEventListener('click', function(e) { e.stopPropagation(); lightboxNext(); });

    // 滚轮切换
    lightbox.addEventListener('wheel', function(e) {
      if (!lightbox.classList.contains('active')) return;
      e.preventDefault();
      var delta = e.deltaX !== 0 ? e.deltaX : e.deltaY;
      delta > 0 ? lightboxNext() : lightboxPrev();
    }, { passive: false });

    // 键盘
    document.addEventListener('keydown', function lbKeyHandler(e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    });

    // 手机 mockup 按钮
    var openMockupBtn = document.getElementById('openMockupBtn');
    if (openMockupBtn) {
      openMockupBtn.addEventListener('click', function() {
        window.openMockupViewer(project.images);
      });
    }
  })();
}
