import BlogList from "@/components/blog/BlogList";
import Navbar from "@/components/layout/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Latest Blogs</h1>
        <p className="text-muted-foreground mb-8">Discover amazing stories from our community</p>
        <BlogList />
      </main>
    </div>
  );
};

export default Home;
