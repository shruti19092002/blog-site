import { Header } from "@/components/Header";
import { RecentPosts } from "@/components/RecentPosts";
import { Footer } from "@/components/Footer";
import { articles } from "@/data/articles";

const AboutUs = () => {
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
            <article className="bg-card rounded-lg shadow-sm border border-border p-8">
              <h1 className="text-3xl font-bold text-foreground mb-6">About Us</h1>
              
              <div className="prose prose-gray max-w-none">
                <p className="text-text-secondary mb-6 leading-relaxed">
                  Welcome to Diamonds, your one-stop destination for free Fire Diamonds redeem codes. 
                  We understand the passion and dedication gamers have for Free Fire, and we're here to 
                  support your journey by providing you with the means to enhance your gaming experience 
                  without breaking the bank.
                </p>

                <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">Our Mission</h2>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  At Diamonds, our mission is simple: to empower Free Fire players by giving them access 
                  to free Diamonds redeem codes. We believe that every gamer should have the opportunity 
                  to level up their game, unlock new skins, and enjoy the thrilling aspects of Free Fire 
                  without the burden of costly in-game purchases.
                </p>

                <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">What Sets Us Apart</h2>
                
                <ol className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <span className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5 flex-shrink-0">1</span>
                    <div>
                      <strong className="text-foreground">Free Redeem Codes:</strong>
                      <span className="text-text-secondary ml-1">
                        We're committed to providing you with legitimate, working, and up-to-date Free Fire 
                        Diamonds redeem codes. Our team works tirelessly to source and verify these codes so 
                        you can trust that they will work when you need them.
                      </span>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <span className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5 flex-shrink-0">2</span>
                    <div>
                      <strong className="text-foreground">User-Friendly Interface:</strong>
                      <span className="text-text-secondary ml-1">
                        We've designed our website with you in mind. Our user-friendly interface makes it 
                        easy to navigate, search for codes, and redeem them quickly, ensuring you spend less 
                        time on the website and more time in the game.
                      </span>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <span className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5 flex-shrink-0">3</span>
                    <div>
                      <strong className="text-foreground">Regular Updates:</strong>
                      <span className="text-text-secondary ml-1">
                        The world of Free Fire is constantly evolving, and so are the redeem codes. We stay 
                        on top of the latest developments to ensure that you have access to the most recent 
                        codes and in-game rewards.
                      </span>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <span className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5 flex-shrink-0">4</span>
                    <div>
                      <strong className="text-foreground">Community Engagement:</strong>
                      <span className="text-text-secondary ml-1">
                        We value the Free Fire community and encourage engagement. Connect with us through 
                        our social media channels and forums to share your experiences, tips, and suggestions. 
                        We're here to listen and improve our services based on your feedback.
                      </span>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <span className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5 flex-shrink-0">5</span>
                    <div>
                      <strong className="text-foreground">Security and Privacy:</strong>
                      <span className="text-text-secondary ml-1">
                        Your online safety is important to us. Rest assured that your personal information 
                        is kept secure, and we prioritize your privacy.
                      </span>
                    </div>
                  </li>
                </ol>

                <h2 className="text-2xl font-semibold text-foreground mb-4 mt-8">Join Us on Your Free Fire Adventure</h2>
                <p className="text-text-secondary leading-relaxed">
                  Whether you're a seasoned Free Fire pro or just starting your journey, Diamonds is here 
                  to make your gaming experience more enjoyable and affordable. Join our community of 
                  passionate gamers and unlock the full potential of Free Fire with our free Diamonds 
                  redeem codes.
                </p>
              </div>
            </article>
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

export default AboutUs;