document.write(`
<link rel="stylesheet" href="/apex/vendor/highlight/panda-syntax-dark.min.css">

<script src="/apex/vendor/highlight/highlight.min.js"><\/script>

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
