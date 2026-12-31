import { books } from "@/lib/hadith";

export function Kitab({ book, titled = false }: {
  book: (typeof books)[number];
  titled?: boolean;
}) {
  return (
    <div className="kitab" aria-hidden="true">
      <div className="binding">
        <img src={book.cover} alt="" width="440" height="420" decoding="async" />
        {titled && <span>{book.title}</span>}
      </div>
    </div>
  );
}
