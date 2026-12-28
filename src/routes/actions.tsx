import { createSignal } from 'solid-js';
import { createFileRoute } from '@tanstack/solid-router';
import { createServerFn } from '@tanstack/solid-start';
import { getRequestHeader, setResponseHeader } from '@tanstack/solid-start/server';

const getSavedNote = createServerFn({ method: 'GET' }).handler(async () => {
  const cookie = getRequestHeader('cookie') ?? '';
  const match = cookie.match(/(?:^|;\s*)esa_solid_note=([^;]+)/);
  return { note: match ? decodeURIComponent(match[1]) : '' };
});

const saveNote = createServerFn({ method: 'POST' })
  .validator((input: { text: string }) => ({ text: input.text.trim() }))
  .handler(async ({ data }) => {
    setResponseHeader(
      'Set-Cookie',
      `esa_solid_note=${encodeURIComponent(data.text)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`
    );
    return { saved: true, note: data.text };
  });

export const Route = createFileRoute('/actions')({
  loader: async () => await getSavedNote(),
  component: ActionsPage,
});

function ActionsPage() {
  const initial = Route.useLoaderData();
  const [text, setText] = createSignal('');
  const [saved, setSaved] = createSignal(initial().note);

  async function onSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!text().trim()) return;
    const res = await saveNote({ data: { text: text() } });
    setSaved(res.note);
    setText('');
  }

  return (
    <main>
      <h1>Server Functions · createServerFn</h1>
      <form onSubmit={onSubmit} style={{ display: 'flex', gap: '8px', 'margin-bottom': '16px' }}>
        <input
          value={text()}
          onInput={(e) => setText(e.currentTarget.value)}
          placeholder="Write a note..."
          required
        />
        <button type="submit">Save to Cookie</button>
      </form>
      <p>Saved note: {saved() || '(empty)'}</p>
    </main>
  );
}
