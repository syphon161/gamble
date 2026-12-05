'use strict';

/* GambleSpaß Web Edition
   Browser-native UI: crisp CSS/SVG rendering, no Pygame/SDL dependency.
   Audio samples are original synthesized WAV files bundled in assets/audio.
*/

const START_COINS = 10000;
const BETS = [10, 20, 50, 100, 250, 500, 1000, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2500000, 5000000, 10000000, 25000000, 50000000, 100000000];
const ADMIN_PASSWORD = ['aDm','IN161'].join('');
const COLS = 5, ROWS = 3, LINES = 10;
const FREE_MULT = 2;
const PAY = {
  cherry: {2:2,3:7,4:22,5:80}, lemon:{3:7,4:22,5:80}, grape:{3:11,4:38,5:135},
  melon:{3:11,4:38,5:135}, clover:{3:18,4:68,5:225}, bell:{3:28,4:110,5:450},
  bar:{3:45,4:175,5:700}, seven:{3:90,4:350,5:1750}, diamond:{3:135,4:550,5:2750},
  crown:{3:225,4:1100,5:5500}, wild:{3:225,4:1100,5:5500}, hammer_sickle:{3:1,4:2,5:5}
};
const PAYLINES = [
  [1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],
  [0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[1,0,1,2,1]
];
const NORMAL_COUNTS = {cherry:7,lemon:7,grape:6,melon:6,clover:5,bell:4,bar:3,seven:2,diamond:2,crown:1,wild:2,scatter:2};
const SYMBOL_NAMES = {cherry:'Kirsche',lemon:'Zitrone',grape:'Traube',melon:'Wassermelone',clover:'Kleeblatt',bell:'Glocke',bar:'BAR',seven:'Sieben',diamond:'Diamant',crown:'Krone',wild:'WILD',scatter:'Scatter',hammer_sickle:'Hammer & Sichel'};
const SCATTER_PAY = {3:2,4:10,5:50};
const FS_AWARD = {3:10,4:15,5:25};
const JONAS_MESSAGES = [
  'Jonas: bro ich bin finanziell gekocht 💀',
  'Jonas: nahhh das war mein letzter coin... rip konto 😭',
  'Jonas: ich schwör die walzen haben persönlich beef mit mir 😤',
  'Jonas: all-in gegangen. gehirn war aus. jetzt bin ich broke 😭',
  'Jonas: chat ist das game over für mich?? 😵',
  'Jonas: bro warum hab ich nochmal gedrückt... WARUM 😭',
  'Jonas: mein kontostand sieht aus wie meine motivation: weg 📉',
  'Jonas: "nur noch ein spin" hat mich wieder zerstört 💀',
  'Jonas: ich bin nicht broke, ich bin pre-rich... glaub ich... 🤡',
  'Jonas: die walzen haben mich gerade geframet, kein joke 😤',
  'Jonas: real talk ich sollte schlafen gehen aber ich bin im delulu modus 🫠',
  'Jonas: hab grad mein imaginäres haus verloren 🏚️',
  'Jonas: bruder ich hör die coins weinen 😭',
  'Jonas: das war kein spin, das war ein hate crime gegen mein konto 😤',
  'Jonas: ok kurz pause... *macht noch einen spin* ...ok ich bin weg 🏃',
  'Jonas: mein glück ist offiziell im minusbereich 📉',
  'Jonas: ich wollte flexen, jetzt bin ich nur noch broke 💸',
  'Jonas: die krone hat mich angesehen und gesagt "nein." 👑',
  'Jonas: bro mein bankroll hat gerade den geist aufgegeben 👻',
  'Jonas: ich pack das nicht... spin nochmal? nein. doch. 😭',
  'Jonas: das casino hat mich grad geparentet 🫠',
  'Jonas: konto leer, vibe leer, alles leer 😩',
  'Jonas: ich bin legit am heulen vor diesen walzen rn 😭',
  'Jonas: "vertrau mir bro" - meine letzte gehirnzelle 🤝',
  'Jonas: wer braucht schon geld, ich hab ja... ähm... ja nix 🙂',
  'Jonas: diese walzen sind toxisch, ich brauch distance 💔',
  'Jonas: schon wieder rot. ich seh nur noch rot 😤',
  'Jonas: gg an mein konto, war ne schöne zeit 🪦',
  'Jonas: ich hab grad "NEIN DIGGA" durchs ganze zimmer geschrien 📢',
  'Jonas: mein verlust-streak ist grad mein personality trait 💀',
  'Jonas: spin gemacht, seele verloren, normaler dienstag 🎰',
  'Jonas: ich bin so cooked, man kann mich servieren 🍳',
  'Jonas: hör auf mich anzulächeln scatter, du kommst eh nie 😤',
  'Jonas: bro ich hab minus aura rn 📉',
  'Jonas: mein geld: *existiert*  walzen: "lass mal fix ändern" 💸',
  'Jonas: ich brauche emotional support nach diesem spin 😭',
  'Jonas: legit dachte ich bin der main character... bin npc 🧍',
  'Jonas: ok letzte chance... ne warte... ok jetzt wirklich letzte... 🤥',
  'Jonas: ich kann nicht mehr, meine coins können nicht mehr, niemand kann mehr 💀',
  'Jonas: dieser spin war persönlich. ich nehm das persönlich. 😭',
  'Jonas: meine coins sind gerade speedrun any% verschwunden 💀',
  'Jonas: bruder ich spinne und mein konto so: "ich geh dann mal" 🚪',
  'Jonas: ich hab gehofft und gehofft... casino hat "lol" gesagt 😭',
  'Jonas: wenn verlieren eine olympische disziplin wäre: goldmedaille 🥇',
  'Jonas: mein saldo macht gerade limbo unter der null 😵',
  'Jonas: ich dachte kurz ich hab kontrolle. spoiler: nein 😂',
  'Jonas: wer hat mein glück geklaut? ich will ne anzeige machen 🚓',
  'Jonas: spin gedrückt, leben bereut, klassiker 😮‍💨',
  'Jonas: meine finanzplanung: yolo und dann weinen 📉',
  'Jonas: dieser slot behandelt mich wie einen free-to-play npc 🤡',
  'Jonas: ok neuer plan: nicht mehr verlieren. klappt safe nicht 😭',
  'Jonas: konto so klein, ich brauch lupe zum sehen 🔍',
  'Jonas: ich hab mehr hoffnung als coins. und hoffnung ist auch wenig 😔',
  'Jonas: die walzen drehen sich, meine träume auch... weg 🌀',
  'Jonas: bro ich bin im tutorial fürs verlieren hängen geblieben 📚',
  'Jonas: ein win wäre jetzt crazy... zu crazy offenbar 🙃',
  'Jonas: ich manifestiere reichtum. universum: "nein" 🌌',
  'Jonas: jede runde denk ich "jetzt aber" und dann nope 😭',
  'Jonas: meine coins haben heute kündigung eingereicht 📝',
  'Jonas: hab grad gegen einen automaten verloren. peak performance 🏆',
  'Jonas: wenn pech strom wäre, ich könnte ganz europa versorgen ⚡',
  'Jonas: ich sollte aufhören. ich werde nicht aufhören. hilfe 🫠',
  'Jonas: die cherries lachen mich aus, ich schwör 🍒',
  'Jonas: broke ist kein zustand, broke ist mein lifestyle 💅',
  'Jonas: spin #999999 und immer noch delusional 🤝',
  'Jonas: mein konto hat burnout genommen 🧯',
  'Jonas: ich bin nicht süchtig, ich bin nur konsequent falsch 😤',
  'Jonas: gerade wieder all-in auf vibes gegangen. vibes waren schlecht 📉',
  'Jonas: irgendwo lacht ein casino-algorithmus über mich gerade 🤖',
  'Jonas: ich hab 2 sekunden gehofft. längster win des tages 🕒',
  'Jonas: selbst mein schatten hat mehr balance als ich 🌑',
  'Jonas: geld kommt geld geht... bei mir geht nur 😭',
  'Jonas: das war taktisch geplant. taktisch katastrophal 🧠',
  'Jonas: ich spiel 4d schach und verliere auf allen dimensionen ♟️',
  'Jonas: kann mir jemand ein glücksabo schenken? 🎁',
  'Jonas: hab grad mein letztes selbstvertrauen mitgespinnt 🎰',
  'Jonas: konto im stealth mode (man sieht es nicht mehr) 🫥',
  'Jonas: nächster spin macht mich reich. quelle: vertrau mir bro 🙏',
  'Jonas: ich und gewinne haben leider kontaktabbruch 📵',
  'Jonas: dieser automaten sound triggert mich persönlich 🔔',
  'Jonas: ich bin ein investor. in verluste. 📊',
  'Jonas: meine strategie heißt "bitte bitte bitte" 🕯️',
  'Jonas: heute kein comeback, nur setback 🥲',
  'Jonas: wenn ich nochmal verliere bin ich... nochmal arm 😐',
  'Jonas: wilder plot twist: ich verliere schon wieder 😱',
  'Jonas: meine chips sind jetzt nur noch crumbs 🍪',
  'Jonas: broke speedrun world record? ich bin kandidat 🏁',
  'Jonas: casino: 1, jonas: 0, mein konto: tot ☠️',
  'Jonas: ich wollte reich werden, jetzt bin ich nur erfahren 😭',
  'Jonas: ok letzter spin. (das ist gelogen) 🤥'
];

const ASSETS = {
  // Genuine portrait photographs. The browser requests the real Commons image directly;
  // a local copy is used first when DOWNLOAD_PORTRAITS.bat has been run.
  karl_marx: {
    local:'assets/portraits/karl_marx.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/f/fc/Karl_Marx_001_%28cropped%29.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Karl_Marx_001_(cropped).jpg'
  },
  christian_lindner: {
    local:'assets/portraits/christian_lindner.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Christian_Lindner.jpg/960px-Christian_Lindner.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Christian_Lindner.jpg'
  },
  alice_weidel: {
    local:'assets/portraits/alice_weidel.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/5/58/Alice_Weidel_in_2025.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Alice_Weidel_in_2025.jpg'
  },
  friedrich_merz: {
    local:'assets/portraits/friedrich_merz.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/c/cc/Friedrich_Merz_in_2026.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Friedrich_Merz_in_2026.jpg'
  }
};
const COMMUNISM_TIKTOK_URL = 'https://www.tiktok.com/@anarchocom/video/7676791693307366689';
const COMMUNISM_TIKTOK_PLAYER = 'https://www.tiktok.com/player/v1/7676791693307366689?autoplay=1&loop=0&controls=1&music_info=0&description=0';

// Real, non-AI slot-symbol artwork by Ville Seppänen (CC BY 4.0).
// The preview is a 4×4 sprite sheet; download it locally with DOWNLOAD_VISUAL_ASSETS.ps1.
const SLOT_SPRITE = {
  local: 'assets/symbols/slots_symbols_sheet.png',
  remote: 'https://img.itch.zone/aW1nLzI1NDUwMDAyLnBuZw%3D%3D/original/CgpwoV.png'
};
// [column, row] in the 512×512 preview, each tile 128×128.
const SLOT_SPRITES = {
  diamond: [0,0], grape:[3,0], melon:[1,1], seven:[3,1],
  bell:[0,2], clover:[1,2], cherry:[2,2], lemon:[2,3], bar:[0,3],
  wild:[2,1], scatter:[3,3]
};

// Real photographs used in the Jonas cutscene. Local files are preferred;
// verified Commons originals remain as browser fallback when assets are not downloaded.
const JONAS_VISUALS = {
  yacht: {
    local:'assets/jonas/yacht.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Luxury_Yacht.jpg/1280px-Luxury_Yacht.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Luxury_Yacht.jpg'
  },
  porsche: {
    local:'assets/jonas/porsche_911.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Porsche_911_992_1.jpg/1280px-Porsche_911_992_1.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Porsche_911_992_1.jpg'
  },
  villa: {
    local:'assets/jonas/villa.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Villa_moderniste.jpg/1280px-Villa_moderniste.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Villa_moderniste.jpg'
  },
  money: {
    local:'assets/jonas/coins.jpg',
    remote:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Stacks_of_Coins.jpg/1280px-Stacks_of_Coins.jpg',
    source:'https://commons.wikimedia.org/wiki/File:Stacks_of_Coins.jpg'
  }
};


const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n).toLocaleString('de-DE');
const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
const choose = (arr) => arr[Math.floor(Math.random()*arr.length)];

let spinTimer = null;
let toastTimer = null;
let autoTimer = null;
let reelAnimFrames = [];
let finaleTimer = null;
let finaleTimers = [];
let commieEditTimer = null;
let tiktokMessageHandler = null;
let jonasSceneTimers = [];
let lastFrame = performance.now();
const audioCache = new Map();

const DEFAULT_STATE = () => ({
  balance: START_COINS,
  betIndex: 3,
  spins: 0,
  freeSpins: 0,
  freeMult: FREE_MULT,
  lastWin: 0,
  gameOver: false,
  communist: false,
  communistSpins: 0,
  communistSpinsLeft: 0,
  warningsSeen: [],
  commieEditRewarded: false,
  guaranteedCommieWinIn: 0,
  god: false,
  admin: false,
  isHeadAdmin: false,
  luckMult: 1,
  player: '',
  avatarUrl: '',
  muted: false,
  musicEnabled: true,
  sfxVolume: 0.8,
  musicVolume: 0.35,
  animationsEnabled: true,
  particlesEnabled: true,
  reducedMotion: false,
  theme: 'premium-dark',
  compactUi: false,
  showXpRail: true,
  turbo: false,
  auto: false,
  spinning: false,
  currentModal: null,
  modalBack: null,
  jonasEnabled: false,
  jonasChatEnabled: true,
  jonasGlobalAutoEnabled: true,
  jonasGlobalIntervalMin: 30,
  jonasTimer: 180,
  jonasNoticeTimer: 0,
  jonasIntroSeen: false,
  jonasChatHistory: [],
  totalWon: 0,
  totalLost: 0,
  biggestWin: 0,
  bonusHits: 0,
  jackpotHits: 0,
  xp: 0,
  level: 1,
  lastResult: 'Willkommen bei GambleSpaß. Viel Glück!',
  cosmetics: { unlockedBadges: [], unlockedColors: [], badge: 'none', nameColor: 'default', title: 'none', customTitle: '' },
  forceJackpot: false,
  musicStarted: false,
  audioUnlocked: false,
  jackpots: {mini:5000, major:25000, grand:100000},
  jackpotSpinSeq: 0,
  jackpotLastResult: null,
  grid: Array.from({length: COLS}, () => Array.from({length: ROWS}, () => 'cherry'))
});

let state = DEFAULT_STATE();


// --- Cloud / Supabase (echte Accounts, kein Pflicht-Login) ---
const cloud = {
  client: null,
  user: null,
  enabled: false,
  ready: false,
  _saveTimer: null,
  _lastPush: 0,
  init() {
    try {
      const cfg = window.GAMBLESPASS_SUPABASE || {};
      const url = String(cfg.url || '').trim();
      const key = String(cfg.anonKey || cfg.key || '').trim();
      if (!url || !key || url.includes('PASTE_') || key.includes('PASTE_')) return false;
      if (!window.supabase || !window.supabase.createClient) return false;
      this.client = window.supabase.createClient(url, key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      });
      this.enabled = true;
      return true;
    } catch (e) {
      console.warn('Supabase init failed', e);
      this.enabled = false;
      return false;
    }
  },
  status: 'init', // init | connecting | connected | error
  lastError: '',
  _connecting: null,
  async ensureUser() {
    if (!this.client) return null;
    try {
      this.status = 'connecting';
      let { data: { session } } = await this.client.auth.getSession();
      if (!session) {
        const { data, error } = await this.client.auth.signInAnonymously();
        if (error) throw error;
        session = data?.session || null;
      }
      this.user = session?.user || null;
      this.enabled = !!this.user;
      this.status = this.user ? 'connected' : 'error';
      this.lastError = this.user ? '' : 'Keine Session';
      return this.user;
    } catch (e) {
      console.warn('Supabase anonymous auth failed', e);
      this.user = null;
      this.enabled = false;
      this.status = 'error';
      this.lastError = (e && (e.message || e.error_description || e.code)) ? String(e.message || e.error_description || e.code) : 'Auth fehlgeschlagen';
      return null;
    }
  },
  async ensureConnected(force=false) {
    if (this.enabled && this.user && this.client) { this.status='connected'; return true; }
    if (this._connecting) return this._connecting;
    this._connecting = (async () => {
      try {
        if (!this.client) {
          const ok = this.init();
          if (!ok) {
            // SDK evtl. noch nicht geladen (Script-Reihenfolge/Netzwerk)
            this.status = 'error';
            this.lastError = !window.supabase ? 'Supabase SDK nicht geladen' : 'Supabase-Konfiguration fehlt';
            return false;
          }
        }
        const user = await this.ensureUser();
        if (!user) return false;
        try { await this.loadOrCreateProfile(); } catch (e) { console.warn('Profile load after reconnect failed', e); }
        return true;
      } finally {
        this._connecting = null;
      }
    })();
    return this._connecting;
  },
  profileFromState(includeStats = true) {
    const base = {
      id: this.user.id,
      player_name: (state.player || 'GAST').slice(0, 24),
      balance: Math.max(0, Math.round(Number(state.balance) || 0)),
      bet_index: clamp(Number(state.betIndex) || 0, 0, BETS.length - 1),
      spins: Math.max(0, Math.round(Number(state.spins) || 0)),
      free_spins: Math.max(0, Math.round(Number(state.freeSpins) || 0)),
      last_win: Math.max(0, Math.round(Number(state.lastWin) || 0)),
      game_over: !!state.gameOver,
      communist: !!state.communist,
      communist_spins: Math.max(0, Math.round(Number(state.communistSpins) || 0)),
      communist_spins_left: Math.max(0, Math.round(Number(state.communistSpinsLeft) || 0)),
      warnings_seen: Array.isArray(state.warningsSeen) ? state.warningsSeen.filter(Number.isFinite) : [],
      // Sicherheitsrelevante Flags werden clientseitig nicht als vertrauenswürdige Quelle hochgeladen.
      god: false,
      admin: false,
      isHeadAdmin: false,
      luckMult: 1,
      muted: !!state.muted,
      music_enabled: state.musicEnabled !== false,
      turbo: !!state.turbo,
      jonas_enabled: !!state.jonasEnabled,
      jonas_intro_seen: !!state.jonasIntroSeen,
      jonas_chat_history: Array.isArray(state.jonasChatHistory) ? state.jonasChatHistory.slice(-40) : [],
      last_result: String(state.lastResult || '').slice(0, 300),
      grid: Array.isArray(state.grid) ? state.grid : null
    };
    if (includeStats) {
      base.total_won = Math.max(0, Math.round(Number(state.totalWon)||0));
      base.total_lost = Math.max(0, Math.round(Number(state.totalLost)||0));
      base.biggest_win = Math.max(0, Math.round(Number(state.biggestWin)||0));
      base.bonus_hits = Math.max(0, Math.round(Number(state.bonusHits)||0));
      base.jackpot_hits = Math.max(0, Math.round(Number(state.jackpotHits)||0));
      base.xp = Math.max(0, Math.round(Number(state.xp)||0));
      base.level = Math.max(1, Math.round(Number(state.level)||1));
      base.avatar_url = state.avatarUrl || null;
    }
    return base;
  },
  applyProfile(row) {
    if (!row || typeof row !== 'object') return;
    if (typeof row.player_name === 'string' && row.player_name) state.player = row.player_name.slice(0, 24);
    if (typeof row.avatar_url === 'string') state.avatarUrl = row.avatar_url;
    if (Number.isFinite(Number(row.balance))) state.balance = Math.max(0, Math.round(Number(row.balance)));
    if (Number.isFinite(Number(row.bet_index))) state.betIndex = clamp(Math.round(Number(row.bet_index)), 0, BETS.length - 1);
    if (Number.isFinite(Number(row.spins))) state.spins = Math.max(0, Math.round(Number(row.spins)));
    if (Number.isFinite(Number(row.free_spins))) state.freeSpins = Math.max(0, Math.round(Number(row.free_spins)));
    if (Number.isFinite(Number(row.last_win))) state.lastWin = Math.max(0, Math.round(Number(row.last_win)));
    state.gameOver = !!row.game_over;
    state.communist = !!row.communist;
    if (Number.isFinite(Number(row.communist_spins))) state.communistSpins = Math.max(0, Math.round(Number(row.communist_spins)));
    if (Number.isFinite(Number(row.communist_spins_left))) state.communistSpinsLeft = Math.max(0, Math.round(Number(row.communist_spins_left)));
    if (Array.isArray(row.warnings_seen)) state.warningsSeen = row.warnings_seen.filter(Number.isFinite);
    state.god = !!row.god;
    state.admin = !!row.admin;
    state.muted = !!row.muted;
    state.musicEnabled = row.music_enabled !== false;
    state.turbo = !!row.turbo;
    state.jonasEnabled = !!row.jonas_enabled;
    state.jonasIntroSeen = !!row.jonas_intro_seen;
    if (Array.isArray(row.jonas_chat_history)) state.jonasChatHistory = row.jonas_chat_history.slice(-40).filter(m=>m && typeof m.msg==='string').map(m=>({msg:String(m.msg).slice(0,300), ts:Number(m.ts)||Date.now()}));
    if (Number.isFinite(Number(row.total_won))) state.totalWon = Math.max(0, Math.round(Number(row.total_won)));
    if (Number.isFinite(Number(row.total_lost))) state.totalLost = Math.max(0, Math.round(Number(row.total_lost)));
    if (Number.isFinite(Number(row.biggest_win))) state.biggestWin = Math.max(0, Math.round(Number(row.biggest_win)));
    if (Number.isFinite(Number(row.bonus_hits))) state.bonusHits = Math.max(0, Math.round(Number(row.bonus_hits)));
    if (Number.isFinite(Number(row.jackpot_hits))) state.jackpotHits = Math.max(0, Math.round(Number(row.jackpot_hits)));
    if (Number.isFinite(Number(row.xp))) state.xp = Math.max(0, Math.round(Number(row.xp)));
    if (Number.isFinite(Number(row.level))) state.level = Math.max(1, Math.round(Number(row.level)));
    if (typeof row.last_result === 'string' && row.last_result) state.lastResult = row.last_result;
    if (Array.isArray(row.grid) && row.grid.length === COLS && row.grid.every(col => Array.isArray(col) && col.length === ROWS)) {
      state.grid = row.grid.map(col => col.map(s => (SYMBOL_NAMES[s] ? s : 'cherry')));
    }
  },
  async loadOrCreateProfile() {
    if (!this.enabled || !this.user) return null;
    try {
      const { data, error } = await this.client.from('profiles').select('*').eq('id', this.user.id).maybeSingle();
      if (error) throw error;
      if (data) {
        this.applyProfile(data);
        this.ready = true;
        return data;
      }
      // No remote profile yet: migrate current local state up
      const payload = this.profileFromState();
      const { error: insErr } = await this.client.from('profiles').insert(payload);
      if (insErr) throw insErr;
      this.ready = true;
      return payload;
    } catch (e) {
      console.warn('Supabase profile load/create failed', e);
      return null;
    }
  },
  scheduleSave() {
    if (!this.enabled || !this.user) return;
    clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => { this.pushSave(); }, 1200);
  },
  async pushSave() {
    if (!this.enabled || !this.user) return;
    try {
      let payload = this.profileFromState(true);
      let { error } = await this.client.from('profiles').upsert(payload, { onConflict: 'id' });
      if (error) {
        // Fallback for deployments where profile-stat columns were not migrated yet
        payload = this.profileFromState(false);
        const res2 = await this.client.from('profiles').upsert(payload, { onConflict: 'id' });
        if (res2.error) throw res2.error;
      }
      this._lastPush = Date.now();
    } catch (e) {
      console.warn('Supabase save failed', e);
    }
  },
  async flush() {
    clearTimeout(this._saveTimer);
    await this.pushSave();
  }
};

function escapeHtml(s){
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function showCloudProfile(name, balance, tag, spins){
  const initial = escapeHtml((name||'?').trim().charAt(0).toUpperCase() || '?');
  openModal(`<div class="eyebrow">SPIELERPROFIL</div>
    <div class="jonas-profile-head">
      <div class="profile-avatar-fallback" style="--avatar-color:#e0b85c">${initial}</div>
      <div>
        <h2 style="margin:0 0 4px">${escapeHtml(name)}</h2>
        <p style="margin:0;color:#cfc8be;font-weight:700">Echter Account (Cloud)</p>
      </div>
    </div>
    <div class="admin-stats jonas-stats-grid">
      <div><small>KONTOSTAND</small><b>${fmt(Math.max(0, Math.round(balance||0)))} Coins</b></div>
      <div><small>SPINS</small><b>${String(Math.max(0, Math.round(spins||0)))}</b></div>
      <div><small>STATUS</small><b>Cloud-Profil</b></div>
      <div><small>ACCOUNT</small><b>Gespeichert</b></div>
    </div>
    <p style="font-size:12px;color:#b8b1aa">${escapeHtml(tag || 'Echtes Spielerprofil aus der Datenbank.')}</p>
    <div class="modal-actions"><button class="primary-btn" id="closeProfileModal">SCHLIESSEN</button></div>`, 'profile-modal');
  const btn = document.getElementById('closeProfileModal');
  if (btn) btn.onclick = closeModal;
}

function save() {
  try {
    const data = {
      balance: state.balance,
      betIndex: state.betIndex,
      spins: state.spins,
      freeSpins: state.freeSpins,
      lastWin: state.lastWin,
      gameOver: state.gameOver,
      communist: state.communist,
      communistSpins: state.communistSpins,
      communistSpinsLeft: state.communistSpinsLeft,
      commieEditRewarded: !!state.commieEditRewarded,
      guaranteedCommieWinIn: Math.max(0, Math.round(Number(state.guaranteedCommieWinIn)||0)),
      warningsSeen: state.warningsSeen,
      god: state.god,
      admin: state.admin,
      player: state.player,
      avatarUrl: state.avatarUrl || '',
      muted: state.muted,
      musicEnabled: state.musicEnabled,
      sfxVolume: state.sfxVolume,
      musicVolume: state.musicVolume,
      animationsEnabled: state.animationsEnabled !== false,
      particlesEnabled: state.particlesEnabled !== false,
      reducedMotion: !!state.reducedMotion,
      theme: state.theme || 'premium-dark',
      compactUi: !!state.compactUi,
      showXpRail: state.showXpRail !== false,
      turbo: state.turbo,
      jonasEnabled: state.jonasEnabled,
      jonasIntroSeen: state.jonasIntroSeen,
      jonasChatHistory: Array.isArray(state.jonasChatHistory) ? state.jonasChatHistory.slice(-40) : [],
      totalWon: Math.max(0, Math.round(Number(state.totalWon)||0)),
      totalLost: Math.max(0, Math.round(Number(state.totalLost)||0)),
      biggestWin: Math.max(0, Math.round(Number(state.biggestWin)||0)),
      bonusHits: Math.max(0, Math.round(Number(state.bonusHits)||0)),
      jackpotHits: Math.max(0, Math.round(Number(state.jackpotHits)||0)),
      xp: Math.max(0, Math.round(Number(state.xp)||0)),
      level: Math.max(1, Math.round(Number(state.level)||1)),
      lastResult: state.lastResult,
      grid: state.grid
    };
    localStorage.setItem('gamblespass_v16', JSON.stringify(data));
  } catch (_) {}
  try { if (typeof cloud !== 'undefined' && cloud.enabled && cloud.user) cloud.scheduleSave(); } catch (_) {}
}

function initSave() {
  state = DEFAULT_STATE();
  try {
    const raw = localStorage.getItem('gamblespass_v16');
    if (raw) {
      const d = JSON.parse(raw);
      if (d && typeof d === 'object') {
        if (Number.isFinite(d.balance)) state.balance = Math.max(0, Math.round(d.balance));
        if (Number.isInteger(d.betIndex)) state.betIndex = clamp(d.betIndex, 0, BETS.length - 1);
        if (Number.isFinite(d.spins)) state.spins = Math.max(0, Math.round(d.spins));
        if (Number.isFinite(d.freeSpins)) state.freeSpins = Math.max(0, Math.round(d.freeSpins));
        if (Number.isFinite(d.lastWin)) state.lastWin = Math.max(0, Math.round(d.lastWin));
        state.gameOver = !!d.gameOver;
        state.communist = !!d.communist;
        if (Number.isFinite(d.communistSpins)) state.communistSpins = Math.max(0, Math.round(d.communistSpins));
        if (Number.isFinite(d.communistSpinsLeft)) state.communistSpinsLeft = Math.max(0, Math.round(d.communistSpinsLeft));
        state.commieEditRewarded = !!d.commieEditRewarded;
        if (Number.isFinite(d.guaranteedCommieWinIn)) state.guaranteedCommieWinIn = Math.max(0, Math.round(d.guaranteedCommieWinIn));
        if (Array.isArray(d.warningsSeen)) state.warningsSeen = d.warningsSeen.filter(Number.isFinite);
        state.god = !!d.god;
        state.admin = !!d.admin;
        state.isHeadAdmin = !!d.isHeadAdmin;
        if (Number.isFinite(Number(d.luckMult))) state.luckMult = Math.max(0.1, Math.min(25, Number(d.luckMult)));
        if (typeof d.player === 'string') state.player = d.player.slice(0, 24);
        if (typeof d.avatarUrl === 'string') state.avatarUrl = d.avatarUrl;
        state.muted = !!d.muted;
        state.musicEnabled = d.musicEnabled !== false;
        if (Number.isFinite(Number(d.sfxVolume))) state.sfxVolume = Math.max(0, Math.min(1, Number(d.sfxVolume)));
        if (Number.isFinite(Number(d.musicVolume))) state.musicVolume = Math.max(0, Math.min(1, Number(d.musicVolume)));
        if (typeof d.animationsEnabled === 'boolean') state.animationsEnabled = d.animationsEnabled;
        if (typeof d.particlesEnabled === 'boolean') state.particlesEnabled = d.particlesEnabled;
        if (typeof d.reducedMotion === 'boolean') state.reducedMotion = d.reducedMotion;
        if (typeof d.theme === 'string') state.theme = d.theme;
        if (typeof d.compactUi === 'boolean') state.compactUi = d.compactUi;
        if (typeof d.showXpRail === 'boolean') state.showXpRail = d.showXpRail;
        state.turbo = !!d.turbo;
        state.jonasEnabled = !!d.jonasEnabled;
        state.jonasChatEnabled = d.jonasChatEnabled !== false;
        state.jonasIntroSeen = !!d.jonasIntroSeen;
        if (Array.isArray(d.jonasChatHistory)) state.jonasChatHistory = d.jonasChatHistory.slice(-40).filter(m=>m && typeof m.msg==='string').map(m=>({msg:String(m.msg).slice(0,300), ts:Number(m.ts)||Date.now()}));
        if (Number.isFinite(Number(d.totalWon))) state.totalWon = Math.max(0, Math.round(Number(d.totalWon)));
        if (Number.isFinite(Number(d.totalLost))) state.totalLost = Math.max(0, Math.round(Number(d.totalLost)));
        if (Number.isFinite(Number(d.biggestWin))) state.biggestWin = Math.max(0, Math.round(Number(d.biggestWin)));
        if (Number.isFinite(Number(d.bonusHits))) state.bonusHits = Math.max(0, Math.round(Number(d.bonusHits)));
        if (Number.isFinite(Number(d.jackpotHits))) state.jackpotHits = Math.max(0, Math.round(Number(d.jackpotHits)));
        if (Number.isFinite(Number(d.xp))) state.xp = Math.max(0, Math.round(Number(d.xp)));
        if (Number.isFinite(Number(d.level))) state.level = Math.max(1, Math.round(Number(d.level)));
        if (typeof d.lastResult === 'string' && d.lastResult) state.lastResult = d.lastResult;
        if (d.cosmetics && typeof d.cosmetics === 'object') {
          const c = ensureCosmetics();
          if (Array.isArray(d.cosmetics.unlockedBadges)) c.unlockedBadges = d.cosmetics.unlockedBadges.filter(x=>CHAT_BADGES[x]);
          if (Array.isArray(d.cosmetics.unlockedColors)) c.unlockedColors = d.cosmetics.unlockedColors.filter(x=>NAME_COLORS[x]);
          if (typeof d.cosmetics.badge === 'string') c.badge = d.cosmetics.badge;
          if (typeof d.cosmetics.nameColor === 'string') c.nameColor = d.cosmetics.nameColor;
          if (typeof d.cosmetics.title === 'string') c.title = d.cosmetics.title;
          if (typeof d.cosmetics.customTitle === 'string') c.customTitle = d.cosmetics.customTitle.slice(0,18);
          state.cosmetics = c;
        }
        if (Array.isArray(d.grid) && d.grid.length === COLS && d.grid.every(col => Array.isArray(col) && col.length === ROWS)) {
          state.grid = d.grid.map(col => col.map(s => (SYMBOL_NAMES[s] ? s : 'cherry')));
        }
      }
    }
  } catch (_) {}
  // Always start safe on load
  state.auto = false;
  state.spinning = false;
  state.currentModal = null;
  state.forceJackpot = false;
  state.musicStarted = false;
  state.audioUnlocked = false;
  state.jonasNoticeTimer = 0;
  state.jonasTimer = state.jonasEnabled ? 15 : 180;
  state.freeMult = FREE_MULT;
  if (!state.grid || state.grid.length !== COLS) state.grid = randomGrid();
}

function buildSymbolPool(counts) {
  const pool = [];
  for (const [sym, n] of Object.entries(counts)) {
    for (let i = 0; i < n; i++) pool.push(sym);
  }
  return pool;
}

const NORMAL_POOL = buildSymbolPool(NORMAL_COUNTS);
const COMMUNIST_POOL = buildSymbolPool({
  cherry: 6, lemon: 6, grape: 5, melon: 5, clover: 4, bell: 3, bar: 3,
  seven: 2, diamond: 2, crown: 1, wild: 2, scatter: 2, hammer_sickle: 8
});

function getHeadAdminId(){ try { return localStorage.getItem('gamblespass_head_admin_uid') || ''; } catch(_) { return ''; } }
function setHeadAdminId(id){ try { if(id) localStorage.setItem('gamblespass_head_admin_uid', String(id)); } catch(_) {} }
function isHeadAdmin(){
  try {
    if (!state || !state.isHeadAdmin) return false;
    const hid = getHeadAdminId();
    if (cloud && cloud.user && hid) return cloud.user.id === hid;
    return !!state.isHeadAdmin;
  } catch(_) { return false; }
}
function isReservedPlayerName(name){
  const n = String(name||'').trim().toLowerCase();
  if (!n) return false;
  if (n === 'syphon161' && !isHeadAdmin()) return true;
  return false;
}

function randomGrid() {
  const pool = state && state.communist ? COMMUNIST_POOL : NORMAL_POOL;
  return Array.from({length: COLS}, () =>
    Array.from({length: ROWS}, () => pool[Math.floor(Math.random() * pool.length)])
  );
}

function evaluate(grid, bet, mult) {
  const lineBet = Math.max(1, bet / 10);
  const wins = [];
  let total = 0;

  for (let li = 0; li < PAYLINES.length; li++) {
    const pattern = PAYLINES[li];
    const lineSyms = pattern.map((row, col) => grid[col][row]);
    let target = null;
    for (const s of lineSyms) {
      if (s !== 'wild') { target = s; break; }
    }
    if (!target) target = 'wild';
    if (target === 'scatter') continue;

    let count = 0;
    const cells = [];
    for (let col = 0; col < COLS; col++) {
      const s = lineSyms[col];
      if (s === target || s === 'wild') {
        count++;
        cells.push([col, pattern[col]]);
      } else {
        break;
      }
    }

    const payTable = PAY[target];
    if (payTable && payTable[count]) {
      const payout = Math.round(payTable[count] * lineBet * mult);
      if (payout > 0) {
        wins.push({ line: li, symbol: target, count, payout, cells });
        total += payout;
      }
    }
  }

  let scatterCount = 0;
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      if (grid[c][r] === 'scatter') scatterCount++;
    }
  }
  let scatter = null;
  if (scatterCount >= 3) {
    const tier = scatterCount >= 5 ? 5 : scatterCount >= 4 ? 4 : 3;
    const scatterPay = (SCATTER_PAY[tier] || 0) * lineBet * mult;
    const fs = FS_AWARD[tier] || 0;
    if (scatterPay > 0) total += Math.round(scatterPay);
    scatter = { count: scatterCount, fs, pay: Math.round(scatterPay) };
  }

  return { total, wins, scatter };
}

let _audioCtx = null;
function getAudioCtx(){
  if(!state.audioUnlocked) return null;
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if(!Ctx) return null;
    if(!_audioCtx) _audioCtx = new Ctx();
    if(_audioCtx.state === 'suspended') _audioCtx.resume().catch(()=>{});
    return _audioCtx;
  }catch(_){ return null; }
}

function unlockAudio() {
  if (state.audioUnlocked) return;
  state.audioUnlocked = true;
  try {
    const a = $('sfxAudio');
    if (a) {
      a.muted = true;
      const p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(() => { a.pause(); a.currentTime = 0; a.muted = false; }).catch(() => { a.muted = false; });
      } else {
        a.muted = false;
      }
    }
  } catch (_) {}
  try { getAudioCtx(); } catch(_) {}
}

function playSynth(name, volume=0.7){
  const ctx = getAudioCtx();
  if(!ctx) return;
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.connect(ctx.destination);
  const vol = clamp(volume,0,1);
  master.gain.setValueAtTime(0.0001, now);

  const tone = (freq, start, dur, type='sine', gain=0.12, slideTo=null) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now+start);
    if(slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40,slideTo), now+start+dur);
    g.gain.setValueAtTime(0.0001, now+start);
    g.gain.exponentialRampToValueAtTime(gain, now+start+0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now+start+dur);
    osc.connect(g); g.connect(master);
    osc.start(now+start); osc.stop(now+start+dur+0.02);
  };

  if(name==='spin'){
    master.gain.setValueAtTime(vol, now);
    tone(180,0,0.08,'triangle',0.10,320);
    tone(320,0.05,0.08,'sine',0.06,520);
  } else if(name==='reel_stop'){
    master.gain.setValueAtTime(vol, now);
    tone(220,0,0.06,'square',0.05,120);
    tone(90,0,0.08,'triangle',0.08,60);
  } else if(name==='win_small'){
    master.gain.setValueAtTime(vol, now);
    tone(523,0,0.10,'sine',0.10); tone(659,0.07,0.12,'sine',0.10); tone(784,0.14,0.16,'sine',0.08);
  } else if(name==='win_big'){
    master.gain.setValueAtTime(vol, now);
    tone(523,0,0.12,'sine',0.11); tone(659,0.08,0.12,'sine',0.11); tone(784,0.16,0.14,'sine',0.11); tone(1047,0.24,0.22,'triangle',0.09);
  } else if(name==='jackpot'){
    master.gain.setValueAtTime(vol, now);
    [523,659,784,1047,1319].forEach((f,i)=>tone(f,i*0.09,0.22,'triangle',0.09));
    [784,988,1175].forEach((f,i)=>tone(f,0.45+i*0.08,0.35,'sine',0.06));
  } else if(name==='button'){
    master.gain.setValueAtTime(vol, now);
    tone(440,0,0.04,'sine',0.07,660);
  } else if(name==='freespin'){
    master.gain.setValueAtTime(vol, now);
    tone(660,0,0.12,'sine',0.09); tone(880,0.1,0.12,'sine',0.09); tone(1320,0.2,0.2,'triangle',0.07);
  } else {
    master.gain.setValueAtTime(vol, now);
    tone(440,0,0.05,'sine',0.05);
  }
}

function audio(name, volume = 0.7) {
  if (state.muted) return;
  if (!state.audioUnlocked) return; // erst nach Nutzerinteraktion
  const finalVol = clamp(volume * (Number.isFinite(Number(state.sfxVolume)) ? Number(state.sfxVolume) : 0.8), 0, 1);
  if (finalVol <= 0) return;
  // Spezielle synthetische Events (garantiert vorhanden)
  const synthMap = { start:'spin', stop:'reel_stop', land:'reel_stop', click:'button', win1:'win_small', win2:'win_big', fs:'freespin', jackpot:'jackpot' };
  try {
    const src = `assets/audio/${name}.wav`;
    let base = audioCache.get(src);
    if (!base) {
      base = new Audio(src);
      base.preload = 'none';
      audioCache.set(src, base);
    }
    const node = base.cloneNode(true);
    node.volume = finalVol;
    const p = node.play();
    if (p && typeof p.catch === 'function') p.catch(() => {
      // Fallback auf Synth wenn Datei/Playback blockiert
      if (synthMap[name]) playSynth(synthMap[name], finalVol);
    });
  } catch (_) {
    if (synthMap[name]) { try { playSynth(synthMap[name], finalVol); } catch(__){} }
  }
}

