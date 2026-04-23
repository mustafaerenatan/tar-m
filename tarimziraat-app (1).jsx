import { useState, useEffect, useRef } from "react";

// ─── VERİ ──────────────────────────────────────────────────────────────────
const PRICES = [
  { id: 1, name: "Buğday", emoji: "🌾", cat: "Tahıl", unit: "Ton", price: 12200, change: +0.8 },
  { id: 2, name: "Arpa", emoji: "🌿", cat: "Tahıl", unit: "Ton", price: 9800, change: -0.4 },
  { id: 3, name: "Mısır", emoji: "🌽", cat: "Tahıl", unit: "Ton", price: 8400, change: -1.1 },
  { id: 4, name: "Ayçiçeği", emoji: "🌻", cat: "Yağlı", unit: "Ton", price: 23500, change: +2.1 },
  { id: 5, name: "Limon", emoji: "🍋", cat: "Meyve", unit: "Kg", price: 12.5, change: +3.2 },
  { id: 6, name: "Domates", emoji: "🍅", cat: "Sebze", unit: "Kg", price: 14.5, change: +4.3 },
  { id: 7, name: "Patates", emoji: "🥔", cat: "Sebze", unit: "Kg", price: 9.8, change: -1.4 },
  { id: 8, name: "Soğan", emoji: "🧅", cat: "Sebze", unit: "Kg", price: 7.2, change: +0.5 },
  { id: 9, name: "Zeytin", emoji: "🫒", cat: "Meyve", unit: "Kg", price: 48.0, change: +5.7 },
  { id: 10, name: "Üzüm", emoji: "🍇", cat: "Meyve", unit: "Kg", price: 32.0, change: +1.2 },
  { id: 11, name: "Çilek", emoji: "🍓", cat: "Meyve", unit: "Kg", price: 55.0, change: +8.1 },
  { id: 12, name: "Pamuk", emoji: "☁️", cat: "Endüstri", unit: "Kg", price: 28.4, change: -0.9 },
];

const LISTINGS = [
  { id: 1, title: "Chandler Ceviz", location: "Çanakkale / Lapseki", date: "Dün", type: "Satılık", amount: "1.400 kg", emoji: "🌰", price: "₺85/kg" },
  { id: 2, title: "Bıldırcın Yumurtası", location: "Antalya / Kepez", date: "Dün", type: "Satılık", amount: "500 adet", emoji: "🥚", price: "₺4/adet" },
  { id: 3, title: "İstiridye Mantarı", location: "Kocaeli / Gebze", date: "Dün", type: "Satılık", amount: "200 kg", emoji: "🍄", price: "₺120/kg" },
  { id: 4, title: "Çörek Otu", location: "Gaziantep / Şehitkamil", date: "2 gün", type: "Satılık", amount: "500 kg", emoji: "🌱", price: "₺95/kg" },
  { id: 5, title: "Pikan Cevizi", location: "Adana / Yüreğir", date: "2 gün", type: "Satılık", amount: "300 kg", emoji: "🥜", price: "₺220/kg" },
  { id: 6, title: "Organik Domates", location: "İzmir / Kemalpaşa", date: "3 gün", type: "Satılık", amount: "2 ton", emoji: "🍅", price: "₺18/kg" },
  { id: 7, title: "Tarla Kiralık 15 Dönüm", location: "Konya / Karatay", date: "3 gün", type: "Kiralık", amount: "15 dönüm", emoji: "🌾", price: "₺4.500/yıl" },
  { id: 8, title: "Bağ Bahçe Kiralık", location: "Bursa / Mustafakemalpaşa", date: "4 gün", type: "Kiralık", amount: "8 dönüm", emoji: "🍇", price: "₺3.200/yıl" },
];

const MEMBERS = [
  { id: 1, name: "Mahir Biçer", loc: "Ordu / Mesudiye", type: "Üretici", products: ["Fındık", "Mısır"], avatar: "MB", color: "#c2e3c6", tc: "#1e4024" },
  { id: 2, name: "Ahmet Bozyel", loc: "Manisa / Salihli", type: "Üretici", products: ["Üzüm", "Zeytin"], avatar: "AB", color: "#e1f5ee", tc: "#0f6e56" },
  { id: 3, name: "Gülsüm Özdemir", loc: "Antalya / Kepez", type: "Üretici", products: ["Yumurta", "Bıldırcın"], avatar: "GÖ", color: "#fbeaf0", tc: "#993556" },
  { id: 4, name: "Fatih Yılmaz", loc: "Şanlıurfa / Ceylanpınar", type: "Üretici", products: ["Pamuk", "Buğday"], avatar: "FY", color: "#faeeda", tc: "#854f0b" },
  { id: 5, name: "Evren Karakaya", loc: "İzmir / Gaziemir", type: "Alıcı", products: ["Sebze", "Meyve"], avatar: "EK", color: "#e6f1fb", tc: "#185fa5" },
  { id: 6, name: "Hasan Köroğlu", loc: "Erzurum / Hınıs", type: "Alıcı", products: ["Tahıl", "Bakliyat"], avatar: "HK", color: "#e6f1fb", tc: "#185fa5" },
  { id: 7, name: "Aslı Zencirli", loc: "Manisa / Yunusemre", type: "Alıcı", products: ["Meyve"], avatar: "AZ", color: "#fbeaf0", tc: "#993556" },
  { id: 8, name: "Mehmet Kablan", loc: "İstanbul / Fatih", type: "Alıcı", products: ["Sebze"], avatar: "MK", color: "#e1f5ee", tc: "#0f6e56" },
];

const FORUM = [
  { id: 1, title: "2026 yılı kuşburnu fiyatları ne olur?", replies: 14, category: "Fiyat Tartışması", time: "2 saat" },
  { id: 2, title: "1 dönümden kaç kg kimyon alınır?", replies: 8, category: "Yetiştiricilik", time: "5 saat" },
  { id: 3, title: "Tarım arazisine ev yapmanın cezası?", replies: 27, category: "Mevzuat", time: "1 gün" },
  { id: 4, title: "Arpa için hangi gübre kullanılmalı?", replies: 19, category: "Gübreleme", time: "2 gün" },
  { id: 5, title: "Limon bahçesi sulama sıklığı nasıl?", replies: 11, category: "Sulama", time: "3 gün" },
];

