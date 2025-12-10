import Modal from "./components/about/Modal"
import AboutSection from "./components/about/AboutSection"
import ClientsSection from "./components/about/ClientsSection"
import ServicesSection from "./components/about/ServicesSection"
import TestimonialsSection from "./components/about/TestimonialsSection"

import {SERVICES, SOFT_SKILLS, TECH_EXPERIENCE} from "./components/about/data"

export default async function Page({searchParams} : {searchParams: Promise<any>}) {
  const queryParams = await searchParams
  const currentTestimonyIndex = queryParams?.skill
  return (
    <article className="about active">
      <Modal currentTestimonyIndex={currentTestimonyIndex} />
      <header>
        <h2 className="h2 article-title">About me</h2>
      </header>

      <AboutSection />
      <ServicesSection services={SERVICES} />
      <TestimonialsSection testimonials={SOFT_SKILLS} />
      <ClientsSection clients={TECH_EXPERIENCE} />
    </article>
  )
}