function startMusic(name) {
  const music = $('musicAudio');
  if (!music) return;
  const src = `assets/audio/${name}.wav`;
  try {
    if (!state.musicEnabled) {
      music.pause();
      music.dataset.track = src;
      return;
    }
    if (!state.audioUnlocked) {
      music.dataset.track = src;
      return; // erst nach Nutzerinteraktion
    }
    if (music.dataset.track === src && !music.paused) {
      music.volume = clamp(Number(state.musicVolume ?? 0.35), 0, 1);
      music.muted = false;
      return;
    }
    music.pause();
    music.src = src;
    music.dataset.track = src;
    music.loop = true;
    music.volume = clamp(Number(state.musicVolume ?? 0.35), 0, 1);
    music.muted = false;
    state.musicStarted = true;
    const p = music.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (_) {}
}

function setSound(unmuted) {
  state.muted = !unmuted;
  const btn = $('soundBtn');
  const label = $('soundLabel');
  if (btn) {
    btn.classList.toggle('active', !state.muted);
    btn.setAttribute('aria-pressed', String(!state.muted));
  }
  if (label) label.textContent = state.muted ? 'SFX AUS' : 'SFX AN';
  save();
  renderUI();
}

function setMusicEnabled(enabled) {
  state.musicEnabled = !!enabled;
  const btn = $('musicBtn');
  const label = $('musicLabel');
  if (btn) {
    btn.classList.toggle('active', state.musicEnabled);
    btn.setAttribute('aria-pressed', String(state.musicEnabled));
  }
  if (label) label.textContent = state.musicEnabled ? 'MUSIK AN' : 'MUSIK AUS';
  const music = $('musicAudio');
  if (music) {
    if (!state.musicEnabled) {
      music.pause();
    } else {
      const track = state.communist ? 'communist_theme' : 'capitalist_theme';
      startMusic(track);
    }
  }
  save();
  renderUI();
}

function symbolSvg(key) {
  const name = SYMBOL_NAMES[key] || key;
  const uid = `sym-${key}-${Math.random().toString(36).slice(2,8)}`;
  const base = (content, def='') => `<svg viewBox="0 0 128 128" role="img" aria-label="${name}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${def}
    <filter id="${uid}-sh" x="-20%" y="-20%" width="145%" height="160%">
      <feDropShadow dx="0" dy="5" stdDeviation="4.2" flood-color="#000" flood-opacity=".38"/>
    </filter>
    <linearGradient id="${uid}-gloss" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity=".75"/>
      <stop offset="45%" stop-color="#fff" stop-opacity=".18"/>
      <stop offset="46%" stop-color="#fff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#fff" stop-opacity=".08"/>
    </linearGradient>
    <radialGradient id="${uid}-hl" cx="30%" cy="25%" r="35%">
      <stop offset="0%" stop-color="#fff" stop-opacity=".95"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}-sh)">${content}</g>
</svg>`;

  if (key === 'cherry') return base(`
    <g>
      <!-- stems -->
      <path d="M56 72C58 50 74 34 94 24" stroke="url(#${uid}-stem)" stroke-width="7.2" stroke-linecap="round" fill="none"/>
      <path d="M84 76C85 54 90 38 100 24" stroke="url(#${uid}-stem2)" stroke-width="6.2" stroke-linecap="round" fill="none"/>
      <!-- leaf -->
      <path d="M96 22c12-5 26 2 27 15-14 6-28 1-27-15Z" fill="url(#${uid}-leaf)"/>
      <path d="M99 25c6 2 11 6 14 11" stroke="rgba(255,255,255,.52)" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <path d="M96 22c12-5 26 2 27 15-14 6-28 1-27-15Z" fill="none" stroke="#d9ffd0" stroke-opacity=".45" stroke-width="1.2"/>

      <!-- left cherry -->
      <g>
        <ellipse cx="46" cy="87" rx="28" ry="29" fill="url(#${uid}-c)"/>
        <ellipse cx="46" cy="87" rx="28" ry="29" fill="url(#${uid}-gloss)" opacity=".30"/>
        <ellipse cx="46" cy="87" rx="26.5" ry="27.5" fill="none" stroke="#ffd7de" stroke-opacity=".42" stroke-width="1.6"/>
        <ellipse cx="36" cy="76" rx="10.5" ry="7.2" fill="url(#${uid}-hl)" transform="rotate(-12 36 76)"/>
        <ellipse cx="54" cy="73" rx="4.5" ry="2.8" fill="rgba(255,255,255,.55)" transform="rotate(-18 54 73)"/>
        <path d="M31 99c8 9 20 12 31 7" fill="none" stroke="rgba(55,0,10,.24)" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M57 62c-2 2-4 5-5 8" fill="none" stroke="rgba(90,20,20,.18)" stroke-width="2.2" stroke-linecap="round"/>
      </g>

      <!-- right cherry -->
      <g>
        <ellipse cx="86" cy="91" rx="28" ry="29" fill="url(#${uid}-c2)"/>
        <ellipse cx="86" cy="91" rx="28" ry="29" fill="url(#${uid}-gloss)" opacity=".30"/>
        <ellipse cx="86" cy="91" rx="26.5" ry="27.5" fill="none" stroke="#ffd7de" stroke-opacity=".40" stroke-width="1.6"/>
        <ellipse cx="76" cy="80" rx="10.5" ry="7.2" fill="url(#${uid}-hl)" transform="rotate(-12 76 80)"/>
        <ellipse cx="94" cy="77" rx="4.5" ry="2.8" fill="rgba(255,255,255,.52)" transform="rotate(-18 94 77)"/>
        <path d="M71 103c8 9 20 12 31 7" fill="none" stroke="rgba(55,0,10,.24)" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M96 66c-2 2-4 5-5 8" fill="none" stroke="rgba(90,20,20,.18)" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g>`,
    `<radialGradient id="${uid}-c" cx="32%" cy="26%" r="80%">
      <stop offset="0%" stop-color="#fff1f3"/>
      <stop offset="18%" stop-color="#ff8a98"/>
      <stop offset="42%" stop-color="#f0183d"/>
      <stop offset="72%" stop-color="#b80b2a"/>
      <stop offset="100%" stop-color="#5f0414"/>
    </radialGradient>
     <radialGradient id="${uid}-c2" cx="32%" cy="26%" r="80%">
      <stop offset="0%" stop-color="#fff0f2"/>
      <stop offset="18%" stop-color="#ff7f90"/>
      <stop offset="42%" stop-color="#e81438"/>
      <stop offset="72%" stop-color="#ad0a27"/>
      <stop offset="100%" stop-color="#590313"/>
    </radialGradient>
     <linearGradient id="${uid}-leaf" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#c8ff98"/>
      <stop offset="45%" stop-color="#67cb5e"/>
      <stop offset="100%" stop-color="#1f7a35"/>
     </linearGradient>
     <linearGradient id="${uid}-stem" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9be77f"/>
      <stop offset="100%" stop-color="#3d7a35"/>
     </linearGradient>
     <linearGradient id="${uid}-stem2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8bdc73"/>
      <stop offset="100%" stop-color="#356f2f"/>
     </linearGradient>`);

  if (key === 'lemon') return base(`
    <g>
      <!-- small stem + leaf -->
      <path d="M72 24c1.5-6 6-10 11-12" stroke="url(#${uid}-stem)" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M80 15c7-5 16-3 19 4-8 4-15 4-22-1Z" fill="url(#${uid}-leaf)"/>
      <path d="M82 17c4 1 7 3 10 6" stroke="rgba(255,255,255,.45)" stroke-width="1.2" stroke-linecap="round" fill="none"/>

      <!-- lemon body (oval with small pointed tips) -->
      <g transform="translate(0 5)">
        <path d="M12 62
                 C12 43 30 27 56 25
                 C61 23 67 23 72 25
                 C98 27 116 43 116 62
                 C116 81 98 97 72 99
                 C67 101 61 101 56 99
                 C30 97 12 81 12 62 Z" fill="url(#${uid}-l)"/>
        <path d="M12 62
                 C12 43 30 27 56 25
                 C61 23 67 23 72 25
                 C98 27 116 43 116 62
                 C116 81 98 97 72 99
                 C67 101 61 101 56 99
                 C30 97 12 81 12 62 Z" fill="url(#${uid}-gloss)" opacity=".22"/>
        <path d="M12 62
                 C12 43 30 27 56 25
                 C61 23 67 23 72 25
                 C98 27 116 43 116 62
                 C116 81 98 97 72 99
                 C67 101 61 101 56 99
                 C30 97 12 81 12 62 Z" fill="none" stroke="#fff4a8" stroke-opacity=".45" stroke-width="1.6"/>

        <!-- small end tips -->
        <path d="M12 62c2.5-2.5 6-4 10-4.2" fill="none" stroke="#dca61d" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M116 62c-2.5-2.5-6-4-10-4.2" fill="none" stroke="#dca61d" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="18.5" cy="62" rx="3.2" ry="2.4" fill="#f2c94a" opacity=".75"/>
        <ellipse cx="109.5" cy="62" rx="3.2" ry="2.4" fill="#e3ad28" opacity=".7"/>

        <!-- subtle peel texture -->
        <g stroke="rgba(200,140,10,.12)" stroke-width="1" stroke-linecap="round" fill="none">
          <path d="M36 47c10-8 24-12 38-12"/><path d="M42 82c10 6 24 7 36 4"/><path d="M86 48c4 4 7 9 9 14"/>
        </g>
        <g fill="rgba(255,246,180,.16)">
          <circle cx="44" cy="56" r="1"/><circle cx="58" cy="48" r="0.9"/><circle cx="74" cy="48" r="0.9"/><circle cx="88" cy="56" r="1"/><circle cx="90" cy="70" r="0.9"/><circle cx="76" cy="82" r="0.9"/><circle cx="58" cy="84" r="0.9"/><circle cx="44" cy="76" r="0.9"/>
        </g>

        <!-- soft highlight / depth -->
        <ellipse cx="48" cy="50" rx="18" ry="9" fill="rgba(255,255,255,.48)" transform="rotate(-12 48 50)"/>
        <ellipse cx="84" cy="80" rx="14" ry="6" fill="rgba(170,105,0,.10)" transform="rotate(-10 84 80)"/>
        <path d="M38 83c12 8 26 11 40 8 7-1 14-4 20-8" fill="none" stroke="rgba(170,105,0,.14)" stroke-width="3" stroke-linecap="round"/>
      </g>
    </g>`,
    `<linearGradient id="${uid}-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b4f08a"/><stop offset="100%" stop-color="#3f9d46"/></linearGradient>
     <linearGradient id="${uid}-stem" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a6d77a"/><stop offset="100%" stop-color="#6f9340"/></linearGradient>
     <radialGradient id="${uid}-l" cx="34%" cy="30%" r="82%">
      <stop offset="0%" stop-color="#fffff3"/>
      <stop offset="18%" stop-color="#fff86f"/>
      <stop offset="45%" stop-color="#ffe23a"/>
      <stop offset="75%" stop-color="#f2b90f"/>
      <stop offset="100%" stop-color="#c97800"/>
     </radialGradient>`);

  if (key === 'grape') return base(`
    <g>
      <!-- stem / leaf -->
      <path d="M68 18v18" stroke="url(#${uid}-stem)" stroke-width="6.8" stroke-linecap="round"/>
      <path d="M69 20c12-10 30-8 34 6-13 9-25 7-34-2Z" fill="url(#${uid}-leaf)"/>
      <path d="M74 22c8 1 14 4 19 9" stroke="rgba(255,255,255,.5)" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="M69 20c12-10 30-8 34 6-13 9-25 7-34-2Z" fill="none" stroke="#dfffcc" stroke-opacity=".35" stroke-width="1.1"/>

      <!-- berries -->
      <g fill="url(#${uid}-g)" stroke="#ecd8ff" stroke-opacity=".30" stroke-width="1">
        <circle cx="64" cy="42" r="13.2"/>
        <circle cx="45" cy="54" r="13.2"/>
        <circle cx="64" cy="57" r="13.2"/>
        <circle cx="83" cy="54" r="13.2"/>
        <circle cx="39" cy="71" r="13.2"/>
        <circle cx="58" cy="73" r="13.2"/>
        <circle cx="77" cy="73" r="13.2"/>
        <circle cx="96" cy="71" r="13.2"/>
        <circle cx="50" cy="90" r="12.2"/>
        <circle cx="69" cy="92" r="12.2"/>
        <circle cx="88" cy="90" r="12.2"/>
      </g>

      <!-- berry gloss / depth -->
      <g fill="url(#${uid}-gloss)" opacity=".22">
        <circle cx="64" cy="42" r="13.2"/><circle cx="45" cy="54" r="13.2"/><circle cx="64" cy="57" r="13.2"/><circle cx="83" cy="54" r="13.2"/>
        <circle cx="39" cy="71" r="13.2"/><circle cx="58" cy="73" r="13.2"/><circle cx="77" cy="73" r="13.2"/><circle cx="96" cy="71" r="13.2"/>
        <circle cx="50" cy="90" r="12.2"/><circle cx="69" cy="92" r="12.2"/><circle cx="88" cy="90" r="12.2"/>
      </g>
      <g fill="url(#${uid}-hl)">
        <ellipse cx="59" cy="36" rx="5.2" ry="3.8" transform="rotate(-20 59 36)"/>
        <ellipse cx="40" cy="48" rx="5.2" ry="3.8" transform="rotate(-20 40 48)"/>
        <ellipse cx="59" cy="51" rx="5.0" ry="3.6" transform="rotate(-20 59 51)"/>
        <ellipse cx="78" cy="48" rx="5.0" ry="3.6" transform="rotate(-20 78 48)"/>
        <ellipse cx="34" cy="65" rx="4.8" ry="3.4" transform="rotate(-20 34 65)"/>
        <ellipse cx="53" cy="67" rx="4.8" ry="3.4" transform="rotate(-20 53 67)"/>
        <ellipse cx="72" cy="67" rx="4.8" ry="3.4" transform="rotate(-20 72 67)"/>
        <ellipse cx="45" cy="84" rx="4.4" ry="3.1" transform="rotate(-20 45 84)"/>
        <ellipse cx="64" cy="86" rx="4.4" ry="3.1" transform="rotate(-20 64 86)"/>
      </g>
      <path d="M98 63c2 9-2 23-11 31" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="3" stroke-linecap="round"/>
    </g>`,
    `<radialGradient id="${uid}-g" cx="32%" cy="24%" r="80%">
      <stop offset="0%" stop-color="#f7ebff"/>
      <stop offset="22%" stop-color="#d58cff"/>
      <stop offset="55%" stop-color="#8a3fd0"/>
      <stop offset="100%" stop-color="#43106f"/>
     </radialGradient>
     <linearGradient id="${uid}-leaf" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#b6f28f"/>
      <stop offset="50%" stop-color="#63c45a"/>
      <stop offset="100%" stop-color="#2c8b3f"/>
     </linearGradient>
     <linearGradient id="${uid}-stem" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a06d3d"/>
      <stop offset="100%" stop-color="#5f3518"/>
     </linearGradient>`);

  if (key === 'melon') return base(`
    <g>
      <!-- rind -->
      <path d="M14 50c20 44 80 44 100 0l9 11c-22 52-96 52-118 0l9-11Z" fill="url(#${uid}-rind)"/>
      <path d="M14 50c20 44 80 44 100 0l9 11c-22 52-96 52-118 0l9-11Z" fill="url(#${uid}-gloss)" opacity=".16"/>
      <path d="M18 54c18 38 74 38 92 0" fill="none" stroke="rgba(220,255,210,.22)" stroke-width="2.5"/>

      <!-- flesh -->
      <path d="M22 53c17 37 67 37 84 0" fill="url(#${uid}-m)"/>
      <path d="M22 53c17 37 67 37 84 0" fill="none" stroke="#ffe0e5" stroke-opacity=".45" stroke-width="1.6"/>
      <path d="M28 56c14 30 58 30 72 0" fill="none" stroke="rgba(255,255,255,.20)" stroke-width="3"/>

      <!-- juicy depth -->
      <path d="M30 84c16 14 52 14 68 0" fill="none" stroke="rgba(90,0,20,.16)" stroke-width="4.2" stroke-linecap="round"/>
      <ellipse cx="48" cy="59" rx="14" ry="6.2" fill="rgba(255,255,255,.30)" transform="rotate(-10 48 59)"/>

      <!-- seeds -->
      <g fill="#1a1418">
        <ellipse cx="39" cy="64" rx="3.5" ry="5.6" transform="rotate(-18 39 64)"/>
        <ellipse cx="55" cy="60" rx="3.5" ry="5.6" transform="rotate(10 55 60)"/>
        <ellipse cx="73" cy="60" rx="3.5" ry="5.6" transform="rotate(-10 73 60)"/>
        <ellipse cx="89" cy="64" rx="3.5" ry="5.6" transform="rotate(18 89 64)"/>
        <ellipse cx="48" cy="77" rx="3.3" ry="5.2" transform="rotate(14 48 77)"/>
        <ellipse cx="64" cy="74" rx="3.3" ry="5.2" transform="rotate(-3 64 74)"/>
        <ellipse cx="80" cy="77" rx="3.3" ry="5.2" transform="rotate(-14 80 77)"/>
        <ellipse cx="56" cy="88" rx="3.0" ry="4.8" transform="rotate(16 56 88)"/>
        <ellipse cx="72" cy="88" rx="3.0" ry="4.8" transform="rotate(-16 72 88)"/>
      </g>
      <!-- tiny seed highlights -->
      <g fill="rgba(255,255,255,.18)">
        <ellipse cx="38" cy="62" rx="0.9" ry="1.8" transform="rotate(-18 38 62)"/>
        <ellipse cx="54" cy="58" rx="0.9" ry="1.8" transform="rotate(10 54 58)"/>
        <ellipse cx="72" cy="58" rx="0.9" ry="1.8" transform="rotate(-10 72 58)"/>
      </g>
    </g>`,
    `<linearGradient id="${uid}-rind" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a6f07f"/>
      <stop offset="35%" stop-color="#4ec45f"/>
      <stop offset="70%" stop-color="#2a8e45"/>
      <stop offset="100%" stop-color="#155f2d"/>
     </linearGradient>
     <linearGradient id="${uid}-m" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffb9c5"/>
      <stop offset="35%" stop-color="#ff5f78"/>
      <stop offset="70%" stop-color="#ea2748"/>
      <stop offset="100%" stop-color="#b91332"/>
     </linearGradient>`);

  if (key === 'clover') return base(`
    <g>
      <!-- stem -->
      <path d="M64 74v29" stroke="url(#${uid}-stem)" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M64 87c-10 6-18 14-25 23" stroke="url(#${uid}-stem)" stroke-width="6.5" stroke-linecap="round" fill="none"/>

      <!-- leaves -->
      <g fill="url(#${uid}-cl)" stroke="#e6ffd8" stroke-opacity=".40" stroke-width="1.2">
        <circle cx="64" cy="35" r="19.5"/>
        <circle cx="43" cy="56" r="19.5"/>
        <circle cx="85" cy="56" r="19.5"/>
        <circle cx="64" cy="75" r="19.5"/>
      </g>
      <!-- glossy/plastic top layer -->
      <g fill="url(#${uid}-gloss)" opacity=".28">
        <circle cx="64" cy="35" r="19.5"/><circle cx="43" cy="56" r="19.5"/><circle cx="85" cy="56" r="19.5"/><circle cx="64" cy="75" r="19.5"/>
      </g>

      <!-- center folds -->
      <path d="M64 25v50M40 56h48" stroke="rgba(10,55,20,.18)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M64 56l-13-13M64 56l13-13M64 56l-13 13M64 56l13 13" stroke="rgba(255,255,255,.10)" stroke-width="1.6" stroke-linecap="round"/>

      <!-- lucky golden highlights -->
      <ellipse cx="56" cy="31" rx="7" ry="9" fill="rgba(255,255,255,.38)" transform="rotate(-18 56 31)"/>
      <ellipse cx="37" cy="52" rx="6.2" ry="8.2" fill="rgba(255,255,255,.26)" transform="rotate(-18 37 52)"/>
      <ellipse cx="78" cy="52" rx="5.5" ry="7.2" fill="rgba(255,245,190,.18)" transform="rotate(-18 78 52)"/>
      <path d="M49 41c4-5 10-8 16-8" fill="none" stroke="rgba(255,230,140,.42)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M75 70c4-2 7-6 9-11" fill="none" stroke="rgba(255,220,120,.18)" stroke-width="2.2" stroke-linecap="round"/>

      <!-- subtle outer rim for value -->
      <path d="M64 15.5c10.8 0 19.5 8.7 19.5 19.5 0 .3 0 .6-.1 1A19.5 19.5 0 0 1 104.5 56 19.5 19.5 0 0 1 83.4 76.1c.1.5.1 1 .1 1.4A19.5 19.5 0 1 1 44.5 77.5 19.5 19.5 0 0 1 23.5 56 19.5 19.5 0 0 1 44.6 36c0-.3-.1-.7-.1-1A19.5 19.5 0 0 1 64 15.5Z" fill="none" stroke="rgba(255,235,170,.12)" stroke-width="1.4"/>
    </g>`,
    `<radialGradient id="${uid}-cl" cx="35%" cy="28%" r="82%">
      <stop offset="0%" stop-color="#e8ffe0"/>
      <stop offset="25%" stop-color="#93ef7f"/>
      <stop offset="58%" stop-color="#39ad4d"/>
      <stop offset="100%" stop-color="#17662b"/>
     </radialGradient>
     <linearGradient id="${uid}-stem" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#86da70"/>
      <stop offset="100%" stop-color="#2d7c3e"/>
     </linearGradient>`);

  if (key === 'bell') return base(`
    <g>
      <!-- top knob / hanger -->
      <path d="M64 16c-5 0-8 3-8 7 0 2 1 4 3 5v4h10v-4c2-1 3-3 3-5 0-4-3-7-8-7Z" fill="url(#${uid}-cap)"/>
      <rect x="57" y="29" width="14" height="6" rx="2.5" fill="url(#${uid}-cap2)"/>

      <!-- bell body -->
      <path d="M64 34c-24 2-36 21-40 50l-10 18h100l-10-18c-4-29-16-48-40-50Z" fill="url(#${uid}-b)"/>
      <path d="M64 34c-24 2-36 21-40 50l-10 18h100l-10-18c-4-29-16-48-40-50Z" fill="url(#${uid}-gloss)" opacity=".28"/>
      <path d="M64 34c-24 2-36 21-40 50l-10 18h100l-10-18c-4-29-16-48-40-50Z" fill="none" stroke="#fff4c2" stroke-opacity=".55" stroke-width="1.6"/>

      <!-- inner rim / depth -->
      <path d="M28 96h72" stroke="rgba(70,40,0,.18)" stroke-width="3.2"/>
      <path d="M34 90h60" stroke="rgba(255,235,170,.18)" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M27 82c2-20 9-35 23-43" fill="none" stroke="rgba(255,250,220,.18)" stroke-width="2.8" stroke-linecap="round"/>

      <!-- highlights / shadows -->
      <ellipse cx="47" cy="54" rx="11.5" ry="20" fill="rgba(255,255,255,.42)" transform="rotate(-10 47 54)"/>
      <ellipse cx="78" cy="72" rx="7" ry="14" fill="rgba(120,70,0,.10)" transform="rotate(-8 78 72)"/>
      <path d="M41 89c11 4 35 4 46 0" fill="none" stroke="rgba(120,70,0,.22)" stroke-width="3.4" stroke-linecap="round"/>

      <!-- clapper -->
      <path d="M56 98h16" stroke="rgba(90,55,0,.25)" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="64" cy="104" rx="12" ry="8.5" fill="url(#${uid}-clapper)"/>
      <ellipse cx="60" cy="101" rx="4.5" ry="2.8" fill="rgba(255,255,255,.35)"/>
    </g>`,
    `<linearGradient id="${uid}-b" x1="26" y1="24" x2="100" y2="104" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fffbe3"/>
      <stop offset="20%" stop-color="#ffe985"/>
      <stop offset="48%" stop-color="#f2c044"/>
      <stop offset="75%" stop-color="#d8921f"/>
      <stop offset="100%" stop-color="#9d5d0c"/>
     </linearGradient>
     <linearGradient id="${uid}-cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff1a8"/><stop offset="100%" stop-color="#c98a1e"/>
     </linearGradient>
     <linearGradient id="${uid}-cap2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffe57a"/><stop offset="100%" stop-color="#b87418"/>
     </linearGradient>
     <radialGradient id="${uid}-clapper" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#fff3b8"/><stop offset="100%" stop-color="#a96810"/>
     </radialGradient>`);

  if (key === 'bar') return base(`
    <g>
      <!-- outer gold frame -->
      <rect x="8" y="34" width="112" height="60" rx="18" fill="url(#${uid}-frame)"/>
      <rect x="12" y="38" width="104" height="52" rx="14" fill="url(#${uid}-barbg)"/>
      <rect x="12" y="38" width="104" height="52" rx="14" fill="url(#${uid}-gloss)" opacity=".18"/>

      <!-- inner gold border -->
      <rect x="18" y="44" width="92" height="40" rx="10" fill="none" stroke="url(#${uid}-innerframe)" stroke-width="3.2"/>
      <rect x="20.5" y="46.5" width="87" height="35" rx="8.5" fill="none" stroke="rgba(255,245,200,.22)" stroke-width="1"/>

      <!-- rivets / classic casino details -->
      <g fill="url(#${uid}-rivet)">
        <circle cx="26" cy="50" r="3"/><circle cx="102" cy="50" r="3"/>
        <circle cx="26" cy="78" r="3"/><circle cx="102" cy="78" r="3"/>
      </g>
      <g fill="rgba(255,255,255,.55)">
        <circle cx="25.2" cy="49.2" r="1"/><circle cx="101.2" cy="49.2" r="1"/>
        <circle cx="25.2" cy="77.2" r="1"/><circle cx="101.2" cy="77.2" r="1"/>
      </g>

      <!-- BAR text -->
      <text x="64" y="76" text-anchor="middle" fill="url(#${uid}-bartxt)" font-family="Arial Black, Impact, Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="3">BAR</text>
      <text x="64" y="76" text-anchor="middle" fill="none" stroke="rgba(90,20,0,.35)" stroke-width="1.2" font-family="Arial Black, Impact, Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="3">BAR</text>
      <text x="64" y="76" text-anchor="middle" fill="none" stroke="rgba(255,245,210,.28)" stroke-width="0.7" font-family="Arial Black, Impact, Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="3">BAR</text>

      <!-- plastic gloss -->
      <ellipse cx="46" cy="49" rx="22" ry="6.5" fill="rgba(255,255,255,.18)"/>
      <path d="M24 84c16 4 64 4 80 0" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2.5" stroke-linecap="round"/>
    </g>`,
    `<linearGradient id="${uid}-frame" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff2b8"/><stop offset="45%" stop-color="#e8b84e"/><stop offset="100%" stop-color="#a86a16"/>
     </linearGradient>
     <linearGradient id="${uid}-barbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d84a4a"/><stop offset="45%" stop-color="#b81f2a"/><stop offset="100%" stop-color="#6f0d18"/>
     </linearGradient>
     <linearGradient id="${uid}-innerframe" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff3c0"/><stop offset="50%" stop-color="#efc45d"/><stop offset="100%" stop-color="#b87920"/>
     </linearGradient>
     <linearGradient id="${uid}-bartxt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff9d8"/><stop offset="40%" stop-color="#f3cf63"/><stop offset="100%" stop-color="#c98922"/>
     </linearGradient>
     <radialGradient id="${uid}-rivet" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#fff6cf"/><stop offset="100%" stop-color="#c98a24"/>
     </radialGradient>`);

  if (key === 'seven') return base(`
    <g>
      <!-- outer gold plate for value -->
      <path d="M24 16h80v24L69 114H37l37-72H24V16Z" fill="url(#${uid}-gold)" transform="translate(2 2)"/>
      <path d="M24 16h80v24L69 114H37l37-72H24V16Z" fill="rgba(0,0,0,.18)" transform="translate(2 5)"/>

      <!-- main red 7 -->
      <path d="M24 16h80v24L69 114H37l37-72H24V16Z" fill="url(#${uid}-7)"/>
      <path d="M24 16h80v24L69 114H37l37-72H24V16Z" fill="url(#${uid}-gloss)" opacity=".24"/>
      <path d="M24 16h80v24L69 114H37l37-72H24V16Z" fill="none" stroke="url(#${uid}-goldstroke)" stroke-width="3.2" stroke-linejoin="round"/>

      <!-- inner highlight edge -->
      <path d="M30 22h68L64 106" fill="none" stroke="rgba(255,255,255,.40)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M33 23h48" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="2.4" stroke-linecap="round"/>

      <!-- glossy shine -->
      <ellipse cx="55" cy="36" rx="16" ry="7" fill="rgba(255,255,255,.30)" transform="rotate(-14 55 36)"/>
      <path d="M78 34l-18 56" fill="none" stroke="rgba(255,220,220,.16)" stroke-width="5" stroke-linecap="round"/>

      <!-- depth shadow -->
      <path d="M44 108h18" fill="none" stroke="rgba(60,0,0,.18)" stroke-width="3" stroke-linecap="round"/>
    </g>`,
    `<linearGradient id="${uid}-7" x1="18" y1="12" x2="106" y2="118" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffb8c0"/>
      <stop offset="20%" stop-color="#ff4f63"/>
      <stop offset="52%" stop-color="#e3122f"/>
      <stop offset="100%" stop-color="#6d0614"/>
     </linearGradient>
     <linearGradient id="${uid}-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff3bf"/><stop offset="45%" stop-color="#efc45a"/><stop offset="100%" stop-color="#b06f14"/>
     </linearGradient>
     <linearGradient id="${uid}-goldstroke" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff7cf"/><stop offset="45%" stop-color="#f1c95f"/><stop offset="100%" stop-color="#c8871f"/>
     </linearGradient>`);

  if (key === 'diamond') return base(`
    <g>
      <!-- outer diamond -->
      <path d="M30 22h68l24 30-58 64L6 52l24-30Z" fill="url(#${uid}-d)"/>
      <path d="M30 22h68l24 30-58 64L6 52l24-30Z" fill="url(#${uid}-gloss)" opacity=".16"/>
      <path d="M30 22h68l24 30-58 64L6 52l24-30Z" fill="none" stroke="#dffbff" stroke-opacity=".7" stroke-width="1.6"/>

      <!-- top facets -->
      <path d="M30 22l14 30H6l24-30Z" fill="rgba(255,255,255,.58)"/>
      <path d="M98 22l24 30H84l14-30Z" fill="rgba(210,248,255,.48)"/>
      <path d="M64 22l10 30H54l10-30Z" fill="rgba(235,252,255,.72)"/>
      <path d="M44 22l10 30H44l-14-30Z" fill="rgba(175,232,255,.35)"/>
      <path d="M84 22l-10 30h10l14-30Z" fill="rgba(170,228,255,.28)"/>

      <!-- middle / pavilion facets -->
      <path d="M6 52h38l20 64L6 52Z" fill="rgba(72,170,220,.28)"/>
      <path d="M122 52H84L64 116l58-64Z" fill="rgba(40,130,185,.30)"/>
      <path d="M44 52h40L64 116 44 52Z" fill="rgba(120,215,245,.22)"/>
      <path d="M44 52l20-30 20 30-20 64-20-64Z" fill="rgba(170,235,255,.18)"/>

      <!-- facet lines -->
      <path d="M6 52h116M30 22l34 94 34-94M44 52l20 64 20-64M64 22v94" stroke="rgba(255,255,255,.34)" stroke-width="1.4"/>
      <path d="M30 22h68" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/>

      <!-- sparkles / reflections -->
      <path d="M24 42l18 4" stroke="rgba(255,255,255,.9)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M38 68l9 18" stroke="rgba(190,245,255,.55)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M84 38l10-2" stroke="rgba(210,250,255,.75)" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="52" cy="44" r="2.2" fill="#ffffff" opacity=".9"/>
      <circle cx="78" cy="60" r="1.7" fill="#d9fbff" opacity=".85"/>
      <path d="M92 74l-8 10" stroke="rgba(0,80,130,.18)" stroke-width="2.5" stroke-linecap="round"/>
    </g>`,
    `<linearGradient id="${uid}-d" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f7ffff"/>
      <stop offset="22%" stop-color="#c9f3ff"/>
      <stop offset="55%" stop-color="#63cfee"/>
      <stop offset="100%" stop-color="#1a74a8"/>
     </linearGradient>`);

  if (key === 'crown') return base(`
    <g>
      <!-- crown body -->
      <path d="M16 96l-10-56 30 22 28-44 28 44 30-22-10 56H16Z" fill="url(#${uid}-cr)"/>
      <path d="M16 96l-10-56 30 22 28-44 28 44 30-22-10 56H16Z" fill="url(#${uid}-gloss)" opacity=".22"/>
      <path d="M16 96l-10-56 30 22 28-44 28 44 30-22-10 56H16Z" fill="none" stroke="url(#${uid}-goldstroke)" stroke-width="2.2" stroke-linejoin="round"/>

      <!-- base band -->
      <rect x="20" y="90" width="88" height="18" rx="7" fill="url(#${uid}-crb)"/>
      <rect x="20" y="90" width="88" height="18" rx="7" fill="none" stroke="rgba(255,242,190,.42)" stroke-width="1.2"/>
      <path d="M28 96h72" stroke="rgba(120,60,0,.18)" stroke-width="2.2" stroke-linecap="round"/>
      <g fill="url(#${uid}-gemw)" opacity=".95">
        <circle cx="36" cy="99" r="2.2"/><circle cx="52" cy="99" r="2.2"/><circle cx="76" cy="99" r="2.2"/><circle cx="92" cy="99" r="2.2"/>
      </g>

      <!-- top ornaments -->
      <circle cx="16" cy="40" r="7" fill="url(#${uid}-gemw)"/>
      <circle cx="64" cy="18" r="8" fill="url(#${uid}-gemw)"/>
      <circle cx="112" cy="40" r="7" fill="url(#${uid}-gemw)"/>
      <circle cx="16" cy="40" r="7" fill="none" stroke="rgba(255,248,210,.6)" stroke-width="1"/>
      <circle cx="64" cy="18" r="8" fill="none" stroke="rgba(255,248,210,.6)" stroke-width="1"/>
      <circle cx="112" cy="40" r="7" fill="none" stroke="rgba(255,248,210,.6)" stroke-width="1"/>

      <!-- jewels -->
      <path d="M42 78l-7-10 7-10 7 10-7 10Z" fill="url(#${uid}-gemr)"/>
      <path d="M64 72l-8-12 8-12 8 12-8 12Z" fill="url(#${uid}-gemb)"/>
      <path d="M86 78l-7-10 7-10 7 10-7 10Z" fill="url(#${uid}-gemg)"/>
      <path d="M42 78l-7-10 7-10 7 10-7 10Z" fill="none" stroke="rgba(255,220,220,.45)" stroke-width="1"/>
      <path d="M64 72l-8-12 8-12 8 12-8 12Z" fill="none" stroke="rgba(220,240,255,.45)" stroke-width="1"/>
      <path d="M86 78l-7-10 7-10 7 10-7 10Z" fill="none" stroke="rgba(220,255,225,.45)" stroke-width="1"/>

      <!-- metal details / highlights -->
      <path d="M26 86l10-36 10 16 18-30 18 30 10-16 10 36" fill="none" stroke="rgba(120,60,0,.16)" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="40" cy="52" rx="12" ry="6.8" fill="rgba(255,255,255,.30)" transform="rotate(-10 40 52)"/>
      <ellipse cx="84" cy="58" rx="8" ry="4.5" fill="rgba(255,255,255,.16)" transform="rotate(-10 84 58)"/>
      <path d="M58 26l6-8 6 8" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.6" stroke-linecap="round"/>
    </g>`,
    `<linearGradient id="${uid}-cr" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffce8"/>
      <stop offset="24%" stop-color="#ffe37e"/>
      <stop offset="56%" stop-color="#f0b33a"/>
      <stop offset="100%" stop-color="#b86a12"/>
     </linearGradient>
     <linearGradient id="${uid}-crb" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8d972"/><stop offset="100%" stop-color="#c9851f"/>
     </linearGradient>
     <linearGradient id="${uid}-goldstroke" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff6c8"/><stop offset="50%" stop-color="#f2ca62"/><stop offset="100%" stop-color="#d08a1f"/>
     </linearGradient>
     <radialGradient id="${uid}-gemr" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#ffd7dc"/><stop offset="100%" stop-color="#d83a4a"/></radialGradient>
     <radialGradient id="${uid}-gemb" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#def3ff"/><stop offset="100%" stop-color="#3f93e6"/></radialGradient>
     <radialGradient id="${uid}-gemg" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#defbe0"/><stop offset="100%" stop-color="#43bc5c"/></radialGradient>
     <radialGradient id="${uid}-gemw" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#fffef6"/><stop offset="100%" stop-color="#f0d97a"/></radialGradient>`);

  if (key === 'wild') return base(`
    <g>
      <!-- radiant backdrop -->
      <path d="M64 10l8 12 14-4-2 14 14 4-10 10 10 10-14 4 2 14-14-4-8 12-8-12-14 4 2-14-14-4 10-10-10-10 14-4-2-14 14 4 8-12Z" fill="url(#${uid}-burst)" opacity=".95"/>
      <path d="M64 10l8 12 14-4-2 14 14 4-10 10 10 10-14 4 2 14-14-4-8 12-8-12-14 4 2-14-14-4 10-10-10-10 14-4-2-14 14 4 8-12Z" fill="none" stroke="rgba(255,240,180,.35)" stroke-width="1.2"/>

      <!-- golden plaque -->
      <rect x="10" y="38" width="108" height="56" rx="20" fill="url(#${uid}-gold)"/>
      <rect x="10" y="38" width="108" height="56" rx="20" fill="url(#${uid}-gloss)" opacity=".22"/>
      <rect x="15" y="43" width="98" height="46" rx="16" fill="none" stroke="rgba(90,45,0,.28)" stroke-width="2.2"/>
      <rect x="18" y="46" width="92" height="40" rx="13" fill="url(#${uid}-inner)"/>
      <rect x="18" y="46" width="92" height="40" rx="13" fill="none" stroke="rgba(255,246,210,.55)" stroke-width="1.6"/>

      <!-- corner accents -->
      <path d="M24 52h10M24 52v10M104 52H94M104 52v10M24 80h10M24 80V70M104 80H94M104 80V70" stroke="rgba(255,236,170,.55)" stroke-width="1.8" stroke-linecap="round"/>

      <!-- WILD text -->
      <text x="64" y="74" text-anchor="middle" fill="url(#${uid}-wtxt)" font-family="Arial Black, Impact, Arial, sans-serif" font-weight="900" font-size="28" letter-spacing="1.5">WILD</text>
      <text x="64" y="74" text-anchor="middle" fill="none" stroke="rgba(70,35,0,.35)" stroke-width="1.1" font-family="Arial Black, Impact, Arial, sans-serif" font-weight="900" font-size="28" letter-spacing="1.5">WILD</text>
      <text x="64" y="74" text-anchor="middle" fill="none" stroke="rgba(255,250,220,.25)" stroke-width="0.6" font-family="Arial Black, Impact, Arial, sans-serif" font-weight="900" font-size="28" letter-spacing="1.5">WILD</text>

      <!-- elegant highlights -->
      <ellipse cx="44" cy="51" rx="22" ry="6" fill="rgba(255,255,255,.34)"/>
      <path d="M26 86c20 4 56 4 76 0" fill="none" stroke="rgba(100,55,0,.14)" stroke-width="2.4" stroke-linecap="round"/>
    </g>`,
    `<linearGradient id="${uid}-burst" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff0a8"/><stop offset="100%" stop-color="#d08a1a"/>
     </linearGradient>
     <linearGradient id="${uid}-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff8d8"/><stop offset="30%" stop-color="#f4cf63"/><stop offset="65%" stop-color="#d99624"/><stop offset="100%" stop-color="#9d5d10"/>
     </linearGradient>
     <linearGradient id="${uid}-inner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5a4722"/><stop offset="45%" stop-color="#2c2114"/><stop offset="100%" stop-color="#17120d"/>
     </linearGradient>
     <linearGradient id="${uid}-wtxt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffbe3"/><stop offset="40%" stop-color="#f7d96a"/><stop offset="100%" stop-color="#d89a24"/>
     </linearGradient>`);

  if (key === 'scatter') return base(`
    <g>
      <!-- outer star -->
      <path d="M64 10l16 35 39 4-29 25 8 40-34-21-34 21 8-40-29-25 39-4 16-35Z" fill="url(#${uid}-sc)"/>
      <path d="M64 10l16 35 39 4-29 25 8 40-34-21-34 21 8-40-29-25 39-4 16-35Z" fill="url(#${uid}-gloss)" opacity=".22"/>
      <path d="M64 10l16 35 39 4-29 25 8 40-34-21-34 21 8-40-29-25 39-4 16-35Z" fill="none" stroke="url(#${uid}-scstroke)" stroke-width="2" stroke-linejoin="round"/>

      <!-- inner star facet -->
      <path d="M64 30l10 22 24 2-18 16 5 24-21-12-21 12 5-24-18-16 24-2 10-22Z" fill="rgba(255,255,255,.20)"/>
      <path d="M64 30l10 22 24 2-18 16 5 24-21-12-21 12 5-24-18-16 24-2 10-22Z" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.2"/>

      <!-- highlights -->
      <ellipse cx="50" cy="36" rx="10.5" ry="5.5" fill="rgba(255,255,255,.62)" transform="rotate(-20 50 36)"/>
      <path d="M92 52l10 1-8 7" fill="none" stroke="rgba(255,255,255,.30)" stroke-width="2" stroke-linecap="round"/>
      <path d="M46 88l18-10 18 10" fill="none" stroke="rgba(120,60,0,.12)" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="64" cy="58" r="3" fill="rgba(255,255,255,.25)"/>
    </g>`,
    `<radialGradient id="${uid}-sc" cx="38%" cy="28%" r="78%">
      <stop offset="0%" stop-color="#fffde8"/>
      <stop offset="28%" stop-color="#ffe97a"/>
      <stop offset="62%" stop-color="#f2b31f"/>
      <stop offset="100%" stop-color="#b85f00"/>
     </radialGradient>
     <linearGradient id="${uid}-scstroke" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff7c8"/><stop offset="100%" stop-color="#e0a020"/>
     </linearGradient>`);

  if (key === 'hammer_sickle') return base(`
    <g>
      <!-- emblem base -->
      <circle cx="64" cy="64" r="52" fill="url(#${uid}-bg)"/>
      <circle cx="64" cy="64" r="52" fill="url(#${uid}-gloss)" opacity=".14"/>
      <circle cx="64" cy="64" r="49" fill="none" stroke="url(#${uid}-rim)" stroke-width="2.4"/>
      <circle cx="64" cy="64" r="44" fill="none" stroke="rgba(255,230,170,.12)" stroke-width="1.5"/>

      <!-- symbol -->
      <path d="M82 26c15 4 26 18 26 34 0 22-18 40-40 40-10 0-19-4-26-10l5-5c6 5 13 8 21 8 18 0 33-15 33-33 0-13-8-24-20-29l1-5Z" fill="url(#${uid}-hs)"/>
      <path d="M84 28c12 4 20 15 20 28 0 18-14 32-32 32-7 0-14-2-19-6" fill="none" stroke="rgba(255,255,255,.24)" stroke-width="3" stroke-linecap="round"/>
      <path d="M36 84 L73 47 L80 54 L43 91 Z" fill="url(#${uid}-hs2)"/>
      <path d="M58 33 L88 33 L88 45 L58 45 Z" transform="rotate(-45 73 39)" fill="url(#${uid}-hs2)"/>
      <path d="M34 82l6-6 14 14-6 6z" fill="url(#${uid}-hs2)"/>

      <!-- outlines / polish -->
      <path d="M82 26c15 4 26 18 26 34 0 22-18 40-40 40-10 0-19-4-26-10l5-5c6 5 13 8 21 8 18 0 33-15 33-33 0-13-8-24-20-29l1-5Z" fill="none" stroke="rgba(255,245,200,.22)" stroke-width="1"/>
      <path d="M36 84 L73 47 L80 54 L43 91 Z" fill="none" stroke="rgba(255,245,200,.24)" stroke-width="1"/>
      <path d="M58 33 L88 33 L88 45 L58 45 Z" transform="rotate(-45 73 39)" fill="none" stroke="rgba(255,245,200,.24)" stroke-width="1"/>
      <ellipse cx="50" cy="46" rx="10" ry="6.5" fill="rgba(255,255,255,.12)" transform="rotate(-20 50 46)"/>
    </g>`,
    `<radialGradient id="${uid}-bg" cx="36%" cy="28%" r="78%">
      <stop offset="0%" stop-color="#de5a52"/>
      <stop offset="50%" stop-color="#9a2324"/>
      <stop offset="100%" stop-color="#4a1010"/>
     </radialGradient>
     <linearGradient id="${uid}-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffe9a8"/><stop offset="100%" stop-color="#c98a24"/>
     </linearGradient>
     <linearGradient id="${uid}-hs" x1="30" y1="20" x2="95" y2="100" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fff8d2"/><stop offset="50%" stop-color="#f3cc45"/><stop offset="100%" stop-color="#c88918"/>
     </linearGradient>
     <linearGradient id="${uid}-hs2" x1="20" y1="30" x2="90" y2="95" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fff4c2"/><stop offset="50%" stop-color="#efc243"/><stop offset="100%" stop-color="#c28316"/>
     </linearGradient>`);

  return `<span class="special-symbol-fallback" role="img" aria-label="${name}">${name}</span>`;
}

function renderPaytable() {
  const rows=['cherry','lemon','grape','melon','clover','bell','bar','seven','diamond','crown','wild'];
  $('paytableRows').innerHTML=rows.map(k=>{
    const p=PAY[k]||{};
    return `<div class="pay-row">
      <div class="pay-symbol">
        <span class="pay-symbol-icon">${symbolSvg(k)}</span>
        <span class="pay-symbol-name">${SYMBOL_NAMES[k]}</span>
      </div>
      <div class="pay-val"><span class="pay-val-num">${p[3]||'-'}</span></div>
      <div class="pay-val"><span class="pay-val-num">${p[4]||'-'}</span></div>
      <div class="pay-val best"><span class="pay-val-num">${p[5]||'-'}</span></div>
    </div>`;
  }).join('');
}
function renderLineCards() {
  const total = PAYLINES.length;
  $('lineCards').innerHTML=PAYLINES.map((line,i)=>{
    const pts=line.map((r,c)=>`${c*22+5},${r*9+5}`).join(' ');
    const dots=line.map((r,c)=>`<circle cx="${c*22+5}" cy="${r*9+5}" r="2"/>`).join('');
    const guides=[5,14,23].map(y=>`<line x1="5" y1="${y}" x2="93" y2="${y}" />`).join('');
    return `<div class="line-card active" data-line="${i}" aria-label="Linie ${i+1} aktiv">
      <span class="line-id">L${i+1}</span>
      <svg viewBox="0 0 100 28" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g class="line-guides" stroke="currentColor" stroke-opacity=".10" stroke-width="1">${guides}</g>
        <polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="line-dots" fill="currentColor">${dots}</g>
      </svg>
    </div>`;
  }).join('');
  const kicker = $('linesActiveKicker');
  const summary = $('linesSummaryText');
  const summaryWrap = $('linesSummary');
  if (kicker) kicker.textContent = `${total}/${total}`;
  if (summary) summary.textContent = `Alle ${total} Linien aktiv`;
  if (summaryWrap) summaryWrap.classList.toggle('all-active', true);
}
function renderGrid(highlights=[], opts={}) {
  reelAnimFrames.forEach(id => cancelAnimationFrame(id));
  reelAnimFrames = [];
  clearWinLineOverlay();
  const winMap = new Map();
  let idx = 0;
  highlights.forEach(w => (w.cells||[]).forEach(([c,r]) => { const k=`${c}-${r}`; if(!winMap.has(k)) winMap.set(k, idx++); }));
  const bigWin = !!opts.bigWin;
  const megaWin = !!opts.megaWin;
  const winTier = opts.winTier || (megaWin ? 'mega' : bigWin ? 'big' : (highlights.length ? 'small' : 'none'));
  $('reels').innerHTML=Array.from({length:COLS},(_,c)=>`<div class="reel" data-reel="${c}"><div class="reel-track">${Array.from({length:ROWS},(_,r)=>{
    const k=`${c}-${r}`; const wi=winMap.get(k); const isWin=wi!==undefined;
    const delay=isWin?` style="animation-delay:${wi*55}ms,${.42+wi*0.055}s"`:'';
    const cls = `symbol-cell ${isWin?'winning':''} ${(isWin&&winTier!=='none')?('win-tier-'+winTier):''} ${(isWin&&bigWin)?'big-win':''} ${(isWin&&megaWin)?'mega-win':''}`.trim();
    return `<div class="${cls}" data-cell="${c}-${r}"${delay}>${symbolSvg(state.grid[c][r])}</div>`;
  }).join('')}</div></div>`).join('');
  const cab = document.querySelector('.cabinet-frame');
  if (cab) { cab.classList.toggle('big-win-frame', bigWin && highlights.length>0); cab.classList.toggle('mega-win-frame', megaWin && highlights.length>0); cab.dataset.winTier = (highlights.length ? winTier : 'none'); }
}
function renderRollingGrid(outcome, rollDuration, stagger) {
  // Cancel any previous reel animations
  reelAnimFrames.forEach(id => cancelAnimationFrame(id));
  reelAnimFrames = [];

  // Build initial DOM: enough buffer rows above visible area to allow wrap
  const bufferRows = 4; // extra rows above viewport for seamless wrap
  const visibleRows = ROWS;
  $('reels').innerHTML = Array.from({length: COLS}, (_, c) => {
    const cells = [];
    for (let r = 0; r < visibleRows + bufferRows; r++) {
      const sym = randomGrid()[c][r % ROWS];
      cells.push(`<div class="symbol-cell">${symbolSvg(sym)}</div>`);
    }
    return `<div class="reel" data-reel="${c}"><div class="reel-track">${cells.join('')}</div></div>`;
  }).join('');

  const reels = [...document.querySelectorAll('.reel')];
  const timings = [];
  const now0 = performance.now();

  reels.forEach((reel, i) => {
    const track = reel.querySelector('.reel-track');
    const reelHeight = reel.clientHeight;
    const gap = parseFloat(getComputedStyle(track).rowGap || getComputedStyle(track).gap) || 0;
    const cellHeight = (reelHeight - gap * (visibleRows - 1)) / visibleRows;
    const step = cellHeight + gap;

    // Size all cells
    const allCells = [...track.children];
    allCells.forEach(cell => { cell.style.height = `${cellHeight}px`; cell.style.flex = `0 0 ${cellHeight}px`; });
    track.style.height = `${allCells.length * step - gap}px`;

    const delay = i * stagger;
    const spinDuration = rollDuration + i * (state.turbo ? 60 : 120); // full-speed spin time
    const decelDuration = state.turbo ? 420 : 950; // deceleration to final stop
    const totalDur = delay + spinDuration + decelDuration;
    timings.push(totalDur);

    let offset = 0; // positive = track moved upward
    let started = false;
    let stopping = false;
    let stopStartTime = 0;
    let stopStartOffset = 0;
    let stopTargetOffset = 0;
    let stopped = false;
    let lastTick = 0;

    // Speed: pixels per ms during full spin
    const maxSpeed = state.turbo ? (step * 18) / 1000 : (step * 14) / 1000; // ~14 rows/sec

    const fillRandom = () => {
      // Replace all track cells with random symbols
      const cellsNow = [...track.children];
      cellsNow.forEach(cell => { cell.innerHTML = symbolSvg(randomGrid()[0][0]); });
    };

    const setTrackOffset = (y) => {
      track.style.transition = 'none';
      track.style.transform = `translate3d(0, ${-y}px, 0)`;
    };

    // Pre-fill with random symbols
    const cellsArr = [...track.children];
    cellsArr.forEach(cell => { cell.innerHTML = symbolSvg(randomGrid()[i % COLS][Math.floor(Math.random()*ROWS)]); });
    setTrackOffset(0);

    const tick = (now) => {
      if (stopped) return;
      if (!started) {
        if (now - now0 >= delay) {
          started = true;
          lastTick = now;
          reel.classList.add('spinning');
        } else {
          reelAnimFrames.push(requestAnimationFrame(tick));
          return;
        }
      }

      const dt = Math.min(48, now - lastTick);
      lastTick = now;
      const elapsed = now - now0 - delay;

      if (!stopping && elapsed >= spinDuration) {
        stopping = true;
        stopStartTime = now;
        // Build a long decel strip: bridge current visible rows + random rows + outcome rows
        const decelRows = state.turbo ? 10 : 18;
        const currentCells = [...track.children].map(cell => cell.innerHTML);
        // Keep enough current rows to preserve visual continuity at current offset
        const bridgeCount = Math.max(visibleRows + 2, currentCells.length);
        const bridgeRows = Array.from({length: bridgeCount}, (_, idx) =>
          `<div class="symbol-cell">${currentCells[idx % currentCells.length]}</div>`
        ).join('');
        const randRows = Array.from({length: decelRows}, () =>
          `<div class="symbol-cell">${symbolSvg(NORMAL_POOL[Math.floor(Math.random()*NORMAL_POOL.length)])}</div>`
        ).join('');
        const outcomeCells = outcome[i].map(sym => `<div class="symbol-cell">${symbolSvg(sym)}</div>`).join('');
        track.innerHTML = bridgeRows + randRows + outcomeCells;
        const newCells = [...track.children];
        newCells.forEach(cell => { cell.style.height = `${cellHeight}px`; cell.style.flex = `0 0 ${cellHeight}px`; });
        track.style.height = `${newCells.length * step - gap}px`;
        stopStartOffset = offset; // continue from current visual position (no jump)
        stopTargetOffset = (bridgeCount + decelRows) * step; // land exactly on outcome rows
        setTrackOffset(offset);
      }

      if (stopping) {
        const t = Math.min(1, (now - stopStartTime) / decelDuration);
        // Smooth deceleration with minimal overshoot
        const p = 1 - t;
        const ease = 1 - Math.pow(p, 4) + Math.sin(t * Math.PI) * 0.015;
        const y = stopStartOffset + (stopTargetOffset - stopStartOffset) * ease;
        // Reduce blur as reel slows (vertical-feel blur)
        const blur = Math.max(0, (1 - ease)) * (state.turbo ? 1.6 : 2.0);
        track.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
        setTrackOffset(y);
        if (t >= 1) {
          stopped = true;
          track.style.filter = '';
          reel.classList.remove('spinning');
          reel.classList.add('landed');
          setTimeout(() => reel.classList.remove('landed'), 260);
          audio('land', .42);
          return;
        }
      } else {
        offset += maxSpeed * dt;
        // recycle rows for endless spin
        while (offset >= step) {
          offset -= step;
          const first = track.firstElementChild;
          if (first) {
            first.innerHTML = symbolSvg(NORMAL_POOL[Math.floor(Math.random()*NORMAL_POOL.length)]);
            track.appendChild(first);
          }
        }
        track.style.filter = state.turbo ? 'blur(1.0px)' : 'blur(0.85px)';
        setTrackOffset(offset);
      }

      reelAnimFrames.push(requestAnimationFrame(tick));
    };

    reelAnimFrames.push(requestAnimationFrame(tick));
  });

  return Math.max(...timings) + 80;
}

function renderLineHighlights(wins, winTier='small') {
  const cards=[...document.querySelectorAll('.line-card')];
  cards.forEach(c=>{
    const on = wins.some(w=>w.line===Number(c.dataset.line));
    c.classList.toggle('active', on);
    c.classList.toggle('win-glow', on);
    c.dataset.winTier = on ? winTier : '';
  });
}

function clearWinLineOverlay(){
  const old = document.getElementById('winLineOverlay');
  if(old) old.remove();
}

function renderWinLineOverlay(wins, winTier='small'){
  clearWinLineOverlay();
  if(!wins || !wins.length) return;
  const host = document.querySelector('.cabinet-inner');
  const reels = host ? host.querySelector('.reels') : null;
  if(!host || !reels) return;
  const hostRect = host.getBoundingClientRect();
  const reelEls = [...reels.querySelectorAll('.reel')];
  if(reelEls.length < 5) return;

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('id','winLineOverlay');
  svg.setAttribute('class',`win-line-overlay tier-${winTier}`);
  svg.setAttribute('viewBox',`0 0 ${Math.max(1,host.clientWidth)} ${Math.max(1,host.clientHeight)}`);
  svg.setAttribute('preserveAspectRatio','none');

  const defs = document.createElementNS(ns,'defs');
  const grad = document.createElementNS(ns,'linearGradient');
  const gid = 'wlg';
  grad.setAttribute('id', gid); grad.setAttribute('x1','0%'); grad.setAttribute('y1','0%'); grad.setAttribute('x2','100%'); grad.setAttribute('y2','0%');
  const stops = [['0%','#fff1bf'],['50%','#f0d27a'],['100%','#d7ae58']];
  stops.forEach(([o,c])=>{ const st=document.createElementNS(ns,'stop'); st.setAttribute('offset',o); st.setAttribute('stop-color',c); grad.appendChild(st); });
  const filter = document.createElementNS(ns,'filter');
  filter.setAttribute('id','wlgGlow');
  const blur = document.createElementNS(ns,'feGaussianBlur'); blur.setAttribute('stdDeviation', winTier==='mega'?'3.5':winTier==='big'?'2.8':'2'); blur.setAttribute('result','b');
  const merge = document.createElementNS(ns,'feMerge');
  const mn1=document.createElementNS(ns,'feMergeNode'); mn1.setAttribute('in','b');
  const mn2=document.createElementNS(ns,'feMergeNode'); mn2.setAttribute('in','SourceGraphic');
  merge.appendChild(mn1); merge.appendChild(mn2); filter.appendChild(blur); filter.appendChild(merge);
  defs.appendChild(grad); defs.appendChild(filter); svg.appendChild(defs);

  const seen = new Set();
  wins.forEach((w, wi)=>{
    if(!w || seen.has(w.line)) return; seen.add(w.line);
    const pattern = PAYLINES[(w.line||1)-1];
    if(!pattern) return;
    const pts = [];
    for(let c=0;c<5;c++){
      const r = pattern[c];
      const cell = host.querySelector(`.symbol-cell[data-cell="${c}-${r}"]`);
      if(!cell) continue;
      const cr = cell.getBoundingClientRect();
      pts.push([cr.left - hostRect.left + cr.width/2, cr.top - hostRect.top + cr.height/2]);
    }
    if(pts.length < 2) return;
    const d = pts.map((p,i)=> (i===0?`M ${p[0].toFixed(1)} ${p[1].toFixed(1)}`:`L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)).join(' ');
    const g = document.createElementNS(ns,'g');
    g.setAttribute('class','win-line-group');
    g.style.animationDelay = `${wi*90}ms`;
    const shadow = document.createElementNS(ns,'path');
    shadow.setAttribute('d',d); shadow.setAttribute('class','win-line-shadow');
    const line = document.createElementNS(ns,'path');
    line.setAttribute('d',d); line.setAttribute('class','win-line-path');
    line.setAttribute('stroke',`url(#${gid})`);
    line.setAttribute('filter','url(#wlgGlow)');
    g.appendChild(shadow); g.appendChild(line);

    // endpoints
    [pts[0], pts[pts.length-1]].forEach((p,pi)=>{
      const dot=document.createElementNS(ns,'circle');
      dot.setAttribute('cx',p[0]); dot.setAttribute('cy',p[1]); dot.setAttribute('r', winTier==='mega'?5.5:4.5);
      dot.setAttribute('class','win-line-dot');
      g.appendChild(dot);
    });
    svg.appendChild(g);
  });

  host.appendChild(svg);
}
function renderUI() {
  $('balanceValue').textContent=fmt(state.balance);$('betValue').textContent=fmt(BETS[state.betIndex]);
  const betDownBtn=$('betDown'), betUpBtn=$('betUp');
  if(betDownBtn){ betDownBtn.style.opacity = state.betIndex <= 0 ? '0.4' : ''; betDownBtn.setAttribute('aria-disabled', state.betIndex <= 0 ? 'true':'false'); }
  if(betUpBtn){ betUpBtn.style.opacity = state.betIndex >= BETS.length-1 ? '0.4' : ''; betUpBtn.setAttribute('aria-disabled', state.betIndex >= BETS.length-1 ? 'true':'false'); }
  const winEl = $('winValue');
  const winMeter = document.querySelector('.win-meter');
  const winTarget = Math.max(0, Math.round(Number(state.lastWin)||0));
  if (winEl) {
    if (winTarget > 0 && state._lastRenderedWin !== winTarget && !state.spinning) {
      if (winEl._countRaf) cancelAnimationFrame(winEl._countRaf);
      const start = performance.now();
      const dur = 420;
      const from = 0;
      if (winMeter) winMeter.classList.add('win-counting');
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const v = Math.round(from + (winTarget - from) * eased);
        winEl.textContent = fmt(v);
        if (t < 1) { winEl._countRaf = requestAnimationFrame(step); }
        else { winEl.textContent = fmt(winTarget); winEl._countRaf = null; }
      };
      winEl._countRaf = requestAnimationFrame(step);
      state._lastRenderedWin = winTarget;
    } else if (winTarget === 0) {
      if (winEl._countRaf) { cancelAnimationFrame(winEl._countRaf); winEl._countRaf = null; }
      winEl.textContent = fmt(0);
      if (winMeter) winMeter.classList.remove('win-counting');
      state._lastRenderedWin = 0;
    } else if (state.spinning) {
      if (winEl._countRaf) { cancelAnimationFrame(winEl._countRaf); winEl._countRaf = null; }
      winEl.textContent = fmt(winTarget);
      state._lastRenderedWin = winTarget;
    } else {
      winEl.textContent = fmt(winTarget);
      state._lastRenderedWin = winTarget;
    }
  }
  $('freeSpinBadge').textContent=state.freeSpins?`${state.freeSpins} FREISPIELE · ×${state.freeMult}`:'';
  $('spinCountLabel').textContent = `${state.spins} ${state.spins === 1 ? 'Spin' : 'Spins'}`;
  const playerName = (state.player||'GAST');
const playerLabelEl = $('playerLabel'); if (playerLabelEl) playerLabelEl.textContent=playerName.toUpperCase()||'GAST';
const topAvatar=$('topAvatar');
if(topAvatar) {
  const initial = (playerName.trim().charAt(0)||'G').toUpperCase();
  const url = (state.avatarUrl||'').trim();
  if (url) {
    topAvatar.innerHTML = `<img src="${escapeHtml(url)}" alt="" class="top-avatar-img" onerror="this.style.display='none';this.parentElement.textContent='${initial}'">`;
  } else {
    topAvatar.textContent = initial;
  }
}
const modeLabelEl = $('modeLabel'); if (modeLabelEl) modeLabelEl.textContent=state.communist?'KOMMUNISMUS EDIT':state.gameOver?'GAME OVER':'STANDARD';
  $('turboBtn').classList.toggle('active',state.turbo);$('autoBtn').classList.toggle('active',state.auto);
  const turboState=$('turboBtn').querySelector('.control-state');if(turboState)turboState.textContent=state.turbo?'AN':'AUS';
  const autoState=$('autoBtn').querySelector('.control-state');if(autoState)autoState.textContent=state.auto?'AN':'AUS';
  $('autoBtn').setAttribute('aria-pressed',String(state.auto));$('turboBtn').setAttribute('aria-pressed',String(state.turbo));
  $('autoBtn').title=state.auto?'Autoplay ist aktiv':'Autoplay ist aus';
  const soundBtn=$('soundBtn');
  if(soundBtn){soundBtn.classList.toggle('active',!state.muted);soundBtn.setAttribute('aria-pressed',String(!state.muted));}
  const soundLabel=$('soundLabel');
  if(soundLabel)soundLabel.textContent=state.muted?'SFX AUS':'SFX AN';
  const musicBtn=$('musicBtn');
  if(musicBtn){musicBtn.classList.toggle('active',!!state.musicEnabled);musicBtn.setAttribute('aria-pressed',String(!!state.musicEnabled));}
  const musicLabel=$('musicLabel');
  if(musicLabel)musicLabel.textContent=state.musicEnabled?'MUSIK AN':'MUSIK AUS';
  $('spinBtn').disabled=state.spinning||state.gameOver;
  renderXpUI(true);
  $('adminBalance').textContent=fmt(state.balance);$('adminPlayer').textContent=state.player||'GAST';$('adminSpins').textContent=state.spins;$('adminMode').textContent=state.communist?'KOMMUNISMUS':state.god?'GOD':'STANDARD';
  const al=$('adminLevel'); if(al) al.textContent = String(Math.max(1, Math.round(Number(state.level)||1)));
  const ax=$('adminXp'); if(ax) ax.textContent = fmt(Math.max(0, Math.round(Number(state.xp)||0)));
const adminToggle=$('adminToggle'); if(adminToggle){ const show=isHeadAdmin(); adminToggle.hidden=!show; adminToggle.style.display = show ? 'inline-flex' : 'none'; adminToggle.setAttribute('aria-hidden', show ? 'false' : 'true'); }
  const as=$('adminSessionState'); if(as) as.textContent = state.spinning ? 'SPINNT' : (state.auto ? 'AUTO' : 'LIVE');
  const cloudConnected = !!(cloud && cloud.enabled && cloud.user);
const ac=$('adminCloudState'); if(ac) ac.textContent = cloudConnected ? 'VERBUNDEN' : 'OFFLINE';
const dot=$('connectionDot'); if(dot) dot.classList.toggle('is-connected', cloudConnected);
  const luckVal = (Number.isFinite(Number(state.luckMult)) ? Number(state.luckMult) : 1);
  const luckSlider = $('luckMultSlider'); if (luckSlider && document.activeElement !== luckSlider) luckSlider.value = String(luckVal);
  const luckLabel = $('luckMultValue'); if (luckLabel) luckLabel.textContent = luckVal.toFixed(1) + 'x';
  if (window.syncLuckUI) window.syncLuckUI();
  $('messageText').textContent=state.lastResult||'Bereit für den nächsten Spin.';
}
function setMessage(msg){state.lastResult=msg;$('messageText').textContent=msg;}
function toast(msg, type='info'){
  const el = $('toast');
  if(!el) return;
  el.textContent = msg;
  el.className = `toast toast-${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ el.classList.remove('show'); }, 3000);
}
let winAnimFrame=null;
function showWinBanner(amount, tier='small'){
  const el=$('winBanner'); if(!el) return;
  const label = tier==='mega' ? 'MEGA GEWINN!' : tier==='big' ? 'GROSSER GEWINN!' : tier==='medium' ? 'STARKER GEWINN!' : 'GEWINN!';
  el.className = `win-banner show tier-${tier}`;
  el.innerHTML = `${label}<small>+${fmt(amount)} COINS</small>`;
  clearTimeout(showWinBanner._t);
  const ms = tier==='mega' ? 2400 : tier==='big' ? 2000 : tier==='medium' ? 1700 : 1300;
  showWinBanner._t = setTimeout(()=>{ el.classList.remove('show'); }, ms);
}
function hideWinBanner(){ const el=$('winBanner'); if(el){ el.classList.remove('show','tier-small','tier-medium','tier-big','tier-mega'); clearTimeout(showWinBanner._t); } }
function animateWinAmount(target, tier='small'){
  if(winAnimFrame) cancelAnimationFrame(winAnimFrame);
  const el=$('winValue'); const meter=document.querySelector('.win-meter');
  if(!el){ state.lastWin=target; return; }
  if(meter) meter.classList.remove('win-flash','tier-small','tier-medium','tier-big','tier-mega');
  const start=performance.now();
  const base = tier==='mega' ? 1800 : tier==='big' ? 1400 : tier==='medium' ? 950 : 550;
  const dur=Math.min(2200, Math.max(450, base));
  const from=0;
  const step=(now)=>{
    const t=Math.min(1,(now-start)/dur);
    const ease=1-Math.pow(1-t,3);
    el.textContent=fmt(Math.round(from + (target-from)*ease));
    if(t<1){ winAnimFrame=requestAnimationFrame(step); }
    else { el.textContent=fmt(target); if(meter){ void meter.offsetWidth; meter.classList.add('win-flash', `tier-${tier}`); } winAnimFrame=null; }
  };
  winAnimFrame=requestAnimationFrame(step);
}
function imageWithFallback(key) {
  const a=ASSETS[key];
  const label=key.replaceAll('_',' ');
  // Try the bundled copy first, then the verified Wikimedia original. If both are
  // unavailable, show a clear photo-loading note instead of an illustrated stand-in.
  return `<span class="portrait-frame"><img class="portrait-photo" src="${a.local}" data-remote="${a.remote}" alt="Echtes Foto: ${label}" loading="eager" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.remote){const u=this.dataset.remote;this.dataset.remote='';this.src=u;}else{this.hidden=true;this.parentElement.classList.add('portrait-unavailable');}"><span class="portrait-missing-label">Foto nicht geladen · Internetverbindung prüfen</span></span>`;
}
function setActiveNav(name){
  document.querySelectorAll('[data-nav]').forEach(btn => {
    const on = !!name && btn.getAttribute('data-nav') === name;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-current', on ? 'page' : 'false');
  });
}

function openModal(html,klass='',opts={}){
  $('modalContent').className=`modal ${klass}`;
  const x = `<button class="modal-x" id="modalXClose" aria-label="Schließen" title="Schließen"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
  $('modalContent').innerHTML = x + html;
  $('modalBackdrop').classList.add('open');
  state.currentModal=klass;
  state.modalBack = typeof opts.back === 'function' ? opts.back : null;
  const mx=$('modalXClose'); if(mx) mx.onclick = () => { audio('click',.2); state.modalBack=null; closeModal(); };
}
function closeModal(){
  const previous=state.currentModal;
  state.modalBack = null;
  if (previous === 'chat-modal') stopChatPolling();
  if (previous === 'leaderboard-modal') setActiveNav(null);
  if (previous === 'chat-modal') setActiveNav(null);
  if (previous === 'settings-modal') setActiveNav(null);
  if (previous === 'leaderboard-modal') { clearInterval(showLeaderboard._timer); }
  jonasSceneTimers.forEach(clearTimeout); jonasSceneTimers=[];
  const player=$('communistTikTokPlayer');
  if(player){player.src='about:blank';}
  if(commieEditTimer){clearInterval(commieEditTimer);commieEditTimer=null;}
  if(finaleTimer){clearInterval(finaleTimer);finaleTimer=null;}
  if(Array.isArray(finaleTimers)){finaleTimers.forEach(t=>{clearTimeout(t);clearInterval(t);}); finaleTimers=[];}
  if(tiktokMessageHandler){window.removeEventListener('message',tiktokMessageHandler);tiktokMessageHandler=null;}
  $('modalBackdrop').classList.remove('open');
  state.currentModal=null;
  // The TikTok player is removed before the game music resumes, avoiding two
  // soundtracks fighting over one another.
  if(previous==='commie-modal' && state.communist && state.musicEnabled && state.audioUnlocked){startMusic('communist_theme');}
}

function showLogin() {
  openModal(`<div class="entry-panel">
    <div class="entry-brand"><span class="entry-monogram">GS</span><span>GambleSpaß <i>·</i> Spielgeld</span></div>
    <div class="entry-rule"></div>
    <div class="entry-copy">
      <p class="entry-kicker">ONLINE-CASINO ZUM SPASS</p>
      <h2>Willkommen.</h2>
      <p>Fünf Walzen, zehn Gewinnlinien und ein paar absurde Sonderrunden. Gespielt wird ausschließlich mit virtuellen Coins.</p>
    </div>
    <div class="entry-form">
      <label for="loginName">Wie heißt du?</label>
      <input id="loginName" maxlength="24" autocomplete="off" placeholder="Spielernamen eingeben">
      <div id="loginError" class="login-error" role="alert"></div>
      <button class="primary-btn login-submit" id="loginContinue">Spiel starten <span aria-hidden="true">→</span></button>
      <small>Dein Spielstand wird lokal in diesem Browser gespeichert.</small>
    </div>
  </div>`, 'login-modal');
  const input=$('loginName');input.focus();
  $('loginContinue').onclick=submitLogin;input.addEventListener('keydown',e=>{if(e.key==='Enter')submitLogin();});
}
function submitLogin() {
  const name=$('loginName')?.value.trim();const err=$('loginError');
  if(!name){if(err)err.textContent='Bitte gib einen Namen ein.';return;}
  if(name.toLowerCase()==='admin'){
    if(err)err.textContent='Dieser Name ist reserviert.';return;
  }
  if (isReservedPlayerName(name)) { if(err) err.textContent='Dieser Name ist reserviert.'; return; }
  if(name.toLowerCase()==='syphon161'){
    // Head-Admin Account: nur mit Passwort
    closeModal();openModal(`<div class="eyebrow">HEAD ADMIN</div><h2>Syphon161 Login</h2><p>Nur für den Head Admin Account.</p><div class="password-field"><span class="password-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/></svg></span><input id="adminPasswordInput" type="password" placeholder="Admin Passwort" autocomplete="current-password"></div><div id="adminLoginError" style="color:#dc9382;font-size:11px;margin-top:8px;min-height:14px"></div><div class="modal-actions"><button class="ghost-btn" id="adminBack">ZURÜCK</button><button class="primary-btn" id="adminLoginGo">ENTSPERREN</button></div>`);
    $('adminBack').onclick=showLogin;
    $('adminLoginGo').onclick=()=>{
      if($('adminPasswordInput').value===ADMIN_PASSWORD){
        state.player='Syphon161';
        state.admin=true;
        state.isHeadAdmin=true;
        if (cloud && cloud.user) setHeadAdminId(cloud.user.id);
        state.balance=Math.max(state.balance,START_COINS);
        state.jonasEnabled=false;
        save();closeModal();renderUI();openAdminDrawer();
        try{ if(cloud&&cloud.user) cloud.pushSave(); }catch(_){}
      } else $('adminLoginError').textContent='Passwort stimmt nicht.';
    };
    $('adminPasswordInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('adminLoginGo').click();});
    setTimeout(()=>{try{$('adminPasswordInput').focus();}catch(_){}},50);
    return;
  }
  state.player=name.slice(0,24);state.jonasEnabled=state.player.toLowerCase()==='jonas';state.jonasTimer=state.jonasEnabled?15:180;state.jonasIntroSeen=false;save();closeModal();renderUI();if(state.jonasEnabled)showJonasIntro();
}

function jonasPhotoCard(key, label, value) {
  const asset = JONAS_VISUALS[key];
  const credit = ({yacht:'Thank You (23 Millions+) views · CC BY 2.0',porsche:'Calreyn88 · CC BY-SA 4.0',villa:'Mgaet · CC BY-SA 4.0',money:'Kevin Schneider · CC0'})[key] || 'Wikimedia Commons';
  return `<article class="jonas-asset-card" data-asset-card="${key}">
    <img class="jonas-asset-photo" src="${asset.local}" data-remote="${asset.remote}" alt="Originalfotografie: ${label}"
      loading="eager" decoding="async" referrerpolicy="no-referrer"
      onerror="if(this.dataset.remote){const u=this.dataset.remote;this.dataset.remote='';this.src=u;}else{this.hidden=true;this.parentElement.classList.add('asset-photo-missing');}">
    <span class="jonas-asset-shade"></span>
    <span class="jonas-asset-topline"><span>JONAS' VERMÖGEN</span><a href="${asset.source}" target="_blank" rel="noopener noreferrer" tabindex="-1">FOTOQUELLE â†—</a></span>
    <span class="jonas-asset-caption"><b>${label}</b><strong>${value}</strong><small>${credit}</small></span>
    <span class="jonas-asset-destroyed">BESCHLAGNAHMT</span>
    <span class="jonas-particle-field" aria-hidden="true"></span>
    <span class="jonas-impact-flare" aria-hidden="true"></span>
  </article>`;
}
function addJonasParticles(card) {
  const field = card.querySelector('.jonas-particle-field');
  if (!field) return;
  field.innerHTML = '';
  const palette = ['#fff0c4','#f5bd55','#eb7248','#d83b35','#d9dce1'];
  for (let i=0;i<34;i++) {
    const p=document.createElement('i');
    const angle=(Math.PI*2*i)/34 + (i%3)*.07;
    const distance=54+(i%6)*17;
    p.style.setProperty('--dx',`${Math.cos(angle)*distance}px`);
    p.style.setProperty('--dy',`${Math.sin(angle)*distance}px`);
    p.style.setProperty('--rot',`${(i*53)%360}deg`);
    p.style.setProperty('--particle-color',palette[i%palette.length]);
    p.style.setProperty('--particle-size',`${3+(i%4)*1.5}px`);
    field.appendChild(p);
  }
}
function fireJonasCutscene() {
  const stage=$('jonasScene'), marx=$('jonasMarxPhoto'), svg=$('jonasLaserLayer');
  if(!stage||!marx||!svg) return;
  const fireAt=(card,index)=>{
    if(!stage.isConnected||!card.isConnected) return;
    const sr=stage.getBoundingClientRect();
    const eyes=[...marx.querySelectorAll('.jonas-eye')];
    const tr=card.getBoundingClientRect();
    svg.setAttribute('viewBox',`0 0 ${Math.max(1,sr.width)} ${Math.max(1,sr.height)}`);
    const impactX=tr.left-sr.left+tr.width*.51;
    const impactY=tr.top-sr.top+tr.height*.47;
    eyes.forEach((eye,i)=>{
      const er=eye.getBoundingClientRect();
      const x=er.left-sr.left+er.width/2;
      const y=er.top-sr.top+er.height/2;
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.setAttribute('x1',x);line.setAttribute('y1',y);
      line.setAttribute('x2',impactX+(i?3:-3));line.setAttribute('y2',impactY);
      line.setAttribute('class','jonas-laser-line');
      svg.appendChild(line);
    });
    card.classList.add('target-locked');
    marx.classList.add('eyes-charged');
    stage.classList.add('screen-shake-light');
    const beamDelay=setTimeout(()=>{
      if(!card.isConnected)return;
      card.classList.add('exploding');
      if(!card.querySelector('.jonas-shockwave')){ const sw=document.createElement('span'); sw.className='jonas-shockwave'; card.appendChild(sw); }
      const flash=$('jonasCutsceneFlash');
      if(flash){
        const fx=((tr.left-sr.left+tr.width*.5)/Math.max(1,sr.width))*100;
        const fy=((tr.top-sr.top+tr.height*.45)/Math.max(1,sr.height))*100;
        flash.style.setProperty('--fx', fx+'%'); flash.style.setProperty('--fy', fy+'%');
        flash.classList.remove('hit'); void flash.offsetWidth; flash.classList.add('hit');
      }
      addJonasParticles(card);
      audio('laser_sweep',.58);audio('laser',.95);audio('impact',.35);
      setTimeout(()=>{if(card.isConnected){card.classList.add('destroyed');audio('impact',.85);}},420);
      setTimeout(()=>{if(card.isConnected)card.classList.remove('exploding');},750);
      setTimeout(()=>{stage.classList.remove('screen-shake-light');},320);
      setTimeout(()=>{svg.querySelectorAll('.jonas-laser-line').forEach(n=>n.remove());},900);
    },360);
    jonasSceneTimers.push(beamDelay);
  };
  const cards=[...stage.querySelectorAll('[data-asset-card]')];
  cards.forEach((card,index)=>jonasSceneTimers.push(setTimeout(()=>fireAt(card,index),620+index*900)));
  jonasSceneTimers.push(setTimeout(showJonasGameOver,620+cards.length*900+980));
}
function showJonasGameOver(){
  jonasSceneTimers.forEach(clearTimeout);jonasSceneTimers=[];
  state.balance=1;state.lastWin=0;state.gameOver=true;state.auto=false;state.jonasIntroSeen=true;
  save();renderUI();audio('wahh',.72);audio('error',.45);
  openModal(`<div class="jonas-gameover-screen">
    <div class="jonas-gameover-mark">VERMÖGENSSTEUER · 100%</div>
    <div class="jonas-gameover-title">JONAS IST PLEITE.</div>
    <p>Yacht weg. Porsche weg. Villa weg. Marx bedankt sich.</p>
    <div class="jonas-last-coin"><span>RESTVERMÖGEN</span><strong>1</strong><small>COIN</small></div>
    <div class="jonas-gameover-actions"><button class="primary-btn" id="jonasRestart">NEUES SPIEL · 10.000 COINS</button></div>
  </div>`,'jonas-gameover-modal');
  $('jonasRestart').onclick=()=>{state.balance=START_COINS;state.betIndex=3;state.lastWin=0;state.freeSpins=0;state.gameOver=false;state.spins=0;state.jonasTimer=15;closeModal();save();renderGrid();renderUI();setMessage('Neuer Versuch. Dieses Mal bleibt das Vermögen vielleicht erhalten.');};
}
function showJonasIntro(){
  const marxSource=ASSETS.karl_marx.source;
  const markup=`<div class="jonas-cutscene">
    <header class="jonas-cutscene-header">
      <div class="jonas-headline-block"><span class="jonas-kicker">SONDEREREIGNIS · SPIELERPROFIL JONAS</span><h2>ACHTUNG: REICHTUM ERKANNT</h2><p>Vermögensteuer aktiviert.</p></div>
      <div class="jonas-seize-seal"><span>100%</span><b>ENTEIGNUNG</b></div>
    </header>
    <div class="jonas-cutscene-stage" id="jonasScene">
      <section class="jonas-marx-column" aria-label="Karl Marx">
        <div class="jonas-marx-photo" id="jonasMarxPhoto">
          ${imageWithFallback('karl_marx')}
          <i class="jonas-eye jonas-eye-left" aria-hidden="true"></i><i class="jonas-eye jonas-eye-right" aria-hidden="true"></i>
          <span class="jonas-photo-vignette"></span>
        </div>
        <div class="jonas-marx-caption"><span>VORSITZENDER DER VERMÖGENSKOMMISSION</span><b>KARL MARX</b><a href="${marxSource}" target="_blank" rel="noopener noreferrer">HISTORISCHES ORIGINALFOTO â†—</a></div>
      </section>
      <section class="jonas-wealth-board" aria-label="Jonas Vermögen">
        <div class="jonas-board-heading"><div><span>JONAS' VERMÖGEN</span><small>4 GEGENSTÄNDE · VOLLSTÄNDIGE BESCHLAGNAHME</small></div><b>â‚¬ 11.535.000</b></div>
        <div class="jonas-assets-grid">
          ${jonasPhotoCard('yacht','LUXUSYACHT','â‚¬ 8.500.000')}
          ${jonasPhotoCard('porsche','PORSCHE 911','â‚¬ 185.000')}
          ${jonasPhotoCard('villa','DESIGNERVILLA','â‚¬ 2.400.000')}
          ${jonasPhotoCard('money','MÜNZVERMÖGEN','â‚¬ 450.000')}
        </div>
      </section>
      <svg class="jonas-laser-layer" id="jonasLaserLayer" aria-hidden="true"></svg>
      <div class="jonas-cutscene-flash" id="jonasCutsceneFlash"></div>
      <div class="jonas-seize-toast jonas-alert-popup" id="jonasSeizeToast"><span class="alert-icon">!</span><span>REICHTUM ERKANNT</span><small>ENTEIGNUNG EINGELEITET</small></div>
    </div>
    <footer class="jonas-cutscene-footer"><span><i></i> STAATLICHER ZUGRIFF LÄUFT</span><span>JONAS' KONTO WIRD NEU BEWERTET</span></footer>
  </div>`;
  openModal(markup,'jonas-cinematic-modal');
  state.jonasIntroSeen=false;save();
  const alertT1=setTimeout(()=>{ const t=$('jonasSeizeToast'); if(t) t.classList.add('show'); audio('error',.45); }, 180);
  const alertT2=setTimeout(()=>{ const t=$('jonasSeizeToast'); if(t) t.classList.remove('show'); }, 1900);
  jonasSceneTimers.push(alertT1, alertT2);
  // Wait for the real Marx portrait and all four real asset photos so the first
  // laser never hits a blank card. A timeout protects offline/slow connections.
  let launched=false;
  let fallbackLaunch=null;
  const launch=()=>{
    if(launched || !$('jonasScene'))return;
    launched=true;
    if(fallbackLaunch)clearTimeout(fallbackLaunch);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const t=setTimeout(fireJonasCutscene,360);
      jonasSceneTimers.push(t);
    }));
  };
  const photoImages=[...$('jonasScene').querySelectorAll('img')];
  const notLoaded=photoImages.filter(img=>!img.complete || img.naturalWidth===0);
  if(notLoaded.length){
    fallbackLaunch=setTimeout(launch,6500);
    jonasSceneTimers.push(fallbackLaunch);
    notLoaded.forEach(img=>img.addEventListener('load',()=>{
      if(notLoaded.every(item=>item.naturalWidth>0))launch();
    },{once:true}));
  }else launch();
  if(!state.muted) audio('jonas',.7);
}
function showInfo(){
  openModal(`
    <div class="eyebrow">SPIELREGELN & BONUS</div>
    <h2>So funktioniert's</h2>
    <p>5 Walzen · 3 Reihen · 10 Gewinnlinien. Gewinne werden von links nach rechts gewertet. Nur virtuelle Coins.</p>
    <div class="feature-grid">
      <div class="feature-card">
        <h3>WILD</h3>
        <p>Ersetzt normale Symbole und hilft, Gewinnlinien zu vervollständigen.</p>
        <span class="tag">Ersetzt Symbole</span>
      </div>
      <div class="feature-card">
        <h3>SCATTER</h3>
        <p>Ab 3 Scatter gibt es Freispiele und Scatter-Auszahlung (siehe Auszahlungstabelle).</p>
        <span class="tag">3+ = Freispiele</span>
      </div>
      <div class="feature-card">
        <h3>FREISPIELE</h3>
        <p>Freispiele laufen automatisch mit deinem Einsatz und erhöhen Gewinne mit Multiplikator.</p>
        <span class="tag">Bonus-Runden</span>
      </div>
      <div class="feature-card">
        <h3>MULTIPLIKATOREN</h3>
        <p>Freispiele nutzen x2. Zufällige Bonus-Events können x2/x3 für einen Spin auslösen.</p>
        <span class="tag">x2 / x3</span>
      </div>
      <div class="feature-card" style="grid-column:1/-1">
        <h3>ZUFÄLLIGE BONUS-EVENTS</h3>
        <p>Manchmal erscheint ein Bonus-Event: <b>Wild Boost</b> (extra Wilds), <b>Multiplikator</b> (x2/x3) oder <b>Freispiel-Drop</b> (+2 Freispiele). Das Event wird beim Spin visuell angezeigt.</p>
        <span class="tag">Zufällig & visuell angezeigt</span>
      </div>
    </div>
    <div class="admin-stats" style="grid-template-columns:repeat(2,1fr); margin-top:12px">
      <div><small>SPIN</small><b>SPACE / ENTER</b></div><div><small>EINSATZ</small><b>↑ / ↓</b></div><div><small>AUTO</small><b>A</b></div><div><small>TURBO</small><b>T</b></div>
    </div>
    <p style="font-size:10px; margin-top:10px">Jackpot-Berechnung läuft serverseitig (Supabase RPC). Normale Spin-Ergebnisse werden lokal berechnet und zur Nachvollziehbarkeit in der Konsole/Logik konsistent ausgewertet.</p>
    <div class="modal-actions"><button class="primary-btn" id="infoClose">ZURÜCK</button></div>
  `, 'info-modal');
  $('infoClose').onclick=closeModal;
}

