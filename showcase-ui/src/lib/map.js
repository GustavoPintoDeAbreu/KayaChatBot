// The Kaya transit map: station positions for a wide and a tall drawing.
export const LINES = {
  talk: { color: '#1457d9' },
  build: { color: '#c4166b' },
  scout: { color: '#e85d04' },
  side: { color: '#067a57' },
};
export const WIDE = {
  box: [1400, 800], hub: [700, 400],
  paths: {
    talk: 'M120 400H1280', build: 'M180 120H420L700 400L960 660H1220',
    scout: 'M1240 120H980L700 400L440 660H140', side: 'M700 60V740',
  },
  at: { // x, y, label dx, dy, anchor
    'kaya': [160, 400, 0, -26, 'middle'], 'lab-assistant': [420, 400, 0, 42, 'middle'], 'lab-notes': [960, 400, 0, -26, 'middle'], 'lab-browser': [1230, 400, 0, 42, 'middle'],
    'idea-pipeline': [250, 120, 0, -26, 'middle'], 'lab-medic': [530, 230, -24, 12, 'end'], 'labwatch': [1100, 660, 0, 42, 'middle'],
    'flight-deals': [1195, 120, 0, -26, 'middle'], 'price-scout': [1055, 120, 0, 42, 'middle'], 'series-watch': [870, 230, 24, 12, 'start'], 'game-alerts': [540, 560, -24, 2, 'end'], 'paywatch': [280, 660, 0, 42, 'middle'],
    'redditcast': [700, 72, 26, 6, 'start'], 'subs': [700, 128, -26, 6, 'end'], 'watchlist': [700, 184, 26, 6, 'start'], 'personal-hub': [700, 662, 26, 6, 'start'], 'home-dns': [700, 722, 26, 6, 'start'],
  },
};
export const TALL = {
  box: [390, 860], hub: [195, 420],
  paths: {
    talk: 'M34 40V260L195 420', build: 'M356 60V260L195 420', scout: 'M195 420L356 580V830', side: 'M195 420L34 580V830',
  },
  at: {
    'kaya': [34, 60, 20, 5, 'start'], 'lab-assistant': [34, 125, 20, 5, 'start'], 'lab-notes': [34, 190, 20, 5, 'start'], 'lab-browser': [34, 250, 20, 5, 'start'],
    'idea-pipeline': [356, 92, -20, 5, 'end'], 'lab-medic': [356, 158, -20, 5, 'end'], 'labwatch': [356, 224, -20, 5, 'end'],
    'flight-deals': [356, 595, -20, 5, 'end'], 'price-scout': [356, 648, -20, 5, 'end'], 'series-watch': [356, 701, -20, 5, 'end'], 'game-alerts': [356, 754, -20, 5, 'end'], 'paywatch': [356, 807, -20, 5, 'end'],
    'redditcast': [34, 600, 20, 5, 'start'], 'subs': [34, 652, 20, 5, 'start'], 'watchlist': [34, 704, 20, 5, 'start'], 'personal-hub': [34, 756, 20, 5, 'start'], 'home-dns': [34, 808, 20, 5, 'start'],
  },
};
