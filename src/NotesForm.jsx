import { useEffect, useState } from 'react';

const NOTES_STORAGE_KEY = 'notes-app-items';

const formatNoteDateTime = (value) => {
  if (!value) {
    return 'Saved earlier';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Saved earlier';
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const NotesForm = () => {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY);

    if (!savedNotes) {
      return [];
    }

    try {
      return JSON.parse(savedNotes);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const formHandler = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDetails = details.trim();

    if (!trimmedTitle || !trimmedDetails) {
      return;
    }

    setNotes((currentNotes) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        details: trimmedDetails,
        createdAt: new Date().toISOString(),
      },
      ...currentNotes,
    ]);

    setTitle('');
    setDetails('');
  };

  const deleteNote = (id) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#1f3b73_0%,_#081120_45%,_#030712_100%)] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:flex-row lg:items-start lg:px-8 lg:py-12">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 lg:w-[42%]">
          <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-20 left-0 h-48 w-48 rounded-full bg-amber-300/15 blur-3xl" />

          <div className="relative">
            <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.25em] text-cyan-100">
              Personal Notes
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-400">Saved notes</p>
                <p className="mt-2 text-3xl font-bold text-cyan-200">{notes.length}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-400">Writing style</p>
                <p className="mt-2 text-xl font-semibold text-amber-100">Short and organized</p>
              </div>
            </div>

            <form onSubmit={formHandler} className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Note title</span>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter Title for your note"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Details</span>
                <textarea
                  className="min-h-36 w-full resize-none rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Write the key points, tasks, or reminders you want to keep handy."
                />
              </label>

              <button className="inline-flex w-full items-center justify-center rounded-2xl bg-linear-to-r from-cyan-300 via-sky-400 to-amber-300 px-5 py-3 text-base font-bold text-slate-950 transition hover:scale-[1.01] hover:shadow-lg hover:shadow-cyan-400/20">
                Add Note
              </button>
            </form>
          </div>
        </section>

        <section className="lg:w-[58%]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Collection</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Your latest notes</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-slate-200 backdrop-blur">
              {notes.length === 0 ? 'No notes yet' : `${notes.length} note${notes.length > 1 ? 's' : ''}`}
            </div>
          </div>

          {notes.length === 0 ? (
            <div className="mt-6 rounded-[2rem] border border-dashed border-white/15 bg-white/6 p-10 text-center backdrop-blur-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-300/10 text-3xl">
                *
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">Start with your first note</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-300">
                Add a title and a few details on the left. New notes will appear here in a tidy,
                card-based layout.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {notes.map((note, index) => (
                <article
                  key={note.id}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-xl shadow-black/20 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-300/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
                      Note {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-300/20 bg-red-400/10 text-lg font-semibold text-red-100 transition hover:scale-105 hover:border-red-200/40 hover:bg-red-400/20"
                      aria-label={`Delete ${note.title}`}
                      title="Delete note"
                    >
                      x
                    </button>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">{note.title}</h3>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-cyan-100/75">
                    {formatNoteDateTime(note.createdAt)}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{note.details}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default NotesForm;