function shortId(id){
  const s = String(id||'');
  if (s.length <= 12) return s;
  return s.slice(0,8) + '…' + s.slice(-4);
}
function uiConfirm({title='Bestätigung', message='', confirmText='Löschen', cancelText='Abbrechen', danger=true}={}){
  return new Promise(resolve=>{
    const wrap=document.createElement('div');
    wrap.className='ui-confirm-backdrop';
    wrap.innerHTML=`<div class="ui-confirm" role="dialog" aria-modal="true">
      <div class="ui-confirm-title">${escapeHtml(title)}</div>
      <div class="ui-confirm-text">${escapeHtml(message)}</div>
      <div class="ui-confirm-actions">
        <button class="ghost-btn" type="button" data-confirm-cancel>${escapeHtml(cancelText)}</button>
        <button class="primary-btn ${danger?'ui-confirm-danger':''}" type="button" data-confirm-ok>${escapeHtml(confirmText)}</button>
      </div>
    </div>`;
    const close=(v)=>{ wrap.remove(); resolve(v); };
    wrap.addEventListener('click',(e)=>{ if(e.target===wrap) close(false); });
    wrap.querySelector('[data-confirm-cancel]').onclick=()=>close(false);
    wrap.querySelector('[data-confirm-ok]').onclick=()=>close(true);
    document.body.appendChild(wrap);
    const ok=wrap.querySelector('[data-confirm-ok]'); if(ok) ok.focus();
  });
}

