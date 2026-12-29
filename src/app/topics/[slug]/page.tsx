import Link from "next/link";
import { notFound } from "next/navigation";
import { demoComments, demoTopics } from "@/data/demo-content";
import { demoTopicRepository } from "@/features/topics/topic-repository";
import { CategoryLabel } from "@/components/molecules/category-label/category-label";
import styles from "./topic.module.css";
import { SiteHeader } from "@/components/organisms/site-header/site-header";

// The page resolves a URL parameter before rendering; a blocking route avoids
// pretending that an instant shell can be generated for unknown topic slugs.
export const instant = false;

export function generateStaticParams() {
  return demoTopics.map((topic) => ({ slug: topic.slug }));
}

type TopicPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await demoTopicRepository.findBySlug(slug);
  if (!topic) notFound();

  const comments = demoComments.filter((comment) => comment.topicId === topic.id);

  return (
    <>
    <SiteHeader />
    <main className={styles.page}>
      <Link className={styles.backLink} href="/">← Retour aux sujets</Link>
      <article>
        <CategoryLabel color={topic.category.color} name={topic.category.name} />
        <h1>{topic.title}</h1>
        <p className={styles.meta}>Publié par {topic.author.displayName}</p>
        <p>{topic.body}</p>
        <p className={styles.publicNotice}>Lecture publique : aucun compte n’est nécessaire pour consulter cet article et ses commentaires.</p>
      </article>
      <section aria-labelledby="comments-heading" className={styles.comments}>
        <h2 id="comments-heading">Commentaires</h2>
        {comments.length === 0 ? (
          <p>Aucun commentaire pour le moment.</p>
        ) : (
          <ol className={styles.commentList}>
            {comments.map((comment) => (
              <li className={styles.comment} key={comment.id}>
                <div className={styles.commentMeta}>
                  <strong>{comment.author.displayName}</strong>
                  <time dateTime={comment.publishedAt}>
                    {new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(comment.publishedAt))}
                  </time>
                </div>
                <p>{comment.body}</p>
              </li>
            ))}
          </ol>
        )}
        <p className={styles.loginPrompt}>Vous souhaitez participer à la discussion ? <Link href="/login">Connectez-vous</Link>.</p>
        <Link className={styles.backLinkBottom} href="/">← Revenir à la liste des articles</Link>
      </section>
    </main>
    </>
  );
}