const AI_RESPONSES = {
  default: "Merhabalar! Tarımsal konularda yardımcı olmak için buradayım. Ürün seçimi, gübre, sulama, piyasa fiyatları veya desteklemeler hakkında soru sorabilirsiniz. 🌿",
  gübre: "Limon bahçeniz için önerilen gübre takvimi:\n\n• Şubat–Mart: Azot ağırlıklı gübre (çiçeklenme öncesi)\n• Mayıs: Potasyum + Kalsiyum (meyve bağlama)\n• Ağustos: Fosfor takviyesi (olgunlaşma)\n\nDönüm başı miktarı hesaplamak ister misiniz?",
  fiyat: "Güncel piyasa verilerine göre:\n\n🍋 Limon: ₺12,50/kg (▲%3.2)\n🍅 Domates: ₺14,50/kg (▲%4.3)\n🌾 Buğday: ₺12.200/ton (▲%0.8)\n🫒 Zeytin: ₺48,00/kg (▲%5.7)\n\nDetaylı analiz için Piyasa Fiyatları bölümünü ziyaret edebilirsiniz.",
  destek: "2026 yılı başlıca tarımsal desteklemeler:\n\n• Fark Ödemesi Desteği: Ürüne göre değişken\n• Mazot & Gübre Desteği: Dönüm başına belirlendi\n• Organik Tarım Desteği: %50 artışla devam\n• Genç Çiftçi Desteği: Başvurular açık\n\nBaşvuru takvimi ve evraklar için Desteklemeler bölümüne bakınız.",
};

