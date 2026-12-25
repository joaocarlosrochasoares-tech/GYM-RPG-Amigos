/* ==========================================================================
   GYM RPG v8.0 — Configuração Universal: LIGA DE AMIGOS
   Guarda este ficheiro como "config.js" no repositório GYM-RPG-Amigos.
   Vai buscar automaticamente os vídeos/fotos de /GYM-RPG/ (Homem) ou
   /GYM-RPG-Lov/ (Mulher), e liga-se automaticamente ao Firebase do grupo.
   ========================================================================== */

(function () {
  const PROF_KEY = 'gymrpg_friend_profile_v1';
  const JOAO_BASE = '/GYM-RPG/media/';
  const MIDINA_BASE = '/GYM-RPG-Lov/media/';
  const DEFAULT_FB_URL = 'https://gym-rpg-casal-6f1d8-default-rtdb.europe-west1.firebasedatabase.app';

  const MALE_CFG = {
    theme: 'joao',
    subtitle: 'Liga de Amigos · Titã',
    isMidina: false,
    accentHex: '#39ff88',
    accent2: '#16a34a',
    accentSoft: '#7dffb3',
    accentRgb: '57, 255, 136',
    defaultProfile: { kg: 80, cm: 178, age: 28 },
    lifts: { sup: 'Supino', agach: 'Agachamento', dead: 'Deadlift', hip: 'Hip Trust' },
    limits: { sup: 2.25, agach: 3.0, dead: 3.5, hip: 3.5 },
    maxRmReps: 10,
    bossMult: 1,
    relBoost: 1,
    tugBounds: [26, 74],
    ranks: [
      [1, 'Recruta Franzino'],
      [11, 'Aspirante de Ferro'],
      [21, 'Aprendiz Definido'],
      [31, 'Atleta de Ginásio'],
      [41, 'Guerreiro Musculado'],
      [51, 'Gladiador Robusto'],
      [61, 'Gladiador de Elite'],
      [71, 'Campeão do Ferro'],
      [81, 'Titã'],
      [91, 'Colosso Fisiculturista']
    ],
    avatarBodyDiv: 8.5,
    avatarCover: false,
    avatarFilterBlue: false,
    videoTransform: 'scale(1.03) translateY(-7%)',
    avatarVideos: {
      1:  JOAO_BASE + 'f1_video.mp4',
      11: JOAO_BASE + 'f2_video.mp4',
      21: JOAO_BASE + 'f3_video.mp4',
      31: JOAO_BASE + 'f4_video.mp4',
      41: JOAO_BASE + 'f5_video.mp4',
      51: JOAO_BASE + 'f6_video.mp4',
      61: JOAO_BASE + 'f7_video.mp4',
      71: JOAO_BASE + 'f8_video.mp4',
      81: JOAO_BASE + 'f9_video.mp4',
      91: JOAO_BASE + 'f10_video.mp4'
    },
    avatarStages: {
      1:  { frente: JOAO_BASE + 'f1_frente.jpg',  costas: JOAO_BASE + 'f1_costas.jpg' },
      11: { frente: JOAO_BASE + 'f2_frente.jpg',  costas: JOAO_BASE + 'f2_costas.jpg' },
      21: { frente: JOAO_BASE + 'f3_frente.jpg',  costas: JOAO_BASE + 'f3_costas.jpg' },
      31: { frente: JOAO_BASE + 'f4_frente.jpg',  costas: JOAO_BASE + 'f4_costas.jpg' },
      41: { frente: JOAO_BASE + 'f5_frente.jpg',  costas: JOAO_BASE + 'f5_costas.jpg' },
      51: { frente: JOAO_BASE + 'f6_frente.jpg',  costas: JOAO_BASE + 'f6_costas.jpg' },
      61: { frente: JOAO_BASE + 'f7_frente.jpg',  costas: JOAO_BASE + 'f7_costas.jpg' },
      71: { frente: JOAO_BASE + 'f8_frente.jpg',  costas: JOAO_BASE + 'f8_costas.jpg' },
      81: { frente: JOAO_BASE + 'f9_frente.jpg',  costas: JOAO_BASE + 'f9_costas.jpg' },
      91: { frente: JOAO_BASE + 'f10_frente.jpg', costas: JOAO_BASE + 'f10_costas.jpg' }
    },
    muscleZones: {
      frente: [
        { id: 'ombros',     n: 'Ombros',         pts: [[72, 76, 14], [128, 76, 14]] },
        { id: 'peito',      n: 'Peito',          pts: [[86, 86, 15], [114, 86, 15]] },
        { id: 'biceps',     n: 'Bíceps',         pts: [[67, 102, 11], [133, 102, 11]] },
        { id: 'core',       n: 'Core / Abdómen', pts: [[100, 114, 17]] },
        { id: 'quadriceps', n: 'Quadríceps',     pts: [[84, 184, 20], [116, 184, 20]] }
      ],
      costas: [
        { id: 'ombros',  n: 'Ombros (Post.)',   pts: [[72, 76, 14], [128, 76, 14]] },
        { id: 'costas',  n: 'Costas / Dorsais', pts: [[84, 92, 17], [116, 92, 17]] },
        { id: 'triceps', n: 'Tríceps',          pts: [[67, 102, 11], [133, 102, 11]] },
        { id: 'lombar',  n: 'Lombar',           pts: [[100, 122, 15]] },
        { id: 'gluteos', n: 'Glúteos',          pts: [[86, 152, 16], [114, 152, 16]] },
        { id: 'isquios', n: 'Isquiotibiais',    pts: [[84, 190, 17], [116, 190, 17]] },
        { id: 'gemeos',  n: 'Gémeos',           pts: [[84, 238, 13], [116, 238, 13]] }
      ]
    },
    achievements: {
      liftThresholds: [40, 60, 80, 100, 140, 180, 220],
      liftRanks: ['Iniciado', 'Aprendiz', 'Resistente', 'Centurião', 'Titã', 'Colosso', 'Deus do Ferro'],
      volTiers: [
        [10, '10 Toneladas'], [50, '50 Toneladas'], [100, 'Centena de Ferro'],
        [500, '500 Toneladas'], [1e3, 'Liga de Ferro'], [1e4, 'Aço Infinito'], [1e6, 'Megatonelada']
      ],
      secrets: [
        ['Trio de Aço', 'Supino + Agachamento + Deadlift somam 500 kg de 1RM', s => s.b.sup + s.b.agach + s.b.dead >= 500],
        ['Totalista de Elite', 'Os 3 grandes somam 700 kg de 1RM', s => s.b.sup + s.b.agach + s.b.dead >= 700],
        ['Supino 1,5×', 'Supino de 1,5× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.sup >= 1.5 * D.p.kg],
        ['Agachamento 2×', 'Agachamento de 2× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.agach >= 2 * D.p.kg],
        ['Deadlift 2,5×', 'Deadlift de 2,5× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.dead >= 2.5 * D.p.kg],
        ['Sessão Titânica', '10 toneladas numa só sessão', s => s.mv >= 1e4],
        ['Semana Completa', '4+ treinos na mesma semana', s => s.full],
        ['Maratona de Ferro', '30 séries numa só sessão', s => s.ms >= 30]
      ]
    }
  };

  const FEMALE_CFG = {
    theme: 'midina',
    subtitle: 'Liga de Amigos · Valquíria',
    isMidina: true,
    accentHex: '#38bdf8',
    accent2: '#0284c7',
    accentSoft: '#7dd3fc',
    accentRgb: '56, 189, 248',
    defaultProfile: { kg: 62, cm: 165, age: 28 },
    lifts: { sup: 'Supino', agach: 'Agachamento', dead: 'Deadlift', hip: 'Elev. Pélvica' },
    limits: { sup: 1.2, agach: 2.0, dead: 2.25, hip: 2.5 },
    maxRmReps: 12,
    bossMult: 1.35,
    relBoost: 2.16,
    tugBounds: [20, 80],
    ranks: [
      [1, 'Iniciante Determinada'],
      [11, 'Amazonas de Ferro'],
      [21, 'Atleta em Ascensão'],
      [31, 'Guerreira Esculpida'],
      [41, 'Valquíria Robusta'],
      [51, 'Deusa do Foco'],
      [61, 'Titã de Elite'],
      [71, 'Imperatriz do Aço'],
      [81, 'Deusa da Força'],
      [91, 'Colosso Lendária']
    ],
    avatarBodyDiv: 6.5,
    avatarCover: true,
    avatarFilterBlue: true,
    videoTransform: 'scale(2.8) translateY(-0.46%)',
    avatarVideos: {
      1:  MIDINA_BASE + 'f1_video.mp4',
      11: MIDINA_BASE + 'f2_video.mp4',
      21: MIDINA_BASE + 'f3_video.mp4',
      31: MIDINA_BASE + 'f4_video.mp4',
      41: MIDINA_BASE + 'f5_video.mp4',
      51: null, 61: null, 71: null, 81: null, 91: null
    },
    avatarStages: {
      1:  { frente: MIDINA_BASE + 'f1_frente.webp', costas: MIDINA_BASE + 'f1_costas.webp' },
      11: { frente: MIDINA_BASE + 'f2_frente.webp', costas: MIDINA_BASE + 'f2_costas.webp' },
      21: { frente: MIDINA_BASE + 'f3_frente.webp', costas: MIDINA_BASE + 'f3_costas.webp' },
      31: { frente: MIDINA_BASE + 'f4_frente.webp', costas: MIDINA_BASE + 'f4_costas.webp' },
      41: { frente: MIDINA_BASE + 'f5_frente.webp', costas: MIDINA_BASE + 'f5_costas.webp' },
      51: { frente: MIDINA_BASE + 'f6_frente.webp', costas: MIDINA_BASE + 'f6_costas.webp' },
      61: { frente: MIDINA_BASE + 'f7_frente.webp', costas: MIDINA_BASE + 'f7_costas.webp' },
      71: { frente: MIDINA_BASE + 'f8_frente.jpg',  costas: MIDINA_BASE + 'f8_costas.jpg' },
      81: { frente: MIDINA_BASE + 'f9_frente.jpg',  costas: MIDINA_BASE + 'f9_costas.jpg' },
      91: { frente: MIDINA_BASE + 'f10_frente.jpg', costas: MIDINA_BASE + 'f10_costas.jpg' }
    },
    muscleZones: {
      frente: [
        { id: 'ombros',     n: 'Ombros',         pts: [[82, 80, 10], [120, 80, 10]] },
        { id: 'peito',      n: 'Peito',          pts: [[89, 90, 13], [112, 90, 13]] },
        { id: 'biceps',     n: 'Bíceps',         pts: [[78, 104, 9], [123, 104, 9]] },
        { id: 'core',       n: 'Core / Abdómen', pts: [[100, 116, 15]] },
        { id: 'quadriceps', n: 'Quadríceps',     pts: [[85, 182, 18], [116, 182, 18]] }
      ],
      costas: [
        { id: 'ombros',  n: 'Ombros (Post.)',   pts: [[82, 91, 10], [119, 91, 10]] },
        { id: 'costas',  n: 'Costas / Dorsais', pts: [[89, 103, 13], [112, 103, 13]] },
        { id: 'triceps', n: 'Tríceps',          pts: [[77, 108, 9], [123, 108, 9]] },
        { id: 'lombar',  n: 'Lombar',           pts: [[100, 122, 14]] },
        { id: 'gluteos', n: 'Glúteos',          pts: [[86, 152, 16], [114, 152, 16]] },
        { id: 'isquios', n: 'Isquiotibiais',    pts: [[84, 190, 17], [116, 190, 17]] },
        { id: 'gemeos',  n: 'Gémeos',           pts: [[84, 238, 13], [116, 238, 13]] }
      ]
    },
    achievements: {
      liftThresholds: [20, 35, 50, 65, 85, 110, 140],
      liftRanks: ['Iniciada', 'Aprendiz', 'Guerreira', 'Valquíria', 'Titã', 'Imperatriz', 'Deusa do Ferro'],
      volTiers: [
        [5, '5 Toneladas'], [25, '25 Toneladas'], [50, '50 Toneladas'],
        [100, 'Centena de Ferro'], [250, '250 Toneladas'], [500, 'Liga de Ferro'], [1e3, 'Mil Toneladas']
      ],
      secrets: [
        ['Trio de Aço', 'Supino + Agachamento + Deadlift somam 200 kg de 1RM', s => s.b.sup + s.b.agach + s.b.dead >= 200],
        ['Totalista de Elite', 'Os 3 grandes somam 300 kg de 1RM', s => s.b.sup + s.b.agach + s.b.dead >= 300],
        ['Rainha do Glúteo', 'Elevação Pélvica de 1,5× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.hip >= 1.5 * D.p.kg],
        ['Agachamento 1,5×', 'Agachamento de 1,5× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.agach >= 1.5 * D.p.kg],
        ['Deadlift 1,8×', 'Deadlift de 1,8× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.dead >= 1.8 * D.p.kg],
        ['Sessão Titânica', '5 toneladas numa só sessão', s => s.mv >= 5e3],
        ['Semana Completa', '4+ treinos na mesma semana', s => s.full],
        ['Maratona de Ferro', '25 séries numa só sessão', s => s.ms >= 25]
      ]
    }
  };

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(PROF_KEY) || 'null'); } catch (e) {}

  const base = {
    isFriendsApp: true,
    customPlans: true,
    friendProfileKey: PROF_KEY,
    defaultFbUrl: DEFAULT_FB_URL,
    leagueRoom: 'liga-amigos',
    sharedMediaBase: JOAO_BASE,
    partnerUrl: '',
    hasProvas: false,
    specialCardioXP: false,
    defaultName: (saved && saved.name) || 'Atleta',

    storageKey: 'gymrpg_friend_data_v1',
    imgKey: 'gymrpg-friend-img',
    draftKey: 'gymrpg-friend-draft',
    idbName: 'gymrpg-friend-media',
    duoKey: 'gymrpg-friend-duo-cfg',
    gCfgKey: 'gymrpg-friend-g-cfg',
    gTokKey: 'gymrpg-friend-gtok',
    gAccKey: 'gymrpg-friend-gacc',
    gBaseKey: 'gymrpg-friend-base',
    gLinkedPrefix: 'gymrpg-friend-linked-',
    backupSyncKey: 'gymrpg-friend-backup-sync',
    driveFile: 'gymrpg-friend.json',
    exportPrefix: 'treinos-gym-rpg',

    missionForceDays: [],
    missionBonusDays: [],
    missionLabels: [
      '3 treinos na semana',
      '1 recorde pessoal',
      '4.º treino ou sessão de cardio'
    ],

    days: ['Push', 'Pull', 'Pernas', 'Corrida'],
    legacyDays: {},
    plans: {
      'Push': ['SUPINO', 'DESENVOLVIMENTO', 'ELEVAÇÃO LATERAL', 'TRICEP', 'FLEXÕES'],
      'Pull': ['PULLDOWN', 'REMADA BAIXA', 'REMADA CURVADA', 'ROSCA BICEP', 'PRANCHA'],
      'Pernas': ['AGACHAMENTO', 'LEG PRESS', 'ELEVAÇÃO PÉLVICA', 'MESA FLEXORA', 'PANTURRILHA'],
      'Corrida': ['CORRIDA']
    }
  };

  function applyFriendProfile(prof) {
    const isFem = !!(prof && prof.gender === 'f');
    const src = isFem ? FEMALE_CFG : MALE_CFG;
    Object.assign(window.PROFILE, src);
    if (prof && prof.name) window.PROFILE.defaultName = prof.name;
    window.PROFILE.friendGender = isFem ? 'f' : 'm';
    if (typeof document !== 'undefined') {
      if (isFem) document.documentElement.setAttribute('data-theme', 'midina');
      else document.documentElement.removeAttribute('data-theme');
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.content = isFem ? '#061224' : '#061a10';
    }
  }

  window.PROFILE = Object.assign(base, (saved && saved.gender === 'f') ? FEMALE_CFG : MALE_CFG);
  window.PROFILE.friendGender = (saved && saved.gender === 'f') ? 'f' : 'm';
  window.PROFILE.applyFriendProfile = applyFriendProfile;
})();
