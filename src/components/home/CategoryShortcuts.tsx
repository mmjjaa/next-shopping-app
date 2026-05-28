import Link from "next/link";

interface CategoryShortcutsProps {
  categories: string[];
  activeCategory?: string;
}

export function CategoryShortcuts({
  categories,
  activeCategory,
}: CategoryShortcutsProps) {
  return (
    <section>
      <div className="flex gap-2 flex-wrap">
        <Link
          href="/"
          className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
            !activeCategory
              ? "bg-green-600 text-white border-green-600 shadow-sm"
              : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700"
          }`}
        >
          전체
        </Link>

        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/?category=${encodeURIComponent(cat)}`}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              activeCategory === cat
                ? "bg-green-600 text-white border-green-600 shadow-sm"
                : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>
    </section>
  );
}
