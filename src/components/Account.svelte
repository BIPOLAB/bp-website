<script>
  import { uploadAvatar, applyAvatarToProfile, subscribeUserDoc, setDisplayName, signOutFirebase } from '../lib/firebase.js'
  export let user = null

  let profile = null  // datos Firestore del usuario
  let unsub = null

  // Suscribirse al doc del usuario en Firestore
  $: if (typeof window !== 'undefined' && user?.uid) {
    unsub?.()
    unsub = subscribeUserDoc(user.uid, (data) => { profile = data })
  }

  // Redirigir a /auth si no hay sesión
  $: if (typeof window !== 'undefined' && !user) {
    location.hash = '#/auth'
  }

  // Avatar upload
  let file = null
  let previewUrl = null
  let progress = 0
  let uploading = false

  function onFileChange(e) {
    const f = e.target.files?.[0]
    if (!f) return
    // validaciones simples
    if (!f.type.startsWith('image/')) return alert('Selecciona una imagen')
    if (f.size > 5 * 1024 * 1024) return alert('Máximo 5MB')

    file = f
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    previewUrl = URL.createObjectURL(file)
  }

async function uploadAndApply() {
  if (!user || !file) return
  uploading = true; progress = 0
  try {
    const url = await uploadAvatar(file, user.uid, (p) => progress = p)
    await applyAvatarToProfile(user, url)
    if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = null }
    file = null
    alert('Avatar actualizado ✔')
  } catch (e) {
    // 👇 LOG DETALLADO
    console.error('UPLOAD ERROR', {
      code: e?.code,
      message: e?.message,
      serverResponse: e?.customData?.serverResponse
    })
    alert(`No se pudo subir el avatar: ${e?.code || 'desconocido'}`)
  } finally {
    uploading = false
  }
}


  async function logout() {
    try { await signOutFirebase(); location.hash = '' } catch (e) { console.error(e) }
  }

  // opcional: cambiar displayName
  let editingName = false
  let newName = ''
  async function saveName() {
    if (!newName.trim()) return
    try { await setDisplayName(user, newName.trim()); editingName = false } catch (e) { console.error(e) }
  }
</script>

<section class="min-h-[calc(100vh-120px)] bg-black text-neutral-100 px-4">
  <div class="mx-auto max-w-3xl py-10 sm:py-14">
    <h1 class="text-2xl sm:text-3xl font-semibold">Account</h1>
    <p class="text-neutral-400 mt-1">Profile and session details</p>

    <div class="mt-6 grid gap-6 sm:grid-cols-3">
      <div class="sm:col-span-1">
        <div class="rounded-xl border border-neutral-800 p-4 bg-neutral-950">
          <div class="flex flex-col items-center gap-3">
            {#if previewUrl}
              <img src={previewUrl} alt="preview" class="h-24 w-24 rounded-full border border-neutral-700 object-cover" />
            {:else if user?.photoURL}
              <img src={user.photoURL} alt="avatar" class="h-24 w-24 rounded-full border border-neutral-700 object-cover" />
            {:else}
              <div class="h-24 w-24 rounded-full border border-neutral-700 grid place-items-center text-neutral-400">👤</div>
            {/if}

            <label class="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input type="file" accept="image/*" class="hidden" on:change={onFileChange} />
              <span class="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800">Seleccionar imagen</span>
            </label>

            {#if file}
              <button class="w-full h-10 rounded-lg bg-orange-600 hover:bg-orange-500 disabled:opacity-60"
                on:click={uploadAndApply} disabled={uploading}>
                {uploading ? `Subiendo… ${progress}%` : 'Subir y aplicar'}
              </button>
              {#if uploading}
                <div class="w-full h-2 bg-neutral-800 rounded overflow-hidden">
                  <div class="h-full bg-orange-500" style={`width:${progress}%;`}></div>
                </div>
              {/if}
            {/if}

            <button class="w-full h-10 rounded-lg bg-neutral-200/10 hover:bg-neutral-200/20 mt-2" on:click={logout}>Logout</button>
          </div>
        </div>
      </div>

      <div class="sm:col-span-2">
        <div class="rounded-xl border border-neutral-800 p-4 bg-neutral-950 space-y-3">
          <div class="text-sm text-neutral-400">Email</div>
          <div class="text-sm">{user?.email}</div>

          <div class="h-px bg-neutral-800 my-2"></div>

          <div class="text-sm text-neutral-400">Display name</div>
          {#if editingName}
            <div class="flex gap-2">
              <input class="h-10 flex-1 rounded-lg border border-neutral-700 bg-neutral-900 px-3 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                     type="text" bind:value={newName} placeholder="Nombre a mostrar"/>
              <button class="px-3 rounded-lg bg-neutral-200/10 hover:bg-neutral-200/20" on:click={() => (editingName = false)}>Cancelar</button>
              <button class="px-3 rounded-lg bg-orange-600 hover:bg-orange-500" on:click={saveName}>Guardar</button>
            </div>
          {:else}
            <div class="flex items-center gap-2">
              <div class="text-sm">{user?.displayName || profile?.displayName || '—'}</div>
              <button class="text-xs text-neutral-400 hover:text-neutral-200" on:click={() => { newName = user?.displayName || ''; editingName = true }}>
                Editar
              </button>
            </div>
          {/if}

          <div class="h-px bg-neutral-800 my-2"></div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <div class="text-sm text-neutral-400">UID</div>
              <div class="font-mono text-xs break-all">{user?.uid}</div>
            </div>
            <div>
              <div class="text-sm text-neutral-400">Providers</div>
              <ul class="text-sm list-disc pl-5 space-y-1">
                {#each (user?.providerData || []) as p}
                  <li>{p.providerId} — {p.email || p.displayName || '—'}</li>
                {/each}
              </ul>
            </div>
          </div>

          <div class="h-px bg-neutral-800 my-2"></div>

          <div class="text-xs text-neutral-500">
            Última actualización: {profile?.updatedAt ? new Date(profile.updatedAt.seconds * 1000).toLocaleString() : '—'}
          </div>
        </div>
      </div>
    </div>

    <div class="text-center mt-6">
      <a href="#" class="text-sm text-neutral-400 hover:text-neutral-200">← Back to site</a>
    </div>
  </div>
</section>
