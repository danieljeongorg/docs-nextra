import Link from 'next/link'
import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import { Callout } from 'nextra/components'

function CardGroup({ cols = 2, children }) {
  return <div className={`dj-cards dj-cards-${cols}`}>{children}</div>
}

function Card({ title, href, children }) {
  const inner = (
    <>
      <div className="dj-card-title">{title}</div>
      {children ? <div className="dj-card-body">{children}</div> : null}
    </>
  )
  return href ? (
    <Link href={href} className="dj-card dj-card-link">
      {inner}
    </Link>
  ) : (
    <div className="dj-card">{inner}</div>
  )
}

function Steps({ children }) {
  return <div className="dj-steps">{children}</div>
}

function Step({ title, children }) {
  return (
    <div className="dj-step">
      <div className="dj-step-title">{title}</div>
      <div className="dj-step-body">{children}</div>
    </div>
  )
}

function Accordion({ title, children }) {
  return (
    <details className="dj-accordion">
      <summary>{title}</summary>
      <div className="dj-accordion-body">{children}</div>
    </details>
  )
}

function AccordionGroup({ children }) {
  return <div className="dj-accordion-group">{children}</div>
}

const docsComponents = getDocsMDXComponents()

export const useMDXComponents = components => ({
  ...docsComponents,
  CardGroup,
  Card,
  Steps,
  Step,
  Accordion,
  AccordionGroup,
  Note: ({ children }) => <Callout type="info">{children}</Callout>,
  Tip: ({ children }) => <Callout type="default">{children}</Callout>,
  Warning: ({ children }) => <Callout type="warning">{children}</Callout>,
  ...components,
})
