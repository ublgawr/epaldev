const BOARD_THEMES = [
  { id: 'slate', label: { id: 'Slate', en: 'Slate' }, light: '#e2e8f0', dark: '#475569', coordLight: '#475569', coordDark: '#e2e8f0', frame: '#263142' },
  { id: 'wood', label: { id: 'Kayu', en: 'Wood' }, light: '#f0d9b5', dark: '#b58863', coordLight: '#8c6239', coordDark: '#f5e4c8', frame: '#5d3e24' },
  { id: 'emerald', label: { id: 'Zamrud', en: 'Emerald' }, light: '#eeeed2', dark: '#5b8a57', coordLight: '#486e45', coordDark: '#f0f0d8', frame: '#2f4b2d' },
  { id: 'ice', label: { id: 'Es', en: 'Ice' }, light: '#eaf2f8', dark: '#5c8ab0', coordLight: '#3f688a', coordDark: '#edf5fb', frame: '#2b4760' }
];

const I18N = {
  id: {
    appName: 'Game Catur',
    drawerTitle: 'Menu & Pengaturan',
    drawerNavLabel: 'Halaman',
    boardThemeDrawerLabel: 'Tema Papan',
    boardSkinLabel: 'Papan',
    tabGame: 'Permainan',
    tabRules: 'Aturan & Cara Main',
    playerWhite: 'Kamu',
    playerWhiteSide: 'Putih',
    playerBot: 'Bot Lokal',
    playerBotSide: 'Hitam',
    yourTurnTag: 'Giliranmu',
    thinkingTag: 'Berpikir...',
    chessLevelLabel: 'Mode Bot',
    chessMedium: 'Santai',
    chessPro: 'Cepat',
    chessResetBtn: 'Main Ulang',
    chessUndoBtn: 'Undo',
    playAgainBtn: 'Main Lagi',
    inspectBoardBtn: 'Lihat Papan',
    chessTurnWhite: 'Giliran kamu (Putih)',
    chessTurnBot: 'Bot sedang berpikir...',
    chessCheck: 'Skak!',
    chessCheckmateTitleWhite: 'Skakmat — Kamu Menang',
    chessCheckmateTitleBlack: 'Skakmat — Bot Menang',
    chessStalemateTitle: 'Remis (Stalemate)',
    chessCheckmateWhiteSub: 'Raja Hitam tidak lagi memiliki langkah aman.',
    chessCheckmateBlackSub: 'Raja Putih terjebak tanpa langkah legal.',
    chessStalemateSub: 'Tidak ada langkah legal tersisa tanpa skak.',
    chessPromoTitle: 'Pilih bidak promosi',
    chessBestLabel: 'Menang vs Bot',
    chessMovesLabel: 'Langkah',
    chessStatusLabel: 'Status',
    moveListTitle: 'Daftar Langkah',
    moveListEmpty: 'Belum ada langkah. Sentuh bidak Putih untuk memulai.',
    colMoveNum: 'No',
    colWhite: 'Putih',
    colBlack: 'Hitam',
    rulesKicker: 'Panduan Offline',
    rulesTitle: 'Aturan & Cara Main',
    rulesIntro: 'Kamu bermain sebagai Putih melawan Bot (Hitam) sepenuhnya offline tanpa koneksi internet.',
    howToPlayTitle: 'Cara Main',
    howToPlay: [
      'Ketuk bidak Putih untuk melihat kotak tujuan (titik hijau = jalan, cincin merah = makan).',
      'Ketuk kotak tujuan untuk melangkah. Bot akan membalas secara otomatis.',
      'Gunakan Undo untuk menarik satu giliran penuh, atau Main Ulang untuk mereset papan.',
      'Ganti tema papan (Slate, Kayu, Zamrud, Es) kapan saja dari panel samping atau menu pengaturan.'
    ],
    coreRulesTitle: 'Gerakan Bidak',
    pieceRules: [
      { type: 'P', name: 'Pion', desc: 'Maju 1 petak (2 dari baris awal), makan diagonal, en passant, dan promosi di baris terakhir.' },
      { type: 'R', name: 'Benteng', desc: 'Bergerak lurus secara horizontal maupun vertikal sejauh jalur kosong.' },
      { type: 'N', name: 'Kuda', desc: 'Melompat membentuk huruf L dan satu-satunya bidak yang bisa melompati bidak lain.' },
      { type: 'B', name: 'Gajah', desc: 'Bergerak diagonal sejauh jalur kosong dan selalu bertahan pada warna petak yang sama.' },
      { type: 'Q', name: 'Menteri', desc: 'Bidak terkuat — gabungan gerakan lurus (Benteng) dan diagonal (Gajah).' },
      { type: 'K', name: 'Raja & Rokade', desc: 'Jalan 1 petak ke segala arah. Rokade tersedia jika Raja dan Benteng belum bergerak dan jalur aman.' }
    ],
    endRulesTitle: 'Skak, Skakmat & Remis',
    endRulesDesc: 'Saat Raja diserang (Skak), kamu wajib melindunginya dengan memindahkan Raja, menutup jalur, atau memakan bidak penyerang. Permainan berakhir ketika terjadi Skakmat atau Remis (Stalemate).',
    langLabel: 'Bahasa',
    themeLabel: 'Tampilan',
    themeDark: 'Gelap',
    themeLight: 'Terang',
    soundLabel: 'Efek Suara',
    toneLabel: 'Karakter Nada',
    toneSiren: 'Sirine Naik-Turun',
    toneChime: 'Bel Lembut',
    tonePulse: 'Bip Cepat',
    volumeLabel: 'Volume',
    testToneBtn: 'Tes Nada',
    soundOn: 'Aktif',
    soundOff: 'Hening',
    sessionLabel: 'Info Sesi',
    offlineMode: '100% Offline • Bot Lokal',
    devRole: 'BUILT BY • DEV',
    logTitleLabel: 'Riwayat Hasil',
    clearLogBtn: 'Hapus',
    logEmpty: 'Belum ada hasil pertandingan tersimpan.',
    resultWin: 'Menang',
    resultLoss: 'Kalah',
    resultDraw: 'Remis',
    mvShort: 'lkh',
    promoNames: { Q: 'Menteri', R: 'Benteng', B: 'Gajah', N: 'Kuda' }
  },
  en: {
    appName: 'Game Catur',
    drawerTitle: 'Menu & Settings',
    drawerNavLabel: 'Pages',
    boardThemeDrawerLabel: 'Board Theme',
    boardSkinLabel: 'Board',
    tabGame: 'Play',
    tabRules: 'Rules & Guide',
    playerWhite: 'You',
    playerWhiteSide: 'White',
    playerBot: 'Local Bot',
    playerBotSide: 'Black',
    yourTurnTag: 'Your turn',
    thinkingTag: 'Thinking...',
    chessLevelLabel: 'Bot Mode',
    chessMedium: 'Casual',
    chessPro: 'Fast',
    chessResetBtn: 'Restart',
    chessUndoBtn: 'Undo',
    playAgainBtn: 'Play Again',
    inspectBoardBtn: 'View Board',
    chessTurnWhite: 'Your turn (White)',
    chessTurnBot: 'Bot is thinking...',
    chessCheck: 'Check!',
    chessCheckmateTitleWhite: 'Checkmate — You Win',
    chessCheckmateTitleBlack: 'Checkmate — Bot Wins',
    chessStalemateTitle: 'Draw (Stalemate)',
    chessCheckmateWhiteSub: 'The Black King has no legal escape.',
    chessCheckmateBlackSub: 'Your King has no legal moves left.',
    chessStalemateSub: 'No legal moves remain without being in check.',
    chessPromoTitle: 'Choose promotion piece',
    chessBestLabel: 'Wins vs Bot',
    chessMovesLabel: 'Moves',
    chessStatusLabel: 'Status',
    moveListTitle: 'Move List',
    moveListEmpty: 'No moves yet. Select a White piece to start.',
    colMoveNum: '#',
    colWhite: 'White',
    colBlack: 'Black',
    rulesKicker: 'Offline Guide',
    rulesTitle: 'Rules & How to Play',
    rulesIntro: 'You play as White against the local Bot (Black), completely offline.',
    howToPlayTitle: 'How to Play',
    howToPlay: [
      'Tap a White piece to preview legal moves (green dot = move, red ring = capture).',
      'Tap a highlighted square to move. The Bot responds automatically.',
      'Use Undo to take back one full turn, or Restart to reset the board.',
      'Switch board themes (Slate, Wood, Emerald, Ice) anytime from the side panel or settings drawer.'
    ],
    coreRulesTitle: 'Piece Movement',
    pieceRules: [
      { type: 'P', name: 'Pawn', desc: 'Advances 1 square (2 from start), captures diagonally, supports en passant and promotion.' },
      { type: 'R', name: 'Rook', desc: 'Moves horizontally or vertically across any number of unobstructed squares.' },
      { type: 'N', name: 'Knight', desc: 'Leaps in an L-shape and is the only piece that can jump over others.' },
      { type: 'B', name: 'Bishop', desc: 'Moves diagonally and always remains on squares of the same color.' },
      { type: 'Q', name: 'Queen', desc: 'Strongest piece — combines Rook straight lines and Bishop diagonals.' },
      { type: 'K', name: 'King & Castling', desc: 'Moves 1 square in any direction. Castle when unmoved with a clear, safe path.' }
    ],
    endRulesTitle: 'Check, Checkmate & Stalemate',
    endRulesDesc: 'When your King is in check, you must escape by moving the King, blocking the attack, or capturing the attacker. The game ends on Checkmate or Stalemate.',
    langLabel: 'Language',
    themeLabel: 'Appearance',
    themeDark: 'Dark',
    themeLight: 'Light',
    soundLabel: 'Sound Effects',
    toneLabel: 'Tone Style',
    toneSiren: 'Rising Siren',
    toneChime: 'Soft Chime',
    tonePulse: 'Fast Beep',
    volumeLabel: 'Volume',
    testToneBtn: 'Test Tone',
    soundOn: 'On',
    soundOff: 'Muted',
    sessionLabel: 'Session Info',
    offlineMode: '100% Offline • Local Bot',
    devRole: 'BUILT BY • DEV',
    logTitleLabel: 'Match Log',
    clearLogBtn: 'Clear',
    logEmpty: 'No match results recorded yet.',
    resultWin: 'Win',
    resultLoss: 'Loss',
    resultDraw: 'Draw',
    mvShort: 'mv',
    promoNames: { Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight' }
  }
};

function getPieceSvg(code) {
  const isW = code[0] === 'w';
  const type = code[1];
  const fill = isW ? '#fdfcf8' : '#1f242c';
  const stroke = isW ? '#202630' : '#0f1318';
  const detail = isW ? '#202630' : '#d7dde6';
  const shade = isW ? '#dcd6c8' : '#3a4452';
  const drop = isW ? 'rgba(15,23,42,0.28)' : 'rgba(15,23,42,0.36)';
  let body = '';

  if (type === 'P') {
    body = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/>
      <path d="M12.5 37.5h20" fill="none" stroke="${isW ? '#d5cec0' : '#4a5565'}" stroke-width="1.2"/>
    </g>`;
  } else if (type === 'R') {
    body = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/>
      <path d="M34 14l-3 3H14l-3-3M31 17v12.5H14V17M31 29.5l1.5 2.5h-20l1.5-2.5"/>
      <path d="M11 14h23" fill="none" stroke="${detail}" stroke-width="1.2"/>
    </g>`;
  } else if (type === 'N') {
    body = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/>
      <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>
      <circle cx="9.5" cy="25.5" r="0.7" fill="${detail}" stroke="${detail}" stroke-width="0.6"/>
      <path d="M15 15.5c-.45 1.4-1.1 2.2-1.8 2.7" fill="none" stroke="${detail}" stroke-width="1.3"/>
      <path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="${shade}" stroke="none"/>
      <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="none" stroke="${stroke}" stroke-width="1.5"/>
    </g>`;
  } else if (type === 'B') {
    body = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/>
      <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/>
      <circle cx="22.5" cy="8" r="2.5"/>
      <path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke="${detail}" stroke-width="1.35"/>
    </g>`;
  } else if (type === 'Q') {
    body = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/>
      <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/>
      <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>
      <path d="M11 38.5a35 35 1 0 0 23 0M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="${detail}" stroke-width="1.2"/>
    </g>`;
  } else if (type === 'K') {
    body = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22.5 11.63V6M20 8h5" fill="none" stroke="${stroke}" stroke-width="1.8"/>
      <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/>
      <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/>
      <path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none" stroke="${detail}" stroke-width="1.3"/>
    </g>`;
  }
  return `<svg viewBox="0 0 45 45" aria-hidden="true" style="filter:drop-shadow(0 1.5px 1.2px ${drop})">${body}</svg>`;
}

const PIECE_VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
const MAT_PTS = { P: 1, N: 3, B: 3, R: 5, Q: 9 };
const PST = {
  P: [[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],[0,0,0,20,20,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]],
  N: [[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],[-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]],
  B: [[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],[-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]],
  R: [[0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]],
  Q: [[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],[0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]],
  K: [[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]]
};
const FILES = 'abcdefgh';

const createInitialState = () => ({
  board: [
    ['bR','bN','bB','bQ','bK','bB','bN','bR'],
    ['bP','bP','bP','bP','bP','bP','bP','bP'],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    ['wP','wP','wP','wP','wP','wP','wP','wP'],
    ['wR','wN','wB','wQ','wK','wB','wN','wR']
  ],
  turn: 'w',
  castling: { wK: true, wQ: true, bK: true, bQ: true },
  enPassant: null,
  fullMove: 1
});

const cloneState = (st) => ({
  board: st.board.map((r) => r.slice()),
  turn: st.turn,
  castling: { ...st.castling },
  enPassant: st.enPassant ? { ...st.enPassant } : null,
  fullMove: st.fullMove
});
const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

function findKing(board, color) {
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (board[r][c] === color + 'K') return { r, c };
  return null;
}

function isSquareAttacked(board, tr, tc, byColor) {
  const pawnDir = byColor === 'w' ? -1 : 1;
  for (const dc of [-1, 1]) {
    const pr = tr - pawnDir, pc = tc - dc;
    if (inBounds(pr, pc) && board[pr][pc] === byColor + 'P') return true;
  }
  for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
    const nr = tr + dr, nc = tc + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + 'N') return true;
  }
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const nr = tr + dr, nc = tc + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + 'K') return true;
  }
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    let nr = tr + dr, nc = tc + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) { if (p[0] === byColor && (p[1] === 'R' || p[1] === 'Q')) return true; break; }
      nr += dr; nc += dc;
    }
  }
  for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    let nr = tr + dr, nc = tc + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) { if (p[0] === byColor && (p[1] === 'B' || p[1] === 'Q')) return true; break; }
      nr += dr; nc += dc;
    }
  }
  return false;
}

