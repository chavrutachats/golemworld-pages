new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})
{
const FORM_URL=''; // shortcut: sem formulário, o botão abre um e-mail; trocar pelo link do Google Forms quando existir
const CONTATO='chavrutachats@gmail.com';
const VIDEOS=[["DorI-J9aoiM", "Peixe e Leite Sefaradita! (Versão melhorada) Dag V'Chalav", "2026-08-23"], ["u7td9aFTZY8", "Alhamdulillah! O Alcorão é Sionista!", "2026-01-07"], ["U_jkEX_kr30", "Kashrut e Etiqueta Francesa! Quanto judaico é o Jantar secular?", "2026-01-05"], ["P9qcxwm0LUo", "Estrela de David: Um Símbolo ou uma Imposição?", "2025-11-30"], ["GDH5EnGXgmY", "O Livro Perdido - Sifrei Zuta", "2025-11-21"], ["_g_QTPDjRIw", "Os Quatro Cantos do Mundo - A Terra é Plana?", "2025-11-19"], ["PJNjAerhl-E", "Inquisição: O Sangue Impuro do Judeu em Portugal!", "2025-11-17"], ["8D4OOCQ2d48", "A MENTIRA que o Mar Vermelho foi Dividido!", "2025-11-13"], ["n1uFxSh5sCs", "Humor e Ironia na Tradição Judaica.", "2025-11-12"], ["_G_6eH936es", "Romã e Suas 613 Sementes!", "2025-11-10"], ["LjSrrgWXCo8", "O que Significa Guardar e Santificar o Shabat", "2025-11-03"], ["XQHhHk-My10", "Bnei Noach e Candidato à Conversão! Você Sabe Quem você é?", "2025-11-02"], ["4YYGqsiKt3g", "Pidyon Shvuyim - Pacto, Cálculo e Reféns em Israel.", "2025-10-31"], ["euDk8P7GlNI", "Seder de Pessach: Quem Pode Participar?", "2025-10-30"], ["JJbDS4URUTc", "Rituais Judaicos - Pessach, Yom Kipur e Expiação.", "2025-10-28"], ["-71c-yxXg4A", "Santificação e Significado da Lua Nova! Chodesh Tov.", "2025-10-23"], ["oXGOZl22BWU", "Ensino Público da Torá por Mulheres Sefaraditas!", "2025-10-21"], ["NFM0l1NT1Uo", "Dag V'Chalav - Proibição Sefaradita de Peixe e Leite", "2025-10-20"], ["Tg_2lSZQohs", "Abraão, Anjos e Hospitalidade - Gênesis 18", "2025-10-10"], ["3Ro23LpbhAw", "Halachá - Fumar é uma Proibição", "2025-10-05"], ["G_xYkXJJOqA", "Shabat Te(shuvá) por Chavruta Chats!", "2025-09-26"], ["feiBwMdfoC0", "Segredos de Rosh Hashaná e o Poder do Shofar!", "2025-09-22"], ["hlEC46oW7ac", "Conversão no Judaísmo: A História de Rute e Suas Leis!", "2025-09-13"], ["H3y0Vhm4XLU", "Minian ou Ki Tetsê - Qual a Urgência Ética? Uma Chavruta Analítica!", "2025-09-05"], ["9P6PDPy3l8U", "Shofetim - Justiça, Liderança e Responsabilidade na Sociedade!", "2025-08-29"], ["quefAMOP4qA", "Súplicas de Perdão e os Treze Atributos Divinos!", "2025-08-26"], ["1NEmNOqYRF8", "O que Acontece quando Você Entende o Verdadeiro Significado das Ofertas?", "2025-08-25"], ["jY1mdBlD7kE", "Direitos e Status de Não-Judeus na Torá! O Talmud Fala Mal de Não Judeus?", "2025-08-19"], ["Y_V3k1xSXzQ", "Leis Alimentares Kashrut e Pureza!", "2025-08-15"], ["Skh3Yzfp5_g", "Quais São as Lições Mais IMPORTANTES de Parashat Êkev para o Sucesso?", "2025-08-15"], ["sVKtwPJFKHo", "A Resposta Judaica ao Proselitismo Cristão!", "2025-08-12"], ["B-1qGWSXR4M", "A Ketubá - Contrato de Casamento Judaico!", "2025-08-10"], ["9geJzoUysag", "Vaet'chanan e Tisha B'Av - Fé, Ruína e Reconstrução", "2025-08-08"], ["V5o_zJxR7QE", "Orgulho vs Humildade Qual é o Melhor para o Seu Crescimento?", "2025-07-31"], ["tmzz6jlKlDs", "Tentei defender o Justiça Social por um mês aqui está o que aconteceu!", "2025-07-23"], ["JRPFfVV3kDE", "Qualidades da Alma e do Corpo! Você Sabe Como Hashem Te Fez?", "2025-07-20"], ["CuMmpeyMTS0", "Por que a Fé e o Propósito São FUNDAMENTAIS para Superar Obstáculos? Parashat Balac!", "2025-07-10"], ["pTTiXPaoido", "As Campanhas e o Legado de Herodes!", "2025-07-08"], ["BNtS1n1DZYo", "Parashat Chucat - Enigma da Vaca Vermelha e Fé Cósmica!", "2025-06-30"], ["gQneIiLB-m8", "O Que Acontece Quando Você Reza Berakhot Todos os Dias Durante um Ano?", "2025-06-26"], ["dVnaBJoswDM", "O Tesouro Perdido do Midrash Zutá!", "2025-06-16"], ["yAj9N3qBGrc", "Luzes e Sombras - A Jornada de Fé e Coragem!", "2025-06-15"], ["P83iwJXMGFY", "Pureza Matinal e Rituais Pessoais!", "2025-06-11"], ["MmVlG79rsEI", "Preces Matinais no Shulchan Aruch Por Chavruta Chats", "2025-06-09"], ["DQ4KG63JtyM", "Desvendando o Mikveh - As Complexas Leis Judaicas de Pureza Ritual", "2025-05-29"], ["op1yktbbvPg", "Seder Olam Rabbah por Chavruta Chats", "2025-05-07"], ["L3zFUSAIRMg", "Sefer Yetzirah por Chavruta Chats!", "2025-05-05"], ["rVCKKzE8yow", "RAMBAM - HILCHOT DEOT Capítulo 1 Halachá 1 a 8", "2025-05-04"], ["Q9YuwFIL-MM", "O Censo no Deserto e a Escolha Divina!", "2025-05-02"], ["pyYp-mVtZOc", "A verdade chocante sobre o cristianismo e paganismo ninguém diz!", "2025-04-30"]];
const NEGOCIOS = [
 ['MIKI','Restaurante','Santa Cecília, São Paulo','Cozinha kasher internacional, segundo o BaresSP'],
 ['AK Delicatessen','Restaurante','Higienópolis, São Paulo','Na lista de restaurantes judaicos do BaresSP'],
 ['Beit Café','Café','Bom Retiro, São Paulo','Na lista de restaurantes judaicos do BaresSP'],
 ['Lox Deli','Restaurante','Jardins, São Paulo','Na lista de restaurantes judaicos do BaresSP'],
 ['Shakshuka','Restaurante','Perdizes, São Paulo','Na lista de restaurantes judaicos do BaresSP'],
 ['Sová','Restaurante','Jardim Paulista, São Paulo','Na lista de restaurantes judaicos do BaresSP'],
 ['Deli 325','Restaurante','Perdizes, São Paulo','Na lista de restaurantes judaicos do BaresSP'],
 ['Davar Artigos Judaicos','Judaica','Loja online, entrega no Brasil','Loja de artigos judaicos com produtos kasher, segundo o próprio canal']];
const CANAIS = [
 ['Desempacotando','YouTube','https://www.youtube.com/@unpacked_pt','Vídeos curtos sobre Israel e o judaísmo, da Unpacked.'],
 ['TV Judaica','YouTube','https://www.youtube.com/@tvjudaica','Programação judaica brasileira em streaming.'],
 ['Aryeh Weinstein em Português','YouTube','https://www.youtube.com/@rabbiweinsteinreacts_pt','Rabino comenta judaísmo, Israel e atualidades.'],
 ['Chavruta Chats','YouTube','https://www.youtube.com/@chavrutachats','Torá, halachá e história judaica em português.']];
const RECEITAS = [
 ['Chalá de Shabat','Pão trançado para a mesa de sexta-feira.',['1 kg de farinha de trigo','10 g de fermento biológico seco','2 ovos e 1 gema para pincelar','150 ml de óleo','120 g de açúcar','2 colheres de chá de sal','450 ml de água morna'],['Misture fermento, açúcar e água e espere espumar.','Junte ovos, óleo, sal e a farinha aos poucos, sove por 10 minutos.','Deixe crescer coberta por 1h30.','Separe um pedaço pequeno para a mitsvá de chalá, se quiser fazer a separação.','Divida, trance, deixe crescer mais 40 minutos, pincele a gema.','Asse a 180 °C por 30 a 35 minutos, até dourar.']],
 ['Latkes','Panquecas de batata, clássicas de Chanucá.',['1 kg de batata','1 cebola','2 ovos','4 colheres de sopa de farinha ou matzá moída','Sal e pimenta','Óleo para fritar'],['Rale batata e cebola e esprema bem o líquido num pano.','Misture ovos, farinha, sal e pimenta.','Frite colheradas achatadas em óleo quente, 3 minutos de cada lado.','Escorra no papel e sirva com creme azedo ou compota de maçã.']],
 ['Sopa de kneidlach','Caldo de galinha com bolinhas de matzá.',['1 xícara de farinha de matzá','4 ovos','4 colheres de sopa de óleo ou gordura de galinha','4 colheres de sopa de caldo ou água','Sal','2 litros de caldo de galinha'],['Bata ovos, óleo, caldo e sal, junte a farinha de matzá.','Leve à geladeira por 30 minutos.','Com as mãos molhadas, faça bolinhas do tamanho de uma noz.','Cozinhe em água fervente com tampa por 30 minutos e sirva no caldo quente.']]];


const SP='America/Sao_Paulo',MAN='America/Manaus';
const CIDADES=[['São Paulo',-23.5505,-46.6333,SP],['Rio de Janeiro',-22.9068,-43.1729,SP],['Porto Alegre',-30.0346,-51.2177,SP],['Curitiba',-25.4284,-49.2733,SP],['Belo Horizonte',-19.9167,-43.9345,SP],['Brasília',-15.7939,-47.8828,SP],['Salvador',-12.9777,-38.5016,'America/Bahia'],['Recife',-8.0476,-34.877,'America/Recife'],['Fortaleza',-3.7319,-38.5267,'America/Fortaleza'],['Belém',-1.4558,-48.4902,'America/Belem'],['Manaus',-3.119,-60.0217,MAN],['Florianópolis',-27.5954,-48.548,SP],['Goiânia',-16.6869,-49.2648,SP],['Vitória',-20.3155,-40.3128,SP],['Natal',-5.7945,-35.211,'America/Fortaleza'],['João Pessoa',-7.1195,-34.845,'America/Fortaleza'],['Maceió',-9.6658,-35.735,'America/Maceio'],['Aracaju',-10.9472,-37.0731,'America/Maceio'],['Teresina',-5.0892,-42.8019,'America/Fortaleza'],['São Luís',-2.5307,-44.3068,'America/Fortaleza'],['Cuiabá',-15.601,-56.0974,'America/Cuiaba'],['Campo Grande',-20.4697,-54.6201,'America/Campo_Grande'],['Porto Velho',-8.7612,-63.9004,'America/Porto_Velho'],['Rio Branco',-9.9754,-67.8249,'America/Rio_Branco'],['Boa Vista',2.8235,-60.6758,'America/Boa_Vista'],['Macapá',.0349,-51.0694,'America/Belem'],['Palmas',-10.1844,-48.3336,'America/Araguaina'],['Campinas',-22.9099,-47.0626,SP],['Santos',-23.9608,-46.3336,SP],['Guarujá',-23.9931,-46.2564,SP],['São José dos Campos',-23.1896,-45.8841,SP],['Ribeirão Preto',-21.1704,-47.8103,SP],['Sorocaba',-23.5015,-47.4526,SP],['Niterói',-22.8832,-43.1034,SP],['Petrópolis',-22.5112,-43.1779,SP],['Juiz de Fora',-21.7642,-43.3496,SP],['Londrina',-23.3045,-51.1696,SP],['Joinville',-26.3045,-48.8487,SP],['Blumenau',-26.9194,-49.0661,SP],['Pelotas',-31.7654,-52.3376,SP],['Caxias do Sul',-29.1678,-51.1794,SP],['Uberlândia',-18.9186,-48.2772,SP]];
const UF_TZ={AC:'America/Rio_Branco',AM:MAN,RR:'America/Boa_Vista',RO:'America/Porto_Velho',MT:'America/Cuiaba',MS:'America/Campo_Grande'};
const MESES={Nisan:'Nissan',Iyyar:'Iyar',"Sh'vat":'Shvat'};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sem=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim();
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};

