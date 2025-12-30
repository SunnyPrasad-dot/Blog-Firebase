import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { blogDb } from "@/config/firebase";
import BlogCard from "./BlogCard";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const blogsRef = ref(blogDb, "blogs");
    
    const unsubscribe = onValue(blogsRef, (snapshot) => {
      if (snapshot.exists()) {
        const blogsData = snapshot.val();
        const blogsArray = Object.entries(blogsData).map(([id, data]) => ({
          id,
          ...data,
        }));
        // Sort by createdAt (newest first)
        blogsArray.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setBlogs(blogsArray);
      } else {
        setBlogs([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="text-center py-20">
        <h3 className="text-xl text-muted-foreground">No blogs yet</h3>
        <p className="text-muted-foreground mt-2">Be the first to create one!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default BlogList;