const isInCheck = (board, color) => {
  const k = findKing(board, color);
  return k ? isSquareAttacked(board, k.r, k.c, color === 'w' ? 'b' : 'w') : false;
};

function generatePseudoMoves(st, color = st.turn) {
  const moves = [], enemy = color === 'w' ? 'b' : 'w';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const piece = st.board[r][c];
    if (!piece || piece[0] !== color) continue;
    const type = piece[1];
    if (type === 'P') {
      const dir = color === 'w' ? -1 : 1, startRow = color === 'w' ? 6 : 1, promoRow = color === 'w' ? 0 : 7;
      const nr = r + dir;
      if (inBounds(nr, c) && !st.board[nr][c]) {
        if (nr === promoRow) for (const pr of ['Q','R','B','N']) moves.push({ fr: r, fc: c, tr: nr, tc: c, promo: pr });
        else {
          moves.push({ fr: r, fc: c, tr: nr, tc: c });
          const nr2 = r + dir * 2;
          if (r === startRow && !st.board[nr2][c]) moves.push({ fr: r, fc: c, tr: nr2, tc: c, doublePush: true });
        }
      }
      for (const dc of [-1, 1]) {
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const target = st.board[nr][nc];
        if (target && target[0] === enemy) {
          if (nr === promoRow) for (const pr of ['Q','R','B','N']) moves.push({ fr: r, fc: c, tr: nr, tc: nc, promo: pr });
          else moves.push({ fr: r, fc: c, tr: nr, tc: nc });
        } else if (st.enPassant && st.enPassant.r === nr && st.enPassant.c === nc) {
          moves.push({ fr: r, fc: c, tr: nr, tc: nc, enPassant: true });
        }
      }
    } else if (type === 'N') {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && (!st.board[nr][nc] || st.board[nr][nc][0] === enemy)) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
      }
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && (!st.board[nr][nc] || st.board[nr][nc][0] === enemy)) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
      }
      const home = color === 'w' ? 7 : 0;
      if (r === home && c === 4 && !isSquareAttacked(st.board, r, c, enemy)) {
        if (st.castling[color + 'K'] && !st.board[r][5] && !st.board[r][6] && st.board[r][7] === color + 'R' && !isSquareAttacked(st.board, r, 5, enemy) && !isSquareAttacked(st.board, r, 6, enemy)) moves.push({ fr: r, fc: 4, tr: r, tc: 6, castle: 'K' });
        if (st.castling[color + 'Q'] && !st.board[r][3] && !st.board[r][2] && !st.board[r][1] && st.board[r][0] === color + 'R' && !isSquareAttacked(st.board, r, 3, enemy) && !isSquareAttacked(st.board, r, 2, enemy)) moves.push({ fr: r, fc: 4, tr: r, tc: 2, castle: 'Q' });
      }
    } else {
      const dirs = type === 'B' ? [[-1,-1],[-1,1],[1,-1],[1,1]] : type === 'R' ? [[-1,0],[1,0],[0,-1],[0,1]] : [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          const t = st.board[nr][nc];
          if (!t) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
          else { if (t[0] === enemy) moves.push({ fr: r, fc: c, tr: nr, tc: nc }); break; }
          nr += dr; nc += dc;
        }
      }
    }
  }
  return moves;
}

