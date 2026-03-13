<script>
  export let mode = 'login'; // 'login' | 'register'
  export let onSubmit = (data) => {};
  export let onGoogle = () => {};
  export let onClose = () => {};

  let email = '';
  let password = '';
  let showPw = false;

  let loading = false;
  let errorMsg = '';

  async function submit(e) {
    e.preventDefault();
    errorMsg = '';
    loading = true;
    try {
      await onSubmit({ mode, email, password });
    } catch (e) {
      // Si onSubmit lanza, puedes manejarlo aquí también:
      errorMsg = 'No se pudo completar la operación.';
    } finally {
      loading = false;
    }
  }

  const goLogin = () => { location.hash = '#/auth'; };
  const goRegister = () => { location.hash = '#/auth/register'; };
</script>

<h1 class="text-center text-2xl sm:text-3xl font-semibold text-neutral-100">
  {mode === 'login' ? 'Sign In to Your Account' : 'Create Your Account'}
</h1>
<p class="mt-2 text-center text-neutral-400 text-sm">
  {mode === 'login'
    ? 'Enter your email and password to sign in, or continue with Google.'
    : 'Sign up with your email and create a password to get started.'}
</p>

{#if errorMsg}
  <div class="mt-4 rounded-md border border-red-700/50 bg-red-900/30 text-red-200 text-sm px-3 py-2">
    {errorMsg}
  </div>
{/if}

<form class="mt-6 space-y-4" on:submit={submit}>
  <!-- Email -->
  <div>
    <label class="block text-sm font-medium text-neutral-300 mb-1">Email</label>
    <input
      class="w-full h-11 rounded-lg border border-neutral-700 bg-neutral-900 px-3 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-300"
      type="email" placeholder="you@domain.com" bind:value={email} required
    />
  </div>

  <!-- Password -->
  <div>
    <label class="block text-sm font-medium text-neutral-300 mb-1">Password</label>
    <div class="relative">
      {#if showPw}
        <input
          class="w-full h-11 rounded-lg border border-neutral-700 bg-neutral-900 px-3 pr-10 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-300"
          type="text" placeholder="••••••••" bind:value={password} required
        />
      {:else}
        <input
          class="w-full h-11 rounded-lg border border-neutral-700 bg-neutral-900 px-3 pr-10 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-300"
          type="password" placeholder="••••••••" bind:value={password} required
        />
      {/if}
      <button type="button" class="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-white"
        on:click={() => (showPw = !showPw)} aria-label="toggle password">
        {#if showPw} 👁️‍🗨️ {:else} 👁️ {/if}
      </button>
    </div>
    {#if mode === 'register'}
      <p class="mt-1 text-xs text-neutral-400">Mínimo 6 caracteres. Recomendado: 8+ y mezcla de mayúsculas, minúsculas y números.</p>
    {/if}
  </div>

  <!-- Submit -->
  <button
    type="submit"
    class="mt-2 h-11 w-full rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold disabled:opacity-60"
    disabled={loading}
  >
    {#if loading}
      Procesando…
    {:else}
      {mode === 'login' ? 'Sign In' : 'Sign Up'}
    {/if}
  </button>

  <!-- Google -->
  <button
    type="button"
    class="mt-3 w-full h-10 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-sm flex items-center justify-center gap-2 disabled:opacity-60"
    on:click={onGoogle}
    disabled={loading}
  >
    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="" class="h-4 w-4" />
    Continue with Google
  </button>

  <!-- Switch login/register -->
  <div class="text-center text-sm mt-3">
    {#if mode === 'login'}
      <span class="text-neutral-400">Don't have an account?</span>
      <button type="button" class="ml-1 text-orange-400 hover:text-orange-300" on:click={goRegister}>Sign Up</button>
    {:else}
      <span class="text-neutral-400">Already have an account?</span>
      <button type="button" class="ml-1 text-orange-400 hover:text-orange-300" on:click={goLogin}>Sign In</button>
    {/if}
  </div>

  <div class="text-center">
    <button type="button" class="mt-3 text-xs text-neutral-400 hover:text-neutral-200" on:click={onClose}>
      ← Back to site
    </button>
  </div>
</form>
