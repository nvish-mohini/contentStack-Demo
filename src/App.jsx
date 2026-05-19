import { useEffect, useState } from "react";
import Stack from "./contentstack";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import BlogCard from "./components/BlogCard";
import "./App.css";

function str(val) {
  if (!val) return null;
  if (typeof val === "string") return val;
  if (typeof val === "object") return val.label ?? val.value ?? val.title ?? null;
  return String(val);
}

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line w-40" />
        <div className="skeleton skeleton-line w-80" />
        <div className="skeleton skeleton-line w-60" />
        <div className="skeleton skeleton-line w-80" />
      </div>
    </div>
  );
}

function App() {
  const [headerData, setHeaderData] = useState(null);
  const [homeData, setHomeData] = useState(null);
  const [blogs, setBlogs]       = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([fetchHeader(), fetchHomepage(), fetchBlogs()]).finally(() => setLoading(false));
  }, []);

  async function fetchHeader() {
    try {
      const result = await Stack.ContentType("header").Query().toJSON().find();
      setHeaderData(result[0][0]);
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchHomepage() {
    try {
      const result = await Stack.ContentType("homepage").Query().toJSON().find();
      setHomeData(result[0][0]);
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchBlogs() {
    try {
      const result = await Stack.ContentType("blog").Query().toJSON().find();
      setBlogs(result[0]);
    } catch (e) {
      console.error(e);
    }
  }

  // Blog section heading fields from homepage content type
  const sectionLabel  = str(homeData?.blog_section_label  ?? homeData?.blogs_label);
  const sectionTitle  = str(homeData?.blog_section_title  ?? homeData?.blogs_heading);
  const sectionDesc   = str(homeData?.blog_section_description ?? homeData?.blogs_description);

  return (
    <>
      <Navbar data={headerData} />

      <Hero data={homeData} />

      {(sectionLabel || sectionTitle || sectionDesc || loading || blogs.length > 0) && (
        <section className="blogs">
          {(sectionLabel || sectionTitle || sectionDesc) && (
            <div className="section-header">
              {sectionLabel && <span className="section-label">{sectionLabel}</span>}
              {sectionTitle && <h2>{sectionTitle}</h2>}
              {sectionDesc  && <p>{sectionDesc}</p>}
            </div>
          )}

          <div className="grid">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
              : blogs.length > 0
                ? blogs.map((blog, i) => <BlogCard key={blog.uid} blog={blog} index={i} />)
                : (
                  <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "80px 20px", color: "var(--text-muted)" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>◈</div>
                    <p style={{ fontSize: 16 }}>No blog entries found in Contentstack.</p>
                  </div>
                )
            }
          </div>
        </section>
      )}

      <Footer data={homeData} />
    </>
  );
}

export default App;
