import { motion } from 'framer-motion'
import { Award, Heart, Sparkles, Users } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import { LinkButton } from '../components/ui/Button'

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <section className="section pb-10">
        <SectionHeader
          eyebrow="Our story"
          title="It started with"
          scriptTitle="one foam cannon."
          description="Three friends, one Costco run, one rented backyard in 2022. The party got out of hand. People kept asking when we'd do it again. So we kept saying yes."
        />
      </section>

      <section className="section pt-0">
        <div className="container-tight grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
              alt="Founders running an early foam party"
              className="rounded-3xl aspect-[4/5] object-cover w-full"
            />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-3xl glass-rose flex items-center justify-center">
              <p className="font-serif text-center">
                <span className="block text-4xl text-cream">200+</span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-cream/60 mt-1">
                  events run
                </span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-cream leading-tight">
              We don't rent equipment. We <span style={{ fontFamily: 'var(--font-display)' }} className="text-gradient-rose italic">run</span> nights.
            </h2>
            <p className="mt-5 text-cream/70 leading-relaxed">
              Most rental companies drop off gear and hope you figure it out. We
              don't. We staff every event. We dial in lighting and music. We
              design the moodboard before the truck leaves the warehouse. We
              treat each booking like our own celebration — because the only
              metric that matters to us is whether your guests are still talking
              about your night a week later.
            </p>
            <p className="mt-5 text-cream/70 leading-relaxed">
              Based in Fort Wayne. Serving the entire 60-mile radius. Built by
              women, run by hustlers, fueled by espresso and ABBA.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: <Users className="h-5 w-5" />, label: '200+ events run' },
                { icon: <Award className="h-5 w-5" />, label: '4.9★ Google rating' },
                { icon: <Heart className="h-5 w-5" />, label: 'Woman-owned' },
                { icon: <Sparkles className="h-5 w-5" />, label: 'Full insurance + permits' },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-3 p-3 rounded-2xl border border-white/10"
                >
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-blush-500/30 to-gold-500/20 text-blush-200">
                    {c.icon}
                  </span>
                  <span className="text-sm text-cream/80">{c.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <LinkButton to="/contact" size="lg">Get in touch</LinkButton>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <SectionHeader
          eyebrow="Our values"
          title="What we"
          scriptTitle="stand on."
        />
        <div className="container-wide mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Show up early',
              body: 'Two hours minimum before guest arrival. Our trucks roll in while the host is still curling their hair.',
            },
            {
              title: 'Leave it cleaner',
              body: 'We pick up every spent foam suit, every popped balloon, every empty syrup bottle. Always.',
            },
            {
              title: 'Make the host the star',
              body: 'Our attendants stay invisible until they\'re needed. The party is yours — we are the production crew.',
            },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-8 rounded-3xl border border-white/10 bg-onyx/40"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-gold-400">{`0${i + 1}`}</p>
              <h3 className="mt-3 font-serif text-2xl text-cream">{v.title}</h3>
              <p className="mt-3 text-cream/70 leading-relaxed">{v.body}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