async function loadAdminAccounts(){
  const list = $('adminAccountsList');
  const note = $('adminAccountsNote');
  if (!list) return;
  if (!isHeadAdmin()) { list.innerHTML = '<div class="chat-empty">Kein Zugriff.</div>'; return; }
  list.innerHTML = '<div class="chat-empty">Lade Accounts...</div>';
  if (note && cloud && cloud.user) {
    const uid = cloud.user.id;
    note.innerHTML = `Head Admin UID: <button class="ghost-btn" id="toggleUidBtn" style="padding:4px 8px;font-size:10px">ANZEIGEN</button> <span id="adminUidValue" style="display:none;user-select:all" title="${escapeHtml(uid)}">${escapeHtml(shortId(uid))}</span> <button class="ghost-btn" id="copyUidBtn" style="padding:4px 8px;font-size:10px;display:none">KOPIEREN</button>`;
    const btn = document.getElementById('toggleUidBtn');
    const val = document.getElementById('adminUidValue');
    const copyBtn = document.getElementById('copyUidBtn');
    if (btn && val) btn.onclick = () => {
      const hidden = val.style.display === 'none';
      val.style.display = hidden ? 'inline' : 'none';
      if (copyBtn) copyBtn.style.display = hidden ? 'inline-flex' : 'none';
      btn.textContent = hidden ? 'VERBERGEN' : 'ANZEIGEN';
    };
    if (copyBtn) copyBtn.onclick = async () => { try { await navigator.clipboard.writeText(uid); toast('UID kopiert.'); } catch(_) { toast('Kopieren fehlgeschlagen.'); } };
  }
  try {
    const { data, error } = await cloud.client
      .from('leaderboard_public')
      .select('id,player_name,balance,spins,last_win,avatar_url')
      .order('updated_at', { ascending: false })
      .limit(200);
    if (error) throw error;
    const rows = (data||[]).filter(r => r && r.id);
    if (!rows.length) { list.innerHTML = '<div class="chat-empty">Keine Accounts gefunden.</div>'; return; }
    list.innerHTML = rows.map(r => {
      const name = escapeHtml(r.player_name || 'GAST');
      const isMe = cloud.user && r.id === cloud.user.id;
      const av = r.avatar_url ? `<img class="admin-account-avatar" src="${escapeHtml(r.avatar_url)}" alt="">` : `<div class="admin-account-avatar">${escapeHtml((r.player_name||'?').trim().charAt(0).toUpperCase()||'?')}</div>`;
      return `<div class="admin-account-row" data-admin-profile="${escapeHtml(r.id)}" data-admin-name="${name}" data-admin-balance="${Math.max(0, Math.round(Number(r.balance)||0))}" data-admin-spins="${Math.max(0, Math.round(Number(r.spins)||0))}" data-admin-avatar="${escapeHtml(r.avatar_url||'')}" style="cursor:pointer">
        ${av}
        <div class="admin-account-main">
          <div class="admin-account-name">${name}${isMe?' <span class="admin-badge">ADMIN</span>':''}</div>
          <div class="admin-account-meta admin-account-id"><span class="admin-uuid-short" title="${escapeHtml(String(r.id))}">UUID: ${escapeHtml(shortId(r.id))}</span><button class="admin-copy-btn" type="button" data-copy-uuid="${escapeHtml(String(r.id))}" aria-label="UUID kopieren">Kopieren</button></div>
          <div class="admin-account-stats">
            <span class="admin-account-meta">${fmt(Math.max(0, Math.round(Number(r.balance)||0)))} Coins</span>
            <span class="admin-account-meta">${Math.max(0, Math.round(Number(r.spins)||0))} Spins</span>
          </div>
        </div>
        <div class="admin-account-actions">
          ${isMe ? '<span class="admin-account-meta">Du</span>' : `<button class="admin-account-del" data-del-account="${escapeHtml(r.id)}" data-del-name="${name}">Löschen</button>`}
        </div>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-admin-profile]').forEach(row => {
      row.onclick = (e) => {
        if (e.target.closest('[data-del-account]') || e.target.closest('[data-copy-uuid]')) return;
        const id = row.getAttribute('data-admin-profile') || '';
        const name = row.getAttribute('data-admin-name') || 'Spieler';
        showProfile('user:' + id, {
          name,
          balance: Number(row.getAttribute('data-admin-balance')) || 0,
          spins: Number(row.getAttribute('data-admin-spins')) || 0,
          avatarUrl: row.getAttribute('data-admin-avatar') || '',
          userId: id,
          back: () => { openAdminDrawer(); }
        });
      };
    });
    list.querySelectorAll('[data-del-account]').forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-del-account');
        const nm = btn.getAttribute('data-del-name') || 'Account';
        if (!(await uiConfirm({title:'Account löschen', message:`Account "${nm}" wirklich löschen?`, confirmText:'Löschen', cancelText:'Abbrechen', danger:true}))) return;
        try {
          const { data, error } = await cloud.client.rpc('admin_delete_account', { p_target_user_id: id });
          if (error) throw error;
          if (!data || data.ok !== true) throw new Error((data && data.error) || 'Delete failed');
          toast('Account gel\u00f6scht.');
          await loadAdminAccounts();
        } catch (e) {
          console.warn('Delete failed', e);
          const msg = (e && (e.message || e.error_description || e.details)) ? (e.message || e.error_description || e.details) : JSON.stringify(e);
          toast('L\u00f6schen fehlgeschlagen.');
          alert('L\u00f6schen fehlgeschlagen: ' + msg);
        }
      };
    });
  } catch (e) {
    console.warn('Load accounts failed', e);
    list.innerHTML = '<div class="chat-empty">Accounts konnten nicht geladen werden.</div>';
  }
}

async function logAdminAction(action, targetType=null, targetId=null, details={}){
  try{
    if(!cloud?.client || !isHeadAdmin()) return;
    await cloud.client.rpc('admin_log_action', { p_action: action, p_target_type: targetType, p_target_id: targetId, p_details: details });
  }catch(e){ console.warn('Audit log failed', e?.message||e); }
}

async function loadAdminAuditLog(){
  const list = $('adminAuditList');
  if(!list) return;
  if(!isHeadAdmin()) { list.innerHTML = '<div class="chat-empty">Kein Zugriff.</div>'; return; }
  list.innerHTML = '<div class="chat-empty">Lade Audit-Log...</div>';
  try{
    const { data, error } = await cloud.client.rpc('admin_get_audit_log', { p_limit: 30 });
    if(error) throw error;
    const rows = Array.isArray(data?.rows) ? data.rows : [];
    if(!rows.length){ list.innerHTML = '<div class="chat-empty">Noch keine Audit-Einträge.</div>'; return; }
    list.innerHTML = rows.map(r=>{
      const when = r.created_at ? new Date(r.created_at).toLocaleString('de-DE') : '';
      const details = escapeHtml(JSON.stringify(r.details || {}));
      return `<div class="admin-audit-row">
        <div class="admin-audit-main">
          <div class="admin-audit-action">${escapeHtml(String(r.action||''))}</div>
          <div class="admin-audit-meta">${escapeHtml(String(r.actor_name||'Admin'))} · ${escapeHtml(String(r.target_type||'-'))} ${escapeHtml(String(r.target_id||''))}</div>
        </div>
        <div class="admin-audit-time">${escapeHtml(when)}</div>
        <div class="admin-audit-details">${details}</div>
      </div>`;
    }).join('');
  }catch(e){
    console.warn('Audit load failed', e);
    list.innerHTML = '<div class="chat-empty">Audit-Log nicht verfügbar (SQL v12 / Rechte prüfen).</div>';
  }
}

function openAdminDrawer(){ if(!isHeadAdmin()) return; showAdmin(); }
function showAdmin(){ if(!isHeadAdmin()) return; $('adminDrawer').classList.add('open');$('drawerBackdrop').classList.add('open');$('adminDrawer').setAttribute('aria-hidden','false');setActiveNav('admin');renderUI(); initRangeVisuals(document);
  const btn=$('refreshAccountsBtn'); if(btn) btn.onclick=loadAdminAccounts;
  const ab=$('refreshAuditBtn'); if(ab) ab.onclick=loadAdminAuditLog;
  const saveJonas=$('saveJonasGlobalSettingsBtn'); if(saveJonas) saveJonas.onclick = async ()=>{
    const enabled = !!$('adminJonasGlobalToggle')?.checked;
    const interval = Math.max(1, Math.min(240, Math.round(Number($('adminJonasInterval')?.value)||30)));
    await saveGlobalJonasSettings(enabled, interval);
  };
  renderAdminJonasControls();
  if(isHeadAdmin()) { loadAdminAccounts(); loadAdminAuditLog(); loadGlobalJonasSettings().then(renderAdminJonasControls); }
}
function closeAdmin(){ $('adminDrawer').classList.remove('open');$('drawerBackdrop').classList.remove('open');$('adminDrawer').setAttribute('aria-hidden','true'); setActiveNav(null); }
function commandLog(message){const el=$('commandLog'); if(el){ el.innerHTML = '<span class="console-prompt">&gt;</span> ' + escapeHtml(String(message)); el.scrollTop = el.scrollHeight; } renderUI();}

function toggleCommunism(){
  if(state.communist){state.communist=false;state.communistSpinsLeft=0;state.communistSpins=0;startMusic('capitalist_theme');setMessage('Kommunismus Edit beendet.');toast('Modus beendet.');}
  else{state.communist=true;state.communistSpins=0;state.communistSpinsLeft=10;state.warningsSeen=[];startMusic('communist_theme');audio('communist',.8);showCommunistIntro();setMessage('KOMMUNISMUS EDIT AKTIV · 10 SPINS BIS ZUM FINALE');}
  renderUI();
}
function startNativeCommunistEdit(){
  if(tiktokMessageHandler){window.removeEventListener('message',tiktokMessageHandler);tiktokMessageHandler=null;}
  const player=$('communistTikTokPlayer');
  if(player){player.src='about:blank';player.hidden=true;}
  const native=$('communistNativeEdit');
  if(!native)return;
  native.hidden=false;
  $('commiePlayerFrame').classList.add('native-edit-playing');
  const captions=[
    'DAS KAPITAL.',
    'DIE GESCHICHTE ALLER BISHERIGEN GESELLSCHAFT.',
    'ARBEITER DER WELT, VEREINIGT EUCH!',
    '☭ REVOLUTION MODE ☭',
    '1 GARANTIERTER HAMMER & SICKLE WIN',
    '10 FREISPIELE FREIGESCHALTET'
  ];
  let idx=0; const cap=$('nativeEditCaption'); if(cap) cap.textContent=captions[0];
  if(!state.muted){audio('communist',.95);setTimeout(()=>audio('laser_sweep',.65),650);setTimeout(()=>audio('impact',.5),1200);}
  setTimeout(()=>{if(state.currentModal==='commie-modal'&&state.musicEnabled)startMusic('communist_theme');},900);
  if(commieEditTimer)clearInterval(commieEditTimer);
  commieEditTimer=setInterval(()=>{
    idx=(idx+1)%captions.length;
    const el=$('nativeEditCaption');
    if(el){el.classList.remove('caption-hit');void el.offsetWidth;el.textContent=captions[idx];el.classList.add('caption-hit');}
    if(!state.muted&&idx!==0)audio(idx%2?'impact':'tick',.42);
  },1100);

  // Belohnung fürs Anschauen/Starten des Edits (einmal pro Aktivierung)
  if (!state.commieEditRewarded) {
    state.commieEditRewarded = true;
    state.freeSpins = (Number(state.freeSpins)||0) + 10;
    // 1 garantierter Kommunismus-Win innerhalb dieser Freispiele
    state.guaranteedCommieWinIn = 2 + Math.floor(Math.random() * 7); // 2..8
    save(); renderUI();
    toast('☭ 10 FREISPIELE + 1 GARANTIERTER KOMMUNISMUS-WIN!');
    const info = document.querySelector('.commie-edit-info');
    if (info && !info.querySelector('.commies-reward-banner')) {
      const b = document.createElement('div');
      b.className = 'commies-reward-banner';
      b.textContent = '☭ BELOHNUNG: 10 FREISPIELE + 1 GARANTIERTER HAMMER-&-SICHEL-WIN';
      info.appendChild(b);
    }
  }
}

function showCommunistIntro(){
  // Suspend the loop while the embedded TikTok edit plays its own soundtrack.
  const theme=audioCache.get('communist_theme:loop');if(theme){theme.pause();theme.currentTime=0;}
  const markup=`
    <div class="commie-edit-shell">
      <div class="commie-edit-heading">
        <div><div class="eyebrow">SONDERSESSION · REVOLUTION CUT</div><h2>KOMMUNISMUS <em>EDIT</em></h2></div>
        <span class="commie-live"><i></i> EDIT READY</span>
      </div>
      <div class="commie-edit-grid">
        <div class="commie-player-column">
          <div class="commie-player-frame" id="commiePlayerFrame">
            <iframe id="communistTikTokPlayer" title="TikTok-Kommunismus-Edit von @anarchocom" src="${COMMUNISM_TIKTOK_PLAYER}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
            <div class="commie-native-edit" id="communistNativeEdit" hidden>
              <div class="native-edit-streak streak-a"></div><div class="native-edit-streak streak-b"></div>
              <div class="native-edit-photo">${imageWithFallback('karl_marx')}</div>
              <div class="native-edit-vignette"></div>
              <div class="native-edit-grain"></div>
              <div class="native-edit-topline">GAMBLESPASS ☭ RED EDIT</div>
              <div class="native-edit-sigil">☭</div>
              <div class="native-edit-hammer h1">☭</div>
              <div class="native-edit-hammer h2">☭</div>
              <div class="native-edit-hammer h3">☭</div>
              <div class="native-edit-hammer h4">☭</div>
              <div class="native-edit-caption" id="nativeEditCaption">DAS KAPITAL.</div>
              <div class="native-edit-bottomline">WORKERS OF THE WORLD — UNITE</div>
            </div>
          </div>
          <div class="commie-player-foot"><span>REFERENZ: @ANARCHOCOM</span><a href="${COMMUNISM_TIKTOK_URL}" target="_blank" rel="noopener">AUF TIKTOK ÖFFNEN â†—</a></div>
        </div>
        <div class="commie-edit-info">
          <div class="commie-sigil-orbit"><span>☭</span></div>
          <div class="eyebrow">REVOLUTION MODE ACTIVATED</div>
          <h3>Die Walzen<br>werden rot.</h3>
          <p>Der verlinkte Original-Edit wird direkt über den offiziellen TikTok-Player eingebunden. Wenn TikTok das Einbetten blockiert, startet die eigens gebaute Marx-Edit-Sequenz mit dem GambleSpaß-Soundtrack.</p>
          <button class="native-edit-button" id="commieFallback">EIGENE EDIT ABSPIELEN</button>
          <button class="primary-btn commie-start-button" id="commieStart">ZUM SPIEL · 10 SPINS →</button>
          <div class="commie-audio-note"><span>â™«</span> ORIGINALER GAMBLESPAáºž-SOUNDTRACK · AUDIO NACH KLICK</div>
        </div>
      </div>
    </div>`;
  openModal(markup,'commie-modal');
  $('commieStart').onclick=closeModal;
  $('commieFallback').onclick=startNativeCommunistEdit;
  // TikTok's documented player error event automatically falls back to the
  // self-contained edit if the post is unavailable, blocked, or cannot play.
  const player=$('communistTikTokPlayer');
  tiktokMessageHandler=(event)=>{
    if(event.origin!=='https://www.tiktok.com' || !player || event.source!==player.contentWindow)return;
    const data=event.data;
    if(data && data['x-tiktok-player'] && data.type==='onPlayerError'){
      const details=data.value||{};
      const code=Number(details.errorCode);
      if(code===3002 || details.errorType==='AUTOPLAY_ERROR'){
        toast('Autoplay blockiert · bitte im TikTok-Player auf Play tippen.');
      } else {
        toast('TikTok-Player nicht verfügbar · eigene Edit startet.');
        startNativeCommunistEdit();
      }
    }
  };
  window.addEventListener('message',tiktokMessageHandler);
}
function showJonasPopupLocal(msg){
  if (!state.jonasEnabled) return;
  if (state.currentModal && state.currentModal !== 'chat-modal') return; // don't cover important modals
  const notice=$('jonasNotice');
  const img=$('jonasAvatarImg');
  if (!notice) return;
  if(img){
    img.src='assets/portraits/jonas_avatar.jpg';
    img.alt='Jonas';
    img.onerror=()=>{img.onerror=null;img.src='assets/portraits/karl_marx.jpg';};
  }
  const text = String(msg || '').replace(/^Jonas:\s*/,'');
  $('jonasMessage').textContent = 'Jonas: ' + text;
  notice.classList.remove('show'); void notice.offsetWidth; notice.classList.add('show');
  state.jonasNoticeTimer = 5;
  if(!Array.isArray(state.jonasChatHistory)) state.jonasChatHistory=[];
  state.jonasChatHistory.push({msg: 'Jonas: ' + text, ts: Date.now()});
  if(state.jonasChatHistory.length>40) state.jonasChatHistory = state.jonasChatHistory.slice(-40);
}

async function postJonasGlobalMessage(msg, opts={}){
  const text = String(msg || '').trim();
  if (!text) return false;
  const now = Date.now();
  if (opts.auto) {
    if (now - lastJonasAutoPostAt < 110000) return false;
    // extra guard: if we saw a jonas message recently, skip
    if (lastJonasChatAt && (now - lastJonasChatAt) < 110000) return false;
    lastJonasAutoPostAt = now;
  }
  const ok = await pushJonasChatMessage(text.startsWith('Jonas:') ? text : ('Jonas: ' + text));
  if (ok) {
    lastJonasChatAt = Date.now();
    // refresh; handleIncomingChatMessages will show popup/ping/badge as needed
    await loadChatMessages({silent:true, background:true});
  }
  return ok;
}

function showJonasMessage(msg){
  // manual/admin trigger: post to global chat (and popup locally)
  postJonasGlobalMessage(msg, {auto:false});
}

function toggleJonasMessages(){state.jonasEnabled=!state.jonasEnabled;state.jonasTimer=state.jonasEnabled?15:0;if(!state.jonasEnabled)$('jonasNotice').classList.remove('show');commandLog(`Jonas-Nachrichten ${state.jonasEnabled?'aktiviert':'deaktiviert'}.`);toast(`Jonas-Meldungen ${state.jonasEnabled?'AN':'AUS'}`);}
function startCapitalistFinale(){
  closeAdmin();closeModal();
  state.auto=false;state.communist=false;state.communistSpinsLeft=0;state.gameOver=false;
  startMusic('capitalist_theme'); audio('capitalist_reveal',.9);
  if(Array.isArray(finaleTimers)){finaleTimers.forEach(t=>{clearTimeout(t);clearInterval(t);});}
  finaleTimers=[];

  const html = `
  <div class="finale2-title">KAPITALISMUS vs. KOMMUNISMUS</div>
  <div class="finale2-sub">FINALER ENDFIGHT</div>
  <div class="finale2-hp-row">
    <div class="finale2-hp"><div class="finale2-hp-name"><span>☭ KOMMUNISMUS</span><b id="hpLeftNum">100</b></div><div class="finale2-bar"><div class="finale2-fill left" id="hpLeftFill" style="width:100%"></div></div></div>
    <div class="finale2-vs">VS</div>
    <div class="finale2-hp right"><div class="finale2-hp-name"><b id="hpRightNum">100</b><span>KAPITALISMUS ðŸ’°</span></div><div class="finale2-bar"><div class="finale2-fill right" id="hpRightFill" style="width:100%"></div></div></div>
  </div>
  <div class="finale2-arena" id="finale2Arena">
    <svg class="finale2-laser-svg" id="finale2LaserSvg" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
    <div class="finale2-fighter left" id="fighterLeft">
      <div class="finale2-portrait-wrap">${imageWithFallback('karl_marx')}<div class="finale2-eye finale2-eye-l"></div><div class="finale2-eye finale2-eye-r"></div></div>
      <div class="finale2-fighter-name">KARL MARX</div>
      <div class="finale2-fighter-tag">Laser-Augen aktiviert</div>
    </div>
    <div class="finale2-center-fx" id="finale2CenterFx">âš¡</div>
    <div class="finale2-fighter right" id="fighterRight">
      <div class="finale2-team">
        ${[['christian_lindner','LINDNER'],['alice_weidel','WEIDEL'],['friedrich_merz','MERZ']].map(([key,name])=>`<div class="finale2-leader" data-leader="${key}"><div class="finale2-portrait-wrap small">${imageWithFallback(key)}</div><span>${name}</span></div>`).join('')}
      </div>
      <div class="finale2-fighter-name">KAPITALISTISCHE ALLIANZ</div>
      <div class="finale2-fighter-tag">Wirft mit Luxusgütern</div>
    </div>
  </div>
  <div class="finale2-log" id="finale2Log">Der Kampf beginnt...</div>`;
  openModal(html,'finale-screen');
  finaleTimers.push(setTimeout(()=>{ const l=$('finale2Log'); if(l) l.textContent='âš”ï¸ DER ENDFIGHT BEGINNT!'; audio('impact',.45); }, 500));

  let hpL=100, hpR=100, ended=false;
  const arena=$('finale2Arena'), log=$('finale2Log'), svg=$('finale2LaserSvg');
  const leftFill=$('hpLeftFill'), rightFill=$('hpRightFill'), leftNum=$('hpLeftNum'), rightNum=$('hpRightNum');
  const projectiles=['ðŸ’µ','ðŸ’¶','ðŸ’Ž','âŒš','ðŸ’°','ðŸª™','ðŸ’³','ðŸ‘”'];
  const marxHits=['Laser-Treffer!','Kritischer Strahl!','Marx zielt präzise!','Rote Laser!'];
  const capHits=['Geldschein-Treffer!','Rolex ins Gesicht!','Diamant-Hagel!','Luxus-Angriff!'];

  function setHP(){
    hpL=Math.max(0,Math.min(100,hpL)); hpR=Math.max(0,Math.min(100,hpR));
    leftFill.style.width=hpL+'%'; rightFill.style.width=hpR+'%';
    leftNum.textContent=Math.round(hpL); rightNum.textContent=Math.round(hpR);
  }
  function addFloat(text, side, color){
    if(!arena) return;
    const el=document.createElement('div');
    el.className='finale2-float';
    el.textContent=text;
    el.style.color=color;
    el.style.left = side==='right' ? (60+Math.random()*25)+'%' : (15+Math.random()*20)+'%';
    el.style.top = (25+Math.random()*35)+'%';
    arena.appendChild(el);
    setTimeout(()=>el.remove(), 900);
  }
  function shake(targetId){
    const el=$(targetId); if(!el) return;
    el.classList.remove('hit-shake'); void el.offsetWidth; el.classList.add('hit-shake');
  }
  function shootLaser(){
    if(ended||!svg) return;
    const y1 = 34 + Math.random()*12;
    const y2 = 22 + Math.random()*50;
    const line = document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1','28'); line.setAttribute('y1',y1);
    line.setAttribute('x2','74'); line.setAttribute('y2',y2);
    line.setAttribute('class','finale2-laser-line');
    line.style.strokeWidth = (0.9 + Math.random()*0.5).toFixed(2);
    svg.appendChild(line);
    audio('laser_sweep',.5);
    setTimeout(()=>{
      if(ended) return;
      const dmg = 7 + Math.floor(Math.random()*8);
      hpR -= dmg;
      setHP();
      addFloat('-'+dmg,'right','#ff6b6b');
      shake('fighterRight');
      const rightFighter=$('fighterRight'); if(rightFighter){rightFighter.classList.add('hit-flash'); setTimeout(()=>rightFighter.classList.remove('hit-flash'),220);} 
      spawnImpact(72+Math.random()*8, y2);
      if(log) log.textContent = marxHits[Math.floor(Math.random()*marxHits.length)] + ' Kapitalismus -'+dmg+' HP';
      audio('impact',.4);
    }, 160);
    setTimeout(()=>line.remove(), 480);
  }
  function spawnImpact(xPct,yPct){
    if(!arena) return;
    const im=document.createElement('div');
    im.className='finale2-impact';
    im.style.left=xPct+'%'; im.style.top=yPct+'%';
    arena.appendChild(im);
    setTimeout(()=>im.remove(), 500);
  }
  function throwProjectile(){
    if(ended||!arena) return;
    const leaders = [...arena.querySelectorAll('.finale2-leader')];
    const leader = leaders.length ? leaders[Math.floor(Math.random()*leaders.length)] : null;
    if(leader){ leader.classList.remove('attacking'); void leader.offsetWidth; leader.classList.add('attacking'); setTimeout(()=>leader.classList.remove('attacking'),350); }
    const count = 1 + (Math.random()>0.55 ? 1 : 0);
    for(let i=0;i<count;i++){
      setTimeout(()=>{
        if(ended||!arena) return;
        const p = document.createElement('div');
        p.className='finale2-projectile';
        p.textContent = projectiles[Math.floor(Math.random()*projectiles.length)];
        const startTop = 28 + Math.random()*40;
        p.style.right = (14+Math.random()*10)+'%';
        p.style.top = startTop+'%';
        p.style.setProperty('--tx', (-38-Math.random()*24)+'vw');
        p.style.setProperty('--ty', (-15+Math.random()*30)+'px');
        p.style.fontSize = (30+Math.random()*12)+'px';
        arena.appendChild(p);
        audio('coin',.25);
        setTimeout(()=>{
          if(ended) return;
          const dmg = 5 + Math.floor(Math.random()*7);
          hpL -= dmg;
          setHP();
          addFloat('-'+dmg,'left','#ffd36e');
          shake('fighterLeft');
          const leftFighter=$('fighterLeft'); if(leftFighter){leftFighter.classList.add('hit-flash'); setTimeout(()=>leftFighter.classList.remove('hit-flash'),220);} 
          spawnImpact(22+Math.random()*10, 30+Math.random()*35);
          if(log) log.textContent = capHits[Math.floor(Math.random()*capHits.length)] + ' Kommunismus -'+dmg+' HP';
          audio('impact',.28);
        }, 300);
        setTimeout(()=>p.remove(), 750);
      }, i*120);
    }
  }

  function endFight(){
    if(ended) return; ended=true;
    finaleTimers.forEach(t=>{clearTimeout(t);clearInterval(t);}); finaleTimers=[];
    setHP();
    const capWon = hpR > 0 || hpL <= 0;
    if(log) log.textContent = capWon ? 'KAPITALISMUS GEWINNT DEN ENDFIGHT!' : 'KOMMUNISMUS ÜBERRASCHT... NEIN, DOCH NICHT.';
    audio('capitalist_edit',.7);
    finaleTimers.push(setTimeout(()=>{
      state.balance=1; state.lastWin=0; state.gameOver=true; save();
      openModal(`<div class="eyebrow">FINALER SPIELSTAND</div><h2>${capWon?'DER KAPITALISMUS GEWINNT.':'UNENTSCHIEDEN? NEIN.'}</h2><p>Der Kontostand wurde auf 1 Coin zurückgesetzt. Karl Marx muss seine nächste Rede vorbereiten.</p><div class="modal-actions"><button class="primary-btn" id="finalRestart">NEUSTART</button></div>`);
      $('finalRestart').onclick=()=>{state.balance=START_COINS;state.gameOver=false;state.communist=false;state.spins=0;state.lastWin=0;state.freeSpins=0;save();closeModal();renderUI();};
    }, 1400));
  }

  finaleTimers.push(setInterval(()=>{
    if(ended) return;
    shootLaser();
    if(Math.random()>0.4) setTimeout(()=>{ if(!ended) shootLaser(); }, 180);
  }, 850));
  finaleTimers.push(setInterval(()=>{
    if(ended) return;
    throwProjectile();
    if(Math.random()>0.35) setTimeout(()=>{ if(!ended) throwProjectile(); }, 180);
  }, 650));
  finaleTimers.push(setInterval(()=>{
    if(ended) return;
    if(hpL<=0 || hpR<=0) endFight();
    // Ensure capitalism wins eventually for story
    if(hpL>25 && hpR<35) { hpR += 4; setHP(); }
  }, 200));
  // Hard cap: force end after ~13s with capitalism winning
  finaleTimers.push(setTimeout(()=>{ if(!ended){ hpL=0; if(hpR<18) hpR=18; setHP(); endFight(); } }, 13000));
}

async function adminAdjustBalance({delta=0, setValue=null, reason='' } = {}){
  if(!isHeadAdmin()) throw new Error('Nur Head Admin.');
  if(!cloud?.client || !cloud?.user) throw new Error('Cloud nicht verbunden.');
  const payload = { p_delta: Math.trunc(Number(delta)||0), p_set_value: (setValue==null?null:Math.trunc(Number(setValue)||0)), p_reason: String(reason||'') };
  const { data, error } = await cloud.client.rpc('admin_adjust_balance', payload);
  if(error) throw error;
  if(!data || data.ok !== true || !Number.isFinite(Number(data.balance))) throw new Error((data && data.error) || 'Balance-Update fehlgeschlagen');
  state.balance = Math.max(0, Math.round(Number(data.balance)));
  save();
  renderUI();
  return data;
}

function adminGiveXp(amount){
  const add = Math.max(1, Math.round(Number(amount)||0));
  const oldLevel = Math.max(1, Math.round(Number(state.level)||1));
  state.xp = Math.max(0, Math.round(Number(state.xp)||0)) + add;
  state.level = Math.max(1, Math.floor(state.xp / 1000) + 1);
  renderXpUI(true); renderUI(); save();
  if(state.level > oldLevel){ try{ showLevelUp(state.level, getLevelReward(state.level)); }catch(_){} }
  commandLog(`+${fmt(add)} XP hinzugefügt.`);
  toast(`+${fmt(add)} XP`);
}

async function adminAction(action){
  if(!isHeadAdmin()){ toast('Keine Admin-Berechtigung.'); return; }
  try{ logAdminAction('admin_action', 'local', String(action||''), {action:String(action||'')}); }catch(_){}
  unlockAudio();audio('click',.25);
  switch(action){
    case 'communism':toggleCommunism();commandLog('Kommunismus Edit geschaltet.');break;
    case 'finale':
      if (!(await uiConfirm({title:'Kapitalismus-Finale', message:'Kapitalismus-Finale wirklich starten?', confirmText:'Starten', cancelText:'Abbrechen', danger:true}))) return;
      startCapitalistFinale();commandLog('Kapitalismus-Finale gestartet.');toast('Kapitalismus-Finale gestartet.');
      break;
    case 'jonas-toggle':toggleJonasMessages();break;
    case 'jonas-test':state.jonasEnabled=true;showJonasMessage(choose(JONAS_MESSAGES));commandLog('Jonas-Nachricht getriggert.');break;
        case 'million':
      if (!(await uiConfirm({title:'1.000.000 Coins', message:'Wirklich 1.000.000 Coins hinzufügen?', confirmText:'Hinzufügen', cancelText:'Abbrechen', danger:true}))) return;
      try { await adminAdjustBalance({ delta: 1000000, reason: 'quick_action_million' }); commandLog('1.000.000 Coins hinzugefügt.'); toast('1.000.000 Coins hinzugefügt.'); }
      catch(e){ console.warn(e); commandLog('Coins-Update fehlgeschlagen (Server-Check).'); toast('Aktion fehlgeschlagen.'); }
      break;
    case 'freespins':state.freeSpins+=10;renderUI();commandLog('10 Freispiele hinzugef\u00fcgt.');break;
    case 'xp':
      if (!(await uiConfirm({title:'XP geben', message:'Wirklich +1.000 XP hinzufügen?', confirmText:'Hinzufügen', cancelText:'Abbrechen', danger:false}))) return;
      adminGiveXp(1000);
      break;
    case 'jackpot':state.forceJackpot=true;commandLog('Jackpot f\u00fcr den n\u00e4chsten Spin vorgemerkt.');toast('Jackpot bereit.');break;
        case 'reset':
      if (!(await uiConfirm({title:'Spiel neu starten', message:'Spielstand wirklich zurücksetzen?', confirmText:'Zurücksetzen', cancelText:'Abbrechen', danger:true}))) return;
      state.balance=START_COINS;state.betIndex=3;state.spins=0;state.freeSpins=0;state.lastWin=0;state.gameOver=false;state.communist=false;state.communistSpins=0;state.communistSpinsLeft=0;state.lastResult='Sitzung zurückgesetzt.';save();renderUI();commandLog('Spielstand zurückgesetzt.');toast('Spiel zurückgesetzt.');
      break;
  }
}
async function runCommand(raw){
  if(!isHeadAdmin()){ commandLog('Keine Admin-Berechtigung.'); return; }
  const parts=raw.trim().toLowerCase().split(/\s+/);const cmd=parts[0],n=Number(parts[1]||0);
  if(!cmd){commandLog('Bitte einen Befehl eingeben.');return;}
  try{ logAdminAction('admin_command', 'local', String(cmd||''), {raw:String(raw||'').slice(0,120)}); }catch(_){ }
  try {
    switch(cmd){
      case 'give':
        if(Number.isFinite(n)){ await adminAdjustBalance({ delta: Math.trunc(n), reason: 'command_give' }); commandLog(`${fmt(n)} Coins hinzugef\u00fcgt.`); }
        break;
      case 'set':
        if(Number.isFinite(n)&&n>=0){ await adminAdjustBalance({ setValue: Math.trunc(n), reason: 'command_set' }); commandLog(`Kontostand auf ${fmt(n)} gesetzt.`); }
        break;
      case 'bet':{const i=BETS.reduce((best,b,idx)=>Math.abs(b-n)<Math.abs(BETS[best]-n)?idx:best,0);state.betIndex=i;renderUI();commandLog(`Einsatz auf ${fmt(BETS[i])} gesetzt.`);break;}
      case 'fs':state.freeSpins+=clamp(n,0,1000);renderUI();commandLog(`${fmt(n)} Freispiele hinzugef\u00fcgt.`);break;
      case 'xp': if(Number.isFinite(n) && n>0){ adminGiveXp(Math.trunc(n)); } else { commandLog('Nutzung: xp <anzahl>'); } break;
      case 'god':state.god=!state.god;commandLog(`God Mode ${state.god?'AN':'AUS'}.`);break;
      case 'luck':commandLog('Gl\u00fccksboost ist in der Web Edition nicht aktiv.');break;
      case 'win':
        if(Number.isFinite(n)&&n>=0){ await adminAdjustBalance({ delta: Math.trunc(n), reason: 'command_win' }); state.lastWin=Math.max(0,Math.trunc(n)); save(); renderUI(); commandLog(`${fmt(n)} Gewinn-Coins hinzugef\u00fcgt.`); }
        break;
      case 'jackpot':state.forceJackpot=true;commandLog('Jackpot f\u00fcr den n\u00e4chsten Spin vorgemerkt.');break;
      case 'kommunismus':case 'communism':adminAction('communism');break;
      case 'kapitalismus':case 'finale':adminAction('finale');break;
      case 'jonas':adminAction('jonas-toggle');break;
      case 'jonas_test':case 'jonas-test':adminAction('jonas-test');break;
      default:commandLog('Unbekannter Befehl. Verfügbar: give, set, bet, fs, xp, god, win, jackpot, kommunismus, kapitalismus, jonas, jonas_test.');
    }
  } catch(e) {
    console.warn('Admin command failed', e);
    commandLog('Befehl fehlgeschlagen (Server-Check/Rechte).');
  }
  $('adminCommand').value='';
}

function forcePattern(symbol='crown'){const g=randomGrid();for(let c=0;c<COLS;c++)g[c][1]=symbol;return g;}
function changeBet(delta){const next=clamp(state.betIndex+delta,0,BETS.length-1);if(next===state.betIndex)return;state.betIndex=next;renderUI();save();audio('click',.25);}
function maxBet(){let i=BETS.length-1;while(i>0&&BETS[i]>state.balance&&!state.god)i--;state.betIndex=i;renderUI();save();toast('Maximal möglicher Einsatz gesetzt.');audio('click',.25);}

function bindHoldRepeat(btn, fn){
  if(!btn) return;
  let t=null, i=null, fired=false;
  const clear=()=>{ clearTimeout(t); clearInterval(i); t=null; i=null; };
  const start=(e)=>{ if(e.button!==undefined && e.button!==0) return; e.preventDefault(); fired=true; fn(); clear(); t=setTimeout(()=>{ i=setInterval(fn, 90); }, 320); };
  const end=()=>{ clear(); };
  btn.addEventListener('pointerdown', start);
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointerleave', end);
  btn.addEventListener('pointercancel', end);
  btn.addEventListener('click', (e)=>{ if(fired){ e.preventDefault(); e.stopPropagation(); fired=false; } });
}

function startSpin(){
  if(state.spinning||state.gameOver||state.currentModal==='jonas-intro'||state.currentModal==='jonas-cinematic-modal'||state.currentModal==='jonas-gameover-modal'||state.currentModal==='commie-modal'||state.currentModal==='finale-screen')return;
  unlockAudio();if(state.musicEnabled && !state.musicStarted)startMusic(state.communist?'communist_theme':'capitalist_theme');
  const bet=BETS[state.betIndex],isFree=state.freeSpins>0;
  if(!isFree&&!state.god&&state.balance<bet){toast('Nicht genug Coins für diesen Einsatz.');audio('error',.5);if(state.balance<BETS[0]&&!state.admin)showGameOver('Keine Coins mehr.');return;}
  if(!isFree&&!state.god)state.balance-=bet;if(isFree)state.freeSpins--;
  hideWinBanner(); clearWinLineOverlay(); if(winAnimFrame){cancelAnimationFrame(winAnimFrame);winAnimFrame=null;}
  state.spinning=true;state.lastWin=0;state.spins++;save();renderUI();audio('start',.55);$('spinStatus').textContent=state.turbo?'Turbo':'Läuft...';
  let outcome;
  if(state.forceJackpot){outcome=forcePattern('crown');state.forceJackpot=false;}
  else if(state.guaranteedCommieWinIn > 0 && isFree){
    if(state.guaranteedCommieWinIn === 1){
      outcome=forcePattern('hammer_sickle');
      state.guaranteedCommieWinIn = 0;
      toast('☭ GARANTIERTER KOMMUNISMUS-WIN!');
    } else {
      state.guaranteedCommieWinIn--;
      if(state.communist&&((state.communistSpins+1)%2===0)){outcome=forcePattern('hammer_sickle');}
      else outcome=randomGrid();
    }
  }
  else if(state.communist&&((state.communistSpins+1)%2===0)){outcome=forcePattern('hammer_sickle');}
  else outcome=randomGrid();
  // Zufälliges Bonus-Event (erweiterbare Mechanik)
  state.bonusEvent = null;
  state.activeSpinMultiplier = 1;
  const bonusEvent = rollBonusEvent({isFree, bet});
  let outcomeForSpin = outcome;
  if(bonusEvent){
    const applied = applyBonusEvent(outcomeForSpin, bonusEvent);
    outcomeForSpin = applied.grid;
    state.bonusEvent = applied.event;
    if(state.bonusEvent && state.bonusEvent.id === 'multiplier_x2') state.activeSpinMultiplier = 2;
    if(state.bonusEvent && state.bonusEvent.id === 'multiplier_x3') state.activeSpinMultiplier = 3;
    if(state.bonusEvent && state.bonusEvent.id === 'freespin_drop'){ state.freeSpins += 2; }
    showBonusEventBanner(state.bonusEvent);
    setMessage(`BONUS-EVENT: ${applied.note || state.bonusEvent.label}`);
    audio('scatter', .45);
  }
  updateBonusBadge();
  renderUI();
  state.grid=outcomeForSpin;
  const rollDuration=state.turbo?520:980;
  const stagger=state.turbo?60:120; // staggered reel stops (120ms per reel)
  const totalDuration=renderRollingGrid(outcomeForSpin,rollDuration,stagger);
  clearTimeout(spinTimer);spinTimer=setTimeout(()=>finishSpin(outcomeForSpin,bet,isFree),totalDuration+90);
}
function formatCoinsShort(n){
  const v = Math.max(0, Math.floor(Number(n)||0));
  return v.toLocaleString('de-DE');
}

function syncJackpotsToUI(j){
  if(!j) return;
  if(j.mini != null) state.jackpots.mini = Number(j.mini);
  if(j.major != null) state.jackpots.major = Number(j.major);
  if(j.grand != null) state.jackpots.grand = Number(j.grand);
  const m=$('jackpotMini'), ma=$('jackpotMajor'), g=$('jackpotGrand');
  if(m) m.textContent = formatCoinsShort(state.jackpots.mini);
  if(ma) ma.textContent = formatCoinsShort(state.jackpots.major);
  if(g) g.textContent = formatCoinsShort(state.jackpots.grand);
}

function pulseJackpotCard(tier){
  const id = tier==='grand'?'jackpotGrand':tier==='major'?'jackpotMajor':'jackpotMini';
  const el=$(id); if(!el) return;
  el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
}

async function loadJackpots(){
  if(!cloud.client) return;
  try{
    const { data, error } = await cloud.client.rpc('get_jackpots');
    if(error) throw error;
    if(data) syncJackpotsToUI(data);
  }catch(_){
    // fallback: direct select (if RPC not installed yet)
    try{
      const { data } = await cloud.client.from('jackpots').select('id,amount');
      if(Array.isArray(data)){
        const j={};
        data.forEach(r=>{ j[r.id]=Number(r.amount); });
        syncJackpotsToUI(j);
      }
    }catch(__){}
  }
}

function ensureJackpotOverlay(){
  let el = document.getElementById('jackpotWinOverlay');
  if(el) return el;
  el = document.createElement('div');
  el.id='jackpotWinOverlay';
  el.className='jackpot-win-overlay';
  el.innerHTML = `
    <div class="jackpot-win-card" role="dialog" aria-modal="true" aria-label="Jackpot gewonnen">
      <div class="jackpot-win-kicker">JACKPOT GEWONNEN</div>
      <h2 class="jackpot-win-tier" id="jackpotWinTier">MINI JACKPOT</h2>
      <div class="jackpot-win-amount" id="jackpotWinAmount">+0 COINS</div>
      <div class="jackpot-win-note">Serverseitig berechnet · Nur virtuelle Spielcoins</div>
      <div class="jackpot-win-actions"><button class="primary-btn" id="jackpotWinClose" type="button">WEITER</button></div>
    </div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e)=>{ if(e.target===el) hideJackpotWin(); });
  el.querySelector('#jackpotWinClose').addEventListener('click', hideJackpotWin);
  return el;
}

let jackpotWinTimer = 0;
function showJackpotWin(tier, amount){
  const el = ensureJackpotOverlay();
  const t = (tier||'mini').toLowerCase();
  const label = t==='grand' ? 'GRAND JACKPOT' : t==='major' ? 'MAJOR JACKPOT' : 'MINI JACKPOT';
  $('jackpotWinTier').textContent = label;
  $('jackpotWinAmount').textContent = `+${formatCoinsShort(amount)} COINS`;
  el.classList.add('show');
  audio('jackpot', .95);
  setTimeout(()=>audio('win2', .75), 160);
  setTimeout(()=>audio('fs', .65), 360);
  clearTimeout(jackpotWinTimer);
  jackpotWinTimer = setTimeout(hideJackpotWin, 4200);
}
function hideJackpotWin(){
  const el=document.getElementById('jackpotWinOverlay');
  if(el) el.classList.remove('show');
  clearTimeout(jackpotWinTimer);
}

async function rollJackpotServerSide(){
  if(!cloud.client) return null;
  // Nur für echte angemeldete Session (anonymous auth zählt als authenticated)
  try{
    const seq = (state.spins||0);
    const { data, error } = await cloud.client.rpc('roll_jackpot', { p_spin_seq: seq });
    if(error) throw error;
    if(!data) return null;
    syncJackpotsToUI(data);
    if(data.hit){
      const tier = String(data.tier||'mini');
      const amount = Number(data.amount||0);
      if(Number.isFinite(Number(data.balance))){
        state.balance = Number(data.balance);
      } else {
        state.balance += amount;
      }
      state.lastWin = (Number(state.lastWin)||0) + amount;
      state.totalWon = Math.max(0, Math.round(Number(state.totalWon)||0) + Math.max(0, Math.round(amount)));
      if(amount > (Number(state.biggestWin)||0)) state.biggestWin = Math.max(0, Math.round(amount));
      state.jackpotHits = Math.max(0, Math.round(Number(state.jackpotHits)||0) + 1);
      // XP/Level serverseitig (RPC)
      state.lastResult = `JACKPOT! ${tier.toUpperCase()} +${formatCoinsShort(amount)} COINS`;
      pulseJackpotCard(tier);
      showJackpotWin(tier, amount);
      renderUI(); save();
    } else {
      // pools changed (contribution) - reflect subtly
      ['mini','major','grand'].forEach(pulseJackpotCard);
      renderUI();
    }
    return data;
  }catch(err){
    // Kein Client-seitiger Fallback für Jackpot-Berechnung (serverseitig erforderlich)
    console.warn('Jackpot RPC unavailable:', err?.message || err);
    return null;
  }
}

const BONUS_EVENTS = [
  { id:'wild_boost',    label:'WILD BOOST',     desc:'2-3 extra WILDs landen auf den Walzen.', weight: 2.2, color:'wilds' },
  { id:'multiplier_x2', label:'MULTIPLIKATOR x2', desc:'Gewinne dieses Spins werden verdoppelt.', weight: 1.8, color:'multiplier' },
  { id:'multiplier_x3', label:'MULTIPLIKATOR x3', desc:'Gewinne dieses Spins werden verdreifacht.', weight: 0.8, color:'multiplier' },
  { id:'freespin_drop', label:'FREISPIEL-DROP',  desc:'Du erhältst sofort 2 Freispiele.', weight: 1.2, color:'freespins' }
];

function rollBonusEvent(context={}){
  // Seltenes, zufälliges Bonus-Event (virtuelle Coins). Keine Auszahlungslogik-Manipulation von außen.
  // Chance moderat halten; im Free-Spin etwas seltener.
  const baseChance = context.isFree ? 0.06 : 0.10;
  if(Math.random() > baseChance) return null;
  const totalW = BONUS_EVENTS.reduce((a,e)=>a+e.weight,0);
  let r = Math.random() * totalW;
  for(const e of BONUS_EVENTS){
    r -= e.weight;
    if(r <= 0) return { ...e };
  }
  return { ...BONUS_EVENTS[0] };
}

function applyBonusEvent(grid, event){
  if(!event || !grid) return { grid, event:null, note:'' };
  const g = grid.map(col => col.slice());
  if(event.id === 'wild_boost'){
    const count = 2 + (Math.random() < 0.35 ? 1 : 0);
    let placed = 0, guard = 0;
    while(placed < count && guard < 40){
      guard++;
      const c = Math.floor(Math.random()*COLS);
      const r = Math.floor(Math.random()*ROWS);
      if(g[c][r] === 'scatter' || g[c][r] === 'wild') continue;
      g[c][r] = 'wild';
      placed++;
    }
    return { grid:g, event, note:`${event.label}: +${placed} WILD` };
  }
  if(event.id === 'multiplier_x2' || event.id === 'multiplier_x3'){
    return { grid:g, event, note:event.label };
  }
  if(event.id === 'freespin_drop'){
    return { grid:g, event, note:'+2 FREISPIELE' };
  }
  return { grid:g, event:null, note:'' };
}

function showBonusEventBanner(event){
  const host = document.querySelector('.cabinet-inner');
  if(!host || !event) return;
  let el = host.querySelector('.bonus-event-banner');
  if(!el){
    el = document.createElement('div');
    el.className = 'bonus-event-banner';
    host.appendChild(el);
  }
  el.className = `bonus-event-banner ${event.color||''}`;
  el.innerHTML = `<strong>${event.label}</strong><small>${event.desc}</small>`;
  // restart animation
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(showBonusEventBanner._t);
  showBonusEventBanner._t = setTimeout(()=>{ el.classList.remove('show'); }, 1900);
}

function updateBonusBadge(){
  const el = $('bonusEventBadge');
  if(!el) return;
  if(state.activeSpinMultiplier && state.activeSpinMultiplier > 1){
    el.innerHTML = `<span class="dot"></span><span>BONUS x${state.activeSpinMultiplier}</span>`;
    el.classList.add('show');
  } else if(state.bonusEvent && state.bonusEvent.label){
    el.innerHTML = `<span class="dot"></span><span>${state.bonusEvent.label}</span>`;
    el.classList.add('show');
  } else {
    el.innerHTML = '';
    el.classList.remove('show');
  }
}

function getLevelInfo(xp=state.xp, level=state.level){
  const safeXp = Math.max(0, Math.round(Number(xp)||0));
  const safeLevel = Math.max(1, Math.round(Number(level)||Math.floor(safeXp/1000)+1));
  const inLevel = safeXp % 1000;
  const pct = Math.max(0, Math.min(100, (inLevel/1000)*100));
  return { xp:safeXp, level:safeLevel, inLevel, pct, next:1000, toNext: 1000 - inLevel };
}

function getLevelReward(level){
  const l = Math.max(1, Math.round(Number(level)||1));
  // Virtuelle Belohnungen nur kosmetisch/info
  if(l >= 50) return 'Titel: Casino-Legende + goldener Rahmen';
  if(l >= 25) return 'Titel: High Roller + violetter Rahmen';
  if(l >= 10) return 'Titel: Profi + Neon-Rahmen';
  if(l >= 5) return 'Titel: Aufsteiger + Silber-Rahmen';
  return 'Titel: Rookie + Starter-Badge';
}

function renderXpUI(anim=true){
  const info = getLevelInfo();
  const badge = $('levelBadge');
  const fill = $('xpBarFill');
  const text = $('xpText');
  if(badge) badge.textContent = `LVL ${info.level}`;
  if(text) text.textContent = `${fmt(info.inLevel)} / 1000 XP`;
  if(fill){
    if(!anim) fill.style.transition = 'none';
    fill.style.width = `${info.pct}%`;
    if(!anim) { fill.offsetHeight; fill.style.transition = ''; }
  }
}

function showLevelUp(level, rewardText){
  let el = document.getElementById('levelUpOverlay');
  if(!el){
    el = document.createElement('div');
    el.id='levelUpOverlay';
    el.className='level-up-overlay';
    el.innerHTML = `
      <div class="level-up-card" role="dialog" aria-modal="true">
        <div class="level-up-kicker">LEVEL UP</div>
        <div class="level-up-level" id="levelUpLevel">1</div>
        <div class="level-up-reward" id="levelUpReward"></div>
        <div class="level-up-sub">XP wird serverseitig berechnet und vergeben (nur virtuelle Belohnungen).</div>
        <div class="modal-actions" style="justify-content:center;margin-top:18px">
          <button class="primary-btn" id="levelUpClose" type="button">WEITER</button>
        </div>
      </div>`;
    document.body.appendChild(el);
    el.addEventListener('click',(e)=>{ if(e.target===el) hideLevelUp(); });
    el.querySelector('#levelUpClose').onclick = hideLevelUp;
  }
  $('levelUpLevel').textContent = String(level);
  $('levelUpReward').textContent = `Belohnung: ${rewardText || getLevelReward(level)}`;
  el.classList.add('show');
  audio('win2', .75);
  setTimeout(()=>audio('fs', .5), 180);
}
function hideLevelUp(){
  const el=document.getElementById('levelUpOverlay');
  if(el) el.classList.remove('show');
}

function showLevelsOverview(){
  const cur = Math.max(1, Math.round(Number(state.level)||1));
  const milestones = [1,2,3,5,10,15,20,25,30,50];
  const items = milestones.map(l=>{
    const unlocked = cur >= l;
    const current = cur === l;
    return `<div class="level-item ${current?'current':''} ${!unlocked?'locked':''}">
      <div class="li-top"><span class="li-lvl">Level ${l}</span><span class="li-badge">${current?'AKTUELL':(unlocked?'FREI':'GESPERRT')}</span></div>
      <div class="li-xp">Ab ${fmt((l-1)*1000)} XP</div>
      <div class="li-xp" style="margin-top:6px;color:#e9ddbf">Belohnung: ${escapeHtml(getLevelReward(l))}</div>
    </div>`;
  }).join('');
  openModal(`<div class="eyebrow">LEVEL & XP</div>
    <h2>Level-Übersicht</h2>
    <p>XP werden serverseitig für Spielaktivitäten vergeben. Belohnungen sind virtuell.</p>
    <div class="profile-level-row"><span class="profile-level-badge">LEVEL ${cur}</span><span class="profile-xp-text">${fmt(Math.max(0,Number(state.xp)||0))} XP gesamt</span></div>
    <div class="profile-xp-bar" style="margin-top:10px"><div class="profile-xp-fill" style="width:${getLevelInfo().pct}%"></div></div>
    <div class="levels-grid">${items}</div>
    <div class="modal-actions"><button class="primary-btn" id="closeLevels">SCHLIESSEN</button></div>`, 'levels-modal');
  const c=$('closeLevels'); if(c) c.onclick=closeModal;
}

function awardXpLocalFallback(ctx){
  const oldLevel = Math.max(1, Math.round(Number(state.level)||1));
  const gain = 10
    + (Math.max(0, Math.round(Number(ctx?.totalWin)||0)) > 0 ? 10 : 0)
    + (ctx?.hasScatter ? 15 : 0)
    + (ctx?.hasBonus ? 10 : 0)
    + (ctx?.jackpot ? 50 : 0);
  state.xp = Math.max(0, Math.round(Number(state.xp)||0)) + gain;
  state.level = Math.max(1, Math.floor(state.xp / 1000) + 1);
  renderXpUI(true);
  save();
  if(state.level > oldLevel){
    showLevelUp(state.level, getLevelReward(state.level));
  }
  return { ok:true, xp:state.xp, level:state.level, xp_added:gain, local:true };
}
async function awardXpServerSide(ctx){
  if(!cloud.client || !cloud.user){
    return awardXpLocalFallback(ctx);
  }
  try{
    const payload = {
      p_spin_seq: Math.max(0, Math.round(Number(state.spins)||0)),
      p_total_win: Math.max(0, Math.round(Number(ctx?.totalWin)||0)),
      p_has_bonus: !!ctx?.hasBonus,
      p_has_scatter: !!ctx?.hasScatter,
      p_jackpot: !!ctx?.jackpot
    };
    const { data, error } = await cloud.client.rpc('award_xp', payload);
    if(error) throw error;
    if(!data || data.ok === false) return awardXpLocalFallback(ctx);
    const oldLevel = Math.max(1, Math.round(Number(state.level)||1));
    if(Number.isFinite(Number(data.xp))) state.xp = Math.max(0, Math.round(Number(data.xp)));
    if(Number.isFinite(Number(data.level))) state.level = Math.max(1, Math.round(Number(data.level)));
    renderXpUI(true);
    save();
    if(data.leveled_up || state.level > oldLevel){
      showLevelUp(state.level, getLevelReward(state.level));
    }
    return data;
  }catch(e){
    console.warn('award_xp RPC unavailable, using local XP fallback:', e?.message || e);
    return awardXpLocalFallback(ctx);
  }
}

const DAILY_REWARDS = [500,750,1000,1500,2000,3000,5000];
const DAILY_COSMETICS = {
  1: { type:'badge', id:'spark', label:'Badge: Spark', preview:'✦' },
  2: { type:'color', id:'gold', label:'Namensfarbe: Gold', color:'#e6c76a' },
  3: { type:'badge', id:'crown', label:'Badge: Krone', preview:'♛' },
  4: { type:'color', id:'silver', label:'Namensfarbe: Silber', color:'#d7dbe2' },
  5: { type:'badge', id:'diamond', label:'Badge: Diamant', preview:'◆' },
  6: { type:'color', id:'ruby', label:'Namensfarbe: Rubin', color:'#e58a8a' },
  7: { type:'badge', id:'elite', label:'Badge: Elite', preview:'★' },
};
const NAME_COLORS = {
  default: { label:'Standard', color:'' },
  gold: { label:'Gold', color:'#e6c76a' },
  silver: { label:'Silber', color:'#d7dbe2' },
  ruby: { label:'Rubin', color:'#e58a8a' },
};
const CHAT_BADGES = {
  none: { label:'Keins', icon:'' },
  spark: { label:'Spark', icon:'✦' },
  crown: { label:'Krone', icon:'♛' },
  diamond: { label:'Diamant', icon:'◆' },
  elite: { label:'Elite', icon:'★' },
};
const CHAT_TITLES = {
  none: { label:'Kein Titel' },
  starter: { label:'Starter' },
  grinder: { label:'Grinder' },
  highroller: { label:'High Roller' },
  lucky: { label:'Lucky' },
  vip: { label:'VIP' },
};

function badgeSvg(id, size=44){
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"`;
  if(id==='spark') return `<svg ${common}><defs><linearGradient id="gSpark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f6e7a8"/><stop offset="100%" stop-color="#cfa84a"/></linearGradient></defs><circle cx="12" cy="12" r="9" fill="rgba(216,184,106,.10)" stroke="rgba(216,184,106,.45)"/><path d="M12 5l1.2 3.2L16.5 9.5l-3.3 1.3L12 14l-1.2-3.2L7.5 9.5l3.3-1.3L12 5Z" fill="url(#gSpark)"/></svg>`;
  if(id==='crown') return `<svg ${common}><defs><linearGradient id="gCrown" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7e8a6"/><stop offset="100%" stop-color="#d2a84e"/></linearGradient></defs><circle cx="12" cy="12" r="9" fill="rgba(216,184,106,.10)" stroke="rgba(216,184,106,.45)"/><path d="M7 15h10l-1-6-2.2 2.2L12 8l-1.8 3.2L8 9l-1 6Z" fill="url(#gCrown)" stroke="#8a6a22" stroke-width=".6"/></svg>`;
  if(id==='diamond') return `<svg ${common}><defs><linearGradient id="gDia" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff3bf"/><stop offset="100%" stop-color="#d8b86a"/></linearGradient></defs><circle cx="12" cy="12" r="9" fill="rgba(216,184,106,.10)" stroke="rgba(216,184,106,.45)"/><path d="M8 9l4-3 4 3-4 9-4-9Z" fill="url(#gDia)" stroke="#8a6a22" stroke-width=".6"/><path d="M8 9h8l-4 9-4-9Z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width=".6"/></svg>`;
  if(id==='elite') return `<svg ${common}><defs><linearGradient id="gElite" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0a8"/><stop offset="100%" stop-color="#d4a93f"/></linearGradient></defs><circle cx="12" cy="12" r="9" fill="rgba(216,184,106,.10)" stroke="rgba(216,184,106,.45)"/><path d="M12 5.5l1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L12 5.5Z" fill="url(#gElite)" stroke="#8a6a22" stroke-width=".6"/></svg>`;
  return '';
}

function getDailyRewardForDay(day){
  const d = Math.max(1, Math.min(7, Math.round(Number(day)||1)));
  return DAILY_REWARDS[d-1] || 500;
}
function getDailyCosmeticForDay(day){
  const d = Math.max(1, Math.min(7, Math.round(Number(day)||1)));
  return DAILY_COSMETICS[d] || null;
}
function ensureCosmetics(){
  if(!state.cosmetics || typeof state.cosmetics !== 'object') state.cosmetics = { unlockedBadges: [], unlockedColors: [], badge:'none', nameColor:'default', title:'none', customTitle:'' };
  if(!Array.isArray(state.cosmetics.unlockedBadges)) state.cosmetics.unlockedBadges = [];
  if(!Array.isArray(state.cosmetics.unlockedColors)) state.cosmetics.unlockedColors = [];
  if(typeof state.cosmetics.badge !== 'string') state.cosmetics.badge = 'none';
  if(typeof state.cosmetics.nameColor !== 'string') state.cosmetics.nameColor = 'default';
  if(typeof state.cosmetics.title !== 'string') state.cosmetics.title = 'none';
  if(typeof state.cosmetics.customTitle !== 'string') state.cosmetics.customTitle = '';
  return state.cosmetics;
}
function getActiveTitle(){
  const c = ensureCosmetics();
  const custom = (c.customTitle||'').trim().slice(0,18);
  if(custom) return custom;
  const id = c.title;
  return (CHAT_TITLES[id] && id !== 'none') ? CHAT_TITLES[id].label : '';
}
function hasCosmetic(type, id){
  const c = ensureCosmetics();
  return type === 'badge' ? c.unlockedBadges.includes(id) : c.unlockedColors.includes(id);
}
function unlockCosmetic(type, id){
  const c = ensureCosmetics();
  const arr = type === 'badge' ? c.unlockedBadges : c.unlockedColors;
  if(!arr.includes(id)) arr.push(id);
}
function unlockCosmeticsUpToDay(day){
  const max = Math.max(0, Math.min(7, Math.round(Number(day)||0)));
  for(let d=1; d<=max; d++){
    const cos = getDailyCosmeticForDay(d);
    if(cos) unlockCosmetic(cos.type, cos.id);
  }
}
function getActiveNameColor(){
  const c = ensureCosmetics();
  const id = c.nameColor;
  if(id !== 'default' && !c.unlockedColors.includes(id)) return '';
  return (NAME_COLORS[id] && NAME_COLORS[id].color) || '';
}
function getActiveBadgeIcon(){
  const c = ensureCosmetics();
  const id = c.badge;
  if(id !== 'none' && !c.unlockedBadges.includes(id)) return '';
  return (CHAT_BADGES[id] && CHAT_BADGES[id].icon) || '';
}

async function fetchDailyRewardState(){
  if(!cloud.client) return { ok:false, reason:'no_supabase' };
  const { data, error } = await cloud.client.rpc('get_daily_reward_state');
  if(error) throw error;
  return data || { ok:false };
}

function renderDailyRewardModal(stateData){
  const streak = Math.max(0, Math.round(Number(stateData?.streak)||0));
  const canClaim = !!stateData?.can_claim;
  const nextStreak = Math.max(1, Math.min(7, Math.round(Number(stateData?.next_streak)|| (streak>=7?1:streak+1))));
  const todayLabel = stateData?.today ? String(stateData.today) : '';
  unlockCosmeticsUpToDay(streak);
  ensureCosmetics();
  const cards = Array.from({length:7}, (_,i)=>{
    const day = i+1;
    const reward = getDailyRewardForDay(day);
    const cos = getDailyCosmeticForDay(day);
    const claimed = canClaim ? (day <= streak) : (day <= streak);
    const isToday = day === nextStreak;
    const unlocked = hasCosmetic(cos.type, cos.id);
    const cls = ['daily-day', claimed ? 'claimed':'', isToday ? 'today':'', (isToday && canClaim) ? 'can-claim':''].filter(Boolean).join(' ');
    const icon = cos.type === 'badge'
      ? badgeSvg(cos.id, 40)
      : `<svg class="daily-cos-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    return `<div class="${cls}">
      <span class="day-num">TAG ${day}</span>
      <span class="daily-day-icon" aria-hidden="true">${icon}</span>
      <span class="day-reward">${fmt(reward)}</span>
      <span class="day-sub">Coins</span>
      <span class="day-cosmetic ${unlocked?'is-unlocked':''}">${escapeHtml(cos.label)}</span>
    </div>`;
  }).join('');

  const c = ensureCosmetics();
  const colorOptions = Object.keys(NAME_COLORS).filter(id => id==='default' || c.unlockedColors.includes(id)).map(id=>{
    const o = NAME_COLORS[id];
    const active = c.nameColor === id;
    const dot = id==='default' ? '' : `<span class="cos-dot" style="--cos:${o.color}"></span>`;
    return `<button type="button" class="cos-chip ${active?'active':''}" data-cos-color="${escapeHtml(id)}">${dot}${escapeHtml(o.label)}</button>`;
  }).join('');
  const badgeOptions = Object.keys(CHAT_BADGES).filter(id => id==='none' || c.unlockedBadges.includes(id)).map(id=>{
    const o = CHAT_BADGES[id];
    const active = c.badge === id;
    const img = (id!=='none') ? `<span class="cos-badge-icon">${badgeSvg(id,18)}</span>` : '';
    return `<button type="button" class="cos-chip ${active?'active':''}" data-cos-badge="${escapeHtml(id)}">${img}${escapeHtml(o.label)}</button>`;
  }).join('');

  openModal(`<div class="eyebrow">TÄGLICHE BELOHNUNG</div>
    <div class="daily-head">
      <div>
        <h2 style="margin:0 0 6px">Daily Reward</h2>
        <p style="margin:0;color:var(--text-2)">Hole deine Belohnung ab und schalte Chat-Badges & Namensfarben frei.</p>
      </div>
      <div class="daily-streak"><small>AKTUELLE STREAK</small><b id="dailyStreakValue">${streak} / 7</b></div>
    </div>
    <div class="daily-calendar" id="dailyCalendar">${cards}</div>
    <div class="daily-claim-wrap">
      <div class="daily-claim-note" id="dailyClaimNote">${canClaim ? `Heute verfügbar (Tag ${nextStreak}): +${fmt(getDailyRewardForDay(nextStreak))} Coins · ${escapeHtml(getDailyCosmeticForDay(nextStreak).label)}` : `Heute bereits abgeholt. Komm morgen wieder.`}${todayLabel?`<br><small style="color:var(--text-3)">Server-Tag (UTC): ${escapeHtml(todayLabel)}</small>`:''}</div>
      <button class="daily-claim-btn" id="dailyClaimBtn" ${canClaim?'':'disabled'}>${canClaim ? 'BELOHNUNG ABHOLEN' : 'BEREITS ABGEHOLT'}</button>
    </div>
    <div class="daily-cosmetics">
      <div class="daily-cos-title">Freigeschaltete Chat-Cosmetics</div>
      <div class="daily-cos-group"><div class="daily-cos-label">Namensfarbe</div><div class="daily-cos-chips">${colorOptions}</div></div>
      <div class="daily-cos-group"><div class="daily-cos-label">Badge</div><div class="daily-cos-chips">${badgeOptions}</div></div>
    </div>`, 'daily-modal');

  const btn = $('dailyClaimBtn');
  if(btn) btn.onclick = claimDailyReward;
  document.querySelectorAll('[data-cos-color]').forEach(b=> b.onclick = ()=>{
    ensureCosmetics().nameColor = b.getAttribute('data-cos-color') || 'default';
    save(); renderDailyRewardModal(stateData);
  });
  document.querySelectorAll('[data-cos-badge]').forEach(b=> b.onclick = ()=>{
    ensureCosmetics().badge = b.getAttribute('data-cos-badge') || 'none';
    save(); renderDailyRewardModal(stateData);
  });
}

async function openDailyReward(){
  audio('click', .25);
  if(!cloud.client || !cloud.user){
    const ok = await cloud.ensureConnected();
    if(!ok){
      toast('Daily Reward braucht eine Cloud-Verbindung (' + (cloud.lastError || 'offline') + ').');
      return;
    }
  }
  try{
    const stateData = await fetchDailyRewardState();
    renderDailyRewardModal(stateData);
  }catch(e){
    console.warn('Daily reward state failed', e);
    toast('Daily Reward konnte nicht geladen werden (SQL v9 eingerichtet?).');
  }
}

function animateDailyClaim(day){
  const cal = document.getElementById('dailyCalendar');
  if(!cal) return;
  const card = cal.querySelectorAll('.daily-day')[Math.max(0, Math.min(6, day-1))];
  if(!card) return;
  const burst = document.createElement('div');
  burst.className = 'daily-claim-burst';
  for(let i=0;i<10;i++){
    const s=document.createElement('span');
    const a=(Math.PI*2*i)/10;
    const d=28 + Math.random()*22;
    s.style.setProperty('--bx', `${Math.cos(a)*d}px`);
    s.style.setProperty('--by', `${Math.sin(a)*d}px`);
    s.style.background = i%2 ? '#f0d78a' : '#d8b86a';
    burst.appendChild(s);
  }
  card.appendChild(burst);
  card.classList.add('claimed');
  setTimeout(()=>burst.remove(), 800);
}

async function claimDailyReward(){
  const btn = $('dailyClaimBtn');
  if(btn) btn.disabled = true;
  try{
    const { data, error } = await cloud.client.rpc('claim_daily_reward');
    if(error) throw error;
    if(!data || !data.ok){
      const reason = data?.reason || 'unknown';
      if(reason === 'already_claimed'){
        toast('Heute schon abgeholt (Serverprüfung).');
      } else {
        toast('Daily Reward fehlgeschlagen.');
      }
      const s = await fetchDailyRewardState().catch(()=>null);
      if(s) renderDailyRewardModal(s);
      return;
    }
    // Server hat Belohnung vergeben
    if(Number.isFinite(Number(data.balance))) state.balance = Number(data.balance);
    const claimedDay = Number(data.streak)||1;
    unlockCosmeticsUpToDay(claimedDay);
    renderUI(); save();
    audio('win1', .8);
    setTimeout(()=>audio('coin', .6), 120);
    animateDailyClaim(claimedDay);
    const note = $('dailyClaimNote');
    const cos = getDailyCosmeticForDay(claimedDay);
    const cosImg = (cos && cos.type === 'badge') ? `<span class="daily-unlock-badge">${badgeSvg(cos.id, 28)}</span>` : '';
    if(note) note.innerHTML = `Belohnung abgeholt: <b style="color:#f0d78a">+${fmt(Number(data.reward)||0)} Coins</b> (Tag ${claimedDay})${cos ? `<span class="daily-unlock-inline">${cosImg}<span>Freigeschaltet: ${escapeHtml(cos.label)}</span></span>` : ''}`;
    toast(`Daily Reward: +${fmt(Number(data.reward)||0)} Coins${cos && cos.type==='badge' ? ' + Badge!' : ''}`);
    // Refresh modal state after animation
    setTimeout(async ()=>{
      try{ const s = await fetchDailyRewardState(); renderDailyRewardModal(s); }catch(_){}
    }, 900);
  }catch(e){
    console.warn('Claim daily reward failed', e);
    toast('Daily Reward konnte nicht abgeholt werden (Server/SQL v9 prüfen).');
    try{ const s = await fetchDailyRewardState(); renderDailyRewardModal(s); }catch(_){}
  }
}

async function logSpinResult(result, bet, isFree){
  if(!cloud.client) return;
  try{
    const payload = {
      spin_seq: Number(state.spins||0),
      bet: Math.max(0, Math.floor(Number(bet)||0)),
      total_win: Math.max(0, Math.floor(Number(result?.total)||0)),
      base_mult: Math.max(1, Math.floor(Number(result?.baseMult)||1)),
      bonus_mult: Math.max(1, Math.floor(Number(result?.bonusMult)||1)),
      luck_mult: Number(result?.luckMult||1),
      scatter_count: Math.max(0, Math.floor(Number(result?.scatter?.count)||0)),
      bonus_event: state?.bonusEvent?.id || null,
      result_json: {
        wins: (result?.wins||[]).slice(0,10).map(w=>({line:w.line,symbol:w.symbol,count:w.count,payout:w.payout})),
        scatter: result?.scatter || null,
        free: !!isFree
      }
    };
    await cloud.client.from('spin_logs').insert(payload);
  }catch(_){ /* optional audit log */ }
}

function getWinTier(total, bet){
  if(!total || total <= 0) return 'none';
  const r = total / Math.max(1, bet);
  if(r >= 50) return 'mega';
  if(r >= 20) return 'big';
  if(r >= 5) return 'medium';
  return 'small';
}

function playWinSfx(tier, hasScatter){
  if(hasScatter){ audio('scatter',.82); setTimeout(()=>audio('fs',.72),260); }
  if(tier==='mega'){
    audio('win2',.9); setTimeout(()=>audio('win1',.75),120); setTimeout(()=>audio('win2',.7),260);
  } else if(tier==='big'){
    audio('win2',.86); setTimeout(()=>audio('win1',.55),140);
  } else if(tier==='medium'){
    if(!hasScatter) audio('win1',.78);
  } else if(tier==='small'){
    if(!hasScatter) audio('win1',.58);
  } else {
    audio('stop',.48);
  }
}

function finishSpin(grid,bet,isFree){
  const bonusMult = (state.activeSpinMultiplier && Number.isFinite(Number(state.activeSpinMultiplier))) ? Math.max(1, Number(state.activeSpinMultiplier)) : 1;
  const mult=(isFree?FREE_MULT:1) * bonusMult;
  const result=evaluate(grid,bet,mult);
  const luck = (state.admin && Number.isFinite(Number(state.luckMult))) ? Math.max(0.1, Math.min(25, Number(state.luckMult))) : 1;
  result.total = Math.round(result.total * luck);
  result.bonusMult = bonusMult;
  result.baseMult = (isFree?FREE_MULT:1);
  result.luckMult = luck;
  const winTier = getWinTier(result.total, bet);
  state.lastWin=result.total;state.balance+=result.total;
  // Spielerstatistiken (Account-gebunden)
  const spent = (!isFree && !state.god) ? bet : 0;
  state.totalWon = Math.max(0, Math.round(Number(state.totalWon)||0) + Math.max(0, Math.round(result.total||0)));
  state.totalLost = Math.max(0, Math.round(Number(state.totalLost)||0) + Math.max(0, Math.round(spent)));
  if(result.total > (Number(state.biggestWin)||0)) state.biggestWin = Math.max(0, Math.round(result.total));
  if(state.bonusEvent) state.bonusHits = Math.max(0, Math.round(Number(state.bonusHits)||0) + 1);
  // XP/Level werden serverseitig vergeben (siehe award_xp RPC). Kein clientseitiges Hochrechnen als Quelle.
  const multNote = (bonusMult>1 ? ` · BONUS x${bonusMult}` : '');
  state.lastResult=result.total?`GEWINN ${fmt(result.total)} COINS${multNote}${result.scatter?` +${result.scatter.fs} FREISPIELE`:''}`:(state.bonusEvent?`Kein Gewinn · ${state.bonusEvent.label} aktiv`:'Kein Gewinn - die nächste Runde wartet.');
  if(result.scatter){state.freeSpins+=result.scatter.fs;}
  playWinSfx(winTier, !!result.scatter);
  const bigWin = winTier==='big' || winTier==='mega';
  const megaWin = winTier==='mega';
  renderGrid(result.wins, {bigWin, megaWin, winTier});renderLineHighlights(result.wins, winTier);renderWinLineOverlay(result.wins, winTier);setMessage(state.lastResult);
  state.spinning=false;$('spinStatus').textContent=result.total?'Gewinn!':'Bereit';renderUI();save();
  if(result.total>0){ showWinBanner(result.total, winTier); animateWinAmount(result.total, winTier); }
  if(state.communist){state.communistSpins++;state.communistSpinsLeft=Math.max(0,10-state.communistSpins);const left=state.communistSpinsLeft;if([5,3,2,1].includes(left)&&!state.warningsSeen.includes(left)){state.warningsSeen.push(left);toast(`ACHTUNG: ${left} SPIN${left===1?'':'S'} BIS ZUM FINALE!`);audio('tick',.6);}
    if(left===0){setTimeout(startCapitalistFinale,900);return;}}
  // Spin-Ergebnis protokollieren (Nachvollziehbarkeit, optional)
  logSpinResult(result, bet, isFree);
  const hadBonusEvent = !!state.bonusEvent;
  const hadScatter = !!result.scatter;
  // Bonus-Event Status zurücksetzen (Event war nur für diesen Spin)
  state.activeSpinMultiplier = 1;
  state.bonusEvent = null;
  updateBonusBadge();
  if(state.balance<BETS[0]&&!state.freeSpins&&!state.admin&&!state.god){setTimeout(()=>showGameOver('Dein Kontostand ist aufgebraucht.'),700); /* trotzdem Jackpot-Roll nicht nötig */ }
  // Serverseitige Jackpot-Berechnung (nur virtuelle Coins). Ergebnis darf nicht vom Client bestimmt werden.
  rollJackpotServerSide().then((jp)=>{
    // Serverseitige XP/Level-Vergabe (nur virtuelle Belohnungen)
    awardXpServerSide({ totalWin: result.total, hasBonus: hadBonusEvent, hasScatter: hadScatter, jackpot: !!(jp && jp.hit) }).catch(()=>{});
  }).catch(()=>{
    awardXpServerSide({ totalWin: result.total, hasBonus: hadBonusEvent, hasScatter: hadScatter, jackpot: false }).catch(()=>{});
  }).finally(()=>{
    if (cloud?.enabled && cloud?.user) { cloud.flush().catch(()=>{}); }
    if(state.auto&&!state.gameOver&&!state.spinning){
      clearTimeout(autoTimer);autoTimer=setTimeout(startSpin,state.turbo?240:620);
    }
  });
}
function showGameOver(reason){state.gameOver=true;state.auto=false;openModal(`<div class="eyebrow">SPIELRUNDE BEENDET</div><h2>GAME OVER</h2><p>${reason}</p><p>Dein Kontostand: <strong>${fmt(state.balance)} Coins</strong></p><div class="modal-actions"><button class="primary-btn" id="gameRestart">NEUES SPIEL</button></div>`);$('gameRestart').onclick=()=>{state.balance=START_COINS;state.betIndex=3;state.freeSpins=0;state.lastWin=0;state.gameOver=false;state.communist=false;state.communistSpins=0;state.spins=0;state.warningsSeen=[];state.commieEditRewarded=false;state.guaranteedCommieWinIn=0;save();renderGrid();renderUI();closeModal();};}
function toggleAuto(){state.auto=!state.auto;if(state.auto&&!state.spinning)startSpin();if(!state.auto)clearTimeout(autoTimer);renderUI();audio('click',.25);}

function tickJonas(dt){
  // hide popup timer
  if (state.jonasNoticeTimer > 0) {
    state.jonasNoticeTimer -= dt;
    if (state.jonasNoticeTimer <= 0) $('jonasNotice').classList.remove('show');
  }
  // Auto Jonas messages globally (Head-Admin global setting; default 30 min)
  if (state.gameOver) return;
  if (!state.jonasGlobalAutoEnabled) return;
  const intervalMs = Math.max(1, Math.round(Number(state.jonasGlobalIntervalMin)||30)) * 60 * 1000;
  if (typeof state.jonasAutoTimer !== 'number') state.jonasAutoTimer = 15 + Math.random()*20; // kurzer Start-Offset
  state.jonasAutoTimer -= dt;
  if (state.jonasAutoTimer <= 0) {
    state.jonasAutoTimer = Math.max(60, intervalMs / 1000);
    maybePostAutoJonas();
  }
}

async function maybePostAutoJonas(){
  if (!cloud.enabled || !cloud.client || !cloud.user) return;
  if (!state.jonasGlobalAutoEnabled) return;
  const now = Date.now();
  const intervalMs = Math.max(1, Math.round(Number(state.jonasGlobalIntervalMin)||30)) * 60 * 1000;
  const guardMs = Math.max(60000, intervalMs - 15000);
  if (lastJonasChatAt && (now - lastJonasChatAt) < guardMs) return;
  if (now - lastJonasAutoPostAt < guardMs) return;
  // check DB for latest jonas message to reduce duplicates across clients
  try {
    const { data } = await cloud.client
      .from('chat_messages')
      .select('id,created_at,kind,player_name')
      .eq('kind','jonas')
      .order('created_at', { ascending: false })
      .limit(1);
    const last = Array.isArray(data) && data[0];
    if (last && last.created_at) {
      const t = Date.parse(last.created_at) || 0;
      if (t > lastJonasChatAt) lastJonasChatAt = t;
      if (Date.now() - t < guardMs) return;
    }
  } catch (_) { /* ignore and try posting */ }
  const msg = choose(JONAS_MESSAGES);
  await postJonasGlobalMessage(msg, {auto:true});
}
function renderLoop(now){const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;tickJonas(dt);requestAnimationFrame(renderLoop);}

function setProfileAfterGame(){state.player='';state.admin=false;showLogin();}
function handleKey(e){
  if(e.key==='F11'){e.preventDefault();toggleFullscreen();return;}
  if(e.key==='Escape'){if($('adminDrawer').classList.contains('open'))closeAdmin();else if(state.currentModal)closeModal();return;}
  if(e.key==='F1'){ if(isHeadAdmin()){ e.preventDefault(); openAdminDrawer(); } return;}
  if(state.currentModal){if(e.key==='Enter'&&state.currentModal===''){closeModal();}return;}
  if(e.code==='Space'||e.key==='Enter'){e.preventDefault();startSpin();}
  else if(e.key==='ArrowUp')changeBet(1);else if(e.key==='ArrowDown')changeBet(-1);
  else if(e.key.toLowerCase()==='a')toggleAuto();else if(e.key.toLowerCase()==='t'){state.turbo=!state.turbo;renderUI();}
  else if(e.key.toLowerCase()==='m'){ if(state.balance <= 0 && !state.communist) toggleCommunism(); }
}

function showJonasProfileBig(){
  openModal(`<div class="jonas-profile-big"><img src="assets/portraits/jonas_avatar.jpg" alt="Jonas Profilbild groß" class="jonas-profile-big-img"><div class="modal-actions"><button class="primary-btn" id="closeJonasBig">ZURÜCK</button></div></div>`, 'jonas-profile-modal');
  $('closeJonasBig').onclick = () => showJonasProfile();
}

function showJonasProfile(opts={}){
  openModal(`<div class="eyebrow">SPIELERPROFIL</div>
    <div class="jonas-profile-head">
      <button class="jonas-profile-avatar-btn" id="jonasAvatarBig" aria-label="Profilbild groß anzeigen"><img src="assets/portraits/jonas_avatar.jpg" alt="Jonas Profilbild" class="jonas-profile-avatar"></button>
      <div>
        <h2 style="margin:0 0 4px">Jonas</h2>
        <p style="margin:0;color:#d48b7b;font-weight:700">Ewiger Verlierer · offiziell hoffnungsloser Fall</p>
      </div>
    </div>
    <div class="admin-stats jonas-stats-grid">
      <div><small>KONTOSTAND</small><b>-∞ Coins</b></div>
      <div><small>GRÖSSTER GEWINN</small><b>0,01 (aus Versehen)</b></div>
      <div><small>VERLUSTE</small><b>Alle. Wirklich alle.</b></div>
      <div><small>GLÜCK</small><b>404 nicht gefunden</b></div>
      <div><small>LIEBLINGSSTRATEGIE</small><b>Noch ein Spin...</b></div>
      <div><small>SELBSTVERTRAUEN</small><b>Historisch niedrig</b></div>
      <div><small>LIEBLINGSPOLITIKER</small><b>Christian Lindner<br><span style="font-weight:500;color:#cfc8be">"FDP und Kapitalismus maxxing"</span></b></div>
    </div>
    <p style="font-size:12px;color:#b8b1aa">Status: Hat gerade wieder "nur noch einen Spin" gemacht. Das Casino schickt ihm schon Weihnachtskarten.</p>
    <div class="modal-actions"><button class="primary-btn" id="closeJonasProfile">ZURÜCK</button></div>`, 'jonas-profile-modal');
  $('jonasAvatarBig').onclick = showJonasProfileBig;
  const backFn = typeof opts.back === 'function' ? opts.back : null;
  $('closeJonasProfile').onclick = () => { if (backFn) { audio('click',.2); backFn(); } else closeModal(); };
}

function showJonasChat(){
  const hist = Array.isArray(state.jonasChatHistory) ? state.jonasChatHistory : [];
  const esc = (s)=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const msgs = hist.length ? hist.map(m=>{
    const t = m.ts ? new Date(m.ts).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '';
    const body = esc(String(m.msg||'').replace(/^Jonas:\s*/,''));
    return `<div class="chat-msg"><img class="chat-avatar" src="assets/portraits/jonas_avatar.jpg" alt="Jonas"><div class="chat-bubble"><div class="chat-name">Jonas</div><div class="chat-text">${body}</div>${t?`<div class="chat-time">${esc(t)}</div>`:''}</div></div>`;
  }).join('') : `<div class="chat-empty">Noch keine Nachrichten von Jonas. Spiel weiter als Jonas, dann meldet er sich sicher...</div>`;
  openModal(`<div class="eyebrow">NACHRICHTEN</div>
    <div class="jonas-profile-head" style="margin-bottom:10px">
      <img src="assets/portraits/jonas_avatar.jpg" alt="Jonas" class="jonas-profile-avatar" style="width:52px;height:52px">
      <div><h2 style="margin:0 0 2px">Jonas</h2><p style="margin:0;color:#9d97a3;font-size:12px">Letzte Nachrichten</p></div>
    </div>
    <div class="jonas-chat-list" id="jonasChatList">${msgs}</div>
    <div class="modal-actions"><button class="ghost-btn" id="openJonasProfileFromChat">PROFIL</button><button class="primary-btn" id="closeJonasChat">ZURÜCK</button></div>`, 'jonas-chat-modal');
  const list=$('jonasChatList'); if(list) list.scrollTop = list.scrollHeight;
  $('closeJonasChat').onclick = closeModal;
  $('openJonasProfileFromChat').onclick = () => { audio('click',.25); showJonasProfile({back: showJonasChat}); };
}

function openNameChange(){
  audio('click', .25);
  const current = escapeHtml(state.player || '');
  openModal(`<div class="eyebrow">PROFIL</div>
    <h2>Name ändern</h2>
    <p>Wähle einen neuen Anzeigenamen.</p>
    <div class="entry-form" style="margin-top:10px">
      <label for="nameChangeInput">Neuer Name</label>
      <input id="nameChangeInput" maxlength="24" autocomplete="off" value="${current}" placeholder="Name eingeben">
      <div id="nameChangeError" class="login-error" role="alert"></div>
    </div>
    <div class="modal-actions">
      <button class="ghost-btn" id="nameChangeCancel">ABBRECHEN</button>
      <button class="primary-btn" id="nameChangeSave">SPEICHERN</button>
    </div>`, 'profile-modal');
  const input = $('nameChangeInput');
  const err = $('nameChangeError');
  if (input) { input.focus(); input.select(); }
  const saveName = async ()=>{
    const name = (input?.value || '').trim();
    if (!name) { if(err) err.textContent='Bitte gib einen Namen ein.'; return; }
    if (name.toLowerCase() === 'admin') { if(err) err.textContent='Dieser Name ist reserviert.'; return; }
    if (isReservedPlayerName(name)) { if(err) err.textContent='Dieser Name ist reserviert.'; return; }
    state.player = name.slice(0,24);
    state.jonasEnabled = state.player.toLowerCase() === 'jonas';
    state.jonasTimer = state.jonasEnabled ? 15 : 180;
    save();
    renderUI();
    try { if (cloud && cloud.enabled && cloud.user) await cloud.pushSave(); } catch(_) {}
    toast('Name aktualisiert.');
    showProfile('__player');
  };
  $('nameChangeCancel').onclick = () => showProfile('__player');
  $('nameChangeSave').onclick = saveName;
  if (input) input.addEventListener('keydown', (e)=>{ if(e.key==='Enter') saveName(); });
}

function showProfile(key, opts = {}){
  if (key === 'jonas') { showJonasProfile({back: typeof opts.back==='function'?opts.back:null}); return; }
  const p = (state.player || 'GAST').trim();
  const pl = p.toLowerCase();
  const esc = (str)=>String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const isYou = key === '__player' || String(key).toLowerCase() === pl;
  const name = key === '__player' ? p : (String(key).startsWith('user:') ? (opts.name || 'Spieler') : String(key));
  const avatarUrl = isYou ? (state.avatarUrl || '') : (opts.avatarUrl || '');
  const level = isYou ? Math.max(1, Math.round(Number(state.level)||1)) : Math.max(1, Math.round(Number(opts.level)||1));
  const xp = isYou ? Math.max(0, Math.round(Number(state.xp)||0)) : Math.max(0, Math.round(Number(opts.xp)||0));
  const xpInLevel = xp % 1000;
  const xpPct = Math.max(0, Math.min(100, (xpInLevel/1000)*100));
  const totalWon = isYou ? Math.max(0, Math.round(Number(state.totalWon)||0)) : Math.max(0, Math.round(Number(opts.totalWon)||0));
  const totalLost = isYou ? Math.max(0, Math.round(Number(state.totalLost)||0)) : Math.max(0, Math.round(Number(opts.totalLost)||0));
  const biggestWin = isYou ? Math.max(0, Math.round(Number(state.biggestWin)||0)) : Math.max(0, Math.round(Number(opts.biggestWin)||0));
  const spins = isYou ? Math.max(0, Math.round(Number(state.spins)||0)) : Math.max(0, Math.round(Number(opts.spins)||0));
  const bonusHits = isYou ? Math.max(0, Math.round(Number(state.bonusHits)||0)) : Math.max(0, Math.round(Number(opts.bonusHits)||0));
  const jackpotHits = isYou ? Math.max(0, Math.round(Number(state.jackpotHits)||0)) : Math.max(0, Math.round(Number(opts.jackpotHits)||0));
  const net = totalWon - totalLost;
  const profile = {
    name,
    subtitle: isYou ? 'Dein Account · Live-Statistiken' : 'Spielerprofil (Cloud)',
    color:'#e0b85c',
    stats: isYou ? [
      ['LEVEL', `Level ${level}`],
      ['XP', `${fmt(xp)} XP`],
      ['KONTOSTAND', `${fmt(Math.max(0, Math.round(state.balance)))} Coins`],
      ['SPINS', String(spins)],
      ['GESAMT GEWONNEN', `${fmt(totalWon)} Coins`],
      ['GESAMT EINGESETZT', `${fmt(totalLost)} Coins`],
      ['NETTO', `${net>=0?'+':''}${fmt(net)} Coins`],
      ['GRÖSSTER GEWINN', `${fmt(biggestWin)} Coins`],
      ['BONUS-EVENTS', String(bonusHits)],
      ['JACKPOTS', String(jackpotHits)],
      ['FREISPIELE', String(Math.max(0, Math.round(Number(state.freeSpins)||0)))],
      ['STATUS', state.gameOver ? 'Game Over' : 'Aktiv']
    ] : [
      ['LEVEL', `Level ${level}`],
      ['KONTOSTAND', `${fmt(Math.max(0, Math.round(Number(opts.balance)||0)))} Coins`],
      ['SPINS', String(spins)],
      ['GESAMT GEWONNEN', `${fmt(totalWon)} Coins`],
      ['GRÖSSTER GEWINN', `${fmt(biggestWin)} Coins`],
      ['JACKPOTS', String(jackpotHits)]
    ],
    note: isYou ? 'Deine Statistiken werden lokal und (wenn verbunden) deinem Cloud-Account zugeordnet gespeichert.' : (opts.tag || 'Öffentliche Profildaten aus der Cloud.')
  };
  const initial = esc((profile.name||'?').trim().charAt(0).toUpperCase() || '?');
  const avatarHtml = avatarUrl
    ? `<img class="profile-avatar-img" src="${esc(avatarUrl)}" alt="Profilbild">`
    : `<div class="profile-avatar-fallback" style="--avatar-color:${esc(profile.color)}">${initial}</div>`;
  const statsHtml = profile.stats.map(([k,v])=>`<div class="profile-stat-card"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('');
  const c = ensureCosmetics();
  const starterAvatars = Array.from({length:25}, (_,i)=>`assets/avatars/avatar-${String(i+1).padStart(2,'0')}.svg`);
  const avatarPickHtml = isYou ? `
    <div class="cosmetics-block">
      <div class="daily-cos-title">Profilbild (Starter)</div>
      <div class="starter-avatar-grid">
        ${starterAvatars.map((src,i)=>{
          const active = (state.avatarUrl||'') === src;
          return `<button type="button" class="starter-avatar ${active?'active':''}" data-avatar-pick="${esc(src)}" aria-label="Avatar ${i+1}">
            <img src="${src}" alt="" loading="lazy">
          </button>`;
        }).join('')}
      </div>
    </div>` : '';
  const colorOptions = Object.keys(NAME_COLORS).filter(id => id==='default' || c.unlockedColors.includes(id)).map(id=>{
    const o = NAME_COLORS[id]; const active = c.nameColor===id;
    const dot = id==='default' ? '' : `<span class="cos-dot" style="--cos:${o.color}"></span>`;
    return `<button type="button" class="cos-chip ${active?'active':''}" data-cos-color="${esc(id)}">${dot}${esc(o.label)}</button>`;
  }).join('');
  const badgeOptions = Object.keys(CHAT_BADGES).filter(id => id==='none' || c.unlockedBadges.includes(id)).map(id=>{
    const o = CHAT_BADGES[id]; const active = c.badge===id;
    const img = (id!=='none') ? `<span class="cos-badge-icon">${badgeSvg(id,18)}</span>` : '';
    return `<button type="button" class="cos-chip ${active?'active':''}" data-cos-badge="${esc(id)}">${img}${esc(o.label)}</button>`;
  }).join('');
  const titleOptions = Object.keys(CHAT_TITLES).map(id=>{
    const o = CHAT_TITLES[id]; const active = (c.title||'none')===id && !(c.customTitle||'').trim();
    return `<button type="button" class="cos-chip ${active?'active':''}" data-cos-title="${esc(id)}">${esc(o.label)}</button>`;
  }).join('');
  const cosmeticsHtml = isYou ? `
    <div class="cosmetics-block">
      <div class="daily-cos-title">Chat-Aussehen</div>
      <div class="daily-cos-group"><div class="daily-cos-label">Namensfarbe</div><div class="daily-cos-chips">${colorOptions}</div></div>
      <div class="daily-cos-group"><div class="daily-cos-label">Badge</div><div class="daily-cos-chips">${badgeOptions}</div></div>
      <div class="daily-cos-group"><div class="daily-cos-label">Titel</div><div class="daily-cos-chips">${titleOptions}</div></div>
      <div class="daily-cos-group"><div class="daily-cos-label">Eigener Titel</div>
        <div class="title-input-row">
          <input id="customTitleInput" class="title-input" type="text" maxlength="18" placeholder="z. B. Legende" value="${esc((c.customTitle||'').slice(0,18))}">
          <button type="button" class="ghost-btn" id="saveCustomTitleBtn">Speichern</button>
        </div>
      </div>
    </div>` : '';
  const canDelete = !isYou && isHeadAdmin() && !!opts.userId;
  const avatarAction = isYou
    ? `<div class="modal-actions" style="margin-top:8px"><button class="ghost-btn" id="changeAvatarBtn">PROFILBILD ÄNDERN</button><button class="ghost-btn" id="changeNameBtn">NAME ÄNDERN</button></div>`
    : (canDelete ? `<div class="modal-actions" style="margin-top:8px"><button class="ghost-btn" id="deleteAccountBtn" style="border-color:rgba(255,120,120,.35);color:#ffd7d2">ACCOUNT LÖSCHEN</button></div>` : '');
  const backFn = typeof opts.back === 'function' ? opts.back : state.modalBack;
  const backLabel = backFn ? 'ZURÜCK' : 'SCHLIESSEN';
  openModal(`<div class="eyebrow">SPIELERPROFIL</div>
    <div class="jonas-profile-head profile-hero">
      ${avatarHtml}
      <div style="min-width:0;flex:1">
        <h2 style="margin:0 0 4px">${esc(profile.name)}</h2>
        <p style="margin:0;color:#cfc8be;font-weight:700">${esc(profile.subtitle)}</p>
        <div class="profile-level-row"><span class="profile-level-badge">LEVEL ${level}</span><span class="profile-xp-text">${xpInLevel} / 1000 XP</span></div>
        <div class="profile-xp-bar"><div class="profile-xp-fill" style="width:${xpPct}%"></div></div>
      </div>
    </div>
    ${avatarAction}
    ${avatarPickHtml}
    ${cosmeticsHtml}
    <div class="profile-stats-grid">${statsHtml}</div>
    <p style="font-size:12px;color:#b8b1aa;margin-top:10px">${esc(profile.note)}</p>
    <div class="modal-actions"><button class="primary-btn" id="closeProfileModal">${backLabel}</button></div>`, isYou ? 'profile-modal profile-modal-self' : 'profile-modal', {back: backFn});
  $('closeProfileModal').onclick = () => { if (backFn) { audio('click',.2); backFn(); } else closeModal(); };
  const cab = $('changeAvatarBtn');
  if (cab) cab.onclick = openAvatarPicker;
  const cnb = $('changeNameBtn');
  if (cnb) cnb.onclick = openNameChange;
  if (isYou) {
    document.querySelectorAll('[data-cos-color]').forEach(b=> b.onclick = ()=>{ ensureCosmetics().nameColor = b.getAttribute('data-cos-color') || 'default'; save(); renderUI(); showProfile('__player'); });
    document.querySelectorAll('[data-cos-badge]').forEach(b=> b.onclick = ()=>{ ensureCosmetics().badge = b.getAttribute('data-cos-badge') || 'none'; save(); renderUI(); showProfile('__player'); });
    document.querySelectorAll('[data-cos-title]').forEach(b=> b.onclick = ()=>{ const c=ensureCosmetics(); c.title = b.getAttribute('data-cos-title') || 'none'; c.customTitle=''; save(); renderUI(); showProfile('__player'); });
    const saveTitleBtn = $('saveCustomTitleBtn');
    if (saveTitleBtn) saveTitleBtn.onclick = ()=>{ const inp=$('customTitleInput'); const c=ensureCosmetics(); c.customTitle=(inp?.value||'').trim().slice(0,18); if(c.customTitle) c.title='none'; save(); renderUI(); showProfile('__player'); toast(c.customTitle ? 'Titel gespeichert.' : 'Titel entfernt.'); };
    document.querySelectorAll('[data-avatar-pick]').forEach(b=> b.onclick = ()=>{ state.avatarUrl = b.getAttribute('data-avatar-pick') || ''; save(); renderUI(); showProfile('__player'); toast('Profilbild übernommen.'); });
  }
  const delBtn = $('deleteAccountBtn');
  if (delBtn) delBtn.onclick = async () => {
    if (!opts.userId) return;
    if (!(await uiConfirm({title:'Account löschen', message:`Account "${name}" wirklich löschen?`, confirmText:'Löschen', cancelText:'Abbrechen', danger:true}))) return;
    try {
      const { data, error } = await cloud.client.rpc('admin_delete_account', { p_target_user_id: opts.userId });
      if (error) throw error;
      if (!data || data.ok !== true) throw new Error((data && data.error) || 'Delete failed');
      toast('Account gel\u00f6scht.');
      closeModal();
      showLeaderboard();
    } catch (e) {
      console.warn('Delete failed', e);
      const msg = (e && (e.message || e.error_description || e.details)) ? (e.message || e.error_description || e.details) : JSON.stringify(e);
      toast('L\u00f6schen fehlgeschlagen: ' + msg);
    }
  };
}


let chatPollTimer = null;
let chatLastRenderedId = 0;
let chatUnread = 0;
let chatLastSeenId = 0;
let chatBgPollTimer = null;
let lastJonasAutoPostAt = 0;
let lastJonasChatAt = 0;

async function loadGlobalJonasSettings(){
  if(!cloud?.client) return;
  try{
    const { data, error } = await cloud.client.rpc('get_app_settings');
    if(error) throw error;
    const cfg = data?.jonas_chat || data?.jonas_chat_settings || null;
    if(cfg){
      if(typeof cfg.enabled === 'boolean') state.jonasGlobalAutoEnabled = cfg.enabled;
      if(Number.isFinite(Number(cfg.interval_minutes))) state.jonasGlobalIntervalMin = Math.max(1, Math.min(240, Math.round(Number(cfg.interval_minutes))));
    }
  }catch(e){ console.warn('Load global jonas settings failed', e?.message||e); }
}

async function saveGlobalJonasSettings(enabled, intervalMinutes){
  if(!cloud?.client || !isHeadAdmin()) { toast('Nur Head Admin.'); return false; }
  try{
    const { data, error } = await cloud.client.rpc('admin_set_jonas_chat_settings', {
      p_enabled: !!enabled,
      p_interval_minutes: Math.max(1, Math.min(240, Math.round(Number(intervalMinutes)||30)))
    });
    if(error) throw error;
    const cfg = data?.jonas_chat || {};
    state.jonasGlobalAutoEnabled = !!cfg.enabled;
    state.jonasGlobalIntervalMin = Math.max(1, Math.min(240, Math.round(Number(cfg.interval_minutes)||30)));
    toast(`Jonas Auto-Chat: ${state.jonasGlobalAutoEnabled ? 'AN' : 'AUS'} · ${state.jonasGlobalIntervalMin} Min`);
    renderAdminJonasControls();
    loadAdminAuditLog();
    return true;
  }catch(e){
    console.warn('Save global jonas settings failed', e);
    toast('Speichern fehlgeschlagen (SQL v13 / Rechte).');
    return false;
  }
}

function renderAdminJonasControls(){
  const toggle = $('adminJonasGlobalToggle');
  const interval = $('adminJonasInterval');
  const label = $('adminJonasGlobalState');
  if(toggle) toggle.checked = !!state.jonasGlobalAutoEnabled;
  if(interval && document.activeElement !== interval) interval.value = String(Math.max(1, Math.round(Number(state.jonasGlobalIntervalMin)||30)));
  if(label) label.textContent = `${state.jonasGlobalAutoEnabled ? 'AN' : 'AUS'} · ${Math.max(1, Math.round(Number(state.jonasGlobalIntervalMin)||30))} Min`;
}

function esc(s){ return escapeHtml(s); }

async function uploadOwnAvatar(file){
  if (!cloud.enabled || !cloud.user) { toast('Cloud nicht verbunden.'); return; }
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast('Bitte ein Bild auswählen.'); return; }
  if (file.size > 2 * 1024 * 1024) { toast('Bild ist zu groß (max. 2 MB).'); return; }
  try {
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g,'') || 'jpg';
    const path = `${cloud.user.id}/${Date.now()}.${ext}`;
    const { error: upErr } = await cloud.client.storage.from('avatars').upload(path, file, { upsert: true, cacheControl: '3600' });
    if (upErr) throw upErr;
    const { data } = cloud.client.storage.from('avatars').getPublicUrl(path);
    const url = data?.publicUrl || '';
    if (!url) throw new Error('Keine Public URL');
    state.avatarUrl = url;
    save();
    await cloud.pushSave();
    toast('Profilbild aktualisiert.');
    renderUI();
    // refresh profile modal if open
    if (state.currentModal === 'profile-modal' || state.currentModal === 'profile-modal-self') showProfile('__player');
  } catch (e) {
    console.warn('Avatar upload failed', e);
    toast('Profilbild-Upload fehlgeschlagen (Bucket/SQL prüfen).');
  }
}

function openAvatarPicker(){
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'image/png,image/jpeg,image/webp,image/gif';
  inp.onchange = () => { const f = inp.files && inp.files[0]; if (f) uploadOwnAvatar(f); };
  inp.click();
}

let _chatRenderSig = '';
function renderChatMessages(items){
  const box = $('globalChatMessages');
  if (!box) return;
  let list = Array.isArray(items) ? items : [];
  if (!state.jonasChatEnabled) list = list.filter(m => !(m.kind === 'jonas' || String(m.player_name||'').toLowerCase() === 'jonas'));
  if (!list.length) {
    const sigEmpty = 'empty:' + String(state.jonasChatEnabled);
    if (_chatRenderSig === sigEmpty) return;
    _chatRenderSig = sigEmpty;
    box.innerHTML = '<div class="chat-empty">Noch keine Nachrichten hier.<br>Sei der Erste und sag hallo.</div>';
    return;
  }
  const renderItems = list;
  const last = renderItems[renderItems.length-1];
  const sig = renderItems.length + ':' + String(last?.id||'') + ':' + String(last?.created_at||'') + ':' + String(state.jonasChatEnabled) + ':' + String(isHeadAdmin());
  if (_chatRenderSig === sig) return;
  _chatRenderSig = sig;
  const dayKey = (dt) => { if(!dt) return ''; return `${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}`; };
  const dayLabel = (dt) => {
    if(!dt) return '';
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const that = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const diff = Math.round((today - that) / 86400000);
    if (diff === 0) return 'Heute';
    if (diff === 1) return 'Gestern';
    return dt.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});
  };
  const senderKey = (m) => {
    const isJonas = m.kind === 'jonas' || String(m.player_name||'').toLowerCase() === 'jonas';
    const msgType = String(m.type || m.kind || (isJonas ? 'jonas' : 'user')).toLowerCase();
    if (msgType === 'system') return 'system';
    if (m.user_id) return `u:${m.user_id}`;
    return `n:${String(m.player_name||'').toLowerCase()}:${isJonas?'jonas':'user'}`;
  };

  let html = '';
  for (let i=0;i<renderItems.length;i++){
    const m = renderItems[i];
    const prev = renderItems[i-1];
    const next = renderItems[i+1];
    const mine = cloud.user && m.user_id === cloud.user.id;
    const isJonas = m.kind === 'jonas' || String(m.player_name||'').toLowerCase() === 'jonas';
    const msgType = String(m.type || m.kind || (isJonas ? 'jonas' : 'user')).toLowerCase();
    const isSystem = msgType === 'system';
    const isAdminMsg = !isJonas && !isSystem && (String(m.player_name||'').toLowerCase() === 'syphon161' || (getHeadAdminId() && m.user_id === getHeadAdminId()));
    const name = esc(m.player_name || (isSystem ? 'System' : 'GAST'));
    const rawMsg = String(m.message || '');
    const displayMsg = (isJonas ? rawMsg.replace(/^\s*Jonas\s*:\s*/i, '') : rawMsg);
    const msg = esc(displayMsg);
    const level = isJonas ? 0 : Math.max(1, Math.round(Number(m.level)||1));
    const dt = m.created_at ? new Date(m.created_at) : null;
    const time = dt ? dt.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}) : '';
    const dk = dayKey(dt);
    const prevDt = prev?.created_at ? new Date(prev.created_at) : null;
    const nextDt = next?.created_at ? new Date(next.created_at) : null;
    const samePrev = !!prev && senderKey(prev) === senderKey(m) && dayKey(prevDt) === dk;
    const sameNext = !!next && senderKey(next) === senderKey(m) && dayKey(nextDt) === dk;
    const showDate = !prev || dayKey(prevDt) !== dk;
    const showName = !samePrev;
    const showAvatar = !sameNext;
    const showTime = !sameNext;
    const rawInitial = (m.player_name||'').trim().charAt(0).toUpperCase();
    const initial = /[A-Z0-9ÄÖÜ]/i.test(rawInitial) ? rawInitial : '';
    const fallbackInner = initial ? esc(initial) : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>';
    const avatar = (isJonas ? 'assets/portraits/jonas_avatar.jpg' : m.avatar_url)
      ? `<img class="chat-avatar${showAvatar?'':' chat-avatar-spacer'}" src="${esc(isJonas ? 'assets/portraits/jonas_avatar.jpg' : (m.avatar_url||''))}" alt="" loading="lazy" decoding="async">`
      : `<div class="chat-avatar chat-avatar-fallback${showAvatar?'':' chat-avatar-spacer'}">${fallbackInner}</div>`;
    const cls = `chat-msg${(mine && !isJonas && !isSystem) ? ' mine' : ''}${isJonas ? ' jonas' : ''}${isSystem ? ' system' : ''}${samePrev ? ' grouped' : ''}${sameNext ? ' group-continues' : ''}`;
    const canMod = isHeadAdmin() && !!m.id;
    const modBtns = canMod ? `<div class="chat-mod-actions">
        <button class="chat-mod-btn chat-mod-btn-icon danger" data-chat-del="${esc(String(m.id))}" title="Nachricht löschen" aria-label="Nachricht löschen">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>
          </svg>
        </button>
        ${(!isJonas && !isSystem && m.user_id && !(getHeadAdminId() && m.user_id === getHeadAdminId())) ? `<button class="chat-mod-btn chat-mod-btn-icon warn" data-chat-timeout="${esc(String(m.user_id))}" data-chat-timeout-name="${name}" title="Spieler timeouten" aria-label="Spieler timeouten">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>
          </svg>
        </button>` : ''}
      </div>` : '';
    const typeBadge = isJonas ? '<span class="chat-type-badge jonas">JONAS</span>' : isSystem ? '<span class="chat-type-badge system">SYSTEM</span>' : '';
    const levelBadge = (!isSystem && !isJonas) ? `<span class="chat-level-badge">LVL ${level}</span>` : '';
    const isOwn = mine && !isJonas && !isSystem;
    const ownColor = isOwn ? getActiveNameColor() : '';
    const ownBadgeIcon = isOwn ? getActiveBadgeIcon() : '';
    const ownTitle = isOwn ? getActiveTitle() : '';
    const nameStyle = ownColor ? ` style="color:${escapeHtml(ownColor)}"` : '';
    const showOwnName = isOwn && (ownColor || ownBadgeIcon || ownTitle);
    const displayName = isOwn ? escapeHtml(state.player||'Du') : name;
    const metaName = (isOwn && !showOwnName) ? '' : `<span class="chat-name"${nameStyle}>${displayName}</span>`;
    const adminBadge = isAdminMsg ? `<span class="admin-badge">ADMIN</span>` : '';
    const cosmeticBadge = ownBadgeIcon ? `<span class="chat-cos-badge" title="Badge">${escapeHtml(ownBadgeIcon)}</span>` : '';
    const titleBadge = ownTitle ? `<span class="chat-title-badge">${escapeHtml(ownTitle)}</span>` : '';
    const metaInner = `${metaName}${adminBadge}${cosmeticBadge}${titleBadge}${levelBadge}${typeBadge}`.trim();
    if (showDate) html += `<div class="chat-date-sep"><span>${esc(dayLabel(dt))}</span></div>`;
    html += `<div class="${cls}">
      ${avatar}
      <div class="chat-bubble">
        ${(showName && metaInner) ? `<div class="chat-meta">${metaInner}</div>` : ''}
        <div class="chat-text">${msg}</div>
        ${showTime ? `<div class="chat-time chat-time-end">${esc(time)}</div>` : `<div class="chat-time chat-time-hover">${esc(time)}</div>`}
        ${modBtns}
      </div>
    </div>`;
  }
  box.innerHTML = html;
  if (last && last.id) chatLastRenderedId = Math.max(chatLastRenderedId, Number(last.id)||0);
  box.scrollTop = box.scrollHeight;
  box.querySelectorAll('[data-chat-del]').forEach(btn => {
    btn.onclick = async (e) => {
      e.preventDefault(); e.stopPropagation();
      const id = btn.getAttribute('data-chat-del');
      if (!id) return;
      const wrap = btn.closest('.chat-mod-actions') || btn.parentElement;
      const existing = wrap.querySelector('.chat-del-confirm');
      if (existing) { existing.remove(); return; }
      wrap.querySelectorAll('.chat-del-confirm').forEach(n=>n.remove());
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'chat-del-confirm';
      c.textContent = 'Löschen?';
      c.onclick = async (ev) => {
        ev.preventDefault(); ev.stopPropagation();
        c.remove();
        await adminDeleteChatMessage(id);
      };
      wrap.appendChild(c);
      setTimeout(()=>{ c.remove(); }, 3000);
    };
  });
  box.querySelectorAll('[data-chat-timeout]').forEach(btn => {
    btn.onclick = async (e) => {
      e.preventDefault(); e.stopPropagation();
      const uid = btn.getAttribute('data-chat-timeout');
      const nm = btn.getAttribute('data-chat-timeout-name') || 'User';
      if (!uid) return;
      const minsRaw = prompt(`Timeout für ${nm} in Minuten (z.B. 10):`, '10');
      if (minsRaw === null) return;
      const mins = Math.max(1, Math.min(10080, Math.round(Number(minsRaw)||0)));
      if (!mins) return;
      await adminTimeoutUser(uid, nm, mins);
    };
  });
  box.querySelectorAll('.chat-msg').forEach(msg => {
    let t=null, moved=false;
    msg.addEventListener('touchstart', ()=>{ moved=false; t=setTimeout(()=>{ msg.classList.toggle('show-mod'); }, 450); }, {passive:true});
    msg.addEventListener('touchmove', ()=>{ moved=true; clearTimeout(t); }, {passive:true});
    msg.addEventListener('touchend', ()=>{ clearTimeout(t); }, {passive:true});
  });
  box.onclick = (e) => {
    if (!e.target.closest('.chat-del-confirm') && !e.target.closest('[data-chat-del]')) {
      box.querySelectorAll('.chat-del-confirm').forEach(n=>n.remove());
    }
  };
}

