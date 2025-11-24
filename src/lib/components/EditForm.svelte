<script>
  import { enhance } from '$app/forms';
  export let post;
  export let cancel;
</script>

<form method="POST" use:enhance>
  <input type="hidden" name="id" value={post.id} />
  <input name="title" value={post.title} required />
  <textarea name="body" required>{post.body}</textarea>
  <button type="submit" formaction="?/editar">Guardar</button>
  <button type="button" on:click={cancel}>Cancelar</button>
</form>