let lugar=le('cc-lugar')||{nome:'São Paulo',lat:-23.5505,lon:-46.6333,tz:SP};
$('min').value=le('cc-min')||18;
$('cidades').innerHTML=CIDADES.map(c=>`<option value="${c[0]}">`).join('');

const hora=d=>d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:lugar.tz});
const dia=(d,o={weekday:'long',day:'numeric',month:'long'})=>d.toLocaleDateString('pt-BR',{...o,timeZone:lugar.tz});
const nome=e=>e.render('en').replace('Parashat','Parashá').replace(/^Rosh Chodesh/,'Rosh Chódesh').replace("Asara B'Tevet",'Jejum de 10 de Tevet').replace('Erev ','Véspera de ');
function falta(ms){const h=Math.floor(ms/36e5),d=Math.floor(h/24);return d?`daqui a ${d} ${d>1?'dias':'dia'} e ${h%24} h`:h?`daqui a ${h} h e ${Math.floor(ms/6e4)%60} min`:`daqui a ${Math.max(1,Math.floor(ms/6e4))} min`}

function cal(){
 if(!window.hebcal){$('quando').textContent='O calendário não carregou. Confira a conexão e recarregue a página.';return}
 const {HebrewCalendar,Location,HDate,Zmanim,flags:F}=hebcal;
 const loc=new Location(lugar.lat,lugar.lon,false,lugar.tz,lugar.nome,'BR');
 const now=new Date();
 const [y,m,d]=now.toLocaleDateString('en-CA',{timeZone:lugar.tz}).split('-').map(Number);
 const hoje=new Date(y,m-1,d);
 const z=new Zmanim(loc,hoje,false),pds=z.sunset(),nascer=z.sunrise();
 const noite=now>pds; // depois do pôr do sol já é o dia judaico seguinte
 const hd=noite?new HDate(hoje).next():new HDate(hoje);
 const ev=HebrewCalendar.calendar({start:hoje,end:new Date(y,m-1,d+120),location:loc,candlelighting:true,candleLightingMins:+$('min').value,sedrot:true});
 const velas=ev.filter(e=>e.eventTime&&e.getDesc()==='Candle lighting'),havs=ev.filter(e=>e.eventTime&&e.getDesc()==='Havdalah'); // as datas de Yom Tov repetem as mesmas flags
 const fim=t=>havs.find(h=>h.eventTime>t);
 const vela=velas.find(e=>e.eventTime>now),hav=fim(now);
 const dentro=hav&&(!vela||hav.eventTime<vela.eventTime);
 const havDo=hdt=>havs.find(h=>h.getDate().isSameDate(hdt));
 const par=ev.find(e=>e.getFlags()&F.PARSHA_HASHAVUA&&!(havDo(e.getDate())?.eventTime<now)); // a parashá muda só depois da Havdalá
 const alvo=dentro?hav.eventTime:vela.eventTime;
 $('estado').textContent=dentro?'Shabat Shalom. Havdalá às':'Velas de Shabat às';
 $('hora').textContent=hora(alvo);
 $('quando').textContent=`${dia(alvo)}, ${falta(alvo-now)}. ${lugar.nome}`;
 $('linha').innerHTML=(par?`<span>${esc(nome(par))}</span>`:'')+(!dentro&&hav?`<span>Havdalá <b>${hora(hav.eventTime)}</b></span>`:'')+`<span>Pôr do sol hoje <b>${hora(pds)}</b></span>`;
 document.querySelector('.ts-manifest').classList.toggle('noite',noite||now<nascer);
 $('nomeLocal').textContent=lugar.nome;
 $('trilho').innerHTML=velas.slice(0,10).map(v=>{const dd=v.getDate(),h=fim(v.eventTime),yt=dd.getDay()!==5,
  p=ev.find(e=>e.getFlags()&F.PARSHA_HASHAVUA&&dd.deltaDays(e.getDate())===-1),
  chag=ev.find(e=>e.getFlags()&F.CHAG&&dd.deltaDays(e.getDate())===-1);
  return `<div class="sem${yt?' yt':''}"><div class="d">${esc(dia(v.eventTime,{weekday:'short',day:'numeric',month:'short'}))}</div><div class="v">${hora(v.eventTime)}</div><div class="p">${esc(chag?nome(chag):p?nome(p):'Shabat')}</div>${h?`<div class="h">Havdalá ${esc(dia(h.eventTime,{weekday:'short'}))} ${hora(h.eventTime)}</div>`:''}</div>`}).join('');
 $('hojeHeb').textContent=`${hd.getDate()} de ${MESES[hd.getMonthName()]||hd.getMonthName()} de ${hd.getFullYear()}`;
 $('hojeNota').innerHTML=`<span lang="he" dir="rtl">${esc(hd.renderGematriya())}</span>${noite?'. O dia judaico começou no pôr do sol.':''}`;
 const ign=F.LIGHT_CANDLES|F.LIGHT_CANDLES_TZEIS|F.PARSHA_HASHAVUA|F.DAF_YOMI|F.OMER_COUNT|F.MOLAD|F.CHANUKAH_CANDLES;
 $('listaDatas').innerHTML=ev.filter(e=>!(e.getFlags()&ign)&&!e.eventTime&&hd.deltaDays(e.getDate())<0).slice(0,10).map(e=>`<li><b>${esc(nome(e))}</b> <span class="soft">${esc(e.getDate().greg().toLocaleDateString('pt-BR',{day:'numeric',month:'short'}))}</span></li>`).join('');
}
function usa(l,msg){lugar=l;guarda('cc-lugar',l);$('msg').textContent=msg||'';cal()}