async function loadChatMessages(opts = {}){
  const silent = !!opts.silent;
  if (!cloud.enabled || !cloud.client) {
    const box = $('globalChatMessages');
    if (box && !silent) box.innerHTML = '<div class="chat-empty">Cloud nicht verbunden.</div>';
    const rb=$('chatRetryBtn'); if(rb) rb.hidden=false;
    const st=$('chatConnStatus'); if(st){ const t=st.querySelector('.chat-conn-text'); if(t) t.textContent='Offline'; else st.textContent='Offline'; st.classList.toggle('is-online',false); st.classList.toggle('is-offline',true); st.classList.toggle('is-connecting',false); }
    return [];
  }
  if (!cloud.user) {
    const box = $('globalChatMessages');
    if (box && !silent) box.innerHTML = '<div class="chat-empty">Verbinde Account... (kurz warten)</div>';
    const rb=$('chatRetryBtn'); if(rb) rb.hidden=false;
    const st=$('chatConnStatus'); if(st){ const t=st.querySelector('.chat-conn-text'); if(t) t.textContent='Verbinde...'; else st.textContent='Verbinde...'; st.classList.toggle('is-online',false); st.classList.toggle('is-offline',false); st.classList.toggle('is-connecting',true); }
    if (!silent) setTimeout(()=>{ if(state.currentModal==='chat-modal') loadChatMessages(); }, 1200);
    return [];
  }
  try {
    let { data, error } = await cloud.client
      .from('chat_messages')
      .select('id,user_id,player_name,avatar_url,message,kind,type,level,created_at')
      .order('created_at', { ascending: false })
      .limit(60);
    if (error) {
      const res2 = await cloud.client
        .from('chat_messages')
        .select('id,user_id,player_name,avatar_url,message,kind,created_at')
        .order('created_at', { ascending: false })
        .limit(60);
      data = res2.data; error = res2.error;
    }
    if (error) throw error;
    const items = Array.isArray(data) ? data.slice().reverse() : [];
    handleIncomingChatMessages(items, {silent});
    if (state.currentModal === 'chat-modal') renderChatMessages(items);
    const st = $('chatConnStatus'); if (st) { const t=st.querySelector('.chat-conn-text'); if(t) t.textContent='Verbunden'; else st.textContent='Verbunden'; st.classList.toggle('is-online',true); st.classList.toggle('is-offline',false); st.classList.toggle('is-connecting',false); } const rb=$('chatRetryBtn'); if(rb) rb.hidden=true;
    return items;
  } catch (e) {
    console.warn('Chat load failed', e);
    cloud.lastError = (e && (e.message || e.details)) ? String(e.message || e.details) : cloud.lastError;
    const st = $('chatConnStatus'); if (st) { const t=st.querySelector('.chat-conn-text'); if(t) t.textContent='Fehler'; else st.textContent='Fehler'; st.classList.toggle('is-online',false); st.classList.toggle('is-offline',true); st.classList.toggle('is-connecting',false); } const rb=$('chatRetryBtn'); if(rb) rb.hidden=false;
    const box = $('globalChatMessages');
    if (box && state.currentModal === 'chat-modal' && !silent) box.innerHTML = `<div class=\"chat-empty\">Chat konnte nicht geladen werden.<br><small>${esc(String((e && (e.message||e.details)) || 'Unbekannter Fehler'))}</small></div>`;
    scheduleCloudReconnect(4000);
    return [];
  }
}

