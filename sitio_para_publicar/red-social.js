(function(){
  var SB_URL = 'https://qrwhuhvqfpjgzmeodzud.supabase.co';
  var SB_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyd2h1aHZxZnBqZ3ptZW9kenVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxMjkzNjgsImV4cCI6MjExMjcwNTM2OH0.KOJ3EgOgntlBhDgT2kZJIMvVWq3hslXAOuv8SGqYhYU';
  var sb = null, me = null, myColor = localStorage.getItem('raydig_social_color') || 'w';
  var BAD = ['mierda','puta','puto','culo','carajo','joder','verga','cono','concha','ctm','culiao','pene','vagina','sexo','porno','orgasmo','masturbar','violacion','idiota','imbecil','estupido','hijo de puta','hdp','wn','ql','conchetumadre'];
  function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/@/g,'a').replace(/\$/g,'s').replace(/5/g,'s').replace(/7/g,'t').replace(/\+/g,'t'); }
  var BAD_SET = {};
  BAD.forEach(function(w){ var nw = norm(w); if(nw.indexOf(' ') < 0) BAD_SET[nw] = true; });
  function badTokens(s){
    return norm(s).split(/[^a-z0-9]+/).filter(function(t){ return !!BAD_SET[t]; });
  }
  function isBad(s){
    var n = norm(s);
    if(n.indexOf('hijo de puta') >= 0) return true;
    return badTokens(s).length > 0;
  }
  function censor(s){
    return String(s||'').replace(/[A-Za-zÀ-ÿ0-9@$+]+/g, function(tok){
      return BAD_SET[norm(tok)] ? '*'.repeat(tok.length) : tok;
    });
  }
  function hasPhone(s){
    var m = String(s||'').match(/\+?\d[\d\s\-()]{6,}\d/g) || [];
    return m.some(function(x){ return x.replace(/\D/g,'').length >= 8; });
  }
  function rich(s){
    return esc(censor(s)).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#1263b3;font-weight:900;text-decoration:underline">$1</a>').replace(/(^|\s)#([\wÁÉÍÓÚñáéíóú]+)/g, '$1<span class="hashtag">#$2</span>');
  }
  var ROOMS = {
    social: { name: '🌍 Todos juntos', note: '🌍 <b>Todos juntos</b>: un chat para todos y para toda la vida 💖 Conoce gente del mundo entero. 🔒 Teléfonos solo por <b>mensaje privado</b>.' },
    juego: { name: '♛ Sala de juego', note: '♛ <b>Sala de juego</b>: encuentra rival en los juegos de RAYDIG, presume tu racha y reta una partida. ¡Que empiece! ⚔️' },
    amigas: { name: '💅 Solo amigas', note: '💅 <b>Solo amigas</b>: un espacio pensado para amigas, con buena onda y respeto siempre 💖 Sé respetuosa y haz nuevas amigas.' },
    amigos: { name: '💖 Amigos', note: '💖 <b>Amigos</b>: conoce gente nueva, preséntate y luego abre un <b>mensaje privado</b> 💬 con quien quieras seguir conversando.' },
    musica: { name: '🎵 Música y arte', note: '🎵 <b>Música y arte</b>: comparte tu canción favorita, tu artista y tu buena vibra con el mundo 🎶' },
    deportes: { name: '⚽ Deportes', note: '⚽ <b>Deportes</b>: fútbol, básquet y toda tu pasión deportiva. ¡Vamos, campeón! 🏆' },
    tecnologia: { name: '💻 Tecnología', note: '💻 <b>Tecnología</b>: programación, Python y todo lo tech. ¡Aprendamos juntos! 🐍' },
    animales: { name: '🐾 Mundo Animal', note: '🐾 <b>Mundo Animal</b>: el espacio animalista 💖 Mascotas, adopción y amor por todos los animales. ¡Cuéntaselo al mundo! 🐶🐱' },
    videos: { name: '🎬 Videos y Reels', note: '🎬 <b>Videos y Reels</b>: comenta los videos de la comunidad, comparte tus favoritos y descubre creadores 📺' },
    foto: { name: '📸 Fotografía', note: '📸 <b>Fotografía</b>: comparte tus fotos, consejos de luz y encuadre 📷 ¡Muéstranos tu arte!' },
    arte: { name: '🎨 Arte y creatividad', note: '🎨 <b>Arte y creatividad</b>: dibujo, pintura, manualidades y todo lo que imagines ✨' },
    libros: { name: '📚 Libros y estudio', note: '📚 <b>Libros y estudio</b>: recomienda lecturas, resume capítulos y estudiemos juntos 📖' },
    cocina: { name: '🍳 Cocina y recetas', note: '🍳 <b>Cocina y recetas</b>: del plato típico familiar a la receta viral 😋 ¡A cocinar!' },
    viajes: { name: '✈️ Viajes y turismo', note: '✈️ <b>Viajes y turismo</b>: destinos de Chile 🇨🇱, Venezuela 🇻🇪 y el mundo 🌍 ¡Cuéntanos tu próxima aventura!' },
    amor: { name: '💘 Amor y relaciones', note: '💘 <b>Amor y relaciones</b>: historias, consejos y buena onda con respeto siempre 💖' },
    humor: { name: '😂 Humor y memes', note: '😂 <b>Humor y memes</b>: ríete con la comunidad… con respeto, sin burlarse de nadie 🤣' },
    gamers: { name: '🎮 Gamers', note: '🎮 <b>Gamers</b>: videojuegos, torneos y retos 🎯 ¡Encuentra tu equipo!' },
    emprende: { name: '💼 Emprendedores', note: '💼 <b>Emprendedores</b>: negocios, ventas y consejos para crecer 🚀 Con respeto, nada de spam' },
    bienestar: { name: '🧘 Bienestar y salud', note: '🧘 <b>Bienestar y salud</b>: hábitos sanos, ánimo y apoyo mutuo 💚 Esto no reemplaza consejo médico' },
    fe: { name: '🙏 Fe y esperanza', note: '🙏 <b>Fe y esperanza</b>: un espacio de paz, gratitud y buenas palabras para todas las personas 🕊️' },
    autos: { name: '🚗 Autos y motos', note: '🚗 <b>Autos y motos</b>: fierros, rutas y consejos de manejo con seguridad ⚠️' },
    karaoke: { name: '🎤 Karaoke y canto', note: '🎤 <b>Karaoke y canto</b>: canta, comparte tu canción y aplaude a los demás 👏' },
    familia: { name: '👨‍👩‍👧 Familia', note: '👨‍👩‍👧 <b>Familia</b>: crianza, abuelos, anécdotas y unión familiar 💖' },
    estudiantes: { name: '🎓 Estudiantes', note: '🎓 <b>Estudiantes</b>: tareas, estudio en grupo y motivación para aprender 📚' },
    idiomas: { name: '🗣️ Idiomas e intercambio', note: '🗣️ <b>Idiomas</b>: practica español, inglés y más con personas del mundo 🌍' },
    moda: { name: '👗 Moda y belleza', note: '👗 <b>Moda y belleza</b>: estilo, tendencias y consejos con respeto ✨' },
    fitness: { name: '🏋️ Fitness', note: '🏋️ <b>Fitness</b>: ejercicio, rutinas y motivación diaria 💪 ¡A moverse!' },
    eventos: { name: '🎉 Eventos y fiestas', note: '🎉 <b>Eventos y fiestas</b>: cumpleaños, celebraciones y panoramas 🎂 ¡A celebrar!' },
    ayuda: { name: '❓ Ayuda y soporte', note: '❓ <b>Ayuda y soporte</b>: dudas sobre RAYDIG Social, el juego o tu perfil. ¡Te ayudamos! 🛡️' },
    avisos: { name: '📢 Avisos oficiales', note: '📢 <b>Avisos oficiales</b> de la comunidad RAYDIG: novedades, recuerdas y anuncios importantes 📌' },
    actualidad: { name: '📰 Actualidad', note: '📰 <b>Actualidad</b>: comenta las noticias de Chile 🇨🇱, Venezuela 🇻🇪 y el mundo 🌍 con respeto 💛 ¡Tu opinión cuenta!' }
  };
  var currentRoom = 'social';
  /* ===== Adiccion total: XP, niveles, recompensa diaria y retos del dia ===== */
  var XP_LEVELS = ['🌱 Recién llegado','💬 Conversador','🔥 Estrella RAYDIG','💖 Imán de amigos','♛ Campeón RAYDIG','👑 Leyenda RAYDIG'];
  var RETOS = [
    { txt: 'Envía 3 mensajes en las salas 💬', key: 'msg', target: 3 },
    { txt: 'Publica 1 foto o video 📸🎥', key: 'photo', target: 1 },
    { txt: 'Haz 1 amigo nuevo 💖', key: 'friend', target: 1 },
    { txt: 'Invita a 1 amigo con tu enlace 💌', key: 'invite', target: 1 },
    { txt: 'Publica 1 mensaje lindo en el muro ✍️', key: 'post', target: 1 },
    { txt: 'Reacciona a 3 mensajes ❤️🔥', key: 'react', target: 3 }
  ];
  function xpDayKey(){ return 'raydig_xpday_' + new Date().toISOString().slice(0,10); }
  function xpGet(){ try{ return parseInt(localStorage.getItem('raydig_xp') || '0', 10) || 0; }catch(e){ return 0; } }
    var deferredInstallPWA = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); deferredInstallPWA = e;
    var bInst = document.getElementById('installAppBtn'); if(bInst) bInst.textContent = '📲 Instalar app RAYDIG';
  });
  function installRaydigApp(){
    if(deferredInstallPWA){ try{ deferredInstallPWA.prompt(); }catch(e){} try{ deferredInstallPWA.userChoice.then(function(){}); }catch(e){} deferredInstallPWA = null; return; }
    if(/iphone|ipad|ipod/i.test(navigator.userAgent || '')) xpToast('🍎 iPhone: toca Compartir ⬆️ → "Agregar a pantalla de inicio" 📱');
    else xpToast('🤖 Android: abre Chrome ⋮ → "Instalar app" y queda como WhatsApp 📱');
  }
  var installAppBtnEl = document.getElementById('installAppBtn');
  if(installAppBtnEl) installAppBtnEl.addEventListener('click', installRaydigApp);
  var installIosBtnEl = document.getElementById('installIosBtn2');
  if(installIosBtnEl) installIosBtnEl.addEventListener('click', function(){ xpToast('🍎 iPhone: Compartir ⬆️ → "Agregar a pantalla de inicio" 📱 ¡Queda como app!'); });
