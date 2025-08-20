import { useParams, Navigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { RecentPosts } from "@/components/RecentPosts";
import { articles } from "@/data/articles";

const Article = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const article = articles.find(a => a.slug === slug);
  const recentPosts = articles.slice(0, 6).map(article => ({
    title: article.title,
    date: article.date,
    image: article.image,
    slug: article.slug
  }));
  
  if (!article) {
    return <Navigate to="/" replace />;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article Content */}
          <article className="lg:col-span-2">
            <div className="news-card p-8 fade-in">
              <header className="mb-6">
                <h1 className="text-headline mb-4 text-text-primary">
                  {article.title}
                </h1>
                <p className="text-article-meta">
                  Published on {formatDate(article.date)}
                </p>
              </header>
              
              <div className="mb-8">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-64 md:h-80 object-cover rounded-lg"
                />
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-article-excerpt text-lg mb-6 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <div className="text-foreground leading-relaxed space-y-4">
                  {article.content.split('\n').map((paragraph, index) => (
                    <p key={index} className="text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </article>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <RecentPosts posts={recentPosts} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Article;