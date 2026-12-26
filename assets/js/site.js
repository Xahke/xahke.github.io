// Xahke — site betiği. Bağımlılık yok; her blok yalnızca parçası sayfadaysa çalışır.
(function () {
  'use strict';
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  var TR = document.documentElement.lang === 'tr';
  var t = function (tr, en) { return TR ? tr : en; };
  var sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var IMG = '/assets/img/sahne/';

  // Kapılar: tıklanan kapı ekranı kaplar, sonra oyunun sayfası aynı sahneyle açılır.
  $$('.kapilar').forEach(function (k) {
    k.addEventListener('click', function (e) {
      var a = e.target.closest('.kapi');
      if (!a || sakin || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (k.classList.contains('sec')) return;
      k.classList.add('sec'); a.classList.add('on');
      if (k.closest('.oteki')) k.scrollIntoView({ block: 'start', behavior: 'smooth' });
      else scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(function () { location.href = a.href; }, 780);
    });
  });
  // Geri tuşuyla dönünce kapılar kapalı başlasın.
  addEventListener('pageshow', function (e) {
    if (e.persisted) $$('.kapilar.sec').forEach(function (k) { k.classList.remove('sec'); $$('.on', k).forEach(function (a) { a.classList.remove('on'); }); });
  });
  // Ekranda olmayan sahneler dursun (pil).
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (l) { l.forEach(function (i) { i.target.classList.toggle('durgun', !i.isIntersecting); }); });
    $$('.sahne').forEach(function (s) { io.observe(s); });
  }

  // Ekran görüntüleri: büyük görünüm.
  var shots = $$('.shots a');
  if (shots.length && window.HTMLDialogElement) {
    var d = document.createElement('dialog'), n = 0;
    d.className = 'buyuk';
    d.innerHTML = '<img alt=""><button class="once" type="button" aria-label="' + t('Önceki', 'Previous') + '">‹</button><button class="sonra" type="button" aria-label="' + t('Sonraki', 'Next') + '">›</button><button class="kapat" type="button" aria-label="' + t('Kapat', 'Close') + '">×</button>';
    document.body.append(d);
    var goster = function (i) { n = (i + shots.length) % shots.length; var g = $('img', d); g.src = shots[n].href; g.alt = $('img', shots[n]).alt; };
    shots.forEach(function (a, i) { a.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); goster(i); d.showModal(); }); });
    d.addEventListener('click', function (e) {
      var c = e.target.className;
      if (c === 'once') goster(n - 1); else if (c === 'sonra') goster(n + 1); else if (e.target.tagName !== 'IMG') d.close();
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') goster(n - 1); if (e.key === 'ArrowRight') goster(n + 1); });
    var x0 = null;
    d.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    d.addEventListener('touchend', function (e) { var f = e.changedTouches[0].clientX - x0; if (Math.abs(f) > 50) goster(n + (f < 0 ? 1 : -1)); });
  }

  // Tanıtım videosu: oynat'a basılana kadar YouTube'a istek gitmiyor.
  $$('.trailer[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe'), b = document.createElement('div');
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
      f.title = a.dataset.title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      b.className = 'trailer'; b.appendChild(f); a.replaceWith(b); f.focus();
    });
  });

  // Granny's Food Truck: fişteki sırayla burger yap.
  var B = $('.burger');
  if (B) {
    var M = { alt: t('Alt ekmek', 'Bottom bun'), kofte: t('Köfte', 'Patty'), kasar: t('Kaşar', 'Cheddar'), domates: t('Domates', 'Tomato'), sogan: t('Soğan', 'Onion'), marul: t('Marul', 'Lettuce'), ust: t('Üst ekmek', 'Top bun') };
    var S = [
      [t('Klasik burger', 'Classic burger'), 'alt kofte kasar domates marul ust'],
      [t('Soğanlı burger', 'Onion burger'), 'alt marul kofte sogan domates ust'],
      [t('Peynirli burger', 'Cheeseburger'), 'alt kofte kasar kofte kasar ust'],
      [t('Bahçe burger', 'Garden burger'), 'alt marul domates sogan marul ust'],
      [t('Ninenin özeli', 'Grandma’s special'), 'alt kofte kasar sogan domates marul ust']
    ];
    var fis = $('.fis', B), yig = $('.yigin', B), dur = $('.durum', B), sip = 0, adim = 0, tarif = [], servis = 0, bekle = false;
    var isaretle = function () { $$('li', fis).forEach(function (l, i) { l.className = i < adim ? 'ok' : i === adim ? 'sira' : ''; }); };
    var siparis = function () {
      var s = S[sip++ % S.length]; tarif = s[1].split(' '); adim = 0; bekle = false; yig.innerHTML = '';
      B.classList.remove('oldu', 'git');
      fis.innerHTML = '<h3>' + s[0] + '</h3><ol style="margin:0;padding:0;list-style:none">' + tarif.map(function (m) { return '<li>' + M[m] + '</li>'; }).join('') + '</ol>';
      fis.classList.remove('yeni'); void fis.offsetWidth; fis.classList.add('yeni'); isaretle();
    };
    var tz = $('.tezgah', B);
    tz.innerHTML = ['domates', 'alt', 'marul', 'ust', 'kofte', 'sogan', 'kasar'].map(function (m) { return '<button type="button" data-m="' + m + '"><img src="' + IMG + m + '.webp" alt="" width="84" height="30">' + M[m] + '</button>'; }).join('');
    tz.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || bekle) return;
      if (b.dataset.m !== tarif[adim]) {
        b.classList.remove('hata'); void b.offsetWidth; b.classList.add('hata');
        dur.textContent = t('Sırada ' + M[tarif[adim]].toLocaleLowerCase('tr') + ' var.', 'Next up: ' + M[tarif[adim]].toLowerCase() + '.'); return;
      }
      var g = new Image(); g.src = IMG + b.dataset.m + '.webp'; g.alt = ''; yig.append(g); adim++; isaretle();
      if (adim < tarif.length) { dur.textContent = t('Güzel, devam et.', 'Nice, keep going.'); return; }
      bekle = true; servis++; B.classList.add('oldu');
      dur.textContent = t('Nine bayıldı! Servis edilen burger: ' + servis, 'Grandma loves it! Burgers served: ' + servis);
      setTimeout(function () { B.classList.add('git'); setTimeout(siparis, 600); }, 1500);
    });
    siparis();
  }

  // Hurda Efsane: süngerle ovala, altından temiz araba çıksın.
  var Y = $('.yikama');
  if (Y) {
    var A = $('.arac', Y), c = $('canvas', A), x = c.getContext('2d', { willReadFrequently: true }), sp = $('.sunger', A), kir = new Image(), tam = 1, say = 0, son = null, dug = $('.btn', Y), soz = $('p', Y), bas = $('h2', Y), ilk = [bas.textContent, soz.textContent, dug.textContent], calis = false;
    var kalan = function () { var v = x.getImageData(0, 0, 894, 678).data, k = 0; for (var i = 3; i < v.length; i += 388) if (v[i] > 40) k++; return k || 1; };
    var kirlet = function () { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 894, 678); x.drawImage(kir, 0, 0, 894, 678); tam = kalan(); son = null; Y.classList.remove('temiz'); bas.textContent = ilk[0]; soz.textContent = ilk[1]; dug.textContent = ilk[2]; };
    var bitti = function () { calis = false; Y.classList.add('temiz'); bas.textContent = t('Pırıl pırıl oldu.', 'Good as new.'); soz.textContent = t('Oyunda sırada pas, kaporta, motor, lastik ve boya var.', 'In the game, the rust, dents, engine, tires and paint come next.'); dug.textContent = t('Yine kirlet', 'Get it dirty again'); };
    var sur = function (X, Z) {
      x.globalCompositeOperation = 'destination-out'; x.lineWidth = 125; x.lineCap = 'round'; x.beginPath();
      x.moveTo(son ? son[0] : X - 1, son ? son[1] : Z); x.lineTo(X, Z); x.stroke(); son = [X, Z];
      sp.style.left = X / 8.94 + '%'; sp.style.top = Z / 6.78 + '%';
      if (++say % 4 === 0 && !sakin) {
        var k = document.createElement('i'), r = 10 + Math.random() * 24; k.className = 'kopuk';
        k.style.cssText = 'left:' + X / 8.94 + '%;top:' + Z / 6.78 + '%;width:' + r + 'px;height:' + r + 'px;--x:' + (Math.random() * 120 - 60) + 'px;--y:' + (-40 - Math.random() * 80) + 'px';
        A.append(k); setTimeout(function () { k.remove(); }, 900);
      }
      if (say % 12 === 0 && kalan() / tam < .32) bitti();
    };
    kir.onload = kirlet; kir.src = IMG + 'pasli.webp';
    A.addEventListener('pointermove', function (e) {
      if (calis || Y.classList.contains('temiz')) return;
      var r = A.getBoundingClientRect(), z = r.width / 894; sur((e.clientX - r.left) / z, (e.clientY - r.top) / z);
    });
    A.addEventListener('pointerleave', function () { son = null; });
    dug.addEventListener('click', function () {
      if (Y.classList.contains('temiz')) return kirlet();
      if (calis) return; if (sakin) return bitti();
      var p = 0; calis = true; son = null;
      (function f() { if (!calis) return; p += .0075; if (p >= 1) return bitti(); sur(447 + 430 * Math.sin(p * 40), 60 + 560 * p); requestAnimationFrame(f); })();
    });
  }

  // Pro Football Agency: tavanı bilmeden maaş iste.
  var K = $('.masa');
  if (K) {
    var R = $('input', K), T = $('.tutar', K), tp = $('.tepki', K), bt = $('button', K), tavan, bit;
    var para = function (v) { return '€' + (+v).toLocaleString(TR ? 'tr' : 'en'); };
    var yeni = function () { tavan = 14000 + Math.floor(Math.random() * 36) * 500; bit = false; R.disabled = false; K.classList.remove('imzali', 'kalkti'); bt.textContent = t('Teklifi ver', 'Make the offer'); };
    yeni(); R.addEventListener('input', function () { T.textContent = para(R.value); });
    bt.addEventListener('click', function () {
      if (bit) { yeni(); tp.textContent = t('Yeni oyuncu, yeni kulüp. Tavan da değişti.', 'New player, new club. The ceiling has changed too.'); return; }
      var v = +R.value;
      if (v > tavan && v <= tavan * 1.25) { tp.textContent = t('“Bu bizi aşar.” Biraz inersen imzalayacaklar.', '“That is beyond us.” Come down a little and they will sign.'); return; }
      bit = true; R.disabled = true; bt.textContent = t('Yeniden otur', 'Sit down again');
      if (v > tavan) { K.classList.add('kalkti'); tp.textContent = t('Kulüp masadan kalktı. Tavanları ' + para(tavan) + ' idi.', 'The club walked away. Their ceiling was ' + para(tavan) + '.'); }
      else { K.classList.add('imzali'); tp.textContent = v > tavan * .93 ? t('İmzalandı. Neredeyse son kuruşuna kadar aldın.', 'Signed. You got almost every cent they had.') : t('İmzalandı. Ama ' + para(tavan) + ' ödemeye razıydılar.', 'Signed. But they were ready to pay ' + para(tavan) + '.'); }
    });
  }
})();