const tzLocal=Intl.DateTimeFormat().resolvedOptions().timeZone;
const pertoDe=(la,lo)=>{const c=CIDADES.reduce((a,c)=>Math.hypot(c[1]-la,c[2]-lo)<Math.hypot(a[1]-la,a[2]-lo)?c:a);return Math.hypot(c[1]-la,c[2]-lo)>.5?null:c[0]};
async function pelaInternet(motivo){ // sem GPS (permissão negada, app que não libera, sinal fraco): local aproximado pelo endereço de internet
 $('msg').textContent=motivo+' Usando a localização aproximada da sua conexão…';
 try{
  const r=await fetch('https://get.geojs.io/v1/ip/geo.json'),g=await r.json(),la=+g.latitude,lo=+g.longitude;
  if(!isFinite(la)||!isFinite(lo))throw 0;
  usa({nome:g.city||pertoDe(la,lo)||'sua região',lat:la,lon:lo,tz:g.timezone||tzLocal},'Localização aproximada pela sua conexão. Se não for a sua cidade, digite-a abaixo.');
 }catch(e){$('msg').textContent=motivo+' Digite a cidade ou o endereço abaixo.'}
}
$('gps').onclick=()=>{
 if(!window.isSecureContext||!navigator.geolocation)return pelaInternet('Este navegador não libera o GPS.');
 $('msg').textContent='Lendo a sua localização… Se o navegador perguntar, toque em Permitir.';
 navigator.geolocation.getCurrentPosition(p=>{
  const {latitude:la,longitude:lo}=p.coords,n=pertoDe(la,lo);
  usa({nome:n?'perto de '+n:'sua localização',lat:la,lon:lo,tz:tzLocal},'Horários calculados para onde você está.');
 },e=>pelaInternet(e.code===1?'O acesso à localização está bloqueado neste navegador.':'O GPS não respondeu.'),{enableHighAccuracy:false,timeout:15000,maximumAge:36e5});
};

