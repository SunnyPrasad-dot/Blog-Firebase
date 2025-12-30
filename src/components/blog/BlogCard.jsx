const BlogCard = ({ blog }) => {
  return (
    <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden hover:shadow-xl transition-shadow">
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <h2 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
          {blog.title}
        </h2>
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {blog.content || blog.description}
        </p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-primary font-medium">
            {blog.author || "Anonymous"}
          </span>
          {blog.createdAt && (
            <span className="text-muted-foreground">
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
