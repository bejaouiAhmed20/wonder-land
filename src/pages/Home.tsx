import Hero from '../sections/Hero'
import About from '../sections/About'
import FeaturedMenu from '../sections/FeaturedMenu'
import Ambiance from '../sections/Ambiance'
import Gallery from '../sections/Gallery'
import HoursLocation from '../sections/HoursLocation'
import { usePageSeo } from '../hooks/usePageSeo'
import { SEO } from '../constants/constants'

export default function Home() {
  usePageSeo(SEO.home.title, SEO.home.description)

  return (
    <>
      <Hero />
      <About />
      <FeaturedMenu />
      <Ambiance />
      <Gallery />
      <HoursLocation />
    </>
  )
}
