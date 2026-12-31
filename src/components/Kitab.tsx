import type { books } from "@/lib/hadith";

export function Kitab({ book, titled = false }: {
  book: (typeof books)[number];
  titled?: boolean;
}) {
  return (
    <div className="kitab" aria-hidden="true">
      {titled && <div className="ribbon" />}
      <div className="binding">
        <img src={book.cover} alt="" width="440" height="420" decoding="async" />
        {titled && (
          <>
            <div className="spine">{book.title}</div>
            <div className="tooling">
              <i /><i /><i /><i />
            </div>
            <div className="imprint">
              <span lang="ar" dir="rtl">{book.arabic}</span>
              <i />
              <b>{book.title}</b>
              <small>{book.author}</small>
            </div>
            <div className="gilding" />
          </>
        )}
      </div>
    </div>
  );
}