function xpToast(msg){
    var t = document.getElementById('xpToast');
    if(!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(function(){ t.classList.remove('show'); }, 3600);
  }
  function retoHoy(){
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    return RETOS[doy % RETOS.length];
  }
  function missionsGet(){
    try{ return JSON.parse(localStorage.getItem(xpDayKey()) || '{}'); }catch(e){ return {}; }
  }
  function missionDone(key, n){
    var m = missionsGet();
    m[key] = (m[key] || 0) + (n || 1);
    try{ localStorage.setItem(xpDayKey(), JSON.stringify(m)); }catch(e){}
    var reto = retoHoy();
    if(reto.key === key && m[key] >= reto.target && !m._rewarded){
      m._rewarded = true;
      try{ localStorage.setItem(xpDayKey(), JSON.stringify(m)); }catch(e){}
      xpAdd(30, true);
      xpToast('🏆 ¡Reto del día completado! +30 XP 💎');
    }
    renderXp();
  }
  function xpAdd(n, silent){
    var before = Math.floor(xpGet() / 100);
    var total = xpGet() + n;
    try{ localStorage.setItem('raydig_xp', String(total)); }catch(e){}
    var after = Math.floor(total / 100);
    renderXp();
    if(sb && me){
      sb.rpc('raydig_add_xp', { p_points: n }).then(function(r){
        if(!r.error && typeof r.data === 'number'){
          try{ localStorage.setItem('raydig_xp', String(r.data)); }catch(e){}
          renderXp();
        }
      }).catch(function(){});
    }
    if(after > before) xpToast('🎉 ¡SUBISTE DE NIVEL! Ahora eres ' + XP_LEVELS[Math.min(after, XP_LEVELS.length - 1)] + ' 👑');
  }
  function renderXp(){
    var lvlEl = document.getElementById('xpLevel'), bar = document.getElementById('xpBarIn'), txt = document.getElementById('xpText'), retoEl = document.getElementById('retoDia');
    if(!lvlEl) return;
    var xp = xpGet();
    var lvl = Math.min(Math.floor(xp / 100), XP_LEVELS.length - 1);
    lvlEl.textContent = XP_LEVELS[lvl] + ' · Nivel ' + (Math.floor(xp / 100) + 1);
    if(bar) bar.style.width = (xp % 100) + '%';
    if(txt) txt.textContent = xp + ' XP en total · ' + (xp % 100) + ' / 100 XP para el siguiente nivel';
    if(retoEl){
      var reto = retoHoy();
      var m = missionsGet();
      var done = (m[reto.key] || 0) >= reto.target;
      retoEl.innerHTML = esc(reto.txt) + ' <span class="' + (done ? 'mission-done' : '') + '">(' + Math.min(m[reto.key] || 0, reto.target) + '/' + reto.target + (done ? ' ✅ +30 XP' : '') + ')</span>';
    }
  }
  async function claimDaily(){
    var msg = document.getElementById('xpMsg2') || document.getElementById('xpMsg');
    if(!sb || !me){ if(msg) msg.textContent = '⏳ Espera a conectar…'; return; }
    var r = await sb.rpc('raydig_daily_reward');
    if(!r.error && r.data){
      try{ localStorage.setItem('raydig_xp', String(r.data.xp)); }catch(e){}
      renderXp();
      if(r.data.granted){
        if(msg) msg.textContent = '🎁 ¡Recompensa diaria cobrada! +50 XP 💎 Total: ' + r.data.xp + ' XP';
        xpToast('🎁 Recompensa diaria +50 XP 💎');
      }else{
        if(msg) msg.textContent = '🎁 Ya cobraste hoy (el servidor lo recuerda 🛡️). ¡Vuelve mañana! ⏰';
      }
      return;
    }
    if(msg) msg.textContent = '😅 No se pudo cobrar ahora. Inténtalo en unos segundos.';
  }
  function setupDaily(){
    renderXp();
    ['dailyBtn', 'dailyBtn2'].forEach(function(id){
      var btn = document.getElementById(id);
      if(btn) btn.addEventListener('click', function(){ claimDaily(); });
    });
    if(sb && me){
      sb.from('user_xp').select('xp').eq('user_id', me.id).maybeSingle().then(function(r){
        if(!r.error && r.data && typeof r.data.xp === 'number'){
          try{ localStorage.setItem('raydig_xp', String(r.data.xp)); }catch(e){}
          renderXp();
        }
      }).catch(function(){});
    }
  }
  /* ===== Salas en tendencia (ultimas 24 h) ===== */
  /* ===== Configuracion: visita / registrado + publico / privado ===== */
  function setupSettings(){
    var msg = document.getElementById('cfgMsg');
    var cfgName = document.getElementById('cfgName');
    if(cfgName && !cfgName.value) cfgName.value = (nameInp.value || '').trim();
    function refreshUI(){
      var reg = myRegistered(), vis = myVisibility();
      var vb = document.getElementById('modeVisitorBtn'), rb = document.getElementById('modeRegisterBtn');
      var vp = document.getElementById('visPublicBtn'), vq = document.getElementById('visPrivateBtn');
      if(vb) vb.classList.toggle('on', !reg);
      if(rb) rb.classList.toggle('on', reg);
      if(vp) vp.classList.toggle('on', vis === 'publico');
      if(vq) vq.classList.toggle('on', vis === 'privado');
      var curAv = myAvatarEmoji();
      document.querySelectorAll('#avatarPicker button[data-avatar]').forEach(function(b){ b.classList.toggle('on', b.dataset.avatar === curAv); });
      var curTh = ''; try{ curTh = localStorage.getItem('raydig_chat_theme') || ''; }catch(e){}
      document.querySelectorAll('[data-chat-theme]').forEach(function(b){ b.classList.toggle('on', b.dataset.chatTheme === curTh); });
      if(curTh && curTh !== 'aurora') document.body.dataset.chatTheme = curTh; else delete document.body.dataset.chatTheme;
      var cuEl = document.getElementById('cfgUsername'); if(cuEl && document.activeElement !== cuEl) cuEl.value = myUsername();
      var cbEl = document.getElementById('cfgBio'); if(cbEl && document.activeElement !== cbEl) cbEl.value = myBio();
      var capEl = document.getElementById('cfgAvatarPreview'); if(capEl){ if(myAvatarUrl()) capEl.innerHTML = '<img class="disc-img" src="' + esc(myAvatarUrl()) + '" alt="Tu foto">'; else capEl.textContent = myAvatarEmoji() || 'R'; }
    }
    function setMsg(t){ if(msg) msg.textContent = t; }
    var vb = document.getElementById('modeVisitorBtn');
    if(vb) vb.addEventListener('click', async function(){
      try{ localStorage.setItem('raydig_registered', '0'); }catch(e){}
      refreshUI();
      setMsg('👁️ Ahora estás como visita: conversa igual 💬 Regístrate cuando quieras para tu insignia ✓');
      if(sb && me){ await upsertMe(); loadPeople(); }
    });
    var rb = document.getElementById('modeRegisterBtn');
    if(rb) rb.addEventListener('click', function(){
      try{ cfgName && cfgName.focus(); }catch(e){}
      setMsg('⭐ Escribe tu nombre arriba y toca “Registrarme en RAYDIG” 👇');
    });
    [['visPublicBtn','publico'],['visPrivateBtn','privado']].forEach(function(pair){
      var b = document.getElementById(pair[0]);
      if(b) b.addEventListener('click', async function(){
        try{ localStorage.setItem('raydig_visibility', pair[1]); }catch(e){}
        refreshUI();
        setMsg(pair[1] === 'privado' ? '🔒 Perfil privado activado: en Conoce gente solo se verá “perfil privado”.' : '🌍 Perfil público activado: todos pueden descubrirte y seguirte.');
        if(sb && me){ await upsertMe(); loadPeople(); }
      });
    });
    document.querySelectorAll('#avatarPicker button[data-avatar]').forEach(function(b){
      b.addEventListener('click', async function(){
        var em = b.dataset.avatar || '';
        try{ localStorage.setItem('raydig_avatar_emoji', em); }catch(e){}
        refreshUI(); updateProfileHeader();
        setMsg('🎭 ¡Tu emoji-avatar es ' + em + '! Ya luce en tus mensajes, comentarios y videos 💖');
        if(sb && me){ await upsertMe(); loadPeople(); loadVideos(); loadChat(); }
      });
    });
    document.querySelectorAll('[data-chat-theme]').forEach(function(b){
      b.addEventListener('click', async function(){
        var th = b.dataset.chatTheme || 'aurora';
        try{ localStorage.setItem('raydig_chat_theme', th); }catch(e){}
        refreshUI();
        setMsg('🎨 ¡Tu sala personalizada ya tiñe tu pantalla! Tu color solo se ve en tu navegador 💬');
        if(sb && me) await upsertMe();
      });
    });
    async function saveMyProfile(fromRegister){
      if(typeof termsAccepted === 'function' && !termsAccepted()){ openTerms(); return false; }
      var cu2 = document.getElementById('cfgUsername'); var cb2 = document.getElementById('cfgBio');
      var uname = (cu2 ? cu2.value : '').trim().toLowerCase().replace(/^@/, '').replace(/[^a-z0-9_.]/g, '').slice(0, 24);
      try{ localStorage.setItem('raydig_username', uname); localStorage.setItem('raydig_bio', (cb2 ? cb2.value : '').trim().slice(0, 150)); }catch(e){}
      if(uname){
        if(uname.length < 3){ setMsg('✍️ Tu @usuario necesita al menos 3 letras (letras, números, punto o guion bajo).'); return false; }
        if(/^(raydig|moderador|editor|admin|oficial)/.test(uname)){ setMsg('🛡️ Ese @usuario está reservado para cuentas oficiales RAYDIG.'); return false; }
        try{
          var ex = await sb.from('profiles').select('id,username').eq('username', uname).limit(5);
          var taken = (ex.data || []).filter(function(x){ return me && x.id !== me.id; });
          if(taken.length){ setMsg('😅 @' + uname + ' ya lo tiene otra persona. Prueba con otro, por ejemplo: ' + uname + '.' + Math.floor(100 + Math.random() * 900)); return false; }
        }catch(e){}
      }
      if(sb && me) await upsertMe();
      refreshUI(); updateProfileHeader(); loadPeople();
      return true;
    }
    var saveProfBtn = document.getElementById('saveProfileBtn');
    if(saveProfBtn) saveProfBtn.addEventListener('click', async function(){
      var okSave = await saveMyProfile(false);
      if(okSave){ setMsg('✓ ¡Perfil guardado! Tu foto, @usuario, bio y gustos ya se ven como en Instagram 📸'); xpToast('📸 ¡Tu perfil quedó profesional!'); loadChat(); }
    });
    var avatarRemoveBtn = document.getElementById('avatarRemoveBtn');
    if(avatarRemoveBtn) avatarRemoveBtn.addEventListener('click', async function(){
      var oldUrl = '';
      try{ oldUrl = localStorage.getItem('raydig_avatar_url') || ''; }catch(e){}
      try{ localStorage.removeItem('raydig_avatar_url'); }catch(e){}
      if(oldUrl && sb){
        try{
          var marker = '/object/public/social-media/';
          var idxP = oldUrl.indexOf(marker);
          if(idxP >= 0){
            var pth = decodeURIComponent(oldUrl.slice(idxP + marker.length).split('?')[0]);
            await sb.storage.from('social-media').remove([pth]);
          }
        }catch(e){}
      }
      refreshUI();
      try{ loginUpdatePreview(); }catch(e){}
      updateProfileHeader();
      if(sb && me) await upsertMe();
      loadPeople(); loadChat(); loadVideos();
      setMsg('🗑️ Foto eliminada. Ahora se ve tu emoji/inicial en tu perfil.');
      xpToast('🗑️ ¡Foto eliminada! Tu perfil quedó limpio ✨');
    });
    var avatarPhotoBtn = document.getElementById('avatarPhotoBtn'); var avatarFileInput = document.getElementById('avatarFileInput');
    if(avatarPhotoBtn && avatarFileInput){
      avatarPhotoBtn.addEventListener('click', function(){ avatarFileInput.click(); });
      avatarFileInput.addEventListener('change', async function(){
        var f = this.files && this.files[0]; this.value = '';
        if(!f) return;
        if(!sb || !me){ setMsg('📸 Espera un momento a que RAYDIG te conecte y vuelve a tocar tu foto.'); return; }
        setMsg('📸 Preparando tu foto…');
        try{
          var blob = f; var ext = 'jpg';
          if(f.type.indexOf('image/') === 0 && f.type !== 'image/heic' && f.type !== 'image/heif'){
            var loaded = await new Promise(function(res, rej){ var im = new Image(); var u = URL.createObjectURL(f); im.onload = function(){ res({ im: im, u: u }); }; im.onerror = rej; im.src = u; });
            var cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
            var ctx2 = cv.getContext('2d');
            var scaleCover = Math.max(512 / loaded.im.naturalWidth, 512 / loaded.im.naturalHeight);
            var bw = loaded.im.naturalWidth * scaleCover; var bh = loaded.im.naturalHeight * scaleCover;
            try{ ctx2.filter = 'blur(18px) brightness(0.92)'; }catch(e){}
            ctx2.drawImage(loaded.im, (512 - bw) / 2, (512 - bh) / 2, bw, bh);
            try{ ctx2.filter = 'none'; }catch(e){}
            var scaleFit = Math.min(512 / loaded.im.naturalWidth, 512 / loaded.im.naturalHeight);
            var fw = loaded.im.naturalWidth * scaleFit; var fh = loaded.im.naturalHeight * scaleFit;
            ctx2.drawImage(loaded.im, (512 - fw) / 2, (512 - fh) / 2, fw, fh);
            URL.revokeObjectURL(loaded.u);
            var blob2 = await new Promise(function(res){ cv.toBlob(res, 'image/jpeg', 0.82); });
            if(blob2) blob = blob2;
          } else {
            ext = (String(f.name).split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
          }
          var dpathA = me.id + '/avatar-' + Date.now() + '.' + ext;
          var upA = await sb.storage.from('social-media').upload(dpathA, blob, { contentType: blob.type || f.type || 'image/jpeg', upsert: false });
          if(upA.error){ setMsg('😅 No se pudo subir tu foto: ' + upA.error.message); return; }
          var pubA = sb.storage.from('social-media').getPublicUrl(dpathA).data.publicUrl;
          try{ localStorage.setItem('raydig_avatar_url', pubA); }catch(e){}
          await upsertMe(); refreshUI(); updateProfileHeader(); loadPeople(); loadChat();
          setMsg('📸 ¡Tu foto de perfil está puesta! Se ve junto a tu nombre en todo RAYDIG.');
          xpToast('📸 ¡Foto de perfil puesta!');
          try{ loginUpdatePreview(); }catch(e){}
        }catch(e){ setMsg('😅 Esa foto no se pudo preparar. Prueba con un JPG o PNG.'); }
      });
    }
    var regBtn = document.getElementById('registerBtn');
    if(regBtn) regBtn.addEventListener('click', async function(){
      var nm = ((cfgName && cfgName.value) || '').trim();
      if(nm.length < 2){ setMsg('✍️ Escribe tu nombre para registrarte (mínimo 2 letras).'); if(cfgName) cfgName.focus(); return; }
      if(isReservedName(nm)){ setMsg('🛡️ Ese nombre está reservado para cuentas oficiales RAYDIG. Elige otro nombre personal.'); return; }
      if(!modCheckSend(msg, nm, false)) return;
      nameInp.value = nm;
      try{
        localStorage.setItem('raydig_social_name', nm);
        localStorage.setItem('raydig_registered', '1');
      }catch(e){}
      ensureMyName();
      refreshUI();
      var okReg = await saveMyProfile(true); if(!okReg) return;
      if(sb && me) await upsertMe();
      setMsg('⭐ ¡Registrado/a, ' + nm + '! Tu insignia ✓ ya luce en Conoce gente 🎉');
      xpAdd(20);
      xpToast('⭐ ¡Bienvenido/a a RAYDIG, ' + nm + '!');
      loadPeople(); updateProfileHeader();
    });
    if(cfgName) cfgName.addEventListener('change', function(){
      var v = (cfgName.value || '').trim();
      if(v){ nameInp.value = v; try{ localStorage.setItem('raydig_social_name', v); }catch(e){} }
    });
    var adultBtn = document.getElementById('adultConfirmBtn');
    function refreshAdultBtn(){
      if(!adultBtn) return;
      if(adultOk()){ adultBtn.classList.add('on'); adultBtn.textContent = '✓ Modo adulto activado (18+)'; }
      else { adultBtn.classList.remove('on'); adultBtn.textContent = 'Confirmo que tengo 18+ años'; }
    }
    if(adultBtn) adultBtn.addEventListener('click', function(){
      try{ localStorage.setItem('raydig_adult_ok', '1'); }catch(e){}
      refreshAdultBtn();
      setMsg('🔞 Modo adulto activado en este dispositivo. Con respeto y sin abusar 🛡️');
      loadFeed(); loadVideos();
      try{ var dmBoxNow = document.getElementById('dmMsgs'); if(dmBoxNow && dmPartner) loadDM(); }catch(e){}
    });
    refreshAdultBtn();
    refreshUI();
  }
  async function loadHot(){
    var box = document.getElementById('hotRooms');
    if(!box || !sb) return;
    var since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    var res = await sb.from('sala_messages').select('room').gte('created_at', since).limit(800);
    if(res.error || !res.data){
      box.innerHTML = '<div class="empty">🔥 La fiebre se mide en unos segundos…</div>';
      return;
    }
    var counts = {};
    res.data.forEach(function(r){ counts[r.room] = (counts[r.room] || 0) + 1; });
    var sorted = Object.keys(counts).sort(function(a,b){ return counts[b] - counts[a]; }).filter(function(r){ return ROOMS[r]; });
    if(!sorted.length){
      box.innerHTML = '<div class="empty">🔥 Todavía sin fiebre hoy.<br>¡Sé tú quien encienda la primera sala! 🚀</div>';
      return;
    }
    var max = counts[sorted[0]] || 1;
    box.innerHTML = sorted.slice(0, 5).map(function(r){
      var pct = Math.max(8, Math.round(counts[r] / max * 100));
      return '<button type="button" class="hot-row" data-hotroom="' + esc(r) + '"><span style="font-weight:950;min-width:118px">' + esc(ROOMS[r].name) + '</span><span class="hot-bar"><span class="hot-bar-in" style="display:block;width:' + pct + '%"></span></span><b>' + counts[r] + '</b></button>';
    }).join('') + '<p style="font-size:12px;font-weight:800;color:#8aa3c2;margin:6px 0 0">🔥 Mensajes de las últimas 24 h · Toca para entrar</p>';
    box.querySelectorAll('[data-hotroom]').forEach(function(b){
      b.addEventListener('click', function(){ setCurrentRoom(b.dataset.hotroom); });
    });
  }
  /* ===== Rompehielos IA ===== */
  var ICE = {
    social: ['💬 ¡Hola a todos! Soy nuevo aquí 🌍 ¿De qué país me escriben? Cuéntenme algo bonito de su tierra 💖','🌍 Pregunta seria: ¿cuál es la comida más rica de tu país? 😋 ¡Empiezo yo en los comentarios!'],
    juego: ['🎮 ¡Busco rival para jugar en RAYDIG! ¿Quién se anima a un duelo épico? ⚔️','🔥 Si ganas, te presumo en la sala. Si pierdes… ¡revancha inmediata! ♛ ¿Jugamos?'],
    amigas: ['💅 ¡Hola, amigas! 💖 Cuéntenme: ¿qué es lo más bonito que les pasó esta semana? ✨','🌸 Nueva por aquí: ¿de qué país son? Quiero conocerlas a todas 💖'],
    amigos: ['💖 ¡Hola! Quiero hacer amigos nuevos 🌍 ¿Quién se presenta primero? Yo empiezo: ¡holaaaaa! 👋','✨ Si llegaste hasta aquí, ya somos casi amigos 💬 ¡Salúdame con tu nombre y país!'],
    musica: ['🎵 Canción que repites sin parar últimamente… ¡yo primero! 🎶 Suéltala aquí 👇','🎧 Modo debate: ¿la mejor canción de todos los tiempos? ¡Defiende tu elección! 🔥'],
    deportes: ['⚽ Pregunta de campeón: ¿cuál es tu equipo y por qué lo amas? 🏆','🔥 ¡A debatir con respeto! El mejor jugador de la historia es… ¡los leo! 👀'],
    tecnologia: ['💻 ¿Python o JavaScript para empezar? 🐍 ¡Denme su opinión con un ejemplo!','🚀 Si aprendieras UNA habilidad tech este mes, ¿cuál sería? ¡Yo aprendo Python!'],
    actualidad: ['📰 ¿Qué noticia de hoy te sorprendió más? 🇨🇱🇻🇪🌍 ¡Coméntala con respeto!','🌦️ ¿Cómo está el tiempo donde vives? ¡Reporte mundial en vivo! 🌍'],
    animales: ['🐾 ¡Sube la foto de tu mascota! 🐶🐱 ¿Cómo se llama y qué travesura hizo hoy? 😂','💖 Respeto total a los animales: ¿adoptaste o te adoptaron ellos a ti? 🐾 ¡Cuéntalo!']
  };
  function icebreaker(){
    var list = ICE[currentRoom] || ICE.social;
    var txt = list[Math.floor(Math.random() * list.length)];
    var inp = document.getElementById('chatInput');
    var lbl = document.getElementById('iceTxt');
    if(inp){ inp.value = txt.slice(0,160); inp.focus(); }
    if(lbl) lbl.textContent = '✨ ¡Listo! Revísalo y toca Enviar 💬';
  }
  /* ===== Moderador RAYDIG: advertencias, silencio temporal y anti-spam ===== */
  var MOD_REMINDERS = [
    '🛡️ Moderador RAYDIG: todo con respeto 💛 Trata a los demás como quieres que te traten a ti.',
    '📢 Recordatorio: los números de teléfono solo se comparten por mensaje privado 🔒 ¡Por tu seguridad!',
    '💌 Invita a tus amigos con tu enlace personal (100% confidencial) y hagan crecer la sala 🌍',
    '🎮 ¿Buscas rival? Anda a la Sala de juego y reta una partida en los juegos de RAYDIG ⚔️',
    '💬 “Todos somos desconocidos, hasta que nace una bonita amistad” — saluda, preséntate y haz un amigo nuevo hoy ❤️',
    '🚫 Cero insultos, cero spam: el Moderador vigila 24/7 para una comunidad con buena onda 💛'
  ];
  var modIdx = 0;
  setInterval(function(){
    modIdx = (modIdx + 1) % MOD_REMINDERS.length;
    var bar = document.getElementById('modBar');
    if(bar) bar.textContent = MOD_REMINDERS[modIdx];
  }, 14000);
  function modStrikes(){ try{ return parseInt(localStorage.getItem('raydig_mod_strikes') || '0', 10) || 0; }catch(e){ return 0; } }
  function modSaveStrikes(n){ try{ localStorage.setItem('raydig_mod_strikes', String(n)); }catch(e){} }
  function modMuted(){ try{ return (parseInt(localStorage.getItem('raydig_mod_mute') || '0', 10) || 0) > Date.now(); }catch(e){ return false; } }
  function modMuteLeft(){ try{ return Math.max(0, Math.ceil(((parseInt(localStorage.getItem('raydig_mod_mute') || '0', 10) || 0) - Date.now()) / 1000)); }catch(e){ return 0; } }
  function modStatusUpdate(){
    var el = document.getElementById('modStatus');
    if(!el) return;
    if(modMuted()) el.textContent = '⏸️ Silencio temporal: ' + modMuteLeft() + ' s · El respeto va primero 💛';
    else el.textContent = '🟢 Moderador activo ahora';
  }
  setInterval(modStatusUpdate, 1000);
  var modTimes = [];
  function modFlood(){
    var now = Date.now();
    modTimes = modTimes.filter(function(t){ return now - t < 20000; });
    if(modTimes.length >= 5) return true;
    modTimes.push(now);
    return false;
  }
  function modBlock(warnEl, baseMsg){
    var n = modStrikes() + 1;
    modSaveStrikes(n);
    if(n >= 3){
      try{ localStorage.setItem('raydig_mod_mute', String(Date.now() + 60000)); }catch(e){}
      modSaveStrikes(0);
      if(warnEl) warnEl.textContent = '🛡️ Moderador RAYDIG: 3/3 advertencias. Silencio temporal de 60 segundos. Todo con respeto, campeón 💛';
    }else{
      if(warnEl) warnEl.textContent = '🛡️ Moderador RAYDIG: ' + baseMsg + ' Advertencia ' + n + '/3.';
    }
    modStatusUpdate();
    return true;
  }
  function modCheckSend(warnEl, txt, allowPhone){
    if(modMuted()){ if(warnEl) warnEl.textContent = '⏸️ Moderador RAYDIG: estás en silencio temporal (' + modMuteLeft() + ' s). Todo con respeto 💛'; return false; }
    if(isBad(txt)) return !modBlock(warnEl, 'Mensaje bloqueado: cero lenguaje ofensivo, discriminatorio o sexual.');
    if(!allowPhone && hasPhone(txt)) return !modBlock(warnEl, 'Por tu seguridad no se publican teléfonos en público. Solo por mensaje privado 🔒.');
    var links = (String(txt).match(/https?:\/\//g) || []).length;
    if(links >= 3) return !modBlock(warnEl, 'Demasiados enlaces seguidos (spam). Comparte con respeto 💛.');
    if(modFlood()) return !modBlock(warnEl, 'Estás escribiendo muy rápido (anti-spam). Respira y sigue con buena onda 💛.');
    return true;
  }
  function esc(s){ return String(s||'').replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function flag(cc){
    if(!cc || cc.length !== 2) return '';
    var up = cc.toUpperCase();
    return String.fromCodePoint(0x1F1E6 + (up.charCodeAt(0) - 65), 0x1F1E6 + (up.charCodeAt(1) - 65)) + ' ';
  }
  function disc(color, name, emoji, url){
    /* Avatar: tu foto si la tienes; si no, tu emoji; si no, tu inicial */
    var cls = (color === 'r' || color === 'b') ? color : 'w';
    if(url) return '<span class="disc ' + cls + '"><img class="disc-img" src="' + esc(url) + '" alt="" loading="lazy"></span>';
    if(emoji) return '<span class="disc ' + cls + '">' + esc(emoji) + '</span>';
    var first = ([...(String(name || '?').trim())][0] || '?').toUpperCase();
    return '<span class="disc ' + cls + '">' + esc(first) + '</span>';
  }
  /* Iconos originales RAYDIG (SVG propio, trazo unico) */
  var SVG_HEART = '<svg class="ric" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5S4 15.5 4 9.8C4 6.9 6.2 5 8.6 5c1.4 0 2.7.7 3.4 1.8C12.7 5.7 14 5 15.4 5 17.8 5 20 6.9 20 9.8c0 5.7-8 10.7-8 10.7Z"/></svg>';
  var SVG_CHAT = '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7 7 0 0 1-7 7H6.5L4 21v-9a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7Z"/><circle cx="8.5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="12.5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="16.5" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>';
  var SVG_SHARE = '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="5.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="M8.2 10.8l7-4M8.2 13.2l7 4"/></svg>';
  var ICONS_STORY = {
    top: '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z"/></svg>',
    xmas: '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l5 6h-3l4 5H6l4-5H7Z"/><path d="M12 14v6M9 21h6"/></svg>',
    news: '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h13v16H5z"/><path d="M8 8h7M8 12h7M8 16h5"/></svg>',
    musica: '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
    animal: '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="16.5" rx="4.8" ry="3.8"/><circle cx="5.2" cy="11.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="9" cy="8.2" r="1.9" fill="currentColor" stroke="none"/><circle cx="15" cy="8.2" r="1.9" fill="currentColor" stroke="none"/><circle cx="18.8" cy="11.5" r="1.7" fill="currentColor" stroke="none"/></svg>',
    play: '<svg class="ric" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7.5" width="18" height="10" rx="5"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="15.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="14" r="1" fill="currentColor" stroke="none"/></svg>'
  };
  function defaultName(){
    try{
      var saved = localStorage.getItem('raydig_social_name') || '';
      if(saved.trim()) return saved.trim();
    }catch(e){}
    return '';
  }
  function displayName(){
    var v = (nameInp.value || '').trim();
    if(v) return v;
    var d = defaultName();
    return d || 'Invitado/a 💖';
  }
  function ensureMyName(){
    /* Sin nombres inventados: cada persona se elige a si misma ✍️ */
    var cur = (nameInp.value || '').trim() || defaultName();
    try{
      var ra = document.getElementById('railAvatar');
      if(ra) ra.textContent = myAvatarEmoji() || (cur ? ([...cur][0] || '?').toUpperCase() : '?');
    }catch(e){}
  }
  function when(iso){
    var d = new Date(iso), now = Date.now(), diff = Math.floor((now - d.getTime()) / 1000);
    if(diff < 60) return 'ahora mismo';
    if(diff < 3600) return 'hace ' + Math.floor(diff / 60) + ' min';
    if(diff < 86400) return 'hace ' + Math.floor(diff / 3600) + ' h';
    return d.toLocaleDateString('es-CL');
  }
  var nameInp = document.getElementById('rsName');
  var savedName = localStorage.getItem('raydig_social_name') || '';
  if(savedName) nameInp.value = savedName;
  var savedCountry = localStorage.getItem('raydig_social_country') || 'CL';
  document.getElementById('rsCountry').value = savedCountry;
  /* Edad e intereses del perfil (chat por edades e intereses 🎯) */
  var INTEREST_LABELS = { juegos:'🎮 Juegos', musica:'🎵 Música', deportes:'⚽ Deportes', tecnologia:'💻 Tecnología', animales:'🐾 Animales', noticias:'📰 Noticias', aprender:'📚 Aprender', arte:'🎨 Arte' };
  var peopleFilter = '';
  function myInterestsList(){
    try{ return (localStorage.getItem('raydig_interests') || '').split(',').filter(Boolean); }catch(e){ return []; }
  }
  function myAgeRange(){
    try{
      var a = localStorage.getItem('raydig_age') || '';
      return ['18–24','25–34','35–44','45–54','55+'].indexOf(a) >= 0 ? a : '';
    }catch(e){ return ''; }
  }
  function myVisibility(){ try{ return localStorage.getItem('raydig_visibility') === 'privado' ? 'privado' : 'publico'; }catch(e){ return 'publico'; } }
  function myRegistered(){ try{ return localStorage.getItem('raydig_registered') === '1'; }catch(e){ return false; } }
  function myAvatarEmoji(){ try{ return localStorage.getItem('raydig_avatar_emoji') || ''; }catch(e){ return ''; } }
  function myAvatarUrl(){ try{ return localStorage.getItem('raydig_avatar_url') || ''; }catch(e){ return ''; } }
  function myBio(){ try{ return (localStorage.getItem('raydig_bio') || '').slice(0, 150); }catch(e){ return ''; } }
  function myUsername(){ try{ return (localStorage.getItem('raydig_username') || '').toLowerCase().replace(/^@/, '').replace(/[^a-z0-9_.]/g, '').slice(0, 24); }catch(e){ return ''; } }
  function adultOk(){ try{ return localStorage.getItem('raydig_adult_ok') === '1'; }catch(e){ return false; } }
  try{
    var ageSel = document.getElementById('rsAge');
    if(ageSel){
      ageSel.value = myAgeRange();
      ageSel.addEventListener('change', function(){
        try{ localStorage.setItem('raydig_age', ageSel.value); }catch(e){}
        if(sb && me) upsertMe();
      });
    }
    var mineSet = {};
    myInterestsList().forEach(function(k){ mineSet[k] = true; });
    document.querySelectorAll('[data-interest]').forEach(function(b){
      if(mineSet[b.dataset.interest]) b.classList.add('on');
      b.addEventListener('click', function(){
        var k = b.dataset.interest;
        var set = {};
        myInterestsList().forEach(function(x){ set[x] = true; });
        if(set[k]){ delete set[k]; b.classList.remove('on'); xpToast('Interés quitado: ' + (INTEREST_LABELS[k] || k)); } else { set[k] = true; b.classList.add('on'); xpToast('💖 Interés guardado: ' + (INTEREST_LABELS[k] || k)); }
        document.querySelectorAll('[data-interest]').forEach(function(x){ x.classList.toggle('on', !!set[x.dataset.interest]); });
        try{ localStorage.setItem('raydig_interests', Object.keys(set).join(',')); }catch(e){}
        if(sb && me) upsertMe();
      });
    });
  }catch(e){}
  var bodyEl = document.getElementById('rsBody'), countEl = document.getElementById('rsCount');
  bodyEl.addEventListener('input', function(){ countEl.textContent = 280 - bodyEl.value.length; });

  async function loadChat(){
    var box = document.getElementById('chatMsgs');
    try {
      var avRes = await sb.from('profiles').select('id,avatar_emoji,avatar_url').limit(200);
      avatarMap = {};
      (avRes.data || []).forEach(function(p){ if(p.avatar_emoji) avatarMap[p.id] = p.avatar_emoji; if(p.avatar_url) avatarUrlMap[p.id] = p.avatar_url; });
    } catch(e) {}
    var res = await sb.from('sala_messages').select('*').eq('room', currentRoom).order('created_at', { ascending: false }).limit(60);
    if(res.error || !res.data){ box.innerHTML = '<div class="empty">💬 “Todos somos desconocidos, hasta que nace una bonita amistad” ❤️<br>¡Saluda tú primero y haz tu primer amigo! 🌍</div>'; return; }
    var rows = res.data.slice().reverse();
    var msgById = {}; rows.forEach(function(r){ msgById[r.id] = r; });
    var replyCounts = {}; rows.forEach(function(r){ if(r.reply_to) replyCounts[r.reply_to] = (replyCounts[r.reply_to] || 0) + 1; });
    if(!rows.length){ box.innerHTML = '<div class="empty">💬 “Todos somos desconocidos, hasta que nace una bonita amistad” ❤️<br>¡Saluda tú primero y haz tu primer amigo! 🌍</div>'; return; }
    var REACT_EMOJIS = ['❤️','🔥','👏','😮','🎉'];
    var reactCounts = {}, reactMine = {};
    try{
      var rres = await sb.from('social_reactions').select('*').in('msg_id', rows.map(function(m){ return m.id; })).limit(1000);
      (rres.data || []).forEach(function(r){
        var k = r.msg_id + '|' + r.emoji;
        reactCounts[k] = (reactCounts[k] || 0) + 1;
        if(me && r.user_id === me.id) reactMine[k] = true;
      });
    }catch(e){}
    box.innerHTML = rows.map(function(m){
      var mine = me && m.sender === me.id;
      var bg = mine ? 'background:linear-gradient(135deg,var(--chat1,#6d28d9),var(--chat2,#be185d));color:#fff' : 'background:rgba(255,255,255,.07);border:1.5px solid rgba(196,181,253,.35)';
      var mediaHtml2 = '';
      if(m.media_url && m.media_type === 'image') mediaHtml2 = '<img class="chat-media-img" src="' + esc(m.media_url) + '" alt="Foto compartida en la sala" loading="lazy">';
      else if(m.media_url && m.media_type === 'video') mediaHtml2 = '<video class="chat-media-img" src="' + esc(m.media_url) + '" controls playsinline preload="metadata"></video>';
      else if(m.media_url && m.media_type === 'audio') mediaHtml2 = '<span class="voice-wrap"><audio controls preload="metadata" src="' + esc(m.media_url) + '" style="max-width:230px;width:100%"></audio><button type="button" class="voice-speed" data-vs="1" aria-label="Velocidad de la nota de voz">1×</button></span>';
      var reacts = '<div class="react-row">' + REACT_EMOJIS.map(function(e){
        var k = m.id + '|' + e;
        return '<button type="button" class="react-btn' + (reactMine[k] ? ' on' : '') + '" data-reactmsg="' + m.id + '" data-reactemoji="' + e + '">' + e + (reactCounts[k] ? ' ' + reactCounts[k] : '') + '</button>';
      }).join('') + '</div>';
      var quoteHtml = '';
      if(m.reply_to && msgById[m.reply_to]){
        var pm = msgById[m.reply_to];
        var pTxt = String(pm.body || (pm.media_type === 'video' ? '🎬 Video' : '📸 Foto')).replace(/\s+/g, ' ').trim().slice(0, 90);
        quoteHtml = '<div class="reply-quote" data-quoteTo="' + m.reply_to + '" title="Ver mensaje original"><span class="rq-author">' + esc(flag(pm.country) + censor(pm.sender_name || 'Alguien')) + '</span><br>' + esc(pTxt) + '</div>';
      } else if(m.reply_to){
        quoteHtml = '<div class="reply-quote"><span class="rq-author">💬 Respuesta</span><br><span style="opacity:.85">a un mensaje anterior</span></div>';
      }
      var myActs = mine ? '<button type="button" class="chat-act" data-editmsg="' + m.id + '">✏️ Editar</button><button type="button" class="chat-act" data-delmsg="' + m.id + '">🗑️ Borrar</button>' : '';
      var actsHtml = '<div class="chat-actions"><button type="button" class="chat-act" data-replymsg="' + m.id + '" data-replyname="' + esc(censor(m.sender_name || 'Alguien')) + '">💬 Responder' + (replyCounts[m.id] ? ' · ' + replyCounts[m.id] : '') + '</button>' + myActs + '</div>';
      return '<div class="chat-msg" id="msg-' + m.id + '" style="display:flex;gap:8px;align-self:' + (mine ? 'flex-end' : 'flex-start') + ';max-width:88%">' +
        (mine ? '' : disc(m.color, m.sender_name, avatarMap[m.sender], avatarUrlMap[m.sender])) +
        '<div style="border-radius:16px;padding:9px 13px;' + bg + (mine ? '' : ';color:#f5f0ff') + '">' +
        (mine
          ? '<div style="font-size:11px;font-weight:850;color:rgba(255,255,255,.85);text-align:right">' + when(m.created_at) + ' ✓✓</div>'
          : '<div style="font-size:12px;font-weight:950;color:#c4b5fd">' + esc(flag(m.country) + censor(m.sender_name)) + ' · 🌍 · <span style="color:#8aa3c2;font-weight:800">' + when(m.created_at) + '</span></div>') +
        quoteHtml + '<div class="msg-body" style="font-weight:650;line-height:1.45;word-break:break-word">' + rich(m.body || '') + '</div>' + mediaHtml2 + actsHtml + reacts +
        '</div></div>';
    }).join('');
    box.querySelectorAll('[data-reactmsg]').forEach(function(b){
      b.addEventListener('click', async function(){
        if(!me) return;
        var mid = +b.dataset.reactmsg, em = b.dataset.reactemoji;
        if(reactMine[mid + '|' + em]){
          await sb.from('social_reactions').delete().eq('msg_id', mid).eq('user_id', me.id).eq('emoji', em);
        }else{
          var ri = await sb.from('social_reactions').insert({ msg_id: mid, user_id: me.id, emoji: em });
          if(!ri.error){ xpAdd(2, true); missionDone('react', 1); }
        }
        loadChat();
      });
    });
    renderRoomEvents();
    box.querySelectorAll('[data-replymsg]').forEach(function(b){
      b.addEventListener('click', function(){
        salaReplyTo = +b.dataset.replymsg;
        var rt = document.getElementById('chatReplyText');
        if(rt) rt.innerHTML = '💬 Respondiendo a <b>' + esc(b.dataset.replyname || 'la sala') + '</b> — escribe tu respuesta abajo';
        var rb = document.getElementById('chatReplyBar'); if(rb) rb.hidden = false;
        var ci = document.getElementById('chatInput'); if(ci){ ci.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function(){ ci.focus(); }, 350); }
      });
    });
    box.querySelectorAll('[data-quoteTo]').forEach(function(q){
      q.addEventListener('click', function(){
        var t = document.getElementById('msg-' + q.dataset.quoteTo);
        if(t){ t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('flash'); setTimeout(function(){ t.classList.remove('flash'); }, 2200); }
      });
    });
    box.querySelectorAll('[data-delmsg]').forEach(function(b){
      b.addEventListener('click', async function(){
        if(!confirm('🗑️ ¿Borrar este mensaje? Desaparecerá para toda la sala.')) return;
        var rDel = await sb.from('sala_messages').delete().eq('id', +b.dataset.delmsg).eq('sender', me.id);
        if(rDel.error){ xpToast('😅 ' + rDel.error.message); return; }
        xpToast('🗑️ Mensaje borrado');
        loadChat();
      });
    });
    box.querySelectorAll('[data-editmsg]').forEach(function(b){
      b.addEventListener('click', function(){
        var wrapMsg = b.closest('.chat-msg');
        var bodyElx = wrapMsg ? wrapMsg.querySelector('.msg-body') : null;
        if(!bodyElx || wrapMsg.querySelector('.msg-edit-area')) return;
        var original = bodyElx.textContent || '';
        bodyElx.innerHTML = '';
        var ta = document.createElement('textarea');
        ta.className = 'msg-edit-area'; ta.maxLength = 500; ta.rows = 3; ta.value = original;
        var rowB = document.createElement('div'); rowB.style.cssText = 'display:flex;gap:7px;margin-top:7px;flex-wrap:wrap';
        var saveB = document.createElement('button'); saveB.type = 'button'; saveB.className = 'happy-btn'; saveB.textContent = '💾 Guardar';
        var cancelB = document.createElement('button'); cancelB.type = 'button'; cancelB.className = 'happy-btn alt'; cancelB.textContent = 'Cancelar';
        rowB.appendChild(saveB); rowB.appendChild(cancelB);
        bodyElx.appendChild(ta); bodyElx.appendChild(rowB);
        ta.focus();
        cancelB.addEventListener('click', function(){ loadChat(); });
        saveB.addEventListener('click', async function(){
          var nt = ta.value.trim();
          if(!nt){ xpToast('✍️ Escribe algo o cancela.'); return; }
          var warnTmp = document.getElementById('chatWarn');
          if(!modCheckSend(warnTmp, nt, false)) return;
          saveB.disabled = true;
          var rEd = await sb.from('sala_messages').update({ body: nt }).eq('id', +b.dataset.editmsg).eq('sender', me.id);
          if(rEd.error){ saveB.disabled = false; xpToast('😅 No se pudo editar: ' + rEd.error.message); return; }
          xpToast('✏️ Mensaje actualizado 💖');
          loadChat();
        });
      });
    });
    box.scrollTop = box.scrollHeight;
    var cc = document.getElementById('chatCount');
    if(cc) cc.textContent = '· ' + rows.length + ' mensajes';
  }
  var SALA_PLACEHOLDERS = [
    '¿Qué quieres compartir hoy con tu familia de RAYDIG? 💖',
    'Escribe algo lindo para la sala… ✨ ¡Alguien te está esperando!',
    'Saluda a una persona nueva — tu sonrisa vale mucho 😊',
    'Cuéntanos cómo va tu día… 🌍',
    'Comparte tu momento, una idea o una risa 💬'
  ];
  var salaPhraseIdx = 0;
  var salaReplyTo = null;
  function salaPlaceholderText(){
    var nm = '';
    try{ nm = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || '').trim(); }catch(e){}
    var arr = SALA_PLACEHOLDERS.slice();
    if(nm){ var first = nm.split(/\s+/)[0]; arr[0] = '¿Qué quieres compartir hoy con tu familia, ' + first + '? 💖'; }
    return arr[salaPhraseIdx % arr.length];
  }
  function salaRotatePlaceholder(){
    var inp = document.getElementById('chatInput');
    if(!inp) return;
    inp.placeholder = salaPlaceholderText();
  }
  setInterval(function(){
    var inp = document.getElementById('chatInput');
    if(inp && !inp.value && document.activeElement !== inp){ salaPhraseIdx++; salaRotatePlaceholder(); }
  }, 5200);
  salaRotatePlaceholder();
  if(nameInp) nameInp.addEventListener('input', function(){ salaPhraseIdx = 0; salaRotatePlaceholder(); });
  var chatReplyCancelEl = document.getElementById('chatReplyCancel');
  if(chatReplyCancelEl) chatReplyCancelEl.addEventListener('click', function(){ salaReplyTo = null; var rb3 = document.getElementById('chatReplyBar'); if(rb3) rb3.hidden = true; });
  async function sendChat(){
    var inp = document.getElementById('chatInput');
    var warn = document.getElementById('chatWarn');
    var txt = (inp.value || '').trim();
    warn.textContent = '';
    if(!termsAccepted()){ openTerms(); if(warn) warn.textContent = '💖 Primero acepta nuestras reglas de convivencia para escribir en la sala.'; return; }
    if(!txt) return;
    if(!modCheckSend(warn, txt, false)) return;
    var nm = (nameInp.value || '').trim() || displayName();
    if(isReservedName(nm)){ warn.textContent = '🛡️ Ese nombre está reservado para cuentas oficiales RAYDIG. Cámbialo en ⚙️ Configuración.'; return; }
    var res = await sb.from('sala_messages').insert({
      room: currentRoom, sender: me.id, sender_name: nm,
      country: document.getElementById('rsCountry').value || '',
      color: myColor, body: txt, reply_to: salaReplyTo || null
    });
    if(res.error){ warn.textContent = '😅 No se pudo enviar: ' + res.error.message; return; }
    inp.value = '';
    var sbR = document.getElementById('chatSend'); if(sbR) sbR.style.display = 'none';
    var mbR = document.getElementById('chatMicBtn'); if(mbR) mbR.style.display = '';
    salaReplyTo = null; var rb2 = document.getElementById('chatReplyBar'); if(rb2) rb2.hidden = true;
    xpAdd(5); missionDone('msg', 1);
    loadChat(); loadHot();
  }
  /* ===== Presencia 24/7: quien esta en linea ahora y quien esta desconectado ===== */
  var onlineIds = {};
  var avatarMap = {};
  var avatarUrlMap = {};
  var lastPeopleList = [];
  var peopleExpanded = false;
  var peopleSearchText = '';
  var onlyOnline = false;
  var realOnly = false;
  var socialChannel = null;
  var presenceTimer = null;
  var roomEvents = []; var roomPrevIds = {}; var roomPresencePrimed = false; var roomLeaveTimers = {};
  function isOnline(id){ return !!onlineIds[id]; }
  var OFFICIAL_NAMES = ['RAYDIG 👑','Editor RAYDIG 📰','Moderador RAYDIG 🛡️','Equipo RAYDIG 🐾'];
  function isReservedName(nm){
    var n = String(nm || '').trim();
    return /raydig|moderador|editor|admin|oficial/i.test(n);
  }
  function officialBadge(name){
    return OFFICIAL_NAMES.indexOf(String(name || '').trim()) >= 0 ? ' 👑' : '';
  }
  function statusLine(p){
    if(isOnline(p.id)) return '🟢 <b style="color:#15803d">En línea ahora</b>';
    if(p.last_seen) return '⚫ Desconectado · ' + when(p.last_seen);
    return '⚫ Desconectado';
  }
  function statusPill(p){
    if(isOnline(p.id)) return '<span class="status-pill on">🟢 En línea ahora</span>';
    if(p.last_seen) return '<span class="status-pill off">⚫ ' + when(p.last_seen) + '</span>';
    return '<span class="status-pill off">⚫ Desconectado</span>';
  }
  async function heartbeat(){
    if(!sb || !me) return;
    try{
      await sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', me.id);
      if(socialChannel){
        var nm = (nameInp.value || '').trim() || displayName();
        await socialChannel.track({ id: me.id, name: nm, country: document.getElementById('rsCountry').value || '', color: myColor, avatar_emoji: myAvatarEmoji(), avatar_url: myAvatarUrl(), at: Date.now() });
      }
    }catch(e){}
  }
  function startHeartbeat(){
    setInterval(heartbeat, 25000);
    document.addEventListener('visibilitychange', function(){ if(!document.hidden) heartbeat(); });
  }
  async function loadSuggested(){
    var box = document.getElementById('rsSuggested');
    if(!box || !sb || !me) return;
    var fr = await sb.from('social_follows').select('followed').eq('follower', me.id);
    var mine = {};
    (fr.data || []).forEach(function(f){ mine[f.followed] = true; });
    var myIds = Object.keys(mine);
    if(!myIds.length){
      box.innerHTML = '<div class="empty">Todavía no agregas amigos.<br>Agrégalos arriba y aquí aparecerán <b>sus amigos</b> 🌐💖</div>';
      return;
    }
    var fof = await sb.from('social_follows').select('follower,followed').in('follower', myIds).limit(500);
    var tally = {};
    (fof.data || []).forEach(function(r){
      if(r.followed === me.id || mine[r.followed]) return;
      if(!tally[r.followed]) tally[r.followed] = { count: 0, by: [] };
      tally[r.followed].count++;
      tally[r.followed].by.push(r.follower);
    });
    var candIds = Object.keys(tally).sort(function(a,b){ return tally[b].count - tally[a].count; }).slice(0, 12);
    if(!candIds.length){
      box.innerHTML = '<div class="empty">🌐 Tus amigos todavía no siguen a nadie nuevo aquí.<br>¡Invítalos con tu enlace 💌 y la cadena crecerá!</div>';
      return;
    }
    var pr = await sb.from('profiles').select('id,display_name,country,color,last_seen,interests,age_range,visibility,registered,avatar_emoji,avatar_url,bio,username').in('id', candIds);
    var byId = {};
    (pr.data || []).forEach(function(p){ byId[p.id] = p; });
    box.innerHTML = candIds.map(function(id){
      var p = byId[id] || { id: id, display_name: 'Amigo', country: '', color: 'w', last_seen: null };
      var t = tally[id];
      var isPrivS = p.visibility === 'privado';
      return '<div class="person">' + disc(p.color, isPrivS ? '🔒' : p.display_name, isPrivS ? '' : p.avatar_emoji, isPrivS ? '' : p.avatar_url) +
        '<div style="min-width:0"><div class="nm">' + (isPrivS ? '🔒 Perfil privado' : esc(flag(p.country) + censor(p.display_name)) + esc(officialBadge(p.display_name))) + '</div>' +
        '<div class="sub">💖 Seguido por <b>' + t.count + '</b> de tus amigos · ' + statusLine(p) + '</div></div>' +
        '<button type="button" class="addbtn" data-sfollow="' + p.id + '">+ Agregar</button>' +
        '<button type="button" class="dmbtn" data-dm="' + p.id + '" data-dmname="' + esc(censor((isPrivS ? 'Persona privada' : p.display_name) || 'Amigo')) + '" title="Mensaje privado">💬</button></div>';
    }).join('');
    box.querySelectorAll('[data-sfollow]').forEach(function(b){
      b.addEventListener('click', async function(){
        await sb.from('social_follows').insert({ follower: me.id, followed: b.dataset.sfollow });
        xpAdd(5); missionDone('friend', 1);
        notifyUser(b.dataset.sfollow, 'seguidor', null, '💖 Empezó a seguirte');
        loadPeople(); loadFriends(); loadSuggested();
      });
    });
    box.querySelectorAll('[data-dm]').forEach(function(b){
      b.addEventListener('click', function(){ openDM(b.dataset.dm, b.dataset.dmname); });
    });
  }
  async function init(){
    if(!window.supabase){ document.getElementById('rsFeed').innerHTML = '<div class="empty">😅 No se pudo cargar la red social. Revisa tu conexión e inténtalo de nuevo.</div>'; return; }
    sb = window.supabase.createClient(SB_URL, SB_ANON);
    var sess = (await sb.auth.getSession()).data.session;
    if(!sess){ var r = await sb.auth.signInAnonymously(); if(r.error) throw r.error; sess = r.data.session; }
    me = sess.user;
    setupInvites();
    startHeartbeat();
    setupDaily();
    setupSettings();
    ensureMyName();
    loadHot();
    setInterval(loadHot, 60000);
    loadSponsorStats();
    await upsertMe();
    try{
      var roomParam = new URLSearchParams(location.search).get('room') || '';
      if(roomParam && ROOMS[roomParam]) setCurrentRoom(roomParam);
      if(roomParam === 'animales') setTimeout(function(){ var ac = document.getElementById('animalCard'); if(ac) ac.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 600);
    }catch(e){}
    loadAllWeather();
    await loadNews();
    await loadChat();
    await loadFeed();
    loadVideos();
    initFunny();
    initAlgo();
    initHappy();
    initWelcome();
    initOnboarding();
    validateMyAvatar();
    connectBackendPresence();
    checkAdmin();
    loadNotifCount();
    await loadPeople();
    startRealtime();
  }
  try{
    var invParam = new URLSearchParams(location.search).get('invite') || '';
    if(/^[a-z0-9]{8}$/i.test(invParam)) localStorage.setItem('raydig_invited_by', invParam);
  }catch(e){}
  function setupInvites(){
    if(!me) return;
    var base = location.href.split('?')[0].split('#')[0];
    var url = base + '?invite=' + me.id.slice(0, 8);
    var texto = '🌍💬 ¡Te invito a RAYDIG Social! “Todos somos desconocidos, hasta que nace una bonita amistad” ❤️ Entra a la sala de chat, haz amigos y mira videos, noticias y juegos gratis 🎬🎮';
    var wa = document.getElementById('invWa'), tg = document.getElementById('invTg');
    if(wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(texto + ' ' + url);
    if(tg) tg.href = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(texto);
    var chw = document.getElementById('invChainWa');
    if(chw) chw.href = 'https://wa.me/?text=' + encodeURIComponent('📣💬 ¡Te invito a RAYDIG Social, el chat para todos y para toda la vida! 🌍💖 “Todos somos desconocidos, hasta que nace una bonita amistad” ❤️ Salas en vivo 24/7, noticias 📰, el tiempo 🌦️, juegos ♛ y amigos reales 🧑‍🤝‍🧑 ¡Reenvía este mensaje a TODOS tus amigos y que ellos inviten a los suyos! La cadena nunca se detiene 🚀 Entra aquí: ' + url);
    var smInv = document.getElementById('smartInvite');
    if(smInv) smInv.href = 'https://wa.me/?text=' + encodeURIComponent('📣💬 ¡Te invito a RAYDIG Social! 🌍 Esto no es otra red social: es tu nueva vida social ✨ Sala 24/7, videos 🎬, noticias 📰, juegos 🎮 y amigos reales 💖 Entra aquí: ' + url);
    var vwa = document.getElementById('vidInviteWa');
    if(vwa) vwa.href = 'https://wa.me/?text=' + encodeURIComponent('🎬📺 ¡Entra a RAYDIG Videos y a RAYDIG Social! 🔴 Videos en vivo, noticias 📰, el tiempo 🌦️, juegos 🎮 y amigos reales de Chile 🇨🇱, Venezuela 🇻🇪 y el mundo 🌍 ¡Tú también sube tu video y gana seguidores! 👥🔥 Entra aquí: ' + url);
    var hwa = document.getElementById('heroInviteWa'); if(hwa) hwa.href = vwa ? vwa.href : '#';
    /* Compartir en TODAS las redes con tu enlace personal 🌍 */
    var shareText = '🌍💬 ¡Te invito a RAYDIG Social (RAYDIG™ de Rafael + Dignora 👑)! “Todos somos desconocidos, hasta que nace una bonita amistad” 💖 Sala en vivo 24/7, videos 🎬, noticias 📰, el tiempo 🌦️, juegos 🎮 y amigos reales del mundo entero 🧑‍🤝‍🧑';
    var shWa = document.getElementById('shWa'), shFb = document.getElementById('shFb'), shX = document.getElementById('shX'), shTg = document.getElementById('shTg'), shMail = document.getElementById('shMail');
    if(shWa) shWa.href = 'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + url);
    if(shFb) shFb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    if(shX) shX.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText) + '&url=' + encodeURIComponent(url);
    if(shTg) shTg.href = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(shareText);
    if(shMail) shMail.href = 'mailto:?subject=' + encodeURIComponent('🌍 ¡Entra a RAYDIG Social! 💬') + '&body=' + encodeURIComponent(shareText + '\n' + url);
    var igBtn = document.getElementById('invIg');
    if(igBtn) igBtn.addEventListener('click', async function(){
      if(navigator.share){
        try{ await navigator.share({ title: 'RAYDIG Social', text: shareText, url: url }); return; }catch(e){}
      }
      try{
        await navigator.clipboard.writeText(shareText + ' ' + url);
        xpToast('📸 ¡Enlace copiado! Pégalo en tu Instagram: bio, historia o mensaje 💌');
      }catch(e){
        xpToast('📸 Copia tu enlace desde “📋 Copiar mi enlace” y pégalo en Instagram 💌');
      }
      window.open('https://www.instagram.com/', '_blank');
    });
    var cp = document.getElementById('invCopy'), msg = document.getElementById('invMsg');
    if(cp) cp.addEventListener('click', function(){
      var done = function(){
        if(msg) msg.textContent = '✅ ¡Enlace copiado! Pégalo donde quieras 💌 (100% confidencial)';
        try{
          var lastCopy = parseInt(localStorage.getItem('raydig_inv_copy_at') || '0', 10) || 0;
          if(Date.now() - lastCopy > 60000){ localStorage.setItem('raydig_inv_copy_at', String(Date.now())); xpAdd(10); missionDone('invite', 1); }
        }catch(e){}
      };
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(url).then(done).catch(function(){ if(msg) msg.textContent = '💌 Tu enlace: ' + url; }); }
      else if(msg) msg.textContent = '💌 Tu enlace: ' + url;
    });
    var nt = document.getElementById('invNative');
    if(nt && navigator.share){
      nt.hidden = false;
      nt.addEventListener('click', function(){ navigator.share({ title: 'RAYDIG Social', text: texto, url: url }).catch(function(){}); });
    }
    try{
      if(localStorage.getItem('raydig_invited_by') && !sessionStorage.getItem('raydig_inv_welcome')){
        sessionStorage.setItem('raydig_inv_welcome','1');
        if(msg) msg.textContent = '💖 ¡Bienvenido/a! Te invitaron a RAYDIG Social. “Todos somos desconocidos, hasta que nace una bonita amistad” 🌍';
      }
    }catch(e){}
  }
  async function upsertMe(){
    var nm = (nameInp.value || '').trim() || defaultName();
    if(!nm) return; /* visita sin nombre: conversa, pero no aparece como perfil hasta elegirse ✍️ */
    var key = 'u-' + me.id.slice(0, 8);
    var row = {
      id: me.id, username: myUsername() || key, display_name: nm,
      country: document.getElementById('rsCountry').value || '',
      color: myColor, last_seen: new Date().toISOString(),
      interests: myInterestsList().join(','), age_range: myAgeRange(),
      visibility: myVisibility(), registered: myRegistered(), avatar_emoji: myAvatarEmoji(), avatar_url: myAvatarUrl(), bio: myBio()
    };
    await sb.from('profiles').upsert(row, { onConflict: 'id' });
    try{
      var invBy = localStorage.getItem('raydig_invited_by') || '';
      if(invBy && invBy !== me.id.slice(0,8)){
        await sb.from('profile_invites').upsert({ id: me.id, invited_by: invBy, updated_at: new Date().toISOString() }, { onConflict: 'id' });
      }
    }catch(e){}
  }
  /* ===== Actualidad: noticias RAYDIG + tiempo en vivo que se actualiza solo ===== */
  var WX_CODES = {0:'☀️ Despejado',1:'🌤️ Mayormente despejado',2:'⛅ Parcialmente nublado',3:'☁️ Nublado',45:'🌫️ Niebla',48:'🌫️ Niebla helada',51:'🌦️ Llovizna ligera',53:'🌦️ Llovizna',55:'🌦️ Llovizna fuerte',56:'🌦️ Llovizna helada',57:'🌦️ Llovizna helada fuerte',61:'🌧️ Lluvia ligera',63:'🌧️ Lluvia',65:'🌧️ Lluvia fuerte',66:'🌧️ Lluvia helada',67:'🌧️ Lluvia helada fuerte',71:'🌨️ Nieve ligera',73:'🌨️ Nieve',75:'🌨️ Nieve fuerte',77:'🌨️ Granos de nieve',80:'🌦️ Chubascos ligeros',81:'🌦️ Chubascos',82:'🌦️ Chubascos fuertes',85:'🌨️ Chubascos de nieve',86:'🌨️ Chubascos de nieve fuertes',95:'⛈️ Tormenta',96:'⛈️ Tormenta con granizo',99:'⛈️ Tormenta fuerte con granizo'};
  function wxCode(c){ return WX_CODES[c] || '🌡️ Variable'; }
  async function loadWeatherInto(elId, lat, lon, tz, cityLabel){
    var el = document.getElementById(elId);
    if(!el) return;
    try{
      var u = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=' + encodeURIComponent(tz) + '&forecast_days=1';
      var r = await fetch(u);
      if(!r.ok) throw new Error('wx ' + r.status);
      var j = await r.json();
      var cur = j.current || {}, d = (j.daily || {});
      var t = Math.round(cur.temperature_2m);
      var mx = (d.temperature_2m_max && d.temperature_2m_max[0] != null) ? Math.round(d.temperature_2m_max[0]) : t;
      var mn = (d.temperature_2m_min && d.temperature_2m_min[0] != null) ? Math.round(d.temperature_2m_min[0]) : t;
      var wind = cur.wind_speed_10m != null ? Math.round(cur.wind_speed_10m) : null;
      el.innerHTML = '<span class="city">' + esc(cityLabel) + '</span><br>' +
        '<span class="temp">' + t + '°C</span> <span class="cond">' + esc(wxCode(cur.weather_code)) + '</span><br>' +
        '<span class="rng">Máx ' + mx + '° · Mín ' + mn + '°' + (wind != null ? ' · 💨 ' + wind + ' km/h' : '') + '</span>';
      var up = document.getElementById('wxUpdated');
      if(up) up.textContent = '🔄 Actualizado ' + new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }) + ' · se refresca solo cada 30 min';
    }catch(e){
      el.innerHTML = '<span class="city">' + esc(cityLabel) + '</span><br><span class="cond">🌦️ El tiempo se actualiza en unos segundos…</span>';
    }
  }
  function loadAllWeather(){
    loadWeatherInto('wxSantiago', -33.4489, -70.6693, 'America/Santiago', '🇨🇱 Santiago de Chile');
    loadWeatherInto('wxCaracas', 10.4806, -66.9036, 'America/Caracas', '🇻🇪 Caracas');
  }
  setInterval(loadAllWeather, 30 * 60 * 1000);
  async function loadNews(){
    var box = document.getElementById('rsNews');
    if(!box) return;
    var res = await sb.from('social_news').select('*').order('created_at', { ascending: false }).limit(12);
    if(res.error || !res.data || !res.data.length){
      box.innerHTML = '<div class="empty">📰 Nuestra redacción está preparando las noticias de hoy… ¡vuelve en unos minutos! ⏰</div>';
      return;
    }
    var scopes = { chile: '🇨🇱 Chile', venezuela: '🇻🇪 Venezuela', mundo: '🌍 Mundo', tiempo: '🌦️ Tiempo' };
    box.innerHTML = res.data.map(function(n){
      var sc = scopes[n.scope] || scopes.mundo;
      var link = /^https?:\/\//i.test(n.url || '') ? '<br><a class="news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">Leer noticia ↗</a><a class="news-link" style="background:#25d366;color:#fff;box-shadow:0 3px 0 #128c4b;margin-left:8px" href="https://wa.me/?text=' + encodeURIComponent((n.title || '') + ' ' + (n.url || '')) + '" target="_blank" rel="noopener noreferrer">💬 Compartir viral</a>' : '';
      return '<article class="news-item">' +
        '<span class="scope ' + esc(n.scope || 'mundo') + '">' + sc + '</span>' +
        '<span class="news-src">' + esc(censor(n.source || 'RAYDIG')) + '</span> <span style="font-size:12px;font-weight:800;color:#8aa3c2">· ' + when(n.created_at) + '</span>' +
        '<div class="news-title">' + esc(censor(n.title)) + '</div>' +
        (n.body ? '<div class="news-body">' + rich(n.body) + '</div>' : '') + link + '</article>';
    }).join('');
    var nw = document.getElementById('newsWhen');
    if(nw) nw.textContent = '· actualizadas hoy ' + new Date(res.data[0].created_at).toLocaleDateString('es-CL', { day: 'numeric', month: 'short' });
  }
  /* ===== RAYDIG Videos: reproductores seguros de todas las redes ===== */
  function normalizeVideoUrl(raw){
    var u = String(raw || '').trim();
    if(!u) return '';
    try{
      var p = new URL(u);
      if(p.protocol !== 'https:' && p.protocol !== 'http:') return '';
      var host = p.hostname.replace(/^www\./, '').replace(/^m\./, '');
      if(host === 'youtube.com'){
        if(p.pathname === '/watch'){
          var id = p.searchParams.get('v') || '';
          return /^[\w-]{6,20}$/.test(id) ? 'https://www.youtube-nocookie.com/embed/' + id : '';
        }
        var m = p.pathname.match(/^\/(shorts|embed|live)\/([\w-]{6,20})/);
        return m ? 'https://www.youtube-nocookie.com/embed/' + m[2] : '';
      }
      if(host === 'youtu.be'){
        var id2 = (p.pathname.split('/')[1] || '');
        return /^[\w-]{6,20}$/.test(id2) ? 'https://www.youtube-nocookie.com/embed/' + id2 : '';
      }
      if(host === 'vimeo.com'){
        var vid = (p.pathname.split('/').filter(Boolean)[0] || '');
        return /^\d+$/.test(vid) ? 'https://player.vimeo.com/video/' + vid : '';
      }
      if(host === 'player.vimeo.com'){
        return /^https:\/\/player\.vimeo\.com\/video\/\d+$/.test(u) ? u : '';
      }
      if(host === 'facebook.com' || host === 'm.facebook.com'){
        if(p.pathname.indexOf('/plugins/video.php') === 0) return u;
        if(p.pathname === '/watch' || p.pathname.indexOf('/reel/') === 0 || /\/(posts|videos)\//.test(p.pathname)) return 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(u) + '&show_text=0&width=560';
        return '';
      }
      if(host === 'fb.watch') return 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(u) + '&show_text=0&width=560';
      if(host === 'instagram.com'){
        var im = p.pathname.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
        if(im) return 'https://www.instagram.com/' + im[1] + '/' + im[2] + '/embed';
        return '';
      }
      if(host === 'tiktok.com'){
        var tm = p.pathname.match(/\/video\/(\d+)/);
        if(tm) return 'https://www.tiktok.com/embed/v2/' + tm[1];
        return '';
      }
      if(/\.(mp4|webm)(\?|$)/i.test(p.pathname)) return u;
    }catch(e){}
    return '';
  }
  function videoPlayerHtml(p){
    var vu = p.video_url || '';
    if(vu && (vu.indexOf('https://www.youtube-nocookie.com/embed/') === 0 || vu.indexOf('https://www.youtube.com/embed/') === 0)) return '<iframe class="video-frame" src="' + esc(vu) + '" title="Video de YouTube" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    if(vu && vu.indexOf('https://player.vimeo.com/video/') === 0) return '<iframe class="video-frame" src="' + esc(vu) + '" title="Video de Vimeo" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    if(vu && (vu.indexOf('https://www.facebook.com/plugins/video.php') === 0 || vu.indexOf('https://www.instagram.com/') === 0 || vu.indexOf('https://www.tiktok.com/embed/') === 0)) return '<iframe class="video-frame" src="' + esc(vu) + '" title="Video de la red" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    if(vu) return '<video class="post-media-file" src="' + esc(vu) + '" controls playsinline preload="metadata"></video>';
    if(p.media_url && p.media_type === 'video') return '<video class="post-media-file" src="' + esc(p.media_url) + '" controls playsinline preload="metadata"></video>';
    return '';
  }
  /* ===== Avances de YouTube en forma MIX dentro del feed 🎬🔀 ===== */
  var algoMixCache = { at: 0, items: [] };
  function algoMixQueries(){
    var p = algoLoadPrefs();
    var tops = algoTopTopics(p, 2);
    var qs = [];
    function pq(q){ q = String(q || '').trim(); if(q && qs.indexOf(q) < 0) qs.push(q); }
    if(tops[0]){ pq(tops[0].topic + ' viral'); pq(tops[0].topic); }
    if(tops[1]) pq(tops[1].topic);
    if(p.history && p.history[0]){ var ht = algoTokens(p.history[0].title); var hk = Object.keys(ht).slice(0, 3).join(' '); if(hk) pq(hk); }
    if(!qs.length) pq('videos virales hoy');
    return qs.slice(0, 2);
  }
  async function algoMixItems(){
    var nowTs = Date.now();
    if(algoMixCache.items.length && (nowTs - algoMixCache.at) < 120000) return algoMixCache.items;
    var qs = algoMixQueries();
    var byVid = {}; var out = [];
    for(var i = 0; i < qs.length; i++){
      var items = await algoFetchQuery(qs[i]);
      items.forEach(function(it){ if(!byVid[it.vid]){ byVid[it.vid] = it; out.push(it); } });
      if(out.length >= 8) break;
    }
    out = out.map(function(it, idx){ return { it: it, idx: idx, sc: algoScoreText(it.title + ' ' + it.author, it.author).score }; }).sort(function(a, b){ return (b.sc - a.sc) || (a.idx - b.idx); }).map(function(x){ return x.it; });
    algoMixCache = { at: Date.now(), items: out };
    return out;
  }
  function algoMixCard(item){
    var card = document.createElement('article');
    card.className = 'video-card tk-snap tk-ytmix';
    card.dataset.kind = 'youtube'; card.dataset.followed = '0'; card.dataset.vid = item.vid;
    var stage = document.createElement('div'); stage.className = 'tk-stage';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'yt-thumb tk-ytpreview';
    btn.setAttribute('aria-label', 'Reproducir avance de YouTube aqui');
    var img = document.createElement('img'); img.loading = 'lazy'; img.alt = 'Avance de YouTube';
    img.src = item.thumb || ('https://i.ytimg.com/vi/' + item.vid + '/hqdefault.jpg');
    var badge = document.createElement('span'); badge.className = 'tk-playbadge'; badge.textContent = '▶';
    btn.appendChild(img); btn.appendChild(badge);
    stage.appendChild(btn); card.appendChild(stage);
    var rail = document.createElement('div'); rail.className = 'tk-rail';
    var wrap = document.createElement('span'); wrap.className = 'tk-avatar-wrap';
    wrap.innerHTML = '<span class="disc b">▶</span>';
    rail.appendChild(wrap);
    var likeBtn = document.createElement('button'); likeBtn.type = 'button'; likeBtn.className = 'tk-action';
    likeBtn.setAttribute('aria-label', 'Me gusta este avance');
    likeBtn.innerHTML = '<span>' + SVG_HEART + '</span><small>Me gusta</small>';
    likeBtn.addEventListener('click', function(){
      likeBtn.classList.toggle('on');
      algoRecord({ action: 'like', id: item.vid, title: item.title, author: item.author, kind: 'web' });
      xpToast('❤️ ¡Guardado en tu gusto! Tu MIX se crea más como este ✨');
    });
    rail.appendChild(likeBtn);
    var share = document.createElement('a'); share.className = 'tk-action'; share.target = '_blank'; share.rel = 'noopener';
    share.setAttribute('aria-label', 'Compartir en WhatsApp');
    share.href = 'https://wa.me/?text=' + encodeURIComponent('🎬 Mira este video en RAYDIG Videos 👇 ' + location.href.split('#')[0] + '#videosBox');
    share.innerHTML = '<span>' + SVG_SHARE + '</span><small>Compartir</small>';
    rail.appendChild(share);
    card.appendChild(rail);
    var info = document.createElement('div'); info.className = 'tk-info';
    var auth = document.createElement('div'); auth.className = 'tk-author'; auth.textContent = '▶ YouTube · ' + item.author;
    var tit = document.createElement('div'); tit.className = 'tk-title'; tit.textContent = item.title;
    var meta = document.createElement('div'); meta.className = 'tk-meta'; meta.textContent = '🎬 Avance de YouTube en tu MIX · se reproduce aquí, sin salir';
    var reason = document.createElement('span'); reason.className = 'algo-reason'; reason.textContent = algoReasonFor(item.title, item.author, 'web');
    var watch = document.createElement('button'); watch.type = 'button'; watch.className = 'tk-watch'; watch.textContent = '▶️ Ver ahora en grande';
    function playMix(){
      algoRecord({ action: 'watch', id: item.vid, title: item.title, author: item.author, kind: 'web' });
      openPlayer('https://www.youtube-nocookie.com/embed/' + item.vid + '?autoplay=1', false);
    }
    btn.addEventListener('click', playMix); watch.addEventListener('click', playMix);
    info.appendChild(auth); info.appendChild(tit); info.appendChild(meta); info.appendChild(reason);
    info.appendChild(document.createElement('br')); info.appendChild(watch);
    card.appendChild(info);
    return card;
  }
  async function injectYTMix(box){
    if(!box || box.querySelector('.tk-ytmix')) return;
    try{
      var items = await algoMixItems();
      if(!items.length || !document.body.contains(box)) return;
      var snaps = Array.prototype.slice.call(box.querySelectorAll('.tk-snap:not(.tk-ytmix)'));
      items.slice(0, 4).forEach(function(item, i){
        var card = algoMixCard(item);
        if(!snaps.length){ box.appendChild(card); return; }
        var anchor = snaps[Math.min(snaps.length - 1, i * 2)];
        if(anchor.nextSibling) box.insertBefore(card, anchor.nextSibling); else box.appendChild(card);
      });
      aplicarTabTK();
    }catch(e){}
  }
  /* ===== Reels estilo Instagram: todos los videos en vertical 🎬 ===== */
  var reelsObserver = null; var reelsOpenState = false;
  async function reelItemsBuild(){
    var parts = { comm: [], yt: [] };
    var pComm = (async function(){
      try{
        var cres = sb ? await sb.from('social_posts').select('*').order('created_at', { ascending: false }).limit(60) : { data: [] };
        parts.comm = (cres.data || []).filter(function(p){ return (p.media_type === 'video' || !!p.video_url) && (!p.is_adult || adultOk()); }).slice(0, 12).map(function(p){
          var src = (p.media_type === 'video' && p.media_url) ? p.media_url : (p.video_url || '');
          if(!src) return null;
          var isFile = /\.mp4(\?|$)/i.test(src) || /\.webm(\?|$)/i.test(src) || (p.media_type === 'video' && !!p.media_url);
          return { kind: isFile ? 'file' : 'embed', src: src, postId: p.id, authorId: p.author, title: String(p.body || 'Video de la comunidad').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 130), author: p.author_name || 'Comunidad', country: p.country || '', color: p.color || 'w', avatar_emoji: (typeof avatarMap !== 'undefined' && avatarMap[p.author]) || '', avatar_url: (typeof avatarUrlMap !== 'undefined' && avatarUrlMap[p.author]) || '' };
        }).filter(function(x){ return !!x; });
      }catch(e){}
    })();
    var pYt = (async function(){
      try{
        var mix = await algoMixItems();
        parts.yt = (mix || []).slice(0, 8).map(function(it){ return { kind: 'embed', src: 'https://www.youtube-nocookie.com/embed/' + it.vid + '?autoplay=1', vid: it.vid, title: it.title, author: it.author || 'YouTube', country: '', color: 'w', avatar_emoji: '', avatar_url: '' }; });
      }catch(e){}
    })();
    try{ await Promise.race([Promise.allSettled([pComm, pYt]), new Promise(function(r){ setTimeout(r, 9000); })]); }catch(e){}
    var comm = parts.comm; var yt = parts.yt;
    var mixed = []; var ci = 0; var yi = 0;
    while(ci < comm.length || yi < yt.length){
      if(yi < yt.length) mixed.push(yt[yi++]);
      if(ci < comm.length) mixed.push(comm[ci++]);
      if(ci < comm.length) mixed.push(comm[ci++]);
    }
    return mixed.slice(0, 16);
  }
  function reelEl(it){
    var el = document.createElement('article');
    el.className = 'reel-item';
    var media;
    if(it.kind === 'file'){
      media = document.createElement('video');
      media.src = it.src; media.playsInline = true; media.loop = true; media.muted = true; media.preload = 'metadata';
      media.setAttribute('aria-label', 'Video de la comunidad');
    } else {
      media = document.createElement('iframe');
      media.src = it.src.indexOf('autoplay') >= 0 ? it.src : (it.src + (it.src.indexOf('?') >= 0 ? '&' : '?') + 'autoplay=1');
      media.title = 'Reel de RAYDIG';
      media.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      media.allowFullscreen = true;
      media.loading = 'lazy';
    }
    el.appendChild(media);
    var rail = document.createElement('div'); rail.className = 'reel-rail';
    var avWrap = document.createElement('span'); avWrap.className = 'tk-avatar-wrap';
    avWrap.innerHTML = disc(it.color, it.author, it.avatar_emoji, it.avatar_url);
    rail.appendChild(avWrap);
    function mkBtn(icon, label, small){
      var bb = document.createElement('button');
      bb.type = 'button'; bb.className = 'tk-action reel-btn'; bb.setAttribute('aria-label', label);
      bb.innerHTML = '<span>' + icon + '</span>' + (small ? '<small>' + small + '</small>' : '');
      return bb;
    }
    var likeB = mkBtn(SVG_HEART, 'Me gusta');
    likeB.addEventListener('click', async function(){
      var on = !likeB.classList.contains('on');
      likeB.classList.toggle('on', on);
      algoRecord({ action: 'like', id: it.postId ? ('c' + it.postId) : it.vid, title: it.title, author: it.author, kind: it.postId ? 'community' : 'web' });
      if(it.postId && on){ try{ await toggleLike(it.postId); }catch(e){} }
      if(on) xpToast('❤️ ¡Te gusta este reel! Tu Para ti lo guarda ✨');
    });
    rail.appendChild(likeB);
    var comB = mkBtn(SVG_CHAT, 'Comentar', 'Comentar');
    comB.addEventListener('click', function(){ closeReels(); igScroll(document.getElementById('muroBox')); xpToast('💬 Comenta en el muro y haz amigos 💖'); });
    rail.appendChild(comB);
    var shA = document.createElement('a');
    shA.className = 'tk-action'; shA.target = '_blank'; shA.rel = 'noopener'; shA.setAttribute('aria-label', 'Compartir en WhatsApp');
    shA.href = 'https://wa.me/?text=' + encodeURIComponent('🎬 Mira este reel en RAYDIG 👇 ' + location.href.split('#')[0] + '#videosBox');
    shA.innerHTML = '<span>' + SVG_SHARE + '</span><small>Compartir</small>';
    rail.appendChild(shA);
    if(it.postId && me && it.authorId !== me.id){
      var folB = document.createElement('button');
      folB.type = 'button'; folB.className = 'tk-follow'; folB.textContent = '+'; folB.setAttribute('aria-label', 'Seguir a este creador');
      folB.addEventListener('click', async function(){
        try{
          var chk = await sb.from('social_follows').select('follower').eq('follower', me.id).eq('followed', it.authorId);
          if(chk.data && chk.data.length){ await sb.from('social_follows').delete().eq('follower', me.id).eq('followed', it.authorId); folB.textContent = '+'; }
          else { await sb.from('social_follows').insert({ follower: me.id, followed: it.authorId }); folB.textContent = '✓'; algoRecord({ action: 'follow', title: it.title, author: it.author, kind: 'community' }); notifyUser(it.authorId, 'seguidor', null, '💖 Empezó a seguirte'); }
        }catch(e){}
      });
      avWrap.appendChild(folB);
    }
    el.appendChild(rail);
    var info = document.createElement('div'); info.className = 'reel-info';
    var auth = document.createElement('div'); auth.className = 'reel-author'; auth.textContent = (it.country ? flag(it.country) + ' ' : '') + '@' + String(it.author).replace(/\s+/g, '').slice(0, 24);
    var tit = document.createElement('div'); tit.className = 'reel-title'; tit.textContent = it.title;
    var meta = document.createElement('div');
    meta.style.cssText = 'font-size:11.5px;font-weight:800;opacity:.85;margin-top:4px';
    meta.textContent = it.postId ? '🎬 De la comunidad RAYDIG · se reproduce aquí mismo' : '🎬 De YouTube para ti · se reproduce aquí mismo';
    info.appendChild(auth); info.appendChild(tit); info.appendChild(meta);
    el.appendChild(info);
    if(it.kind === 'file'){
      media.addEventListener('click', function(){
        if(media.paused){ media.play().catch(function(){}); }
        else { media.muted = !media.muted; if(media.muted) media.pause(); else media.play().catch(function(){}); }
      });
    }
    el._reelMedia = media;
    el._reelItem = it;
    return el;
  }
  async function openReels(){
    var ov = document.getElementById('reelsOverlay');
    var feed = document.getElementById('reelsFeed');
    if(!ov || !feed) return;
    ov.classList.add('show');
    reelsOpenState = true;
    feed.innerHTML = '<div class="reels-loading">🎬 Creando tus Reels…</div>';
    var items = [];
    try{ items = await reelItemsBuild(); }catch(e){}
    if(!reelsOpenState) return;
    feed.innerHTML = '';
    if(!items.length){ feed.innerHTML = '<div class="reels-empty">🎬 Todavía no hay videos para tus Reels.<br>¡Sube el tuyo desde 📷 y sé la primera estrella! 🌟</div>'; return; }
    items.forEach(function(it){ try{ feed.appendChild(reelEl(it)); }catch(e){} });
    if(reelsObserver) reelsObserver.disconnect();
    reelsObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        var med = en.target._reelMedia;
        if(!med) return;
        if(en.isIntersecting){
          if(med.tagName === 'VIDEO'){ med.muted = true; med.play().catch(function(){}); }
          var itRec = en.target._reelItem;
          if(itRec) algoRecord({ action: 'watch', id: itRec.postId ? ('c' + itRec.postId) : itRec.vid, title: itRec.title, author: itRec.author, kind: itRec.postId ? 'community' : 'web' });
        } else {
          if(med.tagName === 'VIDEO') med.pause();
        }
      });
    }, { root: feed, threshold: 0.6 });
    feed.querySelectorAll('.reel-item').forEach(function(el2){ reelsObserver.observe(el2); });
    feed.scrollTop = 0;
  }
  function closeReels(){
    reelsOpenState = false;
    if(reelsObserver){ reelsObserver.disconnect(); reelsObserver = null; }
    var ov = document.getElementById('reelsOverlay');
    if(ov) ov.classList.remove('show');
    var feed = document.getElementById('reelsFeed');
    if(feed) feed.innerHTML = '';
  }
  async function loadVideos(){
    var box = document.getElementById('rsVideos');
    if(!box || !sb) return;
    var all = await sb.from('social_posts').select('*').order('created_at', { ascending: false }).limit(60);
    var rows = (all.data || []).filter(function(p){ return (p.media_type === 'video' || !!p.video_url) && (!p.is_adult || adultOk()); }).slice(0, 20);
    /* Para ti: lo que coincide con tu gusto sube primero en tu pantalla ✨ */
    try{
      var algoP0 = algoLoadPrefs();
      if(algoP0.topics && Object.keys(algoP0.topics).length){
        rows = rows.map(function(p, idx){ return { p: p, idx: idx, sc: algoScoreText((p.body || '') + ' ' + (p.author_name || ''), p.author_name).score }; }).sort(function(a, b){ return (b.sc - a.sc) || (a.idx - b.idx); }).map(function(x){ return x.p; });
      }
    }catch(e){}
    if(!rows.length){
      box.innerHTML = '<div class="empty">🎬 Todavía no hay videos de la comunidad aquí.<br>¡Pega el enlace de tu video de YouTube/Vimeo en el muro 🔗 o sube un MP4 📸 y sé la primera estrella! 🌟<br>Abajo te dejamos avances MIX de YouTube para que nunca te quedes sin ver 🔀</div>';
      injectYTMix(box);
      return;
    }
    var ids = rows.map(function(p){ return p.id; });
    var likesRes = await sb.from('social_likes').select('post_id,user_id').in('post_id', ids).limit(1000);
    var likeMap = {}, myLikes = {};
    (likesRes.data || []).forEach(function(l){ likeMap[l.post_id] = (likeMap[l.post_id] || 0) + 1; if(me && l.user_id === me.id) myLikes[l.post_id] = true; });
    var folRes = await sb.from('social_follows').select('follower,followed').limit(1000);
    var folCounts = {}, myFollows = {};
    (folRes.data || []).forEach(function(f){ folCounts[f.followed] = (folCounts[f.followed] || 0) + 1; if(me && f.follower === me.id) myFollows[f.followed] = true; });
    box.innerHTML = rows.map(function(p){
      var mine = me && p.author === me.id;
      var player = videoPlayerHtml(p);
      var kind = (p.media_type === 'video' && p.media_url) ? 'upload' : 'embed';
      var plainTitle = String(p.body || 'Video de la comunidad').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 110) || 'Video de la comunidad';
      return '<article class="video-card tk-snap" data-authorid="' + p.author + '" data-followed="' + (myFollows[p.author] || mine ? '1' : '0') + '" data-kind="' + kind + '">' +
        '<div class="tk-stage">' + player + '</div>' +
        '<div class="tk-rail">' +
          '<span class="tk-avatar-wrap">' + disc(p.color, p.author_name, avatarMap[p.author], avatarUrlMap[p.author]) + (mine ? '' : '<button type="button" class="tk-follow" data-vfollow="' + p.author + '" data-authorname="' + esc(p.author_name || '') + '" data-title="' + esc(plainTitle) + '" aria-label="Seguir a este creador">+</button>') + '</span>' +
          '<button type="button" class="tk-action like' + (myLikes[p.id] ? ' on' : '') + '" data-vlike="' + p.id + '" data-title="' + esc(plainTitle) + '" data-authorname="' + esc(p.author_name || '') + '" aria-label="Me gusta"><span>' + SVG_HEART + '</span><small>' + (likeMap[p.id] || 0) + '</small></button>' +
          '<a class="tk-action" href="#muroBox" aria-label="Comentar en el muro"><span>' + SVG_CHAT + '</span><small>Muro</small></a>' +
          '<a class="tk-action" href="https://wa.me/?text=' + encodeURIComponent('🎬 Mira este video en RAYDIG Videos 👇 ' + location.href.split('#')[0] + '#videosBox') + '" target="_blank" rel="noopener" aria-label="Compartir en WhatsApp"><span>' + SVG_SHARE + '</span><small>Compartir</small></a>' +
        '</div>' +
        '<div class="tk-info">' +
          '<div class="tk-author">' + esc(flag(p.country) + censor(p.author_name)) + esc(officialBadge(p.author_name)) + '<span class="followers-badge">👥 ' + (folCounts[p.author] || 0) + '</span>' + (p.is_adult ? '<span class="age-badge">🔞 18+</span>' : '') + (mine ? '<span class="tag-chip">⭐ Tú</span>' : '') + '</div>' +
          '<div class="tk-title">' + rich(p.body || '') + '</div>' +
          '<div class="tk-meta">' + when(p.created_at) + ' · 🎬 se reproduce en tu pantalla, sin salir</div>' +
          '<button type="button" class="tk-watch" data-vwatch="' + p.id + '" data-title="' + esc(plainTitle) + '" data-authorname="' + esc(p.author_name || '') + '">▶️ Ver ahora en grande</button>' +
        '</div></article>';
    }).join('');
    box.querySelectorAll('[data-vlike]').forEach(function(b){
      b.addEventListener('click', async function(){
        var liked = await toggleLike(+b.dataset.vlike);
        if(liked) algoRecord({ action: 'like', id: 'c' + b.dataset.vlike, title: b.dataset.title || 'Video', author: b.dataset.authorname || '', kind: 'community' });
        loadVideos();
      });
    });
    box.querySelectorAll('[data-vwatch]').forEach(function(b){
      b.addEventListener('click', function(){
        var card = b.closest('.video-card');
        if(!card) return;
        var vid = card.querySelector('video');
        var ifr = card.querySelector('iframe');
        var src = vid ? (vid.currentSrc || vid.src) : (ifr ? ifr.src : '');
        if(!src) return;
        var isFile = /\.mp4(\?|$)/i.test(src) || /\.webm(\?|$)/i.test(src);
        algoRecord({ action: 'watch', id: 'c' + b.dataset.vwatch, title: b.dataset.title || 'Video', author: b.dataset.authorname || '', kind: 'community' });
        openPlayer(src, isFile);
      });
    });
    box.querySelectorAll('video').forEach(function(v){
      v.addEventListener('mouseenter', function(){
        v.play().catch(function(){});
        if(!v.dataset.algoSeen){
          v.dataset.algoSeen = '1';
          var cardH = v.closest('.video-card');
          var tEl = cardH ? cardH.querySelector('.tk-title') : null;
          var aEl = cardH ? cardH.querySelector('.tk-author') : null;
          algoRecord({ action: 'hover', title: tEl ? tEl.textContent : 'Video', author: aEl ? aEl.textContent : '', kind: 'community' });
        }
      });
      v.addEventListener('mouseleave', function(){ v.pause(); });
    });
    box.querySelectorAll('[data-vfollow]').forEach(function(b){
      b.addEventListener('click', async function(){
        var target = b.dataset.vfollow;
        if(myFollows[target]){
          await sb.from('social_follows').delete().eq('follower', me.id).eq('followed', target);
        }else{
          await sb.from('social_follows').insert({ follower: me.id, followed: target });
          algoRecord({ action: 'follow', title: b.dataset.title || '', author: b.dataset.authorname || '', kind: 'community' });
          xpAdd(5); missionDone('friend', 1);
          notifyUser(b.dataset.vfollow, 'seguidor', null, '💖 Empezó a seguirte');
        }
        loadVideos(); loadPeople();
      });
    });
    aplicarTabTK();
    injectYTMix(box);
  }
  var composerPillEl = document.getElementById('composerPill');
  if(composerPillEl) composerPillEl.addEventListener('click', function(){ composerFocus(''); });
  var composerPhotoBtnEl = document.getElementById('composerPhotoBtn');
  function composerPhotoPick(){
    var sec = document.getElementById('rsBody');
    if(sec) sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var mf = document.getElementById('rsMediaFile');
    if(mf) setTimeout(function(){ mf.click(); }, 350);
  }
  if(composerPhotoBtnEl) composerPhotoBtnEl.addEventListener('click', composerPhotoPick);
  document.querySelectorAll('[data-composertopic]').forEach(function(b){
    b.addEventListener('click', function(){
      var k = b.dataset.composertopic;
      if(k === 'foto'){ composerPhotoPick(); }
      else if(k === 'sentimiento'){ composerFocus('💖 Hoy me siento feliz y quiero compartirlo con mi familia de RAYDIG: '); }
      else if(k === 'saludo'){ composerFocus('👋 ¡Hola a todas y todos! 💖 Somos familia aquí en RAYDIG: '); }
    });
  });
  updateComposerPrompt();
  var expressPillEl = document.getElementById('expressPill');
  if(expressPillEl) expressPillEl.addEventListener('click', function(){
    var ci = document.getElementById('chatInput');
    if(ci){ ci.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function(){ ci.focus(); }, 400); }
  });
  document.querySelectorAll('[data-mood]').forEach(function(b){
    b.addEventListener('click', function(){
      var ci = document.getElementById('chatInput');
      if(!ci) return;
      var mood = b.dataset.mood || '';
      if(ci.value.indexOf(mood) !== 0) ci.value = mood + ci.value;
      ci.dispatchEvent(new Event('input', { bubbles: true }));
      ci.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(function(){ ci.focus(); }, 400);
    });
  });
  /* ===== Auspiciadores: audiencia real desde el backend ===== */
  async function loadSponsorStats(){
    var el = document.getElementById('sponsorStats');
    if(!el || !sb) return;
    try{
      var r = await sb.rpc('raydig_stats');
      if(!r.error && r.data){
        el.innerHTML = '👥 <b>' + r.data.perfiles + '</b> personas · 💬 <b>' + r.data.mensajes_24h + '</b> mensajes hoy · 📰 <b>' + r.data.noticias_hoy + '</b> noticias hoy · 🎬 videos y fotos a diario';
        var pp = document.getElementById('pulseProfiles'); if(pp) pp.textContent = '👥 ' + r.data.perfiles + ' personas ya entraron';
        var pm = document.getElementById('pulseMsgs'); if(pm) pm.textContent = '💬 ' + r.data.mensajes_24h + ' mensajes hoy';
        var pv = document.getElementById('pulseVideos'); if(pv) pv.textContent = '🎬 ' + r.data.publicaciones + ' videos y fotos';
        return;
      }
    }catch(e){}
    el.textContent = '👥 Audiencia creciente de Chile 🇨🇱, Venezuela 🇻🇪 y el mundo 🌍';
  }
  function roomPushEvent(type, meta){
    if(!meta || !meta.id || (me && meta.id === me.id)) return;
    roomEvents.push({ type: type, id: meta.id, name: meta.name || 'Alguien', country: meta.country || '', color: meta.color || 'w', avatar_emoji: meta.avatar_emoji || '', avatar_url: meta.avatar_url || '', at: Date.now() });
    if(roomEvents.length > 14) roomEvents = roomEvents.slice(-14);
    renderRoomEvents();
  }
  function renderRoomEvents(){
    var box = document.getElementById('chatMsgs');
    if(!box || !roomEvents.length) return;
    box.querySelectorAll('.room-sys').forEach(function(x){ x.remove(); });
    roomEvents.forEach(function(ev){
      var el = document.createElement('div');
      el.className = 'room-sys';
      el.innerHTML = disc(ev.color, ev.name, ev.avatar_emoji, ev.avatar_url) + '<span>' + (ev.type === 'join'
        ? '🟢 <b style="color:#fff">' + esc(flag(ev.country) + censor(ev.name)) + '</b> se conectó a la sala 💖 ¡Dale la bienvenida!'
        : '👋 <b style="color:#fff">' + esc(flag(ev.country) + censor(ev.name)) + '</b> se desconectó 🌙') + '</span>';
      box.appendChild(el);
    });
    box.scrollTop = box.scrollHeight;
  }
  function roomDetectPresence(chips){
    var cur = {};
    (chips || []).forEach(function(m){ if(m && m.id) cur[m.id] = m; });
    if(!roomPresencePrimed){ roomPrevIds = cur; roomPresencePrimed = true; return; }
    Object.keys(roomLeaveTimers).forEach(function(id){
      if(cur[id]){ clearTimeout(roomLeaveTimers[id]); delete roomLeaveTimers[id]; }
    });
    Object.keys(cur).forEach(function(id){
      if(!roomPrevIds[id]) roomPushEvent('join', cur[id]);
    });
    Object.keys(roomPrevIds).forEach(function(id){
      if(!cur[id] && !roomLeaveTimers[id]){
        var metaOld = roomPrevIds[id];
        roomLeaveTimers[id] = setTimeout(function(){
          delete roomLeaveTimers[id];
          roomPushEvent('leave', metaOld);
        }, 6000);
      }
    });
    roomPrevIds = cur;
  }
  function renderLiveNowBar(chips){
    var bar = document.getElementById('liveNowBar');
    var listEl = document.getElementById('liveNowList');
    var cnt = document.getElementById('liveNowCount');
    if(!bar || !listEl) return;
    var byId = {};
    (chips || []).forEach(function(m){ if(m && m.id) byId[m.id] = m; });
    try{ Object.keys(onlineIds || {}).forEach(function(id){ byId[id] = onlineIds[id]; }); }catch(e){}
    var list = Object.values(byId);
    if(cnt) cnt.textContent = list.length + (list.length === 1 ? ' persona' : ' personas');
    if(!list.length){
      listEl.innerHTML = '<span class="live-now-empty">🟢 Eres el primero conectado 💖 ¡Saluda en la sala!</span>';
      return;
    }
    listEl.innerHTML = list.map(function(m){
      var mine = me && m.id === me.id;
      return '<button type="button" class="live-now-chip" data-livenow="' + esc(m.id) + '" data-livenowname="' + esc(censor(m.name || 'Alguien')) + '" title="' + (mine ? 'Tú' : 'Conversar en privado') + '">' + disc(m.color, m.name, m.avatar_emoji, m.avatar_url) + '<span>🟢 ' + esc(flag(m.country) + censor(m.name || 'Alguien')) + (mine ? ' (tú)' : '') + '</span></button>';
    }).join('');
    listEl.querySelectorAll('[data-livenow]').forEach(function(b){
      b.addEventListener('click', function(){
        if(me && b.dataset.livenow === me.id){ igScroll(document.getElementById('chatMsgs')); xpToast('💬 ¡Esa eres tú! Así te ven los demás cuando te conectas ✨'); return; }
        openDM(b.dataset.livenow, b.dataset.livenowname);
      });
    });
  }
  function renderRoomViewers(chips){
    var box = document.getElementById('roomViewers');
    var cnt = document.getElementById('roomViewersCount');
    if(!box) return;
    var list = (chips || []).filter(function(m){ return !!m.id; });
    if(cnt) cnt.textContent = list.length + (list.length === 1 ? ' persona' : ' personas');
    if(!list.length){ box.innerHTML = '<span style="font-size:12.5px;font-weight:800;color:var(--txt-2)">🌙 Nadie más por ahora — ¡sé la primera persona en sala! 💖</span>'; return; }
    box.innerHTML = list.map(function(m){
      var mine = me && m.id === me.id;
      return '<button type="button" class="room-viewer" data-roomviewer="' + esc(m.id) + '" data-roomname="' + esc(censor(m.name || 'Amigo/a')) + '" title="' + (mine ? 'Tú' : 'Conversar en privado') + '">' + disc(m.color, m.name, m.avatar_emoji, m.avatar_url) + '<span>🟢 ' + esc(flag(m.country) + censor(m.name || 'Alguien')) + (mine ? ' (tú)' : '') + '</span></button>';
    }).join('');
    box.querySelectorAll('[data-roomviewer]').forEach(function(b){
      b.addEventListener('click', function(){
        if(me && b.dataset.roomviewer === me.id){ xpToast('💖 ¡Esa eres tú! Así se ven los demás en la sala cuando te conectas ✨'); return; }
        openDM(b.dataset.roomviewer, b.dataset.roomname);
      });
    });
  }
  function renderLivePeople(chips){
    var box = document.getElementById('livePeople');
    if(!box) return;
    var list = (chips || []).filter(function(m){ return !!m.id; });
    if(!list.length){
      box.innerHTML = '<span style="font-weight:850;color:var(--txt-2);font-size:13px">🟢 Todavía no hay personas en esta sala en vivo… ¡sé la primera! 🎥</span>';
      return;
    }
    box.innerHTML = list.map(function(m){
      return '<button type="button" class="live-person" data-liveuser="' + esc(m.id) + '" data-livename="' + esc(censor(m.name || 'Amigo/a 💖')) + '"><span class="dotlive"></span>' + disc(m.color, m.name, m.avatar_emoji, m.avatar_url) + esc(flag(m.country) + censor(m.name)) + '</button>';
    }).join('');
    box.querySelectorAll('[data-liveuser]').forEach(function(b){
      b.addEventListener('click', function(){ openDM(b.dataset.liveuser, b.dataset.livename); });
    });
  }
  /* ===== Notificaciones en vivo 🔔 ===== */
  async function notifyUser(targetId, type, postId, body){
    if(!me || !targetId || targetId === me.id) return;
    try{
      await sb.from('social_notifications').insert({
        user_id: targetId, actor_id: me.id,
        actor_name: (nameInp.value || '').trim() || displayName(),
        type: type, post_id: postId || null, body: String(body || '').slice(0, 120)
      });
    }catch(e){}
  }
  async function loadNotifCount(){
    if(!me) return;
    var r = await sb.from('social_notifications').select('id').eq('user_id', me.id).eq('is_read', false).limit(50);
    var n = (r.data || []).length;
    var badge = document.getElementById('bellCount');
    if(badge){ badge.hidden = n === 0; badge.textContent = n > 9 ? '9+' : String(n); }
  }
  async function loadNotifs(){
    var box = document.getElementById('notifList');
    if(!box || !me) return;
    var r = await sb.from('social_notifications').select('*').eq('user_id', me.id).order('created_at', { ascending: false }).limit(20);
    var rows = r.data || [];
    var ICONS = { me_gusta: '❤️', comentario: '💬', seguidor: '👥', mensaje: '✉️' };
    var LABELS = { me_gusta: 'le gustó tu publicación', comentario: 'comentó tu publicación', seguidor: 'empezó a seguirte', mensaje: 'te envió un mensaje privado' };
    box.innerHTML = rows.length ? rows.map(function(n){
      return '<div class="notif-item"><span class="notif-ico">' + (ICONS[n.type] || '🔔') + '</span>' +
        '<div><b style="color:#fff">' + esc(censor(n.actor_name)) + '</b> <span style="color:var(--txt-2);font-weight:700">' + (LABELS[n.type] || 'tuvo actividad contigo') + '</span>' +
        (n.body ? '<div style="color:var(--txt-2);font-weight:650;font-size:13px;margin-top:2px">“' + esc(censor(n.body)) + '”</div>' : '') +
        '<div style="font-size:11.5px;color:#8aa3c2;font-weight:800;margin-top:2px">' + when(n.created_at) + '</div></div></div>';
    }).join('') : '<div class="empty">🔔 Sin notificaciones todavía… ¡cuando alguien te dé me gusta, comente, te siga o te escriba, aparecerá aquí! 💖</div>';
    await sb.from('social_notifications').update({ is_read: true }).eq('user_id', me.id).eq('is_read', false);
    setTimeout(loadNotifCount, 400);
  }
  /* ===== Perfil de red social + comentarios ===== */
  async function updateProfileHeader(){
    var nmEl = document.getElementById('profileName');
    if(!nmEl || !me) return;
    var nm = (nameInp.value || '').trim() || displayName();
    nmEl.textContent = nm;
    var av = document.getElementById('profileAvatar');
    if(av){ if(myAvatarUrl()) av.innerHTML = '<img class="disc-img" src="' + esc(myAvatarUrl()) + '" alt="Tu foto">'; else av.textContent = myAvatarEmoji() || ([...nm][0] || 'R').toUpperCase(); }
    var meta = document.getElementById('profileMeta');
    if(meta){
      var cs = document.getElementById('rsCountry');
      var ctry = cs && cs.options[cs.selectedIndex] ? cs.options[cs.selectedIndex].text : '🌍';
      var age = myAgeRange();
      var slugU = myUsername();
      var slug = nm.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'visita';
      meta.textContent = ctry + (age ? ' · 🎂 ' + age : '') + ' · 🟢 En línea en la sala única · ✨ @' + slug + '.raydig.social';
      var mn = document.getElementById('miniName'), ma = document.getElementById('miniAvatar'), mh = document.getElementById('miniHandle');
      if(mn) mn.textContent = nm;
      if(ma){ if(myAvatarUrl()) ma.innerHTML = '<img class="disc-img" src="' + esc(myAvatarUrl()) + '" alt="Tu foto">'; else ma.textContent = myAvatarEmoji() || ([...nm][0] || 'R').toUpperCase(); }
      var raEl = document.getElementById('railAvatar'); if(raEl){ if(myAvatarUrl()) raEl.innerHTML = '<img class="disc-img" src="' + esc(myAvatarUrl()) + '" alt="Tu foto">'; else raEl.textContent = myAvatarEmoji() || ([...nm][0] || 'R').toUpperCase(); }
      if(mh) mh.textContent = (slugU ? '@' + slugU : '@' + slug + '.raydig.social');
    }
    var ints = document.getElementById('profileInterests');
    if(ints) ints.innerHTML = (myBio() ? '<div class="bio-line" style="margin-bottom:5px">💬 ' + esc(myBio()) + '</div>' : '') + myInterestsList().map(function(t){ return '<span class="tag-chip">' + (INTEREST_LABELS[t] || t) + '</span>'; }).join('');
    updateComposerPrompt();
    try{
      var myPosts = await sb.from('social_posts').select('id').eq('author', me.id);
      var postIds = (myPosts.data || []).map(function(x){ return x.id; });
      var likes = 0;
      if(postIds.length){
        var lr = await sb.from('social_likes').select('post_id').in('post_id', postIds);
        likes = (lr.data || []).length;
      }
      var fr = await sb.from('social_follows').select('follower,followed').or('follower.eq.' + me.id + ',followed.eq.' + me.id);
      var frSet = {};
      (fr.data || []).forEach(function(f){ var other = f.follower === me.id ? f.followed : f.follower; frSet[other] = true; });
      var s1 = document.getElementById('statPosts'), s2 = document.getElementById('statFriends'), s3 = document.getElementById('statLikes');
      if(s1) s1.textContent = postIds.length;
      if(s2) s2.textContent = Object.keys(frSet).length;
      if(s3) s3.textContent = likes;
    }catch(e){}
  }
  function updateComposerPrompt(){
    var pill = document.getElementById('composerPill');
    var av = document.getElementById('composerAvatar');
    var nm = '';
    try{ nm = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || '').trim(); }catch(e){}
    var first = nm ? nm.split(/\s+/)[0] : '';
    if(pill) pill.textContent = (first ? '¿En qué piensas hoy, ' + first + '? ' : '¿En qué piensas hoy? ') + 'Cuéntale algo lindo a tu familia de RAYDIG 💖';
    if(av) av.innerHTML = disc((typeof myColor !== 'undefined' ? myColor : 'w'), nm || 'Tú', myAvatarEmoji(), myAvatarUrl());
    updateExpressBar();
  }
  function updateExpressBar(){
    var av = document.getElementById('expressAvatar');
    var pill = document.getElementById('expressPill');
    var nm = '';
    try{ nm = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || '').trim(); }catch(e){}
    var first = nm ? nm.split(/\s+/)[0] : '';
    if(av) av.innerHTML = disc((typeof myColor !== 'undefined' ? myColor : 'w'), nm || 'Tú', myAvatarEmoji(), myAvatarUrl());
    if(pill) pill.textContent = (first ? '¿Qué quieres expresar al mundo, ' + first + '? ' : '¿Qué quieres expresar al mundo? ') + '💖';
  }
  function composerFocus(prefijo){
    var body = document.getElementById('rsBody');
    if(body){
      if(prefijo && body.value.indexOf(prefijo) !== 0){
        body.value = prefijo + body.value;
        try{ document.getElementById('rsCount').textContent = 280 - body.value.length; }catch(e){}
        body.dispatchEvent(new Event('input', { bubbles: true }));
      }
      body.scrollIntoView({ behavior: 'auto', block: 'center' });
      body.focus();
      setTimeout(function(){ body.focus(); }, 450);
      setTimeout(function(){ body.focus(); }, 950);
    }
  }
  async function loadComments(postId){
    var box = document.getElementById('comments-' + postId);
    if(!box) return;
    var res = await sb.from('social_comments').select('*').eq('post_id', postId).order('created_at', { ascending: true }).limit(100);
    var rows = res.data || [];
    var cnt = document.getElementById('cCount-' + postId);
    if(cnt) cnt.textContent = rows.length;
    box.innerHTML = (rows.length ? rows.map(function(c){
      return '<div class="cmt">' + disc('w', c.author_name, avatarMap[c.author], avatarUrlMap[c.author]) +
        '<div><div class="cmt-head">' + esc(flag('') + censor(c.author_name || 'Amigo/a 💖')) + ' <span>· ' + when(c.created_at) + '</span></div>' +
        '<div class="cmt-body">' + rich(c.body || '') + '</div></div></div>';
    }).join('') : '<div style="font-weight:800;color:var(--txt-2);padding:6px 0">💬 Todavía no hay comentarios. ¡Sé la primera persona! 💖</div>') +
      '<div class="row" style="margin-top:8px"><input class="inp" id="cInput-' + postId + '" maxlength="280" placeholder="Comenta con respeto… 💬" style="flex:1"><button type="button" class="btn" data-csend="' + postId + '" style="padding:9px 14px">Publicar</button></div>' +
      '<p class="warn" id="cWarn-' + postId + '" style="margin:6px 0 0"></p>';
    var sendBtn = box.querySelector('[data-csend]');
    if(sendBtn) sendBtn.addEventListener('click', function(){ sendComment(postId); });
    var inp = document.getElementById('cInput-' + postId);
    if(inp) inp.addEventListener('keydown', function(e){ if(e.key === 'Enter') sendComment(postId); });
  }
  async function sendComment(postId){
    var inp = document.getElementById('cInput-' + postId);
    var warn = document.getElementById('cWarn-' + postId);
    if(!inp) return;
    var txt = (inp.value || '').trim();
    if(warn) warn.textContent = '';
    if(!txt) return;
    if(!modCheckSend(warn, txt, false)) return;
    var nm = (nameInp.value || '').trim() || displayName();
    var res = await sb.from('social_comments').insert({ post_id: postId, author: me.id, author_name: nm, body: txt });
    if(res.error){ if(warn) warn.textContent = '😅 No se pudo comentar: ' + res.error.message; return; }
    xpAdd(3, true);
    try{ var pa2 = await sb.from('social_posts').select('author').eq('id', postId).maybeSingle(); if(pa2.data) notifyUser(pa2.data.author, 'comentario', postId, txt); }catch(e){}
    loadComments(postId);
  }
  async function loadFeed(){
    var feed = document.getElementById('rsFeed');
    var res = await sb.from('social_posts').select('*').order('created_at', { ascending: false }).limit(30);
    if(res.error){ feed.innerHTML = '<div class="empty">😅 No se pudieron cargar las publicaciones.</div>'; return; }
    var likesRes = await sb.from('social_likes').select('post_id,user_id').limit(1000);
    var likeMap = {}, myLikes = {};
    (likesRes.data || []).forEach(function(l){
      likeMap[l.post_id] = (likeMap[l.post_id] || 0) + 1;
      if(l.user_id === me.id) myLikes[l.post_id] = true;
    });
    var cres = await sb.from('social_comments').select('post_id').limit(1000);
    var commentMap = {};
    (cres.data || []).forEach(function(c){ commentMap[c.post_id] = (commentMap[c.post_id] || 0) + 1; });
    if(!res.data.length){ feed.innerHTML = '<div class="empty">🌍 Todavía no hay publicaciones.<br>¡Sé la primera persona en saludar al muro! 💖</div>'; return; }
    feed.innerHTML = res.data.map(function(p){
      var mine = p.author === me.id;
      var liked = !!myLikes[p.id];
      var mediaHtml = '';
      if(p.is_adult && !adultOk()) mediaHtml = '<div class="adult-lock"><span class="big">🔞</span>Contenido para adultos (18+)<br>Confirma tu mayoría de edad en ⚙️ Configuración para verlo.</div>';
      else if(p.video_url) mediaHtml = videoPlayerHtml(p);
      else if(p.media_url && p.media_type === 'image') mediaHtml = '<img class="post-media-file" src="' + esc(p.media_url) + '" alt="Foto de ' + esc(censor(p.author_name)) + '" loading="lazy">';
      else if(p.media_url && p.media_type === 'video') mediaHtml = '<video class="post-media-file" src="' + esc(p.media_url) + '" controls playsinline preload="metadata"></video>';
      else mediaHtml = '<div class="post-media ' + (p.color === 'r' ? 'r' : (p.color === 'b' ? 'b' : 'w')) + '">♛</div>';
      return '<article class="post">' + disc(p.color, p.author_name, avatarMap[p.author], avatarUrlMap[p.author]) +
        '<div style="flex:1;min-width:0">' +
        '<div class="post-head"><b>' + esc(flag(p.country) + censor(p.author_name)) + '</b>' + (p.is_adult ? ' <span class="age-badge">🔞 18+</span>' : '') + '<span class="when">' + when(p.created_at) + '</span></div>' +
        mediaHtml + '<div class="post-body">' + rich(p.body) + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="like' + (liked ? ' on' : '') + '" data-like="' + p.id + '">❤️ ' + (likeMap[p.id] || 0) + '</button>' +
        '<button type="button" class="comment-btn" data-comments="' + p.id + '">💬 <span id="cCount-' + p.id + '">' + (commentMap[p.id] || 0) + '</span></button>' +
        '<button type="button" class="report-btn" data-report="' + p.id + '" title="Reportar contenido">🚩 Reportar</button>' +
        (mine ? '<button type="button" class="del" data-del="' + p.id + '">🗑 Borrar</button>' : '') +
        '</div><div class="comments-box" id="comments-' + p.id + '" hidden></div></div></article>';
    }).join('');
    feed.querySelectorAll('[data-like]').forEach(function(b){
      b.addEventListener('click', function(){ toggleLike(+b.dataset.like); });
    });
    feed.querySelectorAll('[data-del]').forEach(function(b){
      b.addEventListener('click', function(){ deletePost(+b.dataset.del); });
    });
    feed.querySelectorAll('[data-comments]').forEach(function(b){
      b.addEventListener('click', function(){
        var pid = +b.dataset.comments;
        var box = document.getElementById('comments-' + pid);
        if(!box) return;
        var opening = box.hidden;
        box.hidden = !opening;
        if(opening) loadComments(pid);
      });
    });
    feed.querySelectorAll('[data-report]').forEach(function(b){
      b.addEventListener('click', async function(){
        var pid = +b.dataset.report;
        var rr = await sb.from('social_reports').insert({ post_id: pid, reporter: me.id, reason: 'Contenido inapropiado' });
        if(rr.error){ xpToast('😅 No se pudo reportar ahora.'); return; }
        xpToast('🚩 ¡Gracias! Nuestro Moderador revisará esta publicación 🛡️');
      });
    });
    updateProfileHeader();
  }
  async function toggleLike(postId){
    var likedNow = false;
    await sb.from('social_likes').select('post_id').eq('post_id', postId).eq('user_id', me.id).then(async function(chk){
      if(chk.data && chk.data.length){
        await sb.from('social_likes').delete().eq('post_id', postId).eq('user_id', me.id);
        likedNow = false;
      }else{
        await sb.from('social_likes').insert({ post_id: postId, user_id: me.id });
        likedNow = true;
        xpAdd(2, true);
        try{ var pa = await sb.from('social_posts').select('author').eq('id', postId).maybeSingle(); if(pa.data) notifyUser(pa.data.author, 'me_gusta', postId, '❤️ Le gustó tu publicación'); }catch(e){}
      }
      loadFeed();
    });
    return likedNow;
  }
  async function deletePost(postId){
    if(!confirm('¿Borrar tu publicación?')) return;
    await sb.from('social_posts').delete().eq('id', postId).eq('author', me.id);
    loadFeed();
  }
  async function loadPeople(){
    var box = document.getElementById('rsPeople');
    var fr = await sb.from('social_follows').select('followed').eq('follower', me.id);
    var myFollows = {};
    (fr.data || []).forEach(function(f){ myFollows[f.followed] = true; });
    var res = await sb.from('profiles').select('id,display_name,country,color,last_seen,interests,age_range,visibility,registered,avatar_emoji,avatar_url,bio,username').order('last_seen', { ascending: false }).limit(40);
    if(res.error || !res.data){ return; }
    var list = res.data.filter(function(p){ return p.id !== me.id; });
    list.sort(function(a, b){
      var ao = isOnline(a.id) ? 0 : 1, bo = isOnline(b.id) ? 0 : 1;
      if(ao !== bo) return ao - bo;
      return String(b.last_seen || '').localeCompare(String(a.last_seen || ''));
    });
    if(peopleFilter){
      list = list.filter(function(p){ return (p.interests || '').split(',').indexOf(peopleFilter) >= 0; });
    }
    if(onlyOnline){
      list = list.filter(function(p){ return isOnline(p.id); });
    }
    if(realOnly){
      list = list.filter(function(p){ return p.registered && isOnline(p.id); });
    }
    if(peopleSearchText){
      var qNorm = peopleSearchText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      list = list.filter(function(p){
        return (p.display_name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').indexOf(qNorm) >= 0;
      });
    }
    lastPeopleList = list;
    if(!peopleExpanded) list = list.slice(0, 6);
    if(!list.length){ box.innerHTML = '<div class="empty">' + ((peopleFilter || onlyOnline || realOnly || peopleSearchText) ? '🎯 Sin resultados con esa búsqueda/filtro por ahora.<br>Prueba con otro nombre o desactiva “Solo en línea” 🟢' : '🌍 Todavía no hay más personas conectadas.<br>¡Invita a tus amigos a RAYDIG Social! 💌') + '</div>'; return; }
    box.innerHTML = list.map(function(p){
      var following = !!myFollows[p.id];
      var isPrivate = p.visibility === 'privado';
      var ageHtml = (!isPrivate && p.age_range) ? '<span class="age-badge">🎂 ' + esc(p.age_range) + '</span>' : '';
      var regBadge = (!isPrivate && p.registered) ? ' <span class="tag-chip" style="background:linear-gradient(90deg,#f5b301,#ec4899);color:#fff">✓ Registrado</span>' : '';
      var tagsHtml = isPrivate ? '' : (p.interests || '').split(',').filter(function(t){ return INTEREST_LABELS[t]; }).slice(0, 3)
        .map(function(t){ return '<span class="tag-chip">' + INTEREST_LABELS[t] + '</span>'; }).join('');
      var handleHtml = (!isPrivate && p.username && p.username.indexOf('u-') !== 0) ? ' <span style="opacity:.72;font-weight:800">@' + esc(p.username) + '</span>' : '';
      var bioHtml = (!isPrivate && p.bio) ? '<div class="bio-line">' + esc(String(p.bio).slice(0, 120)) + '</div>' : '';
      if(p.avatar_url) avatarUrlMap[p.id] = p.avatar_url;
      var shownName = isPrivate ? '🔒 Perfil privado' : esc(flag(p.country) + censor(p.display_name)) + esc(officialBadge(p.display_name));
      return '<div class="person person-ig" data-personrow="' + p.id + '">' + disc(p.color, isPrivate ? '🔒' : p.display_name, isPrivate ? '' : p.avatar_emoji, isPrivate ? '' : p.avatar_url) +
        '<div style="min-width:0"><div class="nm">' + shownName + handleHtml + (isPrivate ? '' : ageHtml + regBadge) + ' ' + statusPill(p) + '</div>' +
        '<div class="sub">' + (isPrivate ? '🔒 Persona real con perfil privado' : '🧑‍🤝‍🧑 Persona real') + (isOnline(p.id) ? ' · ✨ ¡Háblale ahora!' : '') + (tagsHtml ? '<br>' + tagsHtml : '') + bioHtml + '</div></div>' +
        '<button type="button" class="addbtn' + (following ? ' following' : '') + '" data-follow="' + p.id + '">' + (following ? '✓ Amigo' : '+ Agregar') + '</button>' +
        '<button type="button" class="dmbtn" data-dm="' + p.id + '" data-dmname="' + esc(censor((isPrivate ? 'Persona privada' : p.display_name) || 'Amigo')) + '" title="Mensaje privado">💬</button></div>';
    }).join('');
    box.querySelectorAll('[data-follow]').forEach(function(b){
      b.addEventListener('click', async function(){
        var target = b.dataset.follow;
        if(myFollows[target]){
          await sb.from('social_follows').delete().eq('follower', me.id).eq('followed', target);
        }else{
          await sb.from('social_follows').insert({ follower: me.id, followed: target });
          xpAdd(5); missionDone('friend', 1);
          notifyUser(target, 'seguidor', null, '💖 Empezó a seguirte');
        }
        loadPeople(); loadFriends();
      });
    });
    box.querySelectorAll('[data-dm]').forEach(function(b){
      b.addEventListener('click', function(){ openDM(b.dataset.dm, b.dataset.dmname); });
    });
    await loadFriendsFrom(myFollows, res.data);
    loadSuggested();
  }
  async function loadFriends(){ 
    var fr = await sb.from('social_follows').select('followed').eq('follower', me.id);
    var ids = (fr.data || []).map(function(f){ return f.followed; });
    await loadFriendsFrom(Object.fromEntries(ids.map(function(i){ return [i, true]; })), null);
  }
  async function loadFriendsFrom(myFollows, known){
    var box = document.getElementById('rsFriends');
    var ids = Object.keys(myFollows).filter(function(k){ return myFollows[k]; });
    if(!ids.length){ box.innerHTML = '<div class="empty">Todavía no agregas amigos.<br>¡Toca <b>Agregar</b> en una persona y conéctense! ♛</div>'; return; }
    var people = known || [];
    if(!known || !known.length){
      var res = await sb.from('profiles').select('id,display_name,country,color,last_seen,interests,age_range,visibility,registered,avatar_emoji,avatar_url,bio,username').in('id', ids);
      people = res.data || [];
    }
    var byId = {};
    people.forEach(function(p){ byId[p.id] = p; });
    box.innerHTML = ids.map(function(id){
      var p = byId[id] || { display_name: 'Amigo', country: '', color: 'w' };
      var isPrivF = p.visibility === 'privado';
      return '<div class="person">' + disc(p.color, isPrivF ? '🔒' : p.display_name, isPrivF ? '' : p.avatar_emoji, isPrivF ? '' : p.avatar_url) +
        '<div style="min-width:0"><div class="nm">' + (isPrivF ? '🔒 Perfil privado' : esc(flag(p.country) + censor(p.display_name))) + '</div>' +
        '<div class="sub">💖 Tu amigo en RAYDIG · ' + statusLine(p) + '</div></div>' +
        '<button type="button" class="dmbtn" data-dm="' + id + '" data-dmname="' + esc(censor((isPrivF ? 'Persona privada' : p.display_name) || 'Amigo')) + '" title="Mensaje privado">💬 Privado</button></div>';
    }).join('');
    box.querySelectorAll('[data-dm]').forEach(function(b){
      b.addEventListener('click', function(){ openDM(b.dataset.dm, b.dataset.dmname); });
    });
  }
  var dmPartner = null, dmPartnerName = '';
  var dmRowsCache = [];
  function dmSetTyping(txt){ var el = document.getElementById('dmTyping'); if(el) el.textContent = txt || ''; }
  async function dmUpdateStatus(pid){
    var el = document.getElementById('dmStatus');
    if(!el) return;
    if(onlineIds && onlineIds[pid]){ el.innerHTML = '🟢 <b>En línea ahora</b> · responde al instante ⚡'; return; }
    el.innerHTML = '🌙 <b>Desconectado ahora</b> · déjale tu mensaje: queda guardado y lo verá al volver 💌';
    try{
      var r = await sb.from('profiles').select('display_name,last_seen,visibility').eq('id', pid).maybeSingle();
      if(r && r.data){
        if(r.data.display_name && dmPartnerName === 'Amigo') dmPartnerName = r.data.display_name;
        var t = document.getElementById('dmTitle'); if(t) t.textContent = '💬 ' + dmPartnerName;
        if(r.data.visibility === 'privado') el.innerHTML = '🔒 <b>Perfil privado</b> · déjale un mensaje, lo verá al volver 💌';
        else if(r.data.last_seen) el.innerHTML += '<br><span style="opacity:.92">Última conexión: ' + when(r.data.last_seen) + '</span>';
      }
    }catch(e){}
  }
  var dmTypingSendTimer = null; var dmTypingStopTimer = null;
  function dmBroadcastTyping(on){
    try{
      if(!socialChannel || !me || !dmPartner) return;
      var pr = socialChannel.send({ type: 'broadcast', event: 'dm-typing', payload: { from: me.id, to: dmPartner, typing: !!on, name: (nameInp.value || '').trim() || displayName() } });
      if(pr && pr.catch) pr.catch(function(){});
    }catch(e){}
  }
  var dmRecorder = null; var dmRecChunks = []; var dmRecStream = null; var dmRecStartTs = 0; var dmRecTick = null; var dmRecDiscard = false; var dmRecTarget = 'dm'; var dmRecCtx = null; var dmRecAnalyser = null; var dmRecAnim = null;
  function dmRecFmt(sec){ var mm = Math.floor(sec / 60); var ss = sec % 60; return mm + ':' + (ss < 10 ? '0' : '') + ss; }
  function dmRecCleanupUI(){
    if(dmRecTick){ clearInterval(dmRecTick); dmRecTick = null; }
    if(dmRecStream){ dmRecStream.getTracks().forEach(function(t){ try{ t.stop(); }catch(e){} }); dmRecStream = null; }
    var bar = document.getElementById('dmRecBar'); if(bar) bar.hidden = true;
    var barC = document.getElementById('chatRecBar'); if(barC) barC.hidden = true;
    ['dmMicBtn', 'chatMicBtn'].forEach(function(idb){ var mb2 = document.getElementById(idb); if(mb2){ mb2.disabled = false; mb2.classList.remove('holding'); } });
    if(dmRecAnim){ cancelAnimationFrame(dmRecAnim); dmRecAnim = null; }
    if(dmRecCtx){ try{ dmRecCtx.close(); }catch(e){} dmRecCtx = null; dmRecAnalyser = null; }
  }
  async function dmStartRec(target){
    target = target || 'dm'; dmRecTarget = target;
    var warn = document.getElementById(target === 'chat' ? 'chatWarn' : 'dmWarn');
    if(target === 'dm' && !dmPartner){ if(warn) warn.textContent = '💬 Primero abre un mensaje privado con un amigo.'; return; }
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined'){ if(warn) warn.textContent = '🎙️ Tu navegador no permite grabar voz aquí. Prueba en Chrome o Edge actualizado.'; return; }
    try{ dmRecStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); }
    catch(e){ if(warn) warn.textContent = '🎙️ Permiso de micrófono denegado. Toca el candado 🔒 de la barra de direcciones y permite el micrófono.'; return; }
    var mime = '';
    ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'].forEach(function(mm){ if(!mime && MediaRecorder.isTypeSupported(mm)) mime = mm; });
    try{ dmRecorder = new MediaRecorder(dmRecStream, mime ? { mimeType: mime, audioBitsPerSecond: 128000 } : { audioBitsPerSecond: 128000 }); }
    catch(e){ dmRecCleanupUI(); if(warn) warn.textContent = '🎙️ No pude iniciar la grabadora en este navegador.'; return; }
    dmRecChunks = []; dmRecDiscard = false;
    dmRecorder.ondataavailable = function(ev){ if(ev.data && ev.data.size) dmRecChunks.push(ev.data); };
    dmRecorder.onstop = function(){ dmRecHandleStop(); };
    dmRecorder.start(250);
    try{
      dmRecCtx = new (window.AudioContext || window.webkitAudioContext)();
      var srcNode = dmRecCtx.createMediaStreamSource(dmRecStream);
      dmRecAnalyser = dmRecCtx.createAnalyser(); dmRecAnalyser.fftSize = 256;
      srcNode.connect(dmRecAnalyser);
      var dataArr = new Uint8Array(dmRecAnalyser.frequencyBinCount);
      var waveBar = document.getElementById(target === 'chat' ? 'chatRecBar' : 'dmRecBar');
      var tickWave = function(){
        dmRecAnim = requestAnimationFrame(tickWave);
        if(!dmRecAnalyser) return;
        dmRecAnalyser.getByteTimeDomainData(dataArr);
        var sum = 0; for(var wi = 0; wi < dataArr.length; wi++){ var vv = (dataArr[wi] - 128) / 128; sum += vv * vv; }
        var level = Math.min(1, Math.sqrt(sum / dataArr.length) * 4);
        var barsW = waveBar ? waveBar.querySelectorAll('.dm-wave i') : null;
        if(barsW) barsW.forEach(function(bEl, bIdx){ bEl.style.height = Math.min(24, 6 + Math.round(level * (8 + bIdx * 3) * (0.6 + Math.random() * 0.6))) + 'px'; });
      };
      tickWave();
    }catch(e){}
    dmRecStartTs = Date.now();
    var bar = document.getElementById(target === 'chat' ? 'chatRecBar' : 'dmRecBar'); if(bar) bar.hidden = false;
    var mb = document.getElementById(target === 'chat' ? 'chatMicBtn' : 'dmMicBtn'); if(mb){ mb.disabled = true; mb.classList.add('holding'); }
    var tm = document.getElementById(target === 'chat' ? 'chatRecTime' : 'dmRecTime'); if(tm) tm.textContent = '0:00';
    dmRecTick = setInterval(function(){ var sec = Math.floor((Date.now() - dmRecStartTs) / 1000); if(tm) tm.textContent = dmRecFmt(sec); if(sec >= 60) dmStopRec(false); }, 250);
    if(warn) warn.textContent = '';
  }
  function dmStopRec(discard){
    dmRecDiscard = !!discard;
    try{ if(dmRecorder && dmRecorder.state !== 'inactive'){ dmRecorder.stop(); } else if(dmRecorder){ dmRecHandleStop(); } }catch(e){ dmRecCleanupUI(); }
  }
  async function dmRecHandleStop(){
    var wasDiscard = dmRecDiscard;
    dmRecCleanupUI();
    if(wasDiscard){ dmRecChunks = []; dmRecorder = null; return; }
    var warn = document.getElementById('dmWarn');
    var type = (dmRecorder && dmRecorder.mimeType) || 'audio/webm';
    var blob = new Blob(dmRecChunks, { type: type }); dmRecChunks = []; dmRecorder = null;
    if(!blob.size || !sb || !me || (dmRecTarget === 'dm' && !dmPartner)) return;
    var ext = type.indexOf('mp4') >= 0 ? 'm4a' : (type.indexOf('ogg') >= 0 ? 'ogg' : 'webm');
    var isChatVoice = dmRecTarget === 'chat';
    var warnUse = isChatVoice ? (document.getElementById('chatWarn') || warn) : warn;
    if(warnUse) warnUse.textContent = '🎙️ Enviando tu nota de voz…';
    var dpath = me.id + '/' + (isChatVoice ? 'chat-voice-' : 'voice-') + Date.now() + '.' + ext;
    var up = await sb.storage.from('social-media').upload(dpath, blob, { contentType: type, upsert: false });
    if(up.error){ if(warnUse) warnUse.textContent = '😅 No se pudo enviar la nota de voz: ' + up.error.message; return; }
    var pub = sb.storage.from('social-media').getPublicUrl(dpath).data.publicUrl;
    var nm = (nameInp.value || '').trim() || displayName();
    if(isChatVoice){
      var resC = await sb.from('sala_messages').insert({ room: currentRoom, sender: me.id, sender_name: nm, country: document.getElementById('rsCountry').value || '', color: myColor, body: '🎙️ Nota de voz', media_url: pub, media_type: 'audio' });
      if(resC.error){ if(warnUse) warnUse.textContent = '😅 No se pudo enviar: ' + resC.error.message; return; }
      if(warnUse) warnUse.textContent = '';
      xpAdd(5, true); loadChat(); loadHot();
      return;
    }
    var resV = await sb.from('social_dms').insert({ sender: me.id, recipient: dmPartner, sender_name: nm, body: '🎙️ Nota de voz', media_url: pub, media_type: 'audio', is_adult: false });
    if(resV.error){ if(warn) warn.textContent = '😅 No se pudo enviar: ' + resV.error.message; return; }
    if(warn) warn.textContent = '';
    xpAdd(5, true);
    notifyUser(dmPartner, 'mensaje', null, '🎙️ Te envió una nota de voz');
    loadDM();
  }
  var profileSheetPartner = null; var profileSheetName = 'Amigo';
  async function openProfileSheet(pid, pname){
    var modal = document.getElementById('profileSheet');
    if(!modal || !pid) return;
    profileSheetPartner = pid; profileSheetName = pname || 'Amigo';
    var avEl = document.getElementById('profileSheetAvatar');
    var nmEl = document.getElementById('profileSheetName');
    var usEl = document.getElementById('profileSheetUser');
    var stEl = document.getElementById('profileSheetStatus');
    var bioEl = document.getElementById('profileSheetBio');
    var metaEl = document.getElementById('profileSheetMeta');
    var intsEl = document.getElementById('profileSheetInterests');
    if(avEl) avEl.innerHTML = disc('w', profileSheetName, avatarMap[pid], avatarUrlMap[pid]);
    if(avEl){ var dEl = avEl.querySelector('.disc'); if(dEl){ dEl.style.width = '104px'; dEl.style.height = '104px'; dEl.style.fontSize = '40px'; } }
    if(nmEl) nmEl.textContent = profileSheetName;
    if(usEl) usEl.textContent = '';
    if(bioEl) bioEl.textContent = '…';
    if(metaEl) metaEl.textContent = '';
    if(intsEl) intsEl.innerHTML = '';
    if(stEl) stEl.textContent = (onlineIds && onlineIds[pid]) ? '🟢 En línea ahora' : '🌙 Desconectado';
    modal.classList.add('show');
    try{
      var r = await sb.from('profiles').select('display_name,username,bio,avatar_url,avatar_emoji,country,interests,last_seen,visibility,registered').eq('id', pid).maybeSingle();
      if(r && r.data){
        var d = r.data;
        var isPriv = d.visibility === 'privado';
        if(!isPriv && d.display_name) profileSheetName = d.display_name;
        if(nmEl) nmEl.textContent = isPriv ? '🔒 Perfil privado' : profileSheetName;
        if(avEl) avEl.innerHTML = disc('w', profileSheetName, isPriv ? '' : d.avatar_emoji, isPriv ? '' : d.avatar_url);
        if(avEl){ var dEl2 = avEl.querySelector('.disc'); if(dEl2){ dEl2.style.width = '104px'; dEl2.style.height = '104px'; dEl2.style.fontSize = '40px'; } }
        if(usEl) usEl.textContent = (!isPriv && d.username && d.username.indexOf('u-') !== 0) ? '@' + d.username : '';
        if(bioEl) bioEl.textContent = isPriv ? 'Su información no es visible porque su perfil es privado 🔒' : (d.bio && d.bio.trim() ? d.bio.trim() : 'Hola, estoy en RAYDIG Social 💖');
        if(metaEl) metaEl.textContent = isPriv ? '' : (d.country ? (flag(d.country) + ' ' + d.country) : '');
        if(intsEl) intsEl.innerHTML = isPriv ? '' : (d.interests || '').split(',').filter(Boolean).map(function(t){ return '<span class="tag-chip">' + esc(INTEREST_LABELS[t] || t) + '</span>'; }).join('');
        if(stEl) stEl.textContent = (onlineIds && onlineIds[pid]) ? '🟢 En línea ahora' : ('🌙 Última vez: ' + (d.last_seen ? when(d.last_seen) : 'sin conexión reciente'));
      }
    }catch(e){}
  }
  function closeProfileSheet(){ var m2 = document.getElementById('profileSheet'); if(m2) m2.classList.remove('show'); }
  async function openDM(partnerId, partnerName){
    if(!sb || !me){ return; }
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(partnerId || '')) return;
    dmPartner = partnerId; dmPartnerName = partnerName || 'Amigo';
    document.getElementById('dmTitle').textContent = '💬 ' + dmPartnerName;
    document.getElementById('dmOverlay').classList.add('show');
    dmSetTyping('');
    var headAv = document.getElementById('dmHeadAvatar'); if(headAv) headAv.innerHTML = disc('w', dmPartnerName, avatarMap[partnerId], avatarUrlMap[partnerId]);
    ['dmMenu', 'dmSearchBar', 'dmAttachSheet', 'dmEmojiBar'].forEach(function(idp){ var pel = document.getElementById(idp); if(pel) pel.hidden = true; });
    var sendInit = document.getElementById('dmSend'); if(sendInit) sendInit.style.display = 'none';
    var micInit = document.getElementById('dmMicBtn'); if(micInit) micInit.style.display = '';
    dmUpdateStatus(partnerId);
    await loadDM();
    var inp = document.getElementById('dmInput');
    if(inp) inp.focus();
  }
  async function loadDM(){
    var box = document.getElementById('dmMsgs');
    if(!dmPartner){ box.innerHTML = '<div class="empty">💬 Abre un mensaje privado con un amigo…</div>'; return; }
    var res = await sb.from('social_dms').select('*')
      .or('and(sender.eq.' + me.id + ',recipient.eq.' + dmPartner + '),and(sender.eq.' + dmPartner + ',recipient.eq.' + me.id + ')')
      .order('created_at', { ascending: true }).limit(120);
    if(res.error || !res.data || !res.data.length){
      box.innerHTML = '<div class="empty">💬 “Todos somos desconocidos, hasta que nace una bonita amistad” ❤️<br>Saluda a <b>' + esc(dmPartnerName) + '</b> por primera vez en privado 🔒</div>';
      return;
    }
    var hayNoVistos = res.data.some(function(m){ return m.sender === dmPartner && m.recipient === me.id && !m.seen_at; });
    if(hayNoVistos){ try{ sb.from('social_dms').update({ seen_at: new Date().toISOString() }).eq('sender', dmPartner).eq('recipient', me.id).is('seen_at', null).then(function(){}); }catch(e){} }
    dmRowsCache = res.data;
    box.innerHTML = res.data.map(function(m){
      var mine = m.sender === me.id;
      var mediaDm = '';
      if(m.media_url && m.is_adult && !adultOk()) mediaDm = '<div class="adult-lock" style="padding:16px 10px;margin-top:6px"><span class="big">🔞</span>Foto/video para adultos (18+)<br>Confirma tu edad en ⚙️ Configuración.</div>';
      else if(m.media_url && m.media_type === 'image') mediaDm = '<img class="chat-media-img" src="' + esc(m.media_url) + '" alt="Foto compartida en privado" loading="lazy">';
      else if(m.media_url && m.media_type === 'video') mediaDm = '<video class="chat-media-img" src="' + esc(m.media_url) + '" controls playsinline preload="metadata"></video>';
      else if(m.media_url && m.media_type === 'audio') mediaDm = '<span class="voice-wrap"><audio controls preload="metadata" src="' + esc(m.media_url) + '"></audio><button type="button" class="voice-speed" data-vs="1" aria-label="Velocidad de la nota de voz">1×</button></span>';
      return '<div class="dm-bub ' + (mine ? 'mine' : 'theirs') + '">' + rich(m.body || '') + mediaDm +
        '<div style="font-size:11px;font-weight:850;color:' + (mine ? 'rgba(255,255,255,.85)' : '#8aa3c2') + ';margin-top:3px;text-align:' + (mine ? 'right' : 'left') + '">' + (mine ? 'Tú' : esc(m.sender_name || dmPartnerName)) + ' · ' + when(m.created_at) + (mine ? (m.seen_at ? ' <span style="color:#7dd3fc;font-weight:950">✓✓</span>' : ' ✓') : '') + '</div></div>';
    }).join('');
    box.scrollTop = box.scrollHeight;
  }
  async function dmInsertText(txt){
    if(!dmPartner || !sb || !me) return false;
    var nmT = (nameInp.value || '').trim() || displayName();
    var resT = await sb.from('social_dms').insert({ sender: me.id, recipient: dmPartner, sender_name: nmT, body: txt });
    if(resT.error){ var wT = document.getElementById('dmWarn'); if(wT) wT.textContent = '😅 No se pudo enviar: ' + resT.error.message; return false; }
    notifyUser(dmPartner, 'mensaje', null, '💬 Te envió un mensaje privado');
    loadDM();
    return true;
  }
  async function sendDM(){
    var inp = document.getElementById('dmInput');
    var warn = document.getElementById('dmWarn');
    var txt = (inp.value || '').trim();
    warn.textContent = '';
    if(!dmPartner){ warn.textContent = '💬 Primero abre un mensaje privado con un amigo.'; return; }
    if(!txt) return;
    if(!modCheckSend(warn, txt, true)) return;
    var nm = (nameInp.value || '').trim() || displayName();
    var res = await sb.from('social_dms').insert({
      sender: me.id, recipient: dmPartner, sender_name: nm, body: txt
    });
    if(res.error){ warn.textContent = '😅 No se pudo enviar: ' + res.error.message; return; }
    inp.value = '';
    dmBroadcastTyping(false);
    var sendR = document.getElementById('dmSend'); if(sendR) sendR.style.display = 'none';
    var micR = document.getElementById('dmMicBtn'); if(micR) micR.style.display = '';
    
    xpAdd(3, true);
    notifyUser(dmPartner, 'mensaje', null, '💬 Te envió un mensaje privado');
    loadDM();
  }
  function setCurrentRoom(room){
    /* La sala principal es tu casa 🏠 y eliges la comunidad que quieras 🧭 */
    if(!ROOMS[room]) room = 'social';
    currentRoom = room;
    salaReplyTo = null; var rbRoom = document.getElementById('chatReplyBar'); if(rbRoom) rbRoom.hidden = true;
    document.querySelectorAll('[data-roomdir]').forEach(function(b){
      b.classList.toggle('on', b.dataset.roomdir === room);
    });
    var note = document.getElementById('roomNote');
    if(note) note.innerHTML = ROOMS[room].note + '<br><span style="opacity:.85">🔒 Teléfonos solo por mensaje privado · Sin discriminación, con respeto 🛡️</span>';
    var inp = document.getElementById('chatInput');
    if(inp) inp.placeholder = 'Escribe en ' + ROOMS[room].name + '… 🌍';
    if(sb && me) loadChat();
  }
  function startRealtime(){
    var ch = sb.channel('raydig-social');
    socialChannel = ch;
    ch.on('presence', { event: 'sync' }, function(){
      var st = ch.presenceState();
      var keys = Object.keys(st);
      var metas = [];
      keys.forEach(function(k){ (st[k] || []).forEach(function(m){ metas.push(m); }); });
      var seen = {}, chips = [];
      onlineIds = {};
      metas.forEach(function(m){
        if(m.id) onlineIds[m.id] = m;
        var key = ((m.name || '') + '|' + (m.country || ''));
        if(seen[key]) return; seen[key] = 1; chips.push(m);
      });
      var realCount = Object.keys(onlineIds).length || keys.length;
      var co = document.getElementById('chatOnlineCount');
      if(co) co.textContent = realCount + ' personas reales en línea ahora';
      var poc = document.getElementById('peopleOnlineCount');
      if(poc) poc.textContent = '🟢 ' + realCount + ' en línea ahora';
      var pu = document.getElementById('pulseOnline'); if(pu) pu.textContent = '🟢 ' + realCount + ' en línea ahora';
      var box = document.getElementById('onlineNow');
      box.innerHTML = '<span class="tag">🟢 ' + realCount + ' en línea ahora · 24/7</span>' +
        chips.map(function(m){
        return '<span class="who clickable" data-onlineuser="' + esc(m.id || '') + '" data-onlinename="' + esc(censor(m.name || displayName())) + '" title="Conversar en privado">🟢 ' + esc(flag(m.country) + censor(m.name || displayName())) + esc(officialBadge(m.name || '')) + '</span>';
      }).join('');
      renderStories(chips);
      renderLivePeople(chips);
      roomDetectPresence(chips);
      renderRoomViewers(chips);
      renderLiveNowBar(chips);
      clearTimeout(presenceTimer);
      presenceTimer = setTimeout(function(){ loadPeople(); }, 900);
    })
    .on('broadcast', { event: 'dm-typing' }, function(payload){
      var d = (payload && (payload.payload || payload)) || {};
      if(!me || !dmPartner) return;
      if(d.to === me.id && d.from === dmPartner){
        if(d.typing) dmSetTyping('✍️ ' + (d.name || dmPartnerName) + ' está escribiendo…'); else dmSetTyping('');
      }
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'sala_messages' }, function(payload){
      var row = (payload && payload.new) || {};
      if(row.room === currentRoom) loadChat();
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'social_dms' }, function(payload){
      var row = (payload && payload.new) || {};
      if(!me || !dmPartner) return;
      if((row.sender === me.id && row.recipient === dmPartner) || (row.sender === dmPartner && row.recipient === me.id)) loadDM();
    })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'social_dms' }, function(payload){
      var row = (payload && payload.new) || {};
      if(!me || !dmPartner) return;
      if((row.sender === me.id && row.recipient === dmPartner) || (row.sender === dmPartner && row.recipient === me.id)) loadDM();
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'social_news' }, function(){ loadNews(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'social_reactions' }, function(){ loadChat(); })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'social_comments' }, function(payload){
      var row = (payload && payload.new) || {};
      var box = row.post_id ? document.getElementById('comments-' + row.post_id) : null;
      if(box && !box.hidden) loadComments(row.post_id);
      else{
        var cnt = row.post_id ? document.getElementById('cCount-' + row.post_id) : null;
        if(cnt) cnt.textContent = (+cnt.textContent || 0) + 1;
      }
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'social_notifications' }, function(payload){
      var row = (payload && payload.new) || {};
      if(me && row.user_id === me.id) loadNotifCount();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'stories' }, function(){ loadStoriesRow(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'social_posts' }, function(){ loadFeed(); loadVideos(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'social_likes' }, function(){ loadFeed(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'social_follows' }, function(){ loadPeople(); loadVideos(); })
    .subscribe(async function(status){
      if(status === 'SUBSCRIBED'){
        var nm = (nameInp.value || '').trim() || displayName();
        await ch.track({ id: me.id, name: nm, country: document.getElementById('rsCountry').value || '', color: myColor, avatar_emoji: myAvatarEmoji(), avatar_url: myAvatarUrl(), at: Date.now() });
      }
    });
  }
  /* ===== Fotos y videos directos en la sala unica 📸 ===== */
  document.getElementById('chatAttachBtn').addEventListener('click', function(){
    document.getElementById('chatMediaFile').click();
  });
  document.getElementById('chatMediaFile').addEventListener('change', async function(){
    var f = this.files && this.files[0];
    this.value = '';
    var warn = document.getElementById('chatWarn');
    if(warn) warn.textContent = '';
    if(!f || !sb || !me) return;
    var isVid = f.type.indexOf('video/') === 0;
    var isImg = f.type.indexOf('image/') === 0;
    if(!isImg && !isVid){ if(warn) warn.textContent = '📸 Elige una foto o un video válido.'; return; }
    if(f.size > 25 * 1024 * 1024){ if(warn) warn.textContent = '📹 Tu archivo supera 25 MB. Prueba uno más liviano.'; return; }
    var cap = '📸 ¡Hola! Comparto mi ' + (isVid ? 'video' : 'foto') + ' con todos 💖';
    if(!modCheckSend(warn, cap, false)) return;
    if(warn) warn.textContent = '⏳ Subiendo tu ' + (isVid ? 'video' : 'foto') + '…';
    var ext = (String(f.name).split('.').pop() || (isVid ? 'mp4' : 'jpg')).toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var cpath = me.id + '/chat-' + Date.now() + '.' + ext;
    var up = await sb.storage.from('social-media').upload(cpath, f, { contentType: f.type || undefined, upsert: false });
    if(up.error){ if(warn) warn.textContent = '😅 No se pudo subir: ' + up.error.message; return; }
    var pub = sb.storage.from('social-media').getPublicUrl(cpath).data.publicUrl;
    var nm2 = (nameInp.value || '').trim() || displayName();
    var res2 = await sb.from('sala_messages').insert({
      room: 'social', sender: me.id, sender_name: nm2,
      country: document.getElementById('rsCountry').value || '',
      color: myColor, body: cap, media_url: pub, media_type: isVid ? 'video' : 'image'
    });
    if(res2.error){ if(warn) warn.textContent = '😅 No se pudo publicar: ' + res2.error.message; return; }
    if(warn) warn.textContent = '';
    xpAdd(10); missionDone('photo', 1);
    loadChat(); loadHot();
  });
  document.getElementById('chatSend').addEventListener('click', function(){ sendChat(); });
  document.getElementById('chatInput').addEventListener('keydown', function(e){ if(e.key === 'Enter') sendChat(); });
  /* ===== Aviso de responsabilidad: puerta obligatoria para subir contenido 18+ ===== */
  function confirmAdultResponsibility(){
    return new Promise(function(resolve){
      var modal = document.getElementById('adultWarnModal');
      var chk = document.getElementById('awAccept');
      var ok = document.getElementById('awOk');
      var cancel = document.getElementById('awCancel');
      if(!modal || !ok || !cancel){ resolve(false); return; }
      if(chk) chk.checked = false;
      ok.disabled = true;
      modal.classList.add('show');
      function done(v){
        modal.classList.remove('show');
        ok.onclick = null; cancel.onclick = null; modal.onclick = null;
        if(chk) chk.onchange = null;
        resolve(v);
      }
      if(chk) chk.onchange = function(){ ok.disabled = !chk.checked; };
      ok.onclick = function(){ done(true); };
      cancel.onclick = function(){ done(false); };
      modal.onclick = function(e){ if(e.target === modal) done(false); };
    });
  }
  async function downscaleImage(file, maxSide){
    maxSide = maxSide || 1600;
    var bitmap = null;
    try{ bitmap = await createImageBitmap(file); }catch(e){ return file; }
    var w = bitmap.width; var h = bitmap.height;
    var scale = Math.min(1, maxSide / Math.max(w, h));
    if(scale >= 1){ try{ bitmap.close(); }catch(e){} return file; }
    var cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(w * scale)); cv.height = Math.max(1, Math.round(h * scale));
    cv.getContext('2d').drawImage(bitmap, 0, 0, cv.width, cv.height);
    try{ bitmap.close(); }catch(e){}
    var blob = await new Promise(function(res){ cv.toBlob(res, 'image/jpeg', 0.85); });
    if(!blob) return file;
    try{ return new File([blob], 'foto.jpg', { type: 'image/jpeg' }); }catch(e){ return blob; }
  }
  document.getElementById('rsPost').addEventListener('click', async function(){
    var warn = document.getElementById('rsWarn');
    var body = bodyEl.value.trim();
    var nm = (nameInp.value || '').trim();
    warn.textContent = '';
    if(!termsAccepted()){ openTerms(); warn.textContent = '💖 Primero acepta nuestras reglas de convivencia para publicar.'; return; }
    if(!sb || !me){ warn.textContent = '⏳ Espera a conectar…'; return; }
    if(nm.length < 2){ warn.textContent = '✍️ Escribe tu nombre para publicar.'; nameInp.focus(); return; }
    var videoUrl = '';
    var vInp = document.getElementById('rsVideoUrl');
    var vRaw = vInp ? (vInp.value || '').trim() : '';
    if(vRaw){
      videoUrl = normalizeVideoUrl(vRaw);
      if(!videoUrl){ warn.textContent = '🔗 Ese enlace de video no es válido. Usa un enlace de YouTube, Vimeo o un MP4 directo.'; return; }
    }
    var isAdult = false;
    var adultChk = document.getElementById('rsAdult');
    if(adultChk && adultChk.checked){
      isAdult = true;
      if(!adultOk()){ warn.textContent = '🔞 Para publicar contenido 18+ primero confirma tu mayoría de edad en ⚙️ Configuración.'; return; }
      var respOk = await confirmAdultResponsibility();
      if(!respOk){ warn.textContent = '⚠️ Publicación cancelada: falta tu aceptación de responsabilidad.'; return; }
    }
    if(!body && !rsMediaFileObj && !videoUrl){ warn.textContent = '✍️ Escribe un mensaje lindo, adjunta una foto/video 📸 o pega un enlace 🎬.'; bodyEl.focus(); return; }
    if(!body) body = videoUrl ? '🎬 ¡Hola! Comparto este video con todos 💖' : '📸 ¡Hola, mundo! Comparto este momento con todos 💖';
    if(!modCheckSend(warn, nm + ' ' + body, false)) return;
    if(isReservedName(nm)){ warn.textContent = '🛡️ Ese nombre está reservado para cuentas oficiales RAYDIG. Elige otro en ⚙️ Configuración.'; return; }
    localStorage.setItem('raydig_social_name', nm);
    localStorage.setItem('raydig_social_country', document.getElementById('rsCountry').value || '');
    var mediaUrl = '', mediaType = '';
    if(rsMediaFileObj){
      var ext = (String(rsMediaFileObj.name).split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
      var mpath = me.id + '/' + Date.now() + '.' + ext;
      if(rsMediaFileObj && rsMediaFileObj.type.indexOf('image/') === 0 && rsMediaFileObj.type !== 'image/gif'){
        try{ rsMediaFileObj = await downscaleImage(rsMediaFileObj, 1600); }catch(e){}
      }
      var up = await sb.storage.from('social-media').upload(mpath, rsMediaFileObj, { contentType: rsMediaFileObj.type || undefined, upsert: false });
      if(up.error){ warn.textContent = '😅 No se pudo subir tu archivo: ' + up.error.message; return; }
      mediaUrl = sb.storage.from('social-media').getPublicUrl(mpath).data.publicUrl;
      mediaType = rsMediaFileObj.type.indexOf('video') === 0 ? 'video' : 'image';
    }
    var res = await sb.from('social_posts').insert({
      author: me.id, author_name: nm,
      country: document.getElementById('rsCountry').value || '',
      color: myColor, body: body, media_url: mediaUrl, media_type: mediaType, video_url: videoUrl, is_adult: isAdult
    });
    if(res.error){ warn.textContent = '😅 No se pudo publicar: ' + res.error.message; return; }

    var storyChk = document.getElementById('rsStoryShare');
    if(storyChk && storyChk.checked){
      var sBody = body;
      var sMedia = mediaUrl || videoUrl;
      var sType = mediaUrl ? mediaType : (videoUrl ? 'video' : 'text');
      storyInsertRow({ media_url: sMedia, media_type: sType, body: (sType === 'text' ? sBody : ''), bg: 0 }).then(function(){ loadStoriesRow(); });
      storyChk.checked = false;
    }    bodyEl.value = ''; countEl.textContent = '280';
    clearRsMedia();
    if(vInp) vInp.value = '';
    var adultChk2 = document.getElementById('rsAdult');
    if(adultChk2) adultChk2.checked = false;
    loadVideos();
    xpAdd(mediaType || videoUrl ? 25 : 15);
    missionDone('post', 1);
    if(mediaType || videoUrl) missionDone('photo', 1);
    await upsertMe(); loadFeed(); loadPeople();
  });
  /* ===== Agente IA RAYDIG: asistente local que mejora el chat ===== */
  var aiLastPublish = '';
  function aiNorm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
  function aiBub(who, html, publishText){
    var box = document.getElementById('aiMsgs');
    if(!box) return null;
    var d = document.createElement('div');
    d.className = 'ai-bub ' + who;
    d.innerHTML = html;
    if(publishText){
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ai-pub'; b.textContent = '📣 Publicar esto en la sala';
      b.addEventListener('click', function(){ aiPublish(publishText); });
      d.appendChild(document.createElement('br'));
      d.appendChild(b);
    }
    box.appendChild(d);
    box.scrollTop = box.scrollHeight;
    return d;
  }
  async function aiPublish(txt){
    var warn = document.getElementById('aiWarn');
    if(warn) warn.textContent = '';
    if(!sb || !me){ if(warn) warn.textContent = '⏳ Espera a conectar…'; return; }
    if(!modCheckSend(warn, txt, false)) return;
    var nm = (nameInp.value || '').trim() || displayName();
    if(isReservedName(nm)){ warn.textContent = '🛡️ Ese nombre está reservado para cuentas oficiales RAYDIG. Cámbialo en ⚙️ Configuración.'; return; }
    var res = await sb.from('sala_messages').insert({
      room: currentRoom, sender: me.id, sender_name: nm,
      country: document.getElementById('rsCountry').value || '',
      color: myColor, body: txt.slice(0,160)
    });
    if(res.error){ if(warn) warn.textContent = '😅 No se pudo publicar: ' + res.error.message; return; }
    aiBub('bot', '✅ <b>¡Publicado en ' + esc(ROOMS[currentRoom].name) + '!</b> Revisa la sala 💬♛');
    loadChat();
  }
  async function aiRoomSummary(){
    if(!sb || !me) return '⏳ Todavía estoy conectando… dime en unos segundos.';
    var res = await sb.from('sala_messages').select('sender_name,body,created_at').eq('room', currentRoom).order('created_at', { ascending: false }).limit(60);
    var rows = (res.data || []).slice().reverse();
    if(!rows.length) return '📊 La sala <b>' + esc(ROOMS[currentRoom].name) + '</b> está en silencio todavía. ¡Sé tú la primera persona en saludar! “Todos somos desconocidos, hasta que nace una bonita amistad” 💬❤️ Un saludo bonito abre todas las puertas 🚪';
    var names = {};
    rows.forEach(function(r){ names[r.sender_name] = (names[r.sender_name]||0)+1; });
    var top = Object.keys(names).sort(function(a,b){ return names[b]-names[a]; }).slice(0,3)
      .map(function(n){ return esc(n) + ' (' + names[n] + ')'; }).join(' · ');
    var last = rows[rows.length-1];
    return '📊 <b>Resumen de ' + esc(ROOMS[currentRoom].name) + ':</b><br>• Mensajes recientes: <b>' + rows.length + '</b><br>• Personas más activas: ' + top + '<br>• Último mensaje: <b>' + esc(last.sender_name) + '</b>: “' + esc(String(last.body||'').slice(0,90)) + '”<br>💡 <b>Mi sugerencia:</b> saluda por su nombre a alguien activo y reta una partida en ♛ Sala de juego. ¡Así nacen las amistades! 💖';
  }
  function aiIntent(q){
    var t = aiNorm(q);
    var nm = (nameInp.value || '').trim() || 'campeón';
    var flagTxt = flag(document.getElementById('rsCountry').value || '');
    if(/18|adulto|contenido.*menor|menores/.test(t)){
      var sc2 = document.getElementById('settingsCard');
      if(sc2) setTimeout(function(){ sc2.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      return { html: '🔞 <b>Regla de oro RAYDIG:</b> el contenido para adultos (18+) va <b>bloqueado</b> hasta confirmar la mayoría de edad en ⚙️ Configuración, y el contenido íntimo <b>solo en mensajes privados entre adultos</b> 🔒 Nada de eso en público: comparte libre, pero sin abusar 🛡️ Si ves algo inapropiado, toca 🚩 Reportar.' };
    }
    if(/sala|cuarto|comunidad|grupo|hablar de|conversar de/.test(t)){
      var rc = document.getElementById('roomsCard');
      if(rc) setTimeout(function(){ rc.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      return { html: '🧭 <b>¡Todas las salas del mundo!</b> En el directorio <b>🧭 Todas las salas</b> tienes 31 comunidades: 🎬 Videos, 📸 Foto, 🍳 Cocina, ✈️ Viajes, 💘 Amor, 😂 Humor, 🎮 Gamers, 💼 Emprendedores, 🐾 Animales, 🎤 Karaoke, 🎓 Estudiantes y más. Toca una y entra al instante 💬 Tu casa siempre es 🌍 Todos juntos' };
    }
    if(/registr|perfil|privado|publico|visita|configuracion|cuenta/.test(t)){
      var sc = document.getElementById('settingsCard');
      if(sc) setTimeout(function(){ sc.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      return { html: '⚙️ <b>Tu configuración de perfil:</b> 👁️ puedes entrar como <b>visita</b> sin registrarte, o ⭐ <b>registrarte</b> con tu nombre para tu insignia ✓. Además elige 🌍 <b>público</b> (todos te descubren) o 🔒 <b>privado</b> (solo se ve “perfil privado”). Está justo aquí en la tarjeta de configuración 👉' };
    }
    if(/edad|interes|afinidad|gente.*parecid|mismo.*gusto|conocer.*joven|conocer.*mayor/.test(t)){
      var pf = document.getElementById('peopleCard');
      if(pf) setTimeout(function(){ pf.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      return { html: '🎯 <b>¡Chat por edades e intereses!</b> En tu perfil elige tu <b>🎂 rango de edad</b> (18+) y tus <b>💖 intereses</b>. Luego en <b>👥 Conoce gente</b> filtra por 🎮🎵⚽💻🐾📰📚🎨 y descubre personas afines — siempre en la <b>sala única</b>, con respeto y sin discriminación 🌍' };
    }
    if(/animal|mascota|perro|gato|adopt|ballena|pajaro|ave|caballo/.test(t)){
      setCurrentRoom('animales');
      var ac = document.getElementById('animalCard');
      if(ac) setTimeout(function(){ ac.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      return { html: '🐾 <b>¡A Mundo Animal!</b> Bienvenido al <b>espacio animalista</b> 💖 Sube la foto de tu mascota 📸, cuenta su travesura y defendamos juntos a todos los animales 🌍 <b>Adopta, no compres</b> 🐶🐱' };
    }
    if(/noticia|actualidad|tiempo|clima|lluvia|temperatura|pronostico|titular/.test(t)){
      setCurrentRoom('actualidad');
      var ab = document.getElementById('actualidadBox');
      if(ab) setTimeout(function(){ ab.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      return { html: '📰 <b>¡A la actualidad!</b> Arriba tienes las <b>noticias de Chile 🇨🇱, Venezuela 🇻🇪 y el mundo 🌍</b> y el <b>tiempo en vivo 🌦️</b> de Santiago y Caracas (se actualiza solo cada 30 min 🔄). Te dejo en la sala <b>📰 Actualidad</b> para comentarlas 💬' };
    }
    if(/jugar|partida|rival|reto|desafio|vencer/.test(t)){
      setCurrentRoom('juego');
      var txt1 = '🎮 ¡Busco rival para una partida en RAYDIG! ¿Quién se anima? ⚔️';
      return { html: '🎮 <b>¡Perfecto!</b> Te llevo directo a la <b>♛ Sala de juego</b>. Ahí retan rivales y luego juegan con el enlace de mesa privada. Si quieres, publico un reto por ti 👇', publish: txt1 };
    }
    if(/musica|cancion|artista|cantar|baile/.test(t)){
      setCurrentRoom('musica');
      return { html: '🎵 <b>¡Buen gusto!</b> Te llevo a la sala <b>🎵 Música y arte</b>. Comparte tu canción favorita y presume tu vibra 🎶' };
    }
    if(/deporte|futbol|fut|basquet|tenis|equipo/.test(t)){
      setCurrentRoom('deportes');
      return { html: '⚽ <b>¡Vamos!</b> Te llevo a <b>⚽ Deportes</b>. Cuéntanos tu equipo y tu pasión 🏆' };
    }
    if(/python|programa|tecnolog|comput|aprende|codigo/.test(t)){
      setCurrentRoom('tecnologia');
      return { html: '💻 <b>¡Manos al teclado!</b> Te llevo a <b>💻 Tecnología</b> y recuerda: en Rafamático tienes el <b>curso de Python gratis</b> con laboratorio 🐍' };
    }
    if(/amiga|amigo|conocer|conversar|hablar con gente/.test(t)){
      setCurrentRoom('amigos');
      var txt2 = '💖 ¡Hola a todos! Soy ' + nm + ' ' + flagTxt + 'y quiero conocer gente nueva 🌍 ¡Salúdenme! 💬';
      return { html: '💖 <b>¡Me encanta!</b> Te llevo a la sala <b>💖 Amigos</b>. Mi fórmula de oro: 1) preséntate con tu nombre y país, 2) pregunta algo lindo, 3) si hay química, abre un <b>mensaje privado</b> 💬. ¡Publico tu presentación si quieres! 👇', publish: txt2 };
    }
    if(/saludo|escrib|redact|presenta/.test(t)){
      var txt3 = '💬❤️ ¡Hola, mundo! Soy ' + nm + ' ' + flagTxt + '“Todos somos desconocidos, hasta que nace una bonita amistad” 🌍 ¡Cuéntenme de qué país son y hagamos amigos! ♛';
      return { html: '✍️ <b>¡Con gusto!</b> Te escribí un saludo con buena onda. Toca publicar si te gusta 👇', publish: txt3 };
    }
    if(/invit|enlace|compartir|whatsapp|telegram/.test(t)){
      return { html: '💌 <b>Invita a todo el mundo:</b> en la tarjeta <b>💌 Invita a tus amigos</b> de la página tienes botones de WhatsApp y Telegram con tu enlace personal. 🔒 Es <b>100% confidencial</b>: solo compartes el enlace, nadie ve tu teléfono ni tus invitaciones.' };
    }
    if(/regla|moderador|telefono|numero|prohibido|spam|insulto/.test(t)){
      return { html: '🛡️ <b>Reglas de oro RAYDIG:</b><br>1) 💛 Todo con respeto: cero insultos, cero lenguaje sexual o discriminatorio.<br>2) 🔒 Teléfonos <b>solo por mensaje privado</b>, con tu confianza.<br>3) 🚫 Cero spam.<br>El <b>Moderador RAYDIG</b> vigila 24/7 (también en el servidor): 3 advertencias = silencio temporal ⏸️' };
    }
    if(/consejo|tip|como.*amigo|popular|mejor.*chat|mejorar/.test(t)){
      return { html: '💡 <b>Consejos del Agente IA para hacer amigos aquí:</b><br>• 🌍 Preséntate: nombre + bandera + una frase tuya.<br>• ❓ Pregunta algo lindo (“¿de qué país eres?”).<br>• ♛ Reta una partida: jugar juntos crea amistad.<br>• 💬 Si hay buena onda, abre un <b>privado</b> 🔒.<br>• 📣 Publica en el muro algo bonito cada día.<br>¡Constancia + respeto = comunidad! 🚀' };
    }
    if(/gracias/.test(t)){
      return { html: '💖 <b>¡De nada, campeón!</b> Para eso estoy: para que tu chat sea el mejor 🌍♛ ¿Seguimos? Pídeme un saludo, un reto o el resumen de la sala 📊' };
    }
    if(/hola|buenas|buenos dias|buenas tardes/.test(t)){
      var txt4 = '💬 ¡Hola a todos! Soy ' + nm + ' ' + flagTxt + 'Acabo de llegar a RAYDIG Social 🌍 ¡Salúdenme y hagamos amigos! 💖';
      return { html: '💬 <b>¡Hola, ' + esc(nm) + '!</b> “Todos somos desconocidos, hasta que nace una bonita amistad” ❤️ Cuéntame: ¿quieres <b>jugar</b> 🎮, conocer <b>amigos</b> 💖 o que te escriba un <b>saludo</b> ✍️? O toca <b>📣 Publicar</b> para presentarte con este saludo 👇', publish: txt4 };
    }
    return { html: '🤖 <b>¡Buena pregunta!</b> Puedo ayudarte a: 🎮 encontrar rival (prueba “quiero jugar”), 💖 conocer amigos, ✍️ escribir un saludo bonito, 📊 resumir la sala o 💡 darte consejos. 👉 Sobre “<i>' + esc(String(q).slice(0,80)) + '</i>”: si quieres, lo publico en <b>' + esc(ROOMS[currentRoom].name) + '</b> para que la sala te responda.', publish: String(q).slice(0,160) };
  }
  async function aiAsk(raw){
    var q = (raw || '').trim();
    if(!q) return;
    aiBub('me', esc(q));
    var t = aiNorm(q);
    if(/resumen|estadistica|actividad|quien.*activo|que.*pasa.*sala/.test(t)){
      var typing = aiBub('bot', '🤖 Analizando la sala… 📊');
      var sum = await aiRoomSummary();
      if(typing) typing.innerHTML = sum;
      return;
    }
    var r = aiIntent(q);
    aiBub('bot', r.html, r.publish || '');
  }
  function aiOpen(){
    var aiPanelNow = document.getElementById('aiPanel'); if(!aiPanelNow) return; aiPanelNow.classList.add('show');
    var box = document.getElementById('aiMsgs');
    if(box && !box.children.length){
      aiBub('bot', '🤖 <b>¡Hola, campeón!</b> Soy el <b>Agente IA RAYDIG</b> 💬 Estoy aquí para mejorar tu chat en cada visita: te llevo a la sala correcta, te escribo saludos, resumo la actividad y te doy consejos para hacer amigos 🌍<br><br>👇 Toca una opción o escríbeme lo que necesites.');
    }
    var inp = document.getElementById('aiInput');
    if(inp) inp.focus();
  }
  /* ===== Subir fotos y videos al muro (Instagram RAYDIG) ===== */
  var rsMediaFileObj = null, rsMediaObjUrl = null;
  function clearRsMedia(){
    if(rsMediaObjUrl){ try{ URL.revokeObjectURL(rsMediaObjUrl); }catch(e){} }
    rsMediaFileObj = null; rsMediaObjUrl = null;
    var pv = document.getElementById('rsMediaPreview'); if(pv) pv.innerHTML = '';
    var rm = document.getElementById('rsMediaRemove'); if(rm) rm.hidden = true;
    var fi = document.getElementById('rsMediaFile'); if(fi) fi.value = '';
  }
  document.getElementById('rsMediaBtn').addEventListener('click', function(){
    document.getElementById('rsMediaFile').click();
  });
  document.getElementById('rsMediaRemove').addEventListener('click', clearRsMedia);
  document.getElementById('rsMediaFile').addEventListener('change', function(){
    var f = this.files && this.files[0];
    var warn = document.getElementById('rsWarn');
    if(warn) warn.textContent = '';
    if(!f) return;
    var isImg = f.type.indexOf('image/') === 0, isVid = f.type.indexOf('video/') === 0;
    if(!isImg && !isVid){ if(warn) warn.textContent = '📸 Elige una foto o un video válido.'; clearRsMedia(); return; }
    if(f.size > 25 * 1024 * 1024){ if(warn) warn.textContent = '📹 Tu archivo supera 25 MB. Prueba uno más liviano.'; clearRsMedia(); return; }
    if(rsMediaObjUrl){ try{ URL.revokeObjectURL(rsMediaObjUrl); }catch(e){} }
    rsMediaFileObj = f;
    rsMediaObjUrl = URL.createObjectURL(f);
    var pv = document.getElementById('rsMediaPreview');
    if(pv) pv.innerHTML = isVid
      ? '<video class="rs-media-prev" src="' + rsMediaObjUrl + '" controls playsinline></video>'
      : '<img class="rs-media-prev" src="' + rsMediaObjUrl + '" alt="Vista previa de tu foto">';
    var rm = document.getElementById('rsMediaRemove'); if(rm) rm.hidden = false;
  });
  /* ===== Historias estilo Instagram + navegacion inferior movil ===== */
  /* ===== Historias inteligentes: arriba, 24h, visor y respuestas ===== */
  var storyGroups = []; var storyRenderedGroups = []; var storyOnlineMetas = {};
  var storySeenSet = {};
  try{ (JSON.parse(localStorage.getItem('raydig_stories_seen') || '{}') || {}); }catch(e){}
  try{ storySeenSet = JSON.parse(localStorage.getItem('raydig_stories_seen') || '{}') || {}; }catch(e){ storySeenSet = {}; }
  var storyCurrent = { gi: 0, si: 0 }; var storyTimer = null; var storyBgSel = 0;
  function storyMarkSeen(id){
    if(!id || storySeenSet[id]) return;
    storySeenSet[id] = 1;
    var keys = Object.keys(storySeenSet).slice(-200);
    var trimmed = {}; keys.forEach(function(k){ trimmed[k] = 1; });
    storySeenSet = trimmed;
    try{ localStorage.setItem('raydig_stories_seen', JSON.stringify(storySeenSet)); }catch(e){}
  }
  async function loadStoriesRow(){
    var row = document.getElementById('storyRow');
    if(!row || !sb) return;
    try{
      var since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      var r = await sb.from('stories').select('*').gte('created_at', since).order('created_at', { ascending: true }).limit(250);
      if(r.error || !r.data){ storyGroups = []; renderStories(Object.values(storyOnlineMetas)); return; }
      var map = {}; var order = [];
      r.data.forEach(function(st){
        var aid = st.author;
        if(!map[aid]){ map[aid] = { author: aid, name: st.author_name || 'Alguien', country: st.country || '', color: st.color || 'w', avatar_emoji: st.avatar_emoji || '', avatar_url: st.avatar_url || '', items: [], latest: st.created_at }; order.push(aid); }
        map[aid].items.push(st);
        map[aid].latest = st.created_at;
        if(st.author_name) map[aid].name = st.author_name;
        if(st.avatar_url) map[aid].avatar_url = st.avatar_url;
        if(st.avatar_emoji) map[aid].avatar_emoji = st.avatar_emoji;
      });
      var groups = order.map(function(id){ return map[id]; });
      groups.sort(function(a, b){ return String(b.latest).localeCompare(String(a.latest)); });
      var myId = me ? me.id : null;
      var own = groups.filter(function(g){ return g.author === myId; });
      var others = groups.filter(function(g){ return g.author !== myId; });
      var unviewed = others.filter(function(g){ return g.items.some(function(it){ return !storySeenSet[it.id]; }); });
      var viewed = others.filter(function(g){ return g.items.every(function(it){ return !!storySeenSet[it.id]; }); });
      storyGroups = own.concat(unviewed, viewed);
    }catch(e){ storyGroups = []; }
    renderStories(Object.values(storyOnlineMetas));
  }
  function renderStories(people){
    var row = document.getElementById('storyRow');
    if(!row) return;
    storyOnlineMetas = {};
    (people || []).forEach(function(m){ if(m && m.id) storyOnlineMetas[m.id] = m; });
    var rooms = [['top','🌍','Todos'],['news','📰','Noticias'],['musica','🎵','Música'],['animal','🐾','Animal']];
    var myNm = '';
    try{ myNm = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || '').trim(); }catch(e){}
    var myName = myNm || displayName();
    var ownGroup = null;
    storyGroups.forEach(function(g){ if(me && g.author === me.id) ownGroup = g; });
    var html = '';
    html += '<button type="button" class="story" data-mystory="1" title="' + (ownGroup ? 'Ver tu historia' : 'Crear tu historia') + '"><span class="story-ring ' + (ownGroup ? 'live-grad' : 'own-empty') + '">' + disc((typeof myColor !== 'undefined' ? myColor : 'w'), myName, myAvatarEmoji(), myAvatarUrl()) + (ownGroup ? '' : '<span class="story-plus">+</span>') + '</span><span class="lbl">Tu historia</span></button>';
    storyRenderedGroups = storyGroups.slice();
    storyRenderedGroups.forEach(function(g, gi){
      if(me && g.author === me.id) return;
      var seenAll = g.items.every(function(it){ return !!storySeenSet[it.id]; });
      var online = !!(onlineIds && onlineIds[g.author]);
      html += '<button type="button" class="story" data-storygroup="' + gi + '" title="Historia de ' + esc(censor(g.name)) + '"><span class="story-ring ' + (seenAll ? 'seen' : 'live-grad') + '">' + disc(g.color, g.name, g.avatar_emoji, g.avatar_url) + (online ? '<span class="dot"></span>' : '') + '</span><span class="lbl">' + esc(censor(String(g.name || 'Alguien').split(/\s+/)[0])) + '</span></button>';
    });
    var seenAuthors = {};
    storyGroups.forEach(function(g){ seenAuthors[g.author] = 1; });
    (people || []).slice(0, 14).forEach(function(m){
      var uid2 = m.id || '';
      if(!m.name || !uid2 || seenAuthors[uid2] || (me && uid2 === me.id)) return;
      seenAuthors[uid2] = 1;
      html += '<button type="button" class="story" data-storyuser="' + esc(uid2) + '" data-storyname="' + esc(censor(m.name)) + '" title="En línea ahora · sin historia — toca para conversar"><span class="story-ring live">' + disc(m.color, m.name, m.avatar_emoji, m.avatar_url) + '<span class="dot"></span></span><span class="lbl">🟢 ' + esc(censor(String(m.name).split(/\s+/)[0] || m.name)) + '</span></button>';
    });
    html += rooms.map(function(r){
      return '<button type="button" class="story" data-highlight="' + r[0] + '"><span class="story-ring"><span class="disc w">' + (ICONS_STORY[r[0]] || r[1]) + '</span></span><span class="lbl">' + r[2] + '</span></button>';
    }).join('');
    row.innerHTML = html;
    row.querySelectorAll('[data-highlight]').forEach(function(b){
      b.addEventListener('click', function(){
        var hh = b.dataset.highlight;
        if(hh === 'top'){ window.scrollTo({ top: 0, behavior: 'smooth' }); }
        else if(hh === 'news'){ igScroll(document.getElementById('actualidadBox')); }
        else if(hh === 'animal'){ igScroll(document.getElementById('animalCard')); }
        else if(hh === 'musica'){ setCurrentRoom('musica'); igScroll(document.getElementById('chatMsgs')); xpToast('🎵 Sala de Música y arte ¡A conversar!'); }
      });
    });
    row.querySelectorAll('[data-storyuser]').forEach(function(b){
      b.addEventListener('click', function(){ if(b.dataset.storyuser) openDM(b.dataset.storyuser, b.dataset.storyname); });
    });
    row.querySelectorAll('[data-mystory]').forEach(function(b){
      b.addEventListener('click', function(){
        if(ownGroup){
          var ownIdx = storyRenderedGroups.findIndex(function(g){ return me && g.author === me.id; });
          if(ownIdx >= 0){ openStoryViewer(ownIdx, 0); return; }
        }
        openStoryCreate();
      });
    });
    row.querySelectorAll('[data-storygroup]').forEach(function(b){
      b.addEventListener('click', function(){ openStoryViewer(+b.dataset.storygroup, 0); });
    });
  }
  function openStoryCreate(){
    var m = document.getElementById('storyCreate');
    if(m) m.classList.add('show');
  }
  function closeStoryCreate(){
    var m = document.getElementById('storyCreate');
    if(m) m.classList.remove('show');
    var tb = document.getElementById('storyTextBox'); if(tb) tb.hidden = true;
    var w = document.getElementById('storyCreateWarn'); if(w) w.textContent = '';
  }
  async function storyInsertRow(fields){
    var nm = '';
    try{ nm = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || '').trim(); }catch(e){}
    if(!nm) nm = displayName();
    var base = { author: me.id, author_name: nm, country: document.getElementById('rsCountry').value || '', color: myColor, avatar_emoji: myAvatarEmoji(), avatar_url: myAvatarUrl() };
    var row = Object.assign(base, fields);
    return await sb.from('stories').insert(row);
  }
  async function storyUploadFile(f){
    var warn = document.getElementById('storyCreateWarn');
    if(!f || !sb || !me){ if(warn) warn.textContent = '💬 Espera a conectar para crear tu historia.'; return; }
    var isVid = f.type.indexOf('video/') === 0;
    var isImg = f.type.indexOf('image/') === 0;
    if(!isVid && !isImg){ if(warn) warn.textContent = '📸 Elige una foto o un video válido.'; return; }
    if(f.size > 25 * 1024 * 1024){ if(warn) warn.textContent = '📸 Tu archivo supera 25 MB.'; return; }
    if(f && !isVid && f.type.indexOf('image/') === 0 && f.type !== 'image/gif'){
      try{ f = await downscaleImage(f, 1280); }catch(e){}
    }
    if(warn) warn.textContent = '📸 Subiendo tu historia…';
    var ext = (String(f.name).split('.').pop() || (isVid ? 'mp4' : 'jpg')).toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var spath = me.id + '/story-' + Date.now() + '.' + ext;
    var up = await sb.storage.from('social-media').upload(spath, f, { contentType: f.type || undefined, upsert: false });
    if(up.error){ if(warn) warn.textContent = '😅 No se pudo subir: ' + up.error.message; return; }
    var pub = sb.storage.from('social-media').getPublicUrl(spath).data.publicUrl;
    var r = await storyInsertRow({ media_url: pub, media_type: isVid ? 'video' : 'image', body: '' });
    if(r.error){ if(warn) warn.textContent = '😅 No se pudo publicar: ' + r.error.message; return; }
    closeStoryCreate();
    xpAdd(10, true);
    xpToast('📸 ¡Tu historia está arriba por 24 horas! ✨');
    await loadStoriesRow();
    var ownIdx = storyRenderedGroups.findIndex(function(g){ return me && g.author === me.id; });
    if(ownIdx >= 0) openStoryViewer(ownIdx, 0);
  }
  function openStoryViewer(gi, si){
    var modal = document.getElementById('storyViewer');
    if(!modal || !storyRenderedGroups[gi]) return;
    storyCurrent = { gi: gi, si: si || 0 };
    modal.classList.add('show');
    storyShowSegment();
  }
  function closeStoryViewer(){
    if(storyTimer){ clearTimeout(storyTimer); storyTimer = null; }
    var modal = document.getElementById('storyViewer');
    if(modal) modal.classList.remove('show');
    var media = document.getElementById('storyMedia');
    if(media) media.innerHTML = '';
    loadStoriesRow();
  }
  function storyNext(){
    var g = storyRenderedGroups[storyCurrent.gi];
    if(!g){ closeStoryViewer(); return; }
    if(storyCurrent.si < g.items.length - 1){ storyCurrent.si++; storyShowSegment(); }
    else if(storyCurrent.gi < storyRenderedGroups.length - 1){ storyCurrent.gi++; storyCurrent.si = 0; storyShowSegment(); }
    else closeStoryViewer();
  }
  function storyPrev(){
    var g = storyRenderedGroups[storyCurrent.gi];
    if(!g){ closeStoryViewer(); return; }
    if(storyCurrent.si > 0){ storyCurrent.si--; storyShowSegment(); }
    else if(storyCurrent.gi > 0){ storyCurrent.gi--; storyCurrent.si = storyRenderedGroups[storyCurrent.gi].items.length - 1; storyShowSegment(); }
    else storyShowSegment();
  }
  function storyShowSegment(){
    var g = storyRenderedGroups[storyCurrent.gi];
    if(!g){ closeStoryViewer(); return; }
    var seg = g.items[storyCurrent.si];
    if(!seg){ closeStoryViewer(); return; }
    var prog = document.getElementById('storyProgress');
    if(prog){
      prog.innerHTML = g.items.map(function(it, idx){ return '<span><i class="' + (idx < storyCurrent.si ? 'done' : (idx === storyCurrent.si ? 'run' : '')) + '"></i></span>'; }).join('');
      var curI = prog.querySelector('i.run');
      if(curI){ void curI.offsetWidth; curI.style.width = '100%'; if(seg.media_type === 'video') curI.style.transitionDuration = '15s'; }
    }
    var av = document.getElementById('storyHeadAvatar'); if(av) av.innerHTML = disc(g.color, g.name, g.avatar_emoji, g.avatar_url);
    var hn = document.getElementById('storyHeadName'); if(hn) hn.textContent = flag(g.country) + ' ' + censor(g.name);
    var ht = document.getElementById('storyHeadTime'); if(ht) ht.textContent = when(seg.created_at);
    var isOwn = !!me && g.author === me.id;
    var delB = document.getElementById('storyDeleteBtn'); if(delB) delB.hidden = !isOwn;
    var repBar = document.getElementById('storyReplyBar'); if(repBar) repBar.style.display = isOwn ? 'none' : '';
    var rInp = document.getElementById('storyReplyInput');
    if(rInp) rInp.placeholder = 'Responder a ' + String(g.name || 'esta persona').split(/\s+/)[0] + '… 💬';
    var media = document.getElementById('storyMedia');
    var cap = document.getElementById('storyCaption');
    if(media) media.innerHTML = '';
    if(seg.media_type === 'text'){
      var d = document.createElement('div');
      d.className = 'story-text story-bg-' + (seg.bg || 0);
      d.textContent = seg.body || '';
      if(media) media.appendChild(d);
      if(cap) cap.textContent = '';
    } else if(seg.media_type === 'video'){
      var v = document.createElement('video');
      v.src = seg.media_url; v.autoplay = true; v.playsInline = true; v.controls = true;
      v.addEventListener('ended', function(){ storyNext(); });
      if(media) media.appendChild(v);
      if(cap) cap.textContent = seg.body || '';
    } else {
      var im = document.createElement('img');
      im.src = seg.media_url; im.alt = 'Historia de ' + g.name;
      if(media) media.appendChild(im);
      if(cap) cap.textContent = seg.body || '';
    }
    storyMarkSeen(seg.id);
    if(storyTimer){ clearTimeout(storyTimer); storyTimer = null; }
    if(seg.media_type !== 'video') storyTimer = setTimeout(function(){ storyNext(); }, 5000);
  }
  async function storySendReply(){
    var inp = document.getElementById('storyReplyInput');
    var txt = inp ? (inp.value || '').trim() : '';
    if(!txt) return;
    var g = storyRenderedGroups[storyCurrent.gi];
    if(!g || !me) return;
    var nm = '';
    try{ nm = ((nameInp && nameInp.value) || '').trim() || displayName(); }catch(e){}
    var r = await sb.from('social_dms').insert({ sender: me.id, recipient: g.author, sender_name: nm, body: '💬 Respuesta a tu historia: ' + txt });
    if(r.error){ xpToast('😅 No se pudo enviar: ' + r.error.message); return; }
    if(inp) inp.value = '';
    notifyUser(g.author, 'mensaje', null, '💬 Respondió a tu historia');
    xpAdd(3, true);
    xpToast('💬 ¡Respuesta enviada a ' + g.name + '!');
  }
  var storyCloseBtnEl = document.getElementById('storyCloseBtn');
  if(storyCloseBtnEl) storyCloseBtnEl.addEventListener('click', closeStoryViewer);
  var storyNextEl = document.getElementById('storyNext');
  if(storyNextEl) storyNextEl.addEventListener('click', storyNext);
  var storyPrevEl = document.getElementById('storyPrev');
  if(storyPrevEl) storyPrevEl.addEventListener('click', storyPrev);
  var storyReplySendEl = document.getElementById('storyReplySend');
  if(storyReplySendEl) storyReplySendEl.addEventListener('click', storySendReply);
  var storyReplyInputEl = document.getElementById('storyReplyInput');
  if(storyReplyInputEl) storyReplyInputEl.addEventListener('keydown', function(e){ if(e.key === 'Enter') storySendReply(); });
  var storyDeleteBtnEl = document.getElementById('storyDeleteBtn');
  if(storyDeleteBtnEl) storyDeleteBtnEl.addEventListener('click', async function(){
    var g = storyRenderedGroups[storyCurrent.gi];
    var seg = g && g.items[storyCurrent.si];
    if(!seg || !me) return;
    if(!confirm('🗑️ ¿Borrar esta historia? Desaparecerá para todos.')) return;
    var r = await sb.from('stories').delete().eq('id', seg.id).eq('author', me.id);
    if(r.error){ xpToast('😅 ' + r.error.message); return; }
    xpToast('🗑️ Historia borrada');
    closeStoryViewer();
  });
  document.addEventListener('keydown', function(e){
    var vm = document.getElementById('storyViewer');
    if(!vm || !vm.classList.contains('show')) return;
    if(e.key === 'Escape') closeStoryViewer();
    else if(e.key === 'ArrowRight') storyNext();
    else if(e.key === 'ArrowLeft') storyPrev();
  });
  var storyCreateCloseEl = document.getElementById('storyCreateClose');
  if(storyCreateCloseEl) storyCreateCloseEl.addEventListener('click', closeStoryCreate);
  var storyCreateEl = document.getElementById('storyCreate');
  if(storyCreateEl) storyCreateEl.addEventListener('click', function(e){ if(e.target === storyCreateEl) closeStoryCreate(); });
  if(storyCreateEl) storyCreateEl.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-storycreate]') : null;
    if(!b) return;
    var k = b.dataset.storycreate;
    if(k === 'camera'){ var fi = document.getElementById('storyFileInput'); if(fi) fi.click(); }
    else if(k === 'gallery'){ var gi2 = document.getElementById('storyGalleryInput'); if(gi2) gi2.click(); }
    else if(k === 'text'){ var tb = document.getElementById('storyTextBox'); if(tb){ tb.hidden = !tb.hidden; var ti = document.getElementById('storyTextInput'); if(ti && !tb.hidden) ti.focus(); } }
  });
  document.querySelectorAll('[data-storybg]').forEach(function(b){
    b.addEventListener('click', function(){
      storyBgSel = +b.dataset.storybg || 0;
      document.querySelectorAll('[data-storybg]').forEach(function(x){ x.classList.toggle('on', x === b); });
    });
  });
  var storyTextPublishEl = document.getElementById('storyTextPublish');
  if(storyTextPublishEl) storyTextPublishEl.addEventListener('click', async function(){
    var ti = document.getElementById('storyTextInput');
    var txt = ti ? (ti.value || '').trim() : '';
    var warn = document.getElementById('storyCreateWarn');
    if(!txt){ if(warn) warn.textContent = '💬 Escribe algo lindo para tu historia.'; if(ti) ti.focus(); return; }
    if(!modCheckSend(warn, txt, true)) return;
    if(warn) warn.textContent = '✨ Publicando tu historia…';
    var r = await storyInsertRow({ media_url: '', media_type: 'text', body: txt, bg: storyBgSel });
    if(r.error){ if(warn) warn.textContent = '😅 No se pudo publicar: ' + r.error.message; return; }
    if(ti) ti.value = '';
    closeStoryCreate();
    xpAdd(10, true);
    xpToast('📸 ¡Tu historia está arriba por 24 horas! ✨');
    await loadStoriesRow();
    var ownIdx = storyRenderedGroups.findIndex(function(g){ return me && g.author === me.id; });
    if(ownIdx >= 0) openStoryViewer(ownIdx, 0);
  });
  var storyFileInputEl = document.getElementById('storyFileInput');
  if(storyFileInputEl) storyFileInputEl.addEventListener('change', function(){ var f = this.files && this.files[0]; this.value = ''; storyUploadFile(f); });
  var storyGalleryInputEl = document.getElementById('storyGalleryInput');
  if(storyGalleryInputEl) storyGalleryInputEl.addEventListener('change', function(){ var f = this.files && this.files[0]; this.value = ''; storyUploadFile(f); });
  renderStories([]);
  loadStoriesRow();
  function igScroll(el){ if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  document.getElementById('igNavHome').addEventListener('click', function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.getElementById('igNavRooms').addEventListener('click', function(){ igScroll(document.getElementById('chatMsgs')); });
  document.getElementById('igNavNews').addEventListener('click', function(){ igScroll(document.getElementById('actualidadBox')); });
  document.getElementById('igNavPeople').addEventListener('click', function(){ igScroll(document.getElementById('rsPeople')); });
  var igNavAiEl = document.getElementById('igNavAi'); if(igNavAiEl) igNavAiEl.addEventListener('click', function(){ aiOpen(); });
  var igReelsBtnEl = document.getElementById('igReelsBtn');
  if(igReelsBtnEl) igReelsBtnEl.addEventListener('click', openReels);
  var topReelsBtnEl = document.getElementById('topReelsBtn');
  if(topReelsBtnEl) topReelsBtnEl.addEventListener('click', openReels);
  var reelsCloseEl = document.getElementById('reelsClose');
  if(reelsCloseEl) reelsCloseEl.addEventListener('click', closeReels);
  var reelsCameraBtnEl = document.getElementById('reelsCameraBtn');
  if(reelsCameraBtnEl) reelsCameraBtnEl.addEventListener('click', function(){ closeReels(); composerPhotoPick(); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && reelsOpenState) closeReels();
  });
  function openCreateSheet(){ var m = document.getElementById('createSheet'); if(m) m.classList.add('show'); }
  function closeCreateSheet(){ var m = document.getElementById('createSheet'); if(m) m.classList.remove('show'); }
  var igCreateBtnEl = document.getElementById('igCreateBtn');
  if(igCreateBtnEl) igCreateBtnEl.addEventListener('click', openCreateSheet);
  var topCreateBtnEl = document.getElementById('topCreateBtn');
  if(topCreateBtnEl) topCreateBtnEl.addEventListener('click', openCreateSheet);
  var createSheetCloseEl = document.getElementById('createSheetClose');
  if(createSheetCloseEl) createSheetCloseEl.addEventListener('click', closeCreateSheet);
  var createSheetEl = document.getElementById('createSheet');
  if(createSheetEl){
    createSheetEl.addEventListener('click', function(e){ if(e.target === createSheetEl) closeCreateSheet(); });
    createSheetEl.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-create]') : null;
      if(!b) return;
      var k = b.dataset.create;
      closeCreateSheet();
      if(k === 'post'){ composerFocus(''); }
      else if(k === 'story'){ openStoryCreate(); }
      else if(k === 'video'){
        var vu = document.getElementById('rsVideoUrl');
        if(vu){ vu.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function(){ vu.focus(); }, 450); }
        xpToast('🎬 Pega tu enlace de YouTube/Vimeo o toca “Sube tu foto o video” 📸');
      }
      else if(k === 'dm'){ igScroll(document.getElementById('rsPeople')); xpToast('💬 Toca a una persona en línea para conversar en privado 🟢'); }
      else if(k === 'chat'){
        igScroll(document.getElementById('chatMsgs'));
        setTimeout(function(){ var ci = document.getElementById('chatInput'); if(ci) ci.focus(); }, 500);
      }
      else if(k === 'gif'){
        igScroll(document.getElementById('chatMsgs'));
        setTimeout(function(){
          var gb = document.getElementById('chatGifBar');
          if(gb){ gb.hidden = false; if(typeof buildGifBar === 'function') buildGifBar('chatGifBar', 'chat'); xpToast('🎞️ Toca un sticker para compartirlo en la sala 💖'); }
        }, 500);
      }
    });
  }
  /* ===== Espacio de juego: navegacion libre, elige tu destino 🧭 ===== */
  document.querySelectorAll('[data-goto]').forEach(function(b){
    b.addEventListener('click', function(){
      var g = b.dataset.goto;
      if(g === 'juegos'){ location.href = './Rafamatico.html'; }
      else if(g === 'rapidos'){ location.href = './Rafamatico.html'; }
      else if(g === 'python'){ location.href = './Rafamatico.html'; }
      else if(g === 'noticias'){ igScroll(document.getElementById('actualidadBox')); }
      else if(g === 'animal'){ igScroll(document.getElementById('animalCard')); }
      else if(g === 'ia'){ aiOpen(); }
    });
  });
  document.querySelectorAll('[data-pfilter]').forEach(function(b){
    b.addEventListener('click', function(){
      peopleFilter = b.dataset.pfilter || '';
      document.querySelectorAll('[data-pfilter]').forEach(function(x){ x.classList.toggle('on', x === b); });
      loadPeople();
    });
  });
  /* ===== Riel lateral + Laboratorio divertido 🧪 ===== */
  document.querySelectorAll('[data-rail]').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('[data-rail]').forEach(function(x){ x.classList.toggle('on', x === b); });
      var r = b.dataset.rail;
      if(r === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
      else if(r === 'chat') igScroll(document.getElementById('chatMsgs'));
      else if(r === 'news') igScroll(document.getElementById('actualidadBox'));
      else if(r === 'people') igScroll(document.getElementById('rsPeople'));
      else if(r === 'game') igScroll(document.getElementById('gameSpace'));
      else if(r === 'reels') openReels();
      else if(r === 'ia') aiOpen();
    });
  });
  var labBusy = false;
  document.getElementById('labRuleta').addEventListener('click', function(){
    var out = document.getElementById('labOut');
    if(labBusy || !out) return;
    var last = 0;
    try{ last = parseInt(localStorage.getItem('raydig_ruleta_at') || '0', 10) || 0; }catch(e){}
    var left = Math.ceil((60000 - (Date.now() - last)) / 1000);
    if(last && left > 0){ out.textContent = '🎡 La ruleta descansa ' + left + ' s… ¡mientras conversa en la sala! 💬'; return; }
    labBusy = true;
    var ems = ['😀','😂','😍','🥰','😎','🤩','😊','🙂','😉','😋','😴','🤔','🤨','😐','🙄','😢','😭','🥺','😡','🥵','🥶','😱','🤯','🥳','🥸','🤠','👍','👎','👏','🙏','💪','🤝','👋','✌️','🤞','❤️','🧡','💛','💚','💙','💜','🖤','💔','💯','🔥','✨','⭐','🌟','💖','🎉','🎂','🍻','⚽','🎮','🎵','🌹','☕','🍕'];
    var steps = 0;
    var iv = setInterval(function(){
      out.textContent = ems[steps % ems.length] + ' Girando la ruleta de la suerte…';
      steps++;
      if(steps > 14){
        clearInterval(iv);
        var prizes = [5, 10, 10, 15, 15, 20, 30];
        var prize = prizes[Math.floor(Math.random() * prizes.length)];
        try{ localStorage.setItem('raydig_ruleta_at', String(Date.now())); }catch(e){}
        xpAdd(prize, true);
        out.innerHTML = '🎉 <b>¡Ganaste +' + prize + ' XP!</b> La ruleta RAYDIG te premia por estar aquí 💎 · Vuelve en 1 minuto ⏰';
        xpToast('🎡 Ruleta: +' + prize + ' XP 💎');
        labBusy = false;
      }
    }, 90);
  });
  document.getElementById('labDado').addEventListener('click', function(){
    icebreaker();
    var out = document.getElementById('labOut');
    if(out) out.innerHTML = '🎲 <b>Dado conversador:</b> te dejé un rompehielo en el cuadro del chat 👇 ¡Revísalo y envíalo! 💬';
  });
  document.getElementById('labAnimal').addEventListener('click', function(){
    var out = document.getElementById('labOut');
    var facts = (typeof ANIMAL_FACTS !== 'undefined' && ANIMAL_FACTS.length) ? ANIMAL_FACTS : ['🐾 Los animales sienten nuestro cariño: ¡son familia!'];
    var f = facts[Math.floor(Math.random() * facts.length)];
    if(out) out.textContent = '🐾 ' + f;
    xpAdd(2, true);
  });
  var profileDebounce = null;
  nameInp.addEventListener('input', function(){
    clearTimeout(profileDebounce);
    profileDebounce = setTimeout(function(){
      ensureMyName();
      updateProfileHeader();
      if(sb && me) upsertMe();
    }, 700);
  });
  document.getElementById('rsCountry').addEventListener('change', function(){ updateProfileHeader(); });
  document.getElementById('goLiveBtn').addEventListener('click', async function(){
    var msg = document.getElementById('liveMsg');
    window.open('https://studio.youtube.com/channel/UCFx6eH6O03VdEfii8Jd7GrA/live', '_blank');
    if(!sb || !me){ if(msg) msg.textContent = '⏳ Espera a conectar para anunciar tu directo…'; return; }
    var txt = '🔴 ¡Estoy EN VIVO ahora en RAYDIG! 🎥 Mira mi directo: https://www.youtube.com/channel/UCFx6eH6O03VdEfii8Jd7GrA/live — comenta conmigo en la sala única 💬';
    if(!modCheckSend(msg, txt, false)) return;
    var nm = (nameInp.value || '').trim() || displayName();
    var res = await sb.from('sala_messages').insert({
      room: 'social', sender: me.id, sender_name: nm,
      country: document.getElementById('rsCountry').value || '',
      color: myColor, body: txt
    });
    if(res.error){ if(msg) msg.textContent = '😅 No se pudo anunciar: ' + res.error.message; return; }
    if(msg) msg.innerHTML = '🔴 <b>¡Anunciado en la sala única!</b> YouTube Studio se abrió en otra pestaña 🎥 Cuando estés al aire, todos te verán aquí arriba 📺';
    xpAdd(10); missionDone('msg', 1);
    loadChat();
  });
  document.querySelectorAll('[data-roomdir]').forEach(function(b){
    b.addEventListener('click', function(){
      if(b.dataset.roomdir === 'ayuda'){
        document.querySelectorAll('[data-roomdir]').forEach(function(x){ x.classList.toggle('on', x === b); });
        igScroll(document.getElementById('settingsCard'));
        xpToast('🛟 Ayuda: edita tu perfil en ⚙️ Configuración o pregunta en la sala 💬');
        return;
      }
      setCurrentRoom(b.dataset.roomdir);
      igScroll(document.getElementById('chatMsgs'));
      xpToast('🧭 Sala: ' + ROOMS[b.dataset.roomdir].name);
    });
  });
  setTimeout(function(){ if(sb && me) xpToast('📣 ¡Invita a tus amigos de todas las redes! 💬 Tu enlace personal está en 💌 Invita a tus amigos'); }, 45000);
  /* ===== Aviso inteligente: frases que hipnotizan y rotan solas 🌀 ===== */
  var SMART_PHRASES = [
    '🌍 Esto no es otra red social. Es **tu nueva vida social**: entra, conversa, sube tu video y haz que el mundo te descubra ✨',
    '🔴 No mires la vida pasar. Ven a vivirla **en vivo** con gente real de todo el mundo 💬',
    '💖 Tu próximo amigo podría estar a **un solo mensaje** de distancia… escríbele ahora 👋',
    '🎬 Sube un video hoy. Mañana, el mundo entero podría conocerte 🌍🔥',
    '✨ Aquí no eres un número: eres una **historia que empieza ahora** ♛',
    '🚪 Entra como visita. Quédate como familia. Vuelve porque te encanta 💖',
    '🎲 Toca “¡Descúbreme alguien!” y deja que el destino te presente a tu próxima amistad 👥'
  ];
  var smartIdx = 0;
  setInterval(function(){
    var el = document.getElementById('smartText');
    if(!el) return;
    el.classList.add('fade');
    setTimeout(function(){
      smartIdx = (smartIdx + 1) % SMART_PHRASES.length;
      el.innerHTML = SMART_PHRASES[smartIdx].replace(/\*\*(.+?)\*\*/g, '<span style="color:#ffd75e">$1</span>');
      el.classList.remove('fade');
    }, 480);
  }, 6000);
  document.querySelectorAll('[data-smart]').forEach(function(b){
    b.addEventListener('click', function(){
      var a = b.dataset.smart;
      if(a === 'sala') igScroll(document.getElementById('chatMsgs'));
      else if(a === 'video') igScroll(document.getElementById('videosBox'));
      else if(a === 'gente') igScroll(document.getElementById('peopleCard'));
    });
  });
  var miniEditBtn = document.getElementById('miniEditBtn');
  if(miniEditBtn) miniEditBtn.addEventListener('click', function(){ igScroll(document.getElementById('settingsCard')); });
  var railAvatarEl = document.getElementById('railAvatar');
  function railAvatarGo(){
    igScroll(document.getElementById('settingsCard'));
    xpToast('👤 Tu perfil: aquí cambias tu foto, @usuario, bio y gustos 📸');
  }
  if(railAvatarEl){
    railAvatarEl.addEventListener('click', railAvatarGo);
    railAvatarEl.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); railAvatarGo(); } });
  }
  var peopleMoreBtn = document.getElementById('peopleMoreBtn');
  if(peopleMoreBtn) peopleMoreBtn.addEventListener('click', function(){
    peopleExpanded = !peopleExpanded;
    peopleMoreBtn.textContent = peopleExpanded ? '🙈 Ver menos' : '👀 Ver todas las personas';
    loadPeople();
  });
  var bellBtn = document.getElementById('bellBtn');
  if(bellBtn) bellBtn.addEventListener('click', function(){
    var panel = document.getElementById('notifPanel');
    if(!panel) return;
    panel.hidden = !panel.hidden;
    if(!panel.hidden){ loadNotifs(); panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  /* Enlaces de redes utiles DESDE el primer segundo (luego se personalizan al conectar) */
  (function genericShares(){
    var base = location.href.split('#')[0].split('?')[0];
    var txt = '🌍💬 ¡Te invito a RAYDIG Social! “Todos somos desconocidos, hasta que nace una bonita amistad” 💖 Entra aquí: ' + base;
    var map = {
      shWa: 'https://wa.me/?text=' + encodeURIComponent(txt),
      invWa: 'https://wa.me/?text=' + encodeURIComponent(txt),
      invChainWa: 'https://wa.me/?text=' + encodeURIComponent(txt),
      smartInvite: 'https://wa.me/?text=' + encodeURIComponent(txt),
      vidInviteWa: 'https://wa.me/?text=' + encodeURIComponent(txt),
      shFb: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(base),
      shX: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(txt),
      shTg: 'https://t.me/share/url?url=' + encodeURIComponent(base) + '&text=' + encodeURIComponent(txt),
      shMail: 'mailto:?subject=' + encodeURIComponent('🌍 ¡Entra a RAYDIG Social! 💬') + '&body=' + encodeURIComponent(txt)
    };
    Object.keys(map).forEach(function(id){
      var el = document.getElementById(id);
      if(el && el.tagName === 'A') el.href = map[id];
    });
  })();
  var pSearchTimer = null;
  var peopleSearchEl = document.getElementById('peopleSearch');
  if(peopleSearchEl) peopleSearchEl.addEventListener('input', function(){
    clearTimeout(pSearchTimer);
    pSearchTimer = setTimeout(function(){ peopleSearchText = peopleSearchEl.value.trim(); loadPeople(); }, 450);
  });
  var onlineOnlyBtn = document.getElementById('onlineOnlyBtn');
  if(onlineOnlyBtn) onlineOnlyBtn.addEventListener('click', function(){
    onlyOnline = !onlyOnline;
    onlineOnlyBtn.classList.toggle('on', onlyOnline);
    loadPeople();
  });
  var realOnlyBtn = document.getElementById('realOnlyBtn');
  if(realOnlyBtn) realOnlyBtn.addEventListener('click', function(){
    realOnly = !realOnly;
    realOnlyBtn.classList.toggle('on', realOnly);
    if(realOnly && !onlyOnline){ onlyOnline = true; if(onlineOnlyBtn) onlineOnlyBtn.classList.toggle('on', true); }
    loadPeople();
    xpToast(realOnly ? '✓ Solo gente real conectada: cuentas registradas y en línea ahora 🟢' : '👥 Mostrando a todas las personas otra vez');
  });
  /* Buscador en vivo: escribes la palabra y el video aparece AQUI 🎬 */
  var PIPE_API = ['https://api.piped.private.coffee', 'https://pipedapi.ducks.party', 'https://pipedapi.kavin.rocks'];
  function ytSetStatus(t){ var s = document.getElementById('ytStatus'); if(s) s.textContent = t; }
  function ytFetchTimeout(url, ms){
    var ctrl = new AbortController();
    var tm = setTimeout(function(){ ctrl.abort(); }, ms);
    return fetch(url, { signal: ctrl.signal }).then(function(r){
      clearTimeout(tm);
      if(!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).catch(function(err){ clearTimeout(tm); throw err; });
  }
  /* ===== Algoritmo personal "Para ti": aprende de lo que ves y crea mas videos 🎬🧠 ===== */
  var ALGO_KEY = 'raydig_video_prefs_v1';
  var ALGO_STOP = { el:1, la:1, los:1, las:1, un:1, una:1, unos:1, unas:1, de:1, del:1, en:1, y:1, o:1, que:1, con:1, por:1, para:1, tu:1, tus:1, te:1, se:1, es:1, son:1, su:1, sus:1, al:1, lo:1, como:1, mas:1, muy:1, sin:1, sobre:1, entre:1, hasta:1, desde:1, donde:1, cuando:1, esto:1, esta:1, este:1, video:1, videos:1, viral:1, virales:1, hoy:1, nuevo:1, nueva:1, nuevos:1, mejor:1, mejores:1, top:1, momento:1, internet:1, mundo:1, todo:1, toda:1, todos:1, todas:1, ya:1, si:1, no:1, mi:1, me:1, nos:1, les:1, le:1, da:1, dan:1, ser:1, estar:1, official:1, oficial:1, en:1, the:1, and:1, for:1, you:1, your:1, with:1, have:1, this:1, that:1, from:1, watch:1, full:1, hd:1, video:1 };
  function algoNormText(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function algoTokens(text){
    var out = {};
    algoNormText(text).replace(/#([a-z0-9ñ]+)/g, ' $1 ').split(/[^a-z0-9ñ]+/).forEach(function(tok){
      if(tok.length >= 3 && !ALGO_STOP[tok]) out[tok] = (out[tok] || 0) + 1;
    });
    return out;
  }
  function algoDefaultPrefs(){ return { topics: {}, authors: {}, searches: {}, history: [], updated: 0 }; }
  function algoLoadPrefs(){
    try{
      var raw = localStorage.getItem(ALGO_KEY);
      if(!raw) return algoDefaultPrefs();
      var p = JSON.parse(raw);
      if(!p || typeof p !== 'object') return algoDefaultPrefs();
      p.topics = p.topics || {}; p.authors = p.authors || {}; p.searches = p.searches || {}; p.history = Array.isArray(p.history) ? p.history : [];
      return p;
    }catch(e){ return algoDefaultPrefs(); }
  }
  function algoSavePrefs(p){ try{ localStorage.setItem(ALGO_KEY, JSON.stringify(p)); }catch(e){} }
  function algoBump(map, key, w){ if(!key) return; map[key] = Math.min(999, (map[key] || 0) + w); }
  function algoPruneObj(obj, keepN){
    var out = {}; var keys = Object.keys(obj || {}).sort(function(a, b){ return (obj[b] || 0) - (obj[a] || 0); }).slice(0, keepN);
    keys.forEach(function(k){ out[k] = obj[k]; });
    return out;
  }
  function algoTopTopics(p, n){
    p = p || algoLoadPrefs();
    return Object.keys(p.topics || {}).map(function(t){ return { topic: t, score: p.topics[t] || 0 }; }).sort(function(a, b){ return b.score - a.score; }).slice(0, n || 8);
  }
  function algoScoreText(text, author){
    var p = algoLoadPrefs();
    var toks = algoTokens(text);
    var score = 0; var hits = [];
    Object.keys(toks).forEach(function(t){ if(p.topics && p.topics[t]){ score += p.topics[t] * toks[t]; hits.push(t); } });
    hits.sort(function(a, b){ return (p.topics[b] || 0) - (p.topics[a] || 0); });
    var ak = algoNormText(author || '').trim().slice(0, 60);
    var aScore = ak && p.authors ? (p.authors[ak] || 0) : 0;
    return { score: score + aScore, hits: hits.slice(0, 3), authorScore: aScore };
  }
  function algoReasonFor(title, author, kind){
    var s = algoScoreText((title || '') + ' ' + (author || ''), author);
    if(s.authorScore >= 4) return '✨ Porque te gusta ' + String(author || 'este creador').slice(0, 40);
    if(s.hits.length) return '✨ Porque viste: ' + s.hits.join(' · ');
    if(kind === 'community') return '🌍 Nuevo de la comunidad';
    return '✨ Para ti en RAYDIG Videos';
  }
  function algoRenderTopics(pOpt){
    var box = document.getElementById('algoTopics');
    if(!box) return;
    var p = pOpt || algoLoadPrefs();
    var tops = algoTopTopics(p, 8);
    var why = document.getElementById('algoWhy');
    if(why){
      if(p.history && p.history[0]) why.textContent = 'Porque viste “' + String(p.history[0].title).slice(0, 70) + '” — esto es lo que tu red creó para ti 🎬 Toca un gusto para sacarlo de tu lista.';
      else if(tops.length) why.textContent = 'Tu red ya aprendió: te gusta ' + tops.slice(0, 3).map(function(t){ return t.topic; }).join(' · ') + ' 🎬 Toca ✕ para olvidar un gusto.';
      else why.textContent = 'Mira un video, dale ❤️ o busca algo… y tu red aprende sola: te crea más videos como ese, aquí mismo, sin salir 📺';
    }
    if(!tops.length){
      box.innerHTML = '<span class="algo-topic">🧠 Aún sin gustos: mira tu primer video ▶️</span>';
      return;
    }
    var max = tops[0].score || 1;
    box.innerHTML = tops.map(function(t){
      var pct = Math.max(14, Math.round((t.score / max) * 100));
      return '<span class="algo-topic" title="Gusto aprendido: ' + Math.round(t.score) + '">' + esc(t.topic) + '<span class="algo-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span><button type="button" data-algoremove="' + esc(t.topic) + '" aria-label="Sacar ' + esc(t.topic) + ' de mis gustos">✕</button></span>';
    }).join('');
  }
  var algoTimer = null; var algoLoading = false; var algoQueued = false;
  function algoDebouncedFeed(){
    if(algoTimer) clearTimeout(algoTimer);
    algoTimer = setTimeout(function(){ loadAlgoFeed(); }, 900);
  }
  function algoRecord(input){
    try{
      input = input || {};
      var action = input.action || 'watch';
      var w = action === 'like' ? 2.5 : action === 'search' ? 2 : action === 'follow' ? 4 : action === 'hover' ? 1 : 3;
      if(input.weight) w = input.weight;
      var p = algoLoadPrefs();
      var toks = algoTokens([input.title || '', input.query || '', input.author || ''].join(' '));
      Object.keys(toks).forEach(function(t){ algoBump(p.topics, t, w * toks[t]); });
      if(input.query){ var qt = algoTokens(input.query); Object.keys(qt).forEach(function(t){ algoBump(p.searches, t, w); }); }
      var ak = algoNormText(input.author || '').trim().slice(0, 60);
      if(ak) algoBump(p.authors, ak, action === 'follow' ? w : w * 0.7);
      if(action === 'watch' || action === 'like'){
        var hid = input.id || String(input.title || input.query || 'video').slice(0, 80);
        p.history = (p.history || []).filter(function(h){ return h.id !== hid; });
        p.history.unshift({ id: hid, title: String(input.title || input.query || 'Video').slice(0, 110), author: String(input.author || '').slice(0, 60), kind: input.kind || 'web', at: Date.now() });
        p.history = p.history.slice(0, 30);
      }
      p.topics = algoPruneObj(p.topics, 50); p.searches = algoPruneObj(p.searches, 30); p.authors = algoPruneObj(p.authors, 30);
      p.updated = Date.now();
      algoSavePrefs(p);
      algoRenderTopics(p);
      if(action === 'watch' || action === 'like' || action === 'search') algoDebouncedFeed();
      if(action === 'watch' && p.history && p.history.length && (p.history.length % 3 === 0)){
        var topNow = algoTopTopics(p, 1)[0];
        if(topNow) setTimeout(function(){ xpToast('😊 Tu sonrisa cuenta: tu Para ti aprendió “' + topNow.topic + '” ✨'); }, 600);
      }
      return p;
    }catch(e){ return algoLoadPrefs(); }
  }
  async function algoFetchQuery(q){
    for(var i = 0; i < PIPE_API.length; i++){
      try{
        var data = await ytFetchTimeout(PIPE_API[i] + '/search?q=' + encodeURIComponent(q) + '&filter=videos', 4000);
        if(data && Array.isArray(data.items) && data.items.length){
          var out = [];
          data.items.forEach(function(it){
            if(it.type && it.type !== 'stream') return;
            var m = String(it.url || '').match(/watch\?v=([\w-]{6,20})/);
            if(!m) return;
            out.push({ vid: m[1], title: String(it.title || 'Video').slice(0, 120), author: String(it.uploaderName || 'YouTube').slice(0, 60), thumb: it.thumbnail && String(it.thumbnail).indexOf('https://') === 0 ? it.thumbnail : ('https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg') });
          });
          if(out.length) return out;
        }
      }catch(e){}
    }
    return [];
  }
  function algoCardEl(item){
    var card = document.createElement('article');
    card.className = 'yt-card';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'yt-thumb';
    btn.setAttribute('aria-label', 'Reproducir video aqui');
    var img = document.createElement('img');
    img.className = 'yt-thumb'; img.loading = 'lazy'; img.alt = '';
    img.src = item.thumb || ('https://i.ytimg.com/vi/' + item.vid + '/hqdefault.jpg');
    btn.appendChild(img);
    btn.addEventListener('click', function(){
      if(item.kind === 'community' && item.postId){
        algoRecord({ action: 'watch', id: 'c' + item.postId, title: item.title, author: item.author, kind: 'community' });
        var target = document.querySelector('[data-vwatch="' + item.postId + '"]');
        if(target){ target.click(); } else { var vb = document.getElementById('videosBox'); if(vb) vb.scrollIntoView({ behavior: 'smooth' }); }
        return;
      }
      algoRecord({ action: 'watch', id: item.vid, title: item.title, author: item.author, kind: 'web' });
      openPlayer('https://www.youtube-nocookie.com/embed/' + item.vid + '?autoplay=1', false);
    });
    var titleEl = document.createElement('div'); titleEl.className = 'yt-title'; titleEl.textContent = item.title;
    var authorEl = document.createElement('div'); authorEl.className = 'yt-author'; authorEl.textContent = '▶️ ' + item.author;
    var reasonEl = document.createElement('span'); reasonEl.className = 'algo-reason'; reasonEl.textContent = algoReasonFor(item.title, item.author, item.kind);
    card.appendChild(btn); card.appendChild(titleEl); card.appendChild(authorEl); card.appendChild(reasonEl);
    return card;
  }
  async function loadAlgoFeed(){
    var feed = document.getElementById('algoFeed');
    var status = document.getElementById('algoStatus');
    if(!feed) return;
    if(algoLoading){ algoQueued = true; return; }
    algoLoading = true;
    try{
      var p = algoLoadPrefs();
      algoRenderTopics(p);
      if(status) status.textContent = '🧠 Creando tus videos desde lo que viste…';
      var tops = algoTopTopics(p, 3);
      var queries = [];
      function pushQ(q){ q = String(q || '').trim(); if(q && queries.indexOf(q) < 0) queries.push(q); }
      if(tops[0]) pushQ(tops[0].topic + ' viral');
      if(tops[0]) pushQ(tops[0].topic);
      if(tops[1]) pushQ(tops[1].topic);
      if(p.history && p.history[0]){ var ht = algoTokens(p.history[0].title); var hk = Object.keys(ht).slice(0, 3).join(' '); if(hk) pushQ(hk); }
      var stopSearch = Object.keys(p.searches || {}).sort(function(a, b){ return (p.searches[b] || 0) - (p.searches[a] || 0); })[0];
      if(stopSearch) pushQ(stopSearch);
      if(!queries.length) pushQ('videos virales hoy');
      queries = queries.slice(0, 3);
      var byVid = {}; var ordered = [];
      for(var qi = 0; qi < queries.length; qi++){
        var items = await algoFetchQuery(queries[qi]);
        items.forEach(function(it){ if(!byVid[it.vid]){ byVid[it.vid] = it; ordered.push(it); } });
        if(ordered.length >= 12) break;
      }
      var scored = ordered.map(function(it, idx){
        var s = algoScoreText(it.title + ' ' + it.author, it.author);
        return { item: it, score: s.score, idx: idx };
      }).sort(function(a, b){ return (b.score - a.score) || (a.idx - b.idx); });
      feed.innerHTML = '';
      var shown = 0;
      if(sb){
        try{
          var cres = await sb.from('social_posts').select('*').order('created_at', { ascending: false }).limit(60);
          var crows = (cres.data || []).filter(function(cp){ return (cp.media_type === 'video' || !!cp.video_url) && (!cp.is_adult || adultOk()); });
          var cscored = crows.map(function(cp){ var st = algoScoreText((cp.body || '') + ' ' + (cp.author_name || ''), cp.author_name); return { post: cp, score: st.score }; }).filter(function(x){ return x.score > 0; }).sort(function(a, b){ return b.score - a.score; }).slice(0, 3);
          cscored.forEach(function(x){
            var cp = x.post;
            var thumb = '';
            var vmatch = String(cp.video_url || '').match(/(?:embed\/|\?v=|youtu\.be\/)([\w-]{6,20})/);
            if(vmatch) thumb = 'https://i.ytimg.com/vi/' + vmatch[1] + '/hqdefault.jpg';
            feed.appendChild(algoCardEl({ kind: 'community', postId: cp.id, vid: vmatch ? vmatch[1] : '', title: String(cp.body || 'Video de la comunidad').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 110) || 'Video de la comunidad', author: String(cp.author_name || 'Comunidad'), thumb: thumb }));
            shown++;
          });
        }catch(e){}
      }
      scored.slice(0, 12).forEach(function(x){ if(shown < 15){ feed.appendChild(algoCardEl(x.item)); shown++; } });
      if(!shown){
        feed.innerHTML = '<div class="empty">🎬 Todavía no pude crear tu lista en vivo. Toca “Crear más para mí” otra vez o elige un gusto arriba 👆</div>';
        if(status) status.textContent = '😅 La búsqueda en vivo tardó. Toca 🔄 Crear más para mí.';
      } else {
        if(status) status.textContent = '✅ ' + shown + ' videos creados para ti desde tu gusto 🎬 Cada ❤️ y cada vista lo hacen más tuyo.';
      }
    }catch(e){
      if(status) status.textContent = '😅 Algo falló al crear tu lista. Toca 🔄 Crear más para mí otra vez.';
    }finally{
      algoLoading = false;
      if(algoQueued){ algoQueued = false; setTimeout(loadAlgoFeed, 400); }
    }
  }
  function initAlgo(){
    algoRenderTopics();
    var topicsBox = document.getElementById('algoTopics');
    if(topicsBox) topicsBox.addEventListener('click', function(e){
      var b = e.target && e.target.closest ? e.target.closest('[data-algoremove]') : null;
      if(!b) return;
      var p = algoLoadPrefs();
      delete p.topics[b.dataset.algoremove];
      algoSavePrefs(p); algoRenderTopics(p); loadAlgoFeed();
      xpToast('🧹 Gusto olvidado. Tu “Para ti” se rehace sin eso ✨');
    });
    var refresh = document.getElementById('algoRefresh');
    if(refresh) refresh.addEventListener('click', function(){ loadAlgoFeed(); });
    var clearBtn = document.getElementById('algoClear');
    if(clearBtn) clearBtn.addEventListener('click', function(){
      try{ localStorage.removeItem(ALGO_KEY); }catch(e){}
      algoRenderTopics(algoDefaultPrefs()); loadAlgoFeed();
      xpToast('🧹 Tu gusto quedó en blanco. ¡Mira un video y volvemos a aprender! 🎬');
    });
    document.querySelectorAll('[data-algotopic]').forEach(function(b){
      b.addEventListener('click', function(){
        var t = b.dataset.algotopic;
        algoRecord({ action: 'search', query: t + ' videos', title: b.textContent || t });
        var st = document.getElementById('algoStatus'); if(st) st.textContent = '✨ Aprendiendo: te gusta ' + t + '… creando tus videos 🎬';
      });
    });
    setTimeout(function(){ loadAlgoFeed(); }, 1400);
  }
  /* ===== Rincon Feliz: entretener y hacer sonreir SIN interrumpir 😊 ===== */
  var happyTimer = null; var happyHideTimer = null; var happyDismisses = 0; var happyIdx = 0;
  var HAPPY_TRIVIA = [
    { q: '🧠 Mini-trivia feliz: ¿cuántas patas tiene una araña?', a: '8 patas 🕷️', b: '6 patas', ok: 'a' },
    { q: '🧠 Mini-trivia feliz: ¿qué animal duerme unas 16 horas al día?', a: 'El gato 🐱', b: 'El caballo 🐴', ok: 'a' },
    { q: '🧠 Mini-trivia feliz: ¿de qué planeta es el Sol más cercano... perdón: ¿qué planeta es “el planeta rojo”?', a: 'Marte 🔴', b: 'Venus ✨', ok: 'a' },
    { q: '🧠 Mini-trivia feliz: ¿cuántas lados tiene un triángulo?', a: '3 lados 🔺', b: '4 lados 🟪', ok: 'a' }
  ];
  function happyBusy(){
    if(document.hidden) return true;
    var pm = document.getElementById('playerModal'); if(pm && pm.classList.contains('show')) return true;
    var dm = document.getElementById('dmOverlay'); if(dm && dm.classList.contains('show')) return true;
    if(window.__raydigGamePlaying) return true;
    if(window.__happyBlock){ window.__happyBlock = false; return true; }
    ['termsModal', 'loginAssistant', 'storyViewer', 'createSheet', 'profileSheet', 'reelsOverlay'].forEach(function(idm){ var mm = document.getElementById(idm); if(mm && mm.classList.contains('show')) window.__happyBlock = true; });
    return false;
  }
  function happyHide(){
    var b = document.getElementById('happyBox');
    if(b) b.hidden = true;
    if(happyHideTimer){ clearTimeout(happyHideTimer); happyHideTimer = null; }
  }
  function happyShow(icon, title, text, actions){
    var b = document.getElementById('happyBox');
    if(!b) return false;
    if(happyBusy()){ happySchedule(25000); return false; }
    var ico = document.getElementById('happyIco'); if(ico) ico.textContent = icon;
    var ti = document.getElementById('happyTitle'); if(ti) ti.textContent = title;
    var tx = document.getElementById('happyText'); if(tx) tx.textContent = text;
    var ac = document.getElementById('happyActions'); ac.innerHTML = '';
    (actions || []).forEach(function(a){
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'happy-btn' + (a.alt ? ' alt' : ''); btn.textContent = a.label;
      btn.addEventListener('click', function(){ happyHide(); if(a.fn) a.fn(); });
      ac.appendChild(btn);
    });
    b.hidden = false;
    if(happyHideTimer) clearTimeout(happyHideTimer);
    happyHideTimer = setTimeout(happyHide, 16000);
    return true;
  }
  function happySchedule(delay){
    if(happyTimer) clearTimeout(happyTimer);
    var d = delay || 75000;
    if(happyDismisses >= 2) d = Math.max(d, 150000);
    happyTimer = setTimeout(function(){
      if(happyBusy()){ happySchedule(25000); return; }
      happyIdx++;
      try{ happyMomentByIdx(happyIdx); }catch(e){}
      happySchedule();
    }, d);
  }
  function happyMomentByIdx(idx){
    var kind = ((idx % 5) + 5) % 5;
    if(kind === 0){
      var pool = (typeof FUNNY_POOL !== 'undefined' && FUNNY_POOL && FUNNY_POOL.length) ? FUNNY_POOL : [{ id: 'a1Femq4NPxs', title: 'Video divertido del día 😂' }];
      var pickF = pool[Math.floor(Date.now() / 60000) % pool.length];
      happyShow('😂', 'Momento para sonreír', '🎬 ' + pickF.title + ' — suena solo en tu pantalla, sin salir de RAYDIG.', [
        { label: '▶️ Ver ahora', fn: function(){ algoRecord({ action: 'watch', id: pickF.id, title: pickF.title, author: 'RAYDIG', kind: 'web', weight: 2 }); openPlayer('https://www.youtube-nocookie.com/embed/' + pickF.id + '?autoplay=1', false); } },
        { label: '🎲 Otra sorpresa', alt: true, fn: function(){ happyMomentByIdx(idx + 1); } }
      ]);
    } else if(kind === 1){
      var tr = HAPPY_TRIVIA[Math.floor(Date.now() / 3600000) % HAPPY_TRIVIA.length];
      function answer(isA){
        if(isA === (tr.ok === 'a')){
          try{ xpAdd(10); }catch(e){}
          happyShow('🎉', '¡Acertaste! +10 XP', '😊 Así se siente estar en RAYDIG: aprendes jugando y sonríes. Tu “Para ti” guarda lo que te gusta.', [
            { label: '✨ Crear más para mí', fn: function(){ loadAlgoFeed(); var ab = document.getElementById('algoBox'); if(ab) ab.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
            { label: 'Seguir aquí', alt: true, fn: function(){} }
          ]);
        } else {
          happyShow('😊', 'Casi, casi', 'Era: ' + tr.a + '. Sin apuro: aquí nadie pierde, todos sonríen 💖', [
            { label: '😂 Ver algo divertido', fn: function(){ happyMomentByIdx(idx + 2); } }
          ]);
        }
      }
      happyShow('🧠', 'Mini-trivia feliz', tr.q, [
        { label: tr.a, fn: function(){ answer(true); } },
        { label: tr.b, alt: true, fn: function(){ answer(false); } }
      ]);
    } else if(kind === 2){
      happyShow('💬', 'Reto amable de hoy', 'Di “hola” a una persona nueva en la sala 🌍 — en RAYDIG todos somos desconocidos, hasta que nace una bonita amistad 💖 +5 XP al aceptar.', [
        { label: '💬 Ir a la sala', fn: function(){ try{ xpAdd(5); }catch(e){} var cm = document.getElementById('chatMsgs'); if(cm) cm.scrollIntoView({ behavior: 'smooth', block: 'center' }); xpToast('💬 ¡Reto aceptado! Un hola tuyo puede ser el día feliz de alguien 😊'); } },
        { label: '👥 Conocer gente', alt: true, fn: function(){ var pp = document.getElementById('rsPeople'); if(pp) pp.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
      ]);
    } else if(kind === 3){
      var fact = '🐾 Tu mascota te escucha más de lo que crees. Hoy dale una caricia extra en su honor 💖';
      try{ if(typeof ANIMAL_FACTS !== 'undefined' && ANIMAL_FACTS.length) fact = ANIMAL_FACTS[Math.floor(Date.now() / 3600000) % ANIMAL_FACTS.length]; }catch(e){}
      happyShow('🌿', 'Dato bonito para sonreír', fact, [
        { label: '🐾 Ir a Espacio Animal', fn: function(){ var ac2 = document.getElementById('animalCard'); if(ac2) ac2.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
        { label: '🎲 Otra sorpresa', alt: true, fn: function(){ happyMomentByIdx(idx + 1); } }
      ]);
    } else {
      happyShow('🎮', 'Tu mente también juega', 'En el Espacio de juego hay retos cortos con premios XP — entran y salen sin interrumpir tu conversación.', [
        { label: '🎮 Ir a jugar', fn: function(){ var gs = document.getElementById('gameSpace'); if(gs) gs.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
        { label: '🎬 Ver mi Para ti', alt: true, fn: function(){ loadAlgoFeed(); var vb = document.getElementById('videosBox'); if(vb) vb.scrollIntoView({ behavior: 'smooth' }); } }
      ]);
    }
  }
  function initWelcome(){
    try{
      if(sessionStorage.getItem('raydig_welcomed')) return;
      sessionStorage.setItem('raydig_welcomed', '1');
    }catch(e){}
    setTimeout(function(){
      var nm = '';
      try{ nm = (localStorage.getItem('raydig_social_name') || '').trim(); }catch(e){}
      var titulo = nm ? ('💖 ¡Hola, ' + nm + '!') : '💖 ¡Bienvenida y bienvenido!';
      happyShow('💖', titulo + ' A RAYDIG Social',
        'Te recibimos con todo nuestro amor 💑 Todas y todos son bienvenidos aquí, vengan de donde vengan 🌍 “Todos somos desconocidos, hasta que nace una bonita amistad” — entra a la sala, mira un video, juega y haz amigos para toda la vida ✨',
        [
          { label: '💬 Entrar a la sala', fn: function(){ var cm = document.getElementById('chatMsgs'); if(cm) cm.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
          { label: '🎬 Ver videos felices', alt: true, fn: function(){ var vb = document.getElementById('videosBox'); if(vb) vb.scrollIntoView({ behavior: 'smooth' }); } }
        ]);
    }, 2500);
  }
  /* ===== Entrar facil: reglas de convivencia + asistente paso a paso ===== */
  function termsAccepted(){ try{ return localStorage.getItem('raydig_terms_accepted') === '1'; }catch(e){ return false; } }
  function openTerms(){ var m = document.getElementById('termsModal'); if(m) m.classList.add('show'); }
  function closeTerms(){ var m = document.getElementById('termsModal'); if(m) m.classList.remove('show'); try{ sessionStorage.setItem('raydig_terms_seen', '1'); }catch(e){} }
  function acceptTerms(){
    try{ localStorage.setItem('raydig_terms_accepted', '1'); localStorage.setItem('raydig_terms_at', new Date().toISOString()); }catch(e){}
    closeTerms();
    xpToast('💖 ¡Gracias! Ya eres parte de la familia RAYDIG ✨');
    var hasName = false;
    try{ hasName = !!((localStorage.getItem('raydig_social_name') || '').trim()); }catch(e){}
    var laEl = document.getElementById('loginAssistant');
    if(!hasName && !(laEl && laEl.classList.contains('show'))) setTimeout(function(){ openLoginAssistant(); }, 700);
  }
  var loginStep = 1;
  function loginUpdatePreview(){
    var pv = document.getElementById('loginAvatarPreview');
    if(pv) pv.innerHTML = myAvatarUrl() ? '<img class="disc-img" src="' + esc(myAvatarUrl()) + '" alt="Tu foto">' : esc(myAvatarEmoji() || '🙂');
    document.querySelectorAll('[data-loginemoji]').forEach(function(b){ b.classList.toggle('on', b.dataset.loginemoji === myAvatarEmoji()); });
  }
  function loginShowStep(n){
    loginStep = n;
    document.querySelectorAll('[data-loginstep]').forEach(function(el){ el.hidden = (+el.dataset.loginstep !== n); });
    document.querySelectorAll('#loginDots span').forEach(function(d, idx){ d.classList.toggle('on', idx < n); });
    var back = document.getElementById('loginBack'); if(back) back.hidden = n === 1;
    var nx = document.getElementById('loginNext');
    if(nx) nx.textContent = n === 3 ? '💖 Aceptar y entrar' : (n === 4 ? '💬 ¡Ir a la sala!' : 'Siguiente →');
    var w = document.getElementById('loginWarn'); if(w) w.textContent = '';
    if(n === 2) loginUpdatePreview();
  }
  function openLoginAssistant(){
    var m = document.getElementById('loginAssistant');
    if(!m) return;
    var nmInp = document.getElementById('loginName');
    if(nmInp && !nmInp.value){
      try{ nmInp.value = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || ''); }catch(e){}
    }
    m.classList.add('show');
    loginShowStep(1);
    setTimeout(function(){ if(nmInp) nmInp.focus(); }, 400);
  }
  function closeLoginAssistant(){
    var m = document.getElementById('loginAssistant');
    if(m) m.classList.remove('show');
    try{ sessionStorage.setItem('raydig_login_seen', '1'); }catch(e){}
  }
  async function loginFinish(){
    var warn = document.getElementById('loginWarn');
    var chk = document.getElementById('loginTermsChk');
    if(chk && !chk.checked){ if(warn) warn.textContent = '💖 Marca la casilla: acepto tratarnos con respeto y sin insultos.'; return; }
    acceptTerms();
    var nmInp = document.getElementById('loginName');
    var nm = nmInp ? (nmInp.value || '').trim() : '';
    try{
      if(nm) localStorage.setItem('raydig_social_name', nm);
      if(nameInp) nameInp.value = nm;
      var cfgN = document.getElementById('cfgName'); if(cfgN) cfgN.value = nm;
    }catch(e){}
    var okSave = true;
    try{
      localStorage.setItem('raydig_registered', '1');
      await upsertMe();
    }catch(e){ okSave = false; }
    if(!okSave){ if(warn) warn.textContent = '✍️ Revisa tu nombre o tu @usuario e inténtalo otra vez.'; return; }
    var done = document.getElementById('loginDoneText');
    if(done) done.textContent = '¡Bienvenida/o a tu nueva casa social, ' + (nm || 'familia') + '! 💖 Todos somos desconocidos, hasta que nace una bonita amistad ✨ Ve a la sala, saluda y haz amigos 🌍';
    updateProfileHeader();
    loginShowStep(4);
    xpAdd(20, true);
  }
  function initOnboarding(){
    var accepted = false; var hasName = false; var seen = false;
    try{
      accepted = termsAccepted();
      hasName = !!((localStorage.getItem('raydig_social_name') || '').trim());
      seen = sessionStorage.getItem('raydig_terms_seen') === '1';
    }catch(e){}
    if(accepted && hasName) return;
    setTimeout(function(){
      if(!termsAccepted()){
        if(!seen) openTerms();
      } else if(!hasName){
        openLoginAssistant();
      }
    }, 1400);
  }
  var loginHelpBtnEl = document.getElementById('loginHelpBtn');
  if(loginHelpBtnEl) loginHelpBtnEl.addEventListener('click', openLoginAssistant);
  var loginCloseEl = document.getElementById('loginClose');
  if(loginCloseEl) loginCloseEl.addEventListener('click', closeLoginAssistant);
  var loginAssistantEl = document.getElementById('loginAssistant');
  if(loginAssistantEl) loginAssistantEl.addEventListener('click', function(e){ if(e.target === loginAssistantEl) closeLoginAssistant(); });
  var loginBackEl = document.getElementById('loginBack');
  if(loginBackEl) loginBackEl.addEventListener('click', function(){ if(loginStep > 1) loginShowStep(loginStep - 1); });
  var loginNextEl = document.getElementById('loginNext');
  if(loginNextEl) loginNextEl.addEventListener('click', async function(){
    var warn = document.getElementById('loginWarn');
    if(loginStep === 1){
      var nmInp = document.getElementById('loginName');
      var nm = nmInp ? (nmInp.value || '').trim() : '';
      if(nm.length < 2){ if(warn) warn.textContent = '✍️ Escribe tu nombre para seguir (mínimo 2 letras).'; if(nmInp) nmInp.focus(); return; }
      if(isReservedName(nm)){ if(warn) warn.textContent = '🛡️ Ese nombre está reservado para cuentas oficiales RAYDIG. Elige otro nombre personal.'; return; }
      try{ if(!modCheckSend(warn, nm, true)) return; }catch(e){}
      try{
        localStorage.setItem('raydig_social_name', nm);
        if(nameInp) nameInp.value = nm;
        var cfgN2 = document.getElementById('cfgName'); if(cfgN2) cfgN2.value = nm;
      }catch(e){}
      loginShowStep(2);
    }
    else if(loginStep === 2){ loginShowStep(3); }
    else if(loginStep === 3){ await loginFinish(); }
    else if(loginStep === 4){
      closeLoginAssistant();
      igScroll(document.getElementById('chatMsgs'));
      setTimeout(function(){ var ci = document.getElementById('chatInput'); if(ci) ci.focus(); }, 600);
      xpToast('💬 ¡Hola a todas y todos! Acabo de entrar a RAYDIG 💖');
    }
  });
  var loginNameEl = document.getElementById('loginName');
  if(loginNameEl) loginNameEl.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); var nb = document.getElementById('loginNext'); if(nb) nb.click(); } });
  var loginPhotoBtnEl = document.getElementById('loginPhotoBtn');
  if(loginPhotoBtnEl) loginPhotoBtnEl.addEventListener('click', function(){ var af = document.getElementById('avatarFileInput'); if(af) af.click(); });
  document.querySelectorAll('[data-loginemoji]').forEach(function(b){
    b.addEventListener('click', function(){
      try{ localStorage.setItem('raydig_avatar_emoji', b.dataset.loginemoji || ''); }catch(e){}
      loginUpdatePreview();
      if(sb && me){ upsertMe(); }
    });
  });
  var loginReadTermsEl = document.getElementById('loginReadTerms');
  if(loginReadTermsEl) loginReadTermsEl.addEventListener('click', openTerms);
  var termsAcceptBtnEl = document.getElementById('termsAcceptBtn');
  if(termsAcceptBtnEl) termsAcceptBtnEl.addEventListener('click', acceptTerms);
  var termsCloseEl = document.getElementById('termsClose');
  if(termsCloseEl) termsCloseEl.addEventListener('click', closeTerms);
  var termsLegalLinkEl = document.getElementById('termsLegalLink');
  var termsLegalLinkEl = document.getElementById('termsLegalLink');
  if(termsLegalLinkEl) termsLegalLinkEl.addEventListener('click', closeTerms);
  var termsModalEl2 = document.getElementById('termsModal');
  if(termsModalEl2) termsModalEl2.addEventListener('click', function(e){ if(e.target === termsModalEl2) closeTerms(); });
  var loginSkipBtnEl = document.getElementById('loginSkipBtn');
  if(loginSkipBtnEl) loginSkipBtnEl.addEventListener('click', closeLoginAssistant);
  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape') return;
    var la2 = document.getElementById('loginAssistant');
    if(la2 && la2.classList.contains('show')){ closeLoginAssistant(); return; }
    var tm2 = document.getElementById('termsModal');
    if(tm2 && tm2.classList.contains('show')) closeTerms();
  });
  /* ===== Foto de perfil: si el archivo ya no existe, se limpia sola para siempre ===== */
  var avatarCleaned = false;
  function cleanDeadAvatar(){
    if(avatarCleaned) return;
    avatarCleaned = true;
    try{ localStorage.removeItem('raydig_avatar_url'); }catch(e){}
    try{ updateProfileHeader(); }catch(e){}
    try{ if(typeof refreshUI === 'function') refreshUI(); }catch(e){}
    try{ if(sb && me) upsertMe(); }catch(e){}
  }
  document.addEventListener('error', function(e){
    var t = e.target;
    if(t && t.tagName === 'IMG' && t.classList && t.classList.contains('disc-img')){
      var cur = '';
      try{ cur = localStorage.getItem('raydig_avatar_url') || ''; }catch(err){}
      if(cur && t.src === cur) cleanDeadAvatar();
    }
  }, true);
  function validateMyAvatar(){
    var url = '';
    try{ url = localStorage.getItem('raydig_avatar_url') || ''; }catch(e){}
    if(!url) return;
    var probe = new Image();
    probe.onload = function(){};
    probe.onerror = function(){ cleanDeadAvatar(); };
    probe.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + 'raydigcheck=1';
  }
  /* ===== Backend real RAYDIG: presencia humana por WebSocket ===== */
  var backendWs = null; var backendRetry = 0;
  function backendClientUrl(){
    var nm = '';
    try{ nm = ((nameInp && nameInp.value) || localStorage.getItem('raydig_social_name') || displayName() || 'Invitado/a').trim(); }catch(e){ nm = 'Invitado/a'; }
    var ctry = '';
    try{ ctry = (document.getElementById('rsCountry') || {}).value || ''; }catch(e){}
    return 'wss://raydig-backend.sitio-para-publicar.workers.dev/ws?name=' + encodeURIComponent(nm.slice(0, 40)) + '&country=' + encodeURIComponent(ctry);
  }
  function connectBackendPresence(){
    try{
      if(backendWs && backendWs.readyState <= 1) return;
      backendWs = new WebSocket(backendClientUrl());
      backendWs.onopen = function(){
        backendRetry = 0;
        window.__backendOpened = true;
        var el = document.getElementById('backendLive');
        if(el) el.textContent = '🟢 Ya estás con tu gente 💖';
      };
      backendWs.onmessage = function(ev){
        try{
          var m = JSON.parse(ev.data);
          var list = m.online || [];
          window.__backendOnline = list;
          var el2 = document.getElementById('backendLive');
          if(el2) el2.textContent = '🟢 ' + list.length + (list.length === 1 ? ' amigo/a aquí ahora 💖' : ' amigas/os aquí ahora 💖');
        }catch(e){}
      };
      backendWs.onclose = function(){
        var el3 = document.getElementById('backendLive');
        if(el3) el3.textContent = '🌙 Volviendo con tu gente…';
        backendRetry++;
        setTimeout(function(){ connectBackendPresence(); }, Math.min(20000, 2500 + backendRetry * 2000));
      };
      backendWs.onerror = function(){ try{ backendWs.close(); }catch(e){} };
    }catch(e){
      setTimeout(function(){ connectBackendPresence(); }, 5000);
    }
  }
  setInterval(function(){ try{ if(backendWs && backendWs.readyState === 1) backendWs.send(JSON.stringify({ type: 'ping' })); }catch(e){} }, 20000);
  setTimeout(function(){
    if(!window.__backendOpened){
      var elF = document.getElementById('backendLive');
      var nSala = 0;
      try{ nSala = Object.keys(onlineIds || {}).length; }catch(e){}
      if(elF) elF.textContent = '🟢 En sala ahora: ' + nSala + (nSala === 1 ? ' persona' : ' personas');
    }
  }, 8000);
  /* Mientras escribes, el Agente IA se aparta para no tapar tu teclado */
  var typingBlurTimer = null;
  function onTypingFocus(e){
    var t = e.target;
    if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')){
      document.body.classList.add('typing-active');
      if(typingBlurTimer){ clearTimeout(typingBlurTimer); typingBlurTimer = null; }
    }
  }
  document.addEventListener('focusin', onTypingFocus);
  document.addEventListener('focus', onTypingFocus, true);
  document.addEventListener('pointerdown', onTypingFocus, true);
  document.addEventListener('input', onTypingFocus, true);
  ['chatInput', 'dmInput', 'rsBody'].forEach(function(idf){
    var elF = document.getElementById(idf);
    if(elF){ elF.addEventListener('focus', onTypingFocus); elF.addEventListener('focusin', onTypingFocus); }
  });
  document.addEventListener('focusout', function(){
    if(typingBlurTimer) clearTimeout(typingBlurTimer);
    typingBlurTimer = setTimeout(function(){
      var a = document.activeElement;
      var typing = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT');
      document.body.classList.toggle('typing-active', !!typing);
    }, 180);
  });
  /* ===== Panel del dueño: todas las conversaciones (solo administrador) ===== */
  var isAdminUser = false; var adminConversations = [];
  async function checkAdmin(){
    var panel = document.getElementById('adminPanel');
    if(!panel || !sb || !me) return;
    try{
      var r = await sb.from('profiles').select('is_admin,is_editor').eq('id', me.id).maybeSingle();
      isAdminUser = !!(r && r.data && (r.data.is_admin || r.data.is_editor));
    }catch(e){ isAdminUser = false; }
    if(isAdminUser){
      panel.hidden = false;
      var atb = document.getElementById('adminTopBtn'); if(atb) atb.hidden = false;
      loadAdminDMs();
    }
  }
  async function adminNameMap(ids){
    var map = {};
    try{
      var r = await sb.from('profiles').select('id,display_name,country,color,avatar_emoji,avatar_url').in('id', ids);
      (r.data || []).forEach(function(p){ map[p.id] = p; });
    }catch(e){}
    return map;
  }
  async function loadAdminDMs(){
    var box = document.getElementById('adminList');
    if(!box || !isAdminUser) return;
    box.innerHTML = '<div class="empty">💬 Cargando tus conversaciones…</div>';
    var r = await sb.from('social_dms').select('*').order('created_at', { ascending: false }).limit(300);
    if(r.error || !r.data){ box.innerHTML = '<div class="empty">😅 ' + esc(r && r.error ? r.error.message : 'Sin datos') + '</div>'; return; }
    if(!r.data.length){ box.innerHTML = '<div class="empty">💬 Todavía no hay conversaciones privadas. Cuando la gente hable en privado, aquí las verás todas 💖</div>'; return; }
    var groups = {}; var order = [];
    r.data.forEach(function(m){
      var pair = [m.sender, m.recipient].sort().join('|');
      if(!groups[pair]){ groups[pair] = { key: pair, a: m.sender, b: m.recipient, msgs: [], last: m }; order.push(pair); }
      groups[pair].msgs.push(m);
    });
    var ids = [];
    order.forEach(function(k){ ids.push(groups[k].a); ids.push(groups[k].b); });
    var nameMap = await adminNameMap(ids);
    adminConversations = order.map(function(k){ return groups[k]; });
    box.innerHTML = adminConversations.map(function(g, idx){
      var pa = nameMap[g.a] || {}; var pb = nameMap[g.b] || {};
      var na = pa.display_name || 'Alguien'; var nb = pb.display_name || 'Alguien';
      var last = g.last || {};
      var snippet = String(last.body || (last.media_type === 'video' ? '🎬 Video' : last.media_type === 'audio' ? '🎙️ Nota de voz' : '📸 Foto')).slice(0, 80);
      return '<button type="button" class="admin-conv" data-adminconv="' + idx + '">' + disc(pa.color || 'w', na, pa.avatar_emoji, pa.avatar_url) + '<span style="flex:1;min-width:0"><span style="font-weight:950;color:#fff">' + esc(flag(pa.country) + censor(na)) + ' ↔ ' + esc(flag(pb.country) + censor(nb)) + '</span><span class="admin-last">' + esc(snippet) + ' · ' + when(last.created_at) + ' · ' + g.msgs.length + ' mensajes</span></span><span>›</span></button>';
    }).join('');
    box.querySelectorAll('[data-adminconv]').forEach(function(b){
      b.addEventListener('click', function(){ openAdminThread(+b.dataset.adminconv); });
    });
  }
  function openAdminThread(idx){
    var g = adminConversations[idx];
    var modal = document.getElementById('adminThreadModal');
    var box = document.getElementById('adminThreadMsgs');
    var title = document.getElementById('adminThreadTitle');
    if(!g || !modal || !box) return;
    var names = {};
    g.msgs.forEach(function(m){ if(m.sender_name) names[m.sender] = m.sender_name; });
    if(title) title.textContent = '💬 ' + censor(names[g.a] || 'Alguien') + ' ↔ ' + censor(names[g.b] || 'Alguien');
    var chrono = g.msgs.slice().reverse();
    box.innerHTML = chrono.map(function(m){
      var mediaH = '';
      if(m.media_url && m.media_type === 'image') mediaH = '<img class="chat-media-img" src="' + esc(m.media_url) + '" alt="Foto del chat" loading="lazy">';
      else if(m.media_url && m.media_type === 'video') mediaH = '<video class="chat-media-img" src="' + esc(m.media_url) + '" controls playsinline preload="metadata"></video>';
      else if(m.media_url && m.media_type === 'audio') mediaH = '<audio controls preload="metadata" src="' + esc(m.media_url) + '" style="max-width:230px;width:100%;margin-top:6px"></audio>';
      return '<div class="dm-bub theirs">' + rich(m.body || '') + mediaH + '<div style="font-size:11px;font-weight:850;color:#8aa3c2;margin-top:3px">' + esc(censor(m.sender_name || 'Alguien')) + ' · ' + when(m.created_at) + ' · ' + (m.seen_at ? '✓✓ visto' : '✓ enviado') + '</div></div>';
    }).join('');
    modal.classList.add('show');
    box.scrollTop = box.scrollHeight;
  }
  async function loadAdminReports(){
    var box = document.getElementById('adminList');
    var cnt = document.getElementById('adminReportsCount');
    if(!box || !isAdminUser) return;
    box.innerHTML = '<div class="empty">🚩 Cargando reportes…</div>';
    var r = await sb.from('social_reports').select('*').order('created_at', { ascending: false }).limit(60);
    if(r.error || !r.data){ box.innerHTML = '<div class="empty">😅 ' + esc(r && r.error ? r.error.message : 'Sin datos') + '</div>'; return; }
    if(cnt) cnt.textContent = r.data.length ? '(' + r.data.length + ')' : '';
    if(!r.data.length){ box.innerHTML = '<div class="empty">🚩 Sin reportes. ¡Qué bien! Tu comunidad se porta bien 💖</div>'; return; }
    var postIds = r.data.map(function(x){ return x.post_id; }).filter(Boolean);
    var postMap = {};
    if(postIds.length){
      try{ var pr = await sb.from('social_posts').select('id,body,author_name').in('id', postIds); (pr.data || []).forEach(function(p){ postMap[p.id] = p; }); }catch(e){}
    }
    box.innerHTML = r.data.map(function(x){
      var p = x.post_id ? postMap[x.post_id] : null;
      return '<div class="admin-report">🚩 <b style="color:#fff">' + esc(String(x.reason || 'Reporte').slice(0, 180)) + '</b><br><span style="color:var(--txt-2)">Por: ' + esc(String(x.reporter || '').slice(0, 8)) + ' · ' + when(x.created_at) + (p ? '<br>📝 Publicación de ' + esc(censor(p.author_name || 'Alguien')) + ': “' + esc(String(p.body || '').slice(0, 120)) + '”' : '') + '</span></div>';
    }).join('');
  }
  var adminDmBtnEl = document.getElementById('adminDmBtn');
  var adminTopBtnEl = document.getElementById('adminTopBtn');
  if(adminTopBtnEl) adminTopBtnEl.addEventListener('click', function(){
    var ap = document.getElementById('adminPanel');
    if(ap){ ap.hidden = false; ap.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    loadAdminDMs();
  });
  if(adminDmBtnEl) adminDmBtnEl.addEventListener('click', function(){ loadAdminDMs(); });
  var adminReportsBtnEl = document.getElementById('adminReportsBtn');
  if(adminReportsBtnEl) adminReportsBtnEl.addEventListener('click', function(){ loadAdminReports(); });
  var adminRefreshBtnEl = document.getElementById('adminRefreshBtn');
  if(adminRefreshBtnEl) adminRefreshBtnEl.addEventListener('click', function(){ loadAdminDMs(); xpToast('🔄 Conversaciones actualizadas 🛡️'); });
  var adminThreadCloseEl = document.getElementById('adminThreadClose');
  if(adminThreadCloseEl) adminThreadCloseEl.addEventListener('click', function(){ var m = document.getElementById('adminThreadModal'); if(m) m.classList.remove('show'); });
  var adminThreadModalEl = document.getElementById('adminThreadModal');
  if(adminThreadModalEl) adminThreadModalEl.addEventListener('click', function(e){ if(e.target === adminThreadModalEl) adminThreadModalEl.classList.remove('show'); });
  function initHappy(){
    var closeBtn = document.getElementById('happyClose');
    if(closeBtn) closeBtn.addEventListener('click', function(){ happyHide(); happyDismisses++; happySchedule(30000); });
    happySchedule(18000);
  }
  /* Cine interno: el video suena AQUI MISMO, sin salir de la pagina 🎬 */
  var currentPlayerSrc = '';
  function openPlayer(src, isFile){
    var modal = document.getElementById('playerModal');
    var box = document.getElementById('playerBox');
    if(!modal || !box || !src) return;
    currentPlayerSrc = src;
    box.innerHTML = '';
    var media;
    if(isFile){
      media = document.createElement('video');
      media.controls = true;
      media.autoplay = true;
      media.playsInline = true;
      media.src = src;
      media.addEventListener('ended', function(){ setTimeout(function(){ playerNextSimilar(); }, 900); });
    } else {
      media = document.createElement('iframe');
      media.src = src;
      media.title = 'Video en RAYDIG';
      media.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      media.allowFullscreen = true;
    }
    media.className = 'video-frame';
    box.appendChild(media);
    modal.classList.add('show');
  }
  function closePlayer(){
    var modal = document.getElementById('playerModal');
    if(modal) modal.classList.remove('show');
    var box = document.getElementById('playerBox');
    if(box) box.innerHTML = '';
  }
  async function playerNextSimilar(){
    try{
      var cur = ''; var mm = String(currentPlayerSrc || '').match(/embed\/([\w-]{6,20})/); if(mm) cur = mm[1];
      var items = await algoMixItems();
      var pick = null;
      for(var i = 0; i < items.length; i++){ if(items[i].vid !== cur){ pick = items[i]; break; } }
      if(!pick){ var ab = document.getElementById('algoBox'); closePlayer(); if(ab) ab.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      algoRecord({ action: 'watch', id: pick.vid, title: pick.title, author: pick.author, kind: 'web' });
      openPlayer('https://www.youtube-nocookie.com/embed/' + pick.vid + '?autoplay=1', false);
    }catch(e){}
  }
  var playerCloseBtn = document.getElementById('playerClose');
  if(playerCloseBtn) playerCloseBtn.addEventListener('click', closePlayer);
  var playerNextBtn = document.getElementById('playerNext'); if(playerNextBtn) playerNextBtn.addEventListener('click', function(){ playerNextSimilar(); });
  var playerModalEl = document.getElementById('playerModal');
  if(playerModalEl) playerModalEl.addEventListener('click', function(e){ if(e.target === playerModalEl) closePlayer(); });
  /* Siempre un video divertido en pantalla 😂 (rota solo cada dia) */
  var FUNNY_POOL = [
    { id: 'a1Femq4NPxs', title: 'BAD BUNNY - BAILE INoLVIDABLE (Video Oficial) 🎤💃' },
    { id: 'kYvOHAWzLWs', title: 'El baile viral que conquistó internet 🔥🎬' }
  ];
  function initFunny(){
    var thumb = document.getElementById('funnyThumb');
    var btn = document.getElementById('funnyBtn');
    var titleEl = document.getElementById('funnyTitle');
    if(!thumb || !btn) return;
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    var pick = FUNNY_POOL[doy % FUNNY_POOL.length];
    thumb.src = 'https://i.ytimg.com/vi/' + pick.id + '/hqdefault.jpg';
    if(titleEl) titleEl.textContent = '🎬 ' + pick.title;
    btn.addEventListener('click', function(){
      algoRecord({ action: 'watch', id: pick.id, title: pick.title, author: 'RAYDIG', kind: 'web', weight: 2 });
      openPlayer('https://www.youtube-nocookie.com/embed/' + pick.id + '?autoplay=1', false);
    });
  }
  async function buscarVideosInternet(qRaw){
    var q = String(qRaw || '').trim() || 'videos virales';
    algoRecord({ action: 'search', query: q, title: q });
    var grid = document.getElementById('ytResults');
    var openBtn = document.getElementById('ytOpenBtn');
    if(openBtn) openBtn.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
    if(!grid) return;
    grid.hidden = false;
    grid.innerHTML = '';
    ytSetStatus('🔍 Buscando “' + q + '” en todo internet…');
    var items = null;
    for(var i = 0; i < PIPE_API.length && !items; i++){
      try {
        var data = await ytFetchTimeout(PIPE_API[i] + '/search?q=' + encodeURIComponent(q) + '&filter=videos', 4000);
        if(data && Array.isArray(data.items) && data.items.length) items = data.items;
      } catch(e) {}
    }
    if(!items){
      ytSetStatus('😅 No pudimos buscar en vivo ahora mismo. Toca “Abrir en YouTube ↗” para ver los resultados 👉');
      grid.innerHTML = '';
      return;
    }
    var shown = 0;
    items.forEach(function(it){
      if(shown >= 12) return;
      var m = String(it.url || '').match(/watch\?v=([\w-]{6,20})/);
      if(!m) return;
      var vid = m[1];
      if(it.type && it.type !== 'stream') return;
      shown++;
      var card = document.createElement('article');
      card.className = 'yt-card';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'yt-thumb';
      btn.setAttribute('aria-label', 'Reproducir video aqui');
      var img = document.createElement('img');
      img.className = 'yt-thumb';
      img.loading = 'lazy';
      img.alt = '';
      img.src = it.thumbnail && String(it.thumbnail).indexOf('https://') === 0 ? it.thumbnail : ('https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg');
      btn.appendChild(img);
      btn.addEventListener('click', function(){
        algoRecord({ action: 'watch', id: vid, title: String(it.title || 'Video'), author: String(it.uploaderName || 'YouTube'), kind: 'web' });
        openPlayer('https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1', false);
      });
      var titleEl = document.createElement('div');
      titleEl.className = 'yt-title';
      titleEl.textContent = String(it.title || 'Video').slice(0, 120);
      var authorEl = document.createElement('div');
      authorEl.className = 'yt-author';
      authorEl.textContent = '▶️ ' + String(it.uploaderName || 'YouTube');
      card.appendChild(btn);
      card.appendChild(titleEl);
      card.appendChild(authorEl);
      grid.appendChild(card);
    });
    ytSetStatus(shown ? ('✅ ' + shown + ' videos para “' + q + '” — toca uno para verlo aquí mismo 🎬') : '😅 Sin resultados para esa palabra. Prueba con otra 🔍');
    if(!shown) grid.hidden = true;
  }
  var ytOpenInit = document.getElementById('ytOpenBtn');
  if(ytOpenInit) ytOpenInit.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent('videos virales');
  var ytBtn = document.getElementById('ytSearchBtn');
  if(ytBtn) ytBtn.addEventListener('click', function(){
    var inp = document.getElementById('ytSearchBox');
    buscarVideosInternet(inp ? inp.value : '');
  });
  var ytBox = document.getElementById('ytSearchBox');
  if(ytBox) ytBox.addEventListener('keydown', function(e){ if(e.key === 'Enter') buscarVideosInternet(ytBox.value); });
  document.querySelectorAll('[data-ytq]').forEach(function(b){
    b.addEventListener('click', function(){
      var box2 = document.getElementById('ytSearchBox');
      if(box2) box2.value = b.dataset.ytq;
      buscarVideosInternet(b.dataset.ytq);
    });
  });
  var tkTabActual = 'para';
  function aplicarTabTK(){
    document.querySelectorAll('#rsVideos .tk-snap').forEach(function(card){
      var show = true;
      if(tkTabActual === 'siguiendo') show = card.dataset.followed === '1';
      else if(tkTabActual === 'comunidad') show = card.dataset.kind === 'upload';
      card.style.display = show ? '' : 'none';
    });
  }
  document.querySelectorAll('[data-tktab]').forEach(function(b){
    b.addEventListener('click', function(){
      tkTabActual = b.dataset.tktab;
      document.querySelectorAll('[data-tktab]').forEach(function(x){ x.classList.toggle('on', x === b); });
      aplicarTabTK();
      if(tkTabActual === 'para'){ loadAlgoFeed(); var ab = document.getElementById('algoBox'); if(ab) ab.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  });
  document.getElementById('discoverBtn').addEventListener('click', function(){
    var list = (lastPeopleList || []).filter(function(p){ return p.id !== (me && me.id); });
    if(!list.length){ xpToast('🌍 Todavía no hay más personas. ¡Invita a tus amigos con tu enlace 💌!'); return; }
    var onlineList = list.filter(function(p){ return isOnline(p.id); });
    var pool = onlineList.length ? onlineList : list;
    var pick = pool[Math.floor(Math.random() * pool.length)];
    var row = document.querySelector('[data-personrow="' + pick.id + '"]');
    document.querySelectorAll('.person-ig.spotlight').forEach(function(el){ el.classList.remove('spotlight'); });
    if(row){
      row.classList.add('spotlight');
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(function(){ row.classList.remove('spotlight'); }, 4000);
    }
    xpToast('🎲 ¡Te presento a ' + censor(pick.display_name || 'alguien') + '! ' + (isOnline(pick.id) ? 'Está 🟢 en línea: ¡háblale ahora! 💬' : 'Pulsa 💬 para tu primer privado 🔒'));
  });
  document.getElementById('wxMine').addEventListener('click', function(){
    var box = document.getElementById('wxMineBox');
    if(box) box.hidden = false;
    if(!navigator.geolocation){ if(box) box.innerHTML = '<span class="city">📍 Mi ciudad</span><br><span class="cond">😅 Tu navegador no entrega ubicación. Prueba con Santiago o Caracas arriba 🌦️</span>'; return; }
    navigator.geolocation.getCurrentPosition(function(pos){
      loadWeatherInto('wxMineBox', pos.coords.latitude.toFixed(4), pos.coords.longitude.toFixed(4), 'auto', '📍 Mi ciudad');
    }, function(){
      if(box) box.innerHTML = '<span class="city">📍 Mi ciudad</span><br><span class="cond">😅 No se pudo obtener tu ubicación (puedes permitirla en el candado 🔒 del navegador).</span>';
    }, { timeout: 8000 });
  });
  var aiFabEl = document.getElementById('aiFab'); if(aiFabEl) aiFabEl.addEventListener('click', aiOpen);
  var aiCloseEl = document.getElementById('aiClose'); if(aiCloseEl) aiCloseEl.addEventListener('click', function(){ var pA = document.getElementById('aiPanel'); if(pA) pA.classList.remove('show'); });
  var aiPanelEl = document.getElementById('aiPanel'); if(aiPanelEl) aiPanelEl.addEventListener('click', function(e){ if(e.target === this) this.classList.remove('show'); });
  var aiSendEl = document.getElementById('aiSend'); if(aiSendEl) aiSendEl.addEventListener('click', function(){ var i = document.getElementById('aiInput'); if(i){ aiAsk(i.value); i.value=''; } });
  var aiInputEl = document.getElementById('aiInput'); if(aiInputEl) aiInputEl.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ aiAsk(this.value); this.value=''; } });
  document.querySelectorAll('#aiChips button').forEach(function(b){
    b.addEventListener('click', function(){
      var k = b.dataset.aiq;
      var preguntas = { jugar:'Quiero jugar y encontrar un rival', amigas:'Quiero amigas y amigos nuevos', saludo:'Escríbeme un saludo bonito para presentarme', resumen:'Hazme un resumen de la sala', consejos:'Dame consejos para hacer amigos', reglas:'¿Cuáles son las reglas del Moderador?' };
      aiAsk(preguntas[k] || k);
    });
  });
  /* ===== Espacio Animalista: dato del dia y acceso a la sala ===== */
  var ANIMAL_FACTS = [
    '🐶 Los perros pueden aprender más de 150 palabras y entienden tu tono de voz. ¡Tu mascota te escucha más de lo que crees!',
    '🐱 Los gatos duermen unas 16 horas al día… y aun así siempre encuentran energía para jugar a las 3 AM 😂',
    '🦜 Los loros pueden vivir 50 años o más y aprenden a saludar ¡como buenos anfitriones de sala! 💬',
    '🐰 Los conejos se comunican moviendo la nariz rapidito cuando están felices 💖',
    '🐢 Las tortugas existen desde hace más de 200 millones de años: ¡son las abuelas sabias del planeta!',
    '🐝 Una abeja visita unas 50 flores por vuelo. Sin ellas, no tendríamos ni la mitad de nuestros alimentos 🌸',
    '🐬 Los delfines se llaman entre sí con silbidos únicos, como si tuvieran nombre propio 💙',
    '🦉 Los búhos no mueven los ojos, pero giran la cabeza hasta 270° para no perderse nada 👀',
    '🐾 Adoptar salva DOS vidas: la del animal que llega a tu hogar y la del que ocupa su lugar en el refugio 💖',
    '🐴 Los caballos reconocen rostros humanos y recuerdan cómo los trataste. ¡Sé amable siempre!'
  ];
  function renderAnimalFact(){
    var el = document.getElementById('animalFact');
    if(!el) return;
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    el.textContent = '🐾 Dato animalista del día: ' + ANIMAL_FACTS[doy % ANIMAL_FACTS.length];
  }
  renderAnimalFact();
  var animalRoomBtn = document.getElementById('animalRoomBtn');
  if(animalRoomBtn) animalRoomBtn.addEventListener('click', function(){
    setCurrentRoom('animales');
    igScroll(document.getElementById('chatMsgs'));
  });
  var iceBtnEl = document.getElementById('iceBtn');
  if(iceBtnEl) iceBtnEl.addEventListener('click', icebreaker);
  document.querySelectorAll('#roomTabs button').forEach(function(b){
    b.addEventListener('click', function(){ setCurrentRoom(b.dataset.room); });
  });
  document.getElementById('dmClose').addEventListener('click', function(){
    dmBroadcastTyping(false);
    dmSetTyping('');
    if(dmRecorder && dmRecorder.state !== 'inactive') dmStopRec(true);
    document.getElementById('dmOverlay').classList.remove('show');
    dmPartner = null;
    var rpBack = document.getElementById('rsPeople'); if(rpBack) rpBack.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  var dmContactBtnEl = document.getElementById('dmContactBtn');
  if(dmContactBtnEl) dmContactBtnEl.addEventListener('click', function(){ if(dmPartner) openProfileSheet(dmPartner, dmPartnerName); });
  var dmMenuBtnEl = document.getElementById('dmMenuBtn');
  if(dmMenuBtnEl) dmMenuBtnEl.addEventListener('click', function(e){ e.stopPropagation(); var mEl = document.getElementById('dmMenu'); if(mEl) mEl.hidden = !mEl.hidden; });
  document.addEventListener('click', function(e){ var mEl = document.getElementById('dmMenu'); if(mEl && !mEl.hidden && !(e.target.closest && e.target.closest('#dmMenu'))) mEl.hidden = true; });
  var dmVideoBtnEl = document.getElementById('dmVideoBtn');
  if(dmVideoBtnEl) dmVideoBtnEl.addEventListener('click', function(){ var mf = document.getElementById('dmMediaFile'); if(mf) mf.click(); var wV = document.getElementById('dmWarn'); if(wV) wV.textContent = '🎥 Toca un video o foto para compartirlo aquí, en tu cine privado.'; });
  var dmCallBtnEl = document.getElementById('dmCallBtn');
  if(dmCallBtnEl) dmCallBtnEl.addEventListener('click', function(){ var wC = document.getElementById('dmWarn'); if(wC) wC.textContent = '📞 Grabando: mantén 🎙️ o usa Enviar en la barra roja.'; dmStartRec('dm'); });
  var dmMenuEl = document.getElementById('dmMenu');
  if(dmMenuEl) dmMenuEl.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-dmmenu]') : null;
    if(!b) return;
    var act = b.dataset.dmmenu;
    dmMenuEl.hidden = true;
    if(act === 'profile'){ if(dmPartner) openProfileSheet(dmPartner, dmPartnerName); }
    else if(act === 'search'){ var sbx = document.getElementById('dmSearchBar'); if(sbx){ sbx.hidden = false; var si = document.getElementById('dmSearchInput'); if(si) si.focus(); } }
    else if(act === 'mute'){
      var keyM = 'raydig_mute_' + dmPartner; var muted = false;
      try{ muted = localStorage.getItem(keyM) === '1'; localStorage.setItem(keyM, muted ? '0' : '1'); }catch(err){}
      b.textContent = muted ? '🔕 Silenciar notificaciones' : '🔔 Reactivar notificaciones';
      xpToast(muted ? '🔔 Notificaciones reactivadas con ' + dmPartnerName : '🔕 Silenciaste a ' + dmPartnerName + ' en este chat');
    }
    else if(act === 'export'){
      var rowsE = (typeof dmRowsCache !== 'undefined' && dmRowsCache) ? dmRowsCache : [];
      if(!rowsE.length){ xpToast('💬 Sin mensajes para exportar todavía'); return; }
      var txtE = rowsE.map(function(m){ return '[' + when(m.created_at) + '] ' + (m.sender_name || '') + ': ' + (m.body || '') + (m.media_url ? ' ' + (m.media_type === 'audio' ? '🎙️ ' : '') + m.media_url : ''); }).join('\n');
      var blobE = new Blob(['Conversación privada con ' + dmPartnerName + ' en RAYDIG Social\n\n' + txtE], { type: 'text/plain;charset=utf-8' });
      var aE = document.createElement('a'); aE.href = URL.createObjectURL(blobE); aE.download = 'chat-' + String(dmPartnerName).replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.txt'; document.body.appendChild(aE); aE.click(); aE.remove();
      xpToast('📤 Conversación exportada 💬');
    }
    else if(act === 'invite'){ dmInsertText('💖 ¡Te invito a RAYDIG Social! "Todos somos desconocidos, hasta que nace una bonita amistad" ✨ Entra aquí: ' + location.href.split('#')[0]); }
    else if(act === 'report'){
      if(!dmPartner) return;
      if(confirm('🚩 ¿Reportar a ' + dmPartnerName + ' a la moderación de RAYDIG?\n\nRevisaremos este chat para protegerte 🛡️')){
        sb.from('social_reports').insert({ post_id: null, reporter: me.id, reason: 'Chat privado con ' + dmPartnerName + ' (' + dmPartner + ')' }).then(function(r){ if(r && r.error){ xpToast('😅 No se pudo enviar el reporte: ' + r.error.message); } else { xpToast('🚩 Reporte enviado. El Moderador RAYDIG lo revisará 🛡️ ¡Gracias por cuidarnos!'); } });
      }
    }
  });
  var dmSearchCloseEl = document.getElementById('dmSearchClose');
  if(dmSearchCloseEl) dmSearchCloseEl.addEventListener('click', function(){
    var sbx = document.getElementById('dmSearchBar'); if(sbx) sbx.hidden = true;
    document.querySelectorAll('.dm-bub.dm-match').forEach(function(x){ x.classList.remove('dm-match'); });
    var sc = document.getElementById('dmSearchCount'); if(sc) sc.textContent = '';
    var si2 = document.getElementById('dmSearchInput'); if(si2) si2.value = '';
  });
  var dmSearchInputEl = document.getElementById('dmSearchInput');
  if(dmSearchInputEl) dmSearchInputEl.addEventListener('input', function(){
    var q = algoNormText(this.value.trim());
    var hits = [];
    document.querySelectorAll('#dmMsgs .dm-bub').forEach(function(bub){
      bub.classList.remove('dm-match');
      if(q && algoNormText(bub.textContent).indexOf(q) >= 0) hits.push(bub);
    });
    hits.forEach(function(bub){ bub.classList.add('dm-match'); });
    var sc2 = document.getElementById('dmSearchCount'); if(sc2) sc2.textContent = q ? hits.length + ' encontrado(s)' : '';
    if(hits.length) hits[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  var dmAttachSheetEl = document.getElementById('dmAttachSheet');
  if(dmAttachSheetEl) dmAttachSheetEl.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-attach]') : null;
    if(!b) return;
    dmAttachSheetEl.hidden = true;
    var k = b.dataset.attach;
    if(k === 'camera'){ var ci = document.getElementById('dmCameraInput'); if(ci) ci.click(); }
    else if(k === 'gallery'){ var gf = document.getElementById('dmMediaFile'); if(gf) gf.click(); }
    else if(k === 'voice'){ dmStartRec('dm'); }
    else if(k === 'location'){
      var wL = document.getElementById('dmWarn');
      if(!navigator.geolocation){ if(wL) wL.textContent = '📍 Tu navegador no entrega ubicación en este dispositivo.'; return; }
      if(wL) wL.textContent = '📍 Obteniendo tu ubicación…';
      navigator.geolocation.getCurrentPosition(function(pos){ if(wL) wL.textContent = ''; dmInsertText('📍 Mi ubicación: https://maps.google.com/?q=' + pos.coords.latitude.toFixed(6) + ',' + pos.coords.longitude.toFixed(6)); }, function(){ if(wL) wL.textContent = '📍 No se pudo obtener tu ubicación. Permítela en el candado 🔒 del navegador.'; }, { timeout: 9000 });
    }
    else if(k === 'gif'){ var gb4 = document.getElementById('dmGifBar'); if(gb4){ gb4.hidden = false; buildGifBar('dmGifBar', 'dm'); } }
    else if(k === 'invite'){ dmInsertText('💖 ¡Te invito a RAYDIG Social! "Todos somos desconocidos, hasta que nace una bonita amistad" ✨ Sala 24/7, videos 🎬, notas de voz 🎙️ y amigos reales 🌍 Entra aquí: ' + location.href.split('#')[0]); }
  });
  function buildEmojiBar(barId, inputId){
    var bar = document.getElementById(barId); var inp = document.getElementById(inputId);
    if(!bar || !inp || bar.dataset.ready) return;
    bar.dataset.ready = '1';
    var ems = ['😀', '😂', '😍', '🥰', '😎', '🤔', '👍', '❤️', '🙏', '🎉', '🔥', '💯', '👏', '😢', '😡', '💬', '🌍', '💖'];
    bar.innerHTML = ems.map(function(e2){ return '<button type="button" data-emoji="' + e2 + '" aria-label="Emoji ' + e2 + '">' + e2 + '</button>'; }).join('');
    bar.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-emoji]') : null;
      if(!b) return;
      var st2 = (typeof inp.selectionStart === 'number') ? inp.selectionStart : inp.value.length;
      var en2 = (typeof inp.selectionEnd === 'number') ? inp.selectionEnd : st2;
      inp.value = inp.value.slice(0, st2) + b.dataset.emoji + inp.value.slice(en2);
      inp.focus();
      var pos2 = st2 + b.dataset.emoji.length;
      try{ inp.setSelectionRange(pos2, pos2); }catch(err){}
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
  buildEmojiBar('dmEmojiBar', 'dmInput');
  buildEmojiBar('chatEmojiBar', 'chatInput');
  document.addEventListener('click', function(e){
    var vsB = e.target.closest ? e.target.closest('[data-vs]') : null;
    if(!vsB) return;
    var wrapV = vsB.closest('.voice-wrap');
    var auV = wrapV ? wrapV.querySelector('audio') : null;
    if(!auV) return;
    var speedsV = [1, 1.5, 2];
    var curV = parseFloat(vsB.dataset.vs || '1');
    var nxtV = speedsV[(speedsV.indexOf(curV) + 1) % speedsV.length] || 1;
    auV.playbackRate = nxtV;
    vsB.dataset.vs = String(nxtV);
    vsB.textContent = nxtV + '×';
  });
  var RAYDIG_STICKERS = [['gifs/corazon.svg', '💖 Corazón'], ['gifs/aplauso.svg', '👏 Aplauso'], ['gifs/risa.svg', '😂 Risa'], ['gifs/estrella.svg', '🤩 ¡Wow!'], ['gifs/fuego.svg', '🔥 Fuego'], ['gifs/fiesta.svg', '🎉 Fiesta']];
  async function sendSticker(urlRel, target){
    var url = new URL(urlRel, location.href).href;
    if(!sb || !me) return;
    var nmS = (nameInp.value || '').trim() || displayName();
    if(target === 'dm'){
      if(!dmPartner) return;
      var rS = await sb.from('social_dms').insert({ sender: me.id, recipient: dmPartner, sender_name: nmS, body: '🎞️ Sticker RAYDIG', media_url: url, media_type: 'image', is_adult: false });
      if(rS.error){ var wS = document.getElementById('dmWarn'); if(wS) wS.textContent = '😅 ' + rS.error.message; return; }
      notifyUser(dmPartner, 'mensaje', null, '🎞️ Te envió un sticker');
      loadDM();
    } else {
      var rS2 = await sb.from('sala_messages').insert({ room: currentRoom, sender: me.id, sender_name: nmS, country: document.getElementById('rsCountry').value || '', color: myColor, body: '🎞️ Sticker RAYDIG', media_url: url, media_type: 'image' });
      if(rS2.error){ var wS2 = document.getElementById('chatWarn'); if(wS2) wS2.textContent = '😅 ' + rS2.error.message; return; }
      loadChat();
    }
  }
  function buildGifBar(barId, target){
    var bar = document.getElementById(barId);
    if(!bar || bar.dataset.ready) return;
    bar.dataset.ready = '1';
    bar.innerHTML = RAYDIG_STICKERS.map(function(st){ return '<button type="button" data-sticker="' + st[0] + '" title="' + st[1] + '" aria-label="Enviar sticker ' + st[1] + '"><img src="' + st[0] + '" alt="' + st[1] + '" loading="lazy"></button>'; }).join('');
    bar.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-sticker]') : null;
      if(!b) return;
      bar.hidden = true;
      sendSticker(b.dataset.sticker, target);
    });
  }
  buildGifBar('dmGifBar', 'dm');
  buildGifBar('chatGifBar', 'chat');
  var dmGifBtnEl = document.getElementById('dmGifBtn');
  if(dmGifBtnEl) dmGifBtnEl.addEventListener('click', function(){ var gb = document.getElementById('dmGifBar'); if(gb) gb.hidden = !gb.hidden; var eb2 = document.getElementById('dmEmojiBar'); if(eb2) eb2.hidden = true; var as3 = document.getElementById('dmAttachSheet'); if(as3) as3.hidden = true; });
  var chatGifBtnEl = document.getElementById('chatGifBtn');
  if(chatGifBtnEl) chatGifBtnEl.addEventListener('click', function(){ var gb2 = document.getElementById('chatGifBar'); if(gb2) gb2.hidden = !gb2.hidden; var eb3 = document.getElementById('chatEmojiBar'); if(eb3) eb3.hidden = true; });

  var dmEmojiBtn2 = document.getElementById('dmEmojiBtn');
  if(dmEmojiBtn2) dmEmojiBtn2.addEventListener('click', function(){ var bb = document.getElementById('dmEmojiBar'); if(bb) bb.hidden = !bb.hidden; var as2 = document.getElementById('dmAttachSheet'); if(as2) as2.hidden = true; });
  var chatEmojiBtnEl = document.getElementById('chatEmojiBtn');
  if(chatEmojiBtnEl) chatEmojiBtnEl.addEventListener('click', function(){ var bb = document.getElementById('chatEmojiBar'); if(bb) bb.hidden = !bb.hidden; });
  var chatInputEl = document.getElementById('chatInput');
  if(chatInputEl) chatInputEl.addEventListener('input', function(){
    var hasTxt2 = !!(this.value || '').trim();
    var sb3 = document.getElementById('chatSend'); if(sb3) sb3.style.display = hasTxt2 ? '' : 'none';
    var mb3 = document.getElementById('chatMicBtn'); if(mb3) mb3.style.display = hasTxt2 ? 'none' : '';
  });
  var chatVideoBtnEl = document.getElementById('chatVideoBtn');
  if(chatVideoBtnEl) chatVideoBtnEl.addEventListener('click', function(){ var f3 = document.getElementById('chatMediaFile'); if(f3) f3.click(); var wV3 = document.getElementById('chatWarn'); if(wV3) wV3.textContent = '🎥 Toca un video o foto para la sala.'; });
  var chatCallBtnEl = document.getElementById('chatCallBtn');
  if(chatCallBtnEl) chatCallBtnEl.addEventListener('click', function(){ var wC3 = document.getElementById('chatWarn'); if(wC3) wC3.textContent = '📞 Mantén presionado 🎙️ y háblale a toda la sala.'; dmStartRec('chat'); });
  var chatMenuBtnEl = document.getElementById('chatMenuBtn');
  if(chatMenuBtnEl) chatMenuBtnEl.addEventListener('click', function(){ var m3 = document.getElementById('chatMenu'); if(m3) m3.hidden = !m3.hidden; });
  var chatSearchBtnEl = document.getElementById('chatSearchBtn');
  if(chatSearchBtnEl) chatSearchBtnEl.addEventListener('click', function(){ var b3 = document.getElementById('chatSearchBar'); if(b3){ b3.hidden = false; var si3 = document.getElementById('chatSearchInput'); if(si3) si3.focus(); } });
  var chatMenuEl = document.getElementById('chatMenu');
  if(chatMenuEl) chatMenuEl.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-chatmenu]') : null;
    if(!b) return;
    var act = b.dataset.chatmenu;
    chatMenuEl.hidden = true;
    if(act === 'info'){ var rn = document.getElementById('roomNote'); if(rn) rn.scrollIntoView({ behavior: 'smooth', block: 'center' }); xpToast('ℹ️ Sala única 24/7 para todo el mundo 🌍 Sin discriminación, con respeto 💖'); }
    else if(act === 'search'){ var bb3 = document.getElementById('chatSearchBar'); if(bb3){ bb3.hidden = false; var si4 = document.getElementById('chatSearchInput'); if(si4) si4.focus(); } }
    else if(act === 'invite'){ window.open('https://wa.me/?text=' + encodeURIComponent('💖 ¡Te invito a RAYDIG Social! "Todos somos desconocidos, hasta que nace una bonita amistad" ✨ Entra aquí: ' + location.href.split('#')[0]), '_blank'); }
    else if(act === 'theme'){ var sc4 = document.getElementById('settingsCard'); if(sc4) sc4.scrollIntoView({ behavior: 'smooth', block: 'center' }); xpToast('🎨 Elige el color de tu sala en ⚙️ Configuración'); }
  });
  var chatSearchCloseEl = document.getElementById('chatSearchClose');
  if(chatSearchCloseEl) chatSearchCloseEl.addEventListener('click', function(){
    var b4 = document.getElementById('chatSearchBar'); if(b4) b4.hidden = true;
    document.querySelectorAll('.chat-msg.dm-match').forEach(function(x){ x.classList.remove('dm-match'); });
    var sc5 = document.getElementById('chatSearchCount'); if(sc5) sc5.textContent = '';
    var si5 = document.getElementById('chatSearchInput'); if(si5) si5.value = '';
  });
  var chatSearchInputEl = document.getElementById('chatSearchInput');
  if(chatSearchInputEl) chatSearchInputEl.addEventListener('input', function(){
    var q = algoNormText(this.value.trim());
    var hits = [];
    document.querySelectorAll('#chatMsgs .chat-msg').forEach(function(bub){
      bub.classList.remove('dm-match');
      if(q && algoNormText(bub.textContent).indexOf(q) >= 0) hits.push(bub);
    });
    hits.forEach(function(bub){ bub.classList.add('dm-match'); });
    var sc6 = document.getElementById('chatSearchCount'); if(sc6) sc6.textContent = q ? hits.length + ' encontrado(s)' : '';
    if(hits.length) hits[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  var profileSheetCloseEl = document.getElementById('profileSheetClose');
  if(profileSheetCloseEl) profileSheetCloseEl.addEventListener('click', closeProfileSheet);
  var profileSheetEl = document.getElementById('profileSheet');
  if(profileSheetEl) profileSheetEl.addEventListener('click', function(e){ if(e.target === profileSheetEl) closeProfileSheet(); });
  var profileSheetMsgEl = document.getElementById('profileSheetMsg');
  if(profileSheetMsgEl) profileSheetMsgEl.addEventListener('click', function(){ var pp2 = profileSheetPartner; var pn2 = profileSheetName; closeProfileSheet(); if(pp2) openDM(pp2, pn2); });
  document.getElementById('dmOverlay').addEventListener('click', function(e){
    if(e.target === this){ this.classList.remove('show'); dmPartner = null; }
  });
  document.getElementById('dmAttachBtn').addEventListener('click', function(){
    var sh = document.getElementById('dmAttachSheet'); if(sh) sh.hidden = !sh.hidden;
    var eb = document.getElementById('dmEmojiBar'); if(eb) eb.hidden = true;
  });
  document.getElementById('dmMediaFile').addEventListener('change', async function(){
    var f = this.files && this.files[0];
    this.value = '';
    var warn = document.getElementById('dmWarn');
    if(warn) warn.textContent = '';
    if(!f || !sb || !me || !dmPartner){ if(warn) warn.textContent = '💬 Primero abre un mensaje privado con un amigo.'; return; }
    var isVid = f.type.indexOf('video/') === 0;
    var isImg = f.type.indexOf('image/') === 0;
    if(!isImg && !isVid){ if(warn) warn.textContent = '📸 Elige una foto o un video válido.'; return; }
    if(f.size > 25 * 1024 * 1024){ if(warn) warn.textContent = '📹 Tu archivo supera 25 MB.'; return; }
    var adultChkDm = document.getElementById('dmAdult');
    var dmIsAdult = !!(adultChkDm && adultChkDm.checked);
    if(dmIsAdult && !adultOk()){ if(warn) warn.textContent = '🔞 Para contenido adulto confirma tu mayoría de edad en ⚙️ Configuración.'; return; }
    if(dmIsAdult){
      var respOkDm = await confirmAdultResponsibility();
      if(!respOkDm){ if(warn) warn.textContent = '⚠️ Envío cancelado: falta tu aceptación de responsabilidad.'; return; }
    }
    if(warn) warn.textContent = '⏳ Subiendo en privado…';
    var ext = (String(f.name).split('.').pop() || (isVid ? 'mp4' : 'jpg')).toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var dpath = me.id + '/dm-' + Date.now() + '.' + ext;
    var up = await sb.storage.from('social-media').upload(dpath, f, { contentType: f.type || undefined, upsert: false });
    if(up.error){ if(warn) warn.textContent = '😅 No se pudo subir: ' + up.error.message; return; }
    var pub = sb.storage.from('social-media').getPublicUrl(dpath).data.publicUrl;
    var capInp = document.getElementById('dmInput');
    var cap = ((capInp && capInp.value) || '').trim() || ('📸 ' + (isVid ? 'Video' : 'Foto') + ' compartido en privado 💖');
    if(!modCheckSend(warn, cap, true)) return;
    var nm3 = (nameInp.value || '').trim() || displayName();
    var res3 = await sb.from('social_dms').insert({
      sender: me.id, recipient: dmPartner, sender_name: nm3, body: cap,
      media_url: pub, media_type: isVid ? 'video' : 'image', is_adult: dmIsAdult
    });
    if(res3.error){ if(warn) warn.textContent = '😅 No se pudo enviar: ' + res3.error.message; return; }
    if(capInp) capInp.value = '';
    if(adultChkDm) adultChkDm.checked = false;
    if(warn) warn.textContent = '';
    xpAdd(5, true);
    loadDM();
  });
  document.getElementById('dmSend').addEventListener('click', function(){ sendDM(); });
  function bindHoldToTalk(btnId, target){
    var btnEl = document.getElementById(btnId);
    if(!btnEl) return;
    var holdStart = 0; var holdActive = false; var startX = 0; var slideCancel = false;
    function release(ev){
      if(!holdActive) return;
      holdActive = false;
      if(!dmRecorder || dmRecorder.state === 'inactive') return;
      var cancelHit = ev && ev.target && ev.target.closest ? ev.target.closest('#dmRecCancel, #chatRecCancel') : null;
      if(cancelHit || slideCancel){ dmStopRec(true); return; }
      var held = Date.now() - holdStart;
      if(held >= 700){ dmStopRec(false); }
      else{
        dmStopRec(true);
        var wEl = document.getElementById(target === 'chat' ? 'chatWarn' : 'dmWarn');
        if(wEl) wEl.textContent = '🎙️ Mantén presionado el micrófono para hablar; al soltar, se envía solo (como Instagram).';
      }
    }
    btnEl.addEventListener('pointerdown', function(e){
      if(e.button !== undefined && e.button > 0) return;
      e.preventDefault();
      holdStart = Date.now(); holdActive = true; startX = e.clientX || 0; slideCancel = false;
      if(!dmRecorder || dmRecorder.state === 'inactive') dmStartRec(target);
    });
    btnEl.addEventListener('pointerup', function(e){ release(e); });
    btnEl.addEventListener('pointercancel', function(e){ release(e); });
    window.addEventListener('pointermove', function(e){
      if(!holdActive || !dmRecorder || dmRecorder.state === 'inactive') return;
      var dx = startX - (e.clientX || 0);
      var nowSlide = dx > 70;
      if(nowSlide !== slideCancel){
        slideCancel = nowSlide;
        var wEl2 = document.getElementById(target === 'chat' ? 'chatWarn' : 'dmWarn');
        if(wEl2) wEl2.textContent = slideCancel ? '↖️ Suelta para cancelar la nota de voz' : '';
      }
    });
    window.addEventListener('pointerup', function(e){ if(e.target !== btnEl) release(e); });
  }
  bindHoldToTalk('dmMicBtn', 'dm');
  bindHoldToTalk('chatMicBtn', 'chat');
  var chatRecCancelEl = document.getElementById('chatRecCancel');
  if(chatRecCancelEl) chatRecCancelEl.addEventListener('click', function(){ dmStopRec(true); });
  var chatRecSendEl = document.getElementById('chatRecSend');
  if(chatRecSendEl) chatRecSendEl.addEventListener('click', function(){ dmStopRec(false); });
  var dmRecCancelEl = document.getElementById('dmRecCancel');
  if(dmRecCancelEl) dmRecCancelEl.addEventListener('click', function(){ dmStopRec(true); });
  var dmRecSendEl = document.getElementById('dmRecSend');
  if(dmRecSendEl) dmRecSendEl.addEventListener('click', function(){ dmStopRec(false); });
  document.getElementById('dmInput').addEventListener('input', function(){
    if(!dmPartner) return;
    var nowTs = Date.now();
    if(!dmTypingSendTimer || (nowTs - dmTypingSendTimer) > 1500){ dmTypingSendTimer = nowTs; dmBroadcastTyping(true); }
    if(dmTypingStopTimer) clearTimeout(dmTypingStopTimer);
    dmTypingStopTimer = setTimeout(function(){ dmBroadcastTyping(false); }, 2200);
    var sendB = document.getElementById('dmSend'); var micB = document.getElementById('dmMicBtn');
    var hasTxt = !!(this.value || '').trim();
    if(sendB) sendB.style.display = hasTxt ? '' : 'none';
    if(micB) micB.style.display = hasTxt ? 'none' : '';
  });
  var rsPeopleBox = document.getElementById('rsPeople');
  if(rsPeopleBox) rsPeopleBox.addEventListener('click', function(e){
    var row = e.target.closest ? e.target.closest('[data-personrow]') : null;
    if(!row) return;
    if(e.target.closest('.disc')){
      var pid2 = row.dataset.personrow;
      var nm3 = 'Amigo';
      var foundD = (lastPeopleList || []).find(function(p){ return p.id === pid2; });
      if(foundD) nm3 = foundD.visibility === 'privado' ? 'Persona privada' : (foundD.display_name || 'Amigo');
      openProfileSheet(pid2, nm3);
      return;
    }
    if(e.target.closest('button, a')) return;
    var pid = row.dataset.personrow;
    var nm2 = 'Amigo';
    var foundP = (lastPeopleList || []).find(function(p){ return p.id === pid; });
    if(foundP) nm2 = foundP.visibility === 'privado' ? 'Persona privada' : (foundP.display_name || 'Amigo');
    openDM(pid, nm2);
  });
  var onlineNowBox = document.getElementById('onlineNow');
  if(onlineNowBox) onlineNowBox.addEventListener('click', function(e){
    var chip = e.target.closest ? e.target.closest('[data-onlineuser]') : null;
    if(!chip || !chip.dataset.onlineuser) return;
    openDM(chip.dataset.onlineuser, chip.dataset.onlinename || 'Amigo');
  });
  document.getElementById('dmCameraInput').addEventListener('change', async function(){
    var f = this.files && this.files[0];
    this.value = '';
    var warn = document.getElementById('dmWarn');
    if(warn) warn.textContent = '';
    if(!f || !sb || !me || !dmPartner){ if(warn) warn.textContent = '💬 Primero abre un mensaje privado con un amigo.'; return; }
    if(f.size > 25 * 1024 * 1024){ if(warn) warn.textContent = '📷 La foto supera 25 MB.'; return; }
    var adultChkC = document.getElementById('dmAdult');
    var dmIsAdultC = !!(adultChkC && adultChkC.checked);
    if(dmIsAdultC && !adultOk()){ if(warn) warn.textContent = '🔞 Para contenido adulto confirma tu mayoría de edad en ⚙️ Configuración.'; return; }
    if(dmIsAdultC){ var respOkC = await confirmAdultResponsibility(); if(!respOkC){ if(warn) warn.textContent = '⚠️ Envío cancelado: falta tu aceptación de responsabilidad.'; return; } }
    if(warn) warn.textContent = '📷 Enviando tu foto…';
    var extC = (String(f.name).split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    var cpathC = me.id + '/dm-' + Date.now() + '.' + extC;
    var upC = await sb.storage.from('social-media').upload(cpathC, f, { contentType: f.type || 'image/jpeg', upsert: false });
    if(upC.error){ if(warn) warn.textContent = '😅 No se pudo enviar la foto: ' + upC.error.message; return; }
    var pubC = sb.storage.from('social-media').getPublicUrl(cpathC).data.publicUrl;
    var nmC = (nameInp.value || '').trim() || displayName();
    var resC2 = await sb.from('social_dms').insert({ sender: me.id, recipient: dmPartner, sender_name: nmC, body: '📷 Foto compartida en privado 💖', media_url: pubC, media_type: 'image', is_adult: dmIsAdultC });
    if(resC2.error){ if(warn) warn.textContent = '😅 No se pudo enviar: ' + resC2.error.message; return; }
    if(adultChkC) adultChkC.checked = false;
    if(warn) warn.textContent = '';
    xpAdd(5, true);
    loadDM();
  });
  document.getElementById('dmInput').addEventListener('keydown', function(e){ if(e.key === 'Enter') sendDM(); });
  /* ===== Fondo vivo: mes del ano + clima de tu pais 🌦️ ( Navidad -> Ano Nuevo -> y todo el ano) ===== */
  (function seasonal(){
    var now = new Date();
    var mes = now.getMonth() + 1;
    var dia = now.getDate();
    document.body.classList.add('mes-' + mes);
    var esAnoNuevo = (mes === 12 && dia === 31) || (mes === 1 && dia === 1);
    if(mes === 12) document.body.classList.add('navidad');
    if(esAnoNuevo) document.body.classList.add('ano-nuevo');
    /* Frase de temporada al frente del aviso inteligente */
    var FRASE_MES = {
      1: '🎆 **Enero en RAYDIG**: año nuevo, vida nueva, amigos nuevos ✨',
      2: '💖 **Febrero enamora**: aquí el amor y la amistad se celebran todos los días 💘',
      3: '🍂 **Marzo cambia el aire**: temporada nueva, historias nuevas, sala abierta 🌍',
      4: '🍁 **Abril otoñal**: hojas que caen, amigos que llegan 🍂💖',
      5: '🌼 **Mayo florece**: tu video y tu saludo pueden ser la sorpresa del día 🎬',
      6: '🫧 **Junio en burbujas**: ligero, fresco y lleno de gente linda 💬',
      7: '⭐ **Julio de estrellas**: nuestras noches se llenan de personas reales ✨',
      8: '☀️ **Agosto con sol**: energía nueva para conversar, jugar y crear 🎮',
      9: '🌺 **Septiembre florece** (y en Chile ¡se celebra! 🇨🇱): ven a la fiesta de la sala 🎉',
      10: '🍁 **Octubre dorado**: colores de fiesta y amigos del mundo entero 🌍',
      11: '🎄 **Noviembre se acerca a Navidad**: ya se siente el espíritu en RAYDIG ❄️',
      12: '🎄 **Diciembre en RAYDIG**: nieve, villancicos y amigos nuevos cada día 🎅❄️'
    };
    if(typeof SMART_PHRASES !== 'undefined' && FRASE_MES[mes]) SMART_PHRASES.unshift(FRASE_MES[mes]);
    if(esAnoNuevo && typeof SMART_PHRASES !== 'undefined') SMART_PHRASES.unshift('🥂 **¡FELIZ AÑO NUEVO!** Que este año te encuentre conversando y brillando en RAYDIG 🎆✨');
    /* Clima del pais elegido: el fondo respira con tu cielo 🌦️ */
    var CAPITALES = {
      CL: [-33.4489, -70.6693, 'America/Santiago'], VE: [10.4806, -66.9036, 'America/Caracas'],
      AR: [-34.6037, -58.3816, 'America/Argentina/Buenos_Aires'], MX: [19.4326, -99.1332, 'America/Mexico_City'],
      CO: [4.7109, -74.0721, 'America/Bogota'], PE: [-12.0464, -77.0428, 'America/Lima'],
      ES: [40.4168, -3.7038, 'Europe/Madrid'], US: [40.7128, -74.006, 'America/New_York']
    };
    function applyWeather(cc){
      var cap = CAPITALES[cc] || CAPITALES.CL;
      fetch('https://api.open-meteo.com/v1/forecast?latitude=' + cap[0] + '&longitude=' + cap[1] + '&current=weather_code&timezone=' + encodeURIComponent(cap[2]))
        .then(function(r){ return r.ok ? r.json() : null; })
        .then(function(j){
          if(!j || !j.current) return;
          var c = j.current.weather_code;
          var cls = 'wx-nublado';
          if(c >= 71 && c <= 77 || c === 85 || c === 86) cls = 'wx-nieve';
          else if((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95) cls = 'wx-lluvia';
          else if(c <= 1) cls = 'wx-soleado';
          document.body.classList.remove('wx-soleado', 'wx-lluvia', 'wx-nublado', 'wx-nieve');
          document.body.classList.add(cls);
        })
        .catch(function(){});
    }
    var countrySel = document.getElementById('rsCountry');
    var savedCc = '';
    try{ savedCc = localStorage.getItem('raydig_social_country') || ''; }catch(e){}
    applyWeather(countrySel && countrySel.value ? countrySel.value : (savedCc || 'CL'));
    if(countrySel) countrySel.addEventListener('change', function(){ applyWeather(countrySel.value || 'CL'); });
    /* Pantalla genial del mes: fecha y ano, sin movimiento molesto */
    var scr = document.getElementById('seasonScreen');
    if(scr){
      var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
      var KICKERS = { 1:'🎆 Año Nuevo', 2:'💖 Amor y amistad', 3:'🍂 Cambio de estación', 4:'🍁 Otoño', 5:'🌼 Primavera', 6:'🫧 Mitad de año', 7:'⭐ Noches de estrella', 8:'☀️ Energía pura', 9:'🌺 Primavera · ¡Fiestas en Chile! 🇨🇱', 10:'🍁 Dorado de octubre', 11:'🎄 Casi Navidad', 12:'🎄 Navidad' };
      var SUBS = { 1:'Que este año te encuentre conversando y brillando aqui ✨', 2:'El amor y la amistad se celebran todos los dias 💘', 3:'Temporada nueva, historias nuevas, sala abierta 🌍', 4:'Hojas que caen, amigos que llegan 🍂💖', 5:'Tu video y tu saludo pueden ser la sorpresa del dia 🎬', 6:'Ligero, fresco y lleno de gente linda 💬', 7:'Nuestras noches se llenan de personas reales ✨', 8:'Energia nueva para conversar, jugar y crear 🎮', 9:'A celebrar con respeto, como en casa 🎉', 10:'Colores de fiesta y amigos del mundo entero 🌍', 11:'Ya se siente el espiritu navideno en RAYDIG ❄️', 12:'Luces, sala en vivo y amigos nuevos cada dia ❄️💖' };
      var elM = document.getElementById('seasonMonth'), elD = document.getElementById('seasonDate'), elK = document.getElementById('seasonKicker'), elS = document.getElementById('seasonSub');
      if(elM) elM.textContent = MESES[mes - 1] + ' ' + now.getFullYear();
      if(elD){
        try{ elD.textContent = new Intl.DateTimeFormat('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now); }
        catch(e){ elD.textContent = dia + ' de ' + MESES[mes - 1].toLowerCase() + ' de ' + now.getFullYear(); }
      }
      if(elK) elK.textContent = esAnoNuevo ? '🥂 Año Nuevo' : (KICKERS[mes] || '');
      if(elS) elS.textContent = esAnoNuevo ? '¡Feliz Año Nuevo! Que la sala se llene de historias nuevas 🎆✨' : (SUBS[mes] || '');
    }
  })();
  init().catch(function(e){
    document.getElementById('rsFeed').innerHTML = '<div class="empty">😅 No se pudo conectar con la red social. Revisa tu conexión e inténtalo de nuevo.</div>';
  });
})();

