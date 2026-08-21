import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import { Instrument_Serif, Outfit } from 'next/font/google'
import 'nextra-theme-docs/style.css'
import './globals.css'

const heading = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-heading',
})
const body = Outfit({ subsets: ['latin'], variable: '--font-body' })

export const metadata = {
  title: {
    default: 'Daniel Jeong LLC | Documentation',
    template: '%s | Daniel Jeong LLC',
  },
  description:
    'Done-for-you Discord community management, server buildout, moderation, and custom bots. 155+ companies served, 1.7M+ members managed.',
}

const navbar = (
  <Navbar
    logo={
      <span className="brand-logo">
        Daniel <em>Jeong</em> LLC
      </span>
    }
  >
    <a
      className="dj-cta"
      href="https://danieljeongllc.com/booking-page-official-8185"
    >
      Book a Free Call
    </a>
  </Navbar>
)

const footer = (
  <Footer>
    © {new Date().getFullYear()} Daniel Jeong LLC ·{' '}
    <a href="https://danieljeong.org">danieljeong.org</a> ·{' '}
    <a href="https://danieljeongllc.com/booking-page-official-8185">
      Book a Free Call
    </a>
  </Footer>
)

export default async function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${heading.variable} ${body.variable}`}
    >
      <Head
        color={{
          hue: { light: 153, dark: 153 },
          saturation: { light: 80, dark: 60 },
          lightness: { light: 28, dark: 55 },
        }}
      />
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/danieljeongorg/docs-nextra/tree/main"
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
