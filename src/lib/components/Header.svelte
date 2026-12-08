<script lang="ts">
  import { image } from '../data'
</script>

<header>
  <a class="logo" href="#top"><img src={image('wq-logo.jpg')} alt="Wobblequill Games logo" />WOBBLEQUILL GAMES</a>
  <nav class="pill menu">
    <a href="#games">Games</a><a href="#studio">Studio</a><a href="#process">Process</a>
  </nav>
  <a class="pill" href="#contact">SAY HELLO</a>
</header>

<style>
  header { position: fixed; top: 0; left: 0; right: 0; padding: 20px 34px; display: flex; justify-content: space-between; align-items: center; z-index: 50; }
  .logo { display: flex; align-items: center; gap: 10px; font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; letter-spacing: -.02em; }
  .logo img { width: 38px; height: 38px; border-radius: 10px; object-fit: cover; }
  .menu { position: absolute; left: 50%; transform: translateX(-50%); display: flex; gap: 22px; }
  .menu a:hover { color: var(--accent); }
  @media (max-width: 1050px) { .menu { display: none; } }
  @media (max-width: 800px) {
    header { padding: 14px 16px; background: linear-gradient(#0e0e0e, rgba(14,14,14,0)); }
    .menu { display: none; }
    .logo { font-size: 13px; gap: 8px; }
    .logo img { width: 30px; height: 30px; }
    header > .pill { padding: 9px 14px; font-size: 10px; white-space: nowrap; }
  }
</style>
