document.write(`
<link rel="stylesheet" href="/assets/libs/highlight/panda-syntax-dark.min.css">

<script src="/assets/libs/highlight/highlight.min.js"><\/script>

<script>
 window.addEventListener('load', function() {
 if (window.hljs) {
  hljs.highlightAll();
   console.log("✅ Highlight berhasil dijalankan!");
  } else {
   console.warn("❌ File highlight gagal dimuat!");
      }
    });
  <\/script>
`);