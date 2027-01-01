import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type BlogPost = {
  title: string;
  excerpt: string;
  image: string;
  href: string;
};

const BLOG_POSTS: BlogPost[] = [
  {
    title: "10 Tips to Find Best Backhoe",
    excerpt:
      "Fantastic shop! Great selection prices service read our news recend from.",
    image: "/thumb.png",
    href: "/#contact",
  },
  {
    title: "We'll Restore Your Old Road",
    excerpt:
      "Fantastic shop! Great selection prices service read our news recend from.",
    image: "/thumb-2.png",
    href: "/#contact",
  },
  {
    title: "Best Practices management",
    excerpt:
      "Fantastic shop! Great selection prices service read our news recend from.",
    image: "/thumb-3.png",
    href: "/#contact",
  },
];

export default function Blogs() {
  return (
    <section
      id="blogs"
      className="scroll-mt-28 w-full overflow-x-clip bg-[#F4F6F9] px-4 py-14 text-[#0B192C] sm:px-6 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#E53922] uppercase shadow-xs">
            <span className="h-px w-4 bg-[#E53922]" />
            RECENT BLOG
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl lg:text-[42px]">
            Read our News &amp; Blogs
          </h2>
        </div>

        {/* Responsive Blog Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {BLOG_POSTS.map((post, idx) => (
            <article
              key={post.title}
              className={`group flex min-w-0 flex-col justify-between bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-5 ${
                idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B192C]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0B192C]">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <Link
                  href={post.href}
                  className="text-xs font-medium text-[#64748B] transition hover:text-[#E53922]"
                >
                  Read More
                </Link>
                <Link
                  href={post.href}
                  aria-label={`Read more about ${post.title}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F6F9] text-[#E53922] transition hover:bg-[#E53922] hover:text-white"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}