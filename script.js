const questions=["Suhu laptop", "Kondisi kipas", "Ventilasi udara", "Penumpukan debu", "Intensitas penggunaan", "Permukaan laptop", "Aplikasi latar belakang", "Suhu lingkungan", "Riwayat servis / pasta termal", "Adaptor atau baterai"];
const choices=[["Normal", "Tinggi", "Sangat tinggi"], ["Normal", "Berputar lambat", "Tidak berputar", "Mengeluarkan suara tidak normal"], ["Terbuka dan tidak terhalang", "Tertutup atau terhalang"], ["Sedikit", "Banyak", "Belum diketahui"], ["Ringan", "Sedang", "Berat (game, editing, aplikasi berat)"], ["Meja keras dan rata", "Kasur, bantal, atau kain"], ["Sedikit", "Banyak"], ["Sejuk", "Normal", "Panas"], ["Baru diperiksa", "Lama tidak diservis", "Tidak diketahui"], ["Normal", "Adaptor sangat panas", "Baterai panas atau menggembung", "Adaptor sangat panas DAN baterai panas/menggembung"]];
const choiceHelp=[
['Suhu terasa wajar saat penggunaan biasa; tidak ada panas berlebihan.','Laptop terasa lebih panas dari biasanya, terutama saat digunakan.','Laptop sangat panas saat disentuh atau terasa panas berlebihan; hentikan beban berat.'],
['Kipas berputar lancar dengan suara halus atau wajar.','Kipas berputar lemah/lambat atau hembusan udara terasa kecil.','Kipas tidak berputar ketika laptop panas.','Terdengar bunyi kasar, berderit, atau bergetar tidak biasa dari kipas.'],
['Lubang ventilasi terbuka dan udara dapat keluar-masuk tanpa penghalang.','Ventilasi tertutup, tertempel benda, atau aliran udara terhalang.'],
['Debu terlihat sedikit atau tidak menumpuk pada ventilasi.','Debu tampak menumpuk/tebal pada ventilasi atau area kipas.','Tidak dapat memastikan karena bagian dalam laptop belum diperiksa.'],
['Aktivitas ringan seperti mengetik atau browsing sederhana.','Aktivitas menengah seperti banyak tab atau beberapa aplikasi bersamaan.','Aktivitas berat seperti game, editing video, atau aplikasi yang membebani prosesor/grafis.'],
['Laptop berada di meja keras, rata, dan tidak menutup ventilasi bawah.','Laptop diletakkan di kasur, bantal, selimut, atau kain yang dapat menutup ventilasi.'],
['Hanya sedikit aplikasi berjalan di latar belakang.','Banyak aplikasi tetap berjalan meskipun tidak sedang digunakan.'],
['Ruangan terasa sejuk dan nyaman.','Suhu ruangan biasa/nyaman, tidak terasa terlalu panas atau dingin.','Ruangan terasa panas atau pengap.'],
['Sistem pendingin baru diperiksa/dibersihkan atau pasta termal baru ditangani.','Sudah lama tidak diperiksa atau dibersihkan.','Tidak mengetahui kapan terakhir diservis.'],
['Adaptor dan baterai terasa pada suhu wajar; baterai tidak menggembung.','Adaptor terasa sangat panas saat digunakan atau diisi daya.','Baterai terasa panas tidak wajar atau tampak menggembung.','Adaptor sangat panas sekaligus baterai panas/menggembung.']
];
const rules=[{"code": "R1", "diagnosis": "D1 - Aliran udara atau ventilasi terhambat", "condition": "Aturan R1", "recommendation": "Gunakan laptop pada meja keras dan rata serta pastikan ventilasi tidak tertutup.", "test": "f.suhu>=1&&f.ventilasi==1"}, {"code": "R2", "diagnosis": "D1 - Aliran udara atau ventilasi terhambat", "condition": "Aturan R2", "recommendation": "Pindahkan laptop ke meja keras dan rata; jangan gunakan di atas permukaan empuk.", "test": "f.suhu==2&&f.ventilasi==1&&f.permukaan==1"}, {"code": "R3", "diagnosis": "D1 - Aliran udara atau ventilasi terhambat", "condition": "Aturan R3", "recommendation": "Pastikan ventilasi terbuka dan kurangi penggunaan berat untuk sementara.", "test": "f.suhu>=1&&f.ventilasi==1&&f.penggunaan==2"}, {"code": "R4", "diagnosis": "D1 - Aliran udara atau ventilasi terhambat", "condition": "Aturan R4", "recommendation": "Matikan laptop dan minta teknisi memeriksa serta membersihkan jalur ventilasi.", "test": "f.suhu>=1&&f.ventilasi==1&&f.debu==1"}, {"code": "R5", "diagnosis": "D2 - Kipas pendingin bermasalah", "condition": "Aturan R5", "recommendation": "Hentikan beban berat dan minta teknisi memeriksa kipas serta konektornya.", "test": "f.suhu>=1&&f.kipas==1"}, {"code": "R6", "diagnosis": "D2 - Kipas pendingin bermasalah", "condition": "Aturan R6", "recommendation": "Matikan laptop dan minta teknisi memeriksa kipas sebelum digunakan kembali.", "test": "f.suhu==2&&f.kipas==2"}, {"code": "R7", "diagnosis": "D2 - Kipas pendingin bermasalah", "condition": "Aturan R7", "recommendation": "Hentikan beban berat dan minta teknisi memeriksa kondisi kipas.", "test": "f.suhu>=1&&f.kipas==3"}, {"code": "R8", "diagnosis": "D2 - Kipas pendingin bermasalah", "condition": "Aturan R8", "recommendation": "Matikan laptop dan minta teknisi memeriksa sistem kipas.", "test": "f.suhu==2&&(f.kipas==1||f.kipas==2)&&f.ventilasi==0"}, {"code": "R9", "diagnosis": "D3 - Sistem pendingin kotor akibat penumpukan debu", "condition": "Aturan R9", "recommendation": "Matikan laptop dan minta teknisi membersihkan kipas serta heatsink.", "test": "f.suhu>=1&&f.debu==1"}, {"code": "R10", "diagnosis": "D3 - Sistem pendingin kotor akibat penumpukan debu", "condition": "Aturan R10", "recommendation": "Minta teknisi memeriksa dan membersihkan sistem pendingin.", "test": "f.suhu==2&&f.debu==1&&f.kipas==1"}, {"code": "R11", "diagnosis": "D3 - Sistem pendingin kotor akibat penumpukan debu", "condition": "Aturan R11", "recommendation": "Jadwalkan pembersihan bagian dalam laptop oleh teknisi.", "test": "f.suhu>=1&&f.debu==1&&f.servis==1"}, {"code": "R12", "diagnosis": "D3 - Sistem pendingin kotor akibat penumpukan debu", "condition": "Aturan R12", "recommendation": "Minta teknisi memeriksa kipas dan membersihkan debu pada sistem pendingin.", "test": "f.suhu>=1&&f.debu==1&&f.kipas==3"}, {"code": "R13", "diagnosis": "D4 - Beban kerja prosesor atau grafis terlalu tinggi", "condition": "Aturan R13", "recommendation": "Kurangi aktivitas berat, turunkan pengaturan aplikasi, dan beri jeda pada laptop.", "test": "f.suhu>=1&&f.penggunaan==2"}, {"code": "R14", "diagnosis": "D4 - Beban kerja prosesor atau grafis terlalu tinggi", "condition": "Aturan R14", "recommendation": "Hentikan sementara aplikasi berat dan biarkan laptop menurunkan suhunya.", "test": "f.suhu==2&&f.penggunaan==2"}, {"code": "R15", "diagnosis": "D4 - Beban kerja prosesor atau grafis terlalu tinggi", "condition": "Aturan R15", "recommendation": "Kurangi aktivitas berat, tutup aplikasi yang tidak diperlukan, dan beri jeda pada laptop.", "test": "f.suhu>=1&&f.penggunaan==2&&f.aplikasi==0&&f.kipas==0"}, {"code": "R16", "diagnosis": "D4 - Beban kerja prosesor atau grafis terlalu tinggi", "condition": "Aturan R16", "recommendation": "Kurangi beban aplikasi berat dan beri waktu laptop untuk beristirahat.", "test": "f.suhu>=1&&f.penggunaan==2&&f.kipas==0&&f.ventilasi==0"}, {"code": "R17", "diagnosis": "D5 - Aplikasi latar belakang membebani sistem", "condition": "Aturan R17", "recommendation": "Periksa Task Manager/monitor sistem dan tutup aplikasi yang tidak diperlukan.", "test": "f.suhu>=1&&f.aplikasi==1"}, {"code": "R18", "diagnosis": "D5 - Aplikasi latar belakang membebani sistem", "condition": "Aturan R18", "recommendation": "Tutup aplikasi latar belakang yang tidak diperlukan dan periksa penggunaan sumber daya.", "test": "f.suhu==2&&f.aplikasi==1&&f.penggunaan==0"}, {"code": "R19", "diagnosis": "D5 - Aplikasi latar belakang membebani sistem", "condition": "Aturan R19", "recommendation": "Kurangi aplikasi yang berjalan bersamaan dan periksa aplikasi yang menggunakan banyak sumber daya.", "test": "f.suhu>=1&&f.aplikasi==1&&f.kipas==0"}, {"code": "R20", "diagnosis": "D5 - Aplikasi latar belakang membebani sistem", "condition": "Aturan R20", "recommendation": "Tutup aplikasi yang tidak digunakan dan pantau kembali suhu laptop.", "test": "f.suhu>=1&&f.aplikasi==1&&f.penggunaan==1"}, {"code": "R21", "diagnosis": "D6 - Permukaan/posisi penggunaan menghambat pelepasan panas", "condition": "Aturan R21", "recommendation": "Pindahkan laptop ke permukaan keras, rata, dan tidak menutup bagian bawah.", "test": "f.suhu>=1&&f.permukaan==1"}, {"code": "R22", "diagnosis": "D6 - Permukaan/posisi penggunaan menghambat pelepasan panas", "condition": "Aturan R22", "recommendation": "Gunakan laptop di meja keras dan rata serta pastikan lubang ventilasi terbuka.", "test": "f.suhu==2&&f.permukaan==1&&f.ventilasi==1"}, {"code": "R23", "diagnosis": "D6 - Permukaan/posisi penggunaan menghambat pelepasan panas", "condition": "Aturan R23", "recommendation": "Pindahkan laptop ke meja dan kurangi aktivitas berat untuk sementara.", "test": "f.suhu>=1&&f.permukaan==1&&f.penggunaan==2"}, {"code": "R24", "diagnosis": "D6 - Permukaan/posisi penggunaan menghambat pelepasan panas", "condition": "Aturan R24", "recommendation": "Gunakan laptop pada permukaan keras di ruangan yang lebih sejuk.", "test": "f.suhu>=1&&f.permukaan==1&&f.lingkungan==2"}, {"code": "R25", "diagnosis": "D7 - Suhu lingkungan tinggi atau pasta termal diduga menurun", "condition": "Aturan R25", "recommendation": "Pindahkan laptop ke ruangan lebih sejuk dan pantau suhunya.", "test": "f.suhu>=1&&f.lingkungan==2"}, {"code": "R26", "diagnosis": "D7 - Suhu lingkungan tinggi atau pasta termal diduga menurun", "condition": "Aturan R26", "recommendation": "Minta teknisi memeriksa kondisi pasta termal dan sistem pendingin.", "test": "f.suhu==2&&f.servis==1"}, {"code": "R27", "diagnosis": "D7 - Suhu lingkungan tinggi atau pasta termal diduga menurun", "condition": "Aturan R27", "recommendation": "Gunakan laptop di ruangan sejuk; jika tetap panas, minta teknisi memeriksa pasta termal.", "test": "f.suhu>=1&&f.lingkungan==2&&f.servis==1"}, {"code": "R28", "diagnosis": "D7 - Suhu lingkungan tinggi atau pasta termal diduga menurun", "condition": "Aturan R28", "recommendation": "Pindahkan laptop ke ruangan sejuk dan pertimbangkan pemeriksaan teknisi.", "test": "f.suhu>=1&&f.lingkungan==2&&f.servis==2"}, {"code": "R29", "diagnosis": "D8 - Indikasi masalah pada adaptor atau baterai", "condition": "Aturan R29", "recommendation": "Hentikan penggunaan adaptor jika sangat panas dan minta teknisi memeriksanya.", "test": "f.suhu>=1&&f.daya==1"}, {"code": "R30", "diagnosis": "D8 - Indikasi masalah pada adaptor atau baterai", "condition": "Aturan R30", "recommendation": "Hentikan penggunaan dan pengisian daya; segera minta pemeriksaan teknisi.", "test": "f.suhu==2&&f.daya==2"}, {"code": "R31", "diagnosis": "D8 - Indikasi masalah pada adaptor atau baterai", "condition": "Aturan R31", "recommendation": "Putuskan sumber daya jika aman, hentikan penggunaan, dan minta pemeriksaan teknisi.", "test": "f.suhu>=1&&f.daya==3"}, {"code": "R32", "diagnosis": "D8 - Indikasi masalah pada adaptor atau baterai", "condition": "Aturan R32", "recommendation": "Jangan lanjutkan penggunaan atau pengisian daya; segera bawa ke teknisi.", "test": "f.suhu==2&&f.daya==3"}];
const app=document.getElementById('app'), title=document.getElementById('pagetitle');let page='overview',last=null;const names=['suhu','kipas','ventilasi','debu','penggunaan','permukaan','aplikasi','lingkungan','servis','daya'];const labels=[['Normal','Tinggi','Sangat tinggi'],['Normal','Berputar lambat','Tidak berputar','Mengeluarkan suara tidak normal'],['Terbuka dan tidak terhalang','Tertutup atau terhalang'],['Sedikit','Banyak','Belum diketahui'],['Ringan','Sedang','Berat'],['Meja keras dan rata','Kasur, bantal, atau kain'],['Sedikit','Banyak'],['Sejuk','Normal','Panas'],['Baru diperiksa','Lama tidak diservis','Tidak diketahui'],['Normal','Adaptor sangat panas','Baterai panas atau menggembung','Adaptor sangat panas DAN baterai panas/menggembung']];function go(p){page=p;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===p));title.textContent={overview:'Beranda',diagnosis:'Diagnosis',history:'Riwayat Diagnosis',about:'Tentang Sistem'}[p];render()}document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.page));function render(){
 const crumb=document.getElementById('crumb');if(crumb)crumb.textContent=({overview:'BERANDA',diagnosis:'PEMERIKSAAN',history:'RIWAYAT',about:'INFORMASI'}[page]||'BERANDA');
 if(page==='overview'){
 app.innerHTML=`<section class="welcome-hero"><div class="hero-copy"><span class="hero-kicker">✦ SMART DIAGNOSTIC ASSISTANT</span><h2>Jaga performa laptop,<br><span>mulai dari mengenali suhunya.</span></h2><p>Periksa kondisi laptop melalui panduan sederhana. VOLTREX membantu mengidentifikasi kemungkinan penyebab overheating dan memberikan saran penanganan awal.</p><button class="btn hero-btn" onclick="go('diagnosis')">Mulai pemeriksaan <b>→</b></button><div class="hero-note"><span>✓</span> Gratis · Mudah digunakan · Hasil langsung</div></div><div class="hero-art"><div class="orb orb-one"></div><div class="orb orb-two"></div><div class="laptop-illustration"><div class="screen"><img class="screen-logo" src="assets/logo-voltrex-icon.png" alt="" height="46"><small>THERMAL<br>MONITOR</small><div class="screen-bars"><i></i><i></i><i></i><i></i><i></i></div></div><div class="keyboard"></div></div><div class="floating-temp"><span>⌁</span><div><b>Smart check</b><small>10 indikator kondisi</small></div></div></div></section>
 <div class="section-heading"><div><span class="eyebrow">RINGKASAN SISTEM</span><h3>Pemeriksaan yang terarah</h3></div><span class="muted">Semua dalam beberapa langkah</span></div>
 <div class="overview-grid"><article class="info-card"><div class="info-icon blue">☷</div><strong>10</strong><h4>Indikator pemeriksaan</h4><p>Mulai dari suhu, kipas, ventilasi, hingga kondisi adaptor dan baterai.</p></article><article class="info-card"><div class="info-icon purple">✧</div><strong>8</strong><h4>Kemungkinan masalah</h4><p>Sistem menilai gejala untuk menentukan satu masalah utama yang paling relevan.</p></article><article class="info-card"><div class="info-icon green">✓</div><strong>1</strong><h4>Rekomendasi utama</h4><p>Hasil disajikan ringkas dengan penjelasan dan satu saran penanganan.</p></article></div>
 <section class="how-card"><div><span class="eyebrow">CARA KERJA</span><h3>Tiga langkah menuju hasil</h3><p class="muted">Ikuti proses berikut untuk mendapatkan diagnosis awal.</p></div><div class="steps"><div><span>01</span><b>Isi pemeriksaan</b><small>Pilih kondisi yang paling sesuai dengan laptop.</small></div><div><span>02</span><b>Analisis otomatis</b><small>Sistem mencocokkan jawaban dengan basis pengetahuan.</small></div><div><span>03</span><b>Baca rekomendasi</b><small>Pahami kemungkinan masalah dan langkah penanganannya.</small></div></div></section>`;
 }else if(page==='diagnosis'){
 app.innerHTML=`<div class="diagnosis-layout"><div class="card form-card"><div class="form-head"><div><span class="eyebrow">FORMULIR DIAGNOSIS</span><h3>Periksa satu per satu</h3></div><span class="required-note">* Wajib diisi</span></div><div class="formgrid" id="form"></div><div class="actions"><button class="btn" onclick="diagnose()">Analisis kondisi laptop <b>→</b></button><button class="btn secondary" onclick="resetForm()">↺ Reset</button></div><div id="result"></div></div><aside class="guide-card"><div class="guide-icon">ⓘ</div><h3>Tips mengisi</h3><ul><li>Amati kondisi laptop saat digunakan.</li><li>Pilih jawaban yang paling sesuai, bukan yang diharapkan.</li><li>Jika tidak yakin, pilih opsi yang paling mendekati kondisi sebenarnya.</li></ul><div class="guide-warning"><b>Perhatian</b><p>Jika baterai menggembung atau muncul panas ekstrem, hentikan penggunaan dan minta bantuan teknisi.</p></div></aside></div>`;
 let f=document.getElementById('form');questions.forEach((q,i)=>{f.insertAdjacentHTML('beforeend',`<div class="question"><div class="question-number">${String(i+1).padStart(2,'0')}</div><div class="question-content"><label for="q${i}">${q}</label><small>${['Pilih kondisi suhu yang paling sesuai.','Perhatikan putaran dan suara kipas.','Apakah lubang keluar-masuk udara terhalang?','Perkirakan kondisi debu pada sistem pendingin.','Contoh: mengetik, browsing, bermain game, atau editing.','Perhatikan alas tempat laptop digunakan.','Perkirakan banyaknya aplikasi yang tetap aktif.','Pilih kondisi suhu ruangan saat laptop digunakan.','Kapan sistem pendingin terakhir diperiksa?','Perhatikan suhu adaptor dan kondisi baterai.'][i]}</small><select id="q${i}"><option value="">Pilih kondisi…</option>${choices[i].map((x,j)=>`<option value="${j}" title="${choiceHelp[i][j]}">${x} — ${choiceHelp[i][j]}</option>`).join('')}</select></div></div>`)});
 }else if(page==='history'){
 app.innerHTML=`<div class="card history-card"><div class="form-head"><div><h3>Daftar pemeriksaan</h3><p class="muted">Data tersimpan di browser perangkat ini dan tidak dikirim ke server.</p></div><span class="history-label">TERBARU</span></div><div class="tablewrap"><table><thead><tr><th>NO</th><th>TANGGAL</th><th>WAKTU</th><th>KEMUNGKINAN MASALAH</th><th>AKSI</th></tr></thead><tbody><tr><td colspan="5">Memuat riwayat…</td></tr></tbody></table></div><div class="history-foot"><span id="historyCount" class="muted"></span><button class="btn danger-soft" id="delAllBtn" onclick="confirmDelete(0)" hidden>Hapus semua riwayat</button></div></div>`;loadHistory();
 }else{
 app.innerHTML=`<div class="about-grid"><article class="card about-main"><div class="info-icon blue">✦</div><h3>Apa itu VOLTREX?</h3><p>VOLTREX merupakan sistem pakar yang membantu memberikan diagnosis awal overheating laptop berdasarkan jawaban pengguna terhadap sepuluh indikator kondisi perangkat.</p><p>Sistem menggunakan metode <b>Forward Chaining</b> untuk mencocokkan fakta dari jawaban dengan basis pengetahuan, lalu menampilkan satu kemungkinan masalah utama dan rekomendasi penanganan.</p></article><article class="card about-disclaimer"><span class="eyebrow">PENTING DIKETAHUI</span><h3>Gunakan hasil dengan bijak</h3><p>Hasil sistem merupakan indikasi awal berdasarkan informasi yang dimasukkan. Hasil bukan kepastian kerusakan perangkat keras dan tidak menggantikan pemeriksaan langsung oleh teknisi.</p><p>Untuk kondisi berisiko seperti baterai menggembung atau panas ekstrem, hentikan penggunaan dan segera minta bantuan teknisi.</p></article></div>`;
 }
}
function diagnosisDescription(rule){
 const d=rule.diagnosis.split(' - ')[0];
 const descriptions={
 D1:'Aliran udara pendingin tidak lancar karena ventilasi tertutup atau terhalang. Kondisi ini membuat panas dari dalam laptop lebih sulit keluar.',
 D2:'Kipas pendingin menunjukkan tanda tidak bekerja normal. Kipas yang lemah, berhenti, atau berbunyi tidak wajar dapat mengurangi pembuangan panas.',
 D3:'Debu yang menumpuk pada kipas atau heatsink dapat menghambat aliran udara dan mengurangi kemampuan sistem pendingin membuang panas.',
 D4:'Aktivitas prosesor atau grafis yang berat meningkatkan kerja komponen sehingga suhu laptop dapat naik selama penggunaan.',
 D5:'Aplikasi yang terus berjalan di latar belakang dapat memakai sumber daya prosesor dan memicu peningkatan suhu meskipun tidak sedang digunakan.',
 D6:'Permukaan empuk seperti kasur atau bantal dapat menutup ventilasi bawah laptop sehingga sirkulasi udara dan pelepasan panas terganggu.',
 D7:'Ruangan yang panas dapat mengurangi efektivitas pendinginan. Jika laptop lama tidak diservis, kondisi pasta termal juga perlu diperiksa teknisi.',
 D8:'Terdapat indikasi kondisi tidak normal pada adaptor atau baterai. Panas berlebih atau baterai menggembung perlu ditangani dengan hati-hati.'
 };
 return descriptions[d]||'Sistem menemukan indikasi kondisi yang dapat berkontribusi terhadap overheating.';
}
function rulePriority(rule){
 const d=(rule.diagnosis.match(/^D\d+/)||['D0'])[0];
 const priority={D8:100,D2:90,D3:80,D1:70,D4:60,D5:50,D6:40,D7:30};
 const specificity=(rule.test.match(/&&/g)||[]).length*3 + (rule.test.match(/\|\|/g)||[]).length;
 return (priority[d]||0)+specificity;
}
function bestRule(matched){return [...matched].sort((a,b)=>rulePriority(b)-rulePriority(a))[0]||null;}

// ===== Mesin inferensi: Forward Chaining + pembobotan bukti =====
// Setiap diagnosis dinilai dari seluruh jawaban (bukan sekadar urutan prioritas), lalu dipilih yang paling kuat.
const EVIDENCE={
 D1:[['ventilasi',1,5],['permukaan',1,1],['debu',1,1],['penggunaan',2,.5]],
 D2:[['kipas',2,6],['kipas',1,4.5],['kipas',3,4],['debu',1,.5],['servis',1,.5]],
 D3:[['debu',1,5],['servis',1,1.5],['servis',2,.5],['kipas',1,1],['kipas',3,1],['debu',2,.5]],
 D4:[['penggunaan',2,4.5],['penggunaan',1,1.5],['aplikasi',1,1],['kipas',0,.5]],
 D5:[['aplikasi',1,4],['penggunaan',1,1],['penggunaan',0,1.5]],
 D6:[['permukaan',1,5],['ventilasi',1,1],['lingkungan',2,.5]],
 D7:[['lingkungan',2,4.5],['servis',1,2.5],['servis',2,1.5]],
 D8:[['daya',3,7],['daya',2,6],['daya',1,4]]
};
const SAFETY_ORDER=['D8','D2','D3','D6','D1','D4','D5','D7'];
function infer(f,matched){
 const code=r=>(r.diagnosis.match(/^D\d+/)||['D0'])[0];
 // Keselamatan: baterai panas/menggembung selalu menjadi hasil utama.
 const cands={};
 matched.forEach(r=>{const d=code(r);(cands[d]=cands[d]||{d,rules:[],score:0,evidence:[]}).rules.push(r)});
 Object.values(cands).forEach(c=>{
  (EVIDENCE[c.d]||[]).forEach(([k,v,w])=>{if(f[k]===v){c.score+=w;c.evidence.push([k,v])}});
  c.score+=Math.min(c.rules.length,4)*.5;
 });
 let list=Object.values(cands).sort((a,b)=>b.score-a.score||SAFETY_ORDER.indexOf(a.d)-SAFETY_ORDER.indexOf(b.d));
 if(!list.length)return{best:null,confidence:0,evidence:[],level:''};
 let top=list[0];
 if(f.daya>=2&&cands.D8)top=cands.D8;
 const second=list.find(c=>c!==top);
 const strength=Math.min(1,top.score/8);
 const dominance=second?top.score/(top.score+second.score):1;
 let conf=Math.round(100*(.55*strength+.45*dominance));
 if(f.daya>=2&&top.d==='D8')conf=Math.max(conf,92);
 conf=Math.max(40,Math.min(98,conf));
 const best=[...top.rules].sort((a,b)=>rulePriority(b)-rulePriority(a))[0];
 const level=conf>=75?'Tinggi':conf>=55?'Sedang':'Rendah';
 return{best,confidence:conf,level,evidence:top.evidence};
}
async function diagnose(){
 let vals=names.map((n,i)=>document.getElementById('q'+i).value);
 if(vals.some(v=>v==='')){alert('Mohon lengkapi seluruh 10 indikator terlebih dahulu.');return}
 let f={};names.forEach((n,i)=>f[n]=Number(vals[i]));
 let matched=rules.filter(r=>Function('f','return '+r.test)(f));
 let eng=infer(f,matched);let best=eng.best;
 let result={matched,best,answers:vals,eng};last=result;
 let html=`<div class="card result"><h3>Hasil diagnosis</h3>${best?`<div class="diagnosis-highlight"><span class="eyebrow">KEMUNGKINAN MASALAH PALING AKURAT</span><h2>${best.diagnosis.split(' - ').slice(1).join(' - ')}</h2><div class="confidence"><div class="conf-top"><span>Tingkat keyakinan</span><b>${eng.confidence}% · ${eng.level}</b></div><div class="conf-bar"><i style="width:${eng.confidence}%"></i></div></div><p>${diagnosisDescription(best)}</p></div><div class="detail-section"><h4>Dasar diagnosis</h4><ul class="evidence-list">${eng.evidence.map(([k,v])=>{const i=names.indexOf(k);return `<li><b>${questions[i]}</b><span>${choices[i][v]}</span></li>`}).join('')}</ul></div><div class="detail-section"><h4>Solusi yang disarankan</h4><p>${best.recommendation}</p></div>`:`<div class="diagnosis-highlight"><h2>${f.suhu===0?'Suhu laptop terpantau normal':'Belum ditemukan indikasi khusus'}</h2><p>${f.suhu===0?'Dengan suhu normal, sistem tidak menemukan tanda overheating. Tetap jaga ventilasi dan kebersihan laptop secara berkala.':'Kombinasi jawaban belum cocok dengan pola masalah yang tersedia. Periksa kembali kondisi laptop atau konsultasikan kepada teknisi.'}</p></div>`}<p class="muted">Catatan: Hasil merupakan diagnosis awal berdasarkan jawaban pengguna, bukan kepastian kerusakan perangkat keras.</p><p class="muted" id="saveStatus">Menyimpan riwayat...</p></div>`;
 document.getElementById('result').innerHTML=html;
 try{saveHistory(vals,best);document.getElementById('saveStatus').textContent='Riwayat berhasil disimpan di browser perangkat ini.'}
 catch(e){document.getElementById('saveStatus').textContent='Riwayat tidak dapat disimpan (penyimpanan browser tidak tersedia).'}
}
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
function fmtTanggal(iso){const m=/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(iso||'');return m?{t:`${+m[3]} ${BULAN[+m[2]-1]} ${m[1]}`,j:`${m[4]}.${m[5]} WITA`}:{t:iso||'-',j:'-'}}
const STORE_KEY='voltrex_riwayat_v1';
function readHistory(){try{const d=JSON.parse(localStorage.getItem(STORE_KEY)||'[]');return Array.isArray(d)?d:[]}catch(e){return[]}}
function writeHistory(list){localStorage.setItem(STORE_KEY,JSON.stringify(list))}
function saveHistory(answers,best){
 const list=readHistory();
 list.unshift({id:Date.now(),waktu_iso:new Date().toLocaleString('sv-SE',{timeZone:'Asia/Makassar'}),answers,rule:best?best.code:null});
 writeHistory(list.slice(0,100));
}
function loadHistory(){
 let body=document.querySelector('tbody');if(!body)return;
 const data=readHistory();
 const cnt=document.getElementById('historyCount'),da=document.getElementById('delAllBtn');
 if(cnt)cnt.textContent=data.length+' riwayat tersimpan';if(da)da.hidden=!data.length;
 body.innerHTML=data.length?data.map((x,n)=>{const f=fmtTanggal(x.waktu_iso);const r=rules.find(r=>r.code===x.rule);return `<tr><td>${n+1}</td><td><b>${f.t}</b></td><td>${f.j}</td><td>${r?r.diagnosis:'Belum ada kesimpulan'}</td><td class="row-actions"><button class="btn secondary" onclick="detail(${x.id})">Detail</button><button class="btn danger" onclick="confirmDelete(${x.id})">Hapus</button></td></tr>`}).join(''):'<tr><td colspan="5">Belum ada riwayat diagnosis.</td></tr>';
}
function confirmDelete(id){
 const all=id===0;
 document.getElementById('delModal')?.remove();
 document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="delModal" onclick="if(event.target===this)this.remove()"><div class="detail-modal confirm-modal" role="alertdialog" aria-modal="true"><h2>${all?'Hapus semua riwayat?':'Hapus riwayat ini?'}</h2><p class="muted">${all?'Seluruh data riwayat diagnosis akan dihapus permanen.':'Data riwayat diagnosis ini akan dihapus permanen dan tidak dapat dikembalikan.'}</p><div class="actions"><button class="btn secondary" onclick="document.getElementById('delModal').remove()">Batal</button><button class="btn danger" id="delOk">Ya, hapus</button></div></div></div>`);
 document.getElementById('delOk').onclick=()=>{
  try{writeHistory(all?[]:readHistory().filter(x=>x.id!==id))}catch(e){alert('Gagal menghapus riwayat.')}
  document.getElementById('delModal')?.remove();loadHistory();
 };
}
async function detail(id){
 try{
  const rec=readHistory().find(x=>x.id===Number(id));
  if(!rec)throw new Error('Data tidak ditemukan');
  const result=rules.find(r=>r.code===rec.rule)||null;
  const conclusion=result
   ? diagnosisDescription(result)
   : 'Berdasarkan jawaban pemeriksaan, sistem belum menemukan pola masalah yang cukup spesifik. Perhatikan kembali kondisi laptop dan lakukan pemeriksaan langsung jika suhu tetap tinggi.';
  const solution=result
   ? result.recommendation
   : 'Gunakan laptop pada permukaan keras dan rata, pastikan ventilasi tidak tertutup, kurangi aktivitas berat untuk sementara, dan konsultasikan kepada teknisi apabila laptop tetap mengalami panas berlebih.';
  const heading=result ? result.diagnosis.split(' - ').slice(1).join(' - ') : 'Belum ditemukan indikasi khusus';

  const modal=`<div class="modal-backdrop" id="detailModal" onclick="if(event.target===this)this.remove()">
   <div class="detail-modal concise-detail-modal" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
    <button class="modal-close" aria-label="Tutup" onclick="document.getElementById('detailModal').remove()">×</button>
    <div class="detail-modal-heading"><span class="detail-modal-icon">✓</span><div><span class="eyebrow">HASIL PEMERIKSAAN</span><h2 id="detailTitle">Kesimpulan Diagnosis</h2><p class="muted">Ringkasan hasil pemeriksaan laptop</p></div></div>
    <section class="summary-panel conclusion-panel">
     <span class="summary-kicker">KESIMPULAN</span>
     <h3>${heading}</h3>
     <p>${conclusion}</p>
    </section>
    <section class="summary-panel solution-panel">
     <span class="summary-kicker">SOLUSI PENANGANAN</span>
     <p>${solution}</p>
    </section>
    <p class="muted note">Hasil ini merupakan diagnosis awal berdasarkan jawaban pemeriksaan. Jika laptop sangat panas, berbau terbakar, atau baterai menggembung, hentikan penggunaan dan minta bantuan teknisi.</p>
    <button class="btn detail-done" onclick="document.getElementById('detailModal').remove()">Tutup</button>
   </div>
  </div>`;
  document.getElementById('detailModal')?.remove();
  document.body.insertAdjacentHTML('beforeend',modal);
 }catch(e){alert('Gagal mengambil detail riwayat: '+e.message)}
}
function resetForm(){questions.forEach((q,i)=>document.getElementById('q'+i).value='');document.getElementById('result').innerHTML=''}

// ===== Login (sisi klien) =====
// Catatan: situs statis tidak punya server, jadi login ini hanya pembatas tampilan, bukan keamanan sungguhan.
const USERS=[{username:'admin',nama:'Administrator',hash:'240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9'}];
const SESI_KEY='voltrex_sesi';
function sha256(str){
 const r=(n,x)=>(x>>>n)|(x<<(32-n));
 const K=[];const H=[];let pc=0;const isP={};
 for(let c=2;pc<64;c++){if(!isP[c]){for(let i=0;i<313;i+=c)isP[i]=c;H[pc]=(Math.pow(c,.5)*4294967296)|0;K[pc++]=(Math.pow(c,1/3)*4294967296)|0}}
 const bytes=unescape(encodeURIComponent(str));const words=[];
 for(let i=0;i<bytes.length;i++)words[i>>2]|=bytes.charCodeAt(i)<<(24-(i%4)*8);
 const bl=bytes.length*8;words[bl>>5]|=0x80<<(24-bl%32);words[(((bl+64)>>9)<<4)+15]=bl;
 let h=H.slice(0,8);
 for(let j=0;j<words.length;){
  const w=words.slice(j,j+=16);const o=h.slice(0);
  for(let i=0;i<64;i++){
   const w15=w[i-15],w2=w[i-2];
   const a=h[0],e=h[4];
   const t1=h[7]+(r(6,e)^r(11,e)^r(25,e))+((e&h[5])^(~e&h[6]))+K[i]+(w[i]=i<16?(w[i]|0):(w[i-16]+(r(7,w15)^r(18,w15)^(w15>>>3))+w[i-7]+(r(17,w2)^r(19,w2)^(w2>>>10)))|0);
   const t2=(r(2,a)^r(13,a)^r(22,a))+((a&h[1])^(a&h[2])^(h[1]&h[2]));
   h=[(t1+t2)|0].concat(h);h[4]=(h[4]+t1)|0;h.length=8;
  }
  for(let i=0;i<8;i++)h[i]=(h[i]+o[i])|0;
 }
 return h.map(x=>('00000000'+(x>>>0).toString(16)).slice(-8)).join('');
}
function showLogin(){document.body.classList.add('locked');document.getElementById('loginScreen').hidden=false;setTimeout(()=>document.getElementById('lUser').focus(),50)}
function showApp(u){document.body.classList.remove('locked');document.getElementById('loginScreen').hidden=true;document.getElementById('userName').textContent=u.nama||u.username;go('overview')}
document.getElementById('togglePass').onclick=function(){const p=document.getElementById('lPass');const h=p.type==='password';p.type=h?'text':'password';this.textContent=h?'Sembunyi':'Lihat'};
document.getElementById('loginForm').onsubmit=e=>{
 e.preventDefault();const m=document.getElementById('loginMsg');m.textContent='';
 const u=document.getElementById('lUser').value.trim(),p=document.getElementById('lPass').value;
 const user=USERS.find(x=>x.username===u&&x.hash===sha256(p));
 if(!user){m.textContent='Username atau password salah.';return}
 try{sessionStorage.setItem(SESI_KEY,JSON.stringify({username:user.username,nama:user.nama}))}catch(err){}
 document.getElementById('lPass').value='';showApp(user);
};
document.getElementById('logoutBtn').onclick=()=>{try{sessionStorage.removeItem(SESI_KEY)}catch(e){}document.getElementById('loginForm').reset();showLogin()};
(()=>{let u=null;try{u=JSON.parse(sessionStorage.getItem(SESI_KEY)||'null')}catch(e){}u&&u.username?showApp(u):showLogin()})();
