import type { Category, Topic } from "@/domain/blog";
import { CategoryNavigation } from "@/components/organisms/category-navigation/category-navigation";
import { TopicList } from "@/components/organisms/topic-list/topic-list";
import styles from "./blog-index-template.module.css";
import { SiteHeader } from "@/components/organisms/site-header/site-header";

type BlogIndexTemplateProps = {
  categories: Category[];
  topics: Topic[];
};

export async function BlogIndexTemplate({ categories, topics }: BlogIndexTemplateProps) {
  return (
    <div className={styles.page}>
      <SiteHeader />
      <header className={styles.hero}>
        <a href="#contenu" className={styles.skipLink}>Aller au contenu</a>
        <div className={styles.heroCopy}><span className={styles.eyebrow}>LA COMMUNAUTÉ ESTM</span>
          <h1>Les idées prennent vie <span>ici.</span></h1>
          <p>Actualités, innovations, projets étudiants et échanges : découvrez ce qui fait vibrer notre campus.</p>
          <a className={styles.cta} href="#contenu">Explorer les publications <span aria-hidden="true">↗</span></a></div>
      </header>
      <main className={styles.main}>
        <CategoryNavigation categories={categories} />
        <TopicList id="contenu" tabIndex={-1} topics={topics} />
      </main>
    </div>
  );
}
