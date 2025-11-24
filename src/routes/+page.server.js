import { fail } from '@sveltejs/kit';

export async function load() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();
  return { posts };
}

export const actions = {
  crear: async ({ request }) => {
    const formData = await request.formData();
    const title = formData.get('title');
    const body = formData.get('body');

    if (!title || !body) {
      return fail(400, { message: 'Título y cuerpo requeridos' });
    }

    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body, userId: 1 })
    });

    const newPost = await res.json();
    return { success: true, post: newPost };
  },

  editar: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get('id');
    const title = formData.get('title');
    const body = formData.get('body');

    if (!title || !body) {
      return fail(400, { message: 'Título y cuerpo requeridos' });
    }

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, title, body, userId: 1 })
    });

    const updatedPost = await res.json();
    return { success: true, post: updatedPost };
  },

  eliminar: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get('id');

    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'DELETE'
    });

    return { success: true, id };
  }
};
