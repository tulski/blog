import { ArticleMetadata } from "app/lib/posts";

export default function ArticleHeader(meta: ArticleMetadata) {
  return (
    <>
      <h1 className="my-0">{meta.title}</h1>
      <p>{[meta.publishedAt].filter(Boolean).join(" | ")}</p>
    </>
  );
}