$('busca-local').onsubmit=async e=>{
 e.preventDefault();
 const q=$('lugar').value.trim(); if(!q)return;
 const c=CIDADES.find(c=>sem(c[0])===sem(q));
 if(c)return usa({nome:c[0],lat:c[1],lon:c[2],tz:c[3]});
 $('msg').textContent='Procurando o endereço…';
 try{ // shortcut: o Nominatim do OpenStreetMap aceita poucas buscas por segundo; trocar por um serviço pago se o tráfego crescer
  const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&accept-language=pt-BR&q='+encodeURIComponent(q));
  const [a]=await r.json();
  if(!a){$('msg').textContent='Não achei esse lugar. Tente "rua, bairro, cidade".';return}
  const ad=a.address||{},br=ad.country_code==='br',uf=(ad['ISO3166-2-lvl4']||'').slice(3);
  const tz=br?(/noronha/i.test(a.display_name)?'America/Noronha':UF_TZ[uf]||SP):Intl.DateTimeFormat().resolvedOptions().timeZone;
  usa({nome:ad.city||ad.town||ad.village||ad.suburb||a.name||q,lat:+a.lat,lon:+a.lon,tz},br?'':'Fora do Brasil, uso o fuso horário do seu aparelho.');
 }catch(err){$('msg').textContent='A busca de endereço não respondeu. Escolha uma cidade da lista.'}
};
$('min').onchange=()=>{guarda('cc-min',+$('min').value);cal()};
cal();setInterval(cal,6e4);

