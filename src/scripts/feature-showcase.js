(function(){
function boot(){
  var FXD={};try{FXD=JSON.parse(document.getElementById('bfs-i18n').textContent)}catch(e){}
  function fxT(t){var k=t.trim();return k&&FXD[k]?t.replace(k,FXD[k]):t}
  function L(s){if(!s)return s;s=s.replace(/aria-label="([^"]*)"/g,function(m,v){return 'aria-label="'+fxT(v)+'"'});return s.replace(/(^|>)([^<>]+)(?=<|$)/g,function(m,a,t){return a+fxT(t)})}
  var P='/assets/showcase/',A='/assets/showcase/',LOGO=P+'logo.webp';
  function ic(d,c){return '<svg'+(c?' class="'+c+'"':'')+' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'}
  var I={
    phone:'<rect x="6.5" y="2.75" width="11" height="18.5" rx="2.25"/><path d="M10.5 18h3"/>',
    cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v.01M17.5 14.5v.01" stroke-width="2"/>',
    bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.25"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    clock:'<circle cx="12" cy="12" r="8.75"/><path d="M12 7.5V12l3 2"/>',
    ticket:'<rect x="3.5" y="6" width="17" height="12" rx="2.25"/><path d="M7 14.5h4"/>',
    qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2M14 19.5h2M18 18v2h2"/>',
    star:'<path d="M12 3.8l2.5 5.2 5.7.6-4.3 3.8 1.3 5.6L12 16.1 6.8 19l1.3-5.6L3.8 9.6l5.7-.6z"/>',
    chart:'<path d="M4 20h16"/><path d="M7 16.5v-4M12 16.5V7.5M17 16.5v-6.5"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cc:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.3 2.3 4.7-5"/>',
    dl:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    img:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l4.5-4.5 3 3 2.5-2.5 4 4"/>'
  };
  var starF='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.8l2.5 5.2 5.7.6-4.3 3.8 1.3 5.6L12 16.1 6.8 19l1.3-5.6L3.8 9.6l5.7-.6z"/></svg>';
  function stars(c){return '<div class="stars '+(c||'')+'">'+starF+starF+starF+starF+starF+'</div>'}
  function sk(w,c,h){return '<i class="sk '+(c||'')+'" style="width:'+w+(h?';height:'+h+'px':'')+'"></i>'}
  function st(c){return '<div class="st '+(c||'')+'"><span>9:41</span><i></i></div>'}
  function nav(t,c,extra){return '<div class="nav '+(c||'')+'"><span class="bk"></span><b>'+t+'</b>'+(extra||'')+'</div>'}
  function photo(src,h,pos,extra){return '<div class="photo" style="height:'+h+'px">'+'<img loading="lazy" decoding="async" src="'+src+'" alt="" style="object-position:'+(pos||'50% 50%')+'">'+(extra||'')+'</div>'}
  function tick(){return ic(I.check)}
  function qr(n,size){
    var s=0x2f6e2ab1,g=[],i,j,m='';
    function r(){s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296}
    for(i=0;i<n;i++){g[i]=[];for(j=0;j<n;j++)g[i][j]=r()<.48}
    function fin(x,y){for(var a=0;a<7;a++)for(var b=0;b<7;b++){g[y+a][x+b]=(a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5))}
      for(var k=-1;k<8;k++){[[x+k,y-1],[x+k,y+7],[x-1,y+k],[x+7,y+k]].forEach(function(p){if(p[0]>=0&&p[1]>=0&&p[0]<n&&p[1]<n)g[p[1]][p[0]]=false})}}
    fin(0,0);fin(n-7,0);fin(0,n-7);
    for(i=0;i<n;i++)for(j=0;j<n;j++)if(g[i][j])m+='M'+j+' '+i+'h1v1h-1z';
    return '<svg class="qr" width="'+size+'" height="'+size+'" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"><path d="'+m+'" fill="#1d1d1f"/></svg>';
  }
  function ph(){return [].slice.call(arguments).map(function(t){return '<span class="ph">'+t+'</span>'}).join(' ')}
  function filler(n){var s='<div class="pn w3 p3">'+st()+'<div class="pad stack">'+sk('40%')+sk('70%')+'</div>';for(var k=0;k<n;k++)s+='<div class="pad" style="padding-top:0"><div class="card" style="padding:10px;display:flex;gap:10px"><div class="gt" style="width:54px;height:54px;flex:none"></div><div class="stack" style="flex:1;padding-top:4px">'+sk('80%')+sk('55%')+sk('35%','b')+'</div></div></div>';return s+'</div>'}

  var D=[];

  D.push({label:L('จองผ่าน LINE OA'),icon:'phone',
   note:[L('จองผ่าน LINE OA'),ph(L('ลูกค้าเปิดหน้าจองจาก LINE OA'),L('ไม่ต้องติดตั้งแอป'))],nt:250,
   say:ph(L('ลูกค้าเลือกวันและเวลาที่ว่างได้เอง'),L('ไม่ต้องแชทถามคิว')),sl:330,
   scene:
   '<div class="pn w1">'+st()+'<div class="nav"><img loading="lazy" decoding="async" class="logo" src="'+A+'restaurant.webp" style="object-fit:cover" alt=""><b>Sunny Table</b><span class="sp">'+sk('22px')+'</span></div>'+
     '<div class="chat"><div class="bub" style="width:150px"><div class="stack">'+sk('100%')+sk('70%')+L('</div></div><div class="bub" style="width:180px"><div class="mid">สวัสดีค่ะ จองโต๊ะได้เลย</div></div><div class="bub me" style="width:110px"><div class="stack">')+sk('100%','b')+sk('60%','b')+'</div></div></div>'+
     '<div class="rich"><div class="hot">'+ic(I.cal,'ic')+L('จองโต๊ะ</div><div>')+ic(I.img,'ic')+sk('34px')+'</div><div>'+ic(I.ticket,'ic')+sk('34px')+'</div><div>'+ic(I.star,'ic')+sk('34px')+'</div><div>'+ic(I.phone,'ic')+sk('34px')+'</div></div></div>'+
   '<div class="pn w2">'+photo(A+'restaurant.webp',178,'50% 62%',st('inv'))+
     L('<div class="pad" style="padding-top:14px"><div class="big">เลือกเวลาที่สะดวก</div><div class="mu" style="margin-top:2px">')+sk('46%','',6)+'</div>'+
     '<div class="chips" style="grid-template-columns:repeat(5,1fr);margin-top:14px"><div class="day">24'+sk('14px')+'</div><div class="day">25'+sk('14px')+'</div><div class="day on">26'+sk('14px')+'</div><div class="day">27'+sk('14px')+'</div><div class="day">28'+sk('14px')+'</div></div>'+
     '<div class="chips" style="grid-template-columns:repeat(3,1fr);margin-top:10px"><div class="chip">17:00</div><div class="chip">18:00</div><div class="chip on">19:00</div><div class="chip">20:00</div><div class="chip off">21:00</div><div class="chip">21:30</div></div></div>'+
     L('<div class="foot"><div class="btn">ยืนยันการจอง</div></div></div>')+
   '<div class="pn w3 p3">'+st()+'<div class="pad" style="text-align:center;padding-top:26px"><div class="ck" style="margin:0 auto">'+tick()+L('</div><div class="big" style="margin-top:12px">จองสำเร็จ</div><div class="huge" style="margin-top:6px">19:00</div><div class="stack" style="align-items:center;margin-top:10px">')+sk('60%')+sk('40%')+'</div></div><div class="pad"><div class="card pad stack">'+sk('80%')+sk('60%')+sk('70%')+'</div></div></div>'});

  D.push({label:L('มัดจำ + ตรวจสลิป'),icon:'cash',
   note:[L('มัดจำ + ตรวจสลิปอัตโนมัติ'),ph(L('ลูกค้าโอนผ่าน QR พร้อมเพย์'),L('แนบสลิป ระบบตรวจอัตโนมัติ'))],nt:72,
   say:ph(L('ร้านไม่ต้องเปิดดูสลิป'),L('และกดยืนยันทีละรายการ')),sl:330,
   scene:
   '<div class="pn w1">'+photo(P+'wellness.webp',190,'50% 40%',st('inv'))+
     '<div class="pad"><div class="stack">'+sk('64%','',9)+sk('42%')+L('</div><div class="row" style="margin-top:16px"><span class="mu">มัดจำ</span><span class="big sp">฿500</span></div><div class="card pad stack" style="margin-top:12px">')+sk('90%')+sk('70%')+sk('50%')+'</div></div>'+
     L('<div class="foot"><div class="btn">ชำระมัดจำ</div></div></div>')+
   '<div class="pn w2">'+st()+nav(L('ชำระมัดจำ'))+
     L('<div class="pad" style="text-align:center"><div class="mu" style="margin-top:4px">ยอดชำระ</div><div class="huge">฿500</div>')+
     '<div class="card" style="margin:14px auto 0;width:186px;padding:16px"><div style="display:flex;justify-content:center">'+qr(25,150)+L('</div><div class="mid" style="margin-top:10px">พร้อมเพย์</div><div class="stack" style="align-items:center;margin-top:6px">')+sk('70%')+'</div></div></div>'+
     '<div class="foot"><div class="btn gh">'+ic(I.dl,'ic')+L('บันทึก QR</div></div></div>')+
   '<div class="pn w3 p3">'+st()+nav(L('แนบสลิป'))+'<div class="pad"><div class="gt" style="height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#f1f6f3"><div class="ck">'+tick()+'</div><div class="stack" style="width:60%;align-items:center">'+sk('100%')+sk('70%')+'</div></div>'+
     '<div class="row" style="margin-top:14px"><span class="tag">'+ic(I.cc)+L('ตรวจสลิปแล้ว</span><span class="sp mid">฿500</span></div></div><div class="foot"><div class="btn">ยืนยันการจอง</div></div></div>')});

  D.push({label:L('แจ้งเตือนทาง LINE'),icon:'bell',
   note:[L('แจ้งเตือน LINE อัตโนมัติ'),ph(L('ส่งยืนยันการจอง'),L('และเตือนก่อนถึงนัดให้เอง'))],nt:72,
   say:ph(L('ข้อความส่งเข้า LINE'),L('ของลูกค้าโดยตรง')),sl:330,
   scene:
   '<div class="pn w1">'+st()+'<div class="nav"><img loading="lazy" decoding="async" class="logo" src="'+P+'logo.webp" alt=""><b>Core Pilates</b></div>'+
     '<div class="chat"><div class="fx">'+photo(P+'pilates.webp',96,'50% 58%')+L('<div class="pad"><div class="mid">จองเรียบร้อยแล้ว</div><div class="stack" style="margin-top:8px">')+sk('90%')+sk('60%')+L('</div><div class="row" style="margin-top:10px"><span class="mu">เวลา</span><b class="sp">07:00</b></div><div class="btn dk sm" style="margin-top:10px">ดูรายละเอียด</div></div></div>')+
     '<div class="bub" style="width:130px"><div class="stack">'+sk('100%')+sk('64%')+'</div></div></div></div>'+
   '<div class="pn w2"><div class="lock"><img loading="lazy" decoding="async" src="'+P+'pilates.webp" alt="" style="object-position:50% 40%"></div>'+st('inv')+
     L('<div style="position:relative;z-index:2;text-align:center;color:#fff;margin-top:34px"><div style="font-size:12px;opacity:.9">วันอังคาร 26 ต.ค.</div><div style="font-size:58px;font-weight:600;line-height:1.05;letter-spacing:-.02em">05:00</div></div>')+
     '<div class="noti" style="margin-top:22px"><div class="row"><img loading="lazy" decoding="async" class="logo" style="width:22px;height:22px" src="'+P+L('logo.webp" alt=""><b style="font-size:11px">LINE</b><span class="sp mu" style="font-size:10px">ตอนนี้</span></div><div class="mid" style="margin-top:6px">เตือนความจำ</div><div style="font-size:12px;margin-top:2px">การจองของคุณจะถึงในอีก 2 ชั่วโมง</div></div>')+
     '<div class="noti" style="margin-top:8px;opacity:.9"><div class="row"><img loading="lazy" decoding="async" class="logo" style="width:22px;height:22px" src="'+P+'logo.webp" alt=""><div class="stack" style="flex:1">'+sk('40%')+'</div></div><div class="stack" style="margin-top:10px">'+sk('86%')+sk('56%')+'</div></div></div>'+
   filler(4)});

  D.push({label:L('ปฏิทินการจอง'),icon:'cal',
   note:[L('ปฏิทินการจอง'),ph(L('เห็นการจองทั้งวัน'),L('ในปฏิทินเดียว'))],nt:250,
   say:ph(L('ยืนยัน เช็กอิน หรือบันทึกไม่มา'),L('ได้ในคลิกเดียว')),sl:330,
   scene:
   '<div class="pn w1 p3">'+photo(A+'cafe-1200.webp',120,'50% 70%',st('inv'))+
     '<div class="pad" style="margin-top:-36px;position:relative"><img loading="lazy" decoding="async" class="av" src="'+A+'hero-asia-3.webp" style="width:64px;height:64px;border:3px solid #fff" alt=""><div class="mid" style="margin-top:8px">'+sk('46%','',9)+L('</div><div class="row" style="margin-top:10px"><div class="huge">19:00</div><span class="tag sp">รอยืนยัน</span></div><div class="card pad stack" style="margin-top:12px">')+sk('85%')+sk('60%')+sk('72%')+'</div></div>'+
     L('<div class="foot" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="btn" style="grid-column:span 2">ยืนยันการจอง</div><div class="btn gh">เช็กอิน</div><div class="btn gh">ไม่มา</div></div></div>')+
   '<div class="pn wide" style="flex-direction:row"><div class="side"><img loading="lazy" decoding="async" class="lg" src="'+P+'logo.webp" alt=""><i class="on"></i><i></i><i></i><i></i><i></i></div>'+
     L('<div style="flex:1;display:flex;flex-direction:column;min-width:0"><div class="nav" style="justify-content:space-between"><b style="font-size:14px">ปฏิทินการจอง</b><span class="btn sm">+ จองใหม่</span></div>')+
     '<div style="display:flex;gap:14px;padding:14px;min-height:0">'+
       L('<div class="card" style="width:200px;flex:none;padding:12px"><div class="row" style="justify-content:space-between;font-weight:600;font-size:11.5px"><span>‹</span>ตุลาคม<span>›</span></div><div class="cal" style="margin-top:8px">')+
       (function(){var h='';[L('จ'),L('อ'),L('พ'),L('พฤ'),L('ศ'),L('ส'),L('อา')].forEach(function(d){h+='<span class="dim">'+d+'</span>'});for(var d=1;d<=31;d++){var c=[3,5,8,9,12,14,15,16,19,20,22,23,26,27,29,30].indexOf(d)>-1?'dot':'';if(d==26)c='on dot';h+='<span class="'+c+'">'+d+'</span>'}return h})()+'</div></div>'+
       L('<div style="flex:1;min-width:0"><div class="row"><b style="font-size:13px">26 ต.ค.</b><span class="tag gy">12 การจอง</span></div>')+
       ['hero-asia-1','emma-wilson-128','daniel-carter-128','hero-asia-2','hero-asia-3'].map(function(a,k){var t=['17:00','18:00','19:00','19:30','20:00'][k];var tg=k==2?L('<span class="tag">เช็กอินแล้ว</span>'):(k==4?L('<span class="tag gy">รอยืนยัน</span>'):L('<span class="tag">ยืนยันแล้ว</span>'));return '<div class="tbl-r"><b style="width:34px;font-size:11px">'+t+'</b><img loading="lazy" decoding="async" class="av" src="'+A+a+'.webp" style="width:26px;height:26px" alt=""><div class="stack" style="flex:1">'+sk((50+k*7)+'%')+sk('30%')+'</div>'+tg+'</div>'}).join('')+'</div></div></div></div>'});

  D.push({label:L('รอบและจำนวนที่รับ'),icon:'clock',
   note:[L('รอบและจำนวนที่รับ'),ph(L('กำหนดรอบ และจำนวนที่รับ'),L('ต่อรอบหรือต่อคน'))],nt:72,
   say:ph(L('ตั้งช่วงเวลาเปิดจองได้'),L('ลูกค้าเห็นเฉพาะรอบที่ยังว่าง')),sl:330,
   scene:
   '<div class="pn w1">'+st()+nav(L('ตั้งค่ารอบ'))+'<div class="pad stack" style="gap:9px">'+
     [['10:00','12'],['13:00','12'],['15:30','8']].map(function(r){return L('<div class="card" style="padding:11px 12px"><div class="row"><b style="font-size:15px">รอบ ')+r[0]+L('</b><span class="sp mu">90 นาที</span></div><div class="row" style="margin-top:9px"><span class="mu">รับสูงสุด</span><span class="sp row" style="gap:6px"><span class="chip" style="width:26px;height:26px">−</span><b style="font-size:13px;width:44px;text-align:center">')+r[1]+L(' คน</b><span class="chip" style="width:26px;height:26px">+</span></span></div></div>')}).join('')+
     L('<div class="card" style="padding:11px 12px"><div class="row"><span class="mu">เปิดให้จองถึง</span><b class="sp">30 พ.ย.</b></div></div></div><div class="foot"><div class="btn">บันทึก</div></div></div>')+
   '<div class="pn w2">'+photo(P+'class.webp',150,'50% 40%',st('inv'))+L('<div class="pad" style="padding-top:14px"><div class="big">เลือกรอบ</div><div style="margin-top:2px">')+sk('40%','',6)+'</div><div class="stack" style="gap:8px;margin-top:12px">'+
     [['10:00',L('ว่าง 4'),66,''],['13:00',L('เต็ม'),100,'off'],['15:30',L('ว่าง 8'),33,'on']].map(function(r){return '<div class="card" style="padding:10px 12px;'+(r[3]=='on'?'border-color:var(--blue);background:var(--tint)':'')+(r[3]=='off'?'background:#f8f8fa':'')+'"><div class="row"><b style="font-size:14px;'+(r[3]=='off'?'color:#b8b9bf':'')+'">'+r[0]+'</b><span class="sp '+(r[3]=='off'?'mu':'')+'" style="font-weight:600;'+(r[3]=='on'?'color:var(--blue)':'')+'">'+r[1]+'</span></div><div style="height:5px;border-radius:3px;background:#e9ebf0;margin-top:8px;overflow:hidden"><div style="height:100%;width:'+r[2]+'%;background:'+(r[3]=='off'?'#c9cad0':'var(--blue)')+'"></div></div></div>'}).join('')+L('</div></div><div class="foot" style="padding-top:0"><div class="btn">จองรอบ 15:30</div></div></div>')+
   filler(4)});

  D.push({label:L('แพ็กเกจและสมาชิก'),icon:'ticket',
   note:[L('แพ็กเกจและสมาชิก'),ph(L('ขายแพ็กเกจแบบเหมาครั้ง'),L('ให้ลูกค้าซื้อไว้ล่วงหน้า'))],nt:72,
   say:ph(L('ดูสิทธิ์คงเหลือของลูกค้า'),L('ได้ทุกครั้งที่มาใช้บริการ')),sl:330,
   scene:
   '<div class="pn w1">'+photo(P+'boxing.webp',170,'50% 30%',st('inv'))+L('<div class="pad"><div class="big">แพ็กเกจ</div><div class="stack" style="gap:8px;margin-top:10px">')+
     L('<div class="card" style="padding:11px 12px;border-color:var(--blue);background:var(--tint)"><div class="row"><b style="font-size:14px">10 ครั้ง</b><b class="sp" style="font-size:14px;color:var(--blue)">฿3,000</b></div><div style="margin-top:7px">')+sk('60%','b')+'</div></div>'+
     L('<div class="card" style="padding:11px 12px"><div class="row"><b style="font-size:14px">20 ครั้ง</b><span class="sp">')+sk('44px','',8)+'</span></div><div style="margin-top:7px">'+sk('50%')+L('</div></div></div></div><div class="foot"><div class="btn">ซื้อแพ็กเกจ</div></div></div>')+
   '<div class="pn w2">'+st()+nav(L('สมาชิก'))+L('<div class="pad"><div style="background:var(--blue);border-radius:16px;padding:18px;color:#fff;display:flex;align-items:center;gap:16px"><div class="ring"><div><b style="font-size:26px;line-height:1">7</b><span style="font-size:10px;opacity:.85">จาก 10</span></div></div><div style="flex:1"><div style="font-size:11px;opacity:.85">คงเหลือ</div><div style="font-size:22px;font-weight:600;line-height:1.25">7 ครั้ง</div><div class="stack" style="margin-top:8px">')+sk('80%','w')+sk('50%','w')+'</div></div></div>'+
     L('<div class="row" style="margin-top:16px"><b style="font-size:13px">ประวัติการใช้</b></div>')+
     [0,1,2].map(function(k){return '<div class="tbl-r"><div class="gt" style="width:34px;height:34px;flex:none;display:grid;place-items:center;color:var(--blue)">'+ic(I.check,'ic')+'</div><div class="stack" style="flex:1">'+sk((60-k*8)+'%')+sk('34%')+L('</div><b>−1 ครั้ง</b></div>')}).join('')+'</div></div>'+
   filler(4)});

  D.push({label:L('เช็กอินด้วย QR'),icon:'qr',
   note:[L('เช็กอินด้วย QR'),ph(L('ลูกค้าแสดง QR สมาชิก'),L('ร้านสแกนเพื่อเช็กอิน'))],nt:72,
   say:ph(L('ตัดสิทธิ์แพ็กเกจ'),L('และแจ้งยอดคงเหลือทาง LINE')),sl:330,
   scene:
   '<div class="pn w1">'+st()+nav(L('QR สมาชิก'))+'<div class="pad" style="text-align:center"><div class="row" style="justify-content:center;margin-top:4px"><img loading="lazy" decoding="async" class="av" src="'+A+'hero-asia-1.webp" style="width:40px;height:40px" alt=""><div class="stack" style="width:90px;align-items:flex-start">'+sk('100%','',8)+sk('60%')+'</div></div>'+
     '<div class="card" style="margin:16px auto 0;width:200px;padding:18px">'+qr(25,164)+L('</div><div class="mid" style="margin-top:12px">แสดง QR นี้ที่ร้าน</div><div class="stack" style="align-items:center;margin-top:8px">')+sk('50%')+'</div></div></div>'+
   '<div class="pn w2"><div class="lock"><img loading="lazy" decoding="async" src="'+P+'fitness.webp" alt="" style="object-position:50% 30%"></div>'+st('inv')+'<div class="scan"><b></b><b></b><b></b><b></b></div>'+
     '<div class="sheet"><div class="row"><div class="ck">'+tick()+L('</div><div><div class="big">เช็กอินสำเร็จ</div><div class="stack" style="margin-top:4px;width:120px">')+sk('100%')+'</div></div></div>'+
     L('<div class="card" style="padding:11px 12px;margin-top:14px"><div class="row"><span class="mu">คงเหลือ</span><b class="sp" style="font-size:15px">8 ครั้ง</b></div></div><div class="btn" style="margin-top:12px">เสร็จสิ้น</div></div></div>')+
   filler(4)});

  D.push({label:L('รีวิวบน Google'),icon:'star',
   note:[L('รีวิว → Google'),ph(L('ลูกค้าให้คะแนน'),L('หลังใช้บริการ'))],nt:72,
   say:ph(L('ลูกค้าที่พอใจจะถูกพาไป'),L('รีวิวต่อบน Google')),sl:330,
   scene:
   '<div class="pn w1">'+photo(P+'skincare.webp',170,'40% 30%',st('inv'))+L('<div class="pad" style="text-align:center"><div class="big" style="margin-top:6px">ให้คะแนนการใช้บริการ</div><div style="display:flex;justify-content:center;margin-top:4px">')+sk('50%','',6)+'</div><div style="display:flex;justify-content:center;margin-top:16px">'+stars()+'</div><div class="gt" style="height:64px;margin-top:16px;padding:12px"><div class="stack">'+sk('70%')+sk('40%')+L('</div></div></div><div class="foot"><div class="btn">ส่งคะแนน</div></div></div>')+
   '<div class="pn w2">'+st()+'<div class="pad" style="text-align:center;padding-top:24px"><img loading="lazy" decoding="async" class="av" src="'+P+'skincare.webp" style="width:72px;height:72px;margin:0 auto;object-position:40% 30%" alt=""><div style="display:flex;justify-content:center;margin-top:16px">'+stars()+L('</div><div class="huge" style="margin-top:14px">ขอบคุณ!</div><div class="stack" style="align-items:center;margin-top:10px">')+sk('70%')+sk('50%')+'</div><div class="card" style="margin-top:20px;padding:12px;text-align:left"><div class="row"><img loading="lazy" decoding="async" class="av" src="'+A+'hero-asia-2.webp" style="width:26px;height:26px" alt=""><div class="stack" style="flex:1">'+sk('50%')+'</div>'+stars('sm')+'</div><div class="stack" style="margin-top:10px">'+sk('92%')+sk('64%')+'</div></div></div>'+
     L('<div class="foot"><div class="btn">รีวิวบน Google</div><div style="text-align:center;margin-top:10px">')+sk('30%','',6).replace('<i','<i style="display:inline-block;width:30%;height:6px"')+'</div></div></div>'+
   filler(4)});

  D.push({label:L('รายงานและใบเสร็จ'),icon:'chart',
   note:[L('รายงาน + Excel + ใบเสร็จ'),ph(L('ดูรายงานการจอง'),L('และยอดของร้านในที่เดียว'))],nt:372,
   say:ph(L('ส่งออกเป็น Excel'),L('และออกใบเสร็จ/ใบกำกับภาษี')),sl:330,
   scene:
   '<div class="pn w1">'+st()+'<div class="nav"><img loading="lazy" decoding="async" class="logo" src="'+P+L('logo.webp" alt=""><b>รายงาน</b><span class="sp tag gy">เดือนนี้</span></div><div class="pad"><div class="mu">การจองทั้งหมด</div><div class="huge" style="margin-top:2px">248</div><div style="margin-top:4px">')+sk('36%','b')+'</div>'+
     '<div class="bars" style="margin-top:18px"><i style="height:40%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:78%"></i><i style="height:56%"></i><i class="on" style="height:92%"></i><i style="height:70%"></i></div>'+
     L('<div class="row" style="margin-top:16px;gap:8px"><div class="card" style="flex:1;padding:10px"><div class="mu">ยืนยันแล้ว</div><b style="font-size:16px">212</b></div><div class="card" style="flex:1;padding:10px"><div class="mu">ไม่มา</div><b style="font-size:16px">6</b></div></div></div></div>')+
   '<div class="pn w2">'+st()+nav(L('รายงานการจอง'))+'<div class="pad"><div class="btn" style="width:100%">'+ic(I.dl,'ic')+L('ดาวน์โหลด Excel</div>')+
     '<div style="margin-top:12px">'+[0,1,2,3,4,5,6,7].map(function(k){return '<div class="tbl-r"><b style="width:44px;font-size:11px">'+(19+k)+L(' ต.ค.</b><div class="stack" style="flex:1">')+sk((72-k*5)+'%')+'</div><b>'+[31,34,41,29,52,38,47,44][k]+'</b></div>'}).join('')+'</div></div></div>'+
   '<div class="pn w3 p3" style="background:#f7f8fa">'+st()+'<div class="pad"><div class="doc"><div class="row"><img loading="lazy" decoding="async" class="logo" style="width:24px;height:24px" src="'+P+L('logo.webp" alt=""><b style="font-size:12px">ใบเสร็จรับเงิน</b></div><div class="stack" style="margin-top:12px">')+sk('80%')+sk('60%')+'</div><div style="border-top:1px dashed #e2e3e8;margin:12px 0"></div><div class="stack">'+sk('90%')+sk('70%')+sk('80%')+L('</div><div class="row" style="margin-top:14px"><span class="mu">รวม</span><b class="sp" style="font-size:15px">฿1,070</b></div></div></div></div>')});

  var CK=ic(I.check);
  function spark(){return '<svg width="200" height="40" viewBox="0 0 200 40" fill="none"><polyline points="0,32 25,28 50,30 75,20 100,24 125,14 150,18 175,8 200,4" stroke="#0747ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
  var FL=[
   '<div class="bfs-fc f-chat s1" style="left:-196px;top:236px"><div class="f-row"><img loading="lazy" decoding="async" src="'+A+L('restaurant.webp" style="width:30px;height:30px;border-radius:50%;object-fit:cover" alt=""><span class="f-b">Sunny Table</span><span class="cap" style="margin-left:auto;font-size:12px">LINE</span></div><div class="bb">สวัสดีค่ะ จองโต๊ะผ่านเมนูได้เลย</div><span class="pill">')+ic(I.cal)+L('จองโต๊ะ</span><p class="cap" style="margin-top:12px">ลูกค้าจองจาก LINE OA<br>ไม่ต้องติดตั้งแอป</p></div>'),
   '<div class="bfs-fc f-slip s1" style="left:-132px;top:150px"><div class="stamp">'+CK+L('</div><div class="amt">฿500.00</div><div class="ln" style="width:80%"></div><div class="ln" style="width:56%"></div><div class="ln" style="width:68%"></div><div class="zz"></div></div>')+
   '<div class="bfs-fc f-pill s2" style="left:330px;bottom:-30px"><span class="dot">'+CK+L('</span>ตรวจสลิปแล้ว <span class="mu">· มัดจำ ฿500</span></div>')+
   L('<p class="cap out" style="left:-206px;top:396px;width:186px">ลูกค้าโอนผ่าน QR พร้อมเพย์ แนบสลิป ระบบตรวจให้อัตโนมัติ</p>'),
   '<div class="bfs-fc f-ban s1" style="left:-206px;top:70px"><div class="f-row"><img loading="lazy" decoding="async" class="gl" src="'+LOGO+L('" alt=""><div style="flex:1;min-width:0"><div class="f-row" style="justify-content:space-between"><small>LINE</small><small>ตอนนี้</small></div><div class="t">เตือนความจำ</div><div class="d">การจองของคุณจะถึงในอีก 2 ชั่วโมง</div></div></div></div>')+
   L('<p class="cap out" style="left:-206px;top:186px;width:190px">ส่งยืนยันการจองและเตือนก่อนถึงนัด ทาง LINE ให้อัตโนมัติ</p>'),
   L('<div class="bfs-fc f-strip s1" style="left:-176px;bottom:-54px"><div class="hd"><span>วันนี้ · 26 ต.ค.</span><span>12 การจอง</span></div>')+
     '<div class="r"><b>17:00</b><img loading="lazy" decoding="async" src="'+A+L('emma-wilson-128.webp" alt="">Emma W.<span class="st-p ok">ยืนยันแล้ว</span></div>')+
     '<div class="r"><b>18:00</b><img loading="lazy" decoding="async" src="'+A+L('daniel-carter-128.webp" alt="">Daniel C.<span class="st-p wait">รอยืนยัน</span></div>')+
     '<div class="r"><b>19:30</b><img loading="lazy" decoding="async" src="'+A+L('hero-asia-2.webp" alt="">Ken T.<span class="st-p no">ไม่มา</span></div>')+
     L('<p class="cap" style="padding:8px 0 10px;border-top:1px solid #f0f1f3">ยืนยัน เช็กอิน หรือบันทึกไม่มาได้ในคลิกเดียว</p></div>'),
   L('<div class="bfs-fc f-round s1" style="left:452px;bottom:-62px"><div class="f-row"><span class="f-b" style="font-size:18px">รอบ 15:30</span><span class="cap">90 นาที</span><span style="margin-left:auto;font-size:18px" class="f-b">8<span class="cap">/12 คน</span></span></div><div class="seg">')+'<i class="on"></i>'.repeat(8)+'<i></i>'.repeat(4)+L('</div><p class="cap" style="margin-top:10px">กำหนดรอบ จำนวนที่รับ และช่วงเวลาเปิดจอง</p></div>'),
   '<div class="bfs-fc f-mem s1" style="left:-176px;top:150px"><div class="f-row"><img loading="lazy" decoding="async" class="lg" src="'+LOGO+L('" alt=""><span style="font-size:14px;font-weight:600">Iron Boxing Club</span><span style="margin-left:auto;font-size:12px;opacity:.7">10 ครั้ง</span></div><div class="big">7/10<span>ครั้ง</span></div><div class="dots">')+'<i class="on"></i>'.repeat(7)+'<i></i>'.repeat(3)+'</div></div>'+
   L('<p class="cap out" style="left:-206px;top:352px;width:186px">ขายแพ็กเกจแบบเหมาครั้ง ดูสิทธิ์คงเหลือของลูกค้าได้ทันที</p>'),
   '<div class="bfs-fc f-toast s1" style="left:-150px;top:46px"><img loading="lazy" decoding="async" src="'+A+L('hero-asia-1.webp" alt=""><div><div class="f-b" style="font-size:16px">เช็กอินสำเร็จ</div><div class="cap">บัตร 10 ครั้ง · คงเหลือ 8 ครั้ง</div></div><span class="ok">')+CK+'</span></div>'+
   L('<p class="cap out" style="left:-206px;top:126px;width:186px">ลูกค้าแสดง QR สมาชิก ร้านสแกนเพื่อเช็กอิน</p>'),
   '<div class="bfs-fc f-rev s1" style="left:-170px;bottom:-40px"><div class="f-row"><img loading="lazy" decoding="async" src="'+A+L('hero-asia-3.webp" alt=""><div><div class="f-b">คุณมายด์</div>')+stars('sm')+L('</div><span class="src">Google</span></div><q>ผิวดีขึ้นมาก พนักงานใส่ใจทุกขั้นตอน</q><p class="cap" style="margin-top:10px">ลูกค้าที่พอใจถูกพาไปรีวิวต่อบน Google</p></div>'),
   L('<div class="bfs-fc f-kpi s1" style="left:-160px;top:96px"><div class="cap">เดือนนี้</div><div class="n">248<span>การจอง</span></div>')+spark()+'</div>'+
   L('<div class="bfs-fc f-file s2" style="left:420px;bottom:-34px"><span class="doc"><b>XLSX</b></span><div><div class="f-b">รายงานการจอง-ต.ค.xlsx</div><div class="cap" style="font-size:13px">ส่งออก Excel · ออกใบเสร็จ/ใบกำกับภาษี</div></div><span class="dl">')+ic(I.dl)+'</span></div>'
  ];
  var tiles=document.getElementById('bfs-tiles'),screen=document.getElementById('bfs-screen'),floats=document.getElementById('bfs-floats');
  var ck='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg>';
  var TH=!Object.keys(FXD).length,BR=['จองผ่าน<br>LINE OA','มัดจำ +<br>ตรวจสลิป','แจ้งเตือน<br>ทาง LINE','ปฏิทิน<br>การจอง','รอบและ<br>จำนวนที่รับ','แพ็กเกจ<br>และสมาชิก','เช็กอิน<br>ด้วย QR','รีวิว<br>บน Google','รายงาน<br>และใบเสร็จ'];
  var th='',sh='',fh='';
  D.forEach(function(d,i){
    th+='<button class="bfs-item" role="tab" id="bfs-tab-'+i+'" aria-selected="'+(i===0)+'" aria-controls="bfs-scene-'+i+'" tabindex="'+(i===0?0:-1)+'"><span class="hd">'+ic(I[d.icon],'ti')+'</span><b class="bfs-l2">'+(TH?BR[i]:d.label)+'</b><b class="bfs-l1">'+d.label+'</b></button>';
    var defer=function(h){return i===0?h:h.replace(/<img ([^>]*?)src="/g,'<img $1data-src="')};
    sh+='<div class="bfs-scene'+(i===0?' is-on':'')+'" id="bfs-scene-'+i+'" role="tabpanel" aria-labelledby="bfs-tab-'+i+'"><div class="cx" aria-hidden="true">'+defer(d.scene)+'</div></div>';
    fh+='<div class="bfs-fg'+(i===0?' is-on':'')+'">'+
      defer(FL[i])+'</div>';
  });
  tiles.innerHTML=th;screen.innerHTML=sh;floats.innerHTML=fh;

  var desc=document.getElementById('bfs-desc');if(desc)desc.innerHTML=D[0].note[1];
  function edges(){var max=tiles.scrollWidth-tiles.clientWidth;tiles.style.setProperty('--fl',tiles.scrollLeft>4?'28px':'0px');tiles.style.setProperty('--fr',tiles.scrollLeft<max-4?'36px':'0px')}
  tiles.addEventListener('scroll',edges,{passive:true});addEventListener('resize',edges);
  var T=[].slice.call(tiles.children),S=[].slice.call(screen.children),G=[].slice.call(floats.children),cur=0;
  var preloadT;
  function hydrate(i){[S[i],G[i]].forEach(function(el){if(el)el.querySelectorAll('img[data-src]').forEach(function(im){im.src=im.getAttribute('data-src');im.removeAttribute('data-src')})})}
  var touching=false,touchT;
  addEventListener('touchstart',function(){touching=true;clearTimeout(touchT)},{passive:true});
  addEventListener('touchend',function(){clearTimeout(touchT);touchT=setTimeout(function(){touching=false},1200)},{passive:true});
  addEventListener('touchcancel',function(){clearTimeout(touchT);touchT=setTimeout(function(){touching=false},1200)},{passive:true});
  function center(i){if(touching||tiles.scrollWidth<=tiles.clientWidth+1)return;var t=T[i];tiles.scrollTo({left:t.offsetLeft-(tiles.clientWidth-t.offsetWidth)/2,behavior:RM?'auto':'smooth'})}
  function show(i){
    cur=i;center(i);hydrate(i);clearTimeout(preloadT);preloadT=setTimeout(function(){hydrate((i+1)%S.length)},2500);
    T.forEach(function(t,k){t.setAttribute('aria-selected',k===i?'true':'false');t.tabIndex=k===i?0:-1});
    S.forEach(function(s,k){s.classList.toggle('is-on',k===i)});
    G.forEach(function(g,k){g.classList.toggle('is-on',k===i)});
    if(desc)desc.innerHTML=D[i].note[1];
    play(i);
  }
  T.forEach(function(t,k){
    t.addEventListener('click',function(){rest();touching=false;show(k)});
    t.addEventListener('keydown',function(e){
      var n={ArrowRight:1,ArrowLeft:-1,ArrowDown:3,ArrowUp:-3}[e.key];
      if(!n)return;e.preventDefault();var j=(k+n+T.length)%T.length;rest();T[j].focus();show(j);
    });
  });
  var root=document.getElementById('bfs-showcase');
  function fit(){
    var w=root.clientWidth,mobile=w<=1199;
    root.style.setProperty('--s',(mobile?1:Math.min(1,(w-40)/1340)).toFixed(4));
    [].slice.call(screen.querySelectorAll('.cx')).forEach(function(c){
      c.style.transform='';c.style.left='';c.style.top='';
      if(!mobile)return;
      var cw=c.scrollWidth+32,s=Math.min(screen.clientWidth/cw,(screen.clientHeight)/(458+32));
      c.style.transform='scale('+s.toFixed(4)+')';
      c.style.left=Math.round((screen.clientWidth-(cw-32)*s)/2)+'px';
      c.style.top=Math.round((screen.clientHeight-458*s)/2)+'px';
    });
  }
  var fitW=root.clientWidth;
  fit();addEventListener('resize',function(){if(root.clientWidth===fitW)return;fitW=root.clientWidth;fit()});addEventListener('load',fit);

  var E='cubic-bezier(.2,.8,.2,1)',RM=matchMedia('(prefers-reduced-motion: reduce)').matches,run=0,timers=[],userStop=RM,pause=0,autoT,inView=false,hover=false,focusIn=false;
  function $(r,q){return r.querySelector(q)}
  function $$(r,q){return [].slice.call(r.querySelectorAll(q))}
  function tn(el){for(var n=el.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.nodeValue.trim())return n}
  var Q=.6;
  function an(el,kf,o){if(!el||RM)return;if(o&&o.delay)o=Object.assign({},o,{delay:o.delay*Q});if(o&&o.delay>300&&el.classList&&el.classList.contains('pn')&&kf[0]&&kf[0].opacity===0)o=Object.assign({},o,{delay:300});return el.animate(kf,Object.assign({duration:450,easing:E,fill:'both'},o||{}))}
  function IN(y,x){return [{opacity:0,transform:'translate('+(x||0)+'px,'+(y||0)+'px)'},{opacity:1,transform:'none'}]}
  var POP=[{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'scale(1)'}];
  var PRESS=[{transform:'scale(1)'},{transform:'scale(.94)',offset:.4},{transform:'scale(1)'}];
  var OUT=[{opacity:1},{opacity:0}];
  function later(fn,ms){var id=run;timers.push(setTimeout(function(){if(id===run)fn()},ms*Q))}
  function count(node,from,to,delay,dur,fmt){fmt=fmt||String;if(!node)return;if(RM){node.nodeValue=fmt(to);return}node.nodeValue=fmt(from);var id=run;
    later(function(){var t0=performance.now();(function f(t){if(id!==run)return;var p=Math.min(1,(t-t0)/dur);p=1-Math.pow(1-p,3);node.nodeValue=fmt(Math.round(from+(to-from)*p));if(p<1)requestAnimationFrame(f)})(t0)},delay);timers.push(setTimeout(function(){if(id===run)node.nodeValue=fmt(to)},delay*Q+dur+120))}
  function ticks(node,vals,delay,gap){if(!node)return;if(RM){node.nodeValue=vals[vals.length-1];return}node.nodeValue=vals[0];
    vals.slice(1).forEach(function(v,k){later(function(){node.nodeValue=v;an(node.parentNode,[{opacity:.35},{opacity:1}],{duration:240,fill:'none'})},delay+gap*k)})}
  function scanl(host){if(getComputedStyle(host).position==='static')host.style.position='relative';var l=document.createElement('i');l.className='scanl';host.appendChild(l);return l}
  function sweep(l,host,delay,dur){an(l,[{opacity:0,transform:'translateY(6px)'},{opacity:1,offset:.12},{opacity:1,offset:.88},{opacity:0,transform:'translateY('+(host.offsetHeight-8)+'px)'}],{delay:delay,duration:dur||900,easing:'ease-in-out',fill:'none'})}
  function overlay(el,c){var p=el.parentNode;if(getComputedStyle(p).position==='static')p.style.position='relative';
    c.style.position='absolute';c.style.margin='0';c.style.left=el.offsetLeft+'px';c.style.top=el.offsetTop+'px';c.style.width=el.offsetWidth+'px';c.style.height=el.offsetHeight+'px';p.appendChild(c);return c}
  function sel(el){var c=el.cloneNode(true);el.classList.remove('on');return overlay(el,c)}

  var K={};
  function prep(){
    var s=S[0];K.hot=$(s,'.rich .hot');K.hot.style.position='relative';K.hot.style.overflow='hidden';K.rip=document.createElement('span');K.rip.className='rip';K.hot.appendChild(K.rip);
    K.day=sel($(s,'.day.on'));K.chip=sel($(s,'.chip.on'));
    K.slip=$(G[1],'.f-slip');K.slipL=scanl(K.slip);K.gt=$(S[1],'.p3 .gt');K.gtL=scanl(K.gt);
    var r2=$$(G[3],'.f-strip .r')[1];r2.style.position='relative';var op=$(r2,'.st-p');var np=document.createElement('span');np.className='st-p ok';np.textContent=L('ยืนยันแล้ว');np.style.cssText='position:absolute;right:0;top:50%;margin-top:-13px';r2.appendChild(np);op.style.opacity='0';K.p0=op;K.p1=np;
    var rc=$$(S[4],'.w2 .stack > .card')[1],c=rc.cloneNode(true);c.style.background='#fff';var b=$(c,'b');b.style.color='';var sp=$(c,'.row span');sp.className='sp';sp.textContent=L('ว่าง 1');sp.style.fontWeight='600';var bar=c.children[1].firstChild;bar.style.width='92%';bar.style.background='var(--blue)';K.rc=overlay(rc,c);c.style.opacity='0';
    K.md=$$(G[5],'.f-mem .dots i').slice(7).map(function(d){var x=document.createElement('b');d.appendChild(x);return x});
    K.qrc=$(S[6],'.w1 .card');K.qrL=scanl(K.qrc);
    var pl=$(G[8],'.f-kpi polyline');pl.setAttribute('pathLength','1');pl.style.strokeDasharray='1';K.pl=pl;
  }

  var ST=[
   function(s,f){var w2=$(s,'.w2'),p3=$(s,'.p3');
     an($(s,'.w1'),IN(12),{duration:500});
     an(K.hot,PRESS,{delay:520,duration:320,easing:'ease-out'});
     an(K.rip,[{opacity:.35,transform:'scale(0)'},{opacity:0,transform:'scale(2.4)'}],{delay:540,duration:620,easing:'ease-out',fill:'none'});
     an(w2,IN(0,40),{delay:820,duration:560});
     an(K.day,POP,{delay:1400,duration:300});
     an(K.chip,POP,{delay:1800,duration:300});
     an($(w2,'.foot .btn'),PRESS,{delay:2250,duration:320,easing:'ease-out'});
     an(p3,IN(0,40),{delay:2550,duration:520});an($(p3,'.ck'),POP,{delay:2800,duration:320});
     an($(f,'.f-chat'),IN(16),{delay:2900,duration:520});an($(f,'.f-chat .pill'),POP,{delay:3150,duration:300});
   },
   function(s,f){
     an($(s,'.w2'),IN(12),{duration:500});an($(s,'.w2 .qr'),POP,{delay:200,duration:450});
     an(K.slip,[{opacity:0,transform:'translateY(-44px) rotate(-11deg)'},{opacity:1,transform:'rotate(-4deg)'}],{delay:650,duration:600});
     an($(s,'.p3'),IN(0,30),{delay:650,duration:500});
     sweep(K.slipL,K.slip,1300,900);sweep(K.gtL,K.gt,1300,900);
     an($(K.slip,'.stamp'),[{opacity:0,transform:'scale(1.7)'},{opacity:1,transform:'scale(1)'}],{delay:2200,duration:320});
     an($(K.gt,'.ck'),[{opacity:0,transform:'scale(1.7)'},{opacity:1,transform:'scale(1)'}],{delay:2200,duration:320});
     an($(s,'.p3 .tag'),POP,{delay:2450,duration:320});
     an($(f,'.f-pill'),POP,{delay:2550,duration:380});
   },
   function(s,f){var DROP=[{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(3px)',offset:.7},{opacity:1,transform:'none'}];
     an($(s,'.fx'),IN(0,-24),{delay:200,duration:520});an($(s,'.chat .bub'),IN(8),{delay:600,duration:400});
     var n=$$(s,'.noti');an(n[0],DROP,{delay:1200,duration:620});an(n[1],DROP,{delay:1650,duration:620});
     an($(f,'.f-ban'),DROP,{delay:1400,duration:620});
   },
   function(s,f){
     $$(s,'.cal span.dot').forEach(function(d,k){an(d,[{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(1)'}],{pseudoElement:'::after',delay:250+k*55,duration:260})});
     $$(s,'.tbl-r').forEach(function(r,k){an(r,IN(8),{delay:900+k*90,duration:420})});
     an($(f,'.f-strip'),IN(16),{delay:1100,duration:520});
     $$(f,'.f-strip .r').forEach(function(r,k){an(r,IN(8),{delay:1300+k*110,duration:400})});
     an(K.p0,OUT,{delay:2500,duration:200});
     an(K.p1,[{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'scale(1)'}],{delay:2550,duration:320});
   },
   function(s,f){
     $$(s,'.w1 .card').forEach(function(c,k){an(c,IN(10),{delay:k*90,duration:420})});
     $$(s,'.w2 .stack > .card').forEach(function(c,k){an(c,IN(10),{delay:300+k*90,duration:420})});
     an($(f,'.f-round'),IN(16),{delay:600,duration:520});
     $$(f,'.seg i.on').forEach(function(i,k){an(i,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{delay:950+k*130,duration:240})});
     count(tn($(f,'.f-round .f-row > span:last-child')),0,8,950,1100);
     an(K.rc,OUT,{delay:2400,duration:260});
   },
   function(s,f){var ring=$(s,'.ring');
     an($(s,'.w1'),IN(12),{duration:480});an(ring.parentNode,IN(12),{delay:200,duration:480});
     an($(f,'.f-mem'),[{opacity:0,transform:'translateX(-34px) rotate(-9deg)'},{opacity:1,transform:'rotate(-3deg)'}],{delay:450,duration:620});
     K.md.slice().reverse().forEach(function(x,k){an(x,[{opacity:1},{opacity:0}],{delay:1300+k*320,duration:260})});
     ticks(tn($(f,'.f-mem .big')),['10/10','9/10','8/10','7/10'],1300,320);
     ticks(tn($(ring,'b')),['10','9','8','7'],1300,320);
     ticks(tn(ring.nextElementSibling.children[1]),[L('10 ครั้ง'),L('9 ครั้ง'),L('8 ครั้ง'),L('7 ครั้ง')],1300,320);
     $$(s,'.w2 .tbl-r').forEach(function(r,k){an(r,IN(8),{delay:1300+k*320,duration:380})});
   },
   function(s,f){var sc=$(s,'.scan');
     an($(s,'.w1'),IN(12),{duration:480});
     an(sc,[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.06)'},{transform:'translate(-50%,-50%) scale(1)'}],{delay:300,duration:700,iterations:2,easing:'ease-in-out',fill:'none'});
     sweep(K.qrL,K.qrc,500,1000);
     an($(s,'.sheet'),[{transform:'translateY(100%)'},{transform:'none'}],{delay:1700,duration:520});
     an($(s,'.sheet .ck'),POP,{delay:1950,duration:300});
     an($(f,'.f-toast'),IN(-14),{delay:2050,duration:500});
     ticks(tn($(s,'.sheet .card b')),[L('9 ครั้ง'),L('8 ครั้ง')],2400,1);
     ticks(tn($(f,'.f-toast .cap')),[L('บัตร 10 ครั้ง · คงเหลือ 9 ครั้ง'),L('บัตร 10 ครั้ง · คงเหลือ 8 ครั้ง')],2400,1);
   },
   function(s,f){var w2=$(s,'.w2');
     an($(s,'.w1'),IN(12),{duration:480});
     $$(s,'.w1 .stars svg').forEach(function(v,k){an(v,[{opacity:.15,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{delay:500+k*160,duration:300})});
     an(w2,IN(0,30),{delay:1450,duration:520});
     an($(w2,'.huge'),POP,{delay:1700,duration:360});
     an($(w2,'.card'),IN(10),{delay:1950,duration:420});
     an($(f,'.f-rev'),IN(16),{delay:2250,duration:520});
     $$(f,'.f-rev .stars svg').forEach(function(v,k){an(v,[{opacity:.15},{opacity:1}],{delay:2500+k*80,duration:220})});
   },
   function(s,f){
     $$(s,'.bars i').forEach(function(b,k){an(b,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{delay:200+k*80,duration:520})});
     count(tn($(s,'.w1 .huge')),0,248,200,1100);
     $$(s,'.w2 .tbl-r').forEach(function(r,k){an(r,IN(8),{delay:300+k*70,duration:380})});
     an($(f,'.f-kpi'),IN(12),{delay:300,duration:500});
     count(tn($(f,'.f-kpi .n')),0,248,450,1200);
     an(K.pl,[{strokeDashoffset:1},{strokeDashoffset:0}],{delay:650,duration:1200,easing:'ease-in-out'});
     an($(f,'.f-file'),POP,{delay:1950,duration:380});
     an($(f,'.f-file .dl svg'),[{transform:'none'},{transform:'translateY(3px)'},{transform:'none'}],{delay:2400,duration:520,iterations:2,easing:'ease-in-out',fill:'none'});
   }
  ];

  function settle(){[screen,floats].forEach(function(r){r.getAnimations({subtree:true}).forEach(function(a){if(typeof CSSTransition!=='undefined'&&a instanceof CSSTransition)return;if(typeof CSSAnimation!=='undefined'&&a instanceof CSSAnimation)return;a.cancel()})})}
  function cancelAll(){run++;timers.forEach(clearTimeout);timers=[];settle()}
  function longest(){var end=0;[screen,floats].forEach(function(r){r.getAnimations({subtree:true}).forEach(function(a){if(typeof CSSTransition!=='undefined'&&a instanceof CSSTransition)return;end=Math.max(end,a.effect.getComputedTiming().endTime)})});return end}
  function play(i){cancelAll();if(!inView&&!RM){return}ST[i](S[i],G[i]);var id=run;timers.push(setTimeout(function(){if(id===run)settle()},longest()+150));schedule()}
  function rest(){pause=12000}
  function schedule(){clearTimeout(autoT);if(userStop)return;var wait=pause||5000;pause=0;autoT=setTimeout(function tick(){
      if(userStop)return;
      if(inView&&!hover&&!focusIn&&!touching&&!document.hidden)show((cur+1)%T.length);else autoT=setTimeout(tick,800);
    },wait)}
  prep();
  if(RM){ST.forEach(function(fn,i){hydrate(i);fn(S[i],G[i])})}
  var stage=tiles;
  stage.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});stage.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hover=false});
  var frameEl=root.querySelector('.bfs-frame'),sx=0,sy=0,swiping=false;
  if(frameEl){
    frameEl.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;swiping=e.touches.length===1},{passive:true});
    frameEl.addEventListener('touchend',function(e){if(!swiping)return;swiping=false;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.5)return;rest();touching=false;show((cur+(dx<0?1:-1)+T.length)%T.length)},{passive:true});
  }
  edges();
  root.addEventListener('focusin',function(e){focusIn=e.target.matches(':focus-visible')});root.addEventListener('focusout',function(){focusIn=false});
  var started=false;
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){var was=inView;inView=e.isIntersecting;if(inView&&!was){if(started)schedule();else{started=true;play(cur)}}if(!inView)clearTimeout(autoT)})},{rootMargin:'0px 0px 200px 0px'}).observe(root)}else{inView=true;started=true;play(cur)}
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&inView)schedule()});
  window.bfsShow=show;
}
  var host=document.getElementById('bfs-showcase');
  if(host&&'IntersectionObserver' in window&&location.hash!=='#features'){var wait=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){wait.disconnect();boot()}},{rootMargin:'0px 0px 200px 0px'});wait.observe(host)}else boot();
})();
