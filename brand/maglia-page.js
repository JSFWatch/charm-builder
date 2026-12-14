/* Maglia brand sections for jsfwatch.com/maglia. Loaded by the Maglia store page's Page Header Code Injection. */
(function(){
  if(!document.getElementById('mg-css')){var st=document.createElement('style');st.id='mg-css';st.textContent="\n.mg{--notte:#0E1B34;--oro:#C9A45C;--oro-scuro:#7A5C24;--avorio:#F6F1E7;--ink-muted:#5A6170;--hair:rgba(14,27,52,.14);\n  font-family:Inter,system-ui,-apple-system,sans-serif;color:var(--notte);-webkit-font-smoothing:antialiased}\n.mg *{box-sizing:border-box}\n.mg-in{max-width:1180px;margin:0 auto;padding:0 6vw}\n.mg-serif{font-family:\"Cormorant Garamond\",Georgia,serif}\n.mg-eye{font-size:12px;font-weight:500;letter-spacing:.28em;text-transform:uppercase;margin:0 0 18px}\n.mg-btns{display:flex;gap:14px;flex-wrap:wrap}\n.mg-btn{font-family:Inter,system-ui,sans-serif;font-size:14px;font-weight:500;letter-spacing:.04em;text-decoration:none!important;padding:18px 32px;border-radius:45px 0;display:inline-block;transition:background .2s,color .2s,border-color .2s}\n/* hero */\n.mg-hero{background:var(--notte);color:var(--avorio);padding:72px 0}\n.mg-hero .mg-in{display:grid;grid-template-columns:1.05fr .95fr;gap:64px;align-items:center}\n.mg-logo{display:block;width:300px;max-width:70%;height:auto;margin:0 0 34px}\n.mg-hero h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;font-size:clamp(38px,4.6vw,60px);line-height:1.04;letter-spacing:0;text-transform:none;color:var(--avorio);margin:0 0 14px}\n.mg-tag{font-family:\"Cormorant Garamond\",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(24px,2.6vw,32px);color:var(--oro);margin:0 0 22px}\n.mg-hero p.mg-body{font-size:17px;line-height:1.65;color:#D9D3C6;margin:0 0 26px;max-width:32em}\n.mg-price{font-size:13px;letter-spacing:.06em;color:var(--avorio);margin:0 0 30px}\n.mg-pri{background:var(--oro);color:var(--notte)!important;border:1px solid var(--oro)}\n.mg-pri:hover{background:#DDBB78;border-color:#DDBB78}\n.mg-sec{background:transparent;color:var(--avorio)!important;border:1px solid rgba(246,241,231,.5)}\n.mg-sec:hover{border-color:var(--oro);color:var(--oro)!important}\n.mg-photo{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:45px 0;background:#fff}\n/* how it works */\n.mg-how{background:var(--avorio);padding:80px 0}\n.mg-how .mg-eye,.mg-gift .mg-eye,.mg-shop .mg-eye{color:var(--oro-scuro)}\n.mg-h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;font-size:clamp(32px,3.4vw,46px);line-height:1.08;letter-spacing:0;text-transform:none;color:var(--notte);margin:0 0 40px}\n.mg-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid var(--hair)}\n.mg-step{padding:30px 32px 6px 0}\n.mg-step+.mg-step{padding-left:32px;border-left:1px solid var(--hair)}\n.mg-num{font-family:\"Cormorant Garamond\",Georgia,serif;font-variant-numeric:lining-nums;font-size:44px;line-height:1;color:var(--oro-scuro);margin:0 0 14px}\n.mg-step h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;font-size:26px;line-height:1.15;text-transform:none;letter-spacing:0;color:var(--notte);margin:0 0 10px}\n.mg-step p{font-size:16px;line-height:1.6;color:var(--ink-muted);margin:0}\n/* bundles */\n.mg-bund{background:var(--notte);color:var(--avorio);padding:56px 0}\n.mg-bund .mg-in{display:grid;grid-template-columns:1fr 2fr;gap:48px;align-items:center}\n.mg-bund h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:600;font-size:clamp(28px,2.8vw,38px);line-height:1.1;text-transform:none;letter-spacing:0;color:var(--avorio);margin:0 0 10px}\n.mg-bund .mg-note{font-size:14px;line-height:1.6;color:#B9B4A8;margin:0}\n.mg-tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}\n.mg-tier{border:1px solid rgba(201,164,92,.55);border-radius:4px;padding:22px 20px;text-align:center}\n.mg-tier .mg-pct{font-family:\"Cormorant Garamond\",Georgia,serif;font-variant-numeric:lining-nums;font-weight:600;font-size:44px;line-height:1;color:var(--oro);margin:0 0 8px}\n.mg-tier .mg-tn{font-family:\"Cormorant Garamond\",Georgia,serif;font-style:italic;font-size:22px;color:var(--avorio);margin:0 0 4px}\n.mg-tier .mg-kc{font-family:\"Cormorant Garamond\",Georgia,serif;font-style:italic;font-size:17px;color:var(--oro);margin:6px 0 0}\n.mg-tier .mg-tc{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#B9B4A8;margin:0}\n/* gifting */\n.mg-gift{background:#fff;padding:80px 0}\n.mg-gift .mg-in{display:grid;grid-template-columns:.95fr 1.05fr;gap:64px;align-items:center}\n.mg-gift p.mg-body{font-size:17px;line-height:1.65;color:var(--ink-muted);margin:0 0 28px;max-width:32em}\n.mg-dark{background:var(--notte);color:var(--avorio)!important;border:1px solid var(--notte)}\n.mg-dark:hover{background:#1A2A4A}\n.mg-out{background:transparent;color:var(--notte)!important;border:1px solid var(--notte)}\n.mg-out:hover{border-color:var(--oro-scuro);color:var(--oro-scuro)!important}\n/* shop heading above the grid */\n.mg-shop{background:#fff;padding:64px 0 8px;text-align:center}\n.mg-shop .mg-h2{margin:0 0 10px}\n.mg-shop p{font-size:15px;line-height:1.6;color:var(--ink-muted);margin:0 auto;max-width:40em}\n.mg-fine{font-size:13px!important;margin-top:14px!important}\n@media(max-width:860px){\n  .mg-hero,.mg-how,.mg-gift{padding:48px 0}\n  .mg-in{padding:0 22px}\n  .mg-hero .mg-in,.mg-gift .mg-in,.mg-bund .mg-in{grid-template-columns:1fr;gap:32px}\n  .mg-hero .mg-in>div:last-child{order:-1}\n  .mg-logo{width:220px;margin-bottom:24px}\n  .mg-steps{grid-template-columns:1fr}\n  .mg-step,.mg-step+.mg-step{padding:22px 0;border-left:0;border-bottom:1px solid var(--hair)}\n  .mg-tiers{grid-template-columns:1fr 1fr 1fr;gap:8px}\n  .mg-tier{padding:16px 8px}\n  .mg-tier .mg-pct{font-size:34px}\n  .mg-tier .mg-tn{font-size:18px}\n  .mg-tier .mg-tc{font-size:10px;letter-spacing:.1em}\n  .mg-btn{flex:1 1 auto;text-align:center;padding:17px 20px}\n  .mg-gift .mg-in>div:first-child{order:1}\n}\n";document.head.appendChild(st);}
  var IMG='https://images.squarespace-cdn.com/content/v1/6a85a9c4619b5a5c813f618e/';
  var LOGO='https://jsfwatch.github.io/charm-builder/brand/maglia-logo-horizontal-gold.svg';
  function html(){
    return ''
    +'<section class="mg mg-hero" aria-label="Maglia by JSF Watch Co"><div class="mg-in"><div>'
      +'<img class="mg-logo" src="'+LOGO+'" alt="Maglia by JSF Watch Co" width="300" height="80">'
      +'<h1>Italian-style charm bracelets, built link by link.</h1>'
      +'<p class="mg-tag">Her name, in gold.</p>'
      +'<p class="mg-body">Pick a stainless steel, 18K gold PVD or two-tone base. Then spell a name, add her birthstone and the charms that tell her story. We build it in the order you design and ship it with a link tool.</p>'
      +'<p class="mg-price">Bases from $29, charms from $7.99, watch faces from $49</p>'
      +'<div class="mg-btns"><a class="mg-btn mg-pri" href="/charm-builder">Design yours</a><a class="mg-btn mg-sec" href="#maglia-shop">Shop the collection</a></div>'
    +'</div><div><img class="mg-photo" src="'+IMG+'a1ffc6bd-76cd-4c80-b44f-8301b770041f/maglia-bracelet-wrist.jpg?format=1000w" alt="Gold and steel Maglia charm bracelets with letter charms on a wrist"></div></div></section>'

    +'<section class="mg mg-how" aria-label="How Maglia works"><div class="mg-in">'
      +'<p class="mg-eye">How it works</p><h2 class="mg-h2">Three steps, link by link.</h2>'
      +'<div class="mg-steps">'
        +'<div class="mg-step"><p class="mg-num">01</p><h3>Choose your base</h3><p>Stainless steel for $29, 18K gold PVD or two-tone for $39. Every base has 18 links and ships with a link tool.</p></div>'
        +'<div class="mg-step"><p class="mg-num">02</p><h3>Add your links</h3><p>Letters, birthstones, hearts, faith, sports and more, from $7.99. Each charm takes the place of a plain link. Add a watch face and it tells time too.</p></div>'
        +'<div class="mg-step"><p class="mg-num">03</p><h3>We build it for you</h3><p>We put your bracelet together in the order you designed and ship it ready to wear.</p></div>'
      +'</div></div></section>'

    +'<section class="mg mg-bund" aria-label="Maglia bundles"><div class="mg-in"><div>'
      +'<h2>More links, more savings.</h2><p class="mg-note">Savings apply to the whole bracelet, base included. The builder shows your bundle as soon as you earn it. Every bracelet ships in our blue gift box, and 6 or more charms ship in our marble keepsake case.</p>'
    +'</div><div class="mg-tiers">'
      +'<div class="mg-tier"><p class="mg-pct">10%</p><p class="mg-tn">L’Inizio</p><p class="mg-tc">3+ charms</p></div>'
      +'<div class="mg-tier"><p class="mg-pct">15%</p><p class="mg-tn">La Storia</p><p class="mg-tc">6+ charms</p><p class="mg-kc">+ keepsake case</p></div>'
      +'<div class="mg-tier"><p class="mg-pct">20%</p><p class="mg-tn">Il Completo</p><p class="mg-tc">12+ charms</p><p class="mg-kc">+ keepsake case</p></div>'
    +'</div></div></section>'

    +'<section class="mg mg-gift" aria-label="Maglia gifts"><div class="mg-in">'
      +'<div><img class="mg-photo" loading="lazy" src="'+IMG+'08026faf-a1e6-4b96-8296-2ef4d6a63e7c/maglia-bracelet-studio.jpg?format=1000w" alt="Two Maglia bracelets, one spelling LOVE in gold letter charms"></div>'
      +'<div><p class="mg-eye">Gifting</p><h2 class="mg-h2" style="margin-bottom:18px">A gift she keeps adding to.</h2>'
      +'<p class="mg-body">Start with her initial and birthstone. Add a link for every birthday, graduation and anniversary after that. New charms snap in at home with the link tool that comes in every box.</p>'
      +'<p class="mg-body">For him, or anyone who would rather carry it, the Maglia keychain holds 4 charms on a swivel clasp and key ring. No wrist size to guess.</p>'
      +'<p class="mg-body">Want it to tell time? A Maglia watch face snaps in like a charm and takes the place of 6 plain links, so the size stays the same. 65 faces in gold tone or silver tone, from $49. Watch faces ship from our overseas partner, so a bracelet with one ships in 3 to 5 weeks.</p>'
      +'<div class="mg-btns"><a class="mg-btn mg-dark" href="/charm-builder">Start a bracelet</a><a class="mg-btn mg-out" href="/charm-builder?make=keychain">Build a keychain</a></div></div>'
    +'</div></section>'

    +'<section class="mg mg-shop" id="maglia-shop" aria-label="Shop Maglia"><div class="mg-in">'
      +'<p class="mg-eye">The collection</p><h2 class="mg-h2">Shop bracelets, watch faces, keychains and charms</h2>'
      +'<p>Every charm fits standard 9 mm Italian charm bracelets, so you can add to one you already own.</p>'
      +'<p class="mg-fine">Charms are popular and can sell out between your order and our build. If one does, we email you to choose: leave it out for a refund, or cancel for a full refund.</p>'
    +'</div></section>';
  }
  function add(){
    if(document.querySelector('.mg-hero')) return;
    var grid=document.querySelector('main section.product-list-section');
    if(!grid) return;
    var wrap=document.createElement('div'); wrap.className='mg-wrap'; wrap.innerHTML=html();
    grid.parentNode.insertBefore(wrap, grid);
    pad();
  }
  // the site header floats over the first section; keep the Maglia hero below it
  function pad(){
    var w=document.querySelector('.mg-wrap'); if(!w) return;
    var h=document.querySelector('header#header')||document.querySelector('header');
    var abs=h && /absolute|fixed/.test(getComputedStyle(h).position);
    w.style.paddingTop=abs ? h.offsetHeight+'px' : '0px';
    w.style.background='#fff';
  }
  window.addEventListener('resize',pad);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',add); else add();
  window.addEventListener('load',add);
  window.addEventListener('mercury:load',add);
})();