let qtd=12;
function vids(){
 const q=sem($('bv').value),l=VIDEOS.filter(v=>sem(v[1]).includes(q));
 $('vids').innerHTML=l.slice(0,q?99:qtd).map(([id,t,d])=>`<a class="vid" href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}"><div class="t"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg"></div><b>${esc(t)}</b><small>${new Date(d+'T12:00').toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</small></a>`).join('')||'<p>Nenhum vídeo com essa palavra.</p>';
 $('maisV').hidden=!!q||qtd>=l.length;
 $('vids').querySelectorAll('img').forEach(i=>i.addEventListener('error',()=>i.replaceWith('▶'),{once:true}));
}
$('fv').onsubmit=e=>e.preventDefault();$('bv').oninput=vids;$('maisV').onclick=()=>{qtd+=12;vids()};vids();

$('teste').onsubmit=e=>{
 e.preventDefault();
 if(FORM_URL){location.href=FORM_URL;return}
 $('testeOk').innerHTML=`Para concluir, envie a mensagem que abriu no seu e-mail. Se nada abriu, escreva para <b>${CONTATO}</b> com o assunto "Quero testar".`;
 location.href=`mailto:${CONTATO}?subject=${encodeURIComponent('Quero testar os jogos do Chavruta Chats')}&body=${encodeURIComponent('Meu e-mail para o teste: '+$('email').value.trim())}`;
};