// ─── CSS ────────────────────────────────────────────────────────────────────
const style = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Lora:wght@400;600;700&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  :root{
    --g950:#081a0b;--g900:#0f2914;--g800:#1a3d20;--g700:#25542c;
    --g600:#316b39;--g500:#428c4b;--g400:#62ad6c;--g300:#90cc97;
    --g200:#bde6c1;--g100:#e0f4e2;--g50:#f3fbf4;
    --e900:#2b1a08;--e700:#6b4523;--e500:#a07040;--e300:#c8a070;--e100:#f0e4d0;
    --cream:#f9f7f2;--white:#fff;
    --td:#111d13;--tm:#3a5440;--tmut:#7a9e80;
    --bdr:rgba(66,140,75,0.13);
  }
  body{font-family:'Sora',sans-serif;background:var(--cream);color:var(--td);overflow-x:hidden;}
  
  /* LAYOUT */
  .app{display:flex;height:100vh;overflow:hidden;}
  .sidebar{width:240px;flex-shrink:0;background:var(--g900);display:flex;flex-direction:column;border-right:1px solid rgba(255,255,255,0.06);}
  .main{flex:1;display:flex;flex-direction:column;overflow:hidden;}
  .topbar{height:60px;background:var(--white);border-bottom:1px solid var(--bdr);display:flex;align-items:center;padding:0 1.5rem;gap:1rem;flex-shrink:0;}
  .content{flex:1;overflow-y:auto;padding:1.75rem;}

  /* SIDEBAR */
  .sb-logo{padding:1.25rem 1.25rem 0.75rem;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,0.07);margin-bottom:0.5rem;}
  .sb-logo-icon{width:34px;height:34px;background:var(--g500);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1rem;}
  .sb-logo-text{font-family:'Lora',serif;font-size:1rem;font-weight:700;color:white;line-height:1.1;}
  .sb-logo-sub{font-size:0.6rem;color:rgba(255,255,255,0.35);font-weight:400;}
  .sb-section{padding:0.5rem 0.75rem 0.25rem;font-size:0.62rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.25);}
  .sb-item{display:flex;align-items:center;gap:10px;padding:0.65rem 1rem;margin:0 0.5rem;border-radius:10px;cursor:pointer;transition:all 0.18s;color:rgba(255,255,255,0.5);font-size:0.82rem;font-weight:500;position:relative;}
  .sb-item:hover{background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.85);}
  .sb-item.active{background:var(--g700);color:white;}
  .sb-item .sb-icon{width:20px;text-align:center;font-size:0.95rem;}
  .sb-badge{margin-left:auto;background:var(--g500);color:white;font-size:0.6rem;font-weight:700;padding:0.15rem 0.45rem;border-radius:100px;}
  .sb-footer{margin-top:auto;padding:1rem;border-top:1px solid rgba(255,255,255,0.07);}
  .sb-user{display:flex;align-items:center;gap:9px;padding:0.6rem 0.5rem;border-radius:10px;cursor:pointer;transition:background 0.2s;}
  .sb-user:hover{background:rgba(255,255,255,0.07);}
  .sb-avatar{width:32px;height:32px;background:var(--g500);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:white;font-weight:700;flex-shrink:0;}
  .sb-uname{font-size:0.78rem;color:white;font-weight:500;}
  .sb-urole{font-size:0.65rem;color:rgba(255,255,255,0.35);}

  /* TOPBAR */
  .tb-search{flex:1;max-width:400px;position:relative;}
  .tb-search input{width:100%;padding:0.5rem 0.85rem 0.5rem 2.25rem;border:1px solid var(--bdr);border-radius:10px;font-family:'Sora',sans-serif;font-size:0.82rem;background:var(--cream);color:var(--td);outline:none;transition:border-color 0.2s;}
  .tb-search input:focus{border-color:var(--g400);}
  .tb-search-icon{position:absolute;left:0.75rem;top:50%;transform:translateY(-50%);font-size:0.85rem;opacity:0.4;}
  .tb-right{margin-left:auto;display:flex;align-items:center;gap:0.75rem;}
  .tb-btn{padding:0.45rem 1.1rem;border:1.5px solid var(--g600);color:var(--g700);background:transparent;border-radius:9px;font-family:'Sora',sans-serif;font-size:0.8rem;font-weight:500;cursor:pointer;transition:all 0.2s;}
  .tb-btn:hover{background:var(--g100);}
  .tb-btn-primary{background:var(--g700);color:white;border-color:var(--g700);}
  .tb-btn-primary:hover{background:var(--g800);color:white;}
  .tb-notif{width:34px;height:34px;border:1px solid var(--bdr);border-radius:9px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.9rem;background:white;position:relative;}
  .tb-notif-dot{position:absolute;top:6px;right:7px;width:7px;height:7px;background:#e24b4a;border-radius:50%;border:1.5px solid white;}

  /* CARDS */
  .card{background:white;border:1px solid var(--bdr);border-radius:16px;overflow:hidden;}
  .card-p{padding:1.25rem;}
  .section-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem;}
  .section-hd h2{font-family:'Lora',serif;font-size:1.1rem;font-weight:700;color:var(--td);}
  .see-all{font-size:0.75rem;color:var(--g600);font-weight:500;cursor:pointer;text-decoration:none;}

  /* STATS */
  .stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.5rem;}
  .stat-card{background:white;border:1px solid var(--bdr);border-radius:14px;padding:1.1rem 1.25rem;}
  .stat-icon{font-size:1.4rem;margin-bottom:0.6rem;}
  .stat-label{font-size:0.72rem;color:var(--tmut);font-weight:500;margin-bottom:0.3rem;}
  .stat-val{font-family:'Lora',serif;font-size:1.7rem;font-weight:700;color:var(--g800);}
  .stat-sub{font-size:0.68rem;color:var(--g500);margin-top:3px;}

  /* PRICE TABLE */
  .price-item{display:flex;align-items:center;justify-content:space-between;padding:0.7rem 0;border-bottom:1px solid var(--g50);cursor:pointer;border-radius:8px;margin:0 -0.5rem;padding-left:0.5rem;padding-right:0.5rem;transition:background 0.15s;}
  .price-item:hover{background:var(--g50);}
  .price-item:last-child{border-bottom:none;}
  .pi-left{display:flex;align-items:center;gap:10px;}
  .pi-emoji{font-size:1.3rem;width:36px;height:36px;background:var(--g50);border-radius:10px;display:flex;align-items:center;justify-content:center;}
  .pi-name{font-size:0.85rem;font-weight:600;color:var(--td);}
  .pi-cat{font-size:0.7rem;color:var(--tmut);}
  .pi-price{font-family:'Lora',serif;font-size:1rem;font-weight:700;color:var(--g800);}
  .up{color:#35a047;font-size:0.7rem;font-weight:600;}
  .dn{color:#d84040;font-size:0.7rem;font-weight:600;}

  /* FILTERS */
  .filter-row{display:flex;gap:0.4rem;margin-bottom:1rem;flex-wrap:wrap;}
  .filter-btn{padding:0.3rem 0.75rem;border:1px solid var(--bdr);border-radius:100px;font-size:0.75rem;font-weight:500;color:var(--tmut);background:white;cursor:pointer;transition:all 0.15s;font-family:'Sora',sans-serif;}
  .filter-btn.active{background:var(--g700);color:white;border-color:var(--g700);}

  /* LISTING ITEMS */
  .listing-item{display:flex;align-items:center;gap:12px;padding:0.85rem;border:1px solid var(--bdr);border-radius:12px;margin-bottom:0.6rem;cursor:pointer;transition:all 0.18s;background:white;}
  .listing-item:hover{border-color:var(--g300);box-shadow:0 3px 14px rgba(42,88,44,0.08);transform:translateY(-1px);}
  .li-badge{padding:0.18rem 0.55rem;border-radius:100px;font-size:0.65rem;font-weight:700;letter-spacing:0.04em;}
  .badge-sell{background:#e0f4e2;color:#1a3d20;}
  .badge-rent{background:#e6f1fb;color:#185fa5;}
  .li-emoji{font-size:1.5rem;width:44px;height:44px;background:var(--g50);border-radius:12px;display:flex;align-items:center;justify-content:center;}
  .li-info{flex:1;}
  .li-title{font-size:0.875rem;font-weight:600;color:var(--td);margin-bottom:2px;}
  .li-meta{font-size:0.72rem;color:var(--tmut);}
  .li-price{font-family:'Lora',serif;font-size:0.95rem;font-weight:700;color:var(--g700);text-align:right;}
  .li-date{font-size:0.68rem;color:var(--tmut);margin-top:2px;text-align:right;}

  /* MEMBER CARDS */
  .members-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:0.9rem;}
  .member-card{background:white;border:1px solid var(--bdr);border-radius:14px;padding:1.1rem;cursor:pointer;transition:all 0.2s;}
  .member-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(30,61,32,0.1);border-color:var(--g200);}
  .mc-avatar{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.9rem;margin-bottom:0.75rem;}
  .mc-name{font-size:0.85rem;font-weight:600;color:var(--td);margin-bottom:2px;}
  .mc-loc{font-size:0.7rem;color:var(--tmut);}
  .mc-type{display:inline-block;margin-top:0.6rem;font-size:0.62rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;padding:0.18rem 0.5rem;border-radius:100px;}
  .type-uretici{background:var(--g100);color:var(--g800);}
  .type-alici{background:#e6f1fb;color:#185fa5;}
  .mc-products{font-size:0.68rem;color:var(--tmut);margin-top:4px;}

  /* AI CHAT */
  .chat-wrap{display:flex;flex-direction:column;height:calc(100vh - 60px - 3.5rem);max-height:700px;}
  .chat-messages{flex:1;overflow-y:auto;padding:1rem;display:flex;flex-direction:column;gap:0.9rem;}
  .msg-row{display:flex;gap:8px;align-items:flex-end;}
  .msg-row.user{flex-direction:row-reverse;}
  .msg-ava{width:28px;height:28px;border-radius:50%;background:var(--g100);display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;color:var(--g700);flex-shrink:0;}
  .msg-row.user .msg-ava{background:var(--g700);color:white;}
  .msg-bubble{padding:0.65rem 0.9rem;border-radius:14px;font-size:0.82rem;line-height:1.6;max-width:78%;white-space:pre-wrap;}
  .bot-bubble{background:var(--g50);color:var(--td);border-bottom-left-radius:4px;}
  .user-bubble{background:var(--g700);color:white;border-bottom-right-radius:4px;}
  .chat-input-row{display:flex;gap:0.6rem;padding:0.9rem;border-top:1px solid var(--bdr);}
  .chat-input{flex:1;padding:0.6rem 1rem;border:1px solid var(--bdr);border-radius:12px;font-family:'Sora',sans-serif;font-size:0.82rem;outline:none;transition:border-color 0.2s;background:var(--cream);}
  .chat-input:focus{border-color:var(--g400);}
  .chat-send{background:var(--g700);color:white;border:none;border-radius:12px;padding:0.6rem 1.1rem;font-family:'Sora',sans-serif;font-size:0.82rem;font-weight:600;cursor:pointer;transition:background 0.2s;}
  .chat-send:hover{background:var(--g800);}
  .chat-suggest{display:flex;flex-wrap:wrap;gap:0.4rem;padding:0 0.9rem 0.75rem;}
  .suggest-btn{padding:0.3rem 0.75rem;border:1px solid var(--g200);border-radius:100px;font-size:0.72rem;color:var(--g700);background:var(--g50);cursor:pointer;font-family:'Sora',sans-serif;transition:all 0.15s;}
  .suggest-btn:hover{background:var(--g100);border-color:var(--g300);}

  /* FORUM */
  .forum-item{display:flex;align-items:center;gap:12px;padding:1rem 1.1rem;border:1px solid var(--bdr);border-radius:12px;margin-bottom:0.6rem;cursor:pointer;background:white;transition:all 0.18s;}
  .forum-item:hover{border-color:var(--g300);box-shadow:0 3px 14px rgba(42,88,44,0.08);}
  .forum-num{font-size:0.7rem;color:var(--tmut);background:var(--g50);width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;}
  .forum-info{flex:1;}
  .forum-title{font-size:0.875rem;font-weight:600;color:var(--td);}
  .forum-meta{font-size:0.7rem;color:var(--tmut);margin-top:2px;}
  .forum-cat{font-size:0.65rem;font-weight:700;padding:0.18rem 0.55rem;border-radius:100px;background:var(--g100);color:var(--g800);}
  .forum-replies{text-align:right;}
  .forum-rep-num{font-family:'Lora',serif;font-size:1rem;font-weight:700;color:var(--g700);}
  .forum-rep-label{font-size:0.65rem;color:var(--tmut);}

  /* TOOLS */
  .tools-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem;}
  .tool-card{background:white;border:1px solid var(--bdr);border-radius:14px;padding:1.25rem;cursor:pointer;transition:all 0.2s;display:flex;flex-direction:column;gap:0.6rem;}
  .tool-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(30,61,32,0.1);border-color:var(--g300);}
  .tool-emoji{font-size:1.8rem;}
  .tool-name{font-size:0.9rem;font-weight:700;color:var(--td);}
  .tool-desc{font-size:0.78rem;color:var(--tmut);line-height:1.55;}
  .tool-badge{display:inline-block;font-size:0.62rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;padding:0.18rem 0.55rem;border-radius:100px;background:var(--g100);color:var(--g700);width:fit-content;}
  .tool-badge.new-badge{background:#faeeda;color:#854f0b;}

  /* DASHBOARD CHART */
  .mini-chart{height:80px;display:flex;align-items:flex-end;gap:3px;}
  .bar{background:var(--g200);border-radius:4px 4px 0 0;flex:1;transition:background 0.2s;cursor:pointer;}
  .bar:hover{background:var(--g400);}
  .bar.highlight{background:var(--g600);}

  /* SUPPORT */
  .support-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:0.9rem;}
  .support-card{background:white;border:1px solid var(--bdr);border-radius:14px;padding:1.1rem;cursor:pointer;transition:all 0.18s;}
  .support-card:hover{border-color:var(--g300);box-shadow:0 4px 16px rgba(42,88,44,0.08);}
  .sc-icon{font-size:1.5rem;margin-bottom:0.5rem;}
  .sc-title{font-size:0.875rem;font-weight:700;color:var(--td);margin-bottom:4px;}
  .sc-desc{font-size:0.75rem;color:var(--tmut);line-height:1.55;}
  .sc-arrow{font-size:0.8rem;color:var(--g500);margin-top:0.6rem;}

  /* MODAL */
  .modal-bg{position:fixed;inset:0;background:rgba(8,26,11,0.5);z-index:200;display:flex;align-items:center;justify-content:center;padding:1rem;}
  .modal{background:white;border-radius:20px;padding:1.75rem;max-width:440px;width:100%;box-shadow:0 24px 64px rgba(0,0,0,0.2);}
  .modal h3{font-family:'Lora',serif;font-size:1.2rem;font-weight:700;margin-bottom:1rem;}
  .modal-close{float:right;background:none;border:none;font-size:1.2rem;cursor:pointer;color:var(--tmut);line-height:1;}
  .form-group{margin-bottom:0.9rem;}
  .form-label{display:block;font-size:0.78rem;font-weight:600;color:var(--tm);margin-bottom:0.4rem;}
  .form-input{width:100%;padding:0.55rem 0.85rem;border:1px solid var(--bdr);border-radius:10px;font-family:'Sora',sans-serif;font-size:0.85rem;outline:none;transition:border-color 0.2s;}
  .form-input:focus{border-color:var(--g400);}
  .form-select{width:100%;padding:0.55rem 0.85rem;border:1px solid var(--bdr);border-radius:10px;font-family:'Sora',sans-serif;font-size:0.85rem;outline:none;background:white;}

  /* MISC */
  .page-title{font-family:'Lora',serif;font-size:1.4rem;font-weight:700;color:var(--td);}
  .page-sub{font-size:0.8rem;color:var(--tmut);margin-top:2px;}
  .tag{font-size:0.65rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--g600);margin-bottom:0.4rem;}
  .two-col{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;}
  .scrollbar::-webkit-scrollbar{width:4px;}
  .scrollbar::-webkit-scrollbar-thumb{background:var(--g200);border-radius:2px;}
