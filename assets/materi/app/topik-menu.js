async function loadTopicMenu() {
 try {
  const mainEl = document.querySelector('main');
  const mapelId = mainEl.dataset.mapel;
  const topicListEl = document.getElementById('list-topik');
  
  if (!mapelId || !topicListEl) return;
  
  const res = await fetch(`/assets/materi/data/${mapelId}.json`);
  if (!res.ok) throw new Error(`Gagal load data: ${res.status}`);
  
  const mapelData = await res.json();
  const baseIconPath = `/assets/materi/icon/menu/${mapelId}.svg`;
  
  topicListEl.innerHTML = mapelData.data.map(topic => `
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
  
 } catch (error) {
  console.error(error);
  document.getElementById('list-topik').innerHTML = '<p>Gagal memuat data.</p>';
 }
}

loadTopicMenu();