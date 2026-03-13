<script>
  export let mode = 'login'; // 'login' | 'register'
  let email = '';
  let password = '';
  let showPw = false;

  export let onSubmit = (data) => { console.log('submit', mode, data); };
  export let onGoogle = () => { console.log('google auth'); };
  export let goHome = () => { location.hash = ''; };

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ mode, email, password });
  };
</script>

<section class="min-h-[calc(100vh-120px)] bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-800 flex items-center justify-center px-4">
  <div class="w-full max-w-md rounded-2xl bg-neutral-950/70 backdrop-blur border border-neutral-800 p-6 sm:p-8 shadow-2xl">
    <h1 class="text-center text-2xl sm:text-3xl font-semibold text-neutral-100">
      {mode === 'login' ? 'Sign In to Your Account' : 'Create Your Account'}
    </h1>
    <p class="mt-2 text-center text-neutral-400 text-sm">
      {mode === 'login'
        ? 'If you have an existing account, enter your email and password below.'
        : 'Sign up with your email and create a password to get started.'}
    </p>

    <form class="mt-6 space-y-4" on:submit={submit}>
      <!-- Email -->
      <div>
        <label class="block text-sm font-medium text-neutral-300 mb-1">Email</label>
        <div class="relative">
          <input
            class="w-full h-11 rounded-lg border border-neutral-700 bg-neutral-900 px-3 pr-10 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-300"
            type="email" placeholder="you@domain.com" bind:value={email} required
          />
          <span class="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] px-1.5 py-0.5 rounded bg-red-500/90 text-white">…</span>
        </div>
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

          <button
            type="button"
            class="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-white"
            on:click={() => (showPw = !showPw)}
            aria-label="toggle password visibility"
          >
            {#if showPw} 👁️‍🗨️ {:else} 👁️ {/if}
          </button>
        </div>
      </div>

      <!-- Submit -->
      <button type="submit" class="mt-2 h-11 w-full rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold">
        {mode === 'login' ? 'Sign In' : 'Sign Up'}
      </button>

      <!-- Google -->
      <button
        type="button"
        class="mt-3 w-full h-10 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-sm flex items-center justify-center gap-2"
        on:click={onGoogle}
      >
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="" class="h-4 w-4" />
        Continue with Google
      </button>

      <!-- Switch login/register -->
      <div class="text-center text-sm mt-3">
        {#if mode === 'login'}
          <span class="text-neutral-400">Don't have an account?</span>
          <a href="#/auth/register" class="ml-1 text-orange-400 hover:text-orange-300">Sign Up</a>
        {:else}
          <span class="text-neutral-400">Already have an account?</span>
          <a href="#/auth" class="ml-1 text-orange-400 hover:text-orange-300">Sign In</a>
        {/if}
      </div>

      <div class="text-center text-sm text-neutral-400">
        <a href="#" class="hover:underline">Forgot your password?</a>
      </div>

      <div class="text-center">
        <button type="button" class="mt-2 text-xs text-neutral-400 hover:text-neutral-200" on:click={goHome}>
          ← Back to site
        </button>
      </div>
    </form>
  </div>
</section>