function handleIncomingChatMessages(items, opts = {}){
  if (!Array.isArray(items) || !items.length) return;
  const maxId = Math.max(...items.map(m => Number(m.id)||0));
  const firstLoad = chatLastSeenId === 0;
  const newItems = items.filter(m => (Number(m.id)||0) > chatLastSeenId);
  chatLastSeenId = Math.max(chatLastSeenId, maxId);

  // track last jonas message time for auto-post guard
  for (const m of items) {
    const isJonas = m.kind === 'jonas' || String(m.player_name||'').toLowerCase() === 'jonas';
    if (isJonas) {
      const t = Date.parse(m.created_at || '') || 0;
      if (t > lastJonasChatAt) lastJonasChatAt = t;
    }
  }

  if (firstLoad) {
    // Don't spam on initial load; just mark baseline.
    markChatSeen();
    return;
  }
  if (!newItems.length) return;

  const chatOpen = state.currentModal === 'chat-modal';
  const relevantForBadge = newItems.filter(m => {
    const isJonas = m.kind === 'jonas' || String(m.player_name||'').toLowerCase() === 'jonas';
    if (isJonas && !state.jonasChatEnabled) return false;
    // ignore own normal messages
    if (!isJonas && cloud.user && m.user_id === cloud.user.id) return false;
    return true;
  });

  // Jonas popup for all users when a new jonas chat message arrives
  for (const m of newItems) {
    const isJonas = m.kind === 'jonas' || String(m.player_name||'').toLowerCase() === 'jonas';
    if (isJonas && state.jonasEnabled) {
      showJonasPopupLocal(m.message || '');
    }
  }

  if (relevantForBadge.length) {
    if (chatOpen) {
      markChatSeen();
    } else {
      chatUnread += relevantForBadge.length;
      updateChatBadge();
    }
    playChatPing();
  }
}

let chatSending = false;
async function getMyChatTimeout(){
  if (!cloud.enabled || !cloud.user || !cloud.client) return null;
  try {
    const { data, error } = await cloud.client
      .from('chat_timeouts')
      .select('until_at,reason')
      .eq('user_id', cloud.user.id)
      .maybeSingle();
    if (error) return null;
    if (data && data.until_at && new Date(data.until_at).getTime() > Date.now()) return data;
    return null;
  } catch (_) { return null; }
}

async function adminDeleteChatMessage(id){
  if (!isHeadAdmin() || !cloud.client) return;
  try {
    let { data, error } = await cloud.client.rpc('admin_delete_chat_message', { p_message_id: Number(id) });
    if (error) {
      const res = await cloud.client.from('chat_messages').delete().eq('id', id).select('id');
      if (res.error) throw res.error;
      if (!res.data || !res.data.length) throw new Error('Keine Nachricht gelöscht (RLS/Policy fehlt).');
      await logAdminAction('chat_delete_message_fallback', 'chat_message', String(id), {});
    }
    toast('Nachricht gelöscht.');
    await loadChatMessages({silent:true});
    refreshChatModerationStatus();
    loadAdminAuditLog();
  } catch (e) {
    console.warn('Delete chat msg failed', e);
    toast('Löschen fehlgeschlagen: ' + ((e && (e.message||e.details)) || 'Fehler'));
  }
}

async function adminTimeoutUser(userId, name, minutes){
  if (!isHeadAdmin() || !cloud.client || !cloud.user) return;
  try {
    let { data, error } = await cloud.client.rpc('admin_timeout_user', {
      p_user_id: userId,
      p_minutes: Math.max(1, Math.min(10080, Math.round(Number(minutes)||10))),
      p_reason: `Timeout ${Math.max(1, Math.min(10080, Math.round(Number(minutes)||10)))} min`
    });
    if (error) {
      const until = new Date(Date.now() + minutes * 60 * 1000).toISOString();
      const payload = {
        user_id: userId,
        player_name: (name||'User').slice(0,24),
        until_at: until,
        reason: `Timeout ${minutes} min`,
        created_by: cloud.user.id,
        created_at: new Date().toISOString()
      };
      const res2 = await cloud.client.from('chat_timeouts').upsert(payload, { onConflict: 'user_id' });
      if (res2.error) throw res2.error;
      await logAdminAction('chat_timeout_user_fallback', 'user', String(userId), {minutes});
    }
    toast(`${name} für ${minutes} Min getimeoutet.`);
    refreshChatModerationStatus();
    loadAdminAuditLog();
  } catch (e) {
    console.warn('Timeout failed', e);
    toast('Timeout fehlgeschlagen: ' + ((e && (e.message||e.details)) || 'SQL/Policy fehlt'));
  }
}

function sanitizeChatInput(text){
  return String(text || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 500);
}

function setupChatEmojiPicker(){
  const panel = $('chatEmojiPanel');
  const btn = $('chatEmojiBtn');
  const inp = $('globalChatInput');
  if(!panel || !btn || !inp) return;
  const emojis = ['😀','😂','🔥','🎰','💰','🍒','🍋','⭐','💎','👑','😎','😡','😭','👏','🎉','❤️','🚀','🤝','💀','🙏'];
  panel.innerHTML = emojis.map(e=>`<button type="button" class="chat-emoji" data-emoji="${e}">${e}</button>`).join('');
  panel.style.display = 'none';
  btn.onclick = ()=>{ panel.style.display = panel.style.display === 'none' ? 'grid' : 'none'; };
  panel.querySelectorAll('[data-emoji]').forEach(b=>{
    b.onclick = ()=>{
      const e = b.getAttribute('data-emoji') || '';
      const start = inp.selectionStart ?? inp.value.length;
      const end = inp.selectionEnd ?? inp.value.length;
      inp.value = (inp.value.slice(0,start) + e + inp.value.slice(end)).slice(0,500);
      inp.focus();
      try{ inp.setSelectionRange(start + e.length, start + e.length); }catch(_){}
    };
  });
}

async function refreshChatModerationStatus(){
  const el = $('chatModStatus');
  if(!el) return;
  if(!cloud.enabled || !cloud.user){ el.innerHTML = `<span class="mod-bad">OFFLINE</span> Cloud nicht verbunden${cloud.lastError ? ` (${esc(cloud.lastError)})` : ''}.`; return; }
  try{
    const to = await getMyChatTimeout();
    if(to && to.until_at){
      const until = new Date(to.until_at);
      const mins = Math.max(1, Math.ceil((until.getTime()-Date.now())/60000));
      el.innerHTML = `<span class="mod-bad">TIMEOUT AKTIV</span> Du kannst noch ${mins} Min nicht schreiben.`;
      return;
    }
    el.innerHTML = `<span class="mod-ok">CHAT FREI</span> ${isHeadAdmin() ? 'Du bist Moderator (Löschen/Timeout möglich).' : 'Du kannst schreiben. Serverseitige Regeln aktiv.'}`;
  }catch(_){
    el.textContent = 'Moderationsstatus konnte nicht geprüft werden.';
  }
}

let chatLastSendAt = 0;
async function sendChatMessage(){
  if (chatSending) return;
  if (!cloud.enabled || !cloud.user || !cloud.client) {
    toast('Cloud nicht verbunden – versuche Reconnect...');
    const ok = await cloud.ensureConnected();
    if (!ok) { toast('Cloud nicht verbunden: ' + (cloud.lastError || 'Reconnect fehlgeschlagen')); refreshChatModerationStatus(); return; }
  }
  const inp = $('globalChatInput');
  if (!inp) return;
  const msg = sanitizeChatInput(inp.value);
  if (!msg) return;

  // Client-seitiges Rate-Limit (Server prüft zusätzlich)
  const now = Date.now();
  if (now - chatLastSendAt < 1500) { toast('Bitte kurz warten (Rate-Limit).'); return; }

  try {
    const to = await getMyChatTimeout();
    if (to) {
      const mins = Math.max(1, Math.ceil((new Date(to.until_at).getTime() - Date.now())/60000));
      toast(`Du bist noch ${mins} Min im Timeout.`);
      refreshChatModerationStatus();
      return;
    }
  } catch (_) {}

  chatSending = true;
  inp.value = '';
  inp.dispatchEvent(new Event('input'));
  try {
    const basePayload = {
      user_id: cloud.user.id,
      player_name: (state.player || 'GAST').slice(0,24),
      avatar_url: state.avatarUrl || null,
      message: msg,
      kind: (String(state.player||'').toLowerCase() === 'jonas') ? 'jonas' : 'user'
    };
    const payload = { ...basePayload, type: basePayload.kind, level: Math.max(1, Math.round(Number(state.level)||1)) };
    let { error } = await cloud.client.from('chat_messages').insert(payload);
    if (error) {
      // Fallback wenn v11-Spalten (type/level) noch nicht existieren
      const res2 = await cloud.client.from('chat_messages').insert(basePayload);
      error = res2.error;
    }
    if (error) throw error;
    chatLastSendAt = Date.now();
    await loadChatMessages();
    refreshChatModerationStatus();
  } catch (e) {
    console.warn('Chat send failed', e);
    const msgText = String((e && (e.message||e.details)) || '').toLowerCase();
    if (msgText.includes('chat_timeout_active')) {
      toast('Senden blockiert: Timeout aktiv (Server).');
      refreshChatModerationStatus();
    } else if (msgText.includes('chat_rate_limit')) {
      toast('Rate-Limit aktiv. Bitte langsamer senden.');
    } else if (msgText.includes('row-level security') || msgText.includes('policy')) {
      toast('Senden blockiert (Server-Policy).');
    } else {
      toast('Nachricht konnte nicht gesendet werden.');
    }
    if (inp && !inp.value) inp.value = msg;
  } finally {
    chatSending = false;
  }
}

async function pushJonasChatMessage(msg){
  if (!cloud.enabled || !cloud.user || !cloud.client) return false;
  try {
    const payload = {
      user_id: cloud.user.id,
      player_name: 'Jonas',
      avatar_url: 'assets/portraits/jonas_avatar.jpg',
      message: String(msg || '').slice(0,500),
      kind: 'jonas'
    };
    const { error } = await cloud.client.from('chat_messages').insert(payload);
    if (error) throw error;
    return true;
  } catch (e) {
    console.warn('Jonas chat sync failed', e);
    return false;
  }
}

function stopChatPolling(){ if (chatPollTimer) { clearInterval(chatPollTimer); chatPollTimer = null; } }

function playChatPing(){
  if (state.muted) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { audio('message', .45); return; }
    if (!window.__chatAudioCtx) window.__chatAudioCtx = new Ctx();
    const ctx = window.__chatAudioCtx;
    if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
    const now = ctx.currentTime;
    [880, 1320].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, now + i*0.08);
      g.gain.setValueAtTime(0.0001, now + i*0.08);
      g.gain.exponentialRampToValueAtTime(0.08, now + i*0.08 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i*0.08 + 0.18);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + i*0.08);
      o.stop(now + i*0.08 + 0.2);
    });
  } catch (_) {
    try { audio('message', .45); } catch(__) {}
  }
}

function updateChatBadge(){
  const el = $('chatUnreadBadge');
  if (!el) return;
  if (chatUnread > 0) {
    el.style.display = '';
    el.textContent = chatUnread > 99 ? '99+' : String(chatUnread);
  } else {
    el.style.display = 'none';
    el.textContent = '0';
  }
}

function markChatSeen(){
  chatUnread = 0;
  updateChatBadge();
}

function showGlobalChat(){
  setActiveNav('chat');
  audio('click', .25);
  _chatRenderSig = '';
  const jonasChatOn = state.jonasChatEnabled !== false;
    openModal(`
    <div class="chat-shell">
      <div class="chat-topbar">
        <div class="chat-title-wrap">
          <div class="eyebrow">COMMUNITY</div>
          <div class="chat-title-row">
            <h2 class="chat-title">Chat</h2>
            <span class="chat-conn-pill ${cloud.enabled && cloud.user ? 'is-online' : 'is-connecting'}" id="chatConnStatus">
              <span class="chat-conn-dot" aria-hidden="true"></span>
              <span class="chat-conn-text">${cloud.enabled && cloud.user ? 'Verbunden' : 'Verbinde...'}</span>
            </span>
          </div>
          <p class="chat-subtitle">Echte Nachrichten von echten Accounts. Avatare, Level-Badges & Moderation aktiv.</p>
        </div>
        <div class="chat-topbar-actions">
          <div class="chat-jonas-toggle-wrap" title="Jonas-Nachrichten ein/ausblenden">
            <span class="chat-jonas-label">Jonas-Nachrichten</span>
            <button class="toggle-switch chat-jonas-switch ${jonasChatOn ? 'is-on active' : ''}" id="chatJonasToggle" type="button" role="switch" aria-checked="${jonasChatOn ? 'true' : 'false'}" aria-label="Jonas-Nachrichten ein/ausblenden">
              <span class="toggle-dot" aria-hidden="true"></span>
            </button>
          </div>
          <button class="ghost-btn chat-retry-btn" id="chatRetryBtn" type="button" aria-label="Verbindung neu versuchen" ${(cloud.enabled && cloud.user) ? 'hidden' : ''}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M20 12a8 8 0 0 0-13.66-5.66L4 9m0 3a8 8 0 0 0 13.66 5.66L20 15"/></svg>
            <span>Retry</span>
          </button>
          <button class="chat-close-btn" id="chatCosmeticsBtn" type="button" aria-label="Profil und Cosmetics" title="Profil & Cosmetics">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <button class="chat-close-btn" id="chatCloseTop" type="button" aria-label="Chat schließen" title="Schließen">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
        </div>
      </div>

      <div class="chat-mod-status" id="chatModStatus">Moderationsstatus wird geprüft...</div>

      <div class="chat-messages" id="globalChatMessages">
        <div class="chat-skeleton" aria-label="Chat lädt">
          <div class="chat-skel-row"><div class="skeleton chat-skel-avatar"></div><div class="chat-skel-lines"><div class="skeleton chat-skel-line short"></div><div class="skeleton chat-skel-line bubble"></div></div></div>
          <div class="chat-skel-row"><div class="skeleton chat-skel-avatar"></div><div class="chat-skel-lines"><div class="skeleton chat-skel-line short"></div><div class="skeleton chat-skel-line bubble"></div></div></div>
          <div class="chat-skel-row"><div class="skeleton chat-skel-avatar"></div><div class="chat-skel-lines"><div class="skeleton chat-skel-line short"></div><div class="skeleton chat-skel-line bubble"></div></div></div>
        </div>
      </div>

      <div class="chat-compose">
        <button class="chat-emoji-btn" id="chatEmojiBtn" type="button" aria-label="Emoji auswählen" title="Emoji">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>
          </svg>
        </button>
        <textarea id="globalChatInput" class="chat-input" rows="1" maxlength="500" placeholder="Nachricht schreiben..." autocomplete="off"></textarea>
        <button class="primary-btn chat-send" id="globalChatSend" type="button" aria-label="Senden" disabled>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7Z"/></svg>
        </button>
      </div>
      <div class="chat-emoji-panel" id="chatEmojiPanel" style="display:none"></div>
      <div class="chat-footnote">Regeln: kein Spam, kein Hass. Rate-Limit & Timeout werden serverseitig geprüft.</div>
    </div>`, 'chat-modal');
  const closeChat = () => { stopChatPolling(); closeModal(); };
  const chatCloseTop = $('chatCloseTop'); if (chatCloseTop) chatCloseTop.onclick = closeChat;
  const chatCosmeticsBtn = $('chatCosmeticsBtn'); if (chatCosmeticsBtn) chatCosmeticsBtn.onclick = () => { audio('click',.2); showProfile('__player', { back: () => showGlobalChat() }); };
  $('globalChatSend').onclick = sendChatMessage;
  const jt = $('chatJonasToggle'); if (jt) jt.onclick = () => { state.jonasChatEnabled = !state.jonasChatEnabled; save(); showGlobalChat(); };
  const retryBtn = $('chatRetryBtn'); if (retryBtn) retryBtn.onclick = async ()=>{ retryBtn.disabled=true; const st=$('chatConnStatus'); if(st){ const t=st.querySelector('.chat-conn-text'); if(t) t.textContent='Verbinde...'; else st.textContent='Verbinde...'; st.classList.toggle('is-online',false); st.classList.toggle('is-offline',false); st.classList.toggle('is-connecting',true); } retryBtn.hidden=false; await cloud.ensureConnected(); await loadChatMessages(); refreshChatModerationStatus(); retryBtn.disabled=false; };
  const inp = $('globalChatInput');
  const sendBtn = $('globalChatSend');
  const syncChatInput = () => {
    if (!inp) return;
    inp.style.setProperty('height', 'auto', 'important');
    const maxH = 4 * 22 + 22; // 4 lines + padding
    const next = Math.max(44, Math.min(inp.scrollHeight, maxH));
    inp.style.setProperty('height', next + 'px', 'important');
    inp.style.overflowY = inp.scrollHeight > maxH ? 'auto' : 'hidden';
    if (sendBtn) sendBtn.disabled = !inp.value.trim();
  };
  if (inp) {
    inp.addEventListener('input', syncChatInput);
    inp.addEventListener('keydown', (e)=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); sendChatMessage(); } });
    syncChatInput();
  }
  setupChatEmojiPicker();
  refreshChatModerationStatus();
  loadChatMessages();
  chatPollTimer = setInterval(()=>{ if (state.currentModal === 'chat-modal') loadChatMessages(); }, 4000);
  setTimeout(()=>{ try{ $('globalChatInput')?.focus(); }catch(_){} }, 50);
}

