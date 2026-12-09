import { useEffect, useMemo, useState } from 'react';
import { Save, RotateCcw, Download, Upload, Plus, Trash2, Copy, Check, ExternalLink, AlertTriangle } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { defaultContent } from '../data/defaultContent';

function downloadText(filename: string, text: string, type = 'application/json') {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Admin() {
  const { content, setContent, resetContent, exportContent, importContent, isCustomized } = useContent();
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setJsonText(JSON.stringify(content, null, 2));
  }, [content]);

  const stats = useMemo(() => ([
    { label: 'Social links', value: content.socials.length },
    { label: 'Releases', value: content.albums.length },
    { label: 'Tracks', value: content.tracks.length },
    { label: 'Videos', value: content.videos.length },
    { label: 'Photos', value: content.photos.length },
    { label: 'Updates', value: content.latestUpdates.length },
  ]), [content]);

  const onSave = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed?.profile?.artistName) throw new Error('Missing profile.artistName');
      setContent(parsed);
      setStatus({ kind: 'ok', msg: 'Saved. The website updated with your changes (saved in this browser).' });
    } catch (e: any) {
      setStatus({ kind: 'err', msg: `Could not save: ${e?.message || 'Invalid JSON'}` });
    }
  };

  const onReset = () => {
    if (!window.confirm('Reset all content back to the default Tucci Wrld website content?')) return;
    resetContent();
    setStatus({ kind: 'ok', msg: 'Reset to default content.' });
  };

  const onImport = async (file?: File | null) => {
    if (!file) return;
    try {
      await importContent(file);
      setStatus({ kind: 'ok', msg: `Imported ${file.name}.` });
    } catch (e: any) {
      setStatus({ kind: 'err', msg: `Import failed: ${e?.message || 'Invalid file'}` });
    }
  };

  const onDownloadJson = () => {
    downloadText('content.json', jsonText, 'application/json');
    setStatus({ kind: 'ok', msg: 'Downloaded content.json. Upload it to public/data/content.json to make it the default for everyone.' });
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setStatus({ kind: 'err', msg: 'Copy failed (browser blocked clipboard).' });
    }
  };

  const addItem = (key: 'latestUpdates' | 'videos' | 'photos' | 'tracks' | 'albums') => {
    try {
      const parsed = JSON.parse(jsonText);
      const id = `${key.slice(0, 1)}${Date.now()}`;
      const templates: Record<string, any> = {
        latestUpdates: { id, title: 'New update', summary: 'Write what happened...', date: new Date().toISOString().slice(0, 10), platform: 'NFR Troup ©', tag: 'NEWS', imageUrl: './media/yt_avatar.jpg', linkUrl: 'https://www.youtube.com/@TucciWrld', linkLabel: 'Open' },
        videos: { id, title: 'New video', platform: 'youtube', youtubeId: 'VIDEO_ID_HERE', url: 'https://www.youtube.com/watch?v=VIDEO_ID_HERE', thumbnailUrl: './media/yt_avatar.jpg', publishedAt: new Date().getFullYear().toString(), category: 'Official Video', description: 'Description...' },
        photos: { id, title: 'New photo', caption: 'Caption...', url: './media/spotify_avatar.jpg', category: 'Portraits', date: new Date().toISOString().slice(0, 10), credit: 'NFR Troup ©' },
        tracks: { id, title: 'New track', album: 'Single', year: new Date().getFullYear().toString(), genre: 'Hip-Hop', producer: 'NFR Troup Fire', coverUrl: './media/am_newgen.webp', audiomackUrl: 'https://audiomack.com/tucci-wrld', spotifyUrl: 'https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn' },
        albums: { id, title: 'New release', type: 'Single', releaseDate: new Date().getFullYear().toString(), coverUrl: './media/am_newgen.webp', label: 'NFR Troup ©', description: 'Describe the release...', tracks: ['Track 1'], audiomackUrl: 'https://audiomack.com/tucci-wrld', spotifyUrl: 'https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn' },
      };
      parsed[key] = [templates[key], ...(parsed[key] || [])];
      setJsonText(JSON.stringify(parsed, null, 2));
      setStatus({ kind: 'ok', msg: `Added a new ${key.slice(0, -1)} template. Edit it, then click Save Changes.` });
    } catch (e: any) {
      setStatus({ kind: 'err', msg: `Fix the JSON first: ${e?.message || 'Invalid JSON'}` });
    }
  };

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-amber-400/70" /> Admin / Edit
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
            Edit the <span className="animate-gradient-text">Website</span>
          </h1>
          <p className="mt-5 text-white/65 text-lg leading-relaxed">
            This page lets you edit the whole site content (bio, links, music, videos, photos, news, team). 
            Changes save in your browser. To make changes permanent for everyone after publishing, download the JSON and replace <span className="text-white font-mono-tech text-sm">public/data/content.json</span>.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="glass glass-strong rounded-xl p-4">
              <p className="font-display text-2xl font-800 text-white">{s.value}</p>
              <p className="text-xs text-white/50 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <div className="glass glass-strong rounded-2xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-4 border-b border-white/10">
                <div>
                  <p className="font-semibold text-white">Site Content (JSON)</p>
                  <p className="text-xs text-white/45 mt-0.5">Edit anything, then click Save Changes.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={copyJson} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-white/80 hover:bg-white/10">
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button onClick={onDownloadJson} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-white/80 hover:bg-white/10">
                    <Download size={14} /> Download JSON
                  </button>
                </div>
              </div>

              {status && (
                <div className={`mx-4 sm:mx-5 mt-4 rounded-xl border px-4 py-3 text-sm ${status.kind === 'ok' ? 'border-green-400/25 bg-green-400/10 text-green-100' : 'border-red-400/25 bg-red-400/10 text-red-100'}`}>
                  {status.msg}
                </div>
              )}

              <div className="p-4 sm:p-5">
                <textarea
                  value={jsonText}
                  onChange={(e) => setJsonText(e.target.value)}
                  spellCheck={false}
                  className="w-full min-h-[560px] rounded-xl border border-white/10 bg-[#050608] px-4 py-4 font-mono-tech text-[12px] leading-relaxed text-white/85 outline-none focus:border-amber-400/40 resize-y"
                />
                <div className="mt-4 flex flex-wrap gap-3">
                  <button onClick={onSave} className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-800 tracking-[0.08em] uppercase text-black hover:bg-amber-300 transition-all">
                    <Save size={16} /> Save Changes
                  </button>
                  <button onClick={onReset} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold tracking-[0.08em] uppercase text-white hover:bg-white/10 transition-all">
                    <RotateCcw size={16} /> Reset to Default
                  </button>
                  <label className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-6 py-3 text-sm font-bold tracking-[0.08em] uppercase text-cyan-100 hover:bg-cyan-400/15 transition-all cursor-pointer">
                    <Upload size={16} /> Import JSON
                    <input type="file" accept="application/json,.json" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} />
                  </label>
                </div>
                <p className="mt-3 text-xs text-white/40">
                  {isCustomized ? 'Custom edits are active in this browser.' : 'You are viewing the default content.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="glass glass-strong rounded-2xl p-5">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/80 uppercase mb-3">Quick Add</p>
              <p className="text-sm text-white/60 mb-4">Add a template item, then edit it in the JSON and save.</p>
              <div className="grid grid-cols-1 gap-2">
                {([
                  ['latestUpdates', 'News / Update'],
                  ['videos', 'Video'],
                  ['photos', 'Photo'],
                  ['tracks', 'Track'],
                  ['albums', 'Release / Album'],
                ] as const).map(([key, label]) => (
                  <button key={key} onClick={() => addItem(key)} className="inline-flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/80 hover:bg-white/[0.06] hover:border-white/20 transition-all">
                    <span className="inline-flex items-center gap-2"><Plus size={14} className="text-amber-400" /> Add {label}</span>
                    <span className="text-white/25">+</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass glass-strong rounded-2xl p-5">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-cyan-300/80 uppercase mb-3">How to make edits permanent</p>
              <ol className="space-y-3 text-sm text-white/65 leading-relaxed list-decimal pl-5">
                <li>Edit content here and click <span className="text-white">Save Changes</span> to preview.</li>
                <li>Click <span className="text-white">Download JSON</span>.</li>
                <li>Replace the file <span className="text-white font-mono-tech text-[11px]">public/data/content.json</span> in your project with the downloaded one.</li>
                <li>Rebuild/redeploy the site. Everyone will see the new content.</li>
              </ol>
              <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs text-amber-100/80 flex gap-2">
                <AlertTriangle size={14} className="mt-0.5 flex-shrink-0 text-amber-300" />
                <span>Browser-only saves are local to this device/browser. The JSON file is what makes it permanent on the web.</span>
              </div>
            </div>

            <div className="glass glass-strong rounded-2xl p-5">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-cyan-300/80 uppercase mb-3">Quick tips</p>
              <ul className="space-y-2 text-sm text-white/65">
                <li>• Change WhatsApp link in <span className="text-white/85">socials</span> (id: wa).</li>
                <li>• Add new YouTube videos by YouTube ID in <span className="text-white/85">videos</span>.</li>
                <li>• Put new images in <span className="text-white/85">public/media/</span> and use <span className="text-white/85">./media/filename.jpg</span>.</li>
                <li>• Update "latestUpdates" for new drops/news.</li>
              </ul>
              <button
                onClick={() => { setJsonText(JSON.stringify(defaultContent, null, 2)); setStatus({ kind: 'ok', msg: 'Default content loaded into the editor (not saved yet). Click Save Changes to apply.' }); }}
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white/55 hover:text-white"
              >
                <Trash2 size={13} /> Load default into editor
              </button>
              <a href="#/" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
                View website <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
