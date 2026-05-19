const TAG_COLORS = ["tag-purple", "tag-blue", "tag-cyan", "tag-pink"];
const EMOJIS     = ["✦", "◈", "⬡", "◉", "⬟", "◆"];

// Contentstack Select/Taxonomy fields return {value, label, _metadata} — unwrap to string
function str(val) {
  if (!val) return null;
  if (typeof val === "string") return val;
  if (typeof val === "object") return val.label ?? val.value ?? val.title ?? null;
  return String(val);
}

function getInitials(s = "") {
  return String(s).split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() || "CS";
}

function BlogCard({ blog, index = 0 }) {
  const tagColor = TAG_COLORS[index % TAG_COLORS.length];
  const emoji    = EMOJIS[index % EMOJIS.length];

  const title    = str(blog.title);
  const excerpt  = str(blog.excerpt ?? blog.description ?? blog.summary ?? blog.body_excerpt);
  const image    = blog.featured_image?.url ?? blog.cover_image?.url ?? blog.image?.url;
  const category = str(blog.category ?? blog.tags?.[0] ?? blog.content_type);
  const author   = str(blog.author ?? blog.author_name ?? blog.written_by);
  const dateStr  = str(blog.date ?? blog.published_at ?? blog.created_at ?? blog._metadata?.created_at);
  const readTime = str(blog.read_time ?? blog.reading_time);
  const slug     = str(blog.url ?? blog.slug ?? blog.uid);

  const formattedDate = dateStr
    ? new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : null;

  const initials = getInitials(author ?? title);

  return (
    <article className="card">
      {image
        ? <img className="card-image" src={image} alt={title} loading="lazy" />
        : <div className="card-image-placeholder">{emoji}</div>
      }

      <div className="card-body">
        <div className="card-meta">
          {category && <span className={`card-tag ${tagColor}`}>{category}</span>}
          {readTime  && <span className="card-read-time">⏱ {readTime}</span>}
        </div>

        {title   && <h3>{title}</h3>}
        {excerpt && <p>{excerpt}</p>}
      </div>

      <div className="card-footer">
        <div className="card-author">
          <div className="card-avatar">{initials}</div>
          <div>
            {author        && <div className="card-author-name">{author}</div>}
            {formattedDate && <div className="card-date">{formattedDate}</div>}
          </div>
        </div>
        <a href={`/blog/${slug}`} className="card-link">Read <span>→</span></a>
      </div>
    </article>
  );
}

export default BlogCard;
