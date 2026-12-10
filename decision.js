/* ===== 决策点标注层 =====
   把文档里黄标的三个「待决策事项」挂到原型对应位置上：
   黄色高亮框 + 悬停浮出决策卡（要决策什么、做/不做的代价、建议）。
   纯评审层，不改任何产品逻辑；地址加 ?dp=0 可关闭。 */
(function () {
  if (/[?&]dp=0\b/.test(location.search)) return;

  var DECISIONS = [
    {
      id: 'push', no: '01', sel: '.notice-bell', round: true,
      src: '文档 · 5.10 推送',
      title: '发布工资条后，是否推送到员工的通知中？',
      note: '现在只有群组、班级、团队申请会推送'
    },
    {
      id: 'type', no: '02', sel: '.class-kind-tabs',
      src: '文档 · 待决策 1',
      title: '是否要单独做一个「工作群」类型，与班级、群组同级？'
    },
    {
      id: 'confirm', no: '03', sel: '.self-title',
      src: '文档 · 5.6 发布',
      title: '是否要做员工确认工资条（签字或点确认）？'
    }
  ];

  var layer, legend, legendText, marks = [];
  var closeTimer = null, mountTimer = null;

  function el(tag, cls) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  // 卡片只放文档里那一句待决策的话：标题 + 括号补充，不做展开论述
  function cardHTML(d) {
    return '<div class="dp-head"><span class="dp-no"><span class="dp-flag">⚑</span>决策 ' + d.no + '</span>'
      + '<span class="dp-state">待定</span><span class="dp-src">' + d.src + '</span></div>'
      + '<p class="dp-title">' + d.title
      + (d.note ? '<span class="dp-note">（' + d.note + '）</span>' : '')
      + '</p>';
  }

  function build(d) {
    var root = el('div', 'dp');
    root.setAttribute('data-dp', d.id);

    var hl = el('span', 'dp-hl');
    root.appendChild(hl);

    var tag = el('span', 'dp-tag');
    tag.innerHTML = '<span class="dp-flag">⚑</span>决策 ' + d.no;
    tag.setAttribute('role', 'button');
    tag.setAttribute('tabindex', '0');
    tag.title = '悬停查看决策内容';
    root.appendChild(tag);

    var card = el('div', 'dp-card');
    card.innerHTML = cardHTML(d);
    root.appendChild(card);

    layer.appendChild(root);

    var m = { def: d, root: root, tag: tag, card: card, el: null, pinned: false };

    tag.addEventListener('click', function (e) {
      e.stopPropagation();
      if (m.pinned) { close(m); } else { m.pinned = true; open(m); }
    });
    card.addEventListener('mouseenter', function () { cancelClose(); });
    card.addEventListener('mouseleave', function () { if (!m.pinned) scheduleClose(m); });
    document.addEventListener('click', function (e) {
      if (m.pinned && !card.contains(e.target) && !tag.contains(e.target)) close(m);
    });

    marks.push(m);
    return m;
  }

  function place(d, m) {
    var r = m.el.getBoundingClientRect();
    var vw = innerWidth;
    if (!r.width || !r.height || r.bottom < -40 || r.top > innerHeight + 40) {
      m.root.classList.remove('is-live');
      return;
    }
    m.root.classList.add('is-live');
    m.root.classList.toggle('is-round', !!d.round);
    m.root.style.left = r.left + 'px';
    m.root.style.top = r.top + 'px';
    m.root.style.width = r.width + 'px';
    m.root.style.height = r.height + 'px';

    var tw = m.tag.offsetWidth || 62, th = 21;
    var tx = r.right + 6, ty = r.top - th - 6;
    if (tx + tw > vw - 8) tx = r.right - tw;
    if (ty < 6) ty = r.bottom + 6;
    m.tagBelow = ty > r.top;          // 角标落到下方时，卡片要再往下让开，避免压住它
    m.tag.style.left = (tx - r.left) + 'px';
    m.tag.style.top = (ty - r.top) + 'px';
  }

  function placeCard(m) {
    var r = m.el.getBoundingClientRect();
    var cw = m.card.offsetWidth || 340, ch = m.card.offsetHeight || 120;
    var vw = innerWidth, vh = innerHeight;
    var top = r.bottom + 12 + (m.tagBelow ? 26 : 0);   // 角标在下方时，卡片再让开一行
    var x = r.left, y = top, side = 'bottom';

    if (x + cw > vw - 16) x = r.right - cw;
    x = Math.max(16, Math.min(x, vw - cw - 16));

    if (y + ch > vh - 16) {
      var up = r.top - ch - 12;
      if (up >= 16) { y = up; side = 'top'; }
      else { y = Math.max(16, vh - ch - 16); }
    }

    m.card.style.left = x + 'px';
    m.card.style.top = y + 'px';
    m.card.classList.toggle('at-top', side === 'top');
    m.card.classList.toggle('at-bottom', side === 'bottom');

    var ax = r.left + r.width / 2 - x - 5;
    ax = Math.max(18, Math.min(ax, cw - 30));
    m.card.style.setProperty('--ax', ax + 'px');
  }

  function open(m) {
    cancelClose();
    marks.forEach(function (o) { if (o !== m) { o.card.classList.remove('is-on'); o.pinned = false; } });
    m.card.classList.add('is-on');
    placeCard(m);
  }

  function close(m) {
    m.card.classList.remove('is-on');
    m.pinned = false;
  }

  function scheduleClose(m) {
    cancelClose();
    closeTimer = setTimeout(function () { if (!m.pinned) close(m); }, 320);
  }

  function cancelClose() {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
  }

  function find(node) {
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (m.el && node && m.el.contains(node)) return m;
    }
    return null;
  }

  function mount() {
    DECISIONS.forEach(function (d) {
      var m = null;
      for (var i = 0; i < marks.length; i++) if (marks[i].def.id === d.id) m = marks[i];

      var target = document.querySelector(d.sel);
      if (!target) {
        if (m) { m.root.remove(); marks.splice(marks.indexOf(m), 1); }
        return;
      }
      if (!m) m = build(d);
      if (m.el !== target) {
        if (m.card.classList.contains('is-on')) close(m);
        m.el = target;
      }
      place(d, m);
    });

    var live = marks.filter(function (m) { return m.root.classList.contains('is-live'); }).length;
    legendText.textContent = '决策点';
    legend.style.display = live ? '' : 'none';
  }

  function boot() {
    layer = el('div');
    layer.id = 'dp-layer';
    document.body.appendChild(layer);

    /* 提示条：默认完整文案，点一下收成小圆点（停在新手指引上方），再点展开 */
    legend = el('div', 'dp-legend');
    legend.setAttribute('role', 'button');
    legend.setAttribute('tabindex', '0');
    legend.setAttribute('aria-expanded', 'true');
    legend.title = '隐藏决策点标记';
    legend.appendChild(el('i'));
    var flag = el('span', 'dp-flag');
    flag.textContent = '⚑';
    legend.appendChild(flag);
    legendText = el('span', 'dp-legend-text');
    legend.appendChild(legendText);

    var toggle = function () {
      var off = legend.classList.toggle('is-off');
      legend.setAttribute('aria-expanded', off ? 'false' : 'true');
      legend.title = off ? '显示决策点标记' : '隐藏决策点标记';
      // 关掉时整层标记一起收起来，只留这个白底黄旗的小按钮
      if (off) marks.forEach(close);
      layer.style.display = off ? 'none' : '';
    };
    legend.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    legend.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });

    document.body.appendChild(legend);

    mount();

    document.addEventListener('mouseover', function (e) {
      var m = find(e.target);
      if (m) open(m);
    });
    document.addEventListener('mouseout', function (e) {
      var m = find(e.target);
      if (m && !m.el.contains(e.relatedTarget)) scheduleClose(m);
    });

    var reflow = function () {
      DECISIONS.forEach(function (d) {
        for (var i = 0; i < marks.length; i++) {
          if (marks[i].def.id === d.id && marks[i].el) {
            place(d, marks[i]);
            if (marks[i].card.classList.contains('is-on')) placeCard(marks[i]);
          }
        }
      });
    };
    addEventListener('scroll', reflow, true);
    addEventListener('resize', reflow);

    var app = document.getElementById('app');
    if (app && window.MutationObserver) {
      new MutationObserver(function () {
        clearTimeout(mountTimer);
        mountTimer = setTimeout(mount, 80);
      }).observe(app, { childList: true, subtree: true });
    }
    setInterval(function () { if (marks.length) reflow(); }, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