function applyMove(st, mv) {
  const next = cloneState(st);
  const piece = next.board[mv.fr][mv.fc];
  const color = piece[0];
  next.board[mv.fr][mv.fc] = null;
  next.enPassant = null;
  if (mv.enPassant) next.board[color === 'w' ? mv.tr + 1 : mv.tr - 1][mv.tc] = null;
  next.board[mv.tr][mv.tc] = mv.promo ? (color + mv.promo) : piece;
  if (mv.castle) {
    const row = color === 'w' ? 7 : 0;
    if (mv.castle === 'K') { next.board[row][5] = color + 'R'; next.board[row][7] = null; }
    else { next.board[row][3] = color + 'R'; next.board[row][0] = null; }
  }
  if (mv.doublePush) next.enPassant = { r: (mv.fr + mv.tr) / 2, c: mv.fc };
  if (piece === 'wK') { next.castling.wK = false; next.castling.wQ = false; }
  if (piece === 'bK') { next.castling.bK = false; next.castling.bQ = false; }
  if ((mv.fr === 7 && mv.fc === 0) || (mv.tr === 7 && mv.tc === 0)) next.castling.wQ = false;
  if ((mv.fr === 7 && mv.fc === 7) || (mv.tr === 7 && mv.tc === 7)) next.castling.wK = false;
  if ((mv.fr === 0 && mv.fc === 0) || (mv.tr === 0 && mv.tc === 0)) next.castling.bQ = false;
  if ((mv.fr === 0 && mv.fc === 7) || (mv.tr === 0 && mv.tc === 7)) next.castling.bK = false;
  if (color === 'b') next.fullMove += 1;
  next.turn = color === 'w' ? 'b' : 'w';
  return next;
}

