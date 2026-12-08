<script lang="ts">
  import Header from './lib/components/Header.svelte'
  import Hero from './lib/components/Hero.svelte'
  import GameStack from './lib/components/GameStack.svelte'
  import Band from './lib/components/Band.svelte'
  import Story from './lib/components/Story.svelte'
  import Process from './lib/components/Process.svelte'
  import Genres from './lib/components/Genres.svelte'
  import Footer from './lib/components/Footer.svelte'
  import { tools } from './lib/data'
</script>

<Header />
<main>
  <Hero />
  <GameStack />
  <Band items={tools} />
  <Story />
  <Process />
  <Band items={['Small games', 'Finished games', 'Fun first']} reverse />
  <Genres />
</main>
<Footer />