$('rec').innerHTML=RECEITAS.map(([t,d,ing,pas])=>`<div><h3>${esc(t)}</h3><p class="soft">${esc(d)}</p><details><summary>Ingredientes</summary><ul>${ing.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></details><details><summary>Modo de preparo</summary><ol>${pas.map(i=>`<li>${esc(i)}</li>`).join('')}</ol></details></div>`).join('');
$('cat').innerHTML=['Todas',...new Set(NEGOCIOS.map(n=>n[1]))].map(c=>`<option>${esc(c)}</option>`).join('');
const neg=()=>{const c=$('cat').value;$('neg').innerHTML=NEGOCIOS.filter(n=>c==='Todas'||n[1]===c).map(n=>`<tr><td><b>${esc(n[0])}</b><div class="soft">${esc(n[3])}</div></td><td>${esc(n[1])}</td><td>${esc(n[2])}</td><td>A conferir</td></tr>`).join('')};
$('cat').onchange=neg;neg();
$('canais').innerHTML=CANAIS.map(([t,r,u,d])=>`<li><a href="${esc(u)}">${esc(t)}</a><p class="soft">${esc(d)}</p></li>`).join('');

// Texto do dia: gravado pelo robô (.github/workflows/texto-diario.yml); sem arquivo, fica o aviso.
fetch('textos/ultimo.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(t=>{
 if(!t||!t.texto)return;
 const link=f=>/^https:\/\//.test(f.url)?`<li><a href="${esc(f.url)}" rel="noopener">${esc(f.titulo||f.url)}</a></li>`:'';
 const w=$('post');w.classList.add('post');
 w.innerHTML=`<p class="soft">${esc(t.dataHebraica||'')}${t.parasha?' · '+esc(t.parasha):''}</p>${t.texto.split(/\n{2,}/).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('')}${t.fontes?.length?`<details><summary>Fontes</summary><ul>${t.fontes.map(link).join('')}</ul></details>`:''}${t.promptImagem?`<details><summary>Prompt da imagem</summary><pre>${esc(t.promptImagem)}</pre></details>`:''}`;
}).catch(()=>{});
}
