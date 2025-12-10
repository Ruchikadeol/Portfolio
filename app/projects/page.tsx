import {Suspense} from "react"
import FilterList from "./FilterList";
import FilterSelectBox from "./FilterSelectBox";
import ProjectList from "./ProjectList";

import { CATEGORIES } from "./projectsData";

export default async function Projects({ searchParams }: { searchParams: Promise<any> }) {
  const queryParams = await searchParams 

  return (
    <article className="portfolio active" data-page="portfolio">
      <header>
        <h2 className="h2 article-title">Projects</h2>
      </header>

      <section className="projects">
        <Suspense fallback={<div>Loading...</div>}>
          <FilterList categories={CATEGORIES} queryParams={queryParams} />
        </Suspense> 
        
        <FilterSelectBox categories={CATEGORIES} />

        <Suspense fallback={<div>Loading...</div>}>
          <ProjectList queryParams={queryParams}/>
        </Suspense>
      </section>
    </article>
  );
}
