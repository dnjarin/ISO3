<script>
  import { enhance } from '$app/forms';
</script>

<form method="POST" use:enhance>
  <input name="title" placeholder="Título" required />
  <textarea name="body" placeholder="Contenido" required></textarea>
  <button type="submit" formaction="?/crear">Crear</button>
</form>
