<script>
  import { clickOutside } from '../lib/actions/clickOutside.js';

  export let user = null;
  export let open = false;
  export let onLogin = () => {};
  export let onLogout = () => {};
  export let onRegister = () => {};

  const toggle = () => (open = !open);
  const close = () => (open = false);

  function handleIconClick() {
    if (!user) {
      location.hash = '#/auth'; // ⬅️ va a subpágina auth (modal)
      return;
    }
    toggle();
  }
</script>

<div class="relative" use:clickOutside={close}>
  <button
    aria-label="User menu"
    class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 hover:bg-neutral-900"
    on:click={handleIconClick}
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5" />
      <path d="M4 20c1.8-3.2 5-5 8-5s6.2 1.8 8 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  </button>

{#if open && user}
  <div class="absolute right-0 top-12 w-44 rounded-lg border border-neutral-800 bg-neutral-950/90 backdrop-blur p-2 text-sm shadow-xl">
    <div class="px-2 py-1.5 text-neutral-400">Hi, {user.displayName || user.email}</div>
    <a href="#/account" class="block px-2 py-1.5 rounded hover:bg-neutral-900" on:click={close}>Account</a>
    <button class="w-full text-left px-2 py-1.5 rounded hover:bg-neutral-900" on:click={() => { onLogout(); close(); }}>Logout</button>
  </div>
{/if}
</div>