`;

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function TarimZiraatApp() {
  const [page, setPage] = useState("dashboard");
  const [priceFilter, setPriceFilter] = useState("Tümü");
  const [listingFilter, setListingFilter] = useState("Tümü");
  const [memberTab, setMemberTab] = useState("Tümü");
  const [chatMessages, setChatMessages] = useState([
    { role: "bot", text: AI_RESPONSES.default }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [modal, setModal] = useState(null);
  const [ilanForm, setIlanForm] = useState({ title: "", type: "Satılık", amount: "", price: "", location: "", desc: "" });
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const sendChat = (text) => {
    const msg = text || chatInput.trim();
    if (!msg) return;
    setChatMessages(prev => [...prev, { role: "user", text: msg }]);
    setChatInput("");
    setTimeout(() => {
      let resp = AI_RESPONSES.default;
      const low = msg.toLowerCase();
      if (low.includes("gübre") || low.includes("takvim") || low.includes("sulama")) resp = AI_RESPONSES.gübre;
      else if (low.includes("fiyat") || low.includes("piyasa") || low.includes("kaç")) resp = AI_RESPONSES.fiyat;
      else if (low.includes("destek") || low.includes("hibe") || low.includes("basvuru")) resp = AI_RESPONSES.destek;
      else resp = "Bu konuda elimden geldiğince yardımcı olmaya çalışayım. Sorunuzu biraz daha açar mısınız? Örneğin hangi ürün veya bölgeyi kastediyorsunuz? 🌿";
      setChatMessages(prev => [...prev, { role: "bot", text: resp }]);
    }, 900);
  };

  const filteredPrices = PRICES.filter(p =>
    (priceFilter === "Tümü" || p.cat === priceFilter) &&
    (!searchQ || p.name.toLowerCase().includes(searchQ.toLowerCase()))
  );

  const filteredListings = LISTINGS.filter(l =>
    (listingFilter === "Tümü" || l.type === listingFilter) &&
    (!searchQ || l.title.toLowerCase().includes(searchQ.toLowerCase()) || l.location.toLowerCase().includes(searchQ.toLowerCase()))
  );

  const filteredMembers = MEMBERS.filter(m =>
    (memberTab === "Tümü" || m.type === memberTab) &&
    (!searchQ || m.name.toLowerCase().includes(searchQ.toLowerCase()) || m.loc.toLowerCase().includes(searchQ.toLowerCase()))
  );

  const navItems = [
    { key: "dashboard", icon: "🏠", label: "Ana Sayfa" },
    { key: "prices", icon: "📊", label: "Piyasa Fiyatları", badge: "Canlı" },
    { key: "listings", icon: "📢", label: "İlanlar", badge: LISTINGS.length },
    { key: "members", icon: "👥", label: "Üyeler" },
    { key: "ai", icon: "🤖", label: "AI Danışman", badge: "Yeni" },
    { key: "forum", icon: "💬", label: "Forum" },
    { key: "tools", icon: "🔧", label: "Araçlar" },
    { key: "support", icon: "💰", label: "Desteklemeler" },
  ];

  return (
    <>
      <style>{style}</style>
      <div className="app">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sb-logo">
            <div className="sb-logo-icon">🌿</div>
            <div>
              <div className="sb-logo-text">TarımZiraat</div>
              <div className="sb-logo-sub">Küresel Çiftçi Topluluğu</div>
            </div>
          </div>

          <div className="sb-section">Menü</div>
          {navItems.map(item => (
            <div
              key={item.key}
              className={`sb-item ${page === item.key ? "active" : ""}`}
              onClick={() => { setPage(item.key); setSearchQ(""); }}
            >
              <span className="sb-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="sb-badge">{item.badge}</span>}
            </div>
          ))}

          <div className="sb-footer">
            <div className="sb-user">
              <div className="sb-avatar">MK</div>
              <div>
                <div className="sb-uname">Mehmet Karabay</div>
                <div className="sb-urole">Üretici · Mersin</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <div className="main">
          {/* TOPBAR */}
          <div className="topbar">
            <div className="tb-search">
              <span className="tb-search-icon">🔍</span>
              <input
                placeholder="Ürün, ilan, üye ara..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
              />
            </div>
            <div className="tb-right">
              <div className="tb-notif">🔔<div className="tb-notif-dot"/></div>
              <button className="tb-btn" onClick={() => setModal("login")}>Giriş Yap</button>
              <button className="tb-btn tb-btn-primary" onClick={() => setModal("register")}>🌱 Üye Ol</button>
            </div>
          </div>

          {/* CONTENT */}
          <div className="content scrollbar">

            {/* ─── DASHBOARD ─── */}
            {page === "dashboard" && (
              <div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="tag">Hoş Geldiniz</div>
                  <div className="page-title">Ana Sayfa</div>
                  <div className="page-sub">Bugünün özeti — 23 Nisan 2026</div>
                </div>

                <div className="stats-row">
                  {[
                    { icon: "👥", label: "Kayıtlı Üye", val: "62.4K", sub: "↑ 142 bu hafta" },
                    { icon: "📢", label: "Aktif İlan", val: "37.8K", sub: "↑ 18 bugün" },
                    { icon: "💰", label: "İşlem Hacmi", val: "₺2.1M", sub: "Son 30 gün" },
                    { icon: "🗺️", label: "İl Kapsama", val: "81", sub: "Tüm Türkiye" },
                  ].map((s, i) => (
                    <div className="stat-card" key={i}>
                      <div className="stat-icon">{s.icon}</div>
                      <div className="stat-label">{s.label}</div>
                      <div className="stat-val">{s.val}</div>
                      <div className="stat-sub">{s.sub}</div>
                    </div>
                  ))}
                </div>

                <div className="two-col">
                  <div className="card card-p">
                    <div className="section-hd">
                      <h2>🌾 Güncel Fiyatlar</h2>
                      <span className="see-all" onClick={() => setPage("prices")}>Tümünü Gör →</span>
                    </div>
                    {PRICES.slice(0, 6).map(p => (
                      <div className="price-item" key={p.id}>
                        <div className="pi-left">
                          <div className="pi-emoji">{p.emoji}</div>
                          <div>
                            <div className="pi-name">{p.name}</div>
                            <div className="pi-cat">{p.cat} · {p.unit}</div>
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div className="pi-price">₺{p.price.toLocaleString("tr-TR")}</div>
                          <div className={p.change > 0 ? "up" : "dn"}>{p.change > 0 ? "▲" : "▼"} {Math.abs(p.change)}%</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div className="card card-p">
                      <div className="section-hd">
                        <h2>📢 Son İlanlar</h2>
                        <span className="see-all" onClick={() => setPage("listings")}>Tümünü Gör →</span>
                      </div>
                      {LISTINGS.slice(0, 3).map(l => (
                        <div className="listing-item" key={l.id} style={{ marginBottom: "0.5rem" }}>
                          <div className="li-emoji">{l.emoji}</div>
                          <div className="li-info">
                            <div className="li-title">{l.title}</div>
                            <div className="li-meta">📍 {l.location} · {l.amount}</div>
                          </div>
                          <div>
                            <div className="li-price">{l.price}</div>
                            <div className="li-date">{l.date}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="card card-p">
                      <div className="section-hd">
                        <h2>💬 Forum</h2>
                        <span className="see-all" onClick={() => setPage("forum")}>Tümünü Gör →</span>
                      </div>
                      {FORUM.slice(0, 3).map(f => (
                        <div key={f.id} style={{ padding: "0.55rem 0", borderBottom: "1px solid var(--g50)", cursor: "pointer" }}>
                          <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--td)", marginBottom: 2 }}>{f.title}</div>
                          <div style={{ fontSize: "0.7rem", color: "var(--tmut)" }}>{f.category} · {f.replies} yorum · {f.time} önce</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI CTA */}
                <div style={{ marginTop: "1.25rem", background: "var(--g800)", borderRadius: 16, padding: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ color: "var(--g300)", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Yapay Zeka</div>
                    <div style={{ fontFamily: "'Lora',serif", fontSize: "1.1rem", fontWeight: 700, color: "white", marginBottom: 4 }}>🤖 AI Arazi Danışmanı</div>
                    <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.55)" }}>Gübre takvimi, ekim planı, piyasa analizi ve daha fazlası için 7/24 destek</div>
                  </div>
                  <button
                    className="tb-btn-primary tb-btn"
                    style={{ border: "none", padding: "0.65rem 1.4rem", fontSize: "0.85rem", whiteSpace: "nowrap" }}
                    onClick={() => setPage("ai")}
                  >Danışmana Git →</button>
                </div>
              </div>
            )}

            {/* ─── PRICES ─── */}
            {page === "prices" && (
              <div>
                <div style={{ marginBottom: "1.25rem" }}>
                  <div className="tag">Canlı Veriler</div>
                  <div className="page-title">Piyasa Fiyatları</div>
                  <div className="page-sub">Borsa ve hal fiyatları · Son güncelleme: 14:32</div>
                </div>
                <div className="filter-row">
                  {["Tümü", "Tahıl", "Meyve", "Sebze", "Yağlı", "Endüstri"].map(f => (
                    <button key={f} className={`filter-btn ${priceFilter === f ? "active" : ""}`} onClick={() => setPriceFilter(f)}>{f}</button>
                  ))}
                </div>
                <div className="card">
                  <div style={{ padding: "0 1.25rem" }}>
                    {filteredPrices.length === 0 && <div style={{ padding: "2rem", textAlign: "center", color: "var(--tmut)" }}>Sonuç bulunamadı.</div>}
                    {filteredPrices.map(p => (
                      <div className="price-item" key={p.id}>
                        <div className="pi-left">
                          <div className="pi-emoji">{p.emoji}</div>
                          <div>
                            <div className="pi-name">{p.name}</div>
                            <div className="pi-cat">{p.cat} · {p.unit}</div>
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div className="pi-price">₺{p.price.toLocaleString("tr-TR")}</div>
                          <div className={p.change > 0 ? "up" : "dn"}>{p.change > 0 ? "▲" : "▼"} {Math.abs(p.change)}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ─── LISTINGS ─── */}
            {page === "listings" && (
              <div>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                  <div>
                    <div className="tag">Alım · Satım · Kiralık</div>
                    <div className="page-title">İlanlar</div>
                    <div className="page-sub">{filteredListings.length} ilan bulundu</div>
                  </div>
                  <button className="tb-btn tb-btn-primary" style={{ border: "none" }} onClick={() => setModal("ilan")}>+ İlan Ver</button>
                </div>
                <div className="filter-row">
                  {["Tümü", "Satılık", "Kiralık"].map(f => (
                    <button key={f} className={`filter-btn ${listingFilter === f ? "active" : ""}`} onClick={() => setListingFilter(f)}>{f}</button>
                  ))}
                </div>
                {filteredListings.map(l => (
                  <div className="listing-item" key={l.id}>
                    <div className="li-emoji">{l.emoji}</div>
                    <div className="li-info">
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <div className="li-title">{l.title}</div>
                        <span className={`li-badge ${l.type === "Satılık" ? "badge-sell" : "badge-rent"}`}>{l.type}</span>
                      </div>
                      <div className="li-meta">📍 {l.location} · {l.amount}</div>
                    </div>
                    <div>
                      <div className="li-price">{l.price}</div>
                      <div className="li-date">{l.date}</div>
                    </div>
                  </div>
                ))}
                {filteredListings.length === 0 && (
                  <div className="card card-p" style={{ textAlign: "center", color: "var(--tmut)", padding: "3rem" }}>Aramanıza uygun ilan bulunamadı.</div>
                )}
              </div>
            )}

            {/* ─── MEMBERS ─── */}
            {page === "members" && (
              <div>
                <div style={{ marginBottom: "1.25rem" }}>
                  <div className="tag">Topluluk</div>
                  <div className="page-title">Üyeler</div>
                  <div className="page-sub">{filteredMembers.length} üye listelendi</div>
                </div>
                <div className="filter-row">
                  {["Tümü", "Üretici", "Alıcı"].map(t => (
                    <button key={t} className={`filter-btn ${memberTab === t ? "active" : ""}`} onClick={() => setMemberTab(t)}>{t}</button>
                  ))}
                </div>
                <div className="members-grid">
                  {filteredMembers.map(m => (
                    <div className="member-card" key={m.id}>
                      <div className="mc-avatar" style={{ background: m.color, color: m.tc }}>{m.avatar}</div>
                      <div className="mc-name">{m.name}</div>
                      <div className="mc-loc">📍 {m.loc}</div>
                      <div className="mc-products">{m.products.join(" · ")}</div>
                      <span className={`mc-type ${m.type === "Üretici" ? "type-uretici" : "type-alici"}`}>{m.type}</span>
                    </div>
                  ))}
                  {filteredMembers.length === 0 && (
                    <div style={{ gridColumn: "1/-1", color: "var(--tmut)", textAlign: "center", padding: "2rem" }}>Üye bulunamadı.</div>
                  )}
                </div>
              </div>
            )}

            {/* ─── AI ─── */}
            {page === "ai" && (
              <div>
                <div style={{ marginBottom: "1rem" }}>
                  <div className="tag">Yapay Zeka</div>
                  <div className="page-title">AI Arazi Danışmanı</div>
                  <div className="page-sub">Tarımsal konularda 7/24 yapay zeka desteği</div>
                </div>
                <div className="card chat-wrap">
                  <div className="chat-messages scrollbar" style={{ background: "var(--g50)" }}>
                    {chatMessages.map((m, i) => (
                      <div className={`msg-row ${m.role === "user" ? "user" : ""}`} key={i}>
                        <div className="msg-ava">{m.role === "bot" ? "🌿" : "MK"}</div>
                        <div className={`msg-bubble ${m.role === "bot" ? "bot-bubble" : "user-bubble"}`}>{m.text}</div>
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>
                  <div className="chat-suggest">
                    {["Gübre takvimi nedir?", "Limon fiyatları?", "Destek başvurusu nasıl?", "Ekim zamanı?"].map(s => (
                      <button key={s} className="suggest-btn" onClick={() => sendChat(s)}>{s}</button>
                    ))}
                  </div>
                  <div className="chat-input-row">
                    <input
                      className="chat-input"
                      placeholder="Tarımsal sorunuzu yazın..."
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && sendChat()}
                    />
                    <button className="chat-send" onClick={() => sendChat()}>Gönder →</button>
                  </div>
                </div>
              </div>
            )}

            {/* ─── FORUM ─── */}
            {page === "forum" && (
              <div>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                  <div>
                    <div className="tag">Topluluk</div>
                    <div className="page-title">Tarımsal Forum</div>
                    <div className="page-sub">Deneyim paylaşın, soru sorun, yanıt verin</div>
                  </div>
                  <button className="tb-btn tb-btn-primary" style={{ border: "none" }}>+ Konu Aç</button>
                </div>
                {FORUM.map((f, i) => (
                  <div className="forum-item" key={f.id}>
                    <div className="forum-num">{i + 1}</div>
                    <div className="forum-info">
                      <div className="forum-title">{f.title}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                        <span className="forum-cat">{f.category}</span>
                        <span className="forum-meta">{f.time} önce</span>
                      </div>
                    </div>
                    <div className="forum-replies">
                      <div className="forum-rep-num">{f.replies}</div>
                      <div className="forum-rep-label">yorum</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ─── TOOLS ─── */}
            {page === "tools" && (
              <div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="tag">Dijital Araçlar</div>
                  <div className="page-title">Tarımsal Uygulamalar</div>
                  <div className="page-sub">Hesaplama, analiz ve yönetim araçları</div>
                </div>
                <div className="tools-grid">
                  {[
                    { emoji: "🗺️", name: "Akıllı Harita", desc: "Arazi alanı, uzunluk ve rakım ölçümü. Parsel bilgilerine harita üzerinden erişin.", badge: "Tarayıcı tabanlı" },
                    { emoji: "🐄", name: "Rasyon Programı", desc: "Hayvan başına optimum yem rasyonu hesaplayın. Maliyet analizi ve besin değeri raporları.", badge: "Pro Araç" },
                    { emoji: "📐", name: "Arazi Hesaplama", desc: "6537 sayılı kanuna göre arazi satış, hisselendirme ve miras paylaşımı hesaplamaları.", badge: "Hukuki" },
                    { emoji: "🌾", name: "Tarla İcar Hesabı", desc: "2026 yılı tarla icar (kiralama) bedelini hesaplayın. Bölgeye göre kıyaslama.", badge: "2026 Güncel" },
                    { emoji: "🤖", name: "AI Arazi Danışmanı", desc: "Yapay zeka destekli tarımsal danışmanlık. Ekim planı, gübre hesabı ve piyasa analizi.", badge: "Yeni!", isNew: true },
                    { emoji: "📊", name: "Fiyat Beklenti Anketi", desc: "Ürün bazında topluluk fiyat beklentilerini görün ve kendi tahminlerinizi paylaşın.", badge: "Topluluk Verisi" },
                    { emoji: "⚖️", name: "İdari Ceza Sorgula", desc: "5996 sayılı kanun kapsamındaki tarımsal idari para cezalarını sorgulayın.", badge: "Mevzuat" },
                    { emoji: "🌡️", name: "Hava Durumu & Ekim", desc: "Bölgeye göre hava tahmini ve ideal ekim/hasat tarih önerileri.", badge: "Yakında" },
                  ].map((t, i) => (
                    <div className="tool-card" key={i}>
                      <div className="tool-emoji">{t.emoji}</div>
                      <div className="tool-name">{t.name}</div>
                      <div className="tool-desc">{t.desc}</div>
                      <span className={`tool-badge ${t.isNew ? "new-badge" : ""}`}>{t.badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ─── SUPPORT ─── */}
            {page === "support" && (
              <div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="tag">Devlet Desteği</div>
                  <div className="page-title">Tarımsal Desteklemeler</div>
                  <div className="page-sub">2026 yılı destek bilgileri ve başvuru rehberi</div>
                </div>

                <div style={{ background: "var(--g800)", borderRadius: 16, padding: "1.25rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ fontSize: "2rem" }}>📢</div>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem", marginBottom: 3 }}>2026 Destek Başvuruları Açıldı</div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.78rem" }}>Fark ödemesi, mazot-gübre desteği ve organik tarım desteklemeleri için başvurular başladı.</div>
                  </div>
                  <button className="tb-btn" style={{ marginLeft: "auto", whiteSpace: "nowrap", borderColor: "rgba(255,255,255,0.3)", color: "white", background: "rgba(255,255,255,0.08)" }}>Başvur →</button>
                </div>

                <div className="support-grid">
                  {[
                    { icon: "💵", title: "Tarımsal Destek Miktarları", desc: "Ürün ve alan bazında 2026 yılı destekleme miktarları. Karşılaştırmalı tablo." },
                    { icon: "📅", title: "Başvuru Tarihleri", desc: "Destekleme türlerine göre başvuru başlangıç ve bitiş tarihleri takvimi." },
                    { icon: "📄", title: "Başvuru Evrakları", desc: "Her destekleme türü için gereken belgeler ve hazırlık rehberi." },
                    { icon: "⚖️", title: "İdari Para Cezaları", desc: "5996 sayılı kanun kapsamında belirlenen güncel tarımsal cezalar." },
                    { icon: "🌿", title: "Organik Tarım Desteği", desc: "Organik tarıma geçiş ve sürdürme desteklemeleri detayları." },
                    { icon: "👨‍🌾", title: "Genç Çiftçi Desteği", desc: "40 yaş altı çiftçiler için özel hibe ve kredi destekleme programları." },
                  ].map((s, i) => (
                    <div className="support-card" key={i}>
                      <div className="sc-icon">{s.icon}</div>
                      <div className="sc-title">{s.title}</div>
                      <div className="sc-desc">{s.desc}</div>
                      <div className="sc-arrow">Detay →</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── MODALS ─── */}
      {modal === "login" && (
        <div className="modal-bg" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <h3>🌿 Giriş Yap</h3>
            <div className="form-group"><label className="form-label">E-posta</label><input className="form-input" placeholder="ornek@mail.com" /></div>
            <div className="form-group"><label className="form-label">Şifre</label><input className="form-input" type="password" placeholder="••••••••" /></div>
            <button className="tb-btn tb-btn-primary" style={{ border: "none", width: "100%", padding: "0.65rem", fontSize: "0.9rem", marginTop: 8 }}>Giriş Yap</button>
            <div style={{ textAlign: "center", marginTop: 12, fontSize: "0.78rem", color: "var(--tmut)" }}>Hesabınız yok mu? <span style={{ color: "var(--g600)", cursor: "pointer", fontWeight: 600 }} onClick={() => setModal("register")}>Üye Ol</span></div>
          </div>
        </div>
      )}

      {modal === "register" && (
        <div className="modal-bg" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <h3>🌱 Üye Ol — Ücretsiz</h3>
            <div className="form-group"><label className="form-label">Ad Soyad</label><input className="form-input" placeholder="Adınız Soyadınız" /></div>
            <div className="form-group"><label className="form-label">E-posta</label><input className="form-input" placeholder="ornek@mail.com" /></div>
            <div className="form-group"><label className="form-label">Üyelik Türü</label>
              <select className="form-select form-input">
                <option>Üretici / Çiftçi</option>
                <option>Alıcı</option>
                <option>Tarımsal Hizmet Veren</option>
              </select>
            </div>
            <div className="form-group"><label className="form-label">Şifre</label><input className="form-input" type="password" placeholder="••••••••" /></div>
            <button className="tb-btn tb-btn-primary" style={{ border: "none", width: "100%", padding: "0.65rem", fontSize: "0.9rem", marginTop: 8 }}>Üye Ol</button>
          </div>
        </div>
      )}

      {modal === "ilan" && (
        <div className="modal-bg" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <h3>📢 İlan Ver</h3>
            <div className="form-group"><label className="form-label">İlan Başlığı</label><input className="form-input" placeholder="Örn: Satılık Organik Domates" /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div className="form-group">
                <label className="form-label">İlan Türü</label>
                <select className="form-select form-input"><option>Satılık</option><option>Kiralık</option><option>Alım Talebi</option></select>
              </div>
              <div className="form-group"><label className="form-label">Miktar</label><input className="form-input" placeholder="Örn: 500 kg" /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div className="form-group"><label className="form-label">Fiyat</label><input className="form-input" placeholder="₺/kg veya toplam" /></div>
              <div className="form-group"><label className="form-label">Konum</label><input className="form-input" placeholder="İl / İlçe" /></div>
            </div>
            <div className="form-group"><label className="form-label">Açıklama</label><textarea className="form-input" rows={3} placeholder="Ürün hakkında detaylı bilgi..." style={{ resize: "vertical" }} /></div>
            <button className="tb-btn tb-btn-primary" style={{ border: "none", width: "100%", padding: "0.65rem", fontSize: "0.9rem", marginTop: 4 }}>İlanı Yayınla</button>
          </div>
        </div>
      )}
    </>
  );
}