async function showLeaderboard(opts = {}){
  clearInterval(showLeaderboard._timer);
  setActiveNav('leaderboard');
  state.lbPeriod = opts.period || state.lbPeriod || 'alltime';
  const period = state.lbPeriod;
  const p = (state.player || 'GAST').trim();
  const pl = p.toLowerCase();
  const isFixed = (pl === 'jonas');

  let entries = [];
  let generatedAt = null;
  const lbSkeleton = `
    <div class="lb-skeleton" aria-label="Rangliste lädt">
      <div class="lb-skel-podium">
        <div class="skeleton lb-skel-pod"></div>
        <div class="skeleton lb-skel-pod"></div>
        <div class="skeleton lb-skel-pod"></div>
      </div>
      <div class="skeleton lb-skel-row"></div>
      <div class="skeleton lb-skel-row"></div>
      <div class="skeleton lb-skel-row"></div>
    </div>`;
  if (state.currentModal !== 'leaderboard-modal') {
    openModal(`<div class="eyebrow">RANGLISTE</div><div class="lb-head"><div><h2>Leaderboard</h2></div></div><div class="leaderboard-list lb-list-modern">${lbSkeleton}</div>`, 'leaderboard-modal');
  } else {
    const list = document.querySelector('.leaderboard-list.lb-list-modern');
    if (list) list.innerHTML = lbSkeleton;
  }
  if (cloud.enabled && cloud.client) {
    try {
      const { data, error } = await cloud.client.rpc('get_leaderboard', { p_period: period });
      if (!error && data && Array.isArray(data.rows)) {
        generatedAt = data.generated_at || null;
        entries = data.rows
          .filter(r => r && r.player_name && String(r.player_name).toLowerCase() !== 'jonas' && String(r.player_name).toLowerCase() !== 'admin')
          .map(r => ({
            key: (cloud.user && r.id === cloud.user.id) ? '__player' : `user:${r.id}`,
            id: r.id,
            name: String(r.player_name).slice(0,24),
            balance: Math.max(0, Math.round(Number(r.balance)||0)),
            spins: Math.max(0, Math.round(Number(r.spins)||0)),
            level: Math.max(1, Math.round(Number(r.level)||1)),
            xp: Math.max(0, Math.round(Number(r.xp)||0)),
            biggestWin: Math.max(0, Math.round(Number(r.biggest_win)||0)),
            totalWon: Math.max(0, Math.round(Number(r.total_won)||0)),
            periodWin: Math.max(0, Math.round(Number(r.period_win)||0)),
            periodSpins: Math.max(0, Math.round(Number(r.period_spins)||0)),
            jackpotHits: Math.max(0, Math.round(Number(r.jackpot_hits)||0)),
            avatarUrl: String(r.avatar_url || ''),
            you: !!(cloud.user && r.id === cloud.user.id)
          }));
      } else {
        throw error || new Error('no rpc');
      }
    } catch (_) {
      try {
        const { data, error } = await cloud.client
          .from('leaderboard_public')
          .select('id,player_name,balance,spins,last_win,avatar_url,total_won,biggest_win,jackpot_hits,xp,level')
          .order('balance', { ascending: false })
          .limit(50);
        if (!error && Array.isArray(data)) {
          entries = data
            .filter(r => r && r.player_name && String(r.player_name).toLowerCase() !== 'jonas' && String(r.player_name).toLowerCase() !== 'admin')
            .map(r => ({
              key: (cloud.user && r.id === cloud.user.id) ? '__player' : `user:${r.id}`,
              id: r.id,
              name: String(r.player_name).slice(0,24),
              balance: Math.max(0, Math.round(Number(r.balance)||0)),
              spins: Math.max(0, Math.round(Number(r.spins)||0)),
              level: Math.max(1, Math.round(Number(r.level)||1)),
              xp: Math.max(0, Math.round(Number(r.xp)||0)),
              biggestWin: Math.max(0, Math.round(Number(r.biggest_win)||0)),
              totalWon: Math.max(0, Math.round(Number(r.total_won)||0)),
              periodWin: 0, periodSpins: 0,
              jackpotHits: Math.max(0, Math.round(Number(r.jackpot_hits)||0)),
              avatarUrl: String(r.avatar_url || ''),
              you: !!(cloud.user && r.id === cloud.user.id)
            }));
        }
      } catch(__){}
    }
  }

  // local fallback
  if (!entries.length) {
    if (!isFixed && pl !== 'admin' && p) {
      entries.push({
        key:'__player', id: cloud?.user?.id || '', name:p, balance: Math.max(0, Math.round(state.balance)),
        spins: Math.max(0, Math.round(state.spins||0)), level: Math.max(1, Math.round(state.level||1)), xp: Math.max(0, Math.round(state.xp||0)),
        biggestWin: Math.max(0, Math.round(state.biggestWin||0)), totalWon: Math.max(0, Math.round(state.totalWon||0)),
        periodWin:0, periodSpins:0, jackpotHits: Math.max(0, Math.round(state.jackpotHits||0)), avatarUrl: state.avatarUrl || '', you:true
      });
    }
  } else {
    if (!isFixed && !entries.some(e => e.you) && pl !== 'admin' && p) {
      entries.push({
        key:'__player', id: cloud?.user?.id || '', name:p, balance: Math.max(0, Math.round(state.balance)),
        spins: Math.max(0, Math.round(state.spins||0)), level: Math.max(1, Math.round(state.level||1)), xp: Math.max(0, Math.round(state.xp||0)),
        biggestWin: Math.max(0, Math.round(state.biggestWin||0)), totalWon: Math.max(0, Math.round(state.totalWon||0)),
        periodWin:0, periodSpins:0, jackpotHits: Math.max(0, Math.round(state.jackpotHits||0)), avatarUrl: state.avatarUrl || '', you:true
      });
    }
  }

  if (period === 'alltime') entries.sort((a,b)=> (b.balance-a.balance) || (b.totalWon-a.totalWon) || (b.xp-a.xp));
  else entries.sort((a,b)=> (b.periodWin-a.periodWin) || (b.periodSpins-a.periodSpins) || (b.balance-a.balance));

  const top3 = entries.slice(0,3);
  const rest = entries.slice(3);
  const periodLabel = period==='daily' ? 'TÄGLICH' : period==='weekly' ? 'WÖCHENTLICH' : 'GESAMT';

  function avatarHtml(e, size='sm'){
    const big = size==='lg';
    const cls = big ? 'lb-avatar lg' : 'lb-avatar';
    if(e.avatarUrl) return `<img class="${cls}" src="${escapeHtml(e.avatarUrl)}" alt="">`;
    return `<span class="${cls} lb-avatar-fallback">${escapeHtml((e.name||'?').trim().charAt(0).toUpperCase()||'?')}</span>`;
  }
  function metricText(e){
    if(period==='alltime') return `${fmt(e.balance)} Coins`;
    return `${fmt(e.periodWin)} Coins Gewinn`;
  }
  function subText(e){
    if(period==='alltime') return `Level ${e.level} · ${fmt(e.spins)} Spins`;
    return `Level ${e.level} · ${fmt(e.periodSpins)} Spins (Zeitraum)`;
  }

  const podiumOrder = [1,0,2]; // 2nd, 1st, 3rd
  const podium = podiumOrder.map((idx)=>{
    const e = top3[idx];
    if(!e) return `<div class="podium-card empty"><div class="podium-pedestal"><span class="podium-place-num">-</span></div></div>`;
    const place = idx+1;
    const placeClass = place===1?'first':place===2?'second':'third';
    const isYou = !!e.you || pl === String(e.name).toLowerCase();
    const badge = (String(e.name||'').toLowerCase()==='syphon161') ? ' <span class="admin-badge">ADMIN</span>' : '';
    const badges = `${isYou?'<span class="lb-you-badge">Du</span>':''}${badge}`;
    return `<div class="podium-card ${placeClass} ${isYou?'lb-you':''}" data-lb-key="${escapeHtml(e.key)}" role="button" tabindex="0">
      <div class="podium-top">
        <div class="podium-avatar-wrap">${avatarHtml(e,'lg')}</div>
        <div class="podium-name" title="${escapeHtml(e.name)}${isYou?' (Du)':''}"><span class="podium-name-text">${escapeHtml(e.name)}</span></div>
        ${badges ? `<div class="podium-badges">${badges}</div>` : ''}
        <div class="podium-balance">${escapeHtml(metricText(e))}</div>
        <div class="podium-sub">${escapeHtml(subText(e))}</div>
      </div>
      <div class="podium-pedestal"><span class="podium-place-num">${place}</span></div>
    </div>`;
  }).join('');

  const rows = rest.map((e,i)=>{
    const rank = i+4;
    const isYou = !!e.you || pl === String(e.name).toLowerCase();
    const badge = (String(e.name||'').toLowerCase()==='syphon161') ? ' <span class="admin-badge">ADMIN</span>' : '';
    return `<div class="leaderboard-row lb-clickable ${isYou?'lb-you':''}" data-lb-key="${escapeHtml(e.key)}" role="button" tabindex="0">
      <span class="lb-rank">#${rank}</span>
      ${avatarHtml(e,'sm')}
      <span class="lb-name-wrap">
        <span class="lb-name" title="${escapeHtml(e.name)}${isYou?' (Du)':''}"><span class="lb-name-text">${escapeHtml(e.name)}</span></span>
        ${(isYou||badge) ? `<span class="lb-badges">${isYou?'<span class="lb-you-badge">Du</span>':''}${badge}</span>` : ''}
        <span class="lb-tag">${escapeHtml(subText(e))}</span>
      </span>
      <span class="lb-balance">${escapeHtml(metricText(e))}</span>
    </div>`;
  }).join('');

  const jonasIsYou = pl === 'jonas';
  const jonasRow = `<div class="leaderboard-row lb-last lb-clickable ${jonasIsYou?'lb-you':''}" data-lb-key="jonas" role="button" tabindex="0">
    <span class="lb-rank">#∞</span>
    <span class="lb-avatar lb-avatar-fallback">J</span>
    <span class="lb-name-wrap"><span class="lb-name" title="Jonas${jonasIsYou?' (Du)':''}"><span class="lb-name-text">Jonas</span></span>${jonasIsYou?'<span class="lb-badges"><span class="lb-you-badge">Du</span></span>':''}<span class="lb-tag">Ewiger Verlierer · Level 0</span></span>
    <span class="lb-balance">-∞ Coins</span>
  </div>`;

  const updated = generatedAt ? new Date(generatedAt).toLocaleTimeString('de-DE') : new Date().toLocaleTimeString('de-DE');
  openModal(`<div class="eyebrow">RANGLISTE</div>
    <div class="lb-head">
      <div>
        <h2>Leaderboard</h2>
        <p style="margin:4px 0 0;color:#cfc8df">Top 3 Podium · Avatare · Level · Statistiken</p>
      </div>
      <div class="lb-live"><span class="dot"></span><span>LIVE</span><small id="lbUpdatedAt">${escapeHtml(updated)}</small></div>
    </div>
        <div class="lb-filters lb-segmented" aria-label="Zeitraum">
      <span class="lb-seg-indicator" aria-hidden="true"></span>
      <button class="lb-filter ${period==='daily'?'active':''}" data-lb-period="daily">TÄGLICH</button>
      <button class="lb-filter ${period==='weekly'?'active':''}" data-lb-period="weekly">WÖCHENTLICH</button>
      <button class="lb-filter ${period==='alltime'?'active':''}" data-lb-period="alltime">GESAMT</button>
    </div>
    <div class="podium-grid">${podium}</div>
    <div class="leaderboard-list lb-list-modern">
      ${entries.length === 0 ? `<div class="chat-empty">Noch keine Daten für ${periodLabel.toLowerCase()}.</div>` : rows}
      ${jonasRow}
    </div>
    <p style="font-size:11px;color:#9a959d;margin-top:10px;display:flex;align-items:center;gap:8px"><span style="width:6px;height:6px;border-radius:50%;background:var(--gold);display:inline-block;flex:0 0 6px"></span><span>Live</span></p>`, 'leaderboard-modal');

  // filter handlers
  document.querySelectorAll('[data-lb-period]').forEach(btn=>{
    btn.onclick = ()=>{ audio('click',.2); showLeaderboard({period: btn.getAttribute('data-lb-period')||'alltime'}); };
  });

  // auto refresh
  clearInterval(showLeaderboard._timer);
  showLeaderboard._timer = setInterval(async ()=>{
    const modal = $('modalBackdrop');
    if(!modal || !modal.classList.contains('open') || state.currentModal !== 'leaderboard-modal') { clearInterval(showLeaderboard._timer); return; }
    // silent refresh
    try{ await showLeaderboard({period: state.lbPeriod || 'alltime', silent:true}); }catch(_){}
  }, 20000);

  // row clicks
  const entryByKey = new Map(entries.map(e=>[e.key,e]));
  document.querySelectorAll('#modalBackdrop [data-lb-key]').forEach(row=>{
    const open = ()=>{
      audio('click',.25);
      const key = row.getAttribute('data-lb-key');
      if (key === 'jonas') { showProfile('jonas', {back: ()=>showLeaderboard({period:state.lbPeriod||'alltime'})}); return; }
      const e = entryByKey.get(key);
      if (e) {
        showProfile(key, {
          name: e.name,
          balance: e.balance,
          spins: e.spins,
          level: e.level,
          xp: e.xp,
          biggestWin: e.biggestWin,
          totalWon: e.totalWon,
          jackpotHits: e.jackpotHits,
          avatarUrl: e.avatarUrl,
          tag: period==='alltime' ? `Level ${e.level} · ${e.spins} Spins` : `${e.periodSpins} Spins im Zeitraum`,
          userId: e.id || '',
          back: ()=>showLeaderboard({period:state.lbPeriod||'alltime'})
        });
      } else {
        showProfile(key, {back: ()=>showLeaderboard({period:state.lbPeriod||'alltime'})});
      }
    };
    row.onclick = open;
    row.onkeydown = (e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } };
  });
}

function confirmLogout(){
  audio('click', .25);
  openModal(`<div class="eyebrow">ABMELDEN</div>
    <h2>Wirklich abmelden?</h2>
    <p>Wenn du dich abmeldest, wird dieses Konto auf diesem Gerät abgemeldet.</p>
    <p style="color:#f0b7a8"><strong>Achtung:</strong> Ohne gesicherten Account (z. B. Passkey) kannst du dieses Konto danach nicht wiederherstellen. Dein aktueller Fortschritt geht auf diesem Gerät verloren.</p>
    <div class="modal-actions">
      <button class="ghost-btn" id="logoutCancel">ABBRECHEN</button>
      <button class="primary-btn" id="logoutConfirm">JA, ABMELDEN</button>
    </div>`, 'logout-modal');
  const cancel = $('logoutCancel');
  const confirm = $('logoutConfirm');
  if (cancel) cancel.onclick = closeModal;
  if (confirm) confirm.onclick = doLogout;
}

async function doLogout(){
  try { audio('click', .25); } catch(_) {}
  try { clearTimeout(autoTimer); } catch(_) {}
  try { state.auto = false; state.spinning = false; } catch(_) {}
  try { localStorage.removeItem('gamblespass_v16'); } catch(_) {}
  try {
    if (cloud && cloud.enabled && cloud.client) {
      await cloud.client.auth.signOut();
    }
  } catch (e) {
    console.warn('Logout signOut failed', e);
  }
  // Harte Zurücksetzung + sauberer Reload
  try { sessionStorage.clear(); } catch(_) {}
  location.reload();
}


let _saveSoonTimer = null;
function saveSoon(delay=250){
  clearTimeout(_saveSoonTimer);
  _saveSoonTimer = setTimeout(()=>{ _saveSoonTimer = null; save(); }, delay);
}

function applySettings(opts = {}){
  const { persist = true, rerender = true } = opts;
  const root = document.documentElement;
  const body = document.body;
  body.classList.toggle('animations-off', state.animationsEnabled === false);
  body.classList.toggle('reduced-motion', !!state.reducedMotion);
  body.classList.toggle('compact-ui', !!state.compactUi);
  body.classList.toggle('particles-off', state.particlesEnabled === false);

  body.classList.remove('theme-premium-dark','theme-violet-neon','theme-classic-gold','theme-oled-black');
  let theme = (state.theme || 'premium-dark');
  if (theme === 'violet-neon' || theme === 'classic-gold') theme = 'premium-dark';
  if (theme !== 'oled-black') theme = 'premium-dark';
  state.theme = theme;
  body.classList.add(`theme-${theme}`);
  root.dataset.theme = theme;

  const xp = document.getElementById('xpRail');
  if (xp) xp.style.display = (state.showXpRail === false) ? 'none' : '';

  // Musik sofort anwenden
  const music = $('musicAudio');
  if (music) {
    music.volume = clamp(Number(state.musicVolume ?? 0.35), 0, 1);
    if(!state.musicEnabled) music.pause();
  }

  // Partikel sofort anwenden
  if (_bgFx && typeof _bgFx.setEnabled === 'function') {
    _bgFx.setEnabled(state.particlesEnabled !== false && !state.reducedMotion && state.animationsEnabled !== false);
  } else if (state.particlesEnabled === false || state.reducedMotion || state.animationsEnabled === false) {
    const c = document.getElementById('bgParticles'); if(c) c.style.display='none';
  }

  // Theme colors via CSS variables
  root.style.removeProperty('--gold');
  root.style.removeProperty('--gold-bright');
  root.style.removeProperty('--violet');
  root.style.removeProperty('--neon');
  if(theme === 'oled-black'){
    root.style.setProperty('--bg', '#000000');
    root.style.setProperty('--bg-solid', '#000000');
  } else {
    root.style.removeProperty('--bg');
    root.style.removeProperty('--bg-solid');
  }

  if (persist) save();
  if (rerender) renderUI();
}

function syncRangeVisual(el){
  if(!el || el.type !== 'range') return;
  const min = Number(el.min || 0);
  const max = Number(el.max || 100);
  const val = Number(el.value || 0);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  el.style.setProperty('--range-pct', pct.toFixed(2) + '%');
}
function initRangeVisuals(root=document){
  root.querySelectorAll('input[type="range"]').forEach(syncRangeVisual);
}
document.addEventListener('input', (e)=>{ const t=e.target; if(t && t.matches && t.matches('input[type=\"range\"]')) syncRangeVisual(t); }, true);
document.addEventListener('change', (e)=>{ const t=e.target; if(t && t.matches && t.matches('input[type=\"range\"]')) syncRangeVisual(t); }, true);

document.addEventListener('click', (e)=>{
  const head = e.target.closest('.side-panel .panel-head');
  if(!head) return;
  if(window.innerWidth > 680) return;
  const panel = head.closest('.side-panel');
  if(!panel) return;
  const wasOpen = panel.classList.contains('sheet-open');
  document.querySelectorAll('.side-panel.sheet-open').forEach(p=>p.classList.remove('sheet-open'));
  if(!wasOpen) panel.classList.add('sheet-open');
});

function showSettings(){
  setActiveNav('settings');
  audio('click', .25);
  const sfxOn = !state.muted;
  const musicOn = !!state.musicEnabled;
  const jonasOn = !!state.jonasEnabled;
  const sfxVol = Math.round(clamp(Number(state.sfxVolume ?? 0.8),0,1)*100);
  const musicVol = Math.round(clamp(Number(state.musicVolume ?? 0.35),0,1)*100);
  openModal(`<div class="eyebrow">EINSTELLUNGEN</div>
    <h2>Einstellungen</h2>
    <div class="settings-layout">
      <div class="settings-section">
        <div class="settings-section-title">Audio</div>
        <div class="settings-group">
          <button class="settings-row" id="settingsSfx"><span class="settings-row-label"><b>Soundeffekte</b><small>Soundeffekte an/aus</small></span><span class="ui-switch ${sfxOn ? 'is-on' : ''}" id="settingsSfxState" role="switch" aria-checked="${sfxOn ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <div class="settings-row settings-row-static ${sfxOn ? '' : 'is-disabled'}">
            <span class="settings-row-label"><b>Soundeffekte Lautstärke</b><small>Spin, Gewinne, Buttons, Jackpot</small></span>
            <div class="settings-volume"><input type="range" id="sfxVolumeRange" min="0" max="100" value="${sfxVol}" ${sfxOn ? '' : 'disabled'}><span class="settings-pill on" id="sfxVolumeValue">${sfxVol}%</span></div>
          </div>
          <button class="settings-row" id="settingsMusic"><span class="settings-row-label"><b>Musik</b><small>Hintergrundmusik an/aus</small></span><span class="ui-switch ${musicOn ? 'is-on' : ''}" id="settingsMusicState" role="switch" aria-checked="${musicOn ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <div class="settings-row settings-row-static ${musicOn ? '' : 'is-disabled'}">
            <span class="settings-row-label"><b>Musik Lautstärke</b><small>Lautstärke der Hintergrundmusik</small></span>
            <div class="settings-volume"><input type="range" id="musicVolumeRange" min="0" max="100" value="${musicVol}" ${musicOn ? '' : 'disabled'}><span class="settings-pill on" id="musicVolumeValue">${musicVol}%</span></div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-section-title">Visuell</div>
        <div class="settings-group">
          <button class="settings-row" id="settingsAnimations"><span class="settings-row-label"><b>Animationen</b><small>UI- und Gewinnanimationen</small></span><span class="ui-switch ${state.animationsEnabled!==false ? 'is-on' : ''}" id="settingsAnimationsState" role="switch" aria-checked="${state.animationsEnabled!==false ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <button class="settings-row" id="settingsParticles"><span class="settings-row-label"><b>Partikeleffekte</b><small>Hintergrund-Partikel</small></span><span class="ui-switch ${state.particlesEnabled!==false ? 'is-on' : ''}" id="settingsParticlesState" role="switch" aria-checked="${state.particlesEnabled!==false ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <button class="settings-row" id="settingsReducedMotion"><span class="settings-row-label"><b>Reduzierte Bewegung</b><small>Weniger Bewegung/Animation</small></span><span class="ui-switch ${state.reducedMotion ? 'is-on' : ''}" id="settingsReducedMotionState" role="switch" aria-checked="${state.reducedMotion ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <div class="settings-row settings-row-static">
            <span class="settings-row-label"><b>Theme</b><small>Visueller Stil</small></span>
            <div class="theme-segmented" id="settingsTheme" role="radiogroup" aria-label="Theme">
              <button type="button" class="theme-seg-btn ${ (state.theme||'premium-dark')!=='oled-black' ? 'active' : '' }" data-theme-value="premium-dark">Premium Dark</button>
              <button type="button" class="theme-seg-btn ${ state.theme==='oled-black' ? 'active' : '' }" data-theme-value="oled-black">OLED Black</button>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-section-title">Interface</div>
        <div class="settings-group">
          <button class="settings-row" id="settingsCompactUi"><span class="settings-row-label"><b>Kompaktes UI</b><small>Etwas dichtere Darstellung</small></span><span class="ui-switch ${state.compactUi ? 'is-on' : ''}" id="settingsCompactUiState" role="switch" aria-checked="${state.compactUi ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <button class="settings-row" id="settingsXpRail"><span class="settings-row-label"><b>XP-Leiste anzeigen</b><small>Level/XP Leiste im Spiel</small></span><span class="ui-switch ${state.showXpRail!==false ? 'is-on' : ''}" id="settingsXpRailState" role="switch" aria-checked="${state.showXpRail!==false ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
          <button class="settings-row" id="settingsJonas"><span class="settings-row-label"><b>Jonas Popups</b><small>Jonas-Nachrichten als Popup</small></span><span class="ui-switch ${jonasOn ? 'is-on' : ''}" id="settingsJonasState" role="switch" aria-checked="${jonasOn ? 'true' : 'false'}"><span class="ui-switch-track"><span class="ui-switch-thumb"></span></span></span></button>
        </div>
      </div>
    </div>

    <div class="modal-actions settings-footer-actions" style="justify-content:space-between">
      <button class="text-btn-danger" id="settingsLogout" type="button">Abmelden</button>
      <button class="primary-btn" id="settingsClose">Fertig</button>
    </div>`, 'settings-modal');

  $('settingsClose').onclick = closeModal;
  $('settingsLogout').onclick = () => { closeModal(); confirmLogout(); };
  $('settingsSfx').onclick = () => { setSound(state.muted); showSettings(); };
  $('settingsMusic').onclick = () => { setMusicEnabled(!state.musicEnabled); showSettings(); };
  $('settingsJonas').onclick = () => { toggleJonasMessages(); showSettings(); };

  const sfxRange = $('sfxVolumeRange');
  const musicRange = $('musicVolumeRange');
  if(sfxRange) sfxRange.addEventListener('input', (e)=>{ state.sfxVolume = clamp(Number(e.target.value)/100,0,1); const v=$('sfxVolumeValue'); if(v) v.textContent=`${Math.round(state.sfxVolume*100)}%`; applySettings({persist:false, rerender:false}); saveSoon(300); });
  if(sfxRange) sfxRange.addEventListener('change', ()=>{ applySettings({persist:true, rerender:false}); unlockAudio(); audio('click', .35); });
  if(musicRange) musicRange.addEventListener('input', (e)=>{ state.musicVolume = clamp(Number(e.target.value)/100,0,1); const v=$('musicVolumeValue'); if(v) v.textContent=`${Math.round(state.musicVolume*100)}%`; applySettings({persist:false, rerender:false}); saveSoon(300); });
  if(musicRange) musicRange.addEventListener('change', ()=>{ applySettings({persist:true, rerender:false}); });
  initRangeVisuals(document);

  $('settingsAnimations').onclick = ()=>{ state.animationsEnabled = !(state.animationsEnabled !== false); applySettings(); showSettings(); };
  $('settingsParticles').onclick = ()=>{ state.particlesEnabled = !(state.particlesEnabled !== false); applySettings(); showSettings(); };
  $('settingsReducedMotion').onclick = ()=>{ state.reducedMotion = !state.reducedMotion; applySettings(); showSettings(); };
  $('settingsCompactUi').onclick = ()=>{ state.compactUi = !state.compactUi; applySettings(); showSettings(); };
  $('settingsXpRail').onclick = ()=>{ state.showXpRail = !(state.showXpRail !== false); applySettings(); showSettings(); };
  document.querySelectorAll('[data-theme-value]').forEach(btn => {
    btn.onclick = () => { state.theme = btn.getAttribute('data-theme-value') || 'premium-dark'; applySettings(); showSettings(); };
  });
}

function setupEvents(){
  const unlockOnce = () => { unlockAudio(); window.removeEventListener('pointerdown', unlockOnce); window.removeEventListener('keydown', unlockOnce); };
  window.addEventListener('pointerdown', unlockOnce, {passive:true});
  window.addEventListener('keydown', unlockOnce);
  $('spinBtn').addEventListener('click',startSpin);
  bindHoldRepeat($('betDown'), ()=>changeBet(-1));
  bindHoldRepeat($('betUp'), ()=>changeBet(1));
  $('maxBetBtn').addEventListener('click',maxBet);
  const levelsBtn=$('levelsBtn'); if(levelsBtn) levelsBtn.addEventListener('click', ()=>{ audio('click',.25); showLevelsOverview(); });
  const dailyBtn=$('dailyRewardBtn'); if(dailyBtn) dailyBtn.addEventListener('click', openDailyReward);
  $('turboBtn').addEventListener('click',()=>{state.turbo=!state.turbo;renderUI();audio('click',.25);});$('autoBtn').addEventListener('click',toggleAuto);$('infoBtn').addEventListener('click',showInfo);
  document.querySelectorAll('[data-admin-jump]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = btn.getAttribute('data-admin-jump');
      document.querySelectorAll('[data-admin-jump]').forEach(b=>b.classList.toggle('active', b===btn));
      if (target === 'chat') { showGlobalChat(); return; }
      if (target === 'leaderboard') { showLeaderboard(); return; }
      const map = { accounts:'#adminAccountsSection', config:'#adminConfigSection', jackpot:'#adminConfigSection', stats:'#adminStatsSection', system:'#adminStatsSection' };
      const sel = map[target];
      if (sel) { const el = document.querySelector(sel); if (el) { el.scrollIntoView({behavior:'smooth', block:'start'}); el.classList.add('admin-flash'); setTimeout(()=>el.classList.remove('admin-flash'), 900); } }
    });
  });
  const leaderboardBtn=$('leaderboardBtn'); if(leaderboardBtn) leaderboardBtn.addEventListener('click', showLeaderboard);
  const chatBtn=$('chatBtn'); if(chatBtn) chatBtn.addEventListener('click', showGlobalChat);
  const playerProfileBtn=$('playerProfileBtn'); if(playerProfileBtn) playerProfileBtn.addEventListener('click', ()=>{ audio('click',.25); showProfile('__player'); });
  const jonasNotice=$('jonasNotice');
  if(jonasNotice){
    jonasNotice.addEventListener('click', ()=>{ audio('click',.25); showJonasChat(); });
    jonasNotice.addEventListener('keydown', (e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); audio('click',.25); showJonasChat(); } });
  }
  const settingsBtn = $('settingsBtn'); if (settingsBtn) settingsBtn.addEventListener('click', showSettings);
  $('adminToggle').addEventListener('click',openAdminDrawer);
  $('closeAdmin').addEventListener('click',closeAdmin);$('drawerBackdrop').addEventListener('click',closeAdmin);
  $('runCommand').addEventListener('click',()=>runCommand($('adminCommand').value));$('adminCommand').addEventListener('keydown',e=>{if(e.key==='Enter')runCommand($('adminCommand').value);});
  function syncLuckUI(){
    const slider = $('luckMultSlider');
    const bubble = $('luckMultValue');
    if (!slider) return;
    const min = Number(slider.min || 0.1);
    const max = Number(slider.max || 10);
    const val = Math.max(min, Math.min(max, Number(slider.value)||1));
    const pct = ((val - min) / (max - min)) * 100;
    slider.style.setProperty('--range-pct', pct + '%');
    if (bubble) {
      bubble.textContent = Number(val).toFixed(1) + 'x';
      bubble.style.left = `calc(${pct}% + ${(12 - pct * 0.24)}px)`;
    }
  }
  window.syncLuckUI = syncLuckUI;
  const luckSliderEl = $('luckMultSlider'); if (luckSliderEl) luckSliderEl.addEventListener('input', ()=>{ state.luckMult = Math.max(0.1, Math.min(25, Number(luckSliderEl.value)||1)); syncLuckUI(); save(); });
  const luckResetBtn = $('luckResetBtn'); if (luckResetBtn) luckResetBtn.addEventListener('click', ()=>{ state.luckMult = 1; const sl=$('luckMultSlider'); if(sl) sl.value='1'; syncLuckUI(); save(); toast('Luck auf 1.0x zurückgesetzt.'); });
  syncLuckUI();
  document.querySelectorAll('[data-admin]').forEach(b=>b.addEventListener('click',()=>adminAction(b.dataset.admin)));
  document.addEventListener('keydown',handleKey);document.addEventListener('pointerdown',unlockAudio,{once:true});
}

async function cloudBoot(){
  const ok = await cloud.ensureConnected();
  if (!ok) {
    scheduleCloudReconnect();
    return;
  }
  const user = cloud.user;
  // Bind head admin to this cloud user if this is the Syphon161 account
  if (user && String(state.player||'').toLowerCase() === 'syphon161') {
    state.isHeadAdmin = true;
    const hid = getHeadAdminId();
    if (!hid) setHeadAdminId(user.id);
  }
  try { await cloud.loadOrCreateProfile(); } catch(e) { console.warn('Profile load failed', e); }
  // Remote profile loaded -> refresh UI/state safely
  state.auto = false;
  state.spinning = false;
  renderGrid();
  renderUI();
  // If name exists now, close login modal if it's open
  if (state.player && state.currentModal === 'login') closeModal();
  if (state.player && state.player.toLowerCase() === 'jonas' && !state.jonasIntroSeen && !state.currentModal) showJonasIntro();
  save();
  // chat notifications / jonas sync
  await loadChatMessages({silent:true, background:true});
  startChatBackgroundPolling();
}

let _cloudReconnectTimer = null;
function scheduleCloudReconnect(delay=5000){
  if (_cloudReconnectTimer) return;
  _cloudReconnectTimer = setTimeout(async () => {
    _cloudReconnectTimer = null;
    if (cloud.enabled && cloud.user) return;
    const ok = await cloud.ensureConnected();
    if (ok) {
      try { await cloud.loadOrCreateProfile(); } catch(_){}
      startChatBackgroundPolling();
      if (state.currentModal === 'chat-modal') loadChatMessages();
      renderUI();
    } else {
      scheduleCloudReconnect(Math.min(30000, Math.round(delay * 1.5)));
    }
  }, delay);
}

function startChatBackgroundPolling(){
  if (chatBgPollTimer) return;
  chatBgPollTimer = setInterval(async () => {
    if (!cloud.client || !cloud.user) {
      // still try to reconnect occasionally
      if (!cloud._connecting) cloud.ensureConnected().then(ok=>{ if(ok && state.currentModal==='chat-modal') loadChatMessages(); }).catch(()=>{});
      return;
    }
    try { await loadChatMessages({silent:true, background:true}); } catch(_) {}
  }, 10000);
}

let _bgFx = null;
function initBackgroundFx(){
  const canvas = document.getElementById('bgParticles');
  if (!canvas) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let w=0,h=0,dpr=1,particles=[],raf=0,last=0,running=false;
  const isMobile = (window.innerWidth || 1200) < 700;
  const MAX = reduce ? 0 : (isMobile ? 10 : Math.min(22, Math.max(12, Math.floor((window.innerWidth||1200)/90))));
  const targetFps = isMobile ? 24 : 30;
  const frameMs = 1000 / targetFps;
  const colors = ['rgba(243,217,141,', 'rgba(167,139,250,', 'rgba(124,247,212,', 'rgba(255,255,255,'];

  function resize(){
    w = Math.max(1, window.innerWidth || 1);
    h = Math.max(1, window.innerHeight || 1);
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function rand(min,max){ return Math.random()*(max-min)+min; }
  function makeParticle(){
    const c = colors[Math.floor(Math.random()*colors.length)];
    return { x: rand(0,w), y: rand(0,h), r: rand(0.8, 2.4), vx: rand(-0.08, 0.08), vy: rand(-0.12, -0.02), a: rand(0.10, 0.35), tw: rand(0.4, 1.2), ph: rand(0, Math.PI*2), c };
  }
  function resetParticles(){ particles = Array.from({length: MAX}, makeParticle); }
  function clear(){ ctx.clearRect(0,0,w,h); }
  function draw(ts){
    if (!running) return;
    if (document.hidden) { raf = requestAnimationFrame(draw); last = ts; return; }
    if (!last) last = ts;
    const dt = Math.min(48, ts - last);
    if (dt < frameMs) { raf = requestAnimationFrame(draw); return; }
    last = ts;
    ctx.clearRect(0,0,w,h);
    for (const p of particles){
      p.x += p.vx * dt * 0.6;
      p.y += p.vy * dt * 0.6;
      p.ph += dt * 0.001 * p.tw;
      if (p.y < -10) { p.y = h + 10; p.x = rand(0,w); }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      const alpha = p.a + Math.sin(p.ph) * 0.08;
      ctx.beginPath();
      ctx.fillStyle = p.c + Math.max(0.03, alpha).toFixed(3) + ')';
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  }
  function start(){
    if (running) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(draw);
  }
  function stop(){
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    clear();
  }

  resize(); resetParticles();
  _bgFx = {
    start, stop, resize, resetParticles,
    setEnabled(enabled){
      const on = !!enabled && !reduce && MAX > 0 && !state.reducedMotion && state.animationsEnabled !== false && state.particlesEnabled !== false;
      canvas.style.display = on ? '' : 'none';
      if(on) start(); else stop();
    }
  };
  window.addEventListener('resize', () => { resize(); resetParticles(); }, {passive:true});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = 0; } });
  _bgFx.setEnabled(state.particlesEnabled !== false);
}

function boot(){
  renderPaytable();renderLineCards();initSave();renderGrid();renderUI();setupEvents();
  initBackgroundFx();
  applySettings({persist:false, rerender:false});
  if(!state.player){showLogin();}else{if(state.player.toLowerCase()==='jonas'&&!state.jonasIntroSeen)showJonasIntro();}
  // Safety: every page load always starts with manual spins only.
  state.auto=false;
  clearTimeout(autoTimer);
  renderUI();
  requestAnimationFrame(renderLoop);
  setMessage('Willkommen zurück. Die Walzen sind bereit.');
  // Head-Admin Bootstrap für bestehenden Syphon161-Account
  if (String(state.player||'').toLowerCase() === 'syphon161') {
    state.isHeadAdmin = true;
    save();
  }
  // Cloud-Account im Hintergrund (kein Pflicht-Login)
  cloudBoot().then(()=>{ loadJackpots(); loadGlobalJonasSettings(); applySettings({persist:false, rerender:true}); }).catch((e)=>console.warn('Cloud boot failed', e));
  loadJackpots();
  setInterval(loadJackpots, 30000);
  setInterval(loadGlobalJonasSettings, 60000);
}
if (typeof window !== 'undefined' && typeof document !== 'undefined' && !globalThis.__GAMBLESPASS_TEST__) {
  boot();
}

// Test/diagnostics export (Node only)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    evaluate,
    getLevelInfo,
    getLevelReward,
    PAY,
    PAYLINES,
    SCATTER_PAY,
    FS_AWARD,
    SYMBOL_NAMES,
    randomGrid,
  };
}



// init range visuals
try{ initRangeVisuals(document); }catch(_){ }
