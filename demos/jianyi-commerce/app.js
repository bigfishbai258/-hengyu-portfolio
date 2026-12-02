// 见艺造物 × 见艺云台 · 极简摄影主导 & 双端实时联动逻辑
(function () {
  'use strict';

  const PATTERNS = [
    { id: 'peony_red', name: '双鹊牡丹 · 朱红剪纸', craft: '中国剪纸', workshop: '扬州张华林工坊', img: 'assets/patterns/pattern_peony_red.jpg' },
    { id: 'peony_indigo', name: '双鹊牡丹 · 靛蓝印染', craft: '蓝印花布', workshop: '南通吴元新蓝染坊', img: 'assets/patterns/pattern_peony_indigo.jpg' },
    { id: 'peony_gold', name: '双鹊牡丹 · 暗金皮影', craft: '皮影戏', workshop: '华县汪氏皮影工坊', img: 'assets/patterns/pattern_peony_gold.png' },
    { id: 'plum_red', name: '寒梅报春 · 朱红窗花', craft: '中国剪纸', workshop: '扬州张华林工坊', img: 'assets/patterns/pattern_plum_red.jpg' },
    { id: 'plum_indigo', name: '素梅缠枝 · 草木靛染', craft: '蓝印花布', workshop: '南通吴元新蓝染坊', img: 'assets/patterns/pattern_plum_indigo.png' },
    { id: 'crane_gold', name: '松鹤延年 · 暖光刻皮', craft: '皮影戏', workshop: '华县汪氏皮影工坊', img: 'assets/patterns/pattern_crane_gold.jpg' },
  ];

  const CARRIERS = [
    { id: 'fan', name: '宣纸团扇', basePrice: 168, customFee: 30, bg: 'assets/prod_fan_peony.jpg' },
    { id: 'tote', name: '蓝染托特包', basePrice: 238, customFee: 30, bg: 'assets/prod_tote_indigo.jpg' },
    { id: 'lamp', name: '皮影暖光灯', basePrice: 298, customFee: 40, bg: 'assets/prod_lantern_shadow.jpg' },
  ];

  const PRODUCTS = [
    {
      id: 'p_fan',
      name: '双鹊牡丹团扇',
      category: '中国剪纸',
      price: 168,
      sold: 428,
      stock: 36,
      img: 'assets/prod_fan_peony.jpg',
      defaultPattern: 'peony_red',
      specs: [
        { label: '宣纸标准礼盒', price: 168 },
        { label: '双面轻定制（含篆印）', price: 198, isCustom: true }
      ]
    },
    {
      id: 'p_tote',
      name: '蓝印花布托特包',
      category: '蓝印花布',
      price: 238,
      sold: 312,
      stock: 19,
      img: 'assets/prod_tote_indigo.jpg',
      defaultPattern: 'plum_indigo',
      specs: [
        { label: '素梅缠枝 · 标准款', price: 238 },
        { label: '双鹊蓝印 · 定制挂牌', price: 268, isCustom: true }
      ]
    },
    {
      id: 'p_lantern',
      name: '一幕皮影暖光灯',
      category: '皮影戏',
      price: 298,
      sold: 189,
      stock: 12,
      img: 'assets/prod_lantern_shadow.jpg',
      defaultPattern: 'peony_gold',
      specs: [
        { label: '旦角暖光礼盒', price: 298 },
        { label: '双角色可替换典藏盒', price: 358 }
      ]
    },
    {
      id: 'p_scarf',
      name: '木版年画真丝巾',
      category: '木版年画',
      price: 328,
      sold: 96,
      stock: 24,
      img: 'assets/prod_woodblock_scarf.jpg',
      defaultPattern: 'plum_red',
      specs: [
        { label: '65cm 宣纸礼盒', price: 328 },
        { label: '90cm 火漆典藏盒', price: 428 }
      ]
    },
    {
      id: 'p_guqin',
      name: '大漆古琴茶席',
      category: '古琴',
      price: 268,
      sold: 74,
      stock: 8,
      img: 'assets/prod_guqin_mat.jpg',
      defaultPattern: 'crane_gold',
      specs: [
        { label: '栗壳大漆 · 90cm', price: 268 },
        { label: '黑金琴弦 · 120cm', price: 348 }
      ]
    }
  ];

  const WORKSHOPS = [
    {
      id: 'w_indigo',
      title: '蓝印花布古法扎染',
      city: '上海 · 静安工坊',
      address: '上海市静安区愚园路 688 号 2F',
      category: '蓝印花布',
      teacher: '吴岚',
      price: 198,
      seatsLeft: 3,
      seatsTotal: 12,
      img: 'assets/workshop_indigo_real.jpg',
      slots: ['周六 14:00', '周日 10:30', '周日 15:00']
    },
    {
      id: 'w_papercut',
      title: '双鹊牡丹传统剪纸课',
      city: '杭州 · 西湖工坊',
      address: '杭州市西湖区南山路 142 号',
      category: '中国剪纸',
      teacher: '张华林',
      price: 158,
      seatsLeft: 5,
      seatsTotal: 10,
      img: 'assets/workshop_papercut_real.jpg',
      slots: ['周六 10:00', '周六 15:00', '周日 14:00']
    },
    {
      id: 'w_shadow',
      title: '陕西皮影敷彩沙龙',
      city: '苏州 · 平江工坊',
      address: '苏州市姑苏区平江路 218 号',
      category: '皮影戏',
      teacher: '汪志远',
      price: 228,
      seatsLeft: 4,
      seatsTotal: 8,
      img: 'assets/workshop_shadow_real.jpg',
      slots: ['周六 19:00', '周日 16:30']
    }
  ];

  const state = {
    stageMode: 'dual',
    dashView: 'overview',
    dateRange: 'today',
    mpTab: 'shop',
    mpCategory: '全部',
    mpSearch: '',
    mpOrderDetailId: null,
    mpMineOrderFilter: 'all', // all | pending | crafting | shipped | booked | refund
    heroIdx: 0,
    wsIdx: 0,
    couponClaimed: false,
    couponUsed: false,
    cart: [],
    customDraft: {
      carrierId: 'fan',
      patternId: 'peony_red',
      sealText: '晴川秋水 · 晚晴制',
      buyerName: '林清歌',
      address: '上海市静安区常熟路 168 号 502 室'
    },
    orderFilter: 'all',
    selectedOrderId: 'JY-20261130-0842',
    metrics: {
      todayMerchGmv: 22180,
      todayWorkshopGmv: 6460,
      todayOrders: 142,
      customOrdersCount: 65,
      workshopBooked: 40,
      workshopVerified: 37,
      couponClaimedTotal: 195,
      couponUsedTotal: 68
    },
    trend7d: [
      { day: '11/24', merch: 14200, workshop: 4200 },
      { day: '11/25', merch: 16800, workshop: 4900 },
      { day: '11/26', merch: 15100, workshop: 5400 },
      { day: '11/27', merch: 21400, workshop: 6200 },
      { day: '11/28', merch: 19800, workshop: 7600 },
      { day: '11/29', merch: 24800, workshop: 8400 },
      { day: '今日', merch: 22180, workshop: 6460 }
    ],
    ipRank: [
      { category: '蓝印花布', img: 'assets/prod_tote_indigo.jpg', gmv: 64280, rate: 38.6, color: '#27496D' },
      { category: '中国剪纸', img: 'assets/prod_fan_peony.jpg', gmv: 52430, rate: 34.2, color: '#9A3324' },
      { category: '皮影戏', img: 'assets/prod_lantern_shadow.jpg', gmv: 38900, rate: 29.5, color: '#AE6B1F' },
      { category: '木版年画', img: 'assets/prod_woodblock_scarf.jpg', gmv: 29150, rate: 26.1, color: '#7D4E3B' },
      { category: '古琴', img: 'assets/prod_guqin_mat.jpg', gmv: 18600, rate: 22.8, color: '#5C534B' }
    ],
    orders: [
      {
        id: 'JY-20261130-0842',
        shortNo: '0842',
        time: '14:18',
        fullTime: '2026-11-30 14:18:22',
        type: 'custom',
        category: '中国剪纸',
        title: '双鹊牡丹团扇 · 轻定制',
        spec: '宣纸镂空 · 篆印定制',
        thumb: 'assets/prod_fan_peony.jpg',
        buyer: '苏晚晴',
        phone: '138****9201',
        address: '上海市徐汇区安福路 168 号 302 室',
        status: 'pending',
        stageStep: 1,
        subtotal: 198,
        discount: 30,
        paid: 168,
        patternId: 'peony_red',
        sealText: '晴川秋水 · 晚晴制',
        workshopGroup: '扬州张华林工坊',
        trackingNo: '',
        verifyCode: '',
        isMine: true,
        isNew: false
      },
      {
        id: 'JY-20261130-0839',
        shortNo: '0839',
        time: '13:52',
        type: 'merch',
        category: '蓝印花布',
        title: '蓝印花布托特包',
        spec: '素梅缠枝 · 标准款',
        thumb: 'assets/prod_tote_indigo.jpg',
        buyer: '陆云深',
        phone: '186****3310',
        address: '杭州市西湖区曙光路 89 号',
        status: 'crafting',
        stageStep: 2,
        subtotal: 238,
        discount: 0,
        paid: 238,
        patternId: 'plum_indigo',
        sealText: '南通原厂素标',
        workshopGroup: '南通吴元新蓝染坊',
        trackingNo: '',
        verifyCode: '',
        isMine: false,
        isNew: false
      },
      {
        id: 'JY-20261130-0831',
        shortNo: '0831',
        time: '12:40',
        fullTime: '2026-11-30 12:40:15',
        type: 'workshop',
        category: '蓝印花布',
        title: '蓝印花布古法扎染',
        spec: '周六 14:00 · 2 席',
        thumb: 'assets/workshop_indigo_real.jpg',
        buyer: '陈芷若',
        phone: '159****8823',
        address: '上海 · 静安工坊（愚园路 688 号）',
        status: 'booked',
        stageStep: 2,
        subtotal: 396,
        discount: 39.6,
        paid: 356.4,
        patternId: 'peony_indigo',
        sealText: '核销码 JY842916',
        workshopGroup: '上海静安工坊 · 吴岚',
        trackingNo: '',
        verifyCode: 'JY842916',
        isMine: true,
        isNew: false
      },
      {
        id: 'JY-20261130-0815',
        shortNo: '0815',
        time: '11:15',
        type: 'custom',
        category: '皮影戏',
        title: '一幕皮影暖光灯',
        spec: '双角色透片 · 刻铭款',
        thumb: 'assets/prod_lantern_shadow.jpg',
        buyer: '林见深',
        phone: '139****1044',
        address: '北京市朝阳区三里屯北街 22 号',
        status: 'crafting',
        stageStep: 3,
        subtotal: 358,
        discount: 30,
        paid: 328,
        patternId: 'peony_gold',
        sealText: '灯火可亲 · 见深藏',
        workshopGroup: '华县汪氏皮影工坊',
        trackingNo: '',
        verifyCode: '',
        isMine: false,
        isNew: false
      },
      {
        id: 'JY-20261130-0752',
        shortNo: '0752',
        time: '09:48',
        type: 'merch',
        category: '木版年画',
        title: '木版年画真丝巾',
        spec: '65cm 宣纸礼盒',
        thumb: 'assets/prod_woodblock_scarf.jpg',
        buyer: '顾念慈',
        phone: '177****6092',
        address: '苏州市姑苏区十全街 410 号',
        status: 'shipped',
        stageStep: 4,
        subtotal: 328,
        discount: 0,
        paid: 328,
        patternId: 'plum_red',
        sealText: '桃花坞套色木刻',
        workshopGroup: '苏州桃花坞文创仓',
        trackingNo: 'SF1628904512388',
        verifyCode: '',
        isMine: false,
        isNew: false
      }
    ]
  };

  const fmtMoney = (n) => '¥' + Number(n).toLocaleString('zh-CN', { minimumFractionDigits: Number.isInteger(n) ? 0 : 1, maximumFractionDigits: 1 });
  const nowTimeStr = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  function showToast(msg, variant = 'cinnabar') {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast' + (variant === 'jade' ? ' jade' : '');
    el.innerHTML = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(16px)';
      el.style.transition = 'all 0.22s ease';
      setTimeout(() => el.remove(), 240);
    }, 3200);
  }

  function statusInfo(status) {
    const map = {
      pending: { text: '待接单', cls: 'pending', mpText: '待接单', mpDesc: '已付款，等待非遗工坊接单排产' },
      crafting: { text: '手作中', cls: 'crafting', mpText: '工坊制作中', mpDesc: '非遗传承工坊正在精工手作与质检' },
      shipped: { text: '已发货', cls: 'shipped', mpText: '顺丰在途', mpDesc: '定制礼盒已由顺丰特快发出，请注意查收' },
      completed: { text: '已完成', cls: 'completed', mpText: '交易完成', mpDesc: '已确认收货，感谢支持中国非遗手艺' },
      booked: { text: '待核销', cls: 'booked', mpText: '待到店核销', mpDesc: '席位已锁定，到店出示 8 位核销码即可签到' },
      verified: { text: '已核销', cls: 'verified', mpText: '已完成体验', mpDesc: '已到店核销签到，期待您的手作分享' },
      refunding: { text: '退款待审', cls: 'refunding', mpText: '退款审核中', mpDesc: '退款申请已提交，主理人审核通过后原路退回' },
      refunded: { text: '已退款', cls: 'refunded', mpText: '已退款', mpDesc: '款项已原路退回至您的微信零钱账户' }
    };
    return map[status] || map.pending;
  }

  function flashKpis() {
    setTimeout(() => {
      document.querySelectorAll('.kpi-card').forEach((c) => {
        c.classList.add('flash');
        setTimeout(() => c.classList.remove('flash'), 900);
      });
    }, 40);
  }

  // ==================== 统一下单同步引擎 ====================
  function createSyncedOrder(payload) {
    const nextNum = 843 + (state.orders.length - 5);
    const shortNo = String(nextNum).padStart(4, '0');
    const orderId = `JY-20261130-${shortNo}`;
    const isWs = payload.type === 'workshop';
    const verifyCode = isWs ? 'JY' + Math.floor(100000 + Math.random() * 899999) : '';

    const nowD = new Date();
    const fullTime = `2026-11-30 ${String(nowD.getHours()).padStart(2, '0')}:${String(nowD.getMinutes()).padStart(2, '0')}:${String(nowD.getSeconds()).padStart(2, '0')}`;
    const newOrder = {
      id: orderId,
      shortNo,
      time: nowTimeStr(),
      fullTime,
      type: payload.type,
      category: payload.category,
      title: payload.title,
      spec: payload.spec,
      thumb: payload.thumb,
      buyer: payload.buyer || '林清歌',
      phone: '136****6820',
      address: payload.address || '上海市静安区常熟路 168 号 502 室',
      status: isWs ? 'booked' : 'pending',
      stageStep: isWs ? 2 : 1,
      subtotal: payload.subtotal,
      discount: payload.discount,
      paid: payload.paid,
      patternId: payload.patternId || 'peony_red',
      sealText: isWs ? `核销码 ${verifyCode}` : (payload.sealText || '非遗标准礼盒'),
      workshopGroup: payload.workshopGroup || '扬州张华林工坊',
      trackingNo: '',
      verifyCode,
      isMine: true,
      isNew: true
    };

    state.orders.forEach((o) => { o.isNew = false; });
    state.orders.unshift(newOrder);
    state.selectedOrderId = newOrder.id;
    state.orderFilter = 'all';

    state.metrics.todayOrders += 1;
    if (isWs) {
      state.metrics.todayWorkshopGmv += payload.paid;
      state.metrics.workshopBooked += payload.seats || 1;
      state.trend7d[state.trend7d.length - 1].workshop += payload.paid;
    } else {
      state.metrics.todayMerchGmv += payload.paid;
      if (payload.type === 'custom') state.metrics.customOrdersCount += 1;
      state.trend7d[state.trend7d.length - 1].merch += payload.paid;
    }
    if (payload.usedCoupon) {
      state.metrics.couponUsedTotal += 1;
      state.couponUsed = true;
    }

    const ipRow = state.ipRank.find((r) => r.category === payload.category);
    if (ipRow) {
      ipRow.gmv += payload.paid;
      ipRow.rate = Math.min(49.8, Number((ipRow.rate + 0.3).toFixed(1)));
      state.ipRank.sort((a, b) => b.gmv - a.gmv);
    }

    if (payload.productId) {
      const prod = PRODUCTS.find((p) => p.id === payload.productId);
      if (prod) {
        prod.sold += payload.qty || 1;
        prod.stock = Math.max(1, prod.stock - (payload.qty || 1));
      }
    }
    if (payload.workshopId) {
      const ws = WORKSHOPS.find((w) => w.id === payload.workshopId);
      if (ws) ws.seatsLeft = Math.max(0, ws.seatsLeft - (payload.seats || 1));
    }

    closeMpSheet();
    state.mpTab = 'mine';
    state.mpOrderDetailId = newOrder.id;
    state.dashView = 'overview';
    renderAll();
    flashKpis();
    showToast(`<strong>新订单已同步至云台</strong> · #${shortNo} ${newOrder.title} ${fmtMoney(newOrder.paid)}`, 'jade');
  }

  // ==================== LEFT: 微信小程序渲染 ====================
  function renderMobile() {
    document.querySelectorAll('#mpTabbar .mp-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mptab === state.mpTab);
    });
    const body = document.getElementById('mpBody');
    if (state.mpTab === 'shop') body.innerHTML = renderMpShop();
    else if (state.mpTab === 'workshops') body.innerHTML = renderMpWorkshops();
    else if (state.mpTab === 'bag') body.innerHTML = renderMpBag();
    else body.innerHTML = renderMpMine();
    bindMobileEvents();
  }

  function renderProductCardsHtml() {
    const q = state.mpSearch.trim();
    const filtered = PRODUCTS.filter((p) => {
      const matchCat = state.mpCategory === '全部' || p.category === state.mpCategory;
      const matchQ = !q || p.name.includes(q) || p.category.includes(q);
      return matchCat && matchQ;
    });
    if (filtered.length === 0) {
      return '<div style="text-align:center;padding:34px 0;color:var(--ink-muted);font-size:12.5px;">暂无匹配造物</div>';
    }
    return filtered.map((p) => `
      <article class="prod-card" data-pid="${p.id}">
        <img src="${p.img}" alt="${p.name}" />
        <div class="prod-gradient-overlay">
          <div>
            <div class="prod-name">${p.name}</div>
            <div class="prod-price tabular">¥${p.price}</div>
          </div>
          <button class="ios-action-pill" data-quickadd="${p.id}">购入</button>
        </div>
      </article>
    `).join('');
  }

  function updateProductListOnly() {
    // Only refresh category tabs & product list — keep Hero & Workshop carousels completely untouched!
    document.querySelectorAll('#catTabsContainer .cat-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === state.mpCategory);
    });
    const grid = document.getElementById('prodGridContainer');
    if (grid) {
      grid.innerHTML = renderProductCardsHtml();
      bindProductCardEvents();
    }
  }

  function updateBagBadgeOnly() {
    const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
    const tabBadge = document.getElementById('tabBagBadge');
    if (tabBadge) {
      if (cartCount > 0) {
        tabBadge.textContent = cartCount;
        tabBadge.style.display = 'grid';
      } else {
        tabBadge.style.display = 'none';
      }
    }
  }

  function renderMpShop() {
    const cats = ['全部', '中国剪纸', '蓝印花布', '皮影戏', '木版年画', '古琴'];
    const showCouponBar = !state.couponUsed;

    return `
      <div class="mp-top-tools">
        <div class="mp-search">
          <input id="mpSearchInput" type="text" placeholder="搜索团扇、蓝染托特包、皮影灯" value="${state.mpSearch}" />
        </div>
      </div>

      ${showCouponBar ? `
        <button class="mp-coupon-bar ${state.couponClaimed ? 'claimed' : ''}" id="btnClaimCoupon" style="width:100%;">
          <span>新人礼券 · 满 199 减 30</span>
          <span>${state.couponClaimed ? '已领取' : '领取 →'}</span>
        </button>
      ` : ''}

      <!-- Independent All-Products Left-Sliding Carousel -->
      <div class="carousel-shell hero-carousel-shell" id="heroCarousel">
        <div class="carousel-track" id="heroTrack" style="transform:translateX(-${state.heroIdx * 100}%);">
          ${PRODUCTS.map((p, idx) => `
            <div class="carousel-slide ${idx === state.heroIdx ? 'is-active' : ''}" data-heropid="${p.id}">
              <img src="${p.img}" alt="${p.name}" />
              <div class="mp-hero-scrim">
                <div class="mp-hero-row">
                  <div>
                    <div class="mp-hero-title rise-text">${p.name}</div>
                    <div class="mp-hero-price tabular rise-text rise-text-delay">¥${p.price} · ${p.category}</div>
                  </div>
                  <button class="btn-glass rise-text rise-text-delay" data-herodetail="${p.id}">看详情</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="carousel-dots">
          ${PRODUCTS.map((_, idx) => `<button class="c-dot ${idx === state.heroIdx ? 'active' : ''}" data-herodot="${idx}" aria-label="广告 ${idx + 1}"></button>`).join('')}
        </div>
      </div>

      <!-- Editorial Category Tabs (Updates Product Grid Only!) -->
      <div class="cat-tabs" id="catTabsContainer">
        ${cats.map((c) => `<button class="cat-tab ${state.mpCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
      </div>

      <!-- Single-Column Seamless Full-Bleed Apple iOS Product Cards -->
      <div class="prod-grid" id="prodGridContainer">
        ${renderProductCardsHtml()}
      </div>

      <!-- Independent Left-Sliding Workshop Carousel -->
      <div class="mp-section-label">
        <span class="mp-section-title">周末工坊</span>
        <button class="mp-section-more" id="btnMoreWorkshops">全部门店 ›</button>
      </div>
      <div class="carousel-shell ws-carousel-shell" id="wsCarousel">
        <div class="carousel-track" id="wsTrack" style="transform:translateX(-${state.wsIdx * 100}%);">
          ${WORKSHOPS.map((w, idx) => `
            <div class="carousel-slide ${idx === state.wsIdx ? 'is-active' : ''}" data-bookws="${w.id}">
              <img src="${w.img}" alt="${w.title}" />
              <div class="ws-hero-scrim">
                <span class="ws-top-tag">${w.city} · 余 ${w.seatsLeft} 席</span>
                <div class="ws-bottom-row">
                  <div>
                    <div class="ws-hero-title rise-text">${w.title}</div>
                    <div class="ws-hero-sub tabular rise-text rise-text-delay">¥${w.price}/人 · 双人 9 折</div>
                  </div>
                  <span class="btn-glass rise-text rise-text-delay">预约</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="carousel-dots">
          ${WORKSHOPS.map((_, idx) => `<button class="c-dot ${idx === state.wsIdx ? 'active' : ''}" data-wsdot="${idx}" aria-label="工坊 ${idx + 1}"></button>`).join('')}
        </div>
      </div>
    `;
  }

  function renderWorkshopBanner(w) {
    return `
      <div class="ws-hero-card" data-bookws="${w.id}">
        <img src="${w.img}" alt="${w.title}" />
        <div class="ws-hero-scrim">
          <span class="ws-top-tag">${w.city} · 余 ${w.seatsLeft} 席</span>
          <div class="ws-bottom-row">
            <div>
              <div class="ws-hero-title">${w.title}</div>
              <div class="ws-hero-sub tabular">¥${w.price}/人 · 双人 9 折</div>
            </div>
            <span class="btn-glass">预约</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderMpWorkshops() {
    return `
      <div class="mp-section-label" style="margin-top:4px;">
        <span class="mp-section-title">线下非遗工坊</span>
        <span class="mp-section-more">到店核销</span>
      </div>
      ${WORKSHOPS.map((w) => renderWorkshopBanner(w)).join('')}
    `;
  }

  function renderMpBag() {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const needMore = Math.max(0, 199 - subtotal);
    const canCoupon = state.couponClaimed && !state.couponUsed && subtotal >= 199;
    const discount = canCoupon ? 30 : 0;
    const paid = Math.max(0, subtotal - discount);

    return `
      <div class="mp-section-label" style="margin-top:4px;">
        <span class="mp-section-title">购物袋</span>
        ${state.cart.length > 0 ? `<span class="mp-section-more tabular">共 ${state.cart.reduce((s, i) => s + i.qty, 0)} 件</span>` : ''}
      </div>

      ${state.cart.length === 0 ? `
        <div class="mine-card" style="text-align:center;padding:34px 16px;">
          <div class="serif" style="font-size:15px;font-weight:700;color:var(--ink);margin-bottom:6px;">购物袋还是空的</div>
          <div style="font-size:12px;color:var(--ink-muted);margin-bottom:16px;">挑一件非遗好物，满 199 可享新人立减 30</div>
          <button class="btn-cinnabar pill" id="btnGoShopFromBag">去逛逛造物</button>
        </div>
        <div class="mp-section-label" style="margin-top:18px;">
          <span class="mp-section-title">猜你喜欢</span>
        </div>
        <div class="prod-grid" id="bagRecGrid">
          ${PRODUCTS.slice(0, 2).map((p) => `
            <article class="prod-card" data-pid="${p.id}">
              <img src="${p.img}" alt="${p.name}" />
              <div class="prod-gradient-overlay">
                <div>
                  <div class="prod-name">${p.name}</div>
                  <div class="prod-price tabular">¥${p.price}</div>
                </div>
                <button class="ios-action-pill" data-quickadd="${p.id}">购入</button>
              </div>
            </article>
          `).join('')}
        </div>
      ` : `
        ${needMore > 0 ? `
          <div class="mp-coupon-bar" style="cursor:default;">
            <span>再凑 ${fmtMoney(needMore)} 可用新人满 199 减 30</span>
            <button id="btnGoShopFromBag" style="color:var(--cinnabar);font-weight:700;">去凑单 ›</button>
          </div>
        ` : ''}
        <div class="mine-card">
          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:14px;">
            ${state.cart.map((item, idx) => `
              <div style="display:flex;gap:11px;align-items:center;">
                <img src="${item.img}" style="width:62px;height:62px;border-radius:11px;object-fit:cover;flex-shrink:0;" />
                <div style="flex:1;min-width:0;">
                  <div class="serif" style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${item.specLabel}</div>
                  <div class="tabular" style="font-size:14px;color:var(--cinnabar);font-weight:700;margin-top:4px;">¥${item.price}</div>
                </div>
                <div style="display:flex;align-items:center;gap:7px;">
                  <button class="sheet-close" style="width:24px;height:24px;" data-bagdec="${idx}">-</button>
                  <span class="tabular" style="font-size:12.5px;font-weight:600;">${item.qty}</span>
                  <button class="sheet-close" style="width:24px;height:24px;" data-baginc="${idx}">+</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="detail-kv" style="margin-bottom:14px;">
            <div class="kv-row"><span>商品总额</span><strong class="tabular">${fmtMoney(subtotal)}</strong></div>
            <div class="kv-row"><span>满减优惠</span><strong class="tabular" style="color:var(--cinnabar);">-${fmtMoney(discount)}</strong></div>
            <div class="kv-row"><span>运费</span><strong>免运费（顺丰包邮）</strong></div>
            <div class="kv-total"><span>合计</span><span class="kv-total-num tabular">${fmtMoney(paid)}</span></div>
          </div>
          <button class="btn-cinnabar full" id="btnBagCheckout">微信支付 ${fmtMoney(paid)}</button>
        </div>
      `}
    `;
  }

  function renderMpOrderDetail(o) {
    const st = statusInfo(o.status);
    const isWs = o.type === 'workshop';
    const cardTone =
      o.status === 'shipped' || o.status === 'verified' || o.status === 'completed' ? 'jade'
      : o.status === 'refunding' ? 'amber'
      : o.status === 'refunded' ? 'muted' : '';

    const stepLabels = isWs
      ? ['预约付款', '核销码下发', '到店签到', '体验完成']
      : ['买家付款', '工坊排产', '顺丰发货', '确认收货'];

    const canRefund = ['pending', 'crafting', 'booked', 'shipped'].includes(o.status);
    const canConfirmReceive = o.status === 'shipped';

    return `
      <div class="mp-detail-nav">
        <button class="mp-back-btn" id="btnBackToOrders">‹ 返回订单列表</button>
        <span style="font-size:11.5px;color:var(--ink-muted);">订单详情</span>
      </div>

      <div class="mp-od-status-card ${cardTone}">
        <div class="serif" style="font-size:18px;font-weight:700;letter-spacing:0.03em;">${st.mpText}</div>
        <div style="font-size:11.5px;opacity:0.86;margin-top:4px;line-height:1.5;">${st.mpDesc}</div>
      </div>

      ${o.status !== 'refunded' && o.status !== 'refunding' ? `
        <div class="mp-od-card" style="padding:10px 12px 12px;">
          <div class="h-timeline" style="padding:4px 0 0;">
            ${stepLabels.map((lbl, idx) => {
              const stepNum = idx + 1;
              const isAllDone = o.status === 'completed' || o.status === 'verified';
              const cls = isAllDone || stepNum < o.stageStep ? 'done' : stepNum === o.stageStep ? 'current' : 'todo';
              return `
                <div class="h-step ${cls}">
                  <div class="h-dot"></div>
                  <div class="h-label">${lbl}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 收货地址 / 工坊门店与核销码 -->
      <div class="mp-od-card">
        <div class="mp-od-card-title">${isWs ? '预约门店与核销码' : '收货与物流信息'}</div>
        ${o.trackingNo ? `
          <div class="mp-od-info-row" style="padding-bottom:8px;margin-bottom:6px;border-bottom:1px solid var(--hairline);">
            <span>顺丰特快</span>
            <strong class="tabular" style="color:var(--jade);">${o.trackingNo}<button class="mp-copy-btn" data-copytext="${o.trackingNo}">复制</button></strong>
          </div>
        ` : ''}
        <div style="font-size:13px;font-weight:700;color:var(--ink);">${o.buyer} <span class="tabular" style="font-weight:500;color:var(--ink-muted);margin-left:4px;">${o.phone}</span></div>
        <div style="font-size:11.5px;color:var(--ink-secondary);margin-top:3px;">${o.address}</div>
        ${isWs && o.verifyCode ? `
          <div class="mp-qr-ticket" style="margin-top:10px;">
            <div>
              <div style="font-size:10.5px;color:var(--ink-muted);">到店电子核销码</div>
              <div class="tabular" style="font-size:16px;font-weight:700;color:var(--indigo);letter-spacing:0.1em;">${o.verifyCode}</div>
            </div>
            <button class="mp-copy-btn" data-copytext="${o.verifyCode}">复制核销码</button>
          </div>
        ` : ''}
      </div>

      <!-- 商品与费用明细 -->
      <div class="mp-od-card">
        <div class="mp-od-card-title">${o.workshopGroup}</div>
        <div style="display:flex;gap:11px;align-items:center;padding-bottom:11px;border-bottom:1px solid var(--hairline);margin-bottom:9px;">
          <img src="${o.thumb}" alt="${o.title}" style="width:66px;height:66px;border-radius:11px;object-fit:cover;flex-shrink:0;" />
          <div style="flex:1;min-width:0;">
            <div class="serif" style="font-size:14px;font-weight:700;">${o.title}</div>
            <div style="font-size:11.5px;color:var(--ink-muted);margin-top:3px;">${o.spec}</div>
            ${o.type === 'custom' ? `<div style="font-size:11px;color:var(--cinnabar);margin-top:3px;">篆印落款：${o.sealText}</div>` : ''}
          </div>
          <div class="tabular" style="font-size:13.5px;font-weight:700;">${fmtMoney(o.subtotal)}</div>
        </div>
        <div class="mp-od-info-row"><span>商品总价</span><strong class="tabular">${fmtMoney(o.subtotal)}</strong></div>
        <div class="mp-od-info-row"><span>优惠抵扣</span><strong class="tabular" style="color:var(--cinnabar);">-${fmtMoney(o.discount)}</strong></div>
        <div class="mp-od-info-row"><span>运费</span><strong>免运费（顺丰包邮）</strong></div>
        <div class="mp-od-info-row" style="margin-top:4px;padding-top:8px;border-top:1px dashed var(--hairline-strong);">
          <span style="font-weight:700;color:var(--ink);">${o.status === 'refunded' ? '已退金额' : '实付款'}</span>
          <strong class="serif tabular" style="font-size:18px;color:var(--cinnabar);">${fmtMoney(o.paid)}</strong>
        </div>
      </div>

      <!-- 淘宝式订单信息卡片 -->
      <div class="mp-od-card">
        <div class="mp-od-card-title">订单信息</div>
        <div class="mp-od-info-row">
          <span>订单编号</span>
          <strong class="tabular">${o.id}<button class="mp-copy-btn" data-copytext="${o.id}">复制</button></strong>
        </div>
        <div class="mp-od-info-row"><span>下单时间</span><strong class="tabular">${o.fullTime || ('2026-11-30 ' + o.time + ':00')}</strong></div>
        <div class="mp-od-info-row"><span>支付方式</span><strong>微信支付</strong></div>
        ${o.refundReason ? `
          <div class="mp-od-info-row" style="border-top:1px solid var(--hairline);margin-top:4px;padding-top:8px;">
            <span>退款原因</span>
            <strong style="color:#C2410C;">${o.refundReason}</strong>
          </div>
          <div class="mp-od-info-row">
            <span>申请时间</span>
            <strong class="tabular">${o.refundTime || '刚刚'}</strong>
          </div>
        ` : ''}
      </div>

      <!-- 底部操作区（退款 / 取消退款 / 确认收货 / 客服 / 再来一单） -->
      <div class="mp-od-actions">
        <button class="btn-paper" id="btnOdService" style="padding:8px 13px;font-size:12px;">联系客服</button>
        ${canRefund ? `<button class="btn-paper" id="btnOdRefund" data-oid="${o.id}" style="padding:8px 13px;font-size:12px;">申请退款</button>` : ''}
        ${o.status === 'refunding' ? `<button class="btn-paper" id="btnOdCancelRefund" data-oid="${o.id}" style="padding:8px 13px;font-size:12px;border-color:var(--cinnabar);color:var(--cinnabar);">撤销退款</button>` : ''}
        ${canConfirmReceive ? `<button class="btn-cinnabar pill" id="btnOdReceive" data-oid="${o.id}">确认收货</button>` : ''}
        ${(o.status === 'refunded' || o.status === 'completed' || o.status === 'verified') ? `<button class="btn-cinnabar pill" id="btnOdRebuy">再次购买</button>` : ''}
      </div>
    `;
  }

  function renderMpMine() {
    if (state.mpOrderDetailId) {
      const detailOrder = state.orders.find((o) => o.id === state.mpOrderDetailId);
      if (detailOrder) return renderMpOrderDetail(detailOrder);
      state.mpOrderDetailId = null;
    }

    const mineAll = state.orders.filter((o) => o.isMine);
    const cntPending = mineAll.filter((o) => o.status === 'pending').length;
    const cntCrafting = mineAll.filter((o) => o.status === 'crafting').length;
    const cntShipped = mineAll.filter((o) => o.status === 'shipped').length;
    const cntBooked = mineAll.filter((o) => o.status === 'booked').length;
    const cntRefund = mineAll.filter((o) => o.status === 'refunding' || o.status === 'refunded').length;

    const filteredMine = mineAll.filter((o) => {
      if (state.mpMineOrderFilter === 'all') return true;
      if (state.mpMineOrderFilter === 'refund') return o.status === 'refunding' || o.status === 'refunded';
      return o.status === state.mpMineOrderFilter;
    });

    const couponCount = state.couponClaimed && !state.couponUsed ? 1 : 0;

    return `
      <!-- 淘宝风顶部会员资产卡 -->
      <div class="mine-profile-card">
        <div class="mine-profile-top">
          <div class="mine-avatar">林</div>
          <div style="flex:1;min-width:0;">
            <div class="serif" style="font-size:16.5px;font-weight:700;letter-spacing:0.03em;">${state.customDraft.buyerName}</div>
            <span class="mine-vip-pill">见艺雅客 LV.2 · 手艺值 680</span>
          </div>
          <button id="btnEditAddr" style="font-size:11.5px;color:rgba(252,251,247,0.82);padding:5px 10px;border-radius:999px;border:1px solid rgba(252,251,247,0.2);">地址管理</button>
        </div>
        <div class="mine-stats-bar">
          <button class="mine-stat-btn" id="btnMineFav">
            <span class="mine-stat-num tabular">6</span>
            <span class="mine-stat-label">收藏夹</span>
          </button>
          <button class="mine-stat-btn" id="btnMineShops">
            <span class="mine-stat-num tabular">3</span>
            <span class="mine-stat-label">关注工坊</span>
          </button>
          <button class="mine-stat-btn" id="btnMineCoupon">
            <span class="mine-stat-num tabular">${couponCount}</span>
            <span class="mine-stat-label">优惠券</span>
          </button>
        </div>
      </div>

      <!-- 淘宝风「我的订单」5 状态快捷宫格 -->
      <div class="mine-card">
        <div class="mine-card-head">
          <span class="mine-card-title">我的订单</span>
          <button class="mp-section-more" data-minefilter="all">全部订单 ›</button>
        </div>
        <div class="mine-order-grid">
          <button class="mine-shortcut ${state.mpMineOrderFilter === 'pending' ? 'active' : ''}" data-minefilter="pending">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2h9A2.5 2.5 0 0 1 19 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 19.5v-15Zm4 3a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2H9Zm0 4a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H9Zm0 4a1 1 0 1 0 0 2h3.5a1 1 0 1 0 0-2H9Z"/></svg>
              ${cntPending > 0 ? `<span class="mine-shortcut-badge tabular">${cntPending}</span>` : ''}
            </span>
            <span>待接单</span>
          </button>
          <button class="mine-shortcut ${state.mpMineOrderFilter === 'crafting' ? 'active' : ''}" data-minefilter="crafting">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm1 4.5v5.2l3.4 2a1 1 0 1 1-1 1.73l-3.9-2.3A1 1 0 0 1 11 12.8V7a1 1 0 1 1 2 0Z"/></svg>
              ${cntCrafting > 0 ? `<span class="mine-shortcut-badge tabular">${cntCrafting}</span>` : ''}
            </span>
            <span>制作中</span>
          </button>
          <button class="mine-shortcut ${state.mpMineOrderFilter === 'shipped' ? 'active' : ''}" data-minefilter="shipped">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h8.5v11.5h-11V6.5Zm12.5 2H19l2.4 3.2c.4.53.6 1.18.6 1.84V15.5h-6.5v-7ZM7.2 19a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Zm10.6 0a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Z"/></svg>
              ${cntShipped > 0 ? `<span class="mine-shortcut-badge tabular">${cntShipped}</span>` : ''}
            </span>
            <span>待收货</span>
          </button>
          <button class="mine-shortcut ${state.mpMineOrderFilter === 'booked' ? 'active' : ''}" data-minefilter="booked">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6v3.2a2.3 2.3 0 0 0 0 4.6V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17v-3.2a2.3 2.3 0 0 0 0-4.6V6Zm5.2 4.3a1 1 0 0 0 0 2h5.6a1 1 0 1 0 0-2H9.2Z"/></svg>
              ${cntBooked > 0 ? `<span class="mine-shortcut-badge tabular">${cntBooked}</span>` : ''}
            </span>
            <span>待核销</span>
          </button>
          <button class="mine-shortcut ${state.mpMineOrderFilter === 'refund' ? 'active' : ''}" data-minefilter="refund">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm1 13.5h-2v-1.2c-1.3-.25-2.2-1.05-2.35-2.2h1.7c.14.6.64.95 1.4.95.82 0 1.32-.36 1.32-.92 0-.55-.42-.83-1.58-1.12-1.65-.4-2.62-1.06-2.62-2.42 0-1.14.84-1.98 2.13-2.24V5.7h2v1.18c1.12.24 1.9.98 2.08 2.02h-1.68c-.15-.5-.56-.82-1.22-.82-.74 0-1.18.34-1.18.85 0 .48.38.75 1.48 1.02 1.72.42 2.72 1.08 2.72 2.48 0 1.24-.88 2.1-2.2 2.37V16Z"/></svg>
              ${cntRefund > 0 ? `<span class="mine-shortcut-badge tabular">${cntRefund}</span>` : ''}
            </span>
            <span>退款售后</span>
          </button>
        </div>
      </div>

      <!-- 淘宝风「我的服务」4 格工具卡 -->
      <div class="mine-card" style="padding:12px 14px;">
        <div class="mine-tools-grid">
          <button class="mine-shortcut" id="btnToolTicket">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h4A1.5 1.5 0 0 1 11 5.5v4A1.5 1.5 0 0 1 9.5 11h-4A1.5 1.5 0 0 1 4 9.5v-4Zm9 0A1.5 1.5 0 0 1 14.5 4h4A1.5 1.5 0 0 1 20 5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 13 9.5v-4Zm-9 9A1.5 1.5 0 0 1 5.5 13h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 9.5 20h-4A1.5 1.5 0 0 1 4 18.5v-4Zm10.5-1.5a1.5 1.5 0 0 1 1.5 1.5v1h1a1.5 1.5 0 0 1 0 3h-1v1a1.5 1.5 0 0 1-3 0v-5a1.5 1.5 0 0 1 1.5-1.5Z"/></svg>
            </span>
            <span>核销码</span>
          </button>
          <button class="mine-shortcut" id="btnToolAddr">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8a6.8 6.8 0 0 0-6.8 6.8c0 4.65 5.65 10.5 6.32 11.18a.68.68 0 0 0 .96 0c.67-.68 6.32-6.53 6.32-11.18A6.8 6.8 0 0 0 12 2.8Zm0 9.2a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8Z"/></svg>
            </span>
            <span>收货地址</span>
          </button>
          <button class="mine-shortcut" id="btnToolCoupon">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5v2a2 2 0 1 0 0 4v2A2.5 2.5 0 0 1 18 18H6a2.5 2.5 0 0 1-2.5-2.5v-2a2 2 0 1 0 0-4v-2Z"/></svg>
            </span>
            <span>领券中心</span>
          </button>
          <button class="mine-shortcut" id="btnToolService">
            <span class="mine-shortcut-ico">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v4A2.5 2.5 0 0 0 6 18h1.5v-6H5.6a6.4 6.4 0 0 1 12.8 0h-1.9v6H18a2.5 2.5 0 0 0 2.5-2.5v-4A8.5 8.5 0 0 0 12 3Zm-2 15.8h4a1.2 1.2 0 1 1 0 2.4h-4a1.2 1.2 0 1 1 0-2.4Z"/></svg>
            </span>
            <span>官方客服</span>
          </button>
        </div>
      </div>

      <!-- 下方订单列表（支持按上面 5 状态快捷过滤，点击展开完整订单详情页） -->
      <div class="mp-section-label" style="margin-top:6px;">
        <span class="mp-section-title">${state.mpMineOrderFilter === 'all' ? '近期订单' : '筛选订单'}</span>
        ${state.mpMineOrderFilter !== 'all' ? `<button class="mp-section-more" data-minefilter="all">查看全部</button>` : ''}
      </div>
      ${filteredMine.length === 0 ? `
        <div class="mine-card" style="text-align:center;padding:24px 12px;color:var(--ink-muted);font-size:12px;">
          当前状态暂无订单
        </div>
      ` : filteredMine.map((o) => {
        const st = statusInfo(o.status);
        return `
          <div class="mp-order-card" data-openorder="${o.id}">
            <div style="display:flex;gap:12px;align-items:center;">
              <img src="${o.thumb}" alt="${o.title}" style="width:62px;height:62px;border-radius:11px;object-fit:cover;flex-shrink:0;" />
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="serif" style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o.title}</span>
                  <span class="status-dot-tag ${st.cls}">${st.mpText}</span>
                </div>
                <div style="font-size:11.5px;color:var(--ink-muted);margin-top:3px;">${o.spec}</div>
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:6px;">
                  <span class="tabular" style="font-size:11px;color:var(--ink-muted);">${o.fullTime || ('2026-11-30 ' + o.time)}</span>
                  <span class="serif tabular" style="font-size:15px;font-weight:700;color:var(--ink);">${fmtMoney(o.paid)}</span>
                </div>
              </div>
            </div>
            <div class="mp-order-more-hint">
              <span class="tabular">单号 ${o.id}</span>
              <span style="color:var(--cinnabar);font-weight:600;">查看详情 / 售后 ›</span>
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  // ==================== 小程序底部抽屉 ====================
  function openMpSheet(html) {
    document.getElementById('mpSheetContent').innerHTML = html;
    document.getElementById('mpSheetBackdrop').classList.add('open');
  }
  function closeMpSheet() {
    document.getElementById('mpSheetBackdrop').classList.remove('open');
  }

  function openProductDetailSheet(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    let selectedIdx = 0;
    const renderSheet = () => {
      const spec = p.specs[selectedIdx];
      openMpSheet(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="serif" style="font-size:15px;font-weight:700;">${p.name}</span>
          <button class="sheet-close" id="btnCloseSheet">×</button>
        </div>
        <img src="${p.img}" alt="${p.name}" style="width:100%;height:220px;object-fit:cover;border-radius:14px;margin-bottom:14px;" />
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
          ${p.specs.map((s, idx) => `
            <button class="opt-tile ${idx === selectedIdx ? 'active' : ''}" data-specidx="${idx}" style="display:flex;justify-content:space-between;padding:10px 14px;text-align:left;">
              <span>${s.label}</span>
              <span class="tabular" style="font-weight:700;">¥${s.price}</span>
            </button>
          `).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1.35fr;gap:10px;">
          <button class="btn-paper" id="btnSheetAddCart" style="padding:11px;">加入购物袋</button>
          <button class="btn-cinnabar" id="btnSheetBuyNow">立即结算 ¥${spec.price}</button>
        </div>
      `);
      document.getElementById('btnCloseSheet').onclick = closeMpSheet;
      document.querySelectorAll('[data-specidx]').forEach((b) => {
        b.onclick = () => { selectedIdx = Number(b.dataset.specidx); renderSheet(); };
      });
      document.getElementById('btnSheetAddCart').onclick = () => { addToCart(p, spec); closeMpSheet(); };
      document.getElementById('btnSheetBuyNow').onclick = () => {
        const canCoupon = state.couponClaimed && !state.couponUsed && spec.price >= 199;
        const discount = canCoupon ? 30 : 0;
        const pat = PATTERNS.find((x) => x.id === p.defaultPattern) || PATTERNS[0];
        createSyncedOrder({
          type: spec.isCustom ? 'custom' : 'merch',
          productId: p.id,
          qty: 1,
          category: p.category,
          title: p.name,
          spec: spec.label,
          thumb: p.img,
          subtotal: spec.price,
          discount,
          paid: spec.price - discount,
          usedCoupon: canCoupon,
          patternId: pat.id,
          sealText: spec.isCustom ? '见艺典藏 · 轻定制印' : '非遗原厂礼盒',
          workshopGroup: pat.workshop
        });
      };
    };
    renderSheet();
  }

  function addToCart(product, specObj) {
    const spec = specObj || product.specs[0];
    const exist = state.cart.find((c) => c.productId === product.id && c.specLabel === spec.label);
    if (exist) exist.qty += 1;
    else {
      state.cart.push({
        productId: product.id,
        name: product.name,
        specLabel: spec.label,
        price: spec.price,
        qty: 1,
        img: product.img,
        category: product.category,
        isCustom: !!spec.isCustom,
        patternId: product.defaultPattern
      });
    }
    updateBagBadgeOnly();
    showToast(`已加入购物袋 · ${product.name}`);
  }

  function openCartSheet() {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const canCoupon = state.couponClaimed && !state.couponUsed && subtotal >= 199;
    const discount = canCoupon ? 30 : 0;
    const paid = Math.max(0, subtotal - discount);

    openMpSheet(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="serif" style="font-size:15px;font-weight:700;">购物袋</span>
        <button class="sheet-close" id="btnCloseSheet">×</button>
      </div>
      ${state.cart.length === 0 ? `
        <div style="text-align:center;padding:34px 0;color:var(--ink-muted);font-size:12.5px;">暂无已选造物</div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${state.cart.map((item, idx) => `
            <div style="display:flex;gap:10px;align-items:center;background:var(--bg-card);border-radius:12px;padding:10px;">
              <img src="${item.img}" style="width:52px;height:52px;border-radius:9px;object-fit:cover;" />
              <div style="flex:1;min-width:0;">
                <div class="serif" style="font-size:13px;font-weight:700;">${item.name}</div>
                <div class="tabular" style="font-size:13px;color:var(--cinnabar);font-weight:700;margin-top:3px;">¥${item.price}</div>
              </div>
              <div style="display:flex;align-items:center;gap:7px;">
                <button class="sheet-close" style="width:24px;height:24px;" data-cartdec="${idx}">-</button>
                <span class="tabular" style="font-size:12.5px;font-weight:600;">${item.qty}</span>
                <button class="sheet-close" style="width:24px;height:24px;" data-cartinc="${idx}">+</button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="detail-kv" style="margin-bottom:14px;">
          <div class="kv-row"><span>商品总额</span><strong class="tabular">${fmtMoney(subtotal)}</strong></div>
          <div class="kv-row"><span>满减抵扣</span><strong class="tabular" style="color:var(--cinnabar);">-${fmtMoney(discount)}</strong></div>
          <div class="kv-total"><span>实付</span><span class="kv-total-num tabular">${fmtMoney(paid)}</span></div>
        </div>
        <button class="btn-cinnabar full" id="btnCartCheckout">微信支付 ${fmtMoney(paid)}</button>
      `}
    `);

    document.getElementById('btnCloseSheet').onclick = closeMpSheet;
    document.querySelectorAll('[data-cartdec]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.cartdec);
        state.cart[i].qty -= 1;
        if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
        renderMobile();
        openCartSheet();
      };
    });
    document.querySelectorAll('[data-cartinc]').forEach((b) => {
      b.onclick = () => { state.cart[Number(b.dataset.cartinc)].qty += 1; renderMobile(); openCartSheet(); };
    });
    const ck = document.getElementById('btnCartCheckout');
    if (ck) {
      ck.onclick = () => {
        const lead = state.cart[0];
        const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
        const pat = PATTERNS.find((x) => x.id === lead.patternId) || PATTERNS[0];
        createSyncedOrder({
          type: lead.isCustom ? 'custom' : 'merch',
          productId: lead.productId,
          qty: totalQty,
          category: lead.category,
          title: state.cart.length > 1 ? `${lead.name} 等 ${totalQty} 件` : lead.name,
          spec: `${lead.specLabel} × ${totalQty}`,
          thumb: lead.img,
          subtotal,
          discount,
          paid,
          usedCoupon: canCoupon,
          patternId: pat.id,
          sealText: lead.isCustom ? '轻定制礼盒' : '现货合并发货',
          workshopGroup: pat.workshop
        });
        state.cart = [];
        renderMobile();
      };
    }
  }

  function openWorkshopBookingSheet(wsId) {
    const w = WORKSHOPS.find((x) => x.id === wsId);
    if (!w) return;
    let slotIdx = 0;
    let seats = 2;
    const renderSheet = () => {
      const subtotal = w.price * seats;
      const groupOff = seats >= 2 ? Number((subtotal * 0.1).toFixed(1)) : 0;
      const paid = Number((subtotal - groupOff).toFixed(1));
      openMpSheet(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="serif" style="font-size:15px;font-weight:700;">${w.title}</span>
          <button class="sheet-close" id="btnCloseSheet">×</button>
        </div>
        <img src="${w.img}" style="width:100%;height:146px;object-fit:cover;border-radius:13px;margin-bottom:12px;" />
        <div class="field-label" style="margin-top:0;">场次</div>
        <div class="carrier-grid" style="margin-bottom:10px;">
          ${w.slots.map((s, idx) => `<button class="opt-tile ${idx === slotIdx ? 'active' : ''}" data-slotidx="${idx}">${s}</button>`).join('')}
        </div>
        <div class="field-label">人数（双人 9 折）</div>
        <div class="carrier-grid" style="margin-bottom:14px;">
          ${[1, 2, 3].map((n) => `<button class="opt-tile ${seats === n ? 'active' : ''}" data-seatnum="${n}" ${n > w.seatsLeft ? 'disabled' : ''}>${n} 人</button>`).join('')}
        </div>
        <button class="btn-cinnabar indigo full" id="btnConfirmWsBook">确认预约 · ${fmtMoney(paid)}</button>
      `);
      document.getElementById('btnCloseSheet').onclick = closeMpSheet;
      document.querySelectorAll('[data-slotidx]').forEach((b) => { b.onclick = () => { slotIdx = Number(b.dataset.slotidx); renderSheet(); }; });
      document.querySelectorAll('[data-seatnum]').forEach((b) => { b.onclick = () => { seats = Number(b.dataset.seatnum); renderSheet(); }; });
      document.getElementById('btnConfirmWsBook').onclick = () => {
        createSyncedOrder({
          type: 'workshop',
          workshopId: w.id,
          seats,
          category: w.category,
          title: w.title,
          spec: `${w.slots[slotIdx]} · ${seats} 席`,
          thumb: w.img,
          address: w.address,
          subtotal,
          discount: groupOff,
          paid,
          patternId: w.category === '蓝印花布' ? 'peony_indigo' : w.category === '中国剪纸' ? 'peony_red' : 'peony_gold',
          workshopGroup: `${w.city} · ${w.teacher}`
        });
      };
    };
    renderSheet();
  }

  function openRefundSheet(orderId) {
    const o = state.orders.find((x) => x.id === orderId);
    if (!o) return;
    const reasons = [
      '拍错了 / 规格或落款需重拍',
      '临时行程有变，无法按时参与',
      '收货地址填写有误',
      '暂时不想要了'
    ];
    let picked = 0;
    const draw = () => {
      openMpSheet(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="serif" style="font-size:15px;font-weight:700;">申请退款</span>
          <button class="sheet-close" id="btnCloseSheet">×</button>
        </div>
        <div style="display:flex;gap:10px;align-items:center;background:var(--bg-card);border-radius:12px;padding:10px;margin-bottom:12px;">
          <img src="${o.thumb}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;" />
          <div style="flex:1;min-width:0;">
            <div class="serif" style="font-size:13.5px;font-weight:700;">${o.title}</div>
            <div style="font-size:11.5px;color:var(--cinnabar);font-weight:700;margin-top:2px;">预计退回 ${fmtMoney(o.paid)}</div>
          </div>
        </div>
        <div class="field-label" style="margin-top:0;">选择退款原因</div>
        <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px;">
          ${reasons.map((r, idx) => `
            <button class="opt-tile ${idx === picked ? 'active' : ''}" data-rfidx="${idx}" style="text-align:left;padding:10px 13px;">${r}</button>
          `).join('')}
        </div>
        <button class="btn-cinnabar full" id="btnSubmitRefund">提交退款申请（${fmtMoney(o.paid)}）</button>
      `);
      document.getElementById('btnCloseSheet').onclick = closeMpSheet;
      document.querySelectorAll('[data-rfidx]').forEach((b) => {
        b.onclick = () => { picked = Number(b.dataset.rfidx); draw(); };
      });
      document.getElementById('btnSubmitRefund').onclick = () => {
        o.prevStatus = o.status;
        o.status = 'refunding';
        o.refundReason = reasons[picked];
        o.refundTime = `2026-11-30 ${nowTimeStr()}`;
        state.selectedOrderId = o.id;
        state.dashView = 'overview';
        closeMpSheet();
        renderAll();
        showToast(`<strong>收到退款申请</strong> · 单号 #${o.shortNo} 已同步至云台审核`);
      };
    };
    draw();
  }

  function bindProductCardEvents() {
    document.querySelectorAll('#prodGridContainer .prod-card').forEach((card) => {
      card.onclick = (e) => {
        if (e.target.closest('[data-quickadd]')) return;
        openProductDetailSheet(card.dataset.pid);
      };
    });
    document.querySelectorAll('#prodGridContainer [data-quickadd]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const p = PRODUCTS.find((item) => item.id === btn.dataset.quickadd);
        if (p) addToCart(p, p.specs[0]);
      };
    });
  }

  function bindMobileEvents() {
    const searchInput = document.getElementById('mpSearchInput');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.mpSearch = e.target.value;
        updateProductListOnly();
      };
    }
    const btnClaim = document.getElementById('btnClaimCoupon');
    if (btnClaim) {
      btnClaim.onclick = () => {
        if (!state.couponClaimed) {
          state.couponClaimed = true;
          state.metrics.couponClaimedTotal += 1;
          btnClaim.classList.add('claimed');
          btnClaim.lastElementChild.textContent = '已领取';
          renderDashboard();
          showToast('已领取新人满 199 减 30 礼券');
        }
      };
    }
    const btnCart = document.getElementById('btnOpenCart');
    if (btnCart) btnCart.onclick = openCartSheet;

    // 顶部广告轮播点击与指示点
    document.querySelectorAll('[data-herodetail]').forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        openProductDetailSheet(b.dataset.herodetail);
      };
    });
    document.querySelectorAll('[data-heropid]').forEach((slide) => {
      slide.onclick = () => openProductDetailSheet(slide.dataset.heropid);
    });
    document.querySelectorAll('[data-herodot]').forEach((dot) => {
      dot.onclick = (e) => {
        e.stopPropagation();
        goCarousel('hero', Number(dot.dataset.herodot));
      };
    });
    document.querySelectorAll('[data-wsdot]').forEach((dot) => {
      dot.onclick = (e) => {
        e.stopPropagation();
        goCarousel('ws', Number(dot.dataset.wsdot));
      };
    });

    const btnMoreWs = document.getElementById('btnMoreWorkshops');
    if (btnMoreWs) btnMoreWs.onclick = () => { state.mpTab = 'workshops'; renderMobile(); };

    document.querySelectorAll('[data-cat]').forEach((b) => {
      b.onclick = () => { state.mpCategory = b.dataset.cat; updateProductListOnly(); };
    });
    bindProductCardEvents();
    document.querySelectorAll('[data-bookws]').forEach((btn) => {
      btn.onclick = () => openWorkshopBookingSheet(btn.dataset.bookws);
    });
    // 购物袋页推荐与去逛逛按钮
    const btnGoShop = document.getElementById('btnGoShopFromBag');
    if (btnGoShop) btnGoShop.onclick = () => { state.mpTab = 'shop'; renderMobile(); };
    document.querySelectorAll('#bagRecGrid .prod-card').forEach((card) => {
      card.onclick = (e) => {
        if (e.target.closest('[data-quickadd]')) return;
        openProductDetailSheet(card.dataset.pid);
      };
    });
    document.querySelectorAll('#bagRecGrid [data-quickadd]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const p = PRODUCTS.find((item) => item.id === btn.dataset.quickadd);
        if (p) { addToCart(p, p.specs[0]); renderMobile(); }
      };
    });

    // 淘宝风「我的」页交互
    document.querySelectorAll('[data-minefilter]').forEach((b) => {
      b.onclick = () => {
        state.mpMineOrderFilter = b.dataset.minefilter;
        renderMobile();
      };
    });
    const openAddrEditor = () => {
      openMpSheet(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="serif" style="font-size:15px;font-weight:700;">默认收货地址</span>
          <button class="sheet-close" id="btnCloseSheet">×</button>
        </div>
        <div class="field-label" style="margin-top:0;">收货人</div>
        <input class="mp-input" id="addrNameInput" value="${state.customDraft.buyerName}" />
        <div class="field-label">详细地址</div>
        <input class="mp-input" id="addrTextInput" value="${state.customDraft.address}" style="margin-bottom:16px;" />
        <button class="btn-cinnabar full" id="btnSaveAddr">保存收货地址</button>
      `);
      document.getElementById('btnCloseSheet').onclick = closeMpSheet;
      document.getElementById('btnSaveAddr').onclick = () => {
        state.customDraft.buyerName = document.getElementById('addrNameInput').value.trim() || '林清歌';
        state.customDraft.address = document.getElementById('addrTextInput').value.trim() || state.customDraft.address;
        closeMpSheet();
        renderMobile();
        showToast('默认收货地址已更新', 'jade');
      };
    };
    const btnEditAddr = document.getElementById('btnEditAddr');
    if (btnEditAddr) btnEditAddr.onclick = openAddrEditor;
    const btnToolAddr = document.getElementById('btnToolAddr');
    if (btnToolAddr) btnToolAddr.onclick = openAddrEditor;

    const btnMineFav = document.getElementById('btnMineFav');
    if (btnMineFav) btnMineFav.onclick = () => showToast('已收藏 6 件非遗造物（双鹊牡丹团扇等）');
    const btnMineShops = document.getElementById('btnMineShops');
    if (btnMineShops) btnMineShops.onclick = () => { state.mpTab = 'workshops'; renderMobile(); };
    const claimOrShowCoupon = () => {
      if (!state.couponClaimed) {
        state.couponClaimed = true;
        state.metrics.couponClaimedTotal += 1;
        renderAll();
        showToast('已领取新人满 199 减 30 礼券', 'jade');
      } else if (!state.couponUsed) {
        showToast('当前拥有 1 张「新人满 199 减 30」礼券，结算自动抵扣', 'jade');
      } else {
        showToast('新人满减礼券已使用');
      }
    };
    const btnMineCoupon = document.getElementById('btnMineCoupon');
    if (btnMineCoupon) btnMineCoupon.onclick = claimOrShowCoupon;
    const btnToolCoupon = document.getElementById('btnToolCoupon');
    if (btnToolCoupon) btnToolCoupon.onclick = claimOrShowCoupon;

    const btnToolTicket = document.getElementById('btnToolTicket');
    if (btnToolTicket) {
      btnToolTicket.onclick = () => {
        const wsOrder = state.orders.find((o) => o.isMine && o.type === 'workshop' && o.verifyCode);
        if (wsOrder) {
          state.mpOrderDetailId = wsOrder.id;
          renderMobile();
        } else {
          showToast('暂无待核销工坊票，去「工坊」预约吧');
        }
      };
    }
    const btnToolService = document.getElementById('btnToolService');
    if (btnToolService) btnToolService.onclick = () => showToast('已接通见艺官方非遗客服（在线）', 'jade');
    document.querySelectorAll('[data-openorder]').forEach((card) => {
      card.onclick = () => {
        state.mpOrderDetailId = card.dataset.openorder;
        state.selectedOrderId = card.dataset.openorder;
        state.dashView = 'overview';
        renderAll();
      };
    });

    const btnBackOd = document.getElementById('btnBackToOrders');
    if (btnBackOd) {
      btnBackOd.onclick = () => {
        state.mpOrderDetailId = null;
        renderMobile();
      };
    }

    document.querySelectorAll('[data-copytext]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const txt = btn.dataset.copytext;
        if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
        showToast(`已复制：${txt}`, 'jade');
      };
    });

    const btnOdService = document.getElementById('btnOdService');
    if (btnOdService) btnOdService.onclick = () => showToast('已为您接入见艺专属非遗顾问（在线）', 'jade');

    const btnOdRefund = document.getElementById('btnOdRefund');
    if (btnOdRefund) btnOdRefund.onclick = () => openRefundSheet(btnOdRefund.dataset.oid);

    const btnOdCancelRefund = document.getElementById('btnOdCancelRefund');
    if (btnOdCancelRefund) {
      btnOdCancelRefund.onclick = () => {
        const o = state.orders.find((x) => x.id === btnOdCancelRefund.dataset.oid);
        if (o && o.status === 'refunding') {
          o.status = o.prevStatus || 'pending';
          o.refundReason = '';
          renderAll();
          showToast(`已撤销单号 #${o.shortNo} 的退款申请`, 'jade');
        }
      };
    }

    const btnOdReceive = document.getElementById('btnOdReceive');
    if (btnOdReceive) {
      btnOdReceive.onclick = () => {
        const o = state.orders.find((x) => x.id === btnOdReceive.dataset.oid);
        if (o) {
          o.status = 'completed';
          o.stageStep = 4;
          renderAll();
          showToast(`单号 #${o.shortNo} 已确认收货 · 交易完成`, 'jade');
        }
      };
    }

    const btnOdRebuy = document.getElementById('btnOdRebuy');
    if (btnOdRebuy) {
      btnOdRebuy.onclick = () => {
        state.mpOrderDetailId = null;
        state.mpTab = 'shop';
        renderMobile();
      };
    }

    // 购物袋页内增减与结算
    document.querySelectorAll('[data-bagdec]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.bagdec);
        state.cart[i].qty -= 1;
        if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
        updateBagBadgeOnly();
        renderMobile();
      };
    });
    document.querySelectorAll('[data-baginc]').forEach((b) => {
      b.onclick = () => {
        state.cart[Number(b.dataset.baginc)].qty += 1;
        updateBagBadgeOnly();
        renderMobile();
      };
    });
    const bagCk = document.getElementById('btnBagCheckout');
    if (bagCk) {
      bagCk.onclick = () => {
        if (state.cart.length === 0) return;
        const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
        const canCoupon = state.couponClaimed && !state.couponUsed && subtotal >= 199;
        const discount = canCoupon ? 30 : 0;
        const paid = Math.max(0, subtotal - discount);
        const lead = state.cart[0];
        const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
        const pat = PATTERNS.find((x) => x.id === lead.patternId) || PATTERNS[0];
        state.cart = [];
        updateBagBadgeOnly();
        createSyncedOrder({
          type: lead.isCustom ? 'custom' : 'merch',
          productId: lead.productId,
          qty: totalQty,
          category: lead.category,
          title: totalQty > 1 ? `${lead.name} 等 ${totalQty} 件` : lead.name,
          spec: `${lead.specLabel} × ${totalQty}`,
          thumb: lead.img,
          subtotal,
          discount,
          paid,
          usedCoupon: canCoupon,
          patternId: pat.id,
          sealText: lead.isCustom ? '轻定制礼盒' : '现货合并发货',
          workshopGroup: pat.workshop
        });
      };
    }
  }

  // ==================== RIGHT: 电脑端后台渲染 ====================
  function renderDashboard() {
    const pendingCount = state.orders.filter((o) => o.status === 'pending' || o.status === 'booked' || o.status === 'refunding').length;
    document.getElementById('navPendingCount').textContent = pendingCount;
    document.querySelectorAll('#dashNav .dash-nav-item').forEach((b) => {
      b.classList.toggle('active', b.dataset.dashview === state.dashView);
    });
    const main = document.getElementById('dashMain');
    if (state.dashView === 'overview') main.innerHTML = renderDashOverview();
    else if (state.dashView === 'products') main.innerHTML = renderDashProducts();
    else main.innerHTML = renderDashSchedule();
    bindDashboardEvents();
  }

  function getRangeMultiplier() {
    if (state.dateRange === '7d') return 6.4;
    if (state.dateRange === '30d') return 26.8;
    return 1;
  }

  function renderDashOverview() {
    const mult = getRangeMultiplier();
    const totalGmv = Math.round((state.metrics.todayMerchGmv + state.metrics.todayWorkshopGmv) * mult);
    const ordersCount = Math.round(state.metrics.todayOrders * mult);
    const customRatio = Math.round((state.metrics.customOrdersCount / state.metrics.todayOrders) * 100);
    const verifyRate = ((state.metrics.workshopVerified / state.metrics.workshopBooked) * 100).toFixed(1);
    const couponRate = ((state.metrics.couponUsedTotal / state.metrics.couponClaimedTotal) * 100).toFixed(1);

    const visibleOrders = state.orders.filter((o) => {
      if (state.orderFilter === 'all') return true;
      if (state.orderFilter === 'pending') return o.status === 'pending' || o.status === 'refunding';
      if (state.orderFilter === 'crafting') return o.status === 'crafting';
      if (state.orderFilter === 'workshop') return o.type === 'workshop';
      return o.status === 'shipped' || o.status === 'verified' || o.status === 'completed' || o.status === 'refunded';
    });

    const selected = state.orders.find((o) => o.id === state.selectedOrderId) || visibleOrders[0] || state.orders[0];
    const maxIpGmv = Math.max(...state.ipRank.map((i) => i.gmv));

    return `
      <div class="dash-header">
        <h1 class="dash-h1">经营总览</h1>
        <div class="dash-controls">
          <div class="seg-control">
            <button class="seg-btn ${state.dateRange === 'today' ? 'active' : ''}" data-range="today">今日</button>
            <button class="seg-btn ${state.dateRange === '7d' ? 'active' : ''}" data-range="7d">近7日</button>
            <button class="seg-btn ${state.dateRange === '30d' ? 'active' : ''}" data-range="30d">近30日</button>
          </div>
          <button class="btn-paper" id="btnExportCsv">导出报表</button>
        </div>
      </div>

      <!-- 4 Clean KPI Cards (Zero Clutter) -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">成交总额</span>
            <span class="kpi-delta">+18.4%</span>
          </div>
          <div class="kpi-val tabular">${fmtMoney(totalGmv)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">有效订单</span>
            <span class="kpi-delta cinnabar">定制 ${customRatio}%</span>
          </div>
          <div class="kpi-val tabular">${ordersCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">工坊核销率</span>
            <span class="kpi-delta">${state.metrics.workshopVerified}/${state.metrics.workshopBooked} 席</span>
          </div>
          <div class="kpi-val tabular">${verifyRate}%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">礼券转化</span>
            <span class="kpi-delta">+4.2%</span>
          </div>
          <div class="kpi-val tabular">${couponRate}%</div>
        </div>
      </div>

      <!-- 7:5 Visual Analytics -->
      <div class="analytics-grid">
        <div class="panel-card">
          <div class="panel-head">
            <div class="panel-title">近 7 日营收趋势</div>
            <div class="chart-legend">
              <span><i class="legend-dot" style="background:var(--cinnabar);"></i>文创</span>
              <span><i class="legend-dot" style="background:var(--indigo);"></i>工坊</span>
            </div>
          </div>
          <div class="svg-chart-wrap" id="trendChartWrap">
            ${buildTrendSvg()}
            <div class="chart-tooltip" id="chartTooltip"></div>
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <div class="panel-title">非遗 IP 营收排行</div>
          </div>
          <div class="ip-rank-list">
            ${state.ipRank.map((ip) => `
              <div class="ip-row">
                <img class="ip-thumb" src="${ip.img}" alt="${ip.category}" />
                <div class="ip-info">
                  <div class="ip-row-top">
                    <span style="font-weight:600;">${ip.category}</span>
                    <span class="tabular"><strong>${fmtMoney(ip.gmv)}</strong></span>
                  </div>
                  <div class="ip-bar-track">
                    <div class="ip-bar-fill" style="width:${Math.round((ip.gmv / maxIpGmv) * 100)}%;background:${ip.color};"></div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Photo-Anchored Live Orders + Visual Order Detail -->
      <div class="orders-split">
        <div class="panel-card">
          <div class="panel-head" style="margin-bottom:10px;">
            <div class="panel-title">实时订单</div>
          </div>

          <div class="filter-tabs">
            <button class="f-tab ${state.orderFilter === 'all' ? 'active' : ''}" data-ofilter="all">全部 (${state.orders.length})</button>
            <button class="f-tab ${state.orderFilter === 'pending' ? 'active' : ''}" data-ofilter="pending">待接单</button>
            <button class="f-tab ${state.orderFilter === 'crafting' ? 'active' : ''}" data-ofilter="crafting">手作中</button>
            <button class="f-tab ${state.orderFilter === 'workshop' ? 'active' : ''}" data-ofilter="workshop">工坊预约</button>
            <button class="f-tab ${state.orderFilter === 'shipped' ? 'active' : ''}" data-ofilter="shipped">已完成</button>
          </div>

          <div class="order-list">
            ${visibleOrders.map((o) => {
              const st = statusInfo(o.status);
              return `
                <div class="order-item ${selected && selected.id === o.id ? 'selected' : ''} ${o.isNew ? 'new-arrival' : ''}" data-oid="${o.id}">
                  <img class="o-photo" src="${o.thumb}" alt="${o.title}" />
                  <div style="min-width:0;">
                    <div class="o-title">${o.title}</div>
                    <div class="o-sub">${o.buyer} · ${o.time}</div>
                  </div>
                  <div class="o-amount tabular">${fmtMoney(o.paid)}</div>
                  <span class="status-dot-tag ${st.cls}">${st.text}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        ${selected ? renderOrderDetailPanel(selected) : ''}
      </div>
    `;
  }

  function renderOrderDetailPanel(o) {
    const st = statusInfo(o.status);
    const pat = PATTERNS.find((p) => p.id === o.patternId) || PATTERNS[0];
    const isWs = o.type === 'workshop';

    const stepLabels = isWs
      ? ['预约付款', '核销码下发', '到店签到', '体验完成']
      : ['确认纹样', '工坊排产', '手作质检', '顺丰发出'];

    let ctaHtml = '';
    if (o.status === 'refunding') {
      ctaHtml = `<button class="btn-cinnabar full" id="btnAdvanceOrder" data-oid="${o.id}">同意退款 · 原路退回 ${fmtMoney(o.paid)}</button>`;
    } else if (o.status === 'refunded') {
      ctaHtml = `<button class="btn-cinnabar done full" disabled>已原路退款 ${fmtMoney(o.paid)}</button>`;
    } else if (isWs) {
      ctaHtml = o.status === 'booked'
        ? `<button class="btn-cinnabar indigo full" id="btnAdvanceOrder" data-oid="${o.id}">确认到店核销</button>`
        : `<button class="btn-cinnabar done full" disabled>已完成核销</button>`;
    } else if (o.status === 'pending') {
      ctaHtml = `<button class="btn-cinnabar full" id="btnAdvanceOrder" data-oid="${o.id}">确认接单 · 派发工坊</button>`;
    } else if (o.status === 'crafting') {
      ctaHtml = `<button class="btn-cinnabar indigo full" id="btnAdvanceOrder" data-oid="${o.id}">质检完成 · 顺丰发货</button>`;
    } else if (o.status === 'completed') {
      ctaHtml = `<button class="btn-cinnabar done full" disabled>买家已确认收货 · 交易完成</button>`;
    } else {
      ctaHtml = `<button class="btn-cinnabar done full" disabled>顺丰已发出 · ${o.trackingNo}</button>`;
    }

    return `
      <aside class="detail-card" aria-label="订单详情">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="serif" style="font-size:16px;font-weight:700;">工单 #${o.shortNo}</div>
          <span class="status-dot-tag ${st.cls}">${st.text}</span>
        </div>

        <!-- Visual-Led Hero Display (Photo + Pattern Medallion + Seal Float) -->
        <div class="detail-visual-hero">
          <img class="hero-photo" src="${o.thumb}" alt="${o.title}" />
          ${!isWs ? `<img class="detail-pattern-inset" src="${pat.img}" alt="${pat.name}" title="${pat.name}" />` : ''}
          <span class="detail-seal-float">${o.sealText}</span>
        </div>

        <!-- Clean Horizontal 4-Step Progress -->
        <div class="h-timeline">
          ${stepLabels.map((lbl, idx) => {
            const stepNum = idx + 1;
            const cls = stepNum < o.stageStep || (o.status === 'shipped' || o.status === 'verified')
              ? 'done'
              : stepNum === o.stageStep ? 'current' : 'todo';
            return `
              <div class="h-step ${cls}">
                <div class="h-dot"></div>
                <div class="h-label">${lbl}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="detail-kv">
          <div class="kv-row"><span>顾客</span><strong>${o.buyer} · ${o.phone}</strong></div>
          <div class="kv-row"><span>工坊</span><strong>${o.workshopGroup}</strong></div>
          <div class="kv-row"><span>${isWs ? '时段' : '收货'}</span><strong>${isWs ? o.spec : o.address}</strong></div>
          ${o.refundReason ? `<div class="kv-row"><span>退款原因</span><strong style="color:#C2410C;">${o.refundReason}</strong></div>` : ''}
          <div class="kv-total">
            <span style="font-weight:600;">${o.status === 'refunded' ? '已退金额' : '实付'}</span>
            <span class="kv-total-num tabular">${fmtMoney(o.paid)}</span>
          </div>
        </div>

        ${ctaHtml}

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button class="btn-paper" id="btnOpenProof" data-oid="${o.id}">打样工单</button>
          <button class="btn-paper" id="btnNotifyBuyer">通知顾客</button>
        </div>
      </aside>
    `;
  }

  function buildTrendSvg() {
    const W = 540, H = 162, padL = 34, padR = 14, padT = 14, padB = 24;
    const maxVal = Math.max(30000, ...state.trend7d.map((d) => Math.max(d.merch, d.workshop) * 1.15));
    const stepX = (W - padL - padR) / (state.trend7d.length - 1);
    const getX = (i) => padL + i * stepX;
    const getY = (v) => padT + (1 - v / maxVal) * (H - padT - padB);
    const smoothPath = (pts) => pts.reduce((acc, p, i, arr) => {
      if (i === 0) return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      const prev = arr[i - 1];
      const cx = ((prev.x + p.x) / 2).toFixed(1);
      return `${acc} C ${cx} ${prev.y.toFixed(1)}, ${cx} ${p.y.toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    }, '');

    const merchPts = state.trend7d.map((d, i) => ({ x: getX(i), y: getY(d.merch) }));
    const wsPts = state.trend7d.map((d, i) => ({ x: getX(i), y: getY(d.workshop) }));
    const merchLine = smoothPath(merchPts);
    const wsLine = smoothPath(wsPts);
    const baseY = H - padB;
    const merchArea = `${merchLine} L ${merchPts[merchPts.length - 1].x.toFixed(1)} ${baseY} L ${merchPts[0].x.toFixed(1)} ${baseY} Z`;
    const wsArea = `${wsLine} L ${wsPts[wsPts.length - 1].x.toFixed(1)} ${baseY} L ${wsPts[0].x.toFixed(1)} ${baseY} Z`;

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gMerch" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9A3324" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#9A3324" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="gWs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#27496D" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#27496D" stop-opacity="0"/>
          </linearGradient>
        </defs>
        ${[0, 15000, 30000].map((t) => {
          const y = getY(t);
          return `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(30,25,22,0.07)" stroke-width="1"/>
            <text x="${padL - 6}" y="${y + 3}" text-anchor="end" font-size="9.5" fill="#93887D">${t === 0 ? '0' : (t / 1000) + 'k'}</text>
          `;
        }).join('')}
        <path d="${merchArea}" fill="url(#gMerch)"/>
        <path d="${wsArea}" fill="url(#gWs)"/>
        <path d="${merchLine}" fill="none" stroke="#9A3324" stroke-width="2.2" stroke-linecap="round"/>
        <path d="${wsLine}" fill="none" stroke="#27496D" stroke-width="2" stroke-linecap="round"/>
        ${state.trend7d.map((d, i) => `
          <g class="chart-hit" data-dayidx="${i}" style="cursor:pointer;">
            <rect x="${getX(i) - 24}" y="${padT}" width="48" height="${H - padT - padB}" fill="transparent"/>
            <circle cx="${merchPts[i].x}" cy="${merchPts[i].y}" r="${i === state.trend7d.length - 1 ? 4.5 : 2.8}" fill="#FCFBF7" stroke="#9A3324" stroke-width="2"/>
            <circle cx="${wsPts[i].x}" cy="${wsPts[i].y}" r="${i === state.trend7d.length - 1 ? 4 : 2.5}" fill="#FCFBF7" stroke="#27496D" stroke-width="2"/>
            <text x="${getX(i)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="${i === state.trend7d.length - 1 ? '#9A3324' : '#93887D'}" font-weight="${i === state.trend7d.length - 1 ? '700' : '400'}">${d.day}</text>
          </g>
        `).join('')}
      </svg>
    `;
  }

  function renderDashProducts() {
    return `
      <div class="dash-header">
        <h1 class="dash-h1">文创商品</h1>
      </div>
      <div class="sub-grid-cards">
        ${PRODUCTS.map((p) => `
          <div class="sku-card">
            <img src="${p.img}" alt="${p.name}" />
            <div class="sku-body">
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <span class="serif" style="font-size:15px;font-weight:700;">${p.name}</span>
                <span class="serif tabular" style="font-size:16px;font-weight:700;color:var(--cinnabar);">¥${p.price}</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
                <span class="status-dot-tag ${p.stock < 15 ? 'pending' : 'verified'}">库存 ${p.stock}</span>
                <button class="btn-paper" data-restock="${p.id}" style="padding:5px 12px;font-size:12px;">补货 +20</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderDashSchedule() {
    const wsOrders = state.orders.filter((o) => o.type === 'workshop');
    return `
      <div class="dash-header">
        <h1 class="dash-h1">工坊核销</h1>
        <div style="display:flex;gap:8px;">
          <input class="mp-input" id="verifyCodeInput" placeholder="输入 8 位核销码" style="width:190px;background:var(--bg-card);" />
          <button class="btn-cinnabar" id="btnVerifyCode" style="padding:8px 16px;">核销</button>
        </div>
      </div>

      <div class="sub-grid-cards">
        ${WORKSHOPS.map((w) => `
          <div class="sku-card">
            <img src="${w.img}" alt="${w.title}" />
            <div class="sku-body">
              <div class="serif" style="font-size:15px;font-weight:700;">${w.title}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:12px;color:var(--ink-secondary);">
                <span>${w.city}</span>
                <span class="status-dot-tag ${w.seatsLeft <= 3 ? 'pending' : 'booked'}">余 ${w.seatsLeft} 席</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="panel-card">
        <div class="panel-head"><div class="panel-title">预约名单</div></div>
        <div class="order-list">
          ${wsOrders.map((o) => {
            const st = statusInfo(o.status);
            return `
              <div class="order-item" style="cursor:default;">
                <img class="o-photo" src="${o.thumb}" alt="${o.title}" />
                <div>
                  <div class="o-title">${o.title}</div>
                  <div class="o-sub">${o.buyer} · ${o.spec} · 核销码 ${o.verifyCode}</div>
                </div>
                <div class="o-amount tabular">${fmtMoney(o.paid)}</div>
                ${o.status === 'booked'
                  ? `<button class="btn-cinnabar indigo" data-quickverify="${o.id}" style="padding:6px 14px;font-size:12px;">核销</button>`
                  : `<span class="status-dot-tag ${st.cls}">${st.text}</span>`}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function advanceOrderStatus(orderId) {
    const o = state.orders.find((x) => x.id === orderId);
    if (!o) return;
    if (o.status === 'refunding') {
      o.status = 'refunded';
      if (o.type === 'workshop') {
        state.metrics.todayWorkshopGmv = Math.max(0, state.metrics.todayWorkshopGmv - o.paid);
        state.trend7d[state.trend7d.length - 1].workshop = Math.max(0, state.trend7d[state.trend7d.length - 1].workshop - o.paid);
      } else {
        state.metrics.todayMerchGmv = Math.max(0, state.metrics.todayMerchGmv - o.paid);
        state.trend7d[state.trend7d.length - 1].merch = Math.max(0, state.trend7d[state.trend7d.length - 1].merch - o.paid);
      }
      flashKpis();
      showToast(`已同意单号 #${o.shortNo} 退款 ${fmtMoney(o.paid)}，已原路退回顾客微信`, 'jade');
    } else if (o.type === 'workshop' && o.status === 'booked') {
      o.status = 'verified';
      o.stageStep = 4;
      state.metrics.workshopVerified += 1;
      showToast(`已核销工坊码 ${o.verifyCode} · 小程序已同步`, 'jade');
    } else if (o.status === 'pending') {
      o.status = 'crafting';
      o.stageStep = 2;
      showToast(`工单 #${o.shortNo} 已派发至${o.workshopGroup}`, 'jade');
    } else if (o.status === 'crafting') {
      o.status = 'shipped';
      o.stageStep = 4;
      o.trackingNo = 'SF' + Math.floor(1620000000000 + Math.random() * 8999999999);
      showToast(`工单 #${o.shortNo} 已顺丰发出 · ${o.trackingNo}`, 'jade');
    }
    renderAll();
  }

  function openProofModal(orderId) {
    const o = state.orders.find((x) => x.id === orderId);
    if (!o) return;
    const pat = PATTERNS.find((p) => p.id === o.patternId) || PATTERNS[0];
    document.getElementById('proofModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;padding-bottom:12px;border-bottom:1.5px solid var(--ink);margin-bottom:16px;">
        <span class="serif" style="font-size:18px;font-weight:700;">工坊打样单 · #${o.shortNo}</span>
        <span style="font-size:12px;color:var(--cinnabar);font-weight:600;">${o.workshopGroup}</span>
      </div>
      <div style="display:flex;gap:14px;align-items:center;margin-bottom:18px;">
        <img src="${o.type === 'workshop' ? o.thumb : pat.img}" style="width:96px;height:96px;border-radius:12px;object-fit:cover;" />
        <div style="font-size:13px;line-height:1.8;">
          <div class="serif" style="font-size:15px;font-weight:700;">${o.title}</div>
          <div style="color:var(--cinnabar);font-weight:600;">${o.sealText}</div>
          <div style="color:var(--ink-secondary);">${o.buyer} · ${o.address}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button class="btn-paper" id="btnCloseProof">关闭</button>
        <button class="btn-cinnabar" id="btnPrintNow">打印工单</button>
      </div>
    `;
    document.getElementById('proofModalBackdrop').classList.add('open');
    document.getElementById('btnCloseProof').onclick = () => document.getElementById('proofModalBackdrop').classList.remove('open');
    document.getElementById('btnPrintNow').onclick = () => {
      document.getElementById('proofModalBackdrop').classList.remove('open');
      showToast(`已发送工单 #${o.shortNo} 至工坊终端`, 'jade');
    };
  }

  function exportCsvReport() {
    const rows = [
      ['订单号', '门类', '品名', '顾客', '实付', '状态'],
      ...state.orders.map((o) => [o.id, o.category, o.title, o.buyer, o.paid, statusInfo(o.status).text])
    ];
    const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = '见艺云台_经营报表_20261130.csv';
    a.click();
    showToast('已导出经营报表 CSV', 'jade');
  }

  function bindDashboardEvents() {
    document.querySelectorAll('[data-range]').forEach((b) => {
      b.onclick = () => { state.dateRange = b.dataset.range; renderDashboard(); };
    });
    const btnCsv = document.getElementById('btnExportCsv');
    if (btnCsv) btnCsv.onclick = exportCsvReport;

    document.querySelectorAll('[data-ofilter]').forEach((b) => {
      b.onclick = () => { state.orderFilter = b.dataset.ofilter; renderDashboard(); };
    });
    document.querySelectorAll('.order-item[data-oid]').forEach((row) => {
      row.onclick = () => { state.selectedOrderId = row.dataset.oid; renderDashboard(); };
    });
    const btnAdv = document.getElementById('btnAdvanceOrder');
    if (btnAdv) btnAdv.onclick = () => advanceOrderStatus(btnAdv.dataset.oid);
    const btnProof = document.getElementById('btnOpenProof');
    if (btnProof) btnProof.onclick = () => openProofModal(btnProof.dataset.oid);
    const btnNotify = document.getElementById('btnNotifyBuyer');
    if (btnNotify) btnNotify.onclick = () => showToast('已推送进度至顾客微信', 'jade');

    const tip = document.getElementById('chartTooltip');
    const wrap = document.getElementById('trendChartWrap');
    if (tip && wrap) {
      wrap.querySelectorAll('.chart-hit').forEach((g) => {
        g.onmouseenter = (e) => {
          const d = state.trend7d[Number(g.dataset.dayidx)];
          tip.innerHTML = `<strong>${d.day}</strong><br/>文创 ${fmtMoney(d.merch)}<br/>工坊 ${fmtMoney(d.workshop)}`;
          const rect = wrap.getBoundingClientRect();
          tip.style.left = Math.min(rect.width - 135, Math.max(8, e.clientX - rect.left - 55)) + 'px';
          tip.style.top = '6px';
          tip.style.opacity = '1';
        };
        g.onmouseleave = () => { tip.style.opacity = '0'; };
      });
    }

    document.querySelectorAll('[data-restock]').forEach((b) => {
      b.onclick = () => {
        const p = PRODUCTS.find((x) => x.id === b.dataset.restock);
        if (p) { p.stock += 20; renderDashboard(); showToast(`已补货 · ${p.name} +20`, 'jade'); }
      };
    });
    document.querySelectorAll('[data-quickverify]').forEach((b) => {
      b.onclick = () => advanceOrderStatus(b.dataset.quickverify);
    });
    const btnVerify = document.getElementById('btnVerifyCode');
    if (btnVerify) {
      btnVerify.onclick = () => {
        const code = (document.getElementById('verifyCodeInput').value || '').trim().toUpperCase();
        const found = state.orders.find((o) => o.verifyCode === code && o.status === 'booked');
        if (found) advanceOrderStatus(found.id);
        else showToast('未找到匹配的待核销预约码');
      };
    }
  }

  function goCarousel(kind, nextIndex) {
    if (state.mpTab !== 'shop') return;
    const isHero = kind === 'hero';
    const len = isHero ? PRODUCTS.length : WORKSHOPS.length;
    const idx = ((nextIndex % len) + len) % len;
    if (isHero) state.heroIdx = idx;
    else state.wsIdx = idx;

    const shell = document.getElementById(isHero ? 'heroCarousel' : 'wsCarousel');
    const track = document.getElementById(isHero ? 'heroTrack' : 'wsTrack');
    if (!shell || !track) return;

    track.style.transform = `translateX(-${idx * 100}%)`;
    const slides = track.querySelectorAll('.carousel-slide');
    slides.forEach((s, i) => {
      s.classList.remove('is-active');
      if (i === idx) {
        // Trigger reflow so the bottom-up 0->100% opacity rise animation replays cleanly every slide
        void s.offsetWidth;
        s.classList.add('is-active');
      }
    });
    shell.querySelectorAll('.c-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  function renderAll() {
    renderMobile();
    renderDashboard();
  }

  function init() {
    // Support ?figma=shop|workshops|bag|mine|order_detail|dashboard for clean Figma capture
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get('mode');
    if (urlMode && ['dual', 'mobile', 'desktop'].includes(urlMode)) {
      state.stageMode = urlMode;
      document.body.className = `mode-${urlMode}`;
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === urlMode));
    }
    const figmaView = params.get('figma');
    if (figmaView) {
      document.body.classList.add('figma-export');
      if (figmaView === 'dashboard') {
        document.body.classList.add('figma-desktop');
        state.stageMode = 'desktop';
        state.dashView = 'overview';
      } else {
        document.body.classList.add('figma-mobile');
        state.stageMode = 'mobile';
        if (figmaView === 'order_detail') {
          state.mpTab = 'mine';
          state.mpOrderDetailId = 'JY-20261130-0842';
        } else if (['shop', 'workshops', 'bag', 'mine'].includes(figmaView)) {
          state.mpTab = figmaView;
        }
      }
    }

    // 自动向左平滑滚动广告轮播（非 Figma 静态捕获模式下启用）
    if (!figmaView) {
      setInterval(() => goCarousel('hero', state.heroIdx + 1), 3800);
      setInterval(() => goCarousel('ws', state.wsIdx + 1), 4600);
    }
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.onclick = () => {
        state.stageMode = btn.dataset.mode;
        document.body.className = `mode-${state.stageMode}`;
        document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      };
    });
    document.getElementById('btnCleanCapture').onclick = () => {
      document.body.classList.add('clean-capture');
      showToast('已隐藏顶部栏 · 按 ESC 恢复');
    };
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('clean-capture')) {
        document.body.classList.remove('clean-capture');
      }
    });
    document.querySelectorAll('#mpTabbar .mp-tab').forEach((btn) => {
      btn.onclick = () => {
        state.mpTab = btn.dataset.mptab;
        if (btn.dataset.mptab === 'mine') state.mpOrderDetailId = null;
        renderMobile();
      };
    });
    document.getElementById('mpSheetBackdrop').onclick = (e) => {
      if (e.target.id === 'mpSheetBackdrop') closeMpSheet();
    };
    document.getElementById('proofModalBackdrop').onclick = (e) => {
      if (e.target.id === 'proofModalBackdrop') document.getElementById('proofModalBackdrop').classList.remove('open');
    };
    document.querySelectorAll('#dashNav .dash-nav-item').forEach((btn) => {
      btn.onclick = () => { state.dashView = btn.dataset.dashview; renderDashboard(); };
    });
    setInterval(() => {
      const mpClock = document.getElementById('mpClock');
      if (mpClock) mpClock.textContent = nowTimeStr();
    }, 1000);
    renderAll();
  }

  init();
})();
