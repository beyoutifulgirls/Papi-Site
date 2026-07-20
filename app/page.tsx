import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { MissionSection } from '@/components/mission-section'
import { ActivitiesSection } from '@/components/activities-section'
import { CommunitySection } from '@/components/community-section'
import { JoinSection } from '@/components/join-section'
import { FaqSection } from '@/components/faq-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <MissionSection />
        <ActivitiesSection />
        <CommunitySection />
        <JoinSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  )
}
