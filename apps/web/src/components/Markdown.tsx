import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Tailwind-styled Markdown renderer. The project doesn't use the typography
 * plugin, so element styles are mapped explicitly here. react-markdown escapes
 * raw HTML by default, so user-authored content is safe to render.
 */
const components: Components = {
  h1: ({ node: _n, ...p }) => (
    <h3 className="mt-4 mb-2 text-lg font-semibold text-ink" {...p} />
  ),
  h2: ({ node: _n, ...p }) => (
    <h3 className="mt-4 mb-2 text-base font-semibold text-ink" {...p} />
  ),
  h3: ({ node: _n, ...p }) => (
    <h4 className="mt-3 mb-1 font-semibold text-ink" {...p} />
  ),
  p: ({ node: _n, ...p }) => <p className="mb-3 leading-relaxed" {...p} />,
  ul: ({ node: _n, ...p }) => (
    <ul className="mb-3 list-disc space-y-1 pl-5" {...p} />
  ),
  ol: ({ node: _n, ...p }) => (
    <ol className="mb-3 list-decimal space-y-1 pl-5" {...p} />
  ),
  a: ({ node: _n, ...p }) => (
    <a
      className="text-brand-blue underline hover:text-brand-blue-light"
      target="_blank"
      rel="noreferrer"
      {...p}
    />
  ),
  strong: ({ node: _n, ...p }) => (
    <strong className="font-semibold text-ink" {...p} />
  ),
  code: ({ node: _n, ...p }) => (
    <code
      className="rounded-xs bg-surface-muted px-1 py-0.5 font-mono text-[0.85em] text-ink"
      {...p}
    />
  ),
  blockquote: ({ node: _n, ...p }) => (
    <blockquote
      className="mb-3 border-l-4 border-line pl-4 italic text-ink-muted"
      {...p}
    />
  ),
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="max-w-2xl text-sm text-ink-muted">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
