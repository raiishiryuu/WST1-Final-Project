<?php  ?>
  <footer>
    <p><?= $footerText ?></p>
  </footer>

  <script>
   
    const characters = <?= json_encode($characters, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;
    const quotes = <?= json_encode($quotes, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;
  </script>
  <script src="js/script.js"></script>
</body>
</html>
