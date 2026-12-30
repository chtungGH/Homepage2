/**
 * 智柏數位教育 (Smart Cypress Digital Education) — 入口網站原型 v2 互動腳本
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. 手機選單
  const mobileBtn = document.getElementById('v2MobileBtn');
  const navLinks = document.getElementById('v2NavLinks');
  mobileBtn?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // 1-B. 最新消息渲染與左右滑動 (v2/index.html 前 5 則，v2/news.html 全部 8 則)
  const buildNewsCard = (item) => {
    const targetAttrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
    return `
      <a href="${item.link}" ${targetAttrs} class="v2-news-card">
        <div class="v2-news-thumb">
          <img src="${item.image}" alt="${item.title}" />
          <div class="v2-news-hover"><span>了解更多</span></div>
        </div>
        <div class="v2-news-body">
          <div class="v2-news-date">${item.date}</div>
          <h3 class="v2-news-title">${item.title}</h3>
          <p class="v2-news-excerpt">${item.excerpt}</p>
        </div>
      </a>
    `;
  };

  const newsTrack = document.getElementById('v2NewsTrack');
  const prevNewsBtn = document.getElementById('v2PrevNews');
  const nextNewsBtn = document.getElementById('v2NextNews');

  if (newsTrack && window.V2_NEWS_ITEMS) {
    const homeNews = window.V2_NEWS_ITEMS.slice(0, 5);
    newsTrack.innerHTML = homeNews.map(buildNewsCard).join('');

    let newsOffset = 0;
    const getVisibleCount = () => (window.innerWidth <= 960 ? 1 : 3);

    const updateNewsSlide = () => {
      const visible = getVisibleCount();
      const maxOffset = Math.max(0, homeNews.length - visible);
      if (newsOffset > maxOffset) newsOffset = maxOffset;
      if (newsOffset < 0) newsOffset = 0;

      const firstCard = newsTrack.querySelector('.v2-news-card');
      const stepPx = firstCard ? firstCard.getBoundingClientRect().width + 24 : 0;
      newsTrack.style.transform = `translateX(-${newsOffset * stepPx}px)`;

      if (prevNewsBtn) prevNewsBtn.disabled = newsOffset === 0;
      if (nextNewsBtn) nextNewsBtn.disabled = newsOffset >= maxOffset;
    };

    prevNewsBtn?.addEventListener('click', () => {
      newsOffset = Math.max(0, newsOffset - 1);
      updateNewsSlide();
    });

    nextNewsBtn?.addEventListener('click', () => {
      const maxOffset = Math.max(0, homeNews.length - getVisibleCount());
      newsOffset = Math.min(maxOffset, newsOffset + 1);
      updateNewsSlide();
    });

    window.addEventListener('resize', updateNewsSlide);
    updateNewsSlide();
  }

  const newsAllGrid = document.getElementById('v2NewsAllGrid');
  if (newsAllGrid && window.V2_NEWS_ITEMS) {
    newsAllGrid.innerHTML = window.V2_NEWS_ITEMS.map(buildNewsCard).join('');
  }

  // 1-C. 智柏教育五大特色：焦點連動 + 側邊浮動亮點說明卡（不遮擋中央女學生）
  const featureHighlights = [
    { tag: '特色 01・科學記憶', stat: '20 題滾動水庫', desc: '間隔重複追蹤，熟練往後退、錯題高頻強化', pos: 'left: 36px; top: -22px;' },
    { tag: '特色 02・精準應考', stat: '10 組自訂題庫', desc: '考前鎖定月考範圍，清零淘汰不浪費時間', pos: 'left: 36px; top: 442px;' },
    { tag: '特色 03・遊戲動力', stat: '九宮格 × 卡牌', desc: '線上即時對戰與抽卡圖鑑，提高黏著度與主動性', pos: 'right: 36px; top: -22px;' },
    { tag: '特色 04・同儕陪伴', stat: '好友組隊打卡', desc: '呼朋引伴互相鼓勵，養成主動學習好習慣', pos: 'right: 36px; top: 442px;' },
    { tag: '特色 05・安心使用', stat: '低個資・跨裝置', desc: '免裝 App 網頁即用、絕不自動扣款、雙裝置同步', pos: 'left: calc(50% + 205px); top: 445px;' }
  ];

  const featuresWrap = document.getElementById('v2FeaturesInteractive');
  const featureItems = document.querySelectorAll('.v2-feature-item[data-feature-idx]');
  const featureCallout = document.getElementById('v2FeatureCallout');
  const calloutTag = document.getElementById('v2CalloutTag');
  const calloutStat = document.getElementById('v2CalloutStat');
  const calloutDesc = document.getElementById('v2CalloutDesc');
  let lockedFeatureIdx = null;

  const activateFeature = (idx) => {
    const info = featureHighlights[idx];
    if (!info || !featuresWrap || !featureCallout) return;
    featuresWrap.classList.add('has-active');
    featureItems.forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.featureIdx) === idx);
    });
    if (calloutTag) calloutTag.textContent = info.tag;
    if (calloutStat) calloutStat.textContent = info.stat;
    if (calloutDesc) calloutDesc.textContent = info.desc;
    featureCallout.setAttribute('style', info.pos);
    featureCallout.classList.add('visible');
  };

  const resetFeatures = () => {
    if (!featuresWrap || !featureCallout) return;
    featuresWrap.classList.remove('has-active');
    featureItems.forEach((el) => el.classList.remove('is-active'));
    featureCallout.classList.remove('visible');
  };

  featureItems.forEach((el) => {
    const idx = Number(el.dataset.featureIdx);
    el.addEventListener('mouseenter', () => activateFeature(idx));
    el.addEventListener('focus', () => activateFeature(idx));
    el.addEventListener('click', () => {
      if (lockedFeatureIdx === idx) {
        lockedFeatureIdx = null;
        resetFeatures();
      } else {
        lockedFeatureIdx = idx;
        activateFeature(idx);
      }
    });
  });

  featuresWrap?.addEventListener('mouseleave', () => {
    if (lockedFeatureIdx !== null) {
      activateFeature(lockedFeatureIdx);
    } else {
      resetFeatures();
    }
  });

  // 2. 數位學習產品總覽：右側方塊切換左側說明（維持左側原照片不動）
  const curriculumData = [
    {
      title: '成語文豪學院',
      desc: '導入萊特納系統（Leitner System）與 20 題滾動水庫，結合白話解釋、九宮格連線與抽卡牌收集，讓國語文學習像玩遊戲一樣有趣。',
      link: '../courses.html',
      btnText: '進入成語文豪學院',
      bg: '../assets/images/v2-curr-idiom.jpg'
    },
    {
      title: '英語啟航學院｜GEPT 全民英檢初級',
      desc: '聽、說、讀、寫四大題型分階訓練，搭配初級高頻字彙與即時錯題解析，幫助國小高年級與國中孩子穩健通過初級檢定。',
      link: '../courses.html',
      btnText: '進入英語啟航學院',
      bg: '../assets/images/v2-curr-idiom.jpg'
    },
    {
      title: '英語進階學院｜GEPT 全民英檢中級',
      desc: '進階閱讀理解、長篇聽力與文法字彙實戰演練，系統化補強應考弱點，協助學員向全民英檢中級穩步邁進（籌備上線中）。',
      link: '../contact.html#booking',
      btnText: '預約上線通知',
      bg: '../assets/images/v2-curr-idiom.jpg'
    },
    {
      title: '劍橋英語探險家｜Cambridge A1 Movers',
      desc: '對應劍橋兒童英語認證 Movers 級數，透過情境圖文與互動題型建立英語語感，讓國小學員輕鬆銜接國際檢定（籌備上線中）。',
      link: '../contact.html#booking',
      btnText: '預約上線通知',
      bg: '../assets/images/v2-curr-idiom.jpg'
    },
    {
      title: '劍橋英語飛行家｜Cambridge A2 Flyers',
      desc: '對應劍橋兒童英語認證 Flyers 級數，強化跨段落閱讀與生活情境溝通表達，為國中英語與進階檢定打下紮實基礎（籌備上線中）。',
      link: '../contact.html#booking',
      btnText: '預約上線通知',
      bg: '../assets/images/v2-curr-idiom.jpg'
    },
    {
      title: '智柏知識探索館｜免費學習資源',
      desc: '收錄「24 節氣探索樂園」、「互動式元素週期表」與「英語動詞三態記憶」等免費互動網頁工具，開瀏覽器即可直接探索學習。',
      link: '../courses.html#free-resources',
      btnText: '前往智柏知識探索館',
      bg: '../assets/images/v2-curr-idiom.jpg'
    }
  ];

  const showcaseEl = document.getElementById('v2CurrShowcase');
  const currTitle = document.getElementById('v2CurrTitle');
  const currDesc = document.getElementById('v2CurrDesc');
  const currBtn = document.getElementById('v2CurrBtn');
  const tiles = document.querySelectorAll('.v2-tile');

  const selectTile = (idx) => {
    const item = curriculumData[idx];
    if (!item) return;
    tiles.forEach((t, i) => t.classList.toggle('active', i === idx));
    if (showcaseEl) {
      showcaseEl.style.backgroundImage = `url('${item.bg}')`;
    }
    if (currTitle) currTitle.textContent = item.title;
    if (currDesc) currDesc.textContent = item.desc;
    if (currBtn) {
      currBtn.textContent = item.btnText;
      currBtn.setAttribute('href', item.link);
      if (item.external) {
        currBtn.setAttribute('target', '_blank');
        currBtn.setAttribute('rel', 'noopener noreferrer');
      } else {
        currBtn.removeAttribute('target');
        currBtn.removeAttribute('rel');
      }
    }
  };

  tiles.forEach((tile, idx) => {
    tile.addEventListener('click', () => selectTile(idx));
  });
  selectTile(0);

  // 3. 有口皆碑 & 學員榮譽榜（雙活頁切換 + 圖片點擊放大）
  const repTabs = document.querySelectorAll('.v2-rep-tab[data-rep-tab]');
  const repPanels = {
    feedback: document.getElementById('rep-panel-feedback'),
    honor: document.getElementById('rep-panel-honor')
  };

  repTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.repTab;
      repTabs.forEach((t) => {
        const isActive = t.dataset.repTab === target;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
      Object.entries(repPanels).forEach(([key, panel]) => {
        if (!panel) return;
        const isMatch = key === target;
        panel.classList.toggle('active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });

  // 3b. 家長回饋卡片：滑入展開後維持高度不縮回，離開 #reputation 區塊才收合
  const repSection = document.getElementById('reputation');
  const repItems = document.querySelectorAll('.v2-rep-item');

  const openRepItem = (targetItem) => {
    repItems.forEach((el) => el.classList.toggle('is-open', el === targetItem));
    repSection?.classList.add('rep-engaged');
  };

  const resetRepItems = () => {
    repItems.forEach((el) => el.classList.remove('is-open'));
    repSection?.classList.remove('rep-engaged');
  };

  repItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        openRepItem(item);
      }
    });
    item.addEventListener('click', (e) => {
      if (e.target.closest('img')) return;
      const wasOpen = item.classList.contains('is-open');
      if (wasOpen) {
        item.classList.remove('is-open');
      } else {
        openRepItem(item);
      }
    });
  });

  repSection?.addEventListener('mouseleave', () => {
    resetRepItems();
  });

  const lightbox = document.getElementById('v2Lightbox');
  const lightboxImg = document.getElementById('v2LightboxImg');
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.src = '';
  };

  document.querySelectorAll('.v2-rep-shot img, .v2-cert-frame img').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '放大檢視';
      lightbox.hidden = false;
    });
  });

  lightbox?.querySelector('.v2-lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });
});