const getLegalMoves = (st, color = st.turn) =>
  generatePseudoMoves(st, color).filter((mv) => !isInCheck(applyMove(st, mv).board, color));

function evaluateBoard(board) {
  let score = 0;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = board[r][c];
    if (!p) continue;
    const val = (PIECE_VAL[p[1]] || 0) + (PST[p[1]]?.[p[0] === 'w' ? r : 7 - r]?.[c] || 0);
    score += p[0] === 'b' ? val : -val;
  }
  return score;
}

function chooseBotMove(st, mode) {
  const legal = getLegalMoves(st, 'b');
  if (!legal.length) return null;
  if (mode === 'medium') {
    const scored = legal.map((mv) => {
      const next = applyMove(st, mv);
      const cap = st.board[mv.tr][mv.tc] ? PIECE_VAL[st.board[mv.tr][mv.tc][1]] : 0;
      const danger = isSquareAttacked(next.board, mv.tr, mv.tc, 'w') ? (PIECE_VAL[st.board[mv.fr][mv.fc]?.[1]] || 100) * 0.5 : 0;
      return { mv, val: evaluateBoard(next.board) + cap * 0.35 - danger + Math.random() * 65 };
    });
    scored.sort((a, b) => b.val - a.val);
    const pool = scored.slice(0, Math.min(3, scored.length));
    return pool[Math.floor(Math.random() * pool.length)].mv;
  }
  let best = legal[0], bestVal = -Infinity;
  for (const mv of legal) {
    const next = applyMove(st, mv);
    let val = evaluateBoard(next.board);
    if (st.board[mv.tr][mv.tc]) val += PIECE_VAL[st.board[mv.tr][mv.tc][1]] * 0.5;
    if (mv.promo) val += PIECE_VAL[mv.promo] * 0.5;
    if (isInCheck(next.board, 'w')) val += 45;
    if (getLegalMoves(next, 'w').length === 0 && isInCheck(next.board, 'w')) val += 100000;
    if (isSquareAttacked(next.board, mv.tr, mv.tc, 'w')) val -= (PIECE_VAL[st.board[mv.fr][mv.fc]?.[1]] || 100) * 0.75;
    val += Math.random() * 12;
    if (val > bestVal) { bestVal = val; best = mv; }
  }
  return best;
}

function toSAN(st, mv, after) {
  const legal = getLegalMoves(after, after.turn);
  const check = isInCheck(after.board, after.turn);
  const suffix = !legal.length && check ? '#' : check ? '+' : '';
  if (mv.castle === 'K') return 'O-O' + suffix;
  if (mv.castle === 'Q') return 'O-O-O' + suffix;
  const piece = st.board[mv.fr][mv.fc];
  const isCap = Boolean(st.board[mv.tr][mv.tc] || mv.enPassant);
  const prefix = piece[1] !== 'P' ? piece[1] : isCap ? FILES[mv.fc] : '';
  return `${prefix}${isCap ? 'x' : ''}${FILES[mv.tc]}${8 - mv.tr}${mv.promo ? '=' + mv.promo : ''}${suffix}`;
}

function getCaptured(board) {
  const start = { Q: 1, R: 2, B: 2, N: 2, P: 8 };
  const pw = { Q: 0, R: 0, B: 0, N: 0, P: 0 }, pb = { Q: 0, R: 0, B: 0, N: 0, P: 0 };
  let sw = 0, sb = 0;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = board[r][c];
    if (!p || p[1] === 'K') continue;
    if (p[0] === 'w') { pw[p[1]]++; sw += MAT_PTS[p[1]]; }
    else { pb[p[1]]++; sb += MAT_PTS[p[1]]; }
  }
  const whiteCap = [], blackCap = [];
  for (const k of ['Q','R','B','N','P']) {
    for (let i = 0; i < Math.max(0, start[k] - pb[k]); i++) whiteCap.push(k);
    for (let i = 0; i < Math.max(0, start[k] - pw[k]); i++) blackCap.push(k);
  }
  return { whiteCap, blackCap, diff: sw - sb };
}

