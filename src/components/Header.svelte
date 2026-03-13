<script>
  import UserMenu from './UserMenu.svelte';

  export let year = new Date().getFullYear();
  export let user = null;
  export let onLogin = () => {};
  export let onLogout = () => {};
  export let onRegister = () => {};
  export let gotoAuth = () => {}; // ⬅️ NUEVO

  let menuOpen = false;
  let userMenuOpen = false;
</script>

<header class="bg-black text-neutral-100">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:pt-6 sm:pb-10">
    <!-- top bar (igual que antes) -->
    <div class="grid grid-cols-3 items-center">
      <div class="flex items-center">
        <button
          aria-label="Toggle menu"
          class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 text-neutral-200 sm:hidden"
          on:click={() => (menuOpen = !menuOpen)}
        >
          <div class="space-y-1">
            <span class="block h-0.5 w-5 bg-neutral-200">aa</span>
            <span class="block h-0.5 w-5 bg-neutral-200">bb</span>
            <span class="block h-0.5 w-5 bg-neutral-200">cc</span>
          </div>
        </button>
      </div>

      <div class="flex items-center justify-center">
        <div class="text-[32px] sm:text-[48px] md:text-[64px] leading-none font-light text-neutral-300/50 select-none">
          {year +1 }
        </div>
      </div>

      <div class="flex items-center justify-end">
        <UserMenu
          {user}
          open={userMenuOpen}
          onLogin={onLogin}
          onLogout={onLogout}
          onRegister={onRegister}
          {gotoAuth}                  
          on:click={() => (userMenuOpen = !userMenuOpen)}
        />
      </div>
    </div>

    <!-- … deja tu grid desktop y panel mobile como ya lo tenías … -->
  </div>
</header>
