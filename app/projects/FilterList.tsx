import Link from "next/link";

interface FilterListProps { 
  categories: Array<any>, 
  queryParams: {
    category ?: string
  } 
}

export default async function FilterList({ categories, queryParams }: FilterListProps) {
  const queryCategory = queryParams?.category || "all";

  return (
    <ul className="filter-list">
      {categories.map(({ label, link }, index) => {
        const isActive = queryCategory === label.toLowerCase();
        
        return (
          <li className="filter-item" key={index}>
            <Link href={link} className={isActive ? "active" : ""}>
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
