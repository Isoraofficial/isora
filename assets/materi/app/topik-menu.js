(function() {
 'use strict';
 
 function loadTopicMenu() {
  const mainEl = document.querySelector('main');
  const topicListEl = document.getElementById('list-topik');
  
  if (!topicListEl) return;
  
  if (typeof dataMapel === 'undefined') {
   topicListEl.innerHTML = '<p>Data mapel belum dimuat.</p>';
   return;
  }
  
  const datasetMapel = mainEl?.dataset?.mapel;
  
  if (datasetMapel && dataMapel.id && dataMapel.id !== datasetMapel) {
   topicListEl.innerHTML = `<p>Data mapel tidak cocok (${dataMapel.id} ≠ ${datasetMapel}).</p>`;
   return;
  }
  
  const mapelId = dataMapel.id || datasetMapel;
  const dataArray = Array.isArray(dataMapel) ? dataMapel : (dataMapel.data || []);
  const baseIconPath = mapelId ? `/assets/materi/icon/menu/${mapelId}.svg` : '';
  
  topicListEl.innerHTML = dataArray.map(topic => `
      <a class="topic-menu" href="${topic.url}">
        <svg class="img-topic-menu">
          <use href="${baseIconPath}#${topic.icon}"></use>
        </svg>
        <div class="box-topic-menu">
          <p class="title-topic-menu">${topic.title}</p>
          <span class="text-topic-menu">${topic.desc || ''}</span>
        </div>
      </a>
    `).join('');
 }
 
 if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadTopicMenu);
 } else {
  loadTopicMenu();
 }
})();