let audioCtx = null;
function getAudioCtx() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}
function playFx(kind) {
  if (silentMode) return;
  const peak = (Math.max(0, Math.min(100, volume)) / 100) * 0.22;
  if (peak <= 0.001) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const oscType = tone === 'chime' ? 'sine' : 'triangle';
  const blip = (f1, f2, dur, off = 0, scale = 1) => {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(f1, now + off);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(f2, now + off + dur);
    g.gain.setValueAtTime(0.001, now + off);
    g.gain.exponentialRampToValueAtTime(peak * scale, now + off + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + off + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now + off); osc.stop(now + off + dur + 0.02);
  };
  if (kind === 'test') {
    if (tone === 'siren') { blip(520, 860, 0.14, 0, 1); blip(860, 620, 0.14, 0.13, 0.9); }
    else if (tone === 'pulse') blip(780, 780, 0.2, 0, 1);
    else blip(660, 880, 0.22, 0, 1);
  } else if (kind === 'move') blip(320, 190, 0.075, 0, 0.7);
  else if (kind === 'capture') { blip(260, 120, 0.09, 0, 1); blip(480, 320, 0.06, 0.02, 0.45); }
  else if (kind === 'castle') { blip(300, 200, 0.065, 0, 0.65); blip(380, 240, 0.075, 0.07, 0.65); }
  else if (kind === 'check') { blip(580, 740, 0.12, 0, 0.85); blip(880, 880, 0.14, 0.08, 0.6); }
  else if (kind === 'gameover') { blip(523.25, 523.25, 0.15, 0, 0.7); blip(659.25, 659.25, 0.15, 0.1, 0.7); blip(783.99, 783.99, 0.28, 0.2, 0.85); }
}

const $ = (id) => document.getElementById(id);
const readLS = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const saveLS = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let lang = readLS('game_catur_lang', 'id') === 'en' ? 'en' : 'id';
let darkMode = readLS('game_catur_theme', 'dark') !== 'light';
let boardTheme = BOARD_THEMES.some((b) => b.id === readLS('game_catur_board_theme', 'slate')) ? readLS('game_catur_board_theme', 'slate') : 'slate';
let botLevel = readLS('game_catur_level', 'medium') === 'pro' ? 'pro' : 'medium';
let wins = Math.max(0, Math.floor(Number(readLS('game_catur_wins', '0')) || 0));
let tone = ['siren', 'chime', 'pulse'].includes(readLS('game_catur_tone', 'chime')) ? readLS('game_catur_tone', 'chime') : 'chime';
let volume = Math.max(0, Math.min(100, Number(readLS('game_catur_volume', '70'))));
let silentMode = false;
let matchLog = [];
try { const p = JSON.parse(readLS('game_catur_match_log', '[]')); if (Array.isArray(p)) matchLog = p.slice(0, 12); } catch {}

let currentPage = 'game';
let state = createInitialState();
let history = [];
let moveLog = [];
let selected = null;
let legalForSel = [];
let lastMove = null;
let pendingPromo = null;
let outcome = { type: 'ongoing' };
let botBusy = false;
let botTimer = null;
let showOutcomeModal = true;

const t = (k) => I18N[lang][k];
const themeMeta = () => BOARD_THEMES.find((b) => b.id === boardTheme) || BOARD_THEMES[0];

function clearBot() {
  if (botTimer) { clearTimeout(botTimer); botTimer = null; }
  botBusy = false;
}

function renderSwatches() {
  ['sidebarBoardThemes', 'drawerBoardThemes'].forEach((cid) => {
    const el = $(cid);
    el.innerHTML = '';
    BOARD_THEMES.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (boardTheme === item.id ? ' active' : '');
      btn.innerHTML = `<span class="swatch-box"><span style="background:${item.light}"></span><span style="background:${item.dark}"></span><span style="background:${item.dark}"></span><span style="background:${item.light}"></span></span><span>${item.label[lang]}</span>`;
      btn.onclick = () => {
        boardTheme = item.id;
        saveLS('game_catur_board_theme', boardTheme);
        renderSwatches();
        renderBoard();
      };
      el.appendChild(btn);
    });
  });
}

function renderBoard() {
  const th = themeMeta();
  $('boardFrame').style.backgroundColor = th.frame;
  const boardEl = $('chessBoard');
  boardEl.innerHTML = '';
  const chk = isInCheck(state.board, state.turn) ? findKing(state.board, state.turn) : null;

  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isLight = (r + c) % 2 === 0;
    const p = state.board[r][c];
    const isSel = selected && selected.r === r && selected.c === c;
    const mv = legalForSel.find((m) => m.tr === r && m.tc === c);
    const isCap = mv && (p || mv.enPassant);
    const isLastF = lastMove && lastMove.fr === r && lastMove.fc === c;
    const isLastT = lastMove && lastMove.tr === r && lastMove.tc === c;
    const isChk = chk && chk.r === r && chk.c === c;

    btn.className = 'chess-sq'
      + (isSel ? ' selected' : '')
      + (isLastF ? ' last-from' : '')
      + (isLastT ? ' last-to pop' : '')
      + (isChk ? ' check' : '')
      + (mv ? (isCap ? ' capture' : ' legal') : '');
    btn.style.backgroundColor = isLight ? th.light : th.dark;
    btn.setAttribute('aria-label', `${FILES[c]}${8 - r}`);

    let html = '';
    if (c === 0) html += `<span class="coord-rank" style="color:${isLight ? th.coordLight : th.coordDark}">${8 - r}</span>`;
    if (r === 7) html += `<span class="coord-file" style="color:${isLight ? th.coordLight : th.coordDark}">${FILES[c]}</span>`;
    if (p) html += getPieceSvg(p);
    btn.innerHTML = html;
    btn.onclick = () => onSquareClick(r, c);
    boardEl.appendChild(btn);
  }
}

