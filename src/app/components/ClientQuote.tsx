// src/components/ClientQuote.tsx
type ClientQuoteProps = {
  quote: string;
  author?: string;
  role?: string;
};

export default function ClientQuote({ quote, author, role }: ClientQuoteProps) {
  return (
    <blockquote className="p-6 border-l-4 border-purple-600 bg-gray-50 italic text-lg text-gray-800">
      “{quote}”
      <footer className="mt-2 text-sm text-gray-600">
        {author && <span className="font-semibold">{author}</span>}
        {role && ` — ${role}`}
      </footer>
    </blockquote>
  );
}
