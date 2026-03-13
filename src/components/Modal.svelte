<script>
  import { portal } from '../lib/actions/portal.js'
  import { fade, scale } from 'svelte/transition'

  export let open = false
  export let onClose = () => {}

  function onKey(e) { if (e.key === 'Escape') onClose() }
</script>

{#if open}
  <!-- Montamos bajo <body> para evitar stacking conflicts -->
  <div use:portal class="fixed inset-0 z-[100000]" on:keydown={onKey} tabindex="0">
    <!-- Backdrop -->
    <div
      in:fade={{ duration: 150 }}
      out:fade={{ duration: 150 }}
      class="absolute inset-0 bg-black/70 backdrop-blur-sm"
      on:click={onClose}
    />
    <!-- Contenedor -->
    <div class="relative z-[100001] flex min-h-full items-center justify-center p-4">
      <div
        in:scale={{ start: 0.96, duration: 180 }}
        out:scale={{ end: 0.96, duration: 120 }}
        class="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:p-8 shadow-2xl"
      >
        <slot />
      </div>
    </div>
  </div>
{/if}
