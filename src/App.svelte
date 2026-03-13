<script>
  import { onMount } from 'svelte'
  import Header from './components/Header.svelte'
  import Modal from './components/Modal.svelte'
  import AuthModal from './components/AuthModal.svelte'
  import Account from './components/Account.svelte'

  // Firebase helpers
 import {
    auth,
    onAuthStateChanged,
    signInWithGoogle,
    signOutFirebase,
    registerWithEmail,
    loginWithEmail,
    setDisplayName
  } from './lib/firebase.js';

  const year = new Date().getFullYear()
  let user = null

  // Sesión Firebase
  onMount(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      user = u
      // si se loguea estando en /auth, cerramos modal
      if (u && location.hash.startsWith('#/auth')) location.hash = ''
    })
    return () => unsub()
  })

  const onLogout = async () => {
    try { await signOutFirebase() } catch (e) { console.error(e); alert('No se pudo cerrar sesión.') }
  }
  const onLogin = () => {}
  const onRegister = () => {}

  // Router por hash
  let route = 'home'
  const parseHash = () => {
    const h = location.hash.replace(/^#/, '')
    route =
      h === '/auth' ? 'auth' :
      h === '/auth/register' ? 'auth/register' :
      h === '/account' ? 'account' :
      'home'
  }
  onMount(() => {
    parseHash()
    window.addEventListener('hashchange', parseHash)
    return () => window.removeEventListener('hashchange', parseHash)
  })

  const closeAuth = () => { location.hash = '' }

  async function onGoogle() {
    try {
      await signInWithGoogle()
      // onAuthStateChanged cerrará el modal
    } catch (e) {
      console.error('Google sign-in error', e)
      if (e?.code === 'auth/operation-not-allowed') {
        alert('Habilita Google en Firebase → Authentication → Sign-in method.')
      } else if (e?.code === 'auth/popup-blocked') {
        alert('El navegador bloqueó el popup. Se intentará con redirect.')
      } else {
        alert('No se pudo iniciar sesión con Google.')
      }
    }
  }
  // Handler real para el modal (login/register email+pass)
  async function onAuthSubmit({ mode, email, password }) {
    try {
      if (mode === 'register') {
        const cred = await registerWithEmail(email, password)
        // opcional: setear un displayName básico con la parte local del email
        const local = email.split('@')[0]
        await setDisplayName(cred.user, local)
        // onAuthStateChanged cerrará el modal; redirige a account si quieres de inmediato:
        location.hash = '#/account'
      } else {
        await loginWithEmail(email, password)
        location.hash = '#/account'
      }
    } catch (e) {
      console.error('email/pass auth error', e)
      // Mapea algunos códigos a mensajes claros:
      const map = {
        'auth/email-already-in-use': 'Ese email ya está registrado.',
        'auth/invalid-email': 'Email inválido.',
        'auth/weak-password': 'La contraseña es muy débil (mínimo 6 caracteres).',
        'auth/invalid-credential': 'Credenciales inválidas.',
        'auth/user-disabled': 'La cuenta está deshabilitada.',
        'auth/user-not-found': 'Usuario no encontrado.',
        'auth/wrong-password': 'Contraseña incorrecta.',
        'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
      }
      alert(map[e?.code] || 'Error al autenticar. Intenta de nuevo.')
    }
  }
</script>

<!-- HEADER -->
<Header {year} {user} {onLogin} {onLogout} {onRegister} />

{#if route === 'account'}
  <!-- ACCOUNT PAGE -->
  <Account {user} />
{:else}
  <!-- HOME -->
  <section class="bg-black">
    <div class=" px-4 sm:px-6 pb-10 sm:pb-16">
      <div
        class="mx-auto w-full overflow-hidden rounded-md bg-neutral-900 bg-center bg-cover 
               aspect-[16/9] sm:aspect-[16/7]"
        style="background-image: url('./src/assets/hero2.png');"
      >
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,rgba(0,0,0,0)_35%,rgba(0,0,0,0.85))]"></div>
      </div>
    </div>
  </section>

  <footer class="bg-black text-neutral-500 text-xs">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col sm:flex-row gap-2 sm:gap-0 items-center justify-between">
      <span>© {year} bipolab — all rights reserved.</span>
      <span>made with ♥</span>
    </div>
  </footer>

  <!-- MODAL AUTH (solo en rutas /auth) -->
<Modal open={route.startsWith('auth')} onClose={closeAuth}>
  <AuthModal
    mode={route === 'auth/register' ? 'register' : 'login'}
    onSubmit={onAuthSubmit}         
    onGoogle={onGoogle}
    onClose={closeAuth}
  />
</Modal>
{/if}