function renderPlayerBars() {
  const cap = getCaptured(state.board);
  $('botCaptured').innerHTML = cap.blackCap.map((pt) => getPieceSvg('w' + pt)).join('') + (cap.diff < 0 ? `<span class="mat-adv">+${Math.abs(cap.diff)}</span>` : '');
  $('whiteCaptured').innerHTML = cap.whiteCap.map((pt) => getPieceSvg('b' + pt)).join('') + (cap.diff > 0 ? `<span class="mat-adv">+${cap.diff}</span>` : '');
  const botTurn = outcome.type === 'ongoing' && state.turn === 'b';
  const whiteTurn = outcome.type === 'ongoing' && state.turn === 'w';
  $('botBar').classList.toggle('active', botTurn);
  $('whiteBar').classList.toggle('active', whiteTurn);
  $('botActiveLabel').textContent = botBusy ? t('thinkingTag') : '';
  $('whiteActiveLabel').textContent = whiteTurn ? t('yourTurnTag') : '';
}

function renderMoveTable() {
  const empty = $('moveListEmpty'), table = $('moveTable'), tbody = $('moveTableBody');
  const pairs = [];
  for (let i = 0; i < moveLog.length; i += 2) {
    pairs.push({ num: moveLog[i].moveNumber, w: moveLog[i].notation, b: moveLog[i + 1]?.notation || '—' });
  }
  $('movePairCount').textContent = String(pairs.length);
  if (!pairs.length) { empty.hidden = false; table.hidden = true; tbody.innerHTML = ''; return; }
  empty.hidden = true; table.hidden = false;
  tbody.innerHTML = pairs.map((p) => `<tr><td class="col-num">${p.num}.</td><td class="col-mv">${p.w}</td><td class="col-mv">${p.b}</td></tr>`).join('');
  $('moveListWrap').scrollTop = $('moveListWrap').scrollHeight;
}

function renderMatchLog() {
  const empty = $('logEmptyText'), list = $('logList'), clr = $('clearLogBtn');
  if (!matchLog.length) { empty.hidden = false; list.hidden = true; clr.hidden = true; return; }
  empty.hidden = true; list.hidden = false; clr.hidden = false;
  list.innerHTML = matchLog.map((e) => {
    const label = e.result === 'win' ? t('resultWin') : e.result === 'loss' ? t('resultLoss') : t('resultDraw');
    const cls = e.result === 'win' ? 'res-win' : e.result === 'loss' ? 'res-loss' : 'res-draw';
    const lvl = e.level === 'pro' ? t('chessPro') : t('chessMedium');
    return `<li><span><span class="mono-xs muted-xs">${e.time}</span> <span class="${cls}">${label}</span> <span class="muted-xs">· ${lvl}</span></span><span class="mono-xs muted-xs">${e.moves} ${t('mvShort')}</span></li>`;
  }).join('');
}

function syncUI() {
  const inChk = isInCheck(state.board, state.turn);
  const statusEl = $('chessStatus');
  statusEl.className = 'status-text';
  if (outcome.type === 'checkmate') {
    statusEl.textContent = outcome.winner === 'w' ? t('chessCheckmateTitleWhite') : t('chessCheckmateTitleBlack');
    statusEl.classList.add(outcome.winner === 'w' ? 'is-win' : 'is-loss');
  } else if (outcome.type === 'stalemate') {
    statusEl.textContent = t('chessStalemateTitle');
  } else {
    const turnStr = state.turn === 'b' ? t('chessTurnBot') : t('chessTurnWhite');
    statusEl.textContent = inChk ? `${t('chessCheck')} ${turnStr}` : turnStr;
    if (inChk) statusEl.classList.add('is-check');
    else if (botBusy) statusEl.classList.add('is-bot');
  }

  $('chessMovesCount').textContent = String(moveLog.length);
  $('chessWinsVal').textContent = String(wins);
  $('chessUndoBtn').disabled = botBusy || history.length < 1;
  $('drawerSummary').textContent = `${t('appName')} (${botLevel === 'pro' ? t('chessPro') : t('chessMedium')}) · ${t('chessBestLabel')}: ${wins}`;

  const ov = $('outcomeOverlay');
  if (outcome.type !== 'ongoing' && showOutcomeModal) {
    ov.hidden = false;
    $('outcomeIcon').innerHTML = getPieceSvg(outcome.type === 'checkmate' ? (outcome.winner === 'w' ? 'wK' : 'bK') : 'wQ');
    $('outcomeTitle').textContent = outcome.type === 'checkmate' ? (outcome.winner === 'w' ? t('chessCheckmateTitleWhite') : t('chessCheckmateTitleBlack')) : t('chessStalemateTitle');
    $('outcomeSub').textContent = outcome.type === 'checkmate' ? (outcome.winner === 'w' ? t('chessCheckmateWhiteSub') : t('chessCheckmateBlackSub')) : t('chessStalemateSub');
    $('outcomeWinsVal').textContent = String(wins);
    $('outcomeMovesVal').textContent = String(moveLog.length);
  } else ov.hidden = true;

  renderPlayerBars();
  renderBoard();
  renderMoveTable();
  renderMatchLog();
}

