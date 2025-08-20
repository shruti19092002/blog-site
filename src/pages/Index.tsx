import { Header } from "@/components/Header";
import { ArticleCard } from "@/components/ArticleCard";
import { RecentPosts } from "@/components/RecentPosts";
import { Footer } from "@/components/Footer";
import { articles } from "@/data/articles";

const Index = () => {
  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);
  const recentPosts = articles.slice(0, 6).map(article => ({
    title: article.title,
    date: article.date,
    image: article.image,
    slug: article.slug
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Article */}
            {featuredArticle && (
              <ArticleCard
                title={featuredArticle.title}
                excerpt={featuredArticle.excerpt}
                date={featuredArticle.date}
                image={featuredArticle.image}
                slug={featuredArticle.slug}
                featured={true}
              />
            )}
            
            {/* Regular Articles */}
            <div className="space-y-6">
              {regularArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  date={article.date}
                  image={article.image}
                  slug={article.slug}
                />
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <RecentPosts posts={recentPosts} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;