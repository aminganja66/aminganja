import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import FocusAreas from '@/components/focus-areas'
import WhoAmI from '@/components/who-am-i'
import MyWork from '@/components/my-work'
import Experience from '@/components/experience'
import HowIWork from '@/components/how-i-work'
import FeaturedBlog from '@/components/featured-blog'
import Contact from '@/components/contact'
import SiteFooter from '@/components/site-footer'
import { getAllPosts } from '@/lib/blog'

export default function Page() {
  // Picked on the server so the whole blog doesn't ship to the browser with the homepage.
  const latest = getAllPosts()[0]
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <FocusAreas />
        <WhoAmI />
        <Experience />
        <HowIWork />
        <MyWork />
        {latest && <FeaturedBlog post={latest} />}
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