function commitMove(mv) {
  const mover = state.turn, moveNumber = state.fullMove;
  const next = applyMove(state, mv);
  const notation = toSAN(state, mv, next);
  const isCap = Boolean(state.board[mv.tr][mv.tc] || mv.enPassant);
  history.push(cloneState(state));
  state = next;
  moveLog.push({ moveNumber, color: mover, notation, mv });
  lastMove = mv;
  selected = null; legalForSel = []; pendingPromo = null;
  $('promoOverlay').hidden = true;

  const legalNext = getLegalMoves(state, state.turn);
  const inChk = isInCheck(state.board, state.turn);
  if (!legalNext.length) {
    clearBot();
    outcome = inChk ? { type: 'checkmate', winner: state.turn === 'w' ? 'b' : 'w' } : { type: 'stalemate' };
    showOutcomeModal = true;
    playFx('gameover');
    const res = outcome.type === 'stalemate' ? 'draw' : outcome.winner === 'w' ? 'win' : 'loss';
    if (res === 'win') { wins += 1; saveLS('game_catur_wins', String(wins)); }
    matchLog.unshift({ time: new Date().toTimeString().slice(0, 8), level: botLevel, result: res, moves: moveLog.length });
    matchLog = matchLog.slice(0, 12);
    saveLS('game_catur_match_log', JSON.stringify(matchLog));
  } else {
    if (inChk) playFx('check');
    else if (mv.castle) playFx('castle');
    else if (isCap) playFx('capture');
    else playFx('move');
  }
  syncUI();

  if (outcome.type === 'ongoing' && state.turn === 'b') {
    botBusy = true;
    syncUI();
    botTimer = setTimeout(() => {
      botTimer = null;
      const chosen = chooseBotMove(state, botLevel) || getLegalMoves(state, 'b')[0];
      botBusy = false;
      if (chosen) commitMove(chosen);
    }, botLevel === 'pro' ? 220 : 380);
  }
}

function onSquareClick(r, c) {
  if (outcome.type !== 'ongoing' || botBusy || pendingPromo || state.turn !== 'w') return;
  const p = state.board[r][c];
  if (selected) {
    const matches = legalForSel.filter((m) => m.tr === r && m.tc === c);
    if (matches.length) {
      if (matches.some((m) => m.promo)) {
        pendingPromo = { fr: selected.r, fc: selected.c, tr: r, tc: c };
        $('promoGrid').innerHTML = ['Q','R','B','N'].map((pr) =>
          `<button type="button" class="promo-btn" data-promo="${pr}">${getPieceSvg('w' + pr)}<span>${t('promoNames')[pr]}</span></button>`
        ).join('');
        $('promoGrid').querySelectorAll('[data-promo]').forEach((b) => {
          b.onclick = () => commitMove({ ...pendingPromo, promo: b.dataset.promo });
        });
        $('promoOverlay').hidden = false;
        return;
      }
      commitMove(matches[0]);
      return;
    }
  }
  if (p && p[0] === 'w') {
    if (selected && selected.r === r && selected.c === c) { selected = null; legalForSel = []; }
    else { selected = { r, c }; legalForSel = getLegalMoves(state, 'w').filter((m) => m.fr === r && m.fc === c); }
  } else { selected = null; legalForSel = []; }
  renderBoard();
}

function resetGame() {
  clearBot();
  state = createInitialState();
  history = []; moveLog = []; selected = null; legalForSel = []; lastMove = null;
  pendingPromo = null; outcome = { type: 'ongoing' }; showOutcomeModal = true;
  $('promoOverlay').hidden = true;
  syncUI();
}

const ICON_SOUND_ON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const ICON_SOUND_OFF = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
const ICON_SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const ICON_MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

function applyTheme() {
  document.documentElement.classList.toggle('dark', darkMode);
  $('themeDarkBtn').classList.toggle('active', darkMode);
  $('themeLightBtn').classList.toggle('active', !darkMode);
  $('quickThemeBtn').innerHTML = darkMode ? ICON_SUN : ICON_MOON;
  saveLS('game_catur_theme', darkMode ? 'dark' : 'light');
}

function applyLang() {
  document.documentElement.lang = lang;
  $('langIdBtn').classList.toggle('active', lang === 'id');
  $('langEnBtn').classList.toggle('active', lang === 'en');
  ['drawerTitle','drawerNavLabel','boardThemeDrawerLabel','boardSkinLabel','chessLevelLabel','chessMedium','chessPro','chessResetBtn','chessUndoBtn','playAgainBtn','inspectBoardBtn','chessPromoTitle','chessBestLabel','chessMovesLabel','chessStatusLabel','moveListTitle','moveListEmpty','colMoveNum','colWhite','colBlack','rulesKicker','rulesTitle','rulesIntro','howToPlayTitle','coreRulesTitle','endRulesTitle','endRulesDesc','langLabel','themeLabel','themeDarkBtn','themeLightBtn','soundLabel','toneLabel','volumeLabel','testToneBtn','sessionLabel','logTitleLabel','clearLogBtn','logEmptyText'].forEach((id) => {
    const keyMap = { themeDarkBtn: 'themeDark', themeLightBtn: 'themeLight', chessMedium: 'chessMedium', chessPro: 'chessPro', logEmptyText: 'logEmpty' };
    const k = keyMap[id] || id;
    if ($(id) && I18N[lang][k] !== undefined) $(id).textContent = I18N[lang][k];
  });
  $('tabGameBtn').textContent = t('tabGame'); $('drawerGoGame').textContent = t('tabGame'); $('mobGameBtn').textContent = t('tabGame'); $('backToGameBtn').textContent = t('tabGame');
  $('tabRulesBtn').textContent = t('tabRules'); $('drawerGoRules').textContent = t('tabRules'); $('mobRulesBtn').textContent = t('tabRules');
  $('botName').textContent = t('playerBot'); $('whiteName').textContent = t('playerWhite');
  $('botMeta').textContent = `· ${t('playerBotSide')} · ${botLevel === 'pro' ? t('chessPro') : t('chessMedium')}`;
  $('whiteMeta').textContent = `· ${t('playerWhiteSide')}`;
  $('outcomeWinsLabel').textContent = t('chessBestLabel'); $('outcomeMovesLabel').textContent = t('chessMovesLabel');
  $('drawerOffline').textContent = t('offlineMode'); $('footerOffline').textContent = t('offlineMode');
  $('drawerDevRole').textContent = t('devRole'); $('footerDevRole').textContent = t('devRole');
  const sel = $('toneSelect');
  sel.options[0].textContent = t('toneSiren'); sel.options[1].textContent = t('toneChime'); sel.options[2].textContent = t('tonePulse');
  $('silentBtn').textContent = silentMode ? t('soundOff') : t('soundOn');
  $('silentBtn').classList.toggle('muted', silentMode);
  $('quickSoundBtn').innerHTML = silentMode ? ICON_SOUND_OFF : ICON_SOUND_ON;
  $('howToPlayList').innerHTML = t('howToPlay').map((s, i) => `<li><span class="step-badge">${i + 1}</span><span>${s}</span></li>`).join('');
  $('pieceRulesGrid').innerHTML = t('pieceRules').map((r) => `<div class="piece-rule-card"><div class="piece-rule-head"><span class="piece-rule-icon">${getPieceSvg('w' + r.type)}</span><span>${r.name}</span></div><p class="muted-sm">${r.desc}</p></div>`).join('');
  saveLS('game_catur_lang', lang);
  renderSwatches();
  syncUI();
}

