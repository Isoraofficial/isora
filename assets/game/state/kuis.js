(function() { 'use strict';

window.SaveGame = {
  key: 'quiz_save_data',
  defaultLives: 3,

  _getAll() {
    const d = localStorage.getItem(this.key);
    return d ? JSON.parse(d) : [];
  },

  _saveAll(d) {
    localStorage.setItem(this.key, JSON.stringify(d));
  },

  get(game, category) {
    const all = this._getAll();
    let found = all.find(item => item.game === game && item.category === category);
    if (!found) {
      found = {
        game, category,
        currentId: 1,
        totalSoal: 0,
        nyawa: this.defaultLives,
        tamat: false,
        status: 'playing'
      };
    }
    if (!found.status) found.status = 'playing';
    if (found.totalSoal === undefined) found.totalSoal = 0;
    if (found.currentId === undefined || found.currentId === null) found.currentId = 1;
    if (found.nyawa === undefined) found.nyawa = this.defaultLives;
    if (found.tamat === undefined) found.tamat = false;
    return found;
  },

  save(game, category, updates) {
    const all = this._getAll();
    const index = all.findIndex(item => item.game === game && item.category === category);
    if (index === -1) {
      all.push({
        game, category,
        currentId: 1,
        totalSoal: 0,
        nyawa: this.defaultLives,
        tamat: false,
        status: 'playing',
        ...updates
      });
    } else {
      all[index] = { ...all[index], ...updates };
    }
    this._saveAll(all);
    return all.find(item => item.game === game && item.category === category);
  },

  reset(game, category) {
    // Reset progres, tamat tetap (kalau pernah tamat → lanjut free play)
    return this.save(game, category, {
      currentId: 1,
      nyawa: this.defaultLives,
      status: 'playing'
    });
  },

  gameOver(game, category) {
    // Hanya terpanggil saat !tamat (mode normal)
    return this.save(game, category, {
      currentId: 1,
      nyawa: this.defaultLives,
      status: 'gameover'
    });
  },

  finish(game, category) {
    return this.save(game, category, {
      currentId: 1,
      nyawa: this.defaultLives,
      tamat: true,
      status: 'finish'
    });
  }
};

})();
