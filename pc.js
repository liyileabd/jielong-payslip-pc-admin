(() => {
  'use strict';
  const page = document.body.dataset.page;
  const app = document.getElementById('app');
  const modal = document.getElementById('modal');
  const params = new URLSearchParams(location.search);
  const routes = {dashboard:'index.html',publish:'publish.html',classes:'my-class.html',templates:'templates.html',trash:'recycle.html',query:'information-query.html',editor:'create-editor.html'};
  const icons = {
    back:'<path d="m15 18-6-6 6-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',mini:'<circle cx="12" cy="12" r="9"/><path d="M8 15c3 0 3-6 6-6 2 0 3 3 0 4"/>',users:'<circle cx="10" cy="7" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m2-7c2 1 3 3 3 5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 1-1 2-1 2m0 3h.01"/>',headset:'<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1v-6H4zM20 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v-6h1zM19 20v1a3 3 0 0 1-3 3h-2"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',filter:'<path d="M4 6h16M7 12h10m-7 6h4"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',upload:'<path d="M12 16V3m-5 5 5-5 5 5M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',save:'<path d="M5 3h12l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M7 3v6h10V4M7 21v-8h10v8"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5m-4-3a8 8 0 0 1 13-3l2 3M4 15l2 3a8 8 0 0 0 13-3"/>',trash:'<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9H3zM12 10v5m-2.5-2.5h5"/>',chevron:'<path d="m6 9 6 6 6-6"/>',print:'<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="7" rx="2"/><path d="M7 14h10v6H7z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7.2V12l3.4 2"/>',alert:'<path d="M12 4.6 20.8 19.4H3.2z"/><path d="M12 9.8v4.1m0 2.5h.01"/>',send:'<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8-8-4z"/>',check:'<path d="m5 12 4 4L19 6"/>',star:'<path d="m12 4.2 2.4 4.9 5.4.8-3.9 3.8.9 5.3-4.8-2.5-4.8 2.5.9-5.3L4.2 9.9l5.4-.8z"/>',download:'<path d="M12 3.5v11m-4.2-4.2L12 14.5l4.2-4.2M4 19.5h16"/>',link:'<path d="M10.5 13.5a4 4 0 0 0 5.7 0l2.2-2.2a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-2.2 2.2a4 4 0 0 0 5.7 5.7l1-1"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8.5 10V7.2a3.5 3.5 0 0 1 7 0V10"/>',edit:'<path d="m14 6 4 4M5 19l4-1L20 7l-4-4L5 14z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',cloud:'<path d="M6.5 19a4.5 4.5 0 0 1-.3-9A6 6 0 0 1 18 11.2 4 4 0 0 1 17.5 19z"/>',video:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 11 6-3v8l-6-3z"/>',sheet:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 14h16M9 3v18"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h9.6a6.4 6.4 0 0 1 0 12.8H10"/>'
  };
  const types = [
    ['feedback','发起接龙','收信息 收文件 发通知','#fb9900'],['clockin','发起打卡','按天/周/月循环打卡','#15bf9f'],['form','填表问卷','填表 问卷 报名 登记','#5888ef'],['vote','投票评选','人员/作品投票 大型评选活动','#a36fdf'],['exam','在线考试','考试 测验 竞赛','#2bb3f3'],['class','班级专用','发作业 公布成绩','#5888ef'],['score','评分接龙','评分 打分 成绩','#f59e0b'],['activity','活动报名','报名 聚会 订餐 招募','#ef7078'],['appointment','服务预约','预约 排期 约诊 约课','#7878f6'],['draw','抽签抓阄','抓阄 排序 分组 分工','#ff9f00'],['sign','文件签字','通知确认 承诺书','#2bb3f3'],['query','信息查询','成绩 工资 私密信息','#15bf9f'],['wage','工资条','发放工资条 仅本人可见','#15bf9f'],['sign-in','发起签到','查寝 早晚自习 会议活动','#a36fdf']
  ];
  const categories = ['通用','K12','高校','职场办公','门店管理','多媒体收集','信息收集','通知确认','截图收集'];
  const templates = [
    ['群内接龙',160,6,0],['收集图片',35,5,1,'图片材料收集'],['收集文件',24,5,2],['通知确认',19,7,3],['截图收集',22,8,4],['资料回收',23,6,5],['文件签收确认',11,7,6],['活动照片收集',15,5,7],['发起群接龙',192,6,8]
  ];
  const scenes = [
    ['查成绩','学生输入姓名和班级，查询成绩与排名','成绩查询',['姓名','班级'],['示例学生','三年级二班'],[['语文','96'],['数学','98'],['排名','3']]],
    ['查分班','新生输入姓名和身份证号，查看录取班级','新生分班查询',['姓名','身份证号'],['示例学生','000000000000000000'],[['录取班级','一年级二班']]],
    ['查证照','用于从业资格、培训证书、证照到期查询','证照查询',['姓名','证照编号'],['示例学员','JKZ-20260511'],[['有效期','2027-05-10'],['状态','有效']]],
    ['发工资条','员工输入姓名和工号，查看本人工资明细','2026年4月工资查询',['姓名','工号'],['赵明','A1024'],[['部门','运营部'],['应发工资','12800'],['扣款合计','1840'],['实发工资','10960']]],
    ['发货查单','客户通过收件人和手机号，查询发货进度','发货查询',['收件人','手机号'],['示例收件人','00000000000'],[['物流状态','已发货']]],
    ['信息核对','成员先查询本人信息，再在线核对确认','成员信息核对',['姓名','编号'],['示例成员','A01'],[['状态','待确认']]],
    ['座次安排','考试或会议前，按姓名和准考证号查询座位','座次查询',['姓名','准考证号'],['示例考生','2026001'],[['考场','第 1 考场'],['座位','08']]]
  ];
  const typeNames = ['接龙','打卡','填表','投票','考试','作业','评分','活动','服务预约','抽签','签名','信息查询','工资条','签到'];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, letter => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[letter]));
  const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name] || publishIcons[name] || ''}</svg>`;
  const publishIcons = {
    megaphone:'<path d="M4 10v4l9 4V6l-9 4z"/><path d="M4 11H3a1 1 0 0 0-1 1v0a1 1 0 0 0 1 1h1"/><path d="M16 9a4 4 0 0 1 0 6"/>',
    calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    ballot:'<rect x="5" y="9" width="14" height="11" rx="2"/><path d="M9 9V6a3 3 0 0 1 6 0v3m-3 4v3m-1-1h2"/>',
    chat:'<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3-.6L4 20l1.6-4.5a7.5 7.5 0 1 1 14.4-4z"/><path d="M9 11.5h6"/>',
    star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9L6.6 20l1-6.1L3.2 9.5l6.1-.9z"/>',
    form:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    search:'<rect x="5" y="3" width="10" height="13" rx="2"/><path d="M8 7h4M8 10h3"/><circle cx="16" cy="16" r="4"/><path d="m19 19 3 3"/>',
    gift:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9s-4-1-5-3a2.5 2.5 0 0 1 5-1 2.5 2.5 0 0 1 5 1c-1 2-5 3-5 3z"/>',
    pen:'<path d="M5 19h14M14 4l6 6-9 9-6 1 1-6z"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    wage:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3m-1.5-1.5v3"/><path d="M14 15h3"/>'
  };
  const publishApps = [
    ['activity','活动报名','megaphone','#ef7078'],
    ['clockin','发起打卡','calendar','#a36fdf'],
    ['vote','投票评选','ballot','#f5a623'],
    ['feedback','发起接龙','chat','#15bf9f'],
    ['score','评分接龙','star','#3b82f6'],
    ['form','填表问卷','form','#5888ef'],
    ['query','信息查询','search','#15bf9f'],
    ['wage','工资条','wage','#15bf9f'],
    ['draw','抽签抓阄','gift','#ff9f00'],
    ['sign','文件签名','pen','#2bb3f3'],
    ['sign-in','发起签到','check','#a36fdf']
  ];
  const link = (name, query = '') => routes[name] + (query ? `?${query}` : '');
  const button = (label, action, options = '') => `<button type="button" class="btn ${options}" data-action="${action}">${label}</button>`;
  const storagePrefix = 'jlds-pc-demo-';
  const navigationType = performance.getEntriesByType?.('navigation')?.[0]?.type;
  if(navigationType==='reload') {
    ['folders','records','classes','history'].forEach(key=>sessionStorage.removeItem(storagePrefix+key));
  }
  const localRead = (key, fallback) => {try{return JSON.parse(sessionStorage.getItem(storagePrefix+key))??fallback;}catch{return fallback;}};
  const localWrite = (key, value) => {try{sessionStorage.setItem(storagePrefix+key,JSON.stringify(value));return true;}catch{return false;}};
  const store = {folders:localRead('folders',[]),records:localRead('records',[]),classes:localRead('classes',[]),history:localRead('history',[])};
  const handlers = new Map();
  const status = {list:params.get('tab') || 'published', folder:'',filterType:'全部',filterStatus:'状态',classType:params.get('tab') === 'class' ? 'class':'group',classPage:1,classSize:20,classFilter:'全部',classIndex:-1,classContent:{tab:0,type:'全部',state:'全部',update:'',create:''},wageOpen:'',wageSelf:'',wagePublish:'',wagePubFile:'',wagePubSource:'',wagePubStep:1,wagePubPage:1,wageVerifyFilter:'all',wageVerifySearch:'',wageFilter:'all',wageKeyword:'',trash:'relay',type:types.some(item=>item[0]===params.get('type')) ? params.get('type') : 'feedback',category:0,templateTab:'select',keyword:'',size:20};
  let timer;
  function toast(message) {
    document.querySelector('.toast')?.remove();
    const element = document.createElement('div');
    element.className='toast'; element.setAttribute('role','status'); element.textContent=message;
    document.body.append(element); clearTimeout(timer); timer=setTimeout(()=>element.remove(),2300);
  }
  function open(title, body, footer = '', onSubmit) {
    modal.className='modal';
    modal.onclick=null;
    modal.innerHTML=`<form id="modal-form"><header class="modal-head"><h2 id="modal-title">${escape(title)}</h2><button type="button" aria-label="关闭" class="plain" data-close>${icon('close')}</button></header><div class="modal-body">${body}</div><footer class="modal-foot">${footer}</footer></form>`;
    if (!modal.open) modal.showModal();
    modal.querySelector('form').addEventListener('submit', event=>{event.preventDefault();onSubmit?.(new FormData(event.currentTarget));});
    modal.querySelector('[data-close]').addEventListener('click',()=>modal.close());
  }
  const cancel = '<button type="button" class="btn" data-action="close">取消</button>';
  const submit = (name='确定') => `<button type="submit" class="btn primary">${name}</button>`;
  /* 顶部铃铛：仅作为决策 01（发布工资条是否推送通知）的挂载点；通知列表面板已移除 */
  function noticePanel() {
    return `<div class="notice-wrap"><span class="notice-bell" aria-hidden="true">${icon('bell')}</span></div>`;
  }
  function right(showService) {
    const account = `<button type="button" class="plain account" aria-haspopup="dialog" aria-label="打开个人中心" data-action="account"><span class="avatar">接</span><span class="account-name"><b>188****0000</b></span>${icon('chevron')}</button>`;
    return `<div class="right">${showService ? `<button type="button" class="plain service" data-action="service">${icon('help')} 联系客服</button>`:''}<button type="button" aria-haspopup="dialog" class="plain mini" data-action="mini">${icon('mini')} 小程序</button>${noticePanel()}${account}</div>`;
  }
  function publishHeader() {return `<header class="topbar"><a class="back" href="${link('dashboard')}">${icon('back')}返回</a>${right(false)}</header>`;}
  function empty(title, description='', action='') {
    return `<div class="empty"><svg width="74" height="57" viewBox="0 0 74 57" aria-hidden="true"><ellipse cx="37" cy="52" rx="29" ry="4" fill="#f1f3f6"/><path d="M16 24 26 10h22l10 14v21a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z" fill="#f5f7fa" stroke="#e5e7eb"/><path d="M16 24h13l3 6h10l3-6h13" fill="#fff" stroke="#e5e7eb"/><path d="M33 16h8" stroke="#cfece3" stroke-linecap="round" stroke-width="2"/></svg><h3>${title}</h3>${description?`<p>${description}</p>`:''}${action}</div>`;
  }
  function pager(count) {
    // 与工资条明细 / 核对页 / 发布页共用同一套 pg-* 控件
    return `<div class="pager"><span class="pager-note">共 ${count} 条</span><div class="pg-bar"><button type="button" class="pg-arrow" aria-label="上一页" disabled>${icon('back')}</button><button type="button" class="pg-num active" aria-current="page" aria-label="第 1 页">1</button><button type="button" class="pg-arrow next" aria-label="下一页" disabled>${icon('back')}</button><label class="pg-size"><select data-change="page-size" aria-label="每页条数">${[20,50,100].map(size=>`<option value="${size}" ${size===status.size?'selected':''}>${size} 条/页</option>`).join('')}</select>${icon('chevron')}</label></div></div>`;
  }
  function renderConsole(content, mainClass='') {
    const scroll = app.querySelector('.console-main');
    const scrollTop = scroll?.scrollTop || 0;
    app.innerHTML=`<div class="console-shell">${consoleHeader()}${consoleSidebar(page)}<main class="console-main ${mainClass}">${content}</main></div>`;
    app.querySelector('.console-main').scrollTop=scrollTop;
  }
  function manage(content) {renderConsole(`<div class="work">${content}</div>`);}
  function filter(label,key,options) {return `<span class="menu-root">${button(`${escape(label)} ${icon('chevron')}`,`menu:${key}`,'plain')}<span class="menu" data-menu="${key}" hidden>${options.map(option=>`<button type="button" data-action="${key}:${escape(option)}">${escape(option)}</button>`).join('')}</span></span>`;}
  function renderDashboard() {
    const tabs = [['published','发布的'],['participated','参与的'],['collected','收藏的'],['managed','管理的']];
    const label = tabs.find(item=>item[0]===status.list)?.[1] || '发布的';
    const records = status.list === 'published' && !status.folder ? store.records.filter(record=>!record.deleted && (status.filterType==='全部'||record.type===status.filterType) && (status.filterStatus==='状态'||record.state===status.filterStatus)):[];
    const folders = status.list==='published' && !status.folder ? store.folders : [];
    manage(`<div class="dash-row"><nav class="tabs" aria-label="我的接龙">${tabs.map(([id,title])=>`<a href="${link('dashboard',id==='published'?'':`tab=${id}`)}" class="${status.list===id?'active':''}">${title}</a>`).join('')}</nav>${status.list==='published'?button(`${icon('folder')} 新建文件夹`,'folder-new'):''}</div><div class="tablewrap">${status.folder?`<p class="toolbar">${button('‹ 返回','folder-back')} <span>${escape(status.folder)}</span></p>`:''}<table class="data"><thead><tr><th>标题</th><th>${filter(status.filterType,'filter-type',['全部',...typeNames])}</th><th>${filter(status.filterStatus,'filter-state',['状态','草稿','进行中','已结束'])}</th><th>${button(`最后更新 ${icon('chevron')}`,'date:update','plain')}</th><th>${button(`创建时间 ${icon('chevron')}`,'date:create','plain')}</th><th>参与人次</th><th>操作</th></tr></thead><tbody>${folders.map((folder,index)=>`<tr><td><button type="button" class="plain" data-action="folder-open:${index}">${icon('folder')} ${escape(folder)}</button></td><td></td><td></td><td>—</td><td>—</td><td>—</td><td></td></tr>`).join('')}${records.slice(0,status.size).map(record=>`<tr><td><a class="view-link" href="${record.type==='信息查询'?link('query',`draft=${record.id}`):link('editor',`type=${record.kind}&draft=${record.id}`)}">${escape(record.title)}</a></td><td>${escape(record.type)}</td><td><span class="pill">${escape(record.state)}</span></td><td>${escape(record.date)}</td><td>${escape(record.date)}</td><td>0</td><td><button type="button" class="text-button" data-action="record-trash:${record.id}">删除</button></td></tr>`).join('')}</tbody></table>${records.length||folders.length?'':empty(`暂无${label.slice(0,-1)}`,`你${label}接龙会显示在这里`,status.list==='published'?`<a class="btn primary" href="${link('publish')}">发布接龙</a>`:'')}</div>`);
  }
  function renderTrash() {
    const records=store.records.filter(record=>record.deleted);
    const headers=status.trash==='relay'?['标题','状态','接龙类型','发布时间','空间','参与人次','删除时间','操作']:['班级/群组名称','类型','成员数','删除时间','操作'];
    manage(`<div class="toolbar"><h2 class="section-title">回收空间</h2><div class="actions"><button type="button" class="btn danger" data-action="trash-clear" ${!records.length||status.trash==='group'?'disabled':''}>${icon('trash')} 一键删除</button>${button(`${icon('refresh')} 刷新`,'trash-refresh')}</div></div><div class="tabs">${[['relay','接龙'],['group','班级/群组']].map(([id,label])=>`<button type="button" data-action="trash-tab:${id}" class="${status.trash===id?'active':''}">${label}</button>`).join('')}</div><div class="tablewrap"><table class="data"><thead><tr>${headers.map(item=>`<th>${item}</th>`).join('')}</tr></thead><tbody>${status.trash==='relay'?records.slice(0,status.size).map(record=>`<tr><td>${escape(record.title)}</td><td>${escape(record.state)}</td><td>${escape(record.type)}</td><td>${escape(record.date)}</td><td>个人空间</td><td>0</td><td>${escape(record.deleted)}</td><td><button type="button" class="text-button" data-action="record-restore:${record.id}">恢复</button></td></tr>`).join(''):''}</tbody></table>${status.trash==='relay'&&records.length?'':empty(`暂无已删除的${status.trash==='relay'?'接龙':'班级/群组'}`)}</div>${pager(status.trash==='relay'?records.length:0)}`);
  }
  const sampleClasses = [
    {kind:'class',name:'三年级二班（示例）',school:'示例小学',members:32},
    {kind:'class',name:'四年级一班（示例）',school:'示例小学',members:28},
    {kind:'group',name:'工作群',members:16}
  ];
  const classTools = [
    ['表现评价','记录和查看成员日常表现','users','mint'],
    ['作业评价','查看作业提交与评价','edit','blue'],
    ['请假管理','收集班级请假信息','check','amber'],
    ['相册网盘','共享班级照片和文件','folder','violet']
  ];
  const classRelays = [
    {id:'c3-1',space:'三年级二班（示例）',title:'期中考试成绩查询',type:'信息查询',state:'已结束',joined:32,members:32,update:'2026-12-05 18:20',create:'2026-12-01 09:12',owner:'我',mine:true,managed:true,fav:true},
    {id:'c3-2',space:'三年级二班（示例）',title:'秋游报名接龙',type:'活动报名',state:'进行中',joined:27,members:32,update:'2026-12-06 10:05',create:'2026-12-04 16:40',owner:'我',mine:true,managed:true,part:true},
    {id:'c3-3',space:'三年级二班（示例）',title:'家长会回执确认',type:'填表问卷',state:'进行中',joined:19,members:32,update:'2026-12-06 08:30',create:'2026-12-03 11:20',owner:'王芳',part:true},
    {id:'c3-4',space:'三年级二班（示例）',title:'班级图书角借阅登记',type:'填表问卷',state:'已结束',joined:24,members:32,update:'2026-11-28 15:00',create:'2026-11-20 09:00',owner:'王芳',fav:true,part:true},
    {id:'c3-5',space:'三年级二班（示例）',title:'12月值日安排',type:'接龙',state:'草稿',joined:0,members:32,update:'2026-12-06 20:10',create:'2026-12-06 20:10',owner:'我',mine:true,managed:true},
    {id:'c4-1',space:'四年级一班（示例）',title:'数学单元测验成绩',type:'信息查询',state:'已结束',joined:28,members:28,update:'2026-12-02 17:40',create:'2026-11-30 10:00',owner:'我',mine:true,managed:true},
    {id:'c4-2',space:'四年级一班（示例）',title:'元旦联欢会节目报名',type:'活动报名',state:'进行中',joined:15,members:28,update:'2026-12-06 14:10',create:'2026-12-05 09:30',owner:'我',mine:true,managed:true},
    {id:'c4-3',space:'四年级一班（示例）',title:'体质健康测试确认',type:'填表问卷',state:'进行中',joined:21,members:28,update:'2026-12-04 09:00',create:'2026-12-02 14:00',owner:'李强',part:true,fav:true},
    {id:'g1-5',space:'工作群',title:'2026年12月工资条',type:'信息查询',state:'待发送',joined:0,members:16,update:'2026-12-11 14:00',create:'2026-12-11 14:00',owner:'我',mine:true,managed:true,scheduleAt:'2026-12-12 09:00'},
    {id:'g1-1',space:'工作群',title:'2026年11月工资条',type:'信息查询',state:'进行中',joined:16,members:16,update:'2026-12-01 10:00',create:'2026-11-30 18:00',owner:'我',mine:true,managed:true,fav:true},
    {id:'g1-4',space:'工作群',title:'2026年9月工资条',type:'信息查询',state:'已撤回',joined:16,members:16,update:'2026-10-01 10:00',create:'2026-09-30 18:00',owner:'我',mine:true,managed:true,batchRevoked:true},
    // 成员视角：员工只能查看自己的工资条（点开即「我的工资条」）
    {id:'g1-6',space:'工作群',title:'2026年8月工资条',type:'信息查询',state:'已结束',joined:16,members:16,update:'2026-09-01 10:00',create:'2026-08-31 18:00',owner:'静待花开2983',part:true,selfView:true}
  ];
  // 职位：按部门给一组，按下标轮换，避免所有人同一职位
  const wagePositions = {
    技术部:['前端工程师','后端工程师'],
    产品部:['产品经理','产品运营'],
    市场部:['市场专员','品牌策划'],
    人事部:['人事专员','招聘专员'],
    财务部:['会计','出纳'],
    运营部:['运营专员','用户运营']
  };
  const wageRows = [
    ['张伟','技术部',18000,2000,3000,800,1800,2160,1200,true],
    ['王芳','市场部',12000,1500,2000,0,1200,1440,500,true],
    ['李强','产品部',15000,1800,2500,400,1500,1800,800,true],
    ['刘敏','人事部',9000,1000,1200,0,900,1080,200,true],
    ['陈静','财务部',11000,1200,1500,0,1100,1320,400,true],
    ['杨帆','技术部',16000,1800,2800,600,1600,1920,1000,true],
    ['赵磊','运营部',10000,1200,1600,300,1000,1200,300,true],
    ['黄婷','市场部',9500,1000,1500,0,950,1140,250,true],
    ['周凯','技术部',20000,2500,4000,1200,2000,2400,1800,true],
    ['吴倩','产品部',13000,1500,2000,0,1300,1560,600,true],
    ['徐涛','运营部',8500,800,1000,200,850,1020,150,true],
    ['孙悦','人事部',8800,900,1100,0,880,1056,180,true],
    ['马超','技术部',17000,2000,3000,700,1700,2040,1300,false],
    ['朱琳','财务部',10500,1200,1400,0,1050,1260,350,true],
    ['胡军','市场部',11500,1300,1800,500,1150,1380,450,true],
    ['郭静','产品部',14000,1600,2200,0,1400,1680,900,false]
  ].map(([name,dept,base,allowance,bonus,overtime,social,fund,tax,viewed],index)=>{
    const positions = wagePositions[dept] || ['专员'];
    const leavePersonal = index % 4 === 0 ? 1 : 0;      // 事假天数
    const leaveSick = index % 7 === 0 ? 1 : 0;          // 病假天数
    return {
      name,dept,base,allowance,bonus,overtime,social,fund,tax,viewed,
      employeeId:String(39+index),
      position:positions[index % positions.length],
      attendance:22,
      leavePersonal,leaveSick,
      deductPersonal:Math.round(base/30*leavePersonal),          // 事假扣款：日薪按 base/30
      deductSick:Math.round(base*0.4/30*leaveSick),              // 病假扣款：按 40% 日薪
      at:`2026-11-01 09:${String(8+index).padStart(2,'0')}`
    };
  });

  const classMembers = ['张伟','王芳','李强','刘敏','陈静','杨帆','赵磊','黄婷','周凯','吴倩','徐涛','孙悦','马超','朱琳','胡军','郭静','林浩','何雨'];
  const classJoinRequests = [
    {name:'赵磊',note:'我是赵磊家长，申请加入',time:'12-07 08:40',state:'待审核'},
    {name:'何雨',note:'同事推荐加入，申请查看通知',time:'12-06 19:12',state:'待审核'},
    {name:'马超',note:'班级群二维码加入',time:'12-05 14:20',state:'已通过'}
  ];
  const classNotes = [
    ['张伟','主动帮同学讲解错题，课堂表现积极','12-06 15:20'],
    ['刘敏','本周作业完成质量明显提升','12-05 10:12'],
    ['杨帆','课间与同学发生争执，已沟通处理','12-04 16:30'],
    ['黄婷','担任小组长，组织讨论认真负责','12-03 09:05']
  ];
  const classHomeworks = [
    ['语文 · 第七单元习作',26,32,'12-06 20:00'],
    ['数学 · 分数应用题练习',30,32,'12-05 20:00'],
    ['英语 · Unit 5 单词听写',22,32,'12-04 20:00']
  ];
  const classLeaves = [
    ['张伟','事假','12-08 上午','家长接送，已电话确认','待审批'],
    ['刘敏','病假','12-05 全天','已提交医院证明','已通过'],
    ['赵磊','事假','12-04 下午','临时外出','已驳回']
  ];
  const classFiles = [
    ['秋游合影.jpg','3.2 MB','12-05'],
    ['家长会签到表.pdf','860 KB','12-04'],
    ['班级公约.docx','120 KB','12-01'],
    ['运动会视频.mp4','28.6 MB','11-28'],
    ['期中成绩单.xlsx','45 KB','11-26'],
    ['元旦节目单.xlsx','38 KB','11-24']
  ];
  const classSettingsIcon = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3h5l.6 2.3 2 .9 2.1-.8 2.5 4.3-1.5 1.7v2.2l1.5 1.7-2.5 4.3-2.1-.8-2 .9-.6 2.3h-5l-.6-2.3-2-.9-2.1.8-2.5-4.3 1.5-1.7v-2.2L2.3 9.7l2.5-4.3 2.1.8 2-.9z"/><circle cx="12" cy="12" r="3"/></svg>';
  function consoleHeader() {
    const swap = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/></svg>';
    return `<header class="topbar console-header"><div class="lefthead"><a class="brand" href="${link('dashboard')}"><span class="brand-mark">接龙</span>接龙大师</a><button type="button" class="console-team-switch" data-action="team">切换团队版 ${swap}</button></div>${right(true)}</header>`;
  }
  function consoleSidebar(current) {
    const solid = markup => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">${markup}</svg>`;
    const items = [
      ['publish','发布接龙',icon('plus')],
      ['dashboard','我的接龙',solid('<path d="M4 3h6l2 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/>')],
      ['classes','班级|群组',solid('<circle cx="9" cy="6" r="3.5"/><circle cx="17" cy="7" r="2.6"/><path d="M8 12h2a6 6 0 0 1 6 6v3H2v-3a6 6 0 0 1 6-6Zm7 .2h2a5 5 0 0 1 5 5V21h-4v-3a8 8 0 0 0-3-5.8Z"/>')],
      ['templates','模板中心',solid('<path d="M2 2h9v9H2zm11 0h9v9h-9zM2 13h9v9H2zm11 0h9v9h-9z"/>')],
      ['trash','回收空间',solid('<path d="M9 2h6v3h5v2h-2l-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7H4V5h5z"/>')]
    ];
    return `<nav class="console-sidebar" aria-label="控制台">${items.map(([id,label,graphic])=>`<a href="${link(id)}"${id===current?' aria-current="page"':''}${id==='publish'?' class="console-nav-create"':''}><span>${graphic}</span>${label}</a>`).join('')}</nav>`;
  }
  function classEntries() {
    return [...store.classes,...sampleClasses].filter(item=>item.kind===status.classType && (status.classFilter==='全部'||(item.joined?'加入的':'管理的')===status.classFilter));
  }
  const classTabs = ['全部','我参与的','我发布的','我收藏的','我管理的'];
  function classEmpty(title, description='', action='') {
    return `<div class="class-empty"><svg width="120" height="90" viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="78" rx="42" ry="6" fill="#f3f4f6"/><path d="M36 28h48l6 12-8 28a4 4 0 0 1-4 3H42a4 4 0 0 1-4-3l-8-28z" fill="#e6f8f3"/></svg><p>${title}</p>${description?`<span>${description}</span>`:''}${action}</div>`;
  }
  const relayTone = state => state==='进行中'?'live':state==='草稿'?'draft':state==='已撤回'?'revoked':'done';
  const relayGraphic = type => type==='信息查询'?'search':type==='活动报名'?'users':type==='投票评选'?'check':type==='接龙'?'edit':'folder';
  const CURRENT_NICKNAME = '静待花开2983';
  function relativeTime(value) {
    const text=String(value||'').trim();
    const full=text.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    const short=text.match(/^(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    let date=null;
    if(full)date=new Date(+full[1],+full[2]-1,+full[3],+full[4],+full[5]);
    else if(short)date=new Date(new Date().getFullYear(),+short[1]-1,+short[2],+short[3],+short[4]);
    if(!date||Number.isNaN(date.getTime()))return text;
    const minutes=Math.floor((Date.now()-date.getTime())/60000);
    if(minutes<1)return '刚刚';
    if(minutes<60)return `${minutes}分钟前`;
    const hours=Math.floor(minutes/60);
    if(hours<24)return `${hours}小时前`;
    const days=Math.floor(hours/24);
    if(days<7)return `${days}天前`;
    const weeks=Math.floor(days/7);
    if(weeks<5)return `${weeks}周前`;
    const months=Math.floor(days/30);
    return months<12?`${months}个月前`:`${Math.floor(days/365)}年前`;
  }
  const initialOf = value => escape(Array.from(String(value||'成').trim())[0]||'成');
  function spaceCode(space) {
    const name=String(space?.name||'');
    let hash=2166136261;
    for(const char of name){hash^=char.codePointAt(0);hash=Math.imul(hash,16777619)>>>0;}
    let seed=hash||1;
    const alphabet='abcdefghijkmnpqrstuvwxyz23456789';
    let code='';
    for(let index=0;index<8;index++){
      seed^=seed<<13;seed>>>=0;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;
      code+=alphabet[seed%alphabet.length];
    }
    return code;
  }
  function classFilterMenu(label,key,value,options) {
    const chosen=value&&value!=='全部';
    return `<span class="menu-root"><button type="button" class="plain ${chosen?'active':''}" data-action="menu:${key}">${escape(chosen?value:label)} ${icon('chevron')}</button><span class="menu" data-menu="${key}" hidden>${options.map(option=>`<button type="button" class="${option===value?'selected':''}" data-action="${key}:${escape(option)}">${escape(option)}</button>`).join('')}</span></span>`;
  }
  function relaysOf(space) {
    const view=status.classContent;
    const tab=classTabs[view.tab]||'全部';
    let list=classRelays.filter(relay=>relay.space===space);
    if(tab==='我参与的')list=list.filter(relay=>relay.part);
    if(tab==='我发布的')list=list.filter(relay=>relay.mine);
    if(tab==='我收藏的')list=list.filter(relay=>relay.fav);
    if(tab==='我管理的')list=list.filter(relay=>relay.managed);
    if(view.type!=='全部')list=list.filter(relay=>relay.type===view.type);
    if(view.state!=='全部')list=list.filter(relay=>relay.state===view.state);
    if(view.update)list=[...list].sort((a,b)=>view.update==='最早更新'?a.update.localeCompare(b.update):b.update.localeCompare(a.update));
    else if(view.create)list=[...list].sort((a,b)=>view.create==='最早创建'?a.create.localeCompare(b.create):b.create.localeCompare(a.create));
    return list;
  }
  function relayMenuItems(relay) {
    // 成员视角（比如自己的工资条）：没有发放/撤回权限，只留导出、收藏、删除
    if (relay.selfView) {
      return [
        {action:`wage-card-export:${relay.id}`, label:'导出', icon:'download'},
        {action:`class-relay-fav:${relay.id}`, label:relay.fav?'取消收藏':'收藏', icon:'star'},
        {action:`wage-self-delete:${relay.id}`, label:'删除', icon:'trash', danger:true}
      ];
    }
    if (relay.title.includes('工资条')) {
      const revokeExpired = wageRevokeExpired(relay);
      // 定时中的工资条：菜单只留删除、修改时间、立即发送
      if (relay.scheduleAt) {
        return [
          {action:`wage-card-delete:${relay.id}`, label:'删除', icon:'trash', danger:true},
          {action:`wage-card-schedule:${relay.id}`, label:'修改时间', icon:'calendar'},
          {action:`wage-card-send-now:${relay.id}`, label:'立即发送', icon:'send'}
        ];
      }
      // 已经整份撤回的工资条，这个位置换成「删除」
      const allRevoked = wageAllRevoked(relay);
      return [
        allRevoked
          ? {action:`wage-card-delete:${relay.id}`, label:'删除', icon:'trash', danger:true}
          : {action:`wage-card-revoke:${relay.id}`, label:'撤回', icon:'refresh', disabled:revokeExpired, tip:revokeExpired?'发布已超过 24 小时，不可撤回':''},
        {action:`wage-card-export:${relay.id}`, label:'导出数据', icon:'download'},
        {action:`class-relay-fav:${relay.id}`, label:relay.fav?'取消收藏':'收藏', icon:'star'}
      ];
    }
    return [
      relay.state==='草稿'
        ? {action:`class-relay-edit:${relay.id}`, label:'继续编辑', icon:'edit'}
        : {action:`class-relay-data:${relay.id}`, label:'查看数据', icon:'search'},
      {action:`class-relay-copy:${relay.id}`, label:'复制链接', icon:'link'},
      ...(relay.state==='进行中'?[{action:`class-relay-end:${relay.id}`, label:'结束接龙', icon:'check'}]:[]),
      {action:`class-relay-delete:${relay.id}`, label:'删除接龙', icon:'trash', danger:true}
    ];
  }
  function relayMenu(relay) {
    return relayMenuItems(relay).map((item,index)=>`${item.danger&&index?'<span class="menu-sep"></span>':''}<button type="button" class="${item.danger?'danger-item':''}" data-action="${item.action}"${item.disabled?' disabled title="'+escape(item.tip||'当前不可操作')+'"':''}><span class="menu-ico">${icon(item.icon)}</span>${item.label}</button>`).join('');
  }
  function relayCard(relay) {
    const tone=relayTone(relay.state);
    const owner=relay.mine?CURRENT_NICKNAME:relay.owner;
    const isWage=relay.title.includes('工资条');
    const typeName=isWage?'工资条':relay.type;
    const showCount=!relay.selfView;
    const manage=!relay.selfView;
    return `<article class="class-relay" data-action="class-relay:${relay.id}">
      <div class="relay-head">
        <b class="relay-name" title="${escape(relay.title)}">${escape(relay.title)}${relay.fav?'<span class="relay-fav" aria-label="已收藏">★</span>':''}</b>
        ${showCount?`<span class="relay-count">参与 ${relay.joined}</span>`:''}
      </div>
      <div class="relay-foot">
        <span class="relay-tag">${escape(typeName)}</span>
        <span class="relay-owner"><i class="relay-avatar" aria-hidden="true">${initialOf(owner)}</i>${escape(owner)}</span>
        <span class="relay-state ${tone}">${relay.state}</span>
        <span class="relay-update">${relay.state==='草稿'?'编辑':'更新'} ${relativeTime(relay.update)}</span>
        <span class="relay-gap"></span>
        ${relay.state==='进行中'&&manage?`<button type="button" class="relay-invite" data-action="class-relay-invite:${relay.id}">${icon('send')}<span>邀请填写</span></button>`:''}
        <span class="menu-root relay-menu-root"><button type="button" class="plain class-relay-more" aria-label="更多操作" data-action="menu:relay-${relay.id}">···</button><span class="menu" data-menu="relay-${relay.id}" hidden>${relayMenu(relay)}</span></span>
      </div>
    </article>`;
  }
  function classDetail(selected, isClass) {
    const noun=isClass?'班级':'群组';
    const shortcut=(action,label,graphic)=>`<button type="button" class="class-shortcut" data-action="${action}"><span>${graphic}</span>${label}</button>`;
    const role=selected?.joined?'成员':isClass?'班主任':'群主';
    const meta=selected?[noun,selected.school,role,`${selected.members??1}位成员`].filter(Boolean).map(escape).join(' · ')+` · 口令 ${spaceCode(selected)} <button type="button" class="meta-copy" data-action="class-copy-code">复制口令</button>`:'';
    const view=status.classContent;
    const all=selected?classRelays.filter(relay=>relay.space===selected.name):[];
    const list=selected?relaysOf(selected.name):[];
    const filtered=view.tab!==0||view.type!=='全部'||view.state!=='全部'||Boolean(view.update)||Boolean(view.create);
    const types=['全部',...[...new Set(all.map(relay=>relay.type))]];
    const pageSize=status.classSize||20;
    const pageCount=Math.max(1,Math.ceil(list.length/pageSize));
    const currentPage=Math.min(Math.max(1,status.classPage||1),pageCount);
    const pageList=list.slice((currentPage-1)*pageSize,currentPage*pageSize);
    const feed=pageList.length
      ? `<div class="class-feed-list">${pageList.map(relayCard).join('')}</div>`
      : classEmpty(filtered?'没有符合筛选条件的接龙':(isClass?'暂无班级内容':'暂无群接龙'),filtered?'换个筛选条件，或清除后查看全部':(isClass?'发布一条接龙，班级成员就能在群里收到':'发布一条接龙，群成员就能在群里收到'),filtered?button('清除筛选','class-content-reset'):`<a class="btn primary" href="${link('publish')}">发布接龙</a>`);
    const pager=`<footer class="class-pager"><span class="class-pager-total">共 ${list.length} 条</span>${wagePagerBar('class-page','class-size',currentPage,pageCount,pageSize)}</footer>`;
    const more=`<span class="menu-root class-manage-root"><button type="button" class="btn class-manage" data-action="menu:class-more" aria-haspopup="menu">更多管理 ${icon('chevron')}</button><span class="menu class-manage-menu" data-menu="class-more" hidden role="menu"><button type="button" role="menuitem" data-action="class-review">加入人员审核</button></span></span>`;
    return `<section class="class-card class-details" aria-label="${noun}详情">
      <header class="class-detail-head">
        <div class="class-detail-top"><div class="class-detail-name"><h2>${selected?escape(selected.name):'请选择班级/群组'}</h2>${selected?`<p>${meta}</p>`:''}</div>
          ${selected?`<div class="class-shortcuts">${shortcut('class-settings',`${noun}管理`,classSettingsIcon)}${shortcut('class-invite','邀请加群',icon('users'))}<button type="button" class="class-shortcut class-publish" data-action="class-publish"><span>${icon('send')}</span>发布</button>${more}</div>`:''}
        </div>
        ${selected?`<div class="class-content-filters">${classFilterMenu('接龙类型','class-type',view.type,types)}${classFilterMenu('状态','class-state',view.state,['全部','进行中','已结束','草稿'])}${classFilterMenu('最后更新','class-sort-update',view.update,['最近更新','最早更新'])}${classFilterMenu('创建时间','class-sort-create',view.create,['最近创建','最早创建'])}</div>`:''}
      </header>
      ${selected?`<div class="class-content-tabs" role="tablist" aria-label="${noun}接龙">${classTabs.map((label,index)=>`<button type="button" role="tab" aria-selected="${view.tab===index}" data-action="class-content:${index}">${label}</button>`).join('')}</div>`:''}
      <div class="class-feed">${selected?feed:''}</div>
      ${selected?pager:''}
    </section>`;
  }
  function renderClasses() {
    if(wageMatchState.open){renderWageMatch();return;}
    if(status.wagePublish){renderWagePublish();return;}
    const selfRelay=status.wageSelf?classRelays.find(relay=>relay.id===status.wageSelf):null;
    if(selfRelay){renderWageSelf(selfRelay);return;}
    const openedRelay=status.wageOpen?classRelays.find(relay=>relay.id===status.wageOpen):null;
    if(openedRelay){renderWageDetail(openedRelay);return;}
    const isClass=status.classType==='class';
    const noun=isClass?'班级':'群组';
    const entries=classEntries();
    const selected=entries[status.classIndex]||entries[0];
    const items=entries.map((entry,index)=>{
      const active=entry===selected;
      const role=entry.joined?'成员':isClass?'班主任':'群主';
      const meta=[entry.school,`${entry.members??1}位成员`].filter(Boolean).map(escape).join(' · ');
      return `<button type="button" class="class-list-item" aria-pressed="${active}" data-action="class-open:${index}">
        <span class="class-list-row"><span class="class-monogram" aria-hidden="true">${escape(Array.from(entry.name.trim())[0]||noun[0])}</span><b>${escape(entry.name)}</b><span class="class-role">${role}</span></span>
        <span class="class-list-meta">${meta}</span>
      </button>`;
    }).join('');
    renderConsole(`<div class="class-work-inner">
      <header class="class-card class-toolbar">
        <div class="class-kind-tabs" role="tablist" aria-label="班级和群组">${[['class','班级'],['group','群组']].map(([id,label])=>`<button type="button" role="tab" aria-selected="${status.classType===id}" data-action="class-tab:${id}">${label}</button>`).join('')}</div>
        <div class="class-top-actions">${button(`创建${noun}`,'class-new','primary')}${button(`加入${noun}`,'class-join')}<button type="button" class="btn class-notice" data-action="class-notice" aria-label="全局入团审批通知" title="查看全部班级和群组的审批通知">${icon('bell')}</button></div>
      </header>
      <div class="class-columns">
        <section class="class-card class-list" aria-label="我的${noun}">
          <header class="class-list-head"><div><h2>我的${noun}</h2><span>共 ${entries.length} 个</span></div>${filter(status.classFilter,'class-filter',['全部','管理的','加入的'])}</header>
          <div class="class-list-body">${items||classEmpty(`暂无${noun}`)}</div>
        </section>
        ${classDetail(selected,isClass)}
      </div>
    </div>`,'class-work');
  }
  function templateCards(items) {
    return items.length ? `<div class="template-grid">${items.map(([title,views,,idx,coverText])=>`<article class="template-card"><div class="cover"><div class="cover-fallback"><b>${escape(coverText||title)}</b></div><span class="tag">反馈接龙</span><div class="cover-actions">${button('查看详情',`template-detail:${idx}`)}${button('使用模板',`template-use:${idx}`,'primary')}</div></div><div class="caption"><b>${escape(title)}</b><small>浏览量 ${views}</small></div></article>`).join('')}</div>`:empty(status.templateTab==='history'?'暂无使用记录':'暂无模板');
  }
  function templateSearch() {return `<form class="search" data-form="template-search"><input class="field" name="keyword" aria-label="搜索海量模板，拿来即用" placeholder="搜索海量模板，拿来即用" value="${escape(status.keyword)}"><button type="submit" aria-label="搜索" class="plain">${icon('search')}</button></form>`;}
  function categoryTabs(center=false) {
    const items=center?['推荐模板',...categories.slice(1)]:categories;
    return `<div class="categories" role="tablist" aria-label="模板分类">${items.map((item,index)=>`<button type="button" role="tab" aria-selected="${status.category===index}" class="${status.category===index?'active':''}" data-action="template-category:${index}">${item}</button>`).join('')}</div>`;
  }
  function templateResults() {
    return templates.filter(item=>{
      if(status.templateTab==='history') return store.history.includes(item[3]);
      if(page==='publish' && status.type!=='feedback') return false;
      return status.keyword ? `${item[0]}${item[4]||''}`.includes(status.keyword) : (!status.category||item[2]===status.category);
    });
  }
  function renderTemplates() {
    manage(`<div class="template-center"><div class="toolbar"><div><h2 class="section-title">模板中心</h2><p class="muted">精选模板，一键使用，快速发布接龙</p></div>${templateSearch()}</div>${categoryTabs(true)}${templateCards(templateResults())}</div>`);
  }
  function TypeEntry([id,name,caption,color]) {
    const asset=id==='score'?'type-score.svg':`type-${id==='sign-in'?'signin':id}.png`;
    const attrs=`class="type ${status.type===id?'active':''}" style="--type-color:${color}"`;
    const contents=`<img src="pc-assets/${asset}" width="40" height="40" alt=""><span><b>${name}</b><small>${caption}</small></span>`;
    if(id==='query')return `<a ${attrs} href="${link('query')}">${contents}</a>`;
    if(['exam','score','draw','sign','sign-in'].includes(id))return `<a ${attrs} href="${link('editor',`type=${id}`)}">${contents}</a>`;
    return `<button type="button" ${attrs} aria-pressed="${status.type===id}" data-action="create-type:${id}">${contents}</button>`;
  }
  function renderPublish() {
    const modes=[['blank','从空白创建'],['ai','AI创建'],['copy','复制历史接龙']].filter(item=>status.type!=='appointment'||item[0]!=='ai');
    app.innerHTML=`<div class="publish-shell">${publishHeader()}<div class="publish-layout"><aside class="types" aria-label="发布类型">${types.map(TypeEntry).join('')}</aside><main class="publish-body"><div class="publish-inner"><h2>选择创建方式</h2><div class="create-modes">${modes.map(([id,label])=>`<button type="button" class="mode" data-action="create-mode:${id}"><img src="pc-assets/create-${id}.png" alt="" width="40" height="40">${label}</button>`).join('')}</div><div class="template-toolbar"><div class="tabs">${[['select','选择模板创建'],['history','模板使用记录']].map(([id,label])=>`<button type="button" data-action="template-tab:${id}" class="${status.templateTab===id?'active':''}">${label}</button>`).join('')}</div>${status.templateTab==='select'?templateSearch():''}</div>${status.templateTab==='select'?categoryTabs():''}${templateCards(templateResults())}</div></main></div></div>`;
  }
  function storeRecord(values, existing) {
    const id=existing||crypto.randomUUID();
    const index=store.records.findIndex(record=>record.id===id);
    const record={id,date:new Intl.DateTimeFormat('sv-SE',{dateStyle:'short',timeStyle:'short'}).format(new Date()),...values};
    if(index===-1)store.records.unshift(record); else store.records[index]=record;
    if(!localWrite('records',store.records)){if(index===-1)store.records.shift();return null;}
    return id;
  }
  // 二次确认弹窗：标题左对齐 + 双按钮等宽平铺（左次要、右主要）
  function confirmAction(title,message,action) {open(title,`<p>${message}</p>`,cancel+submit(),()=>{modal.close();action();});modal.classList.add('is-confirm');}
  handlers.set('close',()=>modal.close());
  handlers.set('service',()=>open('联系客服','<p class="muted">请通过接龙大师小程序联系在线客服。</p>'));
  handlers.set('mini',()=>open('小程序','<p class="muted">在微信中搜索「接龙大师」，打开小程序。</p>'));
  handlers.set('account',()=>open('个人中心','<p>个人账号</p>'));
  handlers.set('team',()=>open('切换团队版','<p>个人空间</p><p class="muted">暂无可切换的团队</p>'));
  handlers.set('menu',key=>{
    const node=document.querySelector(`[data-menu="${key}"]`);
    if(!node)return;
    const hidden=node.hidden;
    document.querySelectorAll('[data-menu]').forEach(item=>{item.hidden=true;item.classList.remove('menu-up');});
    node.hidden=!hidden;
    if(node.hidden)return;
    const scroller=node.closest('.class-feed');
    const bound=(scroller?scroller.getBoundingClientRect().bottom:innerHeight)-8;
    const anchor=node.parentElement.getBoundingClientRect();
    if(anchor.bottom+node.offsetHeight+8>bound)node.classList.add('menu-up');
  });
  handlers.set('filter-type',value=>{status.filterType=value;renderDashboard();});
  handlers.set('filter-state',value=>{status.filterStatus=value;renderDashboard();});
  handlers.set('date',kind=>open(kind==='update'?'最后更新':'创建时间','<div class="actions"><input class="field" aria-label="开始时间" name="from" type="date"><input class="field" aria-label="结束时间" name="to" type="date"></div>',cancel+submit(),()=>modal.close()));
  handlers.set('folder-new',()=>open('新建文件夹','<label class="row-label">文件夹名称<input required maxlength="30" name="title" class="field" placeholder="请输入文件夹名称"></label>',cancel+submit(),data=>{const value=data.get('title').trim();if(!value)return;if(store.folders.includes(value)){toast('文件夹名称已存在');return;}store.folders.push(value);localWrite('folders',store.folders);modal.close();renderDashboard();}));
  handlers.set('folder-open',index=>{status.folder=store.folders[index];renderDashboard();});
  handlers.set('folder-back',()=>{status.folder='';renderDashboard();});
  handlers.set('record-trash',id=>confirmAction('删除接龙','删除后可在回收空间查看。',()=>{const record=store.records.find(item=>item.id===id);if(!record)return;record.deleted=new Date().toLocaleString('zh-CN');localWrite('records',store.records);renderDashboard();}));
  handlers.set('record-restore',id=>{const record=store.records.find(item=>item.id===id);if(!record)return;delete record.deleted;localWrite('records',store.records);renderTrash();});
  handlers.set('trash-tab',id=>{status.trash=id;renderTrash();});
  handlers.set('trash-refresh',()=>renderTrash());
  handlers.set('trash-clear',()=>confirmAction('一键删除','彻底删除后无法恢复，确定删除吗？',()=>{store.records=store.records.filter(record=>!record.deleted);localWrite('records',store.records);renderTrash();}));
  const renderClassSelection = action=>{renderClasses();app.querySelector(`[data-action="${action}"]`)?.focus({preventScroll:true});};
  handlers.set('class-tab',id=>{if(status.classType===id)return;status.classType=id;status.classIndex=-1;status.classFilter='全部';status.classContent={tab:0,type:'全部',state:'全部',update:'',create:''};renderClassSelection(`class-tab:${id}`);});
  handlers.set('class-filter',value=>{status.classFilter=value;status.classIndex=-1;renderClasses();});
  handlers.set('class-open',index=>{status.classIndex=Number(index);renderClassSelection(`class-open:${index}`);});
  handlers.set('class-content',(index,target)=>{
    target.parentElement.querySelectorAll('button').forEach(button=>button.setAttribute('aria-selected',String(button===target)));
    status.classContent.tab=Number(index);
    renderClasses();
  });
  handlers.set('class-content-reset',()=>{status.classContent={tab:0,type:'全部',state:'全部',update:'',create:''};renderClasses();});
  handlers.set('class-type',value=>{status.classContent.type=value;status.classContent.tab=0;renderClasses();});
  handlers.set('class-state',value=>{status.classContent.state=value;status.classContent.tab=0;renderClasses();});
  handlers.set('class-sort-update',value=>{status.classContent.update=value;status.classContent.create='';renderClasses();});
  handlers.set('class-sort-create',value=>{status.classContent.create=value;status.classContent.update='';renderClasses();});
  handlers.set('class-page',value=>{
    const list=relaysOf(currentSpace()?.name);
    const pageCount=Math.max(1,Math.ceil(list.length/(status.classSize||20)));
    const next=value==='prev'?status.classPage-1:value==='next'?status.classPage+1:Number(value);
    status.classPage=Math.min(Math.max(1,next||1),pageCount);
    renderClasses();
  });
  const relayById = id => classRelays.find(relay=>relay.id===id);
  function openDrawer(head, body, foot='') {
    modal.className='modal drawer';
    modal.innerHTML=`<form id="modal-form"><header class="drawer-head">${head}</header><div class="drawer-body">${body}</div>${foot?`<footer class="drawer-foot">${foot}</footer>`:''}</form>`;
    if(!modal.open) modal.showModal();
    modal.querySelector('[data-close]')?.addEventListener('click',()=>modal.close());
    modal.onclick=event=>{if(event.target===modal)modal.close();};
  }
  const drawerClose = `<button type="button" class="plain drawer-close" aria-label="关闭" data-close>${icon('close')}</button>`;
  const wageGross = row => row.base+row.allowance+row.bonus+row.overtime;
  const wageDeduct = row => row.social+row.fund+row.tax;
  const wageNet = row => wageGross(row)-wageDeduct(row);
  const wageMoney = value => '¥'+Math.round(value).toLocaleString('zh-CN');
  function wageLine(label,value) {
    return `<div class="wage-detail-line"><span>${label}</span><span>${wageMoney(value)}</span></div>`;
  }
  function wageRowHtml(row) {
    return `<tr class="wage-row" data-action="wage-row:${escape(row.name)}">
      <td><span class="wage-person"><span class="wage-avatar">${escape(row.name[0])}</span><b>${escape(row.name)}</b></span></td>
      <td class="wage-dept">${escape(row.dept)}</td>
      <td class="num">${wageMoney(wageGross(row))}</td>
      <td class="num wage-deduct">-${wageMoney(wageDeduct(row))}</td>
      <td class="num wage-net">${wageMoney(wageNet(row))}</td>
      <td>${row.viewed?'<span class="wage-state read">已查看</span>':'<span class="wage-state unread">未读</span>'}</td>
      <td class="num"><span class="wage-more">明细${icon('chevron')}</span></td>
    </tr>
    <tr class="wage-detail-row" data-wage-detail="${escape(row.name)}" hidden><td colspan="7">
      <div class="wage-detail">
        <div><h4>收入项</h4>${[['基本工资',row.base],['岗位补贴',row.allowance],['绩效奖金',row.bonus],['加班费',row.overtime]].map(([label,value])=>wageLine(label,value)).join('')}<div class="wage-detail-line wage-detail-sub"><span>应发合计</span><span>${wageMoney(wageGross(row))}</span></div></div>
        <div><h4>扣款项</h4>${[['个人社保',row.social],['个人公积金',row.fund],['个人所得税',row.tax]].map(([label,value])=>wageLine(label,value)).join('')}<div class="wage-detail-line wage-detail-sub"><span>扣款合计</span><span>-${wageMoney(wageDeduct(row))}</span></div></div>
        <div class="wage-detail-total"><small>实发工资</small><b>${wageMoney(wageNet(row))}</b><span>${row.viewed?`${row.at} 已查看`:'尚未查看'}</span></div>
      </div>
    </td></tr>`;
  }
  function wageDrawer(relay) {
    const read=wageRows.filter(row=>row.viewed).length;
    const gross=wageRows.reduce((sum,row)=>sum+wageGross(row),0);
    const net=wageRows.reduce((sum,row)=>sum+wageNet(row),0);
    const head=`<div class="drawer-title"><div class="drawer-title-top"><h2>${escape(relay.title)}</h2><span class="state-chip done">已发放</span></div><p class="drawer-meta">信息查询 · 我发布 · ${relay.create} 创建 · 口令 ${spaceCode(currentSpace())}</p></div>${drawerClose}`;
    const summary=`<div class="wage-summary">
      <div><small>应发总额</small><b>${wageMoney(gross)}</b></div>
      <div class="accent"><small>实发总额</small><b>${wageMoney(net)}</b></div>
      <div><small>已查看</small><b>${read}<em>/ ${wageRows.length} 人</em></b></div>
      <div><small>未查看</small><b>${wageRows.length-read}<em>人</em></b></div>
    </div>`;
    const tabs=`<div class="wage-tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-action="wage-tab:list">发放明细<em>${wageRows.length}</em></button><button type="button" role="tab" aria-selected="false" data-action="wage-tab:settings">发放设置</button></div>`;
    const list=`<div class="wage-panel" data-wage-panel="list"><table class="wage-table"><thead><tr><th>员工</th><th>部门</th><th class="num">应发</th><th class="num">扣款</th><th class="num">实发</th><th>状态</th><th class="num">操作</th></tr></thead><tbody>${wageRows.map(wageRowHtml).join('')}</tbody></table></div>`;
    const settings=`<div class="wage-panel" data-wage-panel="settings" hidden><dl class="wage-settings">
      <div><dt>发放范围</dt><dd>${escape(currentSpace()?.name||'')} · ${wageRows.length} 人</dd></div>
      <div><dt>查看权限</dt><dd>仅本人可见，负责人可查看发放状态</dd></div>
      <div><dt>撤回规则</dt><dd>发放后 24 小时内可整份撤回，撤回后数据保留</dd></div>
      <div><dt>数据来源</dt><dd>2026 年 11 月工资表.xlsx</dd></div>
    </dl><p class="wage-note">工资数据仅用于本群发放，成员之间互不可见。</p></div>`;
    const foot=`<button type="button" class="btn" data-action="wage-export">${icon('save')} 导出工资表</button><button type="button" class="btn" data-action="wage-revoke">撤回发放</button><button type="button" class="btn primary" data-close>完成</button>`;
    openDrawer(head, summary+tabs+list+settings, foot);
  }
  function relayDrawer(relay) {
    const percent=relay.members?Math.round(relay.joined/relay.members*100):0;
    const tone=relay.state==='进行中'?'live':relay.state==='草稿'?'draft':relay.state==='已撤回'?'revoked':'done';
    const head=`<div class="drawer-title"><div class="drawer-title-top"><h2>${escape(relay.title)}</h2><span class="state-chip ${tone}">${relay.state}</span></div><p class="drawer-meta">${escape(relay.type)} · ${relay.mine?'我发布':`${escape(relay.owner)} 发布`} · 更新 ${relay.update.slice(5)}</p></div>${drawerClose}`;
    const summary=`<div class="relay-overview"><div><small>已参与</small><b>${relay.joined}</b></div><div><small>应参与</small><b>${relay.members}</b></div><div><small>完成率</small><b>${percent}%</b></div></div>`;
    let body=summary;
    if(relay.state==='草稿') {
      body+=empty('草稿尚未发布','发布后成员才能填写');
    } else {
      const people=classMembers.slice(0,relay.members).map((name,index)=>{
        const done=index<relay.joined;
        return `<tr><td><span class="wage-person"><span class="wage-avatar">${escape(name[0])}</span><b>${escape(name)}</b></span></td><td class="wage-dept">${index%3===0?'技术部':index%3===1?'市场部':'运营部'}</td><td>${done?'<span class="wage-state read">已提交</span>':'<span class="wage-state unread">未提交</span>'}</td><td class="num wage-deduct">${done?'12-0'+(index%5+1)+' 09:'+String(10+index).padStart(2,'0'):'—'}</td></tr>`;
      }).join('');
      body+=`<h3 class="drawer-section">参与情况</h3><div class="wage-panel"><table class="wage-table"><thead><tr><th>成员</th><th>部门</th><th>状态</th><th class="num">提交时间</th></tr></thead><tbody>${people}</tbody></table></div>`;
    }
    const foot=`<button type="button" class="btn" data-action="relay-export">${icon('save')} 导出名单</button>${relay.state==='进行中'?`<button type="button" class="btn" data-action="class-relay-invite:${relay.id}">${icon('send')} 邀请填写</button>`:''}<button type="button" class="btn primary" data-close>完成</button>`;
    openDrawer(head, body, foot);
  }
  const wageBatches = new Map();
  const wageView = {department:'all',sent:'all',viewed:'all',page:1,size:10};
  const wageMatchState = {publish:false,relays:new Set(),open:false,choices:[],released:[],matched:{}};
  const activeWageRelay = () => classRelays.find(relay => relay.id === status.wageOpen);
  const wageTimestamp = value => new Date(value).toLocaleString('sv-SE').slice(0,16);
  function wageBatch(relay = activeWageRelay()) {
    if (!relay) return [];
    if (!wageBatches.has(relay.id)) {
      const month = Number(relay.title.match(/年(\d{1,2})月/)?.[1] || 11);
      const offset = Math.max(0,11-month);
      const sentTime = new Date(relay.create.replace(' ','T')).getTime();
      const records = [];
      wageRows.slice(0,relay.members ?? wageRows.length).forEach((seed,index) => {
        // 定时发送：到点前全部保持未发送；其他批次构造混合状态用于演示
        const forced = index === 0 && relay.selfState ? relay.selfState : '';
        // 整份撤回的批次：全部成员都是「已撤回」，成员端都看不到
        const delivery = relay.scheduleAt ? 'unsent' : relay.batchRevoked ? 'revoked' : (forced || ((index + offset) % 6 === 0 ? 'unsent' : (index + offset) % 6 === 1 ? 'revoked' : 'sent'));
        const isSent = delivery === 'sent';
        const viewed = isSent && index % 3 !== 0;
        const viewedTime = sentTime + (14*60 + index*3)*60000;
        // 一位成员只有一条记录：撤回只是在原记录上改状态，重新发送也原地恢复，不另起留痕行
        const base = {...seed,rid:relay.id+'~'+index+'~1',round:1,bonus:Math.max(0,seed.bonus-offset*100),sent:delivery,sentAt:delivery==='unsent'?'':relay.create,viewed,at:viewed?wageTimestamp(viewedTime):'',revokedAt:relay.batchRevoked?wageTimestamp(sentTime + 24*60*60000):''};
        records.push(base);
      });
      wageBatches.set(relay.id,records);
    }
    return wageBatches.get(relay.id);
  }
  const wageSourceMeta = relay => {
    const records = wageBatch(relay);
    const sent = typeof relay.mockSent === 'number' ? Math.min(relay.mockSent, records.length) : records.filter(row=>row.sent==='sent').length;
    return `${records.length} 人 · 已发送 ${sent} 人`;
  };
  // 原型演示用：本群没有历史工资条时，用两条假数据兜底
  const wageSourceMocks = [
    {id:'wage-source-mock-11',title:'2026年11月工资条',space:'',create:'2026-11-05 10:20:00',members:16,joined:10,mockSent:10,type:'工资条',owner:'静待花开2983',mine:true,update:'2026-11-05 10:20:00',state:'进行中'},
    {id:'wage-source-mock-10',title:'2026年10月工资条',space:'',create:'2026-10-09 09:40:00',members:16,joined:16,mockSent:16,type:'工资条',owner:'静待花开2983',mine:true,update:'2026-10-09 09:40:00',state:'已完成'}
  ];
  const wageSourceById = id => classRelays.find(relay=>relay.id===id) || wageSourceMocks.find(relay=>relay.id===id) || null;
  function openWageSourcePicker() {
    const spaceName = currentSpace()?currentSpace().name:'工作群';
    const history = classRelays.filter(relay=>relay.title.includes('工资条') && relay.space===spaceName);
    const list = history.length >= 2 ? history : wageSourceMocks;
    const rows = list.map(relay=>{
      const picked = status.wagePubSource===relay.id;
      return `<button type="button" class="wage-src-item${picked?' is-picked':''}" data-action="wage-src-pick:${relay.id}">
        <span class="wage-src-main"><b>${escape(relay.title)}</b><small>${wageSourceMeta(relay)}</small></span>
        ${picked?`<span class="wage-src-check">${icon('check')}</span>`:''}
      </button>`;
    }).join('');
    open('选择数据来源', `<div class="wage-src-list">${rows||empty('还没有可沿用的工资条')}</div>`);
  }
  function resetWageFilters() {
    Object.assign(wageView,{department:'all',sent:'all',viewed:'all',page:1});
    status.wageKeyword='';
    status.wageFilter='all';
  }
  function filteredWageRows() {
    const keyword = status.wageKeyword.trim().toLowerCase();
    return wageBatch().filter(row => (wageView.department==='all'||row.dept===wageView.department)
      // 统计卡的「未发送」含已撤回的人，点进去要一起列出来
      && (wageView.sent==='all'||(wageView.sent==='unsent'?(row.sent==='unsent'||row.sent==='revoked'):row.sent===wageView.sent))
      && (wageView.viewed==='all'||String(row.viewed)===wageView.viewed)
      && (!keyword||[row.name,row.dept,row.employeeId].some(value=>value.toLowerCase().includes(keyword))));
  }
  // 短日期：2026-12-02 09:12 → 12-02
  const wageShortDate = value => String(value||'').slice(5,10);
  function wageTableRow(row, index = 0) {
    const name = escape(row.name);
    const key = row.rid || row.name;
    const sent = row.sent === 'sent';
    const revoked = row.sent === 'revoked';
    const batch = wageBatch();
    // 同一个人多条记录用同一个头像色，避免看起来像两个人
    const firstAt = batch.findIndex(item=>item.name===row.name);
    const tone = ['mint','sky','lilac','peach','sand'][(firstAt>=0?firstAt:index) % 5];
    const avatar = '<span class="wx-avatar '+tone+'">'+escape(row.name.slice(0,1))+'</span>';
    // 对齐小程序原型：状态只有 未发送/未查看/已查看/已撤回，浅色框标签；确认情况不是本原型的字段
    let viewTag;
    if(revoked) viewTag = '<span class="wx-view revoked">已撤回</span>';
    else if(!sent) viewTag = '<span class="wx-view unsent">未发送</span>';
    else if(row.viewed) viewTag = '<span class="wx-view yes">已查看</span>';
    else viewTag = '<span class="wx-view no">未查看</span>';
    let ops;
    const viewOp = '<button type="button" class="wage-op" data-action="wage-view-one:'+key+'">查看工资条</button>';
    const editOp = '<button type="button" class="wage-op" data-action="wage-edit-one:'+key+'">编辑</button>';
    if(sent) ops = '<button type="button" class="wage-op" data-action="wage-open:'+key+'">查看工资条</button><button type="button" class="wage-op" data-action="wage-revoke-one:'+key+'">撤回工资条</button>';
    // 已撤回：同一行上处理——可以先编辑，再原地重新发送，恢复后回到「未查看」并重新出现「撤回工资条」
    else if(revoked) ops = viewOp+editOp+'<button type="button" class="wage-op" data-action="wage-send-one:'+key+'">重新发送</button>';
    // 未发送：可以边发边改，发送前把数据先校对一遍
    else ops = viewOp+editOp+'<button type="button" class="wage-op" data-action="wage-send-one:'+key+'">发送工资条</button>';
    return '<tr'+(revoked?' class="is-revoked"':'')+'><td><span class="wx-person">'+avatar+'<b>'+name+'</b></span></td>'
      +'<td class="wx-dept">'+escape(row.dept)+'</td>'
      +'<td>'+viewTag+'</td>'
      +'<td class="wage-operations">'+ops+'</td></tr>';
  }
  function wagePagination(total) {
    const pages = Math.max(1,Math.ceil(total/wageView.size));
    // 与核对页 / 发布页共用同一套翻页控件（wagePagerBar），保证三处样式完全一致
    return '<span class="wage-foot-note">共 '+total+' 条'+(total!==wageBatch().length?'（筛选后）':'')+'</span>'
      + wagePagerBar('wage-page','wage-size',wageView.page,pages,wageView.size);
  }
  function wageFilterRows() {
    const rows = filteredWageRows();
    wageView.page=Math.min(wageView.page,Math.max(1,Math.ceil(rows.length/wageView.size)));
    const body=document.querySelector('[data-wage-body]');
    if(body)body.innerHTML=rows.slice((wageView.page-1)*wageView.size,wageView.page*wageView.size).map(wageTableRow).join('');
    const empty=document.querySelector('[data-wage-empty]');
    if(empty)empty.hidden=rows.length>0;
    const pagination=document.querySelector('[data-wage-pagination]');
    if(pagination)pagination.innerHTML=wagePagination(rows.length);
    const total=document.querySelector('[data-wage-filter-total]');
    if(total)total.textContent='当前 '+rows.length+' 人 · 实发合计 '+wageMoney(rows.reduce((sum,row)=>sum+wageNet(row),0));
  }
  function wageDrawerEl(){ return document.querySelector('.wage-drawer-root'); }
  function closeWageDrawer(){
    const root=wageDrawerEl();if(!root)return;
    root.classList.remove('is-open');
    document.body.classList.remove('wage-drawer-open');
    document.documentElement.classList.remove('wage-drawer-open');
    setTimeout(()=>{if(root&&!root.classList.contains('is-open'))root.remove();},300);
  }
  // 面板贴在详情白卡右半边，不整页覆盖
  function placeWageDrawer(aside) {
    if (!aside) return;
    const card = document.querySelector('.detail-card');
    const cr = card ? card.getBoundingClientRect() : null;
    const vw = window.innerWidth, vh = window.innerHeight;
    let top = 12, bottom = 12, right = 12, width = 520;
    if (cr) {
      top = Math.max(Math.round(cr.top), 12);
      bottom = Math.max(Math.round(vh - Math.min(cr.bottom, vh - 12)), 12);
      right = Math.max(Math.round(vw - Math.min(cr.right, vw - 12)), 12);
      width = Math.min(560, Math.max(420, Math.round(cr.width * 0.44)));
      if (vh - top - bottom < 480) { top = 12; bottom = 12; }
    }
    aside.style.top = top + 'px';
    aside.style.bottom = bottom + 'px';
    aside.style.right = right + 'px';
    aside.style.width = width + 'px';
  }
  function openWageSlip(key) {
    const row = wageBatch().find(item => (item.rid || item.name) === key);
    const relay = activeWageRelay();
    if (!row || !relay) return;
    const money = value => '¥'+Number(value||0).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
    const income = (Number(row.base)||0)+(Number(row.allowance)||0)+(Number(row.bonus)||0);
    const deduct = (Number(row.deductPersonal)||0)+(Number(row.deductSick)||0)+(Number(row.social)||0)+(Number(row.fund)||0);
    const net = income-deduct;
    const sent = row.sent === 'sent';
    const revoked = row.sent === 'revoked';
    const stateText = sent ? '已发送，只读' : revoked ? '已撤回，可修改' : '未发送，可修改';
    const stateClass = sent ? 'is-sent' : revoked ? 'is-revoked' : 'is-unsent';
    const wdRow = (label,value,opts) => {
      const o = opts || {};
      const cls = ['wd-row', o.total?'is-total':'', o.gap?'is-gap':''].filter(Boolean).join(' ');
      return '<div class="'+cls+'"><span class="wd-key">'+label+'</span><span class="wd-val'+(o.num?' num':'')+(o.strong?' is-strong':'')+'">'+escape(String(value))+'</span></div>';
    };
    const moneyRow = (label,value,opts) => wdRow(label, money(value), Object.assign({num:true}, opts||{}));
    const body = '<div class="wd-form">'
      +wdRow('姓名', row.name)
      +wdRow('工号', row.employeeId)
      +wdRow('部门', row.dept)
      +wdRow('职位', row.position||'专员')
      +wdRow('应出勤天数', Math.round(Number(row.attendance)||0)+' 天', {gap:true})
      +wdRow('事假', Math.round(Number(row.leavePersonal)||0)+' 天')
      +wdRow('病假', Math.round(Number(row.leaveSick)||0)+' 天')
      +moneyRow('基本工资', row.base, {gap:true})
      +moneyRow('岗位补贴', row.allowance)
      +moneyRow('奖金', row.bonus)
      +moneyRow('事假扣款', row.deductPersonal||0, {gap:true})
      +moneyRow('病假扣款', row.deductSick||0)
      +moneyRow('个人社保', row.social)
      +moneyRow('个人公积金', row.fund)
      +moneyRow('应发合计', income, {gap:true})
      +moneyRow('扣款合计', deduct)
      +moneyRow('实发金额', net, {strong:true})
      +'</div>';
    const foot = (sent ? '' : '<button type="button" class="btn wd-edit" data-action="wage-edit-one:'+escape(row.rid||row.name)+'">编辑</button>')
      +'<button type="button" class="btn primary" data-action="wage-drawer-close">关闭</button>';
    wageDrawerEl()?.remove();
    const root = document.createElement('div');
    root.className = 'wage-drawer-root';
    root.innerHTML = '<div class="wage-drawer-mask" data-action="wage-drawer-close"></div>'
      +'<aside class="wage-drawer" role="dialog" aria-modal="true" aria-label="'+escape(row.name)+'的工资条">'
      +'<button type="button" class="wd-close" aria-label="关闭" data-action="wage-drawer-close">'+icon('close')+'</button>'
      +'<header class="wd-head"><span class="wd-avatar" aria-hidden="true">'+escape(Array.from(row.name)[0]||'员')+'</span>'
      +'<div class="wd-id"><h3>'+escape(row.name)+'</h3><p>'+escape(row.dept)+' · 工号 '+escape(row.employeeId)+'</p></div>'
      +'<span class="wd-state '+stateClass+'">'+stateText+'</span>'
      +'</header>'
      +'<div class="wd-body">'+body+'</div>'
      +'<footer class="wd-foot">'+foot+'</footer>'
      +'</aside>';
    document.body.appendChild(root);
    document.body.classList.add('wage-drawer-open');
    document.documentElement.classList.add('wage-drawer-open');
    const aside = root.querySelector('.wage-drawer');
    placeWageDrawer(aside);
    requestAnimationFrame(()=>{ placeWageDrawer(aside); root.classList.add('is-open'); });
  }
  // 编辑单条工资条：只能改工资数据，姓名/工号/部门是匹配结果的锚点，不给改
  function openWageEdit(key) {
    const row = wageBatch().find(item => (item.rid || item.name) === key);
    const relay = activeWageRelay();
    if (!row || !relay) return;
    const money = value => '¥'+Number(value||0).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
    const numberField = (label,field,unit,step) => '<label class="wd-row wd-row-edit"><span class="wd-key">'+label+'</span>'
      +'<span class="wd-val"><input class="wd-input" type="number" inputmode="decimal" min="0" step="'+step+'" data-wage-field="'+field+'" value="'+Number(row[field]||0)+'"><i class="wd-unit">'+unit+'</i></span></label>';
    const totalRow = (label,field) => '<div class="wd-row is-total"><span class="wd-key">'+label+'</span><span class="wd-val num is-strong" data-wage-total="'+field+'">'+money(row[field]||0)+'</span></div>';
    const fixed = (label,value) => '<div class="wd-row is-fixed"><span class="wd-key">'+label+'</span><span class="wd-val">'+escape(String(value||''))+'</span></div>';
    const body = '<div class="wd-form wd-form-edit">'
      +fixed('姓名',row.name)
      +fixed('工号',row.employeeId)
      +fixed('部门',row.dept)
      +numberField('应出勤天数','attendance','天',1)
      +numberField('事假','leavePersonal','天',1)
      +numberField('病假','leaveSick','天',1)
      +numberField('基本工资','base','元',0.01)
      +numberField('岗位补贴','allowance','元',0.01)
      +numberField('奖金','bonus','元',0.01)
      +numberField('事假扣款','deductPersonal','元',0.01)
      +numberField('病假扣款','deductSick','元',0.01)
      +numberField('个人社保','social','元',0.01)
      +numberField('个人公积金','fund','元',0.01)
      +totalRow('应发合计','income')
      +totalRow('扣款合计','deduct')
      +totalRow('实发金额','net')
      +'</div>';
    wageDrawerEl()?.remove();
    const root = document.createElement('div');
    root.className = 'wage-drawer-root';
    root.dataset.editKey = key;
    root.innerHTML = '<div class="wage-drawer-mask" data-action="wage-drawer-close"></div>'
      +'<aside class="wage-drawer" role="dialog" aria-modal="true" aria-label="编辑'+escape(row.name)+'的工资条">'
      +'<button type="button" class="wd-close" aria-label="关闭" data-action="wage-drawer-close">'+icon('close')+'</button>'
      +'<header class="wd-head"><span class="wd-avatar" aria-hidden="true">'+escape(Array.from(row.name)[0]||'员')+'</span>'
      +'<div class="wd-id"><h3>编辑 · '+escape(row.name)+'</h3><p>'+escape(row.dept)+' · 工号 '+escape(row.employeeId)+'</p></div>'
      +'<span class="wd-state is-unsent">编辑中</span>'
      +'</header>'
      +'<div class="wd-body">'+body+'</div>'
      +'<footer class="wd-foot"><button type="button" class="btn" data-action="wage-drawer-close">取消</button><button type="button" class="btn primary" data-action="wage-edit-save">保存修改</button></footer>'
      +'</aside>';
    document.body.appendChild(root);
    document.body.classList.add('wage-drawer-open');
    document.documentElement.classList.add('wage-drawer-open');
    const aside = root.querySelector('.wage-drawer');
    placeWageDrawer(aside);
    requestAnimationFrame(()=>{ placeWageDrawer(aside); root.classList.add('is-open'); });
    const value = field => Math.max(0, Number(root.querySelector('[data-wage-field="'+field+'"]')?.value) || 0);
    const refresh = () => {
      const income = value('base') + value('allowance') + value('bonus');
      const deduct = value('deductPersonal') + value('deductSick') + value('social') + value('fund');
      const set = (field, amount) => { const node = root.querySelector('[data-wage-total="'+field+'"]'); if (node) node.textContent = money(amount); };
      set('income', income); set('deduct', deduct); set('net', income - deduct);
    };
    root.querySelectorAll('[data-wage-field]').forEach(input => input.addEventListener('input', refresh));
    refresh();
  }
  // 匹配是「一条一条保存」的：已保存的异常按成员名记在 matched 里，没保存的继续算异常
  const wageMatchScope = () => status.wagePublish ? 'pub' : 'relay:' + (activeWageRelay() ? activeWageRelay().id : '');
  const wageMatchedMap = () => (wageMatchState.matched || (wageMatchState.matched = {}));
  const wageMatchedName = item => wageMatchedMap()[wageMatchScope() + ':' + item.key] || '';
  // 重复的两条不参与匹配（都当作未匹配），所以永远留在待处理里
  const wagePendingIssues = () => wageMatchIssues().filter(item => !wageMatchedName(item));
  // 已解绑、还没重新配人的工资条同样算待处理
  const wageIssueCount = () => wagePendingIssues().length + (wageMatchState.released||[]).length;
  // 待处理的导入异常：前两条是重名 / 找不到人，后两条是同一员工被导入了两条（工号 62 出现两次）
  function wageMatchIssues() {
    return [
      {key:'i1',source:'张玮',employeeId:'51',dept:'技术部',position:'前端工程师',net:'19,000.00',note:'姓名与群成员不一致'},
      {key:'i2',source:'郭婧',employeeId:'52',dept:'人事部',position:'人事专员',net:'11,700.00',note:'未找到同名群成员'},
      {key:'i3',source:'李静',employeeId:'62',dept:'财务部',position:'会计',net:'12,800.00',note:'重复匹配',dupGroup:'g1'},
      {key:'i4',source:'李静',employeeId:'62',dept:'财务部',position:'会计',net:'15,600.00',note:'重复匹配',dupGroup:'g1'}
    ];
  }
  // 已有工资条的成员：下拉里照常可选，选中后提示一句并自动解绑原配对
  function wageSettledRows() {
    if (status.wagePublish) {
      const src = wageSourceById(status.wagePubSource);
      // 直接进匹配页时草稿还没建，这里按同一个数据源兜底建一次
      if (!wageDraft.ready || wageDraft.source !== (src ? src.id : '')) return ensureWageDraft(src);
      return wageDraft.rows;
    }
    const relay = activeWageRelay();
    return relay ? wageBatch(relay) : [];
  }
  function wageSettledNames() {
    const rows = wageSettledRows();
    const own = new Set(wageMatchIssues().map(item => item.source));
    const released = new Set((wageMatchState.released||[]).map(item => item.name));
    const taken = new Set((wageMatchState.released||[]).map(item => item.chosen).filter(Boolean));
    return rows.map(row => row.name).filter(name => name && !own.has(name) && !released.has(name) && !taken.has(name));
  }
  // 已解绑的工资条：不弹提示条，直接把这条数据挪到下面的未匹配列表里，重新选个成员就配回去
  const wageDraftNet = row => (Number(row.base)||0)+(Number(row.allowance)||0)-(Number(row.deductPersonal)||0)-(Number(row.deductSick)||0)-(Number(row.social)||0)-(Number(row.fund)||0);
  function wageReleaseRow(name){
    const released = wageMatchState.released || (wageMatchState.released = []);
    if (released.some(item => item.name === name)) return;
    const rows = wageSettledRows();
    const index = rows.findIndex(row => row.name === name);
    const row = index >= 0 ? rows[index] : null;
    released.push({
      rowIndex: index,
      name,
      employeeId: row ? row.employeeId : '',
      dept: row ? row.dept : '',
      net: row ? wageDraftText(wageDraftNet(row),'money') : '0.00',
      chosen: ''
    });
  }
  const wagePickValue = (kind,k) => kind==='issue' ? ((wageMatchState.choices||[])[k]||'') : (((wageMatchState.released||[])[k]||{}).chosen||'');
  // 选项尾部的标记：已匹配=系统给这个人配过工资条，已选择=这条列表里另一行选了他
  function wagePickFlag(name, kind, k){
    if (wagePickValue(kind,k) === name) return '';
    if (wageSettledNames().includes(name)) return '已匹配';
    const issues = wageMatchIssues();
    const issueOwner = (wageMatchState.choices||[]).findIndex((value,index)=>index!==(kind==='issue'?k:-1) && issues[index] && !wageMatchedName(issues[index]) && value===name);
    if (issueOwner >= 0) return '已选择';
    const relOwner = (wageMatchState.released||[]).findIndex((rel,index)=>index!==(kind==='rel'?k:-1) && rel.chosen===name);
    return relOwner >= 0 ? '已选择' : '';
  }
  function renderWageMatch() {
    const issues = wageMatchIssues();
    // 只列还没保存的异常；所有数据都使用普通的成员选择框
    const liveIndex = issues.map((item,index)=>index).filter(index => !wageMatchedName(issues[index]));
    const live = liveIndex.map(index => issues[index]);
    const released = wageMatchState.released || [];
    const space=currentSpace();
    const spaceName=space?space.name:'工作群';
    const source=status.wagePublish?(status.wagePubFile||wageSourceById(status.wagePubSource)?.title||'工资表'):activeWageRelay()?.title||'工资条';
    const total = wageDraft.ready ? wageDraft.rows.length : 16;
    const pending = live.length + released.length;
    // 选项全部可点：被占用的人只挂一个尾部标签，选中时先弹窗确认，确认后自动解绑原来那条
    const pickItems = (kind,k,chosen) => classMembers.map((name, memberIndex) => {
      const flag = wagePickFlag(name,kind,k);
      return '<button type="button" class="wm-pick-item'+(name===chosen?' is-selected':'')+(flag?' has-flag':'')+'" role="option" aria-selected="'+(name===chosen)+'" data-name="'+escape(name)+'" data-member="'+memberIndex+'" data-action="'+(kind==='issue'?'wage-pick-set':'wage-rel-set')+':'+k+':'+memberIndex+'">'
        +'<span class="wm-pick-name">'+escape(name)+'</span>'
        +'<span class="wm-pick-tag"'+(flag?'':' hidden')+'>'+flag+'</span>'
        +icon('check')+'</button>';
    }).join('');
    const picker = (kind,k,chosen,label) => '<div class="wm-pick" data-pick-root="'+k+'" data-pick-kind="'+kind+'">'
      +'<button type="button" class="wm-pick-btn" data-action="wage-pick-toggle:'+kind+':'+k+'" aria-haspopup="listbox" aria-expanded="false"><span class="wm-pick-value'+(chosen?'':' is-placeholder')+'">'+escape(chosen||'请选择群成员')+'</span>'+icon('chevron')+'</button>'
      +'<div class="wm-pick-menu" role="listbox" aria-label="'+escape(label)+'" data-pick-menu="'+k+'" hidden>'+pickItems(kind,k,chosen)+'</div>'
      +'</div>';
    const rows = liveIndex.map(index=>{
      const item = issues[index];
      const chosen = wagePickValue('issue',index);
      const isDup = !!item.dupGroup;
      return '<div class="wm-page-row'+(isDup?' is-dup':'')+'" data-match-row="'+escape([item.source,item.employeeId,item.dept,item.net,item.note].join(' '))+'">'
      +'<span class="wm-name">'+escape(item.source)+(isDup?'<i class="wm-dup">重复</i>':'')+'</span>'
      +'<span class="wm-id">'+escape(item.employeeId)+'</span>'
      +'<span class="wm-dept">'+escape(item.dept)+'</span>'
      +'<span class="wm-net">¥'+escape(item.net)+'</span>'
      +'<span class="wm-problem">'+escape(item.note)+'</span>'
      +picker('issue',index,chosen,'为 '+item.source+' 选择群成员')
      +'</div>';
    }).concat(released.map((item,k)=>{
      // 解绑下来的那一条：数据原样排进未匹配列表，重新选个成员就能配回去
      const chosen = item.chosen || '';
      return '<div class="wm-page-row" data-match-row="'+escape([item.name,item.employeeId,item.dept,item.net,'原有配对已解绑'].join(' '))+'">'
      +'<span class="wm-name">'+escape(item.name)+'</span>'
      +'<span class="wm-id">'+escape(item.employeeId)+'</span>'
      +'<span class="wm-dept">'+escape(item.dept)+'</span>'
      +'<span class="wm-net">¥'+escape(item.net)+'</span>'
      +'<span class="wm-problem">原有配对已解绑<i class="wm-sub">需重新选择群成员</i></span>'
      +picker('rel',k,chosen,'为 '+item.name+' 的工资条选择群成员')
      +'</div>';
    })).join('') || '<div class="wm-page-empty">没有待处理的异常数据</div>';
    app.innerHTML='<div class="detail-shell wage-console wage-match-shell">'
      +'<header class="detail-top"><div class="detail-crumb"><button type="button" class="detail-back" data-action="wage-match-back" aria-label="返回">'+icon('back')+'</button><span class="detail-crumb-name">'+escape(spaceName)+'</span><span class="detail-crumb-sep">/</span><span class="detail-crumb-current">群组成员匹配</span></div>'+right(true)+'</header>'
      +'<main class="detail-main"><div class="detail-wrap"><div class="detail-col"><div class="detail-stack"><article class="detail-card">'
      +'<div class="wm-page"><header class="wm-page-title"><h1>群组成员匹配</h1><p>数据来源：'+escape(source)+' · 系统按群内昵称自动匹配</p></header>'
      +'<section class="wm-page-summary"><span>'+icon('alert')+'<b>导入数据异常：'+live.length+' 条</b></span><span>已匹配 <b>'+Math.max(0,total-pending)+'</b> 人</span><span>待处理 <b>'+pending+'</b> 人</span></section>'
      +'<div class="wm-page-tools"><label class="wm-search">'+icon('search')+'<input id="wage-match-search" type="search" placeholder="搜索姓名 / 工号 / 部门" aria-label="搜索异常数据"></label></div>'
      +'<section class="wm-page-table" aria-label="异常工资数据"><div class="wm-page-head"><span>姓名</span><span>工号</span><span>部门</span><span>实发金额</span><span>未匹配原因</span><span>匹配群成员</span></div>'+rows+'<div class="wm-page-empty" data-match-empty hidden>没有符合条件的异常数据</div></section>'
      +'<div class="wm-page-actions"><button type="button" class="btn" data-action="wage-match-back">返回</button><button type="button" class="btn primary" data-action="wage-match-save">保存匹配</button></div>'
      +'</div></article><div class="detail-brand"><span class="brand-logo">接</span><b>接龙大师</b><span>提供技术支持</span>'+icon('headset')+'<span>联系客服</span></div></div></div></div></main></div>';
    window.scrollTo({top:0,left:0});
  }
  function openWageMatch() {
    wageMatchState.choices=wageMatchIssues().map(()=> '');
    wageMatchState.released=[];
    wageMatchState.open=true;
    renderClasses();
  }
  function scheduleNote(relay) {
    if (!relay?.scheduleAt) return '';
    return '<div class="wx-batch-notice wx-schedule-notice">'+icon('clock')+'<p>该工资条定时 '+escape(relay.scheduleAt)+' 发送。</p></div>';
  }
  // 整份撤回仅限发布后 24 小时内：原型用固定演示基准时间判断窗口是否过期
  // 11 月那条（11-30 18:00 创建）仍在窗口内；9 月那条（09-30 创建）早已过期，重新发送后按本次发送时间重新计时
  const wageDemoNow = new Date('2026-12-01T10:00:00+08:00');
  function wageRevokeExpired(relay) {
    if (!relay || !relay.create) return false;
    // 撤回时限按「最后一次发给成员」的时间算：重新发送过就从那次重新计时
    const lastSent = wageBatch(relay).map(row=>row.sentAt).filter(Boolean).sort().pop();
    const created = new Date((lastSent || relay.create).replace(' ', 'T') + ':00+08:00');
    if (Number.isNaN(created.getTime())) return false;
    return wageDemoNow.getTime() - created.getTime() > 24 * 60 * 60 * 1000;
  }
  // 整份撤回：全部成员都处于「已撤回」，此时撤回入口没意义，菜单里改为「删除」
  function wageAllRevoked(relay) {
    if (!relay || !String(relay.title||'').includes('工资条')) return false;
    const rows = wageBatch(relay);
    return rows.length > 0 && rows.every(row=>row.sent==='revoked');
  }
  function wagePage(relay) {
    const records = wageBatch(relay);
    // 进行中 / 已撤回 互斥：整批都撤回了才算已撤回，只渲染一个状态
    const allRevoked = records.length > 0 && records.every(row => row.sent === 'revoked');
    // 超过发布后 24 小时：整份撤回入口置灰不可点（单条撤回不受此限制）
    const revokeExpired = !allRevoked && wageRevokeExpired(relay);
    const headcount = new Set(records.map(row=>row.name)).size;
    // 统计卡只统计「全部 / 未发送 / 已查看 / 未查看」四格：撤回后成员同样看不到，算在未发送里
    const unsent = records.filter(row => row.sent === 'unsent' || row.sent === 'revoked').length;
    const viewed = records.filter(row => row.viewed).length;
    const unviewed = records.filter(row => row.sent === 'sent' && !row.viewed).length;
    // 定时发送的工资条在顶部显示蓝色提示；整份撤回不额外加提示条
    const batchNotice = scheduleNote(relay);
    // 兜底：一人一条记录后这里恒为空；若数据源出现同一人多条，补一句人数/条数，避免「全部 17」和「16 位成员」互相打架
    const countNote = records.length > headcount ? ' · '+headcount+' 位成员 · '+records.length+' 条发放记录' : '';
    const filtered = filteredWageRows();
    const stat = (id,label,value) => '<button type="button" class="wx-stat '+(status.wageFilter===id?'active':'')+'" data-action="wage-filter:'+id+'"><span>'+label+'</span><b>'+value+'</b></button>';
    return '<header class="wx-batch-head">'
      +'<div class="wx-batch-center"><h1>'+escape(relay.title)+'</h1>'
      +'<div class="wx-batch-status">'+(relay.scheduleAt?'<span class="chip chip-schedule">待发送</span>':allRevoked?'<span class="chip chip-revoke">已撤回</span>':'<span class="chip chip-live">进行中</span>')+'</div>'
      +'<p class="wx-batch-date">创建时间：'+escape(relay.create)+countNote+'</p></div>'
      +'</header>'
      +batchNotice
      +'<section class="wx-stat-row" aria-label="工资条发放统计">'
      +'<div class="wx-stat-card">'+stat('all','全部',records.length)+stat('unsent','未发送',unsent)+'</div>'
      +'<div class="wx-stat-card">'+stat('viewed','已查看',viewed)+stat('unread','未查看',unviewed)+'</div>'
      +'</section>'
      +'<section class="wx-sheet">'
      +'<div class="wx-sheet-tools">'
      +'<div class="wx-sheet-left">'
      +'<label class="wage-search"><span class="sr-only">搜索姓名</span><input id="wage-search" type="search" placeholder="请输入姓名" value="'+escape(status.wageKeyword || '')+'" autocomplete="off"><span class="wage-search-icon">'+icon('search')+'</span></label>'
      +'</div>'
      +'<div class="wx-actions">'
      +(allRevoked
        ? '<button type="button" class="btn primary wx-send-all" data-action="wage-batch-resend">全部重新发送</button>'
        : '<button type="button" class="btn primary wx-send-all" data-action="wage-batch-send">全部发送</button>'
          +'<button type="button" class="btn wx-ghost" data-action="wage-schedule">定时发送</button>')
      +'<span class="wx-more-root"><button type="button" class="btn wx-ghost wx-more-btn" data-action="wage-more-toggle" aria-haspopup="true" aria-expanded="false">更多<span class="wx-more-arrow">'+icon('chevron')+'</span></button>'
      +(allRevoked?'':'<span class="wx-hint-wrap"><span class="wx-hint" tabindex="0" role="note" aria-label="整份撤回规则">'+icon('help')+'</span><span class="wx-hint-tip" role="tooltip">整份撤回仅限发布后 24 小时内操作；撤回后工资数据保留，可重新发送。</span></span>')
      +'<span class="wx-more-menu" data-wx-more hidden>'
      +(allRevoked?'':'<button type="button" data-action="wage-revoke-all"'+(revokeExpired?' disabled title="发布已超过 24 小时，不可整份撤回"':'')+'>全部撤回</button>')
      +'<button type="button" data-action="wage-export">导出明细</button>'
      +'<button type="button" data-action="wage-export-pdf">导出 PDF</button>'
      +'</span></span>'
      +'</div></div>'
      +'<div class="wage-list-wrap"><table class="wage-list" aria-label="工资条发放明细"><thead><tr><th>姓名</th><th>部门</th><th>状态</th><th>操作</th></tr></thead><tbody data-wage-body>'+filtered.slice(0,wageView.size).map((row,i)=>wageTableRow(row,i)).join('')+'</tbody></table>'
      +'<div class="wage-list-empty" data-wage-empty '+(filtered.length?'hidden':'')+'>没有符合条件的成员<button type="button" class="wage-op" data-action="wage-reset">清除筛选</button></div></div>'
      +'<footer class="wage-foot" data-wage-pagination>'+wagePagination(filtered.length)+'</footer>'
      +'</section>';
  }
  // ===== 第 2 步：核对工资条（可编辑草稿） =====
  const wageDraft = {rows:[],title:'2026年12月工资条',month:'2026年12月',ready:false,source:''};
  // 字段与工资条（成员端看到的明细）保持一致
  // 第三位：text=只读文本，money=两位小数金额，int=整数天数
  const wageDraftFields = [
    ['employeeId','工号','text'],
    ['dept','部门','text'],
    ['position','职位','text'],
    ['base','基本工资','money'],
    ['allowance','岗位补贴','money'],
    ['attendance','应出勤天数','int'],
    ['leavePersonal','事假','int'],
    ['leaveSick','病假','int'],
    ['deductPersonal','事假扣款','money'],
    ['deductSick','病假扣款','money'],
    ['social','个人社保','money'],
    ['fund','个人公积金','money']
  ];
  // 应发合计 = 基本工资 + 岗位补贴（与工资条上的口径一致）
  const wageDraftGross = row => (Number(row.base)||0) + (Number(row.allowance)||0);
  const wageDraftText = (value,type) => type==='int'
    ? String(Math.round(Number(value)||0))
    : Number(value||0).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const wageDraftSum = rows => rows.reduce((sum,row)=>sum+wageDraftGross(row),0);
  function ensureWageDraft(source) {
    const key = source ? source.id : '';
    if (wageDraft.ready && wageDraft.source === key) return wageDraft.rows;
    const base = source ? wageBatch(source) : wageRows;
    wageDraft.rows = base.slice(0,16).map((row,index)=>({
      name:row.name,
      employeeId:row.employeeId||String(39+index),
      dept:row.dept,
      position:row.position||'专员',
      base:row.base,
      allowance:row.allowance,
      attendance:row.attendance??22,
      leavePersonal:row.leavePersonal??0,
      leaveSick:row.leaveSick??0,
      deductPersonal:row.deductPersonal??0,
      deductSick:row.deductSick??0,
      social:row.social,
      fund:row.fund
    }));
    wageDraft.ready = true;
    wageDraft.source = key;
    return wageDraft.rows;
  }
  const pubSteps = active => {
    const items = ['选择工资表','核对工资条','发布工资条'];
    return '<ol class="pub-steps">'+items.map((txt,index)=>{
      const n = index+1;
      const cls = n===active ? 'active' : n<active ? 'done' : '';
      const num = n<active ? icon('check') : n;
      return `<li class="${cls}"><span class="num">${num}</span><span class="txt">${txt}</span></li>`;
    }).join('')+'</ol>';
  };
  // 分页：每页条数可选 10 / 20 / 50，默认 10，不做表格内滚动
  const WAGE_PAGE_SIZES = [10,20,50];
  const wageSizeOf = (value,fallback=10) => WAGE_PAGE_SIZES.includes(Number(value))?Number(value):fallback;
  const wageVerifySize = () => wageSizeOf(status.wageVerifySize);
  const wageSendSize = () => wageSizeOf(status.wageSendSize);
  function wageVerifyEntries(rows) {
    // 核对页只展示上传表格的原始数据，不把匹配状态写进姓名或字段里
    const issueList = wageMatchIssues();
    const issueStart = Math.max(0, rows.length-issueList.length);
    const keyword = status.wageVerifySearch.trim().toLowerCase();
    const releasedByRow = new Map((wageMatchState.released||[]).map(rel=>[rel.rowIndex,rel]));
    return rows.map((row,index)=>{
      const ticket = index<issueStart ? null : issueList[index-issueStart];
      const released = releasedByRow.get(index);
      const member = ticket ? wageMatchedName(ticket) : '';
      const matched = ticket ? !!member : !released;
      // 异常行即使已匹配、解绑行即使已清空绑定，也始终显示 Excel 里的原姓名
      const displayName = ticket ? ticket.source : (released ? released.name : row.name);
      return {row,index,matched,ticket,displayName};
    })
      .filter(entry=>!keyword||[entry.displayName,entry.row.employeeId,entry.row.dept,entry.row.position].some(value=>String(value||'').toLowerCase().includes(keyword)));
  }
  function wageVerifyPageMeta(entries) {
    const size = wageVerifySize();
    const pages = Math.max(1, Math.ceil(entries.length / size));
    const page = Math.min(Math.max(1, Number(status.wagePubPage) || 1), pages);
    status.wagePubPage = page;
    return { pages, page, size, start: (page-1)*size };
  }
  function wageVerifyRows(entries) {
    const money = value => '¥'+wageDraftText(value,'money');
    const cell = (rowIndex,[field,label,type],value) => type==='text'
      ? '<td class="v-text" title="'+escape(String(value))+'">'+escape(String(value))+'</td>'
      : '<td class="num"><label class="v-cell"><input type="text" inputmode="'+(type==='int'?'numeric':'decimal')+'" value="'+wageDraftText(value,type)+'" data-change="wage-cell" data-row="'+rowIndex+'" data-field="'+field+'" aria-label="'+label+'"></label></td>';
    if(!entries.length)return '<tr><td colspan="14" class="v-empty">没有符合条件的工资数据</td></tr>';
    const { page, size } = wageVerifyPageMeta(entries);
    return entries.slice((page-1)*size, page*size).map(entry=>{
      const {row,index,displayName}=entry;
      return '<tr><td class="v-name">'+escape(displayName)+'</td>'+wageDraftFields.map(item=>cell(index,item,row[item[0]])).join('')+'<td class="num v-net" data-net="'+index+'">'+money(wageDraftGross(row))+'</td></tr>';
    }).join('');
  }
  // 分页条（对齐班级名单的翻页样式）：‹ 页码 › ＋ 每页条数
  function wagePagerBar(action, sizeAction, page, pages, size) {
    const arrow = (target,label,next,disabled) => '<button type="button" class="pg-arrow'+(next?' next':'')+'" aria-label="'+label+'" data-action="'+action+':'+target+'" '+(disabled?'disabled':'')+'>'+icon('back')+'</button>';
    const nums = Array.from({length:pages},(_,index)=>{
      const n = index+1;
      return '<button type="button" class="pg-num'+(n===page?' active':'')+'" aria-label="第 '+n+' 页" '+(n===page?'aria-current="page"':'')+' data-action="'+action+':'+n+'">'+n+'</button>';
    }).join('');
    return '<div class="pg-bar">'
      + arrow(page-1,'上一页',false,page===1)
      + nums
      + arrow(page+1,'下一页',true,page===pages)
      + '<label class="pg-size"><select data-change="'+sizeAction+'" aria-label="每页条数">'+WAGE_PAGE_SIZES.map(value=>'<option value="'+value+'" '+(value===size?'selected':'')+'>'+value+' 条/页</option>').join('')+'</select>'+icon('chevron')+'</label>'
      + '</div>';
  }
  function wageVerifyPager(entries) {
    const { pages, page, size } = wageVerifyPageMeta(entries);
    return wagePagerBar('wage-pub-page','wage-verify-size',page,pages,size);
  }
  // 当前页实际显示的人数（最后一页可能不满）
  function wageVerifyPageCurrent(entries) {
    const { page, size } = wageVerifyPageMeta(entries);
    return Math.max(0, Math.min(size, entries.length-(page-1)*size));
  }
  function wageVerifyBody(rows) {
    const money = value => '¥'+wageDraftText(value,'money');
    // 核对页就是上传表格的预览，不展示匹配异常、待匹配或已匹配状态
    const entries = wageVerifyEntries(rows);
    const filteredRows = entries.map(entry=>entry.row);
    return '<div class="pub-verify">'
      +'<section class="v-main">'
        +'<div class="v-bar"><h2>工资条预览</h2></div>'
        +'<div class="v-tools"><div class="v-tools-left">'
          +'<label class="v-search"><span class="sr-only">搜索工资数据</span><input id="wage-verify-search" type="search" value="'+escape(status.wageVerifySearch)+'" placeholder="搜索姓名 / 工号 / 部门 / 职位" autocomplete="off">'+icon('search')+'</label>'
        +'</div></div>'
        +'<div class="v-scroll"><table class="v-table"><thead><tr><th>姓名</th>'+wageDraftFields.map(([field,label,type])=>'<th'+(type==='text'?'':' class="num"')+'>'+label+'</th>').join('')+'<th class="num">应发合计</th></tr></thead><tbody data-v-body>'
          +wageVerifyRows(entries)
        +'</tbody></table></div>'
        +'<div class="v-total"><span class="v-sum"><span data-v-meta>共 '+entries.length+' 人'+(entries.length!==rows.length?'（筛选后）':'')+' · 当前页 '+wageVerifyPageCurrent(entries)+' 人 · 合计应发 </span><b data-v-total>'+money(wageDraftSum(filteredRows))+'</b></span><div class="v-pager" data-v-pager>'+wageVerifyPager(entries)+'</div></div>'
      +'</section>'
    +'</div>'
    +'<div class="v-actions"><button type="button" class="btn" data-action="wage-pub-prev">上一步</button><button type="button" class="btn primary" data-action="wage-pub-publish">下一步</button></div>';
  }
  // 翻页只重渲染表格与页码，金额编辑不丢
  function wageRefreshVerifyPage() {
    const rows = wageDraft.rows;
    const entries = wageVerifyEntries(rows);
    const body = document.querySelector('[data-v-body]');
    if (body) body.innerHTML = wageVerifyRows(entries);
    const pager = document.querySelector('[data-v-pager]');
    if (pager) pager.innerHTML = wageVerifyPager(entries);
    const total = document.querySelector('[data-v-total]');
    if (total) total.textContent = '¥' + wageDraftText(wageDraftSum(entries.map(entry=>entry.row)),'money');
    const meta = document.querySelector('[data-v-meta]');
    if(meta)meta.textContent='共 '+entries.length+' 人'+(entries.length!==rows.length?'（筛选后）':'')+' · 当前页 '+wageVerifyPageCurrent(entries)+' 人 · 合计应发 ';
  }
  // 发布设置（放第 1 步「选择工资表」页，不再占用核对页左侧）
  function wageSettings() {
    const months = ['2026年12月','2026年11月','2026年10月'];
    return '<div class="pub-set">'
      +'<h2 class="pub-set-title">发布设置</h2>'
      +'<div class="set-list">'
        +'<div class="set-row"><label class="set-label" for="v-title"><i>*</i>工资条标题</label><input class="set-input" id="v-title" maxlength="40" value="'+escape(wageDraft.title)+'" placeholder="请输入工资条标题" data-change="wage-title"></div>'
        +'<div class="set-row"><label class="set-label" for="v-month">工资月份</label><span class="set-select"><select id="v-month" data-change="wage-month">'+months.map(month=>'<option value="'+month+'" '+(wageDraft.month===month?'selected':'')+'>'+month+'</option>').join('')+'</select>'+icon('chevron')+'</span></div>'
        +'<div class="set-row"><span class="set-label">员工只能查看自己的工资条</span><span class="v-switch" role="switch" aria-checked="true" aria-disabled="true" title="默认开启，不可修改"><i></i></span></div>'
      +'</div>'
      +'<p class="set-note">默认开启，不可修改。每位成员只能看到本人那一条，负责人可查看发放状态。</p>'
    +'</div>';
  }
  // ===== 第 3 步：发布工资条（员工发送列表） =====
  function wageSendMeta(list) {
    const size = wageSendSize();
    const pages = Math.max(1, Math.ceil(list.length / size));
    const page = Math.min(Math.max(1, Number(status.wageSendPage) || 1), pages);
    status.wageSendPage = page;
    return { size, pages, page, current: Math.max(0, Math.min(size, list.length-(page-1)*size)) };
  }
  function wagePublishConfirm(rows) {
    const issues = wageIssueCount();
    const money = value => '¥'+wageDraftText(value,'money');
    const importCell = issues
      ? '<span class="send-sum-issue">'+icon('alert')+'<b>导入数据异常：'+issues+' 条</b><button type="button" class="send-issue-link" data-action="wage-import-fix">前往处理 ›</button></span>'
      : '<span>'+icon('check')+'导入数据正常</span>';
    const keyword = String(status.wageSendSearch||'').trim().toLowerCase();
    const list = keyword
      ? rows.filter(row=>[row.name,row.employeeId,row.dept].some(value=>String(value||'').toLowerCase().includes(keyword)))
      : rows;
    const { size, pages, page, current } = wageSendMeta(list);
    const body = list.slice((page-1)*size, page*size).map(row=>'<div class="send-row" data-send-row="'+escape([row.name,row.employeeId,row.dept].join(' '))+'">'
        +'<span class="send-name"><i class="send-avatar">'+escape(String(row.name).slice(0,1))+'</i><b>'+escape(row.name)+'</b></span>'
        +'<span class="send-money">'+money(wageDraftGross(row))+'</span>'
        +'<span class="send-state">未发送</span>'
        +'<span class="send-op"><button type="button" class="text-button" data-action="wage-row-send">发送</button></span>'
      +'</div>').join('');
    return '<div class="send-page">'
      +'<div class="send-summary">'
        +'<span class="send-sum-cell">'+importCell+'</span>'
        +'<span class="send-sum-cell">已发送 <b>0</b></span>'
        +'<span class="send-sum-cell">未发送 <b>'+rows.length+'</b></span>'
      +'</div>'
      +'<div class="send-toolbar">'
        +'<label class="send-search">'+icon('search')+'<input id="wage-send-search" type="search" placeholder="搜索姓名 / 工号" aria-label="搜索员工" value="'+escape(status.wageSendSearch||'')+'"></label>'
      +'</div>'
      +'<div class="send-table">'
        +'<div class="send-head"><span>姓名</span><span>实发金额</span><span>发送状态</span><span>操作</span></div>'
        +'<div class="send-scroll">'+body+'<div class="send-empty" data-send-empty '+(list.length?'hidden':'')+'>没有符合条件的成员</div></div>'
      +'</div>'
      +'<div class="send-foot"><span class="send-foot-note">共 '+list.length+' 人'+(keyword?'（筛选后）':'')+' · 当前页 '+current+' 人</span><div class="send-foot-pager">'+wagePagerBar('wage-send-page','wage-send-size',page,pages,size)+'</div></div>'
    +'</div>'
    +'<div class="v-actions"><button type="button" class="btn" data-action="wage-pub-prev">上一步</button><button type="button" class="btn" data-action="wage-pub-schedule">'+icon('clock')+'<span>定时发送</span></button><button type="button" class="btn primary" data-action="wage-publish-send">全部发送</button></div>';
  }
  function renderWagePublish() {
    const space=currentSpace();
    const spaceName=space?space.name:'工作群';
    const file=status.wagePubFile;
    const now=new Date();
    const pad=value=>String(value).padStart(2,'0');
    const createTime=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const source = status.wagePubSource ? wageSourceById(status.wagePubSource) : null;
    const nextBtn = `<div class="pub-next"><button type="button" class="btn primary" data-action="wage-pub-next">下一步</button></div>`;
    const settings = wageSettings();
    const sourceInner = source
      ? `<div class="pub-picked">
            <span class="pub-picked-ico">${icon('refresh')}</span>
            <div class="pub-picked-main"><b>${escape(source.title)}</b><small>${wageSourceMeta(source)}</small></div>
            <button type="button" class="pub-picked-change" data-action="wage-src-open">更换</button>
          </div>`
      : file
      ? `<div class="pub-drop has-file">
            <span class="pub-file-ico">${icon('check')}</span>
            <div class="pub-file-main"><b>${escape(file)}</b><small>已读取第一个工作表，自动识别表头</small></div>
            <button type="button" class="pub-file-repick" data-action="wage-pick-file">重新上传</button>
          </div>`
      : `<div class="pub-source-grid">
              <button type="button" class="pub-src" data-action="wage-src-open">
                <span class="pub-src-ico">${icon('refresh')}</span>
                <span class="pub-src-text"><b>沿用上月工资条</b><small>选一份此前发布的工资条，员工名单和工资项直接复用</small></span>
                <span class="pub-src-go">${icon('chevron')}</span>
              </button>
              <button type="button" class="pub-src" data-action="wage-pick-file">
                <span class="pub-src-ico">${icon('upload')}</span>
                <span class="pub-src-text"><b>导入工资表</b><small>上传 xls、xlsx 工资表，按群成员「群内昵称」自动匹配</small></span>
                <span class="pub-src-go">${icon('chevron')}</span>
              </button>
            </div>
            <input type="file" id="wage-file-input" accept=".xls,.xlsx,.et" hidden>`;
    const sourceArea = `<div class="pub-source">
            <p class="pub-source-title">选择数据来源</p>
            ${sourceInner}
          </div>`;
    const body = `<div class="pub-state">
          ${settings}
          ${sourceArea}
          ${(source || file) ? nextBtn : ''}
        </div>`;
    const step = status.wagePubStep === 3 ? 3 : status.wagePubStep === 2 ? 2 : 1;
    const content = step === 2 ? wageVerifyBody(ensureWageDraft(source))
      : step === 3 ? wagePublishConfirm(ensureWageDraft(source), source)
      : body;
    app.innerHTML = `<div class="detail-shell wage-console wage-pub-shell${step===2?' is-review':''}${step===3?' is-confirm':''}${step!==2 ? ' is-picked' : ''}">
      <header class="detail-top">
        <div class="detail-crumb">
          <button type="button" class="detail-back" data-action="wage-publish-back" aria-label="返回群组">${icon('back')}</button>
          <span class="detail-crumb-name">${escape(spaceName)}</span>
          <span class="detail-crumb-sep">/</span>
          <span class="detail-crumb-current">发布工资条</span>
        </div>
        ${right(true)}
      </header>
      <main class="detail-main">
        <div class="detail-wrap">
          <div class="detail-col">
            <div class="detail-stack">
            <article class="detail-card">
              <div class="pub-wage">
                <header class="pub-head">
                  <h1>发布工资条</h1>
                  <p class="pub-head-time">创建时间：${createTime}</p>
                </header>
                <div class="pub-hr"></div>
                ${pubSteps(step)}
                ${step===1 ? `<div class="pub-tips">
                  <h2>数据来源与匹配规则</h2>
                  <ul>
                    <li>可沿用此前月份的工资条，员工名单与工资项直接复用，金额在下一步核对时按本月修改。</li>
                    <li>导入工资表支持 xls、xlsx 格式，系统读取第一个工作表并自动识别表头，表格需包含「姓名」列。</li>
                    <li>系统按群成员的「群内昵称」逐人匹配；重名或姓名对不上的，需进入「群组成员匹配」手动配对，或按成员 id 配对，未匹配的不会上传。</li>
                    <li>一个群成员只能配一条工资条；选重了会给出提示并自动解绑原来那条，原配对不再发放。</li>
                    <li>同一员工在表格里出现两条的，按普通未匹配数据逐条选择群成员并保存。</li>
                  </ul>
                </div>` : ''}
                ${content}
              </div>
            </article>
            <div class="detail-brand"><span class="brand-logo">接</span><b>接龙大师</b><span>提供技术支持</span>${icon('headset')}<span>联系客服</span></div>
            </div>
          </div>
        </div>
      </main>
    </div>`;
    window.scrollTo({top:0,left:0});
  }
  function wageSelfData(relay) {
    const records = wageBatch(relay);
    // 同一人可能有多轮记录（撤回后重发）：成员只看到最新那条有效记录，老记录只留在负责人端
    const own = records.filter(row => row.name === '张伟');
    const mine = own.filter(row=>row.sent==='sent').pop() || own.filter(row=>row.sent==='unsent').pop() || own[own.length-1] || records[0];
    const income = (Number(mine.base)||0) + (Number(mine.allowance)||0) + (Number(mine.bonus)||0);
    const deduct = (Number(mine.deductPersonal)||0) + (Number(mine.deductSick)||0) + (Number(mine.social)||0) + (Number(mine.fund)||0);
    return {mine, income, deduct, net: income - deduct};
  }
  function selfMoneyText(value) {
    return '¥'+Number(value||0).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  }
  // 成员页字段行：一行放两个，左标签右数值，视觉沿用负责人端抽屉的 .wd-key / .wd-val
  function selfField(item) {
    const label = item[0], value = item[1], o = item[2] || {};
    return '<span class="sf-cell"><span class="wd-key">'+label+'</span>'
      +'<span class="wd-val'+(o.num?' num':'')+(o.strong?' is-strong':'')+'">'+escape(String(value))+'</span></span>';
  }
  function selfFormRow(left, right) {
    return '<div class="sf-row">'+selfField(left)+selfField(right)+'</div>';
  }
  function renderWageSelf(relay) {
    const {mine, income, deduct, net} = wageSelfData(relay);
    const sent = mine.sent === 'sent';
    const revoked = mine.sent === 'revoked';
    // 已撤回：内容照常展示（只读），不再加任何提示条
    // 点开即记为已查看，负责人的统计里同步 +1（成员端不显示统计；已撤回不计入已查看）
    if (sent && !mine.viewed) { mine.viewed = true; mine.at = wageTimestamp(Date.now()); }
    const days = Math.round(Number(mine.attendance)||0);
    const leaveP = Math.round(Number(mine.leavePersonal)||0);
    const leaveS = Math.round(Number(mine.leaveSick)||0);
    const actualDays = Math.max(0, days - leaveP - leaveS);
    const body = (sent || revoked)
      ? '<header class="self-head">'
          +'<h1 class="self-title">'+escape(relay.title)+'</h1>'
          +'<p class="self-time">发放时间：'+escape(relay.update)+'</p>'
        +'</header>'
        +'<div class="self-form">'
          +selfFormRow(['姓名', mine.name], ['工号', mine.employeeId])
          +selfFormRow(['部门', mine.dept], ['职位', mine.position || '专员'])
          +selfFormRow(['应出勤天数', days+' 天', {num:true}], ['实出勤天数', actualDays+' 天', {num:true}])
          +selfFormRow(['事假', leaveP+' 天', {num:true}], ['病假', leaveS+' 天', {num:true}])
          +selfFormRow(['基本工资', selfMoneyText(mine.base), {num:true}], ['岗位补贴', selfMoneyText(mine.allowance), {num:true}])
          +selfFormRow(['奖金', selfMoneyText(mine.bonus), {num:true}], ['应发合计', selfMoneyText(income), {num:true}])
          +selfFormRow(['事假扣款', selfMoneyText(mine.deductPersonal||0), {num:true}], ['病假扣款', selfMoneyText(mine.deductSick||0), {num:true}])
          +selfFormRow(['个人社保', selfMoneyText(mine.social), {num:true}], ['个人公积金', selfMoneyText(mine.fund), {num:true}])
          +selfFormRow(['扣款合计', selfMoneyText(deduct), {num:true}], ['实发金额', selfMoneyText(net), {num:true,strong:true}])
        +'</div>'
      : '<div class="self-empty">'
          +'<span class="self-empty-ico">'+icon(revoked?'alert':'lock')+'</span>'
          +'<b>'+(revoked?'工资条已撤回':'工资条尚未发放')+'</b>'
          +'<p>'+(revoked?'负责人已撤回本月工资条，如需查看请联系负责人重新发放。':'负责人发放后即可在这里查看，且只有你能看到自己的这一条。')+'</p>'
        +'</div>';
    app.innerHTML = '<div class="detail-shell wage-console wage-self-shell">'
      +'<header class="detail-top"><div class="detail-crumb"><button type="button" class="detail-back" data-action="wage-self-back" aria-label="返回群组">'+icon('back')+'</button><span class="detail-crumb-name">'+escape(relay.title)+'</span><span class="detail-crumb-sep">/</span><span class="detail-crumb-current">工资条详情</span></div>'+right(true)+'</header>'
      +'<main class="detail-main"><div class="detail-wrap"><div class="self-wrap">'
        +'<div class="detail-col self-col"><div class="detail-stack self-stack">'
          +'<article class="detail-card"><div class="self-page">'+body+'</div></article>'
          +'<div class="detail-brand"><span class="brand-logo">接</span><b>接龙大师</b><span>提供技术支持</span>'+icon('headset')+'<span>联系客服</span></div>'
        +'</div></div>'
        +'<aside class="detail-rail self-rail" aria-label="工资条操作">'
          +'<button type="button" class="rail-btn" data-action="wage-self-manage">'+classSettingsIcon+'<span>管理</span></button>'
        +'</aside>'
      +'</div></div></main>'
    +'</div>';
    window.scrollTo({top:0,left:0});
  }
  function renderWageDetail(relay) {
    app.innerHTML = `<div class="detail-shell wage-console">
      <header class="detail-top">
        <div class="detail-crumb">
          <button type="button" class="detail-back" data-action="wage-back" aria-label="返回群组">${icon('back')}</button>
          <span class="detail-crumb-name">${escape(relay.title)}</span>
          <span class="detail-crumb-sep">/</span>
          <span class="detail-crumb-current">接龙详情</span>
        </div>
        ${right(true)}
      </header>
      <main class="detail-main">
        <div class="detail-wrap">
          <div class="detail-col">
            <div class="detail-stack"><article class="detail-card">${wagePage(relay)}</article>
            <div class="detail-brand"><span class="brand-logo">接</span><b>接龙大师</b><span>提供技术支持</span>${icon('headset')}<span>联系客服</span></div></div>
          </div>
        </div>
      </main>
    </div>`;
    wageFilterRows();
    window.scrollTo({top:0,left:0});
  }
  function relayDetail(relay) {
    if(relay.title.includes('工资条') && relay.selfView) {status.wageSelf=relay.id;status.wageOpen='';renderClasses();return;}
    if(relay.title.includes('工资条')) {status.wageOpen=relay.id;status.wageSelf='';resetWageFilters();renderClasses();return;}
    // 班级/群组侧不再弹出详情抽屉
    return;
  }
  handlers.set('wage-publish',()=>{status.wagePublish='upload';status.wagePubFile='';status.wagePubSource='';status.wagePubStep=1;status.wageVerifyFilter='all';status.wageVerifySearch='';wageDraft.ready=false;wageMatchState.publish=false;wageMatchState.matched={};renderClasses();});
  handlers.set('wage-publish-back',()=>{status.wagePublish='';status.wagePubFile='';status.wagePubSource='';status.wagePubStep=1;status.wageVerifyFilter='all';status.wageVerifySearch='';wageDraft.ready=false;wageMatchState.publish=false;wageMatchState.matched={};renderClasses();});
  handlers.set('wage-publish-manage',()=>toast('工资条发放管理（原型演示）'));
  handlers.set('wage-src-open',()=>openWageSourcePicker());
  handlers.set('wage-src-pick',id=>{status.wagePubSource=id;status.wagePubFile='';wageDraft.ready=false;wageMatchState.publish=false;wageMatchState.matched={};modal.close();renderClasses();});
  handlers.set('wage-src-file',()=>{
    modal.close();
    status.wagePubSource='';status.wagePubFile='';wageMatchState.publish=false;wageMatchState.matched={};renderClasses();
    document.getElementById('wage-file-input')?.click();
  });
  handlers.set('wage-pick-file',()=>{
    const input=document.getElementById('wage-file-input');
    if(input){input.click();return;}
    status.wagePubFile='2026年12月工资表.xlsx';status.wagePubSource='';wageMatchState.publish=false;wageMatchState.matched={};renderClasses();
  });
  handlers.set('wage-pick-doc',()=>{status.wagePubFile='在线文档 · 2026年12月工资表';renderClasses();});
  handlers.set('wage-pub-next',()=>{
    if(!status.wagePubSource && !status.wagePubFile){toast('请先选择工资表');return;}
    wageDraft.ready=false;
    status.wagePubStep=2;
    status.wagePubPage=1;
    renderClasses();
  });
  // 发布（立即 / 定时）：把这次发放写进群组，回到群列表
  function publishWageRelay(state,when) {
    const space=currentSpace();
    const spaceName=space?space.name:'工作群';
    const rows=wageDraft.rows;
    const now=new Date();
    const pad=value=>String(value).padStart(2,'0');
    const stamp=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    classRelays.unshift({
      id:'g1-wage-'+now.getTime(),
      space:spaceName,
      title:wageDraft.title||'工资条',
      type:'信息查询',
      state,
      joined:0,
      members:rows.length,
      update:stamp,
      create:stamp,
      owner:'我',
      mine:true,
      managed:true,
      scheduleAt:state==='待发送'?when:''
    });
    status.wagePublish='';
    status.wagePubFile='';
    status.wagePubSource='';
    status.wagePubStep=1;
    status.wagePubPage=1;
    wageDraft.ready=false;
    renderClasses();
    toast(state==='待发送'?'已设置定时发送：'+when:'工资条已发布，成员可在群内查看');
  }
  handlers.set('wage-pub-prev',()=>{status.wagePubStep=status.wagePubStep===3?2:1;renderClasses();});
  handlers.set('wage-pub-page',n=>{
    const total=wageVerifyEntries(wageDraft.rows).length;
    const pages=Math.max(1,Math.ceil(total/wageVerifySize()));
    const next=Math.min(Math.max(1,Number(n)||1),pages);
    if(next===status.wagePubPage){return;}
    status.wagePubPage=next;
    wageRefreshVerifyPage();
  });
  handlers.set('wage-send-page',n=>{
    const keyword=String(status.wageSendSearch||'').trim().toLowerCase();
    const rows=wageDraft.rows.filter(row=>!keyword||[row.name,row.employeeId,row.dept].some(value=>String(value||'').toLowerCase().includes(keyword)));
    const pages=Math.max(1,Math.ceil(rows.length/wageSendSize()));
    const next=Math.min(Math.max(1,Number(n)||1),pages);
    if(next===status.wageSendPage){return;}
    status.wageSendPage=next;
    renderClasses();
  });
  handlers.set('wage-pub-publish',()=>{status.wagePubStep=3;renderClasses();});
  handlers.set('wage-pub-confirm',()=>{if(!wageDraft.rows.length){toast('请先核对工资条');return;}publishWageRelay('进行中');});
  handlers.set('wage-publish-send',()=>{if(!wageDraft.rows.length){toast('请先核对工资条');return;}publishWageRelay('进行中');});
  handlers.set('wage-row-send',()=>toast('已发送（原型演示）'));
  handlers.set('wage-row-resend',()=>toast('已重新发送（原型演示）'));
  handlers.set('wage-row-revoke',()=>toast('已撤回（原型演示）'));
  // 定时发送：Ant Design 风格日期时间选择器
  let schState = null;
  const schPad = value => String(value).padStart(2,'0');
  function schFormat(){return schState.date+' '+schState.time;}
  function schedulePanelHTML() {
    if(!schState)return '';
    const {y,m,date,time,opened}=schState;
    const [hh,mm]=time.split(':');
    const lead=(new Date(y,m,1).getDay()+6)%7;
    const days=new Date(y,m+1,0).getDate();
    let cells='';
    for(let i=0;i<lead;i++)cells+='<span class="dp-day blank"></span>';
    for(let d=1;d<=days;d++){
      const ds=y+'-'+schPad(m+1)+'-'+schPad(d);
      cells+='<button type="button" class="dp-day'+(ds===date?' active':'')+'" data-action="sch-day:'+ds+'">'+d+'</button>';
    }
    let hours='',minutes='';
    for(let h=0;h<24;h++){const v=schPad(h);hours+='<button type="button" class="dp-time'+(v===hh?' active':'')+'" data-action="sch-hour:'+v+'">'+v+'</button>';}
    for(let i=0;i<60;i++){const v=schPad(i);minutes+='<button type="button" class="dp-time'+(v===mm?' active':'')+'" data-action="sch-min:'+v+'">'+v+'</button>';}
    return '<div class="dp-panel" data-sch-panel'+(opened?'':' hidden')+'>'
      +'<div class="dp-main">'
        +'<div class="dp-shortcuts">'
          +'<button type="button" data-action="sch-shortcut:today">今天</button>'
          +'<button type="button" data-action="sch-shortcut:week">一周</button>'
          +'<button type="button" data-action="sch-shortcut:month">一个月</button>'
          +'<button type="button" data-action="sch-shortcut:year">一年</button>'
        +'</div>'
        +'<div class="dp-calendar">'
          +'<div class="dp-cal-head"><button type="button" aria-label="上一年" data-action="sch-prev-year">«</button><button type="button" aria-label="上一月" data-action="sch-prev">‹</button><b>'+y+'年'+(m+1)+'月</b><button type="button" aria-label="下一月" data-action="sch-next">›</button><button type="button" aria-label="下一年" data-action="sch-next-year">»</button></div>'
          +'<div class="dp-week"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>'
          +'<div class="dp-days">'+cells+'</div>'
        +'</div>'
        +'<div class="dp-times"><div class="dp-time-col" data-sch-hours>'+hours+'</div><div class="dp-time-col" data-sch-mins>'+minutes+'</div></div>'
      +'</div>'
      +'<div class="dp-foot"><span>当前编辑：发送时间</span><button type="button" class="btn primary" data-action="sch-confirm">确定</button></div>'
    +'</div>';
  }
  function schSyncInput(){
    const input=document.querySelector('[data-sch-input]');
    if(input)input.value=schFormat();
  }
  function schRefreshPanel(){
    const host=document.querySelector('[data-sch-panel-host]');
    if(!host)return;
    host.innerHTML=schedulePanelHTML();
    modal.classList.toggle('dp-open',Boolean(schState&&schState.opened));
    host.querySelectorAll('.dp-time-col').forEach(col=>{
      const active=col.querySelector('.dp-time.active');
      if(active)col.scrollTop=Math.max(0,active.offsetTop-col.clientHeight/2+active.clientHeight/2);
    });
  }
  handlers.set('wage-pub-schedule',()=>{
    const rows=wageDraft.rows;
    if(!rows.length){toast('请先核对工资条');return;}
    const target=new Date();
    target.setDate(target.getDate()+1);
    const dateValue=target.getFullYear()+'-'+schPad(target.getMonth()+1)+'-'+schPad(target.getDate());
    schState={y:target.getFullYear(),m:target.getMonth(),date:dateValue,time:'09:00',opened:false};
    open('定时发送',
      '<div class="sch-form">'
      +'<div class="sch-field"><span>发送时间</span>'
        +'<div class="dp">'
          +'<div class="dp-input" data-action="sch-toggle"><input type="text" name="when" value="'+schFormat()+'" readonly data-sch-input>'+icon('calendar')+'</div>'
          +'<div data-sch-panel-host>'+schedulePanelHTML()+'</div>'
        +'</div>'
      +'</div>'
      +'<p class="sch-note">到时间后自动发送给 '+rows.length+' 位成员，发送前可取消。</p>'
      +'</div>',
      cancel+submit('确定定时发送'),
      data=>{
        const when=String(data.get('when')||'').trim();
        if(!when){toast('请选择发送时间');return;}
        modal.close();
        publishWageRelay('待发送',when);
      });
    modal.classList.add('dp-modal');
  });
  handlers.set('sch-toggle',()=>{schState.opened=!schState.opened;schRefreshPanel();});
  handlers.set('sch-day',value=>{schState.date=value;const parts=value.split('-');schState.y=Number(parts[0]);schState.m=Number(parts[1])-1;schSyncInput();schRefreshPanel();});
  handlers.set('sch-hour',value=>{schState.time=value+':'+schState.time.split(':')[1];schSyncInput();schRefreshPanel();});
  handlers.set('sch-min',value=>{schState.time=schState.time.split(':')[0]+':'+value;schSyncInput();schRefreshPanel();});
  handlers.set('sch-prev',()=>{schState.m--;if(schState.m<0){schState.m=11;schState.y--;}schRefreshPanel();});
  handlers.set('sch-next',()=>{schState.m++;if(schState.m>11){schState.m=0;schState.y++;}schRefreshPanel();});
  handlers.set('sch-prev-year',()=>{schState.y--;schRefreshPanel();});
  handlers.set('sch-next-year',()=>{schState.y++;schRefreshPanel();});
  handlers.set('sch-shortcut',kind=>{
    const target=new Date();
    if(kind==='week')target.setDate(target.getDate()+7);
    if(kind==='month')target.setMonth(target.getMonth()+1);
    if(kind==='year')target.setFullYear(target.getFullYear()+1);
    schState.y=target.getFullYear();schState.m=target.getMonth();
    schState.date=target.getFullYear()+'-'+schPad(target.getMonth()+1)+'-'+schPad(target.getDate());
    schSyncInput();schRefreshPanel();
  });
  handlers.set('sch-confirm',()=>{schState.opened=false;schRefreshPanel();});
  handlers.set('wage-invite',()=>toast('已复制邀请链接，可邀请成员填写工资条（原型演示）'));
  handlers.set('wage-back',()=>{status.wageOpen='';status.wageKeyword='';status.wageFilter='all';renderClasses();});
  handlers.set('wage-filter',id=>{
    resetWageFilters();
    status.wageFilter=id;
    if(id==='viewed'||id==='unread')wageView.viewed=String(id==='viewed');
    if(id==='unsent')wageView.sent='unsent';
    if(id==='revoked')wageView.sent='revoked';
    if(id==='unread')wageView.sent='sent';
    renderWageDetail(activeWageRelay());
  });
  handlers.set('wage-reset',()=>{resetWageFilters();renderWageDetail(activeWageRelay());});
  handlers.set('wage-page',page=>{wageView.page=Math.max(1,Number(page));wageFilterRows();});
  handlers.set('wage-open',key=>openWageSlip(key));
  handlers.set('wage-drawer-close',()=>closeWageDrawer());
  handlers.set('wage-self-back',()=>{status.wageSelf='';renderClasses();});
  handlers.set('wage-self-manage',()=>toast('工资条管理（原型演示）'));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&wageDrawerEl())closeWageDrawer();});
  window.addEventListener('resize',()=>{if(wageDrawerEl())closeWageDrawer();});
  function sendWageRecords(records,resend) {
    const timestamp=wageTimestamp(Date.now());
    const batch=wageBatch();
    const relay=activeWageRelay();
    // 撤回与重新发送都在同一条记录上：重新发送＝原地恢复成「未查看」，操作列从「重新发送」变回「撤回工资条」
    records.forEach(row=>{
      Object.assign(row,{sent:'sent',sentAt:timestamp,viewed:false,at:'',revokedAt:''});
    });
    // 全部恢复发送后，这份工资条就不再是「整份撤回」那一份了：标记清掉，顶部提示随之消失
    if (relay && relay.batchRevoked && !batch.some(row=>row.sent==='revoked')) relay.batchRevoked = false;
    renderWageDetail(activeWageRelay());
    toast((resend?'已重新发送 ':'已发送 ')+records.length+' 份工资条（原型演示）');
  }
  handlers.set('wage-send-all',()=>{
    const batch=wageBatch();
    // 未发送 + 已撤回 一起发：已撤回的原地恢复，已发送的不重复发
    const records=batch.filter(row=>row.sent!=='sent');
    if(!records.length)return;
    confirmAction('批量发送','是否向 '+records.length+' 位成员发送工资条？',()=>sendWageRecords(records));
  });
  handlers.set('wage-batch-resend',()=>{
    const records=wageBatch().filter(row=>row.sent==='revoked');
    if(!records.length){toast('没有需要重新发送的工资条');return;}
    confirmAction('全部重新发送','是否重新发送全部 '+records.length+' 位成员的工资条？',()=>sendWageRecords(records,true));
  });
  handlers.set('wage-edit-one',key=>openWageEdit(key));
  handlers.set('wage-edit-save',()=>{
    const root=document.querySelector('.wage-drawer-root[data-edit-key]');
    if(!root)return;
    const row=wageBatch().find(item=>(item.rid||item.name)===root.dataset.editKey);
    if(!row)return;
    const dayFields=['attendance','leavePersonal','leaveSick'];
    root.querySelectorAll('[data-wage-field]').forEach(input=>{
      const field=input.dataset.wageField;
      const raw=Number(String(input.value).replace(/[^\d.-]/g,''));
      if(!Number.isFinite(raw))return;
      row[field]=dayFields.includes(field)?Math.max(0,Math.round(raw)):Math.max(0,Math.round(raw*100)/100);
    });
    root.remove();
    document.body.classList.remove('wage-drawer-open');
    document.documentElement.classList.remove('wage-drawer-open');
    renderWageDetail(activeWageRelay());
    toast('已保存「'+row.name+'」的工资数据'+(row.sent==='revoked'?'，重新发送后成员端生效':row.sent==='unsent'?'，发送后成员端可见':''));
  });
  handlers.set('wage-view-one',key=>openWageSlip(key));
  handlers.set('wage-send-one',key=>{
    const row=wageBatch().find(item=>(item.rid||item.name)===key);
    if(!row)return;
    const resend=row.sent==='revoked';
    // 重新发送＝在同一行上原地恢复，操作列随之变回「撤回工资条」，不再另起记录
    confirmAction(resend?'重新发送':'发送工资条',
      resend
        ? '是否重新发送'+escape(row.name)+'的工资条？'
        : '是否发送'+escape(row.name)+'的工资条？',
      ()=>sendWageRecords([row],resend));
  });
  handlers.set('wage-setup',()=>open('发放设置','<div class="wage-setup"><div><span>发放范围</span><b>'+escape(activeWageRelay().space)+' · '+wageBatch().length+' 人</b></div><div><span>查看权限</span><b>仅本人可见</b></div><div><span>查询条件</span><b>姓名 + 工号</b></div></div>','<button type="button" class="btn primary" data-close>关闭</button>'));
  // 匹配群成员：自定义下拉（触发器 + 选项面板），一次只开一个
  function closeWagePicks(except){
    document.querySelectorAll('[data-pick-menu]').forEach(menu=>{
      if(except&&menu===except)return;
      menu.hidden=true;
      const btn=menu.closest('.wm-pick')?.querySelector('.wm-pick-btn');
      if(btn){btn.classList.remove('is-open');btn.setAttribute('aria-expanded','false');}
    });
  }
  handlers.set('wage-pick-toggle',keys=>{
    const [kind,key]=String(keys).split(':');
    const root=document.querySelector('[data-pick-root="'+key+'"][data-pick-kind="'+kind+'"]');
    if(!root)return;
    const menu=root.querySelector('[data-pick-menu]');
    const btn=root.querySelector('.wm-pick-btn');
    const opening=menu.hidden;
    closeWagePicks(menu);
    if(!opening)return;
    menu.hidden=false;
    btn.classList.add('is-open');
    btn.setAttribute('aria-expanded','true');
    // 面板高度按表格剩余空间算，底部几行空间不够就向上展开，避免被卡片裁掉
    const table=root.closest('.wm-page-table');
    if(table){
      const btnRect=btn.getBoundingClientRect();
      const boxRect=table.getBoundingClientRect();
      const below=boxRect.bottom-btnRect.bottom-14;
      const above=btnRect.top-boxRect.top-14;
      const up=below<160&&above>below;
      menu.classList.toggle('is-up',up);
      menu.style.maxHeight=Math.max(150,Math.min(264,up?above:below))+'px';
    }
    menu.querySelector('.wm-pick-item.is-selected')?.scrollIntoView({block:'nearest'});
  });
  // 同步所有下拉：被占用的人只是加个「已匹配 / 已选择」标签，仍然可点——点了先确认再解绑
  function syncWagePicks(){
    document.querySelectorAll('[data-pick-root]').forEach(root=>{
      const kind=root.dataset.pickKind||'issue';
      const key=Number(root.dataset.pickRoot);
      const chosen=wagePickValue(kind,key);
      const value=root.querySelector('.wm-pick-value');
      value.textContent=chosen||'请选择群成员';
      value.classList.toggle('is-placeholder',!chosen);
      root.querySelectorAll('.wm-pick-item').forEach(item=>{
        const name=item.dataset.name;
        const mine=name===chosen;
        const flag=mine?'':wagePickFlag(name,kind,key);
        item.classList.toggle('is-selected',mine);
        item.classList.toggle('has-flag',!!flag);
        item.setAttribute('aria-selected',String(mine));
        item.removeAttribute('aria-disabled');
        item.dataset.action=(kind==='issue'?'wage-pick-set':'wage-rel-set')+':'+key+':'+item.dataset.member;
        delete item.dataset.owner;
        const tag=item.querySelector('.wm-pick-tag');
        if(tag){tag.hidden=!flag;tag.textContent=flag;}
      });
    });
  }
  // 成员已经和其他工资条绑定时，先弹窗问一句，确认后自动解绑原来那条
  function wageRebindConfirm(name,onOk){
    open('重新绑定成员','<p>「'+escape(name)+'」已经和其他工资条绑定，是否重新绑定？已绑定的工资条将自动解绑。</p>',cancel+'<button type="submit" class="btn primary">重新绑定</button>',()=>{modal.close();onOk();});
    modal.classList.add('is-confirm');
  }
  // 选中一条数据要配的人：被别人占着就走确认 → 解绑 → 重配
  function wageAssign(kind,key,memberIndex){
    const name=classMembers[Number(memberIndex)];
    if(!name)return;
    const index=Number(key);
    const issues=wageMatchIssues();
    const choices=wageMatchState.choices||[];
    const released=wageMatchState.released||[];
    const isIssue=kind==='issue';
    if(wagePickValue(kind,index)===name){closeWagePicks();return;}
    // 占着他的人：另一条待匹配数据 / 已解绑还没配的那条 / 系统已经配过的工资条
    const issueOwner=choices.findIndex((value,i)=>i!==(isIssue?index:-1)&&issues[i]&&!wageMatchedName(issues[i])&&value===name);
    const relOwner=released.findIndex((rel,i)=>i!==(isIssue?-1:index)&&rel.chosen===name);
    const settledOwner=wageSettledNames().includes(name);
    const commit=()=>{
      if(issueOwner>=0)choices[issueOwner]='';
      if(relOwner>=0)released[relOwner].chosen='';
      if(settledOwner)wageReleaseRow(name);
      if(isIssue)choices[index]=name;else released[index].chosen=name;
      closeWagePicks();
      // 解绑会往列表里加一行，需要整页重渲染；只是改选项就地同步
      if(settledOwner)renderWageMatch();else syncWagePicks();
    };
    if(issueOwner>=0||relOwner>=0||settledOwner){closeWagePicks();wageRebindConfirm(name,commit);return;}
    commit();
  }
  handlers.set('wage-pick-set',keys=>{const [k,m]=String(keys).split(':');wageAssign('issue',k,m);});
  handlers.set('wage-rel-set',keys=>{const [k,m]=String(keys).split(':');wageAssign('rel',k,m);});
  handlers.set('wage-import-fix',()=>openWageMatch());
  handlers.set('wage-match-back',()=>{wageMatchState.open=false;renderClasses();});
  // 保存匹配：选了的就保存，没选的和重复的都留着，下次进这个页面继续处理
  handlers.set('wage-match-save',()=>{
    const issues=wageMatchIssues();
    const choices=wageMatchState.choices||[];
    const rows=wageSettledRows();
    const offset=Math.max(0,rows.length-issues.length);
    let saved=0;
    issues.forEach((item,index)=>{
      const name=choices[index];
      if(!name)return;
      wageMatchedMap()[wageMatchScope()+':'+item.key]=name;
      // 写回草稿：核对页和发放列表显示被匹配上的成员
      const row=rows[offset+index];
      if(row)row.name=name;
      saved++;
    });
    // 解绑下来的工资条：配了人就写回那一行；没配的先把名字清掉，免得还按原来的人发出去
    const keep=[];
    (wageMatchState.released||[]).forEach(rel=>{
      const row=rel.rowIndex>=0?rows[rel.rowIndex]:null;
      if(rel.chosen&&row){row.name=rel.chosen;saved++;}
      else{if(row)row.name='';rel.chosen='';keep.push(rel);}
    });
    wageMatchState.released=keep;
    const pending=wagePendingIssues().length+keep.length;
    status.wageVerifySearch='';
    status.wageVerifyFilter='all';
    if(pending){
      // 还有没处理的：留在本页继续
      wageMatchState.choices=issues.map((item,index)=>choices[index]||'');
      renderWageMatch();
      toast(saved?('已保存 '+saved+' 条匹配，还有 '+pending+' 条未匹配'):('还有 '+pending+' 条没有选择成员'));
      return;
    }
    if(status.wagePublish) wageMatchState.publish=true;
    else if(activeWageRelay()) wageMatchState.relays.add(activeWageRelay().id);
    wageMatchState.open=false;
    status.wagePubPage=1;
    renderClasses();
    toast(saved+' 条异常数据已完成匹配');
  });
  handlers.set('wage-export',()=>{
    closeWageMore();
    const records=filteredWageRows();
    const fields=['姓名','工号','部门','职位','基本工资','岗位补贴','应出勤天数','事假','病假','事假扣款','病假扣款','个人社保','个人公积金','应发合计','发送状态','发送时间','查看状态','查看时间'];
    const cell=value=>'"'+String(value??'').replace(/"/g,'""')+'"';
    const lines=[fields,...records.map(row=>[row.name,row.employeeId,row.dept,row.position,row.base,row.allowance,row.attendance,row.leavePersonal,row.leaveSick,row.deductPersonal,row.deductSick,row.social,row.fund,(Number(row.base)||0)+(Number(row.allowance)||0),row.sent==='sent'?'已发送':row.sent==='revoked'?'已撤回':'未发送',row.sentAt,row.viewed?'已查看':'未查看',row.at])];
    const url=URL.createObjectURL(new Blob(['\ufeff'+lines.map(line=>line.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const anchor=document.createElement('a');
    anchor.href=url;anchor.download=activeWageRelay().title+'-明细.csv';anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('已导出 '+records.length+' 条明细（Excel 可直接打开）');
  });
  function revokeWageRecords(records) {
    const stamp=wageTimestamp(Date.now());
    records.forEach(row=>Object.assign(row,{sent:'revoked',viewed:false,at:'',revokedAt:stamp}));
    renderWageDetail(activeWageRelay());
    toast('已撤回 '+records.length+' 份工资条（原型演示）');
  }
  function closeWageMore(){
    document.querySelectorAll('[data-wx-more]').forEach(node=>node.setAttribute('hidden',''));
    const btn=document.querySelector('.wx-more-btn');
    if(btn)btn.setAttribute('aria-expanded','false');
  }
  handlers.set('wage-more-toggle',()=>{
    const menu=document.querySelector('[data-wx-more]');
    const btn=document.querySelector('.wx-more-btn');
    if(!menu)return;
    const opening=menu.hasAttribute('hidden');
    menu.toggleAttribute('hidden',!opening);
    if(btn)btn.setAttribute('aria-expanded',String(opening));
  });
  document.addEventListener('click',event=>{
    if(event.target.closest('.wx-more-root'))return;
    document.querySelectorAll('[data-wx-more]').forEach(node=>node.setAttribute('hidden',''));
    const btn=document.querySelector('.wx-more-btn');
    if(btn)btn.setAttribute('aria-expanded','false');
  });
  handlers.set('wage-batch-send',()=>{
    const relay=activeWageRelay();if(!relay)return;
    const rows=wageBatch(relay).filter(row=>row.sent==='unsent');
    if(!rows.length){toast('没有待发送的工资条');return;}
    confirmAction('全部发送','是否向 '+rows.length+' 位未发送成员发送工资条？',()=>{
      rows.forEach(row=>Object.assign(row,{sent:'sent',sentAt:relay.create,viewed:false,at:''}));
      renderWageDetail(relay);
      toast('已发送 '+rows.length+' 份工资条');
    });
  });
  function wageScheduleDialog(relay){
    const pending=wageBatch(relay).filter(row=>row.sent==='unsent'||row.sent==='revoked').length;
    if(!pending){toast('没有待发送的工资条');return;}
    const preset=relay.scheduleAt?relay.scheduleAt.split(' '):[];
    const target=preset.length===2?new Date(preset[0]+'T'+preset[1]+':00'):new Date();
    if(!relay.scheduleAt)target.setDate(target.getDate()+1);
    const dateValue=target.getFullYear()+'-'+schPad(target.getMonth()+1)+'-'+schPad(target.getDate());
    schState={y:target.getFullYear(),m:target.getMonth(),date:dateValue,time:preset[1]||'09:00',opened:false};
    open('定时发送',
      '<div class="sch-form">'
      +'<div class="sch-field"><span>发送时间</span>'
        +'<div class="dp">'
          +'<div class="dp-input" data-action="sch-toggle"><input type="text" name="when" value="'+schFormat()+'" readonly data-sch-input>'+icon('calendar')+'</div>'
          +'<div data-sch-panel-host>'+schedulePanelHTML()+'</div>'
        +'</div>'
      +'</div>'
      +'<p class="sch-note">到时间后自动发送给 '+pending+' 位成员，发送前可取消。</p>'
      +'</div>',
      cancel+submit('确定定时发送'),
      data=>{
        const when=String(data.get('when')||'').trim();
        if(!when){toast('请选择发送时间');return;}
        relay.scheduleAt=when;relay.state='待发送';wageBatches.delete(relay.id);modal.close();
        if(status.wageOpen)renderWageDetail(relay);else renderClasses();
        toast('已设置定时发送：'+when);
      });
    modal.classList.add('dp-modal');
  }
  handlers.set('wage-schedule',()=>{const relay=activeWageRelay();if(relay)wageScheduleDialog(relay);});
  handlers.set('wage-card-schedule',id=>{const relay=relayById(id);if(relay)wageScheduleDialog(relay);});
  handlers.set('wage-card-send-now',id=>{
    const relay=relayById(id);if(!relay)return;
    confirmAction('立即发送','将立即向 '+relay.members+' 位成员发送「'+escape(relay.title)+'」，不再等待定时时间。',()=>{
      const now=wageTimestamp(new Date());
      wageBatch(relay).forEach(row=>Object.assign(row,{sent:'sent',sentAt:now,viewed:false,at:''}));
      relay.scheduleAt='';relay.state='进行中';relay.update=now;relay.joined=relay.members;
      modal.close();renderClasses();toast('已立即发送「'+relay.title+'」');
    });
  });
  handlers.set('wage-export-pdf',()=>{
    closeWageMore();
    const relay=activeWageRelay();if(!relay)return;
    const rows=filteredWageRows();
    open('导出 PDF',
      '<div class="pdf-tip"><p>将导出 <b>'+rows.length+'</b> 份工资条 PDF，一人一份，只含本人明细。</p>'
      +'<ul><li>命名：'+escape(relay.title)+'-姓名.pdf</li><li>版式：与成员看到的工资条一致，可直接打印或存档</li></ul>'
      +'<p class="sch-note">原型演示：点击「开始导出」后生成文件。</p></div>',
      cancel+submit('开始导出'),
      ()=>{modal.close();toast('正在导出 '+rows.length+' 份工资条 PDF');});
  });
  handlers.set('wage-revoke-all',()=>{
    closeWageMore();
    if (wageRevokeExpired(activeWageRelay())) { toast('发布已超过 24 小时，不可整份撤回'); return; }
    const records=wageBatch().filter(row=>row.sent==='sent');
    if(!records.length){toast('没有可撤回的工资条');return;}
    confirmAction('全部撤回','将撤回「'+escape(activeWageRelay().title)+'」中已发送的 '+records.length+' 份工资条。整份撤回仅限发布后 24 小时内操作，撤回后工资数据保留，可重新发送。',()=>revokeWageRecords(records));
  });
  handlers.set('wage-revoke-one',key=>{
    const row=wageBatch().find(item=>(item.rid||item.name)===key);
    if(row)confirmAction('撤回 '+row.name+' 的工资条','撤回后，'+row.name+' 的接龙大师端将立即看不到这条工资条（与其他成员无关）；这条发放记录会保留在负责人这边，可随时重新发送。',()=>revokeWageRecords([row]));
  });
  handlers.set('class-relay',id=>relayDetail(relayById(id)));
  handlers.set('class-relay-data',id=>relayDetail(relayById(id)));
  handlers.set('wage-tab',id=>{
    modal.querySelectorAll('[data-wage-panel]').forEach(panel=>panel.toggleAttribute('hidden',panel.dataset.wagePanel!==id));
    modal.querySelectorAll('.wage-tabs button').forEach(button=>button.setAttribute('aria-selected',String(button.dataset.action===`wage-tab:${id}`)));
  });
  handlers.set('wage-row',name=>{
    const detail=modal.querySelector(`[data-wage-detail="${name}"]`);
    if(!detail)return;
    detail.toggleAttribute('hidden');
    modal.querySelectorAll(`tr[data-action="wage-row:${name}"]`).forEach(row=>row.classList.toggle('open',!detail.hasAttribute('hidden')));
  });
  handlers.set('wage-remind',()=>toast('已提醒 2 位未读成员'));
  handlers.set('wage-revoke',()=>{modal.close();confirmAction('撤回这份工资条','撤回后成员无法再查看，数据仍保留在发放记录里，可查可导出。',()=>toast('已撤回，数据保留在发放记录'));});
  handlers.set('relay-export',()=>toast('已导出参与名单（原型演示）'));
  handlers.set('class-relay-copy',id=>{const relay=relayById(id);toast(`已复制「${relay.title}」的分享链接（原型演示）`);});
  handlers.set('class-relay-invite',id=>{const relay=relayById(id);toast(`已复制「${relay.title}」的填写邀请（原型演示）`);});
  handlers.set('class-relay-edit',id=>{const relay=relayById(id);modal.close();toast(`继续编辑「${relay.title}」（原型演示）`);});
  handlers.set('class-relay-end',id=>{const relay=relayById(id);confirmAction('结束接龙',`结束后成员将无法再提交，确定结束「${escape(relay.title)}」吗？`,()=>{relay.state='已结束';relay.update=new Intl.DateTimeFormat('sv-SE',{dateStyle:'short',timeStyle:'short'}).format(new Date());renderClasses();toast('接龙已结束');});});
  handlers.set('class-relay-delete',id=>{const relay=relayById(id);confirmAction('删除接龙','删除后可在回收空间查看。',()=>{classRelays.splice(classRelays.indexOf(relay),1);renderClasses();toast('已移入回收空间');});});
  handlers.set('class-relay-fav',id=>{
    const relay=relayById(id);
    relay.fav=!relay.fav;
    renderClasses();
    toast(relay.fav?`已收藏「${relay.title}」`:`已取消收藏「${relay.title}」`);
  });
  handlers.set('wage-card-revoke',id=>{
    const relay=relayById(id);
    if (wageRevokeExpired(relay)) { toast('发布已超过 24 小时，不可撤回'); return; }
    confirmAction('撤回这份工资条',`撤回后「${escape(relay.title)}」的成员将无法查看，工资数据仍保留，可随时重新发送。`,()=>{
      const stamp=wageTimestamp(Date.now());
      const sentRows=wageBatch(relay).filter(row=>row.sent==='sent');
      if(!sentRows.length){toast('没有可撤回的工资条');return;}
      sentRows.forEach(row=>Object.assign(row,{sent:'revoked',viewed:false,at:'',revokedAt:stamp}));
      relay.batchRevoked=true;
      renderClasses();
      toast('已撤回「'+relay.title+'」');
    });
  });
  handlers.set('wage-card-delete',id=>{
    const relay=relayById(id);
    confirmAction('删除这份工资条',`「${escape(relay.title)}」已全部撤回，删除后负责人端不再保留这份明细，成员端也看不到；删除后可在回收空间找回。`,()=>{
      classRelays.splice(classRelays.indexOf(relay),1);
      renderClasses();
      toast('已删除「'+relay.title+'」，可在回收空间找回');
    });
  });
  handlers.set('wage-self-delete',id=>{
    const relay=relayById(id);
    confirmAction('删除这份工资条',`删除后「${escape(relay.title)}」不再出现在你的列表里，可在回收空间找回。`,()=>{
      classRelays.splice(classRelays.indexOf(relay),1);
      renderClasses();
      toast('已删除「'+relay.title+'」，可在回收空间找回');
    });
  });
  handlers.set('wage-card-export',id=>{
    const relay=relayById(id);
    toast(relay.selfView?'已导出你的工资条（原型演示）':`已导出「${relay.title}」明细（原型演示）`);
  });
  const classNoun = () => status.classType==='class'?'班级':'群组';
  const currentSpace = () => {const entries=classEntries();return entries[status.classIndex]||entries[0];};
  const contactRow = (name,index) => `<div class="contact-row"><span class="contact-avatar">${escape(name[0])}</span><b>${escape(name)}</b><span class="class-role">${index<2?'管理员':'成员'}</span></div>`;
  function evalModal() {
    open('表现评价',`<div class="panel-list">${classNotes.map(([name,note,time])=>`<div class="panel-row"><span class="contact-avatar">${escape(name[0])}</span><span class="panel-main"><b>${escape(name)}</b><small>${escape(note)}</small></span><time>${time}</time></div>`).join('')}</div>`,`<button type="button" class="btn primary" data-action="class-note-new">新增评价</button>`);
  }
  function leaveModal() {
    open('请假管理',`<div class="panel-list">${classLeaves.map(([name,type,time,reason,state],index)=>`<div class="panel-row"><span class="contact-avatar">${escape(name[0])}</span><span class="panel-main"><b>${escape(name)} · ${escape(type)}</b><small>${escape(time)} · ${escape(reason)}</small></span><span class="class-state ${state==='待审批'?'draft':state==='已通过'?'live':'done'}">${state}</span>${state==='待审批'?`<span class="panel-actions"><button type="button" class="text-button" data-action="class-leave-approve:${index}">通过</button><button type="button" class="text-button muted" data-action="class-leave-reject:${index}">驳回</button></span>`:''}</div>`).join('')}</div>`,button('关闭','close'));
  }
  handlers.set('class-tool',kind=>{
    if(kind==='eval')return evalModal();
    if(kind==='homework')return open('作业评价',`<table class="data"><thead><tr><th>作业</th><th>已提交</th><th>截止时间</th></tr></thead><tbody>${classHomeworks.map(([title,submitted,total,deadline])=>`<tr><td>${escape(title)}</td><td>${submitted}/${total}</td><td>${deadline}</td></tr>`).join('')}</tbody></table>`,button('关闭','close'));
    if(kind==='leave')return leaveModal();
    if(kind==='album')return open('相册网盘',`<div class="album-grid">${classFiles.map(([name,size,date])=>`<div class="album-item"><span class="album-icon">${icon('folder')}</span><b>${escape(name)}</b><small>${size} · ${date}</small></div>`).join('')}</div>`,`<button type="button" class="btn" data-action="class-upload">${icon('upload')} 上传文件</button>`);
  });
  handlers.set('class-upload',()=>toast('选择文件后可上传到班级网盘（原型演示）'));
  handlers.set('class-note-new',()=>{open('新增表现评价',`<div class="editor-grid"><label>学生姓名<input class="field" name="student" required placeholder="请输入学生姓名"></label><label>评价内容<textarea class="field" rows="3" name="note" required placeholder="记录课堂表现、作业情况等"></textarea></label></div>`,cancel+submit('保存'),data=>{const student=String(data.get('student')||'').trim();const note=String(data.get('note')||'').trim();if(!student||!note)return;classNotes.unshift([student,note,new Intl.DateTimeFormat('sv-SE',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date())]);evalModal();toast('评价已保存');});});
  handlers.set('class-leave-approve',index=>{classLeaves[Number(index)][4]='已通过';leaveModal();toast('已通过请假申请');});
  handlers.set('class-leave-reject',index=>{classLeaves[Number(index)][4]='已驳回';leaveModal();toast('已驳回请假申请');});
  handlers.set('class-publish',()=>{
    // 工资条属于职场场景，班级侧不提供该发布类型
    const apps=status.classType==='class'?publishApps.filter(([id])=>id!=='wage'):publishApps;
    const grid=apps.map(([id,label,glyph,color])=>`<button type="button" class="pub-app" data-action="pub-app:${id}"><span class="pub-app-ico" style="color:${color}">${icon(glyph)}</span><span>${label}</span></button>`).join('');
    modal.className='modal picker-modal';
    modal.innerHTML=`<form id="modal-form"><header class="modal-head"><h2 id="modal-title">选择发布类型</h2><button type="button" aria-label="关闭" class="plain" data-close>${icon('close')}</button></header><div class="modal-body"><div class="picker-head"><b>接龙应用</b><button type="button" class="picker-manage" data-action="pub-manage">管理</button></div><div class="picker-grid">${grid}</div></div></form>`;
    if(!modal.open)modal.showModal();
    modal.querySelector('[data-close]').addEventListener('click',()=>modal.close());
  });
  handlers.set('pub-manage',()=>{modal.close();location.href=link('publish');});
  handlers.set('pub-app',id=>{modal.close();if(id==='wage'){status.wagePublish='upload';status.wagePubFile='';status.wagePubSource='';status.wagePubStep=1;wageDraft.ready=false;renderClasses();return;}location.href=link('publish',`type=${encodeURIComponent(id)}`);});
  const groupFeatures=[
    ['chain','发起接龙'],['checkin','发起打卡'],['form','填表问卷'],['vote','投票评选'],['signup','活动报名'],
    ['signin','发起签到'],['grade','评分接龙'],['query','信息查询'],['draw','抽签抓阄'],['signature','文件签名'],
    ['wage','工资条']
  ];
  function groupFeatureRow(key,label,on) {
    return '<div class="gs-item"><span class="gs-grip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="gs-name">'+label+'</span><button type="button" class="gs-switch v-switch'+(on?'':' off')+'" role="switch" aria-checked="'+(on?'true':'false')+'" data-action="gs-switch" data-feature="'+key+'"><i></i></button><input type="checkbox" name="feature-'+key+'" '+(on?'checked':'')+' hidden></div>';
  }
  const gsSelectConfig={
    invite:{items:['所有人均可邀请进群','仅管理员可邀请','不允许成员邀请'],multiple:false},
    publish:{items:['所有人均可发布群接龙','仅管理员可发布','仅群主可发布'],multiple:false},
    reason:{items:['无须加群理由','填写加群理由'],multiple:false},
    owner:{items:['张三',...classMembers],multiple:true}
  };
  const gsPicked={invite:[0],publish:[0],reason:[0],owner:[0]};
  const gsGroupOwner='张三';
  function gsOptTag(key,item){
    return key==='owner'&&item===gsGroupOwner?'<i class="gs-opt-tag">群主</i>':'';
  }
  function gsTextHTML(key){
    const cfg=gsSelectConfig[key];
    const picked=gsPicked[key]||[];
    if(!cfg.multiple)return escape(cfg.items[picked[0]]||'');
    if(!picked.length)return '请选择';
    return picked.map(index=>{
      const name=cfg.items[index];
      return escape(name)+(key==='owner'&&name===gsGroupOwner?'<i class="gs-value-tag">群主</i>':'');
    }).join('，');
  }
  function gsSelectHTML(key){
    const cfg=gsSelectConfig[key];
    const picked=gsPicked[key]||[];
    const text=cfg.multiple?(picked.map(i=>cfg.items[i]).join('，')||'请选择'):(cfg.items[picked[0]]||'');
    const value=cfg.multiple?picked.map(i=>cfg.items[i]).join(','):(cfg.items[picked[0]]||'');
    const options=cfg.items.map((item,index)=>{
      const on=picked.includes(index);
      return `<button type="button" class="gs-opt${on?' is-active':''}" data-action="gs-pick:${key}:${index}"><span class="gs-opt-text"><span class="gs-opt-name">${escape(item)}</span>${gsOptTag(key,item)}</span><span class="gs-opt-check">${icon('check')}</span></button>`;
    }).join('');
    return `<span class="gs-select" data-key="${key}"><span class="gs-select-control" role="button" tabindex="0" data-action="gs-toggle:${key}"><span class="gs-select-text">${gsTextHTML(key)}</span><span class="gs-select-arrow">${icon('chevron')}</span></span><span class="gs-select-panel" data-action="gs-panel" hidden>${options}</span><input type="hidden" name="${key}" value="${escape(value)}"></span>`;
  }
  function gsRefreshSelect(key,wrap){
    const cfg=gsSelectConfig[key];if(!cfg||!wrap)return;
    const picked=gsPicked[key];
    wrap.querySelectorAll('.gs-opt').forEach((btn,index)=>btn.classList.toggle('is-active',picked.includes(index)));
    const label=wrap.querySelector('.gs-select-text');
    if(label)label.innerHTML=gsTextHTML(key);
    const hidden=wrap.querySelector('input[type="hidden"]');
    if(hidden)hidden.value=cfg.multiple?picked.map(i=>cfg.items[i]).join(','):(cfg.items[picked[0]]||'');
  }
  function gsCloseSelects(except){
    document.querySelectorAll('.gs-select').forEach(wrap=>{
      if(wrap===except)return;
      wrap.classList.remove('is-open','drop-up');
      const panel=wrap.querySelector('.gs-select-panel');
      if(panel)panel.setAttribute('hidden','');
    });
  }
  function renderGroupSettings() {
    const space=currentSpace();if(!space)return;
    const noun=classNoun();
    // 工资条默认关闭：只有选中（开启）工资条功能时，才显示其模块配置区
    const featureRows=groupFeatures.map(([key,label])=>groupFeatureRow(key,label,key!=='wage')).join('');
    const body=`<div class="gs-form">
      <section class="gs-section"><h3>群组信息</h3>
        <div class="gs-card gs-inline-card"><span class="gs-label">群头像</span><span class="gs-avatar-wrap"><i class="gs-avatar">${escape(Array.from(space.name.trim())[0]||'群')}</i><button type="button" class="btn gs-change" data-action="gs-avatar">更换</button></span></div>
        <div class="gs-card gs-field-card"><label class="gs-field-label" for="gs-name">群名称 <b class="gs-req">*</b></label><input class="field" id="gs-name" name="name" value="${escape(space.name)}"></div>
      </section>
      <section class="gs-section"><h3>权限设置</h3>
        <div class="gs-card gs-field-card"><span class="gs-field-label">邀请权限</span>${gsSelectHTML('invite')}</div>
        <div class="gs-card gs-field-card"><span class="gs-field-label">发布权限</span>${gsSelectHTML('publish')}</div>
        <div class="gs-card gs-inline-card"><span class="gs-inline-text"><b>加群需要审核</b><small>开启后，成员提交申请后需管理员审核通过。</small></span><button type="button" class="gs-switch v-switch" role="switch" aria-checked="true" data-action="gs-switch"><i></i></button></div>
        <div class="gs-card gs-field-card"><span class="gs-field-label">加群理由</span>${gsSelectHTML('reason')}</div>
      </section>
      <section class="gs-section gs-fn"><h3><span>功能管理</span><button type="button" class="gs-fn-toggle is-folded" data-action="gs-fn-toggle">展开 ${icon('chevron')}</button></h3>
        <div class="gs-card gs-fn-list" hidden>${featureRows}</div>
      </section>
      <section class="gs-section gs-module" hidden><h3><span>模块功能配置</span><button type="button" class="gs-fn-toggle gs-module-toggle" data-action="gs-module-toggle">收起 ${icon('chevron')}</button></h3>
        <div class="gs-module-body"><div class="gs-card gs-field-card"><span class="gs-field-label">工资条负责人</span>${gsSelectHTML('owner')}</div></div>
      </section>
    </div>`;
    const foot='<button type="button" class="btn gs-danger" data-action="gs-dissolve">解散群组</button>'+submit('保存');
    open(`${noun}设置`,body,foot,data=>{
      const name=String(data.get('name')||'').trim();
      if(!name){toast(`请输入${noun}名称`);return;}
      const target=store.classes.find(item=>item.name===space.name);
      if(target){const old=space.name;target.name=name;localWrite('classes',store.classes);classRelays.forEach(relay=>{if(relay.space===old)relay.space=name;});}
      modal.close();renderClasses();toast('已保存');
    });
    modal.classList.add('gs-modal');
  }
  handlers.set('class-settings',renderGroupSettings);
  handlers.set('gs-switch',(parts,element)=>{
    const wasOn=element.getAttribute('aria-checked')==='true';
    element.setAttribute('aria-checked',wasOn?'false':'true');
    element.classList.toggle('off',wasOn);
    const box=element.parentElement.querySelector('input[type="checkbox"]');
    if(box)box.checked=!wasOn;
    // 工资条开关联动「模块功能配置」：选中才出现，取消则收起
    if(element.getAttribute('data-feature')==='wage'){
      const module=modal.querySelector('.gs-module');
      if(module){
        module.hidden=wasOn;
        if(wasOn){
          const body=module.querySelector('.gs-module-body');
          const toggle=module.querySelector('.gs-module-toggle');
          if(body)body.removeAttribute('hidden');
          if(toggle){toggle.innerHTML='收起 '+icon('chevron');toggle.classList.remove('is-folded');}
        }
      }
    }
  });
  handlers.set('gs-toggle',(parts,element)=>{
    const wrap=element.closest('.gs-select');if(!wrap)return;
    const panel=wrap.querySelector('.gs-select-panel');if(!panel)return;
    const opening=panel.hasAttribute('hidden');
    gsCloseSelects(wrap);
    if(!opening){panel.setAttribute('hidden','');wrap.classList.remove('is-open','drop-up');return;}
    panel.removeAttribute('hidden');
    wrap.classList.add('is-open');
    const bodyEl=modal.querySelector('.modal-body');
    if(bodyEl){
      const wr=wrap.getBoundingClientRect(),pr=panel.getBoundingClientRect(),br=bodyEl.getBoundingClientRect();
      if(br.bottom-wr.bottom<pr.height+14&&wr.top-br.top>pr.height+14)wrap.classList.add('drop-up');
    }
    const active=panel.querySelector('.gs-opt.is-active');
    if(active)active.scrollIntoView({block:'nearest'});
  });
  handlers.set('gs-pick',(parts,element)=>{
    const [key,indexRaw]=String(parts).split(':');
    const cfg=gsSelectConfig[key];if(!cfg)return;
    const wrap=element.closest('.gs-select');
    const index=Number(indexRaw);
    if(cfg.multiple){
      const at=gsPicked[key].indexOf(index);
      if(at>=0)gsPicked[key].splice(at,1);else gsPicked[key].push(index);
      gsPicked[key].sort((a,b)=>a-b);
      gsRefreshSelect(key,wrap);
      return;
    }
    gsPicked[key]=[index];
    gsRefreshSelect(key,wrap);
    const panel=wrap&&wrap.querySelector('.gs-select-panel');
    if(panel)panel.setAttribute('hidden','');
    if(wrap)wrap.classList.remove('is-open','drop-up');
  });
  handlers.set('gs-panel',()=>{});
  document.addEventListener('click',event=>{
    if(!event.target.closest('.gs-select'))gsCloseSelects();
  });
  handlers.set('gs-avatar',()=>toast('更换群头像（原型演示）'));
  handlers.set('gs-fn-toggle',()=>{
    const list=modal.querySelector('.gs-fn-list');
    const btn=modal.querySelector('.gs-fn-toggle');
    if(!list||!btn)return;
    const folded=list.hasAttribute('hidden');
    if(folded)list.removeAttribute('hidden');else list.setAttribute('hidden','');
    btn.innerHTML=(folded?'收起':'展开')+' '+icon('chevron');
    btn.classList.toggle('is-folded',!folded);
  });
  handlers.set('gs-module-toggle',()=>{
    const body=modal.querySelector('.gs-module-body');
    const btn=modal.querySelector('.gs-module-toggle');
    if(!body||!btn)return;
    const folded=body.hasAttribute('hidden');
    if(folded)body.removeAttribute('hidden');else body.setAttribute('hidden','');
    btn.innerHTML=(folded?'收起':'展开')+' '+icon('chevron');
    btn.classList.toggle('is-folded',!folded);
  });
  handlers.set('gs-dissolve',()=>confirmAction('解散群组',`确定解散「${escape(currentSpace()?.name||'')}」？解散后群内数据将无法恢复。`,()=>{modal.close();toast('已解散（原型演示）');}));
  handlers.set('class-invite',()=>{const noun=classNoun();open(`邀请加入${noun}`,`<p class="muted">把口令或链接发给${status.classType==='class'?'家长':'成员'}，对方在「加入${noun}」中输入即可。</p><div class="invite-box"><b>JZ-3A2B</b><small>口令 7 天内有效</small></div><label class="row-label">邀请链接<input class="field" readonly value="https://jielong.example/i/JZ-3A2B"></label>`,cancel+button('复制口令','class-copy-code'));});
  handlers.set('class-copy-code',()=>toast('邀请口令已复制（原型演示）'));
  handlers.set('class-contacts',()=>{const space=currentSpace();if(!space)return;open('通讯录',`<div class="contacts"><div class="contacts-head"><span>共 ${space.members} 人</span><span>班主任 · 我</span></div>${classMembers.slice(0,8).map(contactRow).join('')}<p class="muted">仅展示前 8 位成员</p></div>`,button('关闭','close'));});
  function reviewModal() {
    const space=currentSpace();
    const pending=classJoinRequests.filter(item=>item.state==='待审核').length;
    open('加入人员审核',`<p class="muted review-hint">${space?escape(space.name):''} · 待审核 ${pending} 人</p><div class="panel-list">${classJoinRequests.map((item,index)=>`<div class="panel-row"><span class="contact-avatar">${escape(item.name[0])}</span><span class="panel-main"><b>${escape(item.name)}</b><small>${escape(item.note)} · ${item.time}</small></span>${item.state==='待审核'?`<span class="panel-actions"><button type="button" class="text-button" data-action="class-review-pass:${index}">通过</button><button type="button" class="text-button muted" data-action="class-review-reject:${index}">拒绝</button></span>`:`<span class="class-state ${item.state==='已通过'?'live':'done'}">${item.state}</span>`}</div>`).join('')}</div>`,button('关闭','close'));
  }
  handlers.set('class-review',()=>reviewModal());
  handlers.set('class-review-pass',index=>{classJoinRequests[Number(index)].state='已通过';reviewModal();toast('已通过加入申请');});
  handlers.set('class-review-reject',index=>{classJoinRequests[Number(index)].state='已拒绝';reviewModal();toast('已拒绝加入申请');});
  handlers.set('class-transfer',()=>{const noun=classNoun();confirmAction(`转让${noun}`,'转让后你将变为普通管理员，确认继续？',()=>toast(`已发送转让申请（原型演示）`));});
  handlers.set('class-dissolve',()=>{const noun=classNoun();confirmAction(`解散${noun}`,'解散后成员将无法再访问，数据可在回收空间恢复。',()=>{toast(`${noun}已解散（原型演示）`);});});
  handlers.set('class-quit',()=>{const noun=classNoun();confirmAction(`退出${noun}`,`退出后将不再接收该${noun}的消息。`,()=>toast(`已退出${noun}（原型演示）`));});
  handlers.set('class-notice',()=>open('入团审批通知',empty('暂无审批通知')));
  handlers.set('class-new',()=>{const noun=status.classType==='class'?'班级':'群组';open(`创建${noun}`,`<div class="editor-grid"><label>${noun}名称<input class="field" required name="title" placeholder="请输入${noun}名称"></label>${noun==='班级'?'<label>年级<input class="field" name="grade" placeholder="请输入年级"></label>':''}</div>`,cancel+submit('创建'),data=>{const name=data.get('title').trim();if(!name)return;const entry={name,kind:status.classType,grade:data.get('grade')};store.classes.push(entry);localWrite('classes',store.classes);status.classFilter='全部';status.classIndex=classEntries().indexOf(entry);modal.close();renderClasses();});});
  handlers.set('class-join',()=>{const noun=status.classType==='class'?'班级':'群组';open(`加入${noun}`,`<label class="row-label">${noun}口令<input required class="field" name="code" placeholder="请输入${noun}口令"></label>`,cancel+submit('加入'),()=>toast('未找到该口令对应的班级/群组'));});
  handlers.set('template-category',index=>{status.category=Number(index);status.keyword='';render();});
  handlers.set('template-tab',id=>{status.templateTab=id;status.keyword='';render();});
  handlers.set('template-detail',index=>{const template=templates[index];if(!template)return;open('模板详情',`<h3>${escape(template[0])}</h3><p class="muted">反馈接龙 · 浏览量 ${template[1]}</p>`,cancel+button('使用模板',`template-use:${index}`,'primary'));});
  handlers.set('template-use',index=>{const id=Number(index);if(!store.history.includes(id))store.history.push(id);localWrite('history',store.history);location.href=link('editor',`type=feedback&template=${id}`);});
  handlers.set('create-type',id=>{
    if(id==='class'){open('班级专用',`<div class="editor-grid"><a class="btn" href="${link('editor','type=homework')}">布置作业</a><a class="btn" href="${link('editor','type=private-score')}">私发成绩</a></div>`);return;}
    status.type=id;status.category=0;status.keyword='';status.templateTab='select';history.replaceState(null,'',link('publish',id==='feedback'?'':`type=${id}`));renderPublish();
  });
  handlers.set('create-mode',id=>{
    const create=(extra='')=>location.href=link('editor',`type=${status.type}${extra}`);
    if(id==='copy'){open('复制历史接龙',store.records.filter(record=>record.kind===status.type&&!record.deleted).map(record=>`<p><a class="text-button" href="${link('editor',`type=${status.type}&copy=${record.id}`)}">${escape(record.title)}</a></p>`).join('')||empty('暂无可复制的接龙'));return;}
    if(id==='ai'){open('AI创建','<label class="row-label">请输入需要收集的内容<textarea class="field" rows="4" required name="description" placeholder="请描述你的接龙需求"></textarea></label>',cancel+submit('生成'),()=>toast('本地原型未连接 AI 服务'));return;}
    if(status.type==='clockin'){open('选择打卡频率','<div class="options">'+['每天打卡','每周打卡','每月打卡','自定义'].map((label,index)=>`<label><input type="radio" value="${index}" name="frequency" ${index===0?'checked':''}>${label}</label>`).join('')+'</div>',cancel+submit('开始创建'),data=>create(`&frequency=${data.get('frequency')}`));return;}
    if(status.type==='vote'){open('选择投票类型',`<div class="editor-grid"><a class="btn" href="${link('editor','type=vote&kind=simple')}">简易投票</a><a class="btn" href="${link('editor','type=vote&kind=selection')}">评选活动</a></div>`);return;}
    create();
  });

  const draftId=params.get('draft');
  const queryRecord=store.records.find(record=>record.id===draftId&&record.type==='信息查询'&&!record.deleted);
  const query=Object.assign({step:1,title:'',name:'',sheets:[],sheet:0,header:0,renames:{},lookup:[],editable:[],mobile:false,mobileColumn:0,confirm:'0',error:'',id:queryRecord?.id},queryRecord?.values || {});
  const stepNames=['上传表格','确认上传内容','设置查询、修改信息'];
  function steps(value) {return `<ol class="steps" aria-label="信息查询发布步骤">${stepNames.map((name,index)=>`${index?`<li class="step-line ${index<value?'done':''}" aria-hidden="true"></li>`:''}<li data-number="${index+1}" ${index+1===value?'class="current" aria-current="step"':index+1<value?'class="done"':''}>${name}</li>`).join('')}</ol>`;}
  function queryHeader(stage) {
    return `<header class="topbar ${stage===2?'review-top':'query-top'}"><button type="button" class="plain back" data-action="query-back">${icon('back')} 返回</button>${stage===2?`<span class="muted ellipsis">${escape(query.name)}</span>`:`<div class="actions">${stage===3?button('预览','query-preview'):''}${button(`${icon('save')} 保存草稿`,'query-save')}${stage===3?button('发布','query-publish','primary'):''}</div>`}</header>`;
  }
  const sheetRows=()=>query.sheets[query.sheet]?.rows || [];
  const payloadRows=()=>sheetRows().slice(query.header+1).filter(row=>row.some(cell=>String(cell??'').trim()));
  function columns() {
    const rows=sheetRows();
    const header=rows[query.header]||[];
    return Array.from({length:header.length},(_,index)=>({index,name:query.renames[index]||String(header[index]??'').trim()})).filter(item=>item.name);
  }
  function fileInput() {return '<input type="file" aria-label="选择文件" id="query-file" data-change="query-file" accept=".xlsx,.xls" hidden>';}
  function renderQuery() {
    if(query.step===2) {
      const fields=columns();
      app.innerHTML=`${queryHeader(2)}${steps(2)}<main class="review-body"><div class="actions" style="justify-content:space-between; flex-wrap:wrap"><div class="actions"><label>选择工作表 <select class="field" data-change="query-sheet">${query.sheets.map((sheet,index)=>`<option value="${index}" ${index===query.sheet?'selected':''}>${escape(sheet.name)}</option>`).join('')}</select></label><label>表头行 <select class="field" data-change="query-header" aria-label="表头行">${sheetRows().slice(0,Math.max(1,Math.min(sheetRows().length-1,50))).map((_,index)=>`<option value="${index}" ${index===query.header?'selected':''}>${index+1}</option>`).join('')}</select></label></div><span class="muted">共 ${payloadRows().length} 条数据</span></div><div style="overflow:auto"><table class="data"><thead><tr><th>操作</th>${fields.map(field=>`<th><button type="button" class="plain" aria-label="修改第 ${field.index+1} 列名称" data-action="query-rename:${field.index}">${escape(field.name)} <span class="record-link">${icon('edit')}</span></button></th>`).join('')}</tr></thead><tbody>${payloadRows().slice(0,50).map((row,index)=>`<tr><td><button type="button" class="text-button" data-action="query-row:${index}">预览</button></td>${fields.map(field=>`<td>${escape(row[field.index])}</td>`).join('')}</tr>`).join('')}</tbody></table>${payloadRows().length?'':empty('暂无数据')}</div><div class="review-footer">${button('重新上传','query-file')}${fields.length?button('下一步','query-next','primary'):'<button type="button" class="btn primary" disabled>下一步</button>'}</div>${fileInput()}</main>`;
      return;
    }
    if(query.step===3) {
      const names=list=>columns().filter(item=>list.includes(item.index)).map(item=>item.name).join('、');
      app.innerHTML=`${queryHeader(3)}<main class="query-paper">${steps(3)}<div class="query-settings"><section><label for="query-title"><b>信息查询标题</b></label><textarea rows="2" maxlength="100" id="query-title" class="field" placeholder="请输入信息查询标题">${escape(query.title)}</textarea></section><section><div class="settings-line"><div><h3>数据管理</h3><span class="muted">${escape(query.name)} · ${payloadRows().length} 条数据</span></div>${button('查看数据','query-review')}</div></section><section><div class="settings-line"><div><h3>查询条件</h3><span class="muted">例如：想通过姓名查询，就勾选姓名，可多选</span></div>${button('设置查询条件','query-lookup')}</div><p class="muted">${escape(names(query.lookup))||'请选择查询条件'}</p></section><section><div class="settings-line"><div><h3>验证手机号</h3><span class="muted">可以发送微信验证或手机验证码，表格内必须有手机号列</span></div><input type="checkbox" aria-label="验证手机号" data-change="query-mobile" ${query.mobile?'checked':''}></div>${query.mobile?`<label>手机号列 <select class="field" data-change="query-mobile-column">${columns().map(item=>`<option value="${item.index}" ${query.mobileColumn===item.index?'selected':''}>${escape(item.name)}</option>`).join('')}</select></label>`:''}</section><section><button type="button" class="plain settings-line" data-action="query-editable"><b>允许修改信息</b><span class="muted">${escape(names(query.editable)||'不允许')} ›</span></button><label class="settings-line"><b>签收方式</b><select class="field" style="width:176px;margin:0" data-change="query-confirm">${[['0','不启用'],['1','点击确认按钮'],['2','手写签名确认']].map(([value,label])=>`<option value="${value}" ${query.confirm===value?'selected':''}>${label}</option>`).join('')}</select></label></section></div></main>`;
      return;
    }
    app.innerHTML=`${queryHeader(1)}<main class="query-paper">${steps(1)}<div class="query-content"><button type="button" class="upload" data-action="query-file"><span class="upload-icon">${icon('upload')}</span><strong>上传 Excel 文件</strong><span>支持 .xls、.xlsx；文件限制与内容校验由后端处理</span></button>${query.error?`<p role="alert" style="color:#c9391f">${escape(query.error)}</p>`:''}<section><h2>使用教程</h2><ol class="tutorial"><li><b>1</b>上传成绩表、分班表、证照表、工资条或发货单</li><li><b>2</b>设置姓名、学号等查询条件，支持组合查询</li></ol></section><section aria-labelledby="scenes-title"><h2 id="scenes-title">场景示例</h2><div class="scenes">${scenes.map(([name,desc],index)=>`<button type="button" class="scene" data-action="query-scene:${index}"><span><b>${index+1}</b>${name}</span><p>${desc}</p></button>`).join('')}</div></section>${fileInput()}</div></main>`;
  }
  function valuesTable(pairs) {return `<table class="preview-value"><tbody>${pairs.map(([name,value])=>`<tr><td>${escape(name)}</td><td>${escape(value)}</td></tr>`).join('')}</tbody></table>`;}
  function presentation(title, names, sample, pairs, theme=title) {
    const copy=`<div class="scene-fields"><p><b>请输入查询条件</b></p>${names.map((name,index)=>`<label>${escape(name)}<input class="field" required name="condition-${index}" placeholder="请输入${escape(name)}"></label>`).join('')}<button type="submit" class="btn primary">查询</button><p class="scene-hint">填入查询示例数据，查看结果，<button type="button" class="text-button" data-fill>一键填入</button></p></div>`;
    open(title,copy,'',data=>{
      if(!names.every((_,index)=>String(data.get(`condition-${index}`)||'').trim()===String(sample[index]??'').trim())){toast('未查到相关信息，请核对查询条件');return;}
      open(title,`<h3>查询结果</h3><p class="muted">${escape(theme)}</p>${valuesTable(pairs)}`,button('返回查询','close'));
      modal.querySelector('.modal-foot button').addEventListener('click',event=>{event.stopPropagation();presentation(title,names,sample,pairs,theme);});
    });
    modal.querySelector('[data-fill]').addEventListener('click',()=>sample.forEach((value,index)=>{modal.querySelector(`[name="condition-${index}"]`).value=value;}));
  }
  async function readFile(file) {
    if(!file)return;
    function fail(message){query.error=message;if(query.step===1)renderQuery();else toast(message);}
    if(!/\.xlsx?$/i.test(file.name)){fail('请选择 .xls 或 .xlsx 文件');return;}
    if(!window.XLSX){fail('表格组件未加载，请刷新后重试');return;}
    try {
      const workbook=window.XLSX.read(await file.arrayBuffer(),{type:'array'});
      const sheets=workbook.SheetNames.map(name=>({name,rows:window.XLSX.utils.sheet_to_json(workbook.Sheets[name],{header:1,raw:false,defval:'',blankrows:true})}));
      if(!sheets.some(sheet=>sheet.rows.some(row=>row.some(cell=>String(cell).trim())))){fail('表格中没有数据');return;}
      const active=sheets.findIndex(sheet=>sheet.rows.some(row=>row.some(cell=>String(cell).trim())));
      Object.assign(query,{sheets,sheet:active,header:Math.max(sheets[active].rows.findIndex(row=>row.some(cell=>String(cell).trim())),0),name:file.name,renames:{},lookup:[],editable:[],mobile:false,mobileColumn:0,step:2,error:''});
      renderQuery();
    } catch {fail('读取表格失败，请检查文件格式后重新上传');}
  }
  function storeQuery(state) {
    const values={step:query.step,title:query.title,name:query.name,sheets:query.sheets,sheet:query.sheet,header:query.header,renames:query.renames,lookup:query.lookup,editable:query.editable,mobile:query.mobile,mobileColumn:query.mobileColumn,confirm:query.confirm};
    const id=storeRecord({title:query.title.trim()||'信息查询草稿',type:'信息查询',kind:'query',state,values},query.id);
    if(!id){toast('保存失败，表格可能超出本地存储空间');return false;}
    query.id=id;history.replaceState(null,'',link('query',`draft=${encodeURIComponent(id)}`));return true;
  }
  function queryOptions(editing) {
    const lookup=editing?query.editable:query.lookup;
    const disabled=editing?query.lookup:[];
    open(editing?'允许修改信息':'设置查询条件',`<p>${editing?'请选择允许参与者修改的信息；已作为查询条件的列不能同时允许修改。':'请选择允许查询的信息'}</p><div class="options">${columns().map(field=>`<label><input type="checkbox" name="fields" value="${field.index}" ${lookup.includes(field.index)?'checked':''} ${disabled.includes(field.index)?'disabled':''}>${escape(field.name)}</label>`).join('')}</div>${!editing?`${button('更换表头','query-review')}<p class="muted" style="margin-top:12px">仅设置一项查询条件，容易查到多条数据。</p>`:''}`,cancel+submit(),data=>{
      const selected=data.getAll('fields').map(Number);
      if(!editing&&!selected.length){toast('请设置查询条件');return;}
      if(!editing&&selected.length===columns().length){toast('不能把全部字段都作为查询条件');return;}
      if(editing)query.editable=selected;
      else {query.lookup=selected;query.editable=query.editable.filter(index=>!selected.includes(index));}
      modal.close();renderQuery();
    });
  }
  handlers.set('query-file',()=>document.getElementById('query-file').click());
  handlers.set('query-back',()=>{if(query.step===1)location.href=link('publish');else {query.step=query.step===3?2:1;renderQuery();}});
  handlers.set('query-next',()=>{if(!columns().length)return;query.step=3;query.title||=query.name.replace(/\.xlsx?$/i,'');renderQuery();});
  handlers.set('query-review',()=>{if(modal.open)modal.close();query.step=2;renderQuery();});
  handlers.set('query-save',()=>{if(storeQuery('草稿'))toast('草稿已保存');});
  handlers.set('query-scene',index=>{const [name,,theme,fields,sample,result]=scenes[index];presentation(name,fields,sample,[...fields.map((field,fieldIndex)=>[field,sample[fieldIndex]]),...result],theme);});
  handlers.set('query-row',index=>{const row=payloadRows()[index];open('查询页示例',valuesTable(columns().map(field=>[field.name,row[field.index]])));});
  handlers.set('query-rename',index=>{
    const field=columns().find(item=>item.index===Number(index));
    open('修改列名称',`<label class="row-label">列名称<input class="field" name="name" required placeholder="请输入列名称" value="${escape(field.name)}"></label>`,cancel+submit(),data=>{const name=data.get('name').trim();if(!name)return;if(columns().some(item=>item.index!==field.index&&item.name===name)){toast('列名称不能重复');return;}query.renames[field.index]=name;modal.close();renderQuery();});
  });
  handlers.set('query-lookup',()=>queryOptions(false));
  handlers.set('query-editable',()=>queryOptions(true));
  handlers.set('query-preview',()=>{
    if(!query.lookup.length){toast('请设置查询条件');return;}
    const row=payloadRows()[0]||[];
    const fields=columns().filter(field=>query.lookup.includes(field.index));
    presentation(query.title||'信息查询',fields.map(field=>field.name),fields.map(field=>row[field.index]||''),columns().map(field=>[field.name,row[field.index]]));
  });
  handlers.set('query-publish',()=>{
    if(!query.title.trim()){toast('请填写信息查询标题');return;}
    if(!query.lookup.length){toast('请设置查询条件');return;}
    if(query.mobile && !columns().some(field=>field.index===query.mobileColumn)){toast('请选择手机号列');return;}
    confirmAction('发布','确定发布该信息查询？',()=>{if(storeQuery('进行中'))location.href=link('dashboard');});
  });

  const extraTitles={homework:'布置作业','private-score':'私发成绩'};
  const editorType=types.find(item=>item[0]===params.get('type'))?.[0]||(Object.hasOwn(extraTitles,params.get('type'))?params.get('type'):'feedback');
  const oldEditor=store.records.find(record=>record.id===(params.get('draft')||params.get('copy'))&&record.kind===editorType&&!record.deleted);
  const templateIndex=params.has('template')?Number(params.get('template')):-1;
  const editor={id:params.has('draft')?oldEditor?.id:undefined,title:oldEditor?.title||templates[templateIndex]?.[0]||'',description:oldEditor?.values?.description||'',fields:oldEditor?.values?.fields||[],end:oldEditor?.values?.end||''};
  function renderEditor() {
    const name=types.find(item=>item[0]===editorType)?.[1]||extraTitles[editorType];
    if(editorType!=='feedback') {
      app.innerHTML=`<header class="topbar query-top"><a class="back" href="${link('publish')}">${icon('back')} 返回</a></header><main class="query-paper"><div class="query-content"><h2>${escape(name)}</h2><p class="muted">本原型尚未复刻该编辑页。</p></div></main>`;
      return;
    }
    app.innerHTML=`<header class="topbar query-top"><a class="back" href="${link('publish')}">${icon('back')} 返回</a><div class="actions">${button('预览','editor-preview')}${button(`${icon('save')} 保存草稿`,'editor-save')}${button('发布','editor-publish','primary')}</div></header><main class="query-paper"><div class="query-settings"><section class="editor-grid"><h2>${escape(name)}</h2><label>接龙标题<input class="field" id="editor-title" maxlength="100" placeholder="请输入接龙标题" value="${escape(editor.title)}"></label><label>接龙说明<textarea class="field" id="editor-description" rows="3" placeholder="请输入活动说明">${escape(editor.description)}</textarea></label></section><section><div class="settings-line"><h3>填写内容</h3>${button('＋ 添加填写项','editor-add')}</div>${editor.fields.map((field,index)=>`<div class="settings-line"><span>${escape(field.title)} <small class="muted">${escape(field.kind)}</small></span><button type="button" class="plain muted" data-action="editor-remove:${index}">移除</button></div>`).join('')}</section><section><label>截止时间 <input type="datetime-local" class="field" data-change="editor-end" value="${escape(editor.end)}"></label></section></div></main>`;
  }
  function saveEditor(state) {
    const id=storeRecord({title:editor.title.trim()||'未命名接龙',kind:'feedback',type:'接龙',state,values:{description:editor.description,fields:editor.fields,end:editor.end}},editor.id);
    if(!id){toast('保存失败');return false;}
    editor.id=id;history.replaceState(null,'',link('editor',`type=feedback&draft=${encodeURIComponent(id)}`));return true;
  }
  handlers.set('editor-add',()=>open('添加填写项','<div class="editor-grid"><label>填写项名称<input required class="field" name="title"></label><label>填写类型<select class="field" name="kind"><option>文本</option><option>姓名</option><option>手机号</option><option>数字</option><option>图片</option><option>文件</option><option>单选</option><option>多选</option></select></label></div>',cancel+submit('添加'),data=>{const title=data.get('title').trim();if(!title)return;editor.fields.push({title,kind:data.get('kind')});modal.close();renderEditor();}));
  handlers.set('editor-remove',index=>{editor.fields.splice(Number(index),1);renderEditor();});
  handlers.set('editor-save',()=>{if(saveEditor('草稿'))toast('草稿已保存');});
  handlers.set('editor-preview',()=>open(editor.title||'接龙预览',`<p>${escape(editor.description)}</p>${editor.fields.map(field=>`<p style="margin-top:10px">${escape(field.title)}</p>`).join('')}`));
  handlers.set('editor-publish',()=>{if(!editor.title.trim()){toast('请输入接龙标题');return;}confirmAction('发布','确定发布该接龙？',()=>{if(saveEditor('进行中'))location.href=link('dashboard');});});

  const renderers={dashboard:renderDashboard,publish:renderPublish,classes:renderClasses,templates:renderTemplates,trash:renderTrash,query:renderQuery,editor:renderEditor};
  function render(){(renderers[page]||renderDashboard)();}
  document.addEventListener('click',event=>{
    const target=event.target.closest('[data-action]');
    if(!event.target.closest('.menu-root'))document.querySelectorAll('[data-menu]').forEach(item=>item.hidden=true);
    if(!event.target.closest('.wm-pick'))closeWagePicks();
    if(!target||target.disabled)return;
    const [name,...parts]=target.dataset.action.split(':');
    handlers.get(name)?.(parts.join(':'),target);
    if(target.closest('.menu'))document.querySelectorAll('[data-menu]').forEach(item=>item.hidden=true);
  });
  document.addEventListener('input',event=>{
    if(event.target.id==='wage-search'){status.wageKeyword=event.target.value;wageView.page=1;wageFilterRows();}
    if(event.target.id==='wage-verify-search'){status.wageVerifySearch=event.target.value;status.wagePubPage=1;wageRefreshVerifyPage();}
    if(event.target.id==='wage-match-search'){
      const keyword=event.target.value.trim().toLowerCase();
      let shown=0;
      document.querySelectorAll('[data-match-row]').forEach(row=>{const visible=!keyword||row.dataset.matchRow.toLowerCase().includes(keyword);row.hidden=!visible;if(visible)shown+=1;});
      const empty=document.querySelector('[data-match-empty]');
      if(empty)empty.hidden=shown>0;
    }
    if(event.target.id==='wage-send-search'){
      status.wageSendSearch=event.target.value;
      status.wageSendPage=1;
      const focused=document.activeElement===event.target;
      const pos=event.target.selectionStart;
      renderClasses();
      // 重渲染会丢焦点，这里把光标放回搜索框，保证连续输入
      if(focused){
        const next=document.querySelector('#wage-send-search');
        if(next){next.focus();try{next.setSelectionRange(pos,pos);}catch(error){}}
      }
    }
    if(event.target.id==='query-title')query.title=event.target.value;
    if(event.target.id==='editor-title')editor.title=event.target.value;
    if(event.target.id==='editor-description')editor.description=event.target.value;
  });
  document.addEventListener('submit',event=>{
    if(event.target.dataset.form==='template-search') {event.preventDefault();status.keyword=String(new FormData(event.target).get('keyword')||'').trim();render();}
  });
  document.addEventListener('change',event=>{
    const field=event.target;
    if(field.id==='wage-file-input'){
      const picked=field.files?.[0];
      status.wagePubFile=picked?picked.name:'2026年12月工资表.xlsx';
      status.wagePubSource='';
      wageMatchState.publish=false;
      renderClasses();
      return;
    }
    switch(field.dataset.change){
      case 'wage-verify-filter': status.wageVerifyFilter=field.value;status.wagePubPage=1;wageRefreshVerifyPage();break;
      case 'wage-verify-size': status.wageVerifySize=Number(field.value);status.wagePubPage=1;wageRefreshVerifyPage();break;
      case 'wage-send-size': status.wageSendSize=Number(field.value);status.wageSendPage=1;renderClasses();break;
      case 'wage-filter': wageView[field.dataset.filter]=field.value;wageView.page=1;status.wageFilter='custom';document.querySelectorAll('.wage-stat').forEach(item=>{item.classList.remove('active');item.setAttribute('aria-pressed','false');});wageFilterRows();break;
      case 'wage-size': wageView.size=Number(field.value);wageView.page=1;wageFilterRows();break;
      case 'page-size': status.size=Number(field.value);render();break;
      case 'class-size': status.classSize=Number(field.value);status.classPage=1;renderClasses();break;
      case 'query-file': readFile(field.files?.[0]);field.value='';break;
      case 'query-sheet': query.sheet=Number(field.value);query.header=0;query.renames={};query.lookup=[];query.editable=[];renderQuery();break;
      case 'query-header': query.header=Number(field.value);query.renames={};query.lookup=[];query.editable=[];renderQuery();break;
      case 'query-mobile': query.mobile=field.checked;if(query.mobile)query.mobileColumn=columns().find(item=>/手机号|手机号码|联系电话/.test(item.name))?.index??columns()[0]?.index;renderQuery();break;
      case 'query-mobile-column': query.mobileColumn=Number(field.value);break;
      case 'query-confirm': query.confirm=field.value;break;
      case 'wage-cell': {
        const row=wageDraft.rows[Number(field.dataset.row)];
        if(!row)break;
        const meta=wageDraftFields.find(item=>item[0]===field.dataset.field)||[];
        const type=meta[2]||'money';
        const raw=Number(String(field.value).replace(/[^\d.-]/g,''))||0;
        const value=type==='int'?Math.max(0,Math.round(raw)):Math.max(0,Math.round(raw*100)/100);
        row[field.dataset.field]=value;
        field.value=wageDraftText(value,type);
        const netCell=document.querySelector('[data-net="'+field.dataset.row+'"]');
        if(netCell)netCell.textContent='¥'+wageDraftText(wageDraftGross(row),'money');
        const totalCell=document.querySelector('[data-v-total]');
        if(totalCell)totalCell.textContent='¥'+wageDraftText(wageDraftSum(wageDraft.rows),'money');
        break;
      }
      case 'wage-title': wageDraft.title=field.value;break;
      case 'wage-month': wageDraft.month=field.value;break;
      case 'editor-end': editor.end=field.value;break;
    }
  });
  // ===== 新手引导 Tour：打开页面自动浮现，浅遮罩 + 镂空高亮 + 指向气泡 =====
  // 引导演示「发布 → 选工资条」：面板以非模态方式打开，避免 dialog 的 top layer 盖住引导层
  function closeTourModal() {
    const m = document.getElementById('modal');
    if (!m) return;
    if (m.open) m.close();
    m.classList.remove('tour-open');
    m.className = 'modal';
  }
  function openTourPublishPicker() {
    const m = document.getElementById('modal');
    if (!m) return;
    // 复用发布类型面板的渲染：只取群组可用的类型（含工资条）
    const grid = publishApps.map(([id,label,glyph,color])=>`<button type="button" class="pub-app${id==='wage'?' tour-pick':''}" data-action="pub-app:${id}"><span class="pub-app-ico" style="color:${color}">${icon(glyph)}</span><span>${label}</span></button>`).join('');
    m.className = 'modal picker-modal tour-open';
    m.innerHTML = `<form id="modal-form"><header class="modal-head"><h2 id="modal-title">选择发布类型</h2><button type="button" aria-label="关闭" class="plain" data-close>${icon('close')}</button></header><div class="modal-body"><div class="picker-head"><b>接龙应用</b><button type="button" class="picker-manage" data-action="pub-manage">管理</button></div><div class="picker-grid">${grid}</div></div></form>`;
    m.setAttribute('open','');
    m.querySelector('[data-close]').addEventListener('click', closeTourModal);
  }
  function openTourGroupSettings(mode) {
    const m = document.getElementById('modal');
    if (!m) return;
    // 复用真实群设置页渲染，再转成非模态，让引导层能盖在上面高亮
    renderGroupSettings();
    if (m.open) m.close();                  // 退出浏览器 top layer
    m.classList.add('tour-open');
    m.setAttribute('open','');              // 非模态重新打开
    const closeBtn = m.querySelector('[data-close]');
    if (closeBtn) closeBtn.onclick = closeTourModal;
    // 自动展开「功能管理」，并把工资条开关打开
    const fnList = m.querySelector('.gs-fn-list');
    const fnBtn = m.querySelector('[data-action="gs-fn-toggle"]');
    if (fnList) fnList.removeAttribute('hidden');
    if (fnBtn) { fnBtn.innerHTML = '收起 '+icon('chevron'); fnBtn.classList.remove('is-folded'); }
    const wage = m.querySelector('[data-feature="wage"]');
    if (wage) {
      wage.setAttribute('aria-checked','true');
      wage.classList.remove('off');
      const box = wage.parentElement.querySelector('input[type="checkbox"]');
      if (box) box.checked = true;
    }
    const module = m.querySelector('.gs-module');
    const body = m.querySelector('.modal-body');
    if (mode === 'switch') {
      // 开关步骤：开关打开、配置区出现，滚动到工资条开关那一行
      if (module) module.hidden = false;
      if (wage && body) {
        const wr = wage.getBoundingClientRect(), br = body.getBoundingClientRect();
        body.scrollTop += (wr.top - br.top) - br.height / 2 + wr.height / 2;
      }
    } else {
      // 负责人步骤：滚动到底部的配置区
      if (module) module.hidden = false;
      if (body) body.scrollTop = body.scrollHeight;
    }
  }
  const tourSteps = [
    {
      target: '.class-kind-tabs',
      place: 'bottom',
      reset: () => { status.wageOpen=''; status.wageSelf=''; status.wagePublish=''; wageMatchState.open=false; status.classType='group'; status.classIndex=0; status.classContent={tab:0,type:'全部',state:'全部',update:'',create:''}; },
      title: '默认进入「群组」',
      desc: '工资条不作为独立模块，是群组里的一个小工具，位置和「接龙」「打卡」「签到」一样。'
    },
    {
      target: '[data-feature="wage"], .gs-module',
      place: 'left',
      reset: () => {
        status.wageOpen=''; status.wageSelf=''; status.wagePublish=''; wageMatchState.open=false;
        status.classType='group'; status.classIndex=0;
        render();
        openTourGroupSettings('module');
      },
      title: '打开「工资条」并指定负责人',
      desc: '先在「群组管理 → 功能管理」打开工资条开关，再指定负责人。工资条权限只发给被点名的人，不跟群角色走；负责人可以多人，由群主任命，默认是群主本人。'
    },
    {
      target: '.class-publish',
      place: 'bottom',
      reset: () => { status.wageOpen=''; status.wageSelf=''; status.wagePublish=''; wageMatchState.open=false; closeTourModal(); },
      title: '从这里发布工资条',
      desc: '点「发布」，在弹出的面板里选「工资条」。'
    },
    {
      target: '.pub-app[data-action="pub-app:wage"]',
      place: 'right',
      reset: () => {
        status.wageOpen=''; status.wageSelf=''; status.wagePublish=''; wageMatchState.open=false;
        status.classType='group'; status.classIndex=0;
        render();
        openTourPublishPicker();
      },
      title: '选「工资条」开始发放',
      desc: '上传工资表，系统按群成员的「群内昵称」配对表里的姓名，员工只能看自己的那一条。'
    },
    {
      target: '.pub-state',
      place: 'bottom',
      fit: 'below',
      compact: true,
      reset: () => {
        status.classType='group'; status.classIndex=0;
        status.wageOpen=''; status.wageSelf=''; wageMatchState.open=false;
        status.wagePublish='upload'; status.wagePubFile=''; status.wagePubSource=''; status.wagePubStep=1;
        status.wageVerifyFilter='all'; status.wageVerifySearch=''; wageDraft.ready=false;
        wageMatchState.publish=false;
      },
      title: '发布第 1 步 · 标题、月份与数据来源',
      desc: '输入标题、选择工资月份；数据来源可沿用上月工资条，或上传 Excel / WPS 表格——系统读取第一个工作表，自动识别表头行。'
    },
    {
      target: '.pub-verify',
      place: 'top',
      fit: 'above',
      compact: true,
      reset: () => {
        status.wagePublish='upload'; status.wagePubSource='wage-source-mock-10'; status.wagePubFile='';
        status.wagePubStep=2; status.wagePubPage=1; wageDraft.ready=false;
      },
      title: '发布第 2 步 · 核对工资条',
      desc: '上传后系统把解析结果以行的形式预览，每行为一个员工的工资条，pc 上可直接在表格里修改。重名或姓名不存在的，导入后会提示处理。'
    },
    {
      target: '.wm-page',
      place: 'bottom',
      fit: 'bottom',
      compact: true,
      reset: () => {
        status.classType='group'; status.classIndex=0;
        status.wageOpen=''; status.wageSelf='';
        status.wagePublish='upload'; status.wagePubSource='wage-source-mock-10'; status.wagePubFile='';
        status.wagePubStep=2; status.wagePubPage=1; wageDraft.ready=false;
        wageMatchState.open=true; wageMatchState.choices=['',''];
      },
      title: '异常数据 · 前往处理',
      desc: '重名或对不上的，在这里手动配对工资条，或通过 id 配对；所有未匹配数据都可以在这里选择群成员。选好一条就能保存，没选的留着下次处理。'
    },
    {
      target: '.send-table, .v-actions',
      place: 'top',
      fit: 'bottom',
      compact: true,
      reset: () => {
        status.wagePublish='upload'; status.wagePubSource='wage-source-mock-10'; status.wagePubFile='';
        status.wagePubStep=3; status.wagePubPage=1; wageDraft.ready=false;
        wageMatchState.open=false;
      },
      title: '发布第 3 步 · 发放工资条',
      desc: '核对清单后发放。每人仅收到一条属于自己的工资条，内容独立。'
    },
    {
      target: '.class-relay[data-action="class-relay:g1-1"]',
      place: 'bottom',
      reset: () => { status.wageOpen=''; status.wageSelf=''; status.wagePublish=''; wageMatchState.open=false; status.classType='group'; status.classIndex=0; status.classContent={tab:0,type:'全部',state:'全部',update:'',create:''}; },
      title: '负责人端 · 工资条详情',
      desc: '点工资条卡片的「…」→「查看数据」，可查看这份工资条的发放数据。'
    },
    {
      target: '.wx-stat-row',
      place: 'bottom',
      reset: () => { status.wageOpen='g1-1'; status.wageSelf=''; status.wageFilter='all'; wageView.page=1; },
      title: '发放状态',
      desc: '负责人能看到工资条阅读状态，员工点开工资条，状态更换为已读。四格按状态汇总人数，点一下即可筛选明细；被撤回的算在「未发送」里。'
    },
    {
      target: '@wangfang-rows',
      place: 'left',
      reset: () => { status.wageOpen='g1-1'; status.wageSelf=''; status.wageFilter='all'; wageView.page=1; },
      title: '单条撤回 · 重新发送',
      desc: '可以单条撤回。撤回后这一行标成「已撤回」，点「重新发送」即恢复发放，不会另起一条记录。'
    },
    {
      target: '.wx-batch-status',
      place: 'bottom',
      reset: () => { status.wageOpen='g1-4'; status.wageSelf=''; status.wageFilter='all'; wageView.page=1; },
      title: '整份撤回 · 状态标签',
      desc: '发布 24 小时内可以整份撤回，成员端全部看不到；工资数据仍保留，点「全部重新发送」即回到正常发放。'
    },
    {
      target: '.self-form',
      place: 'left',
      reset: () => { status.wageOpen=''; status.wageSelf='g1-6'; status.wagePublish=''; wageMatchState.open=false; },
      title: '员工只看自己的工资条',
      desc: '员工只能查看发给自己的那一条；每人仅收到一条属于自己的工资条，内容独立。'
    }
  ];
  let tourIndex = 0;
  let tourRoot = null;
  function tourEnsureRoot() {
    if (tourRoot) return tourRoot;
    tourRoot = document.createElement('div');
    tourRoot.className = 'tour-root';
    tourRoot.hidden = true;
    tourRoot.innerHTML = '<svg class="tour-veil" aria-hidden="true"><defs><mask id="tour-mask"><rect x="0" y="0" width="100%" height="100%" fill="#fff"/><rect data-tour-hole x="0" y="0" width="0" height="0" rx="12" fill="#000"/></mask></defs><rect x="0" y="0" width="100%" height="100%" fill="rgba(15,23,42,.44)" mask="url(#tour-mask)"/></svg>'
      + '<div class="tour-ring" data-tour-ring></div>'
      + '<div class="tour-bubble" role="dialog" aria-modal="true" aria-labelledby="tour-title">'
      + '<div class="tour-bhead"><span class="tour-count"></span><button type="button" class="tour-skip">跳过</button></div>'
      + '<h3 class="tour-title" id="tour-title"></h3><p class="tour-desc"></p>'
      + '<div class="tour-foot"><div class="tour-dots"></div><div class="tour-nav"><button type="button" class="tour-prev">上一步</button><button type="button" class="tour-next">下一步</button></div></div>'
      + '</div>';
    document.body.append(tourRoot);
    tourRoot.addEventListener('click', event => {
      if (event.target.closest('.tour-next')) tourGo(tourIndex + 1);
      else if (event.target.closest('.tour-prev')) tourGo(tourIndex - 1);
      else if (event.target.closest('.tour-skip')) tourClose();
      else if (event.target.closest('.tour-veil')) { /* 点击遮罩不关闭，避免误触打断演示 */ }
    });
    document.addEventListener('keydown', event => {
      if (tourRoot.hidden) return;
      if (event.key === 'Escape') { tourClose(); }
      else if (event.key === 'ArrowRight') { tourGo(tourIndex + 1); }
      else if (event.key === 'ArrowLeft') { tourGo(tourIndex - 1); }
    });
    const replay = document.createElement('button');
    replay.type = 'button';
    replay.className = 'tour-replay';
    replay.hidden = true;
    replay.innerHTML = icon('help') + ' 新手引导';
    replay.addEventListener('click', () => tourOpen());
    document.body.append(replay);
    tourRoot._replay = replay;
    return tourRoot;
  }
  function tourLayout() {
    const root = tourRoot;
    if (!root || root.hidden) return;
    const step = tourSteps[tourIndex];
    const targets = step.target === '@wangfang-rows'
      ? [...document.querySelectorAll('.wage-list tbody tr')].filter(tr => tr.textContent.includes('王芳'))
      : [...document.querySelectorAll(step.target)];
    const target = targets[0] || null;
    const bubble = root.querySelector('.tour-bubble');
    const ring = root.querySelector('[data-tour-ring]');
    const hole = root.querySelector('[data-tour-hole]');
    // 先刷新气泡文案，避免大块高亮预滚动时文案滞后一帧
    bubble.className = 'tour-bubble' + (step.compact?' is-compact':'') + ' at-' + step.place;
    bubble.querySelector('.tour-count').textContent = `第 ${tourIndex + 1} / ${tourSteps.length} 步`;
    bubble.querySelector('.tour-title').textContent = step.title;
    bubble.querySelector('.tour-desc').textContent = step.desc;
    bubble.querySelector('.tour-prev').hidden = tourIndex === 0;
    bubble.querySelector('.tour-next').textContent = tourIndex === tourSteps.length - 1 ? '开始体验' : '下一步';
    const dots = bubble.querySelector('.tour-dots');
    dots.innerHTML = tourSteps.map((_, i) => `<span class="tour-dot${i===tourIndex?' active':''}"></span>`).join('');
    let box = null;
    if (targets.length) {
      const rects = targets.map(el => el.getBoundingClientRect());
      box = {
        left: Math.min(...rects.map(r => r.left)), top: Math.min(...rects.map(r => r.top)),
        right: Math.max(...rects.map(r => r.right)), bottom: Math.max(...rects.map(r => r.bottom))
      };
      box.width = box.right - box.left; box.height = box.bottom - box.top;
    }
    if (!target) { ring.style.display = 'none'; hole.setAttribute('width', '0'); }
    else {
      const rect = box;
      const pad = 6;
      const x = Math.max(0, rect.left - pad), y = Math.max(0, rect.top - pad);
      const w = rect.width + pad * 2, h = rect.height + pad * 2;
      ring.style.display = '';
      Object.assign(ring.style, {left:x+'px', top:y+'px', width:w+'px', height:h+'px'});
      hole.setAttribute('x', x); hole.setAttribute('y', y);
      hole.setAttribute('width', w); hole.setAttribute('height', h);
      // 大块高亮（发布三步整块展示）按 step.fit 预滚动，给气泡让出位置；普通锚点仍居中滚动
      const bubbleH = bubble.offsetHeight || 190, gapY = 20;
      if (step.fit) {
        let want = box.top;
        if (step.fit === 'below') want = Math.min(box.top, window.innerHeight - 24 - gapY - bubbleH - box.height);
        else if (step.fit === 'above') want = Math.max(70 + gapY + bubbleH, box.top);
        else if (step.fit === 'bottom') want = window.innerHeight - 24 - box.height;
        want = Math.max(16, want);
        const delta = box.top - want;
        if (Math.abs(delta) > 6) {
          const before = window.scrollY;
          window.scrollBy(0, delta);
          if (Math.abs(window.scrollY - before) > 1) { requestAnimationFrame(tourLayout); return; }
        }
      } else if (rect.top < 70 || rect.bottom > window.innerHeight - 70) {
        if (rect.height < window.innerHeight * 0.8) {
          target.scrollIntoView({block:'center', behavior:'smooth'});
          setTimeout(tourLayout, 260);
        }
      }
    }
    // 依据目标位置放气泡；上下都放不下时，选「压住高亮更少」的那一侧，优先保住页面顶部的字段
    const bw = step.compact ? 320 : 344, bh = bubble.offsetHeight || 190, gap = 20;
    let left = 0, top = 0;
    if (target && box) {
      const r = box;
      let place = step.place;
      const maxTop = window.innerHeight - bh - 16;
      const clampTop = v => Math.max(16, Math.min(maxTop, v));
      if (place === 'bottom' || place === 'top') {
        const belowTop = r.bottom + gap, aboveTop = r.top - gap - bh;
        const overlapBelow = Math.max(0, r.bottom - clampTop(belowTop));
        const overlapAbove = Math.max(0, clampTop(aboveTop) + bh - r.top);
        if (place === 'bottom' && overlapBelow > 4 && overlapAbove < overlapBelow - 4) place = 'top';
        if (place === 'top' && overlapAbove > 4 && overlapBelow < overlapAbove - 4) place = 'bottom';
      }
      if (place === 'right' && r.right + gap + bw > window.innerWidth - 16) place = 'left';
      if (place === 'left' && r.left - gap - bw < 16) place = 'right';
      bubble.className = 'tour-bubble' + (step.compact?' is-compact':'') + ' at-' + place;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (place === 'bottom') { left = cx - bw/2; top = r.bottom + gap; bubble.style.setProperty('--arrow-x', Math.max(18, Math.min(bw-18, bw/2))+'px'); }
      else if (place === 'top') { left = cx - bw/2; top = r.top - gap - bh; bubble.style.setProperty('--arrow-x', bw/2+'px'); }
      else if (place === 'right') { left = r.right + gap; top = cy - bh/2; bubble.style.setProperty('--arrow-y', bh/2+'px'); }
      else { left = r.left - gap - bw; top = cy - bh/2; bubble.style.setProperty('--arrow-y', bh/2+'px'); }
    } else {
      left = (window.innerWidth - bw) / 2;
      top = (window.innerHeight - bh) / 2;
    }
    bubble.style.left = Math.max(16, Math.min(window.innerWidth - bw - 16, left)) + 'px';
    bubble.style.top = Math.max(16, Math.min(window.innerHeight - bh - 16, top)) + 'px';
  }
  function tourGo(index) {
    if (index < 0 || index >= tourSteps.length) { tourClose(); return; }
    // 离开「选工资条」那一步时先收起演示面板；该步自己的 reset 会重新打开
    closeTourModal();
    tourIndex = index;
    const step = tourSteps[index];
    step.reset?.();
    render();
    tourLayout();
  }
  function tourOpen() {
    tourEnsureRoot();
    tourRoot.hidden = false;
    tourRoot._replay.hidden = true;
    tourGo(0);
  }
  function tourClose() {
    closeTourModal();
    if (!tourRoot) return;
    tourRoot.hidden = true;
    tourRoot._replay.hidden = false;
  }
  window.addEventListener('resize', tourLayout);
  window.addEventListener('scroll', tourLayout, true);
  render();
  setTimeout(() => { if (page === 'classes' && location.search.indexOf('tour=0') < 0) tourOpen(); }, 420);
})();