function switchPage(p) {
  currentPage = p === 'rules' ? 'rules' : 'game';
  $('pageGame').classList.toggle('active', currentPage === 'game');
  $('pageRules').classList.toggle('active', currentPage === 'rules');
  ['tabGameBtn','drawerGoGame','mobGameBtn'].forEach((id) => $(id).classList.toggle('active', currentPage === 'game'));
  ['tabRulesBtn','drawerGoRules','mobRulesBtn'].forEach((id) => $(id).classList.toggle('active', currentPage === 'rules'));
}

function setDrawer(open) {
  $('drawer').hidden = !open;
  $('scrim').hidden = !open;
}

function init() {
  $('botEmblem').innerHTML = getPieceSvg('bK');
  $('whiteEmblem').innerHTML = getPieceSvg('wK');
  $('toneSelect').value = tone;
  $('volumeRange').value = String(volume);
  $('volumeVal').textContent = `${volume}%`;
  $('chessLevelMedium').classList.toggle('active', botLevel === 'medium');
  $('chessLevelPro').classList.toggle('active', botLevel === 'pro');

  $('menuBtn').onclick = () => setDrawer(true);
  $('closeDrawerBtn').onclick = () => setDrawer(false);
  $('scrim').onclick = () => setDrawer(false);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (pendingPromo) { pendingPromo = null; $('promoOverlay').hidden = true; }
      else setDrawer(false);
    }
  });

  ['tabGameBtn','mobGameBtn','backToGameBtn'].forEach((id) => $(id).onclick = () => switchPage('game'));
  ['tabRulesBtn','mobRulesBtn'].forEach((id) => $(id).onclick = () => switchPage('rules'));
  $('drawerGoGame').onclick = () => { switchPage('game'); setDrawer(false); };
  $('drawerGoRules').onclick = () => { switchPage('rules'); setDrawer(false); };

  $('langIdBtn').onclick = () => { lang = 'id'; applyLang(); };
  $('langEnBtn').onclick = () => { lang = 'en'; applyLang(); };
  $('themeDarkBtn').onclick = () => { darkMode = true; applyTheme(); };
  $('themeLightBtn').onclick = () => { darkMode = false; applyTheme(); };
  $('quickThemeBtn').onclick = () => { darkMode = !darkMode; applyTheme(); };

  $('chessLevelMedium').onclick = () => { botLevel = 'medium'; saveLS('game_catur_level', botLevel); $('chessLevelMedium').classList.add('active'); $('chessLevelPro').classList.remove('active'); applyLang(); };
  $('chessLevelPro').onclick = () => { botLevel = 'pro'; saveLS('game_catur_level', botLevel); $('chessLevelPro').classList.add('active'); $('chessLevelMedium').classList.remove('active'); applyLang(); };

  $('chessResetBtn').onclick = resetGame;
  $('playAgainBtn').onclick = resetGame;
  $('inspectBoardBtn').onclick = () => { showOutcomeModal = false; syncUI(); };
  $('promoCancelBtn').onclick = () => { pendingPromo = null; $('promoOverlay').hidden = true; };
  $('chessUndoBtn').onclick = () => {
    if (botBusy || history.length < 1) return;
    clearBot();
    const steps = state.turn === 'w' && history.length >= 2 ? 2 : 1;
    state = history[history.length - steps];
    history = history.slice(0, history.length - steps);
    moveLog = moveLog.slice(0, Math.max(0, moveLog.length - steps));
    lastMove = moveLog.length ? moveLog[moveLog.length - 1].mv : null;
    selected = null; legalForSel = []; pendingPromo = null;
    outcome = { type: 'ongoing' }; showOutcomeModal = true;
    $('promoOverlay').hidden = true;
    syncUI();
  };

  $('clearLogBtn').onclick = () => { matchLog = []; saveLS('game_catur_match_log', '[]'); renderMatchLog(); };

  const toggleSound = () => {
    silentMode = !silentMode;
    $('silentBtn').textContent = silentMode ? t('soundOff') : t('soundOn');
    $('silentBtn').classList.toggle('muted', silentMode);
    $('quickSoundBtn').innerHTML = silentMode ? ICON_SOUND_OFF : ICON_SOUND_ON;
    $('volumeVal').textContent = silentMode ? t('soundOff') : `${volume}%`;
  };
  $('silentBtn').onclick = toggleSound;
  $('quickSoundBtn').onclick = toggleSound;
  $('toneSelect').onchange = (e) => { tone = e.target.value; saveLS('game_catur_tone', tone); };
  $('volumeRange').oninput = (e) => {
    volume = Number(e.target.value);
    saveLS('game_catur_volume', String(volume));
    if (volume > 0 && silentMode) toggleSound();
    else $('volumeVal').textContent = silentMode ? t('soundOff') : `${volume}%`;
  };
  $('testToneBtn').onclick = () => {
    if (volume === 0) { volume = 70; $('volumeRange').value = '70'; saveLS('game_catur_volume', '70'); }
    if (silentMode) toggleSound();
    playFx('test');
  };

  applyTheme();
  applyLang();
}

init();