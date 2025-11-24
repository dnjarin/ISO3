<script>
  import { enhance } from '$app/forms';
  import PostForm from '$lib/components/PostForm.svelte';
  import EditForm from '$lib/components/EditForm.svelte';

  export let data;
  let editingId = null;
</script>

<h1>CRUD con SvelteKit y JSONPlaceholder</h1>

<!-- Crear publicación -->
<PostForm />

<!-- Listado de publicaciones -->
{#each data.posts as post}
  <article>
    <h3>{post.id}: {post.title}</h3>
    <p>{post.body}</p>

    {#if editingId === post.id}
      <EditForm {post} on:cancel={() => editingId = null} />
    {:else}
      <form method="POST" use:enhance>
        <input type="hidden" name="id" value={post.id} />
        <button type="submit" formaction="?/eliminar">Eliminar</button>
        <button type="button" on:click={() => editingId = post.id}>Editar</button>
      </form>
    {/if}
  </article>
{/each}
