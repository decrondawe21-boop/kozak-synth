import type { ReactNode } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Heading, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"
import StructuredData from "@/components/structured-data"
import { formatEur, synthCommonTermsId, synthFaq, synthLicences, synthProcess, synthProhibitedUses } from "@/lib/synth-content"
import { createBreadcrumbJsonLd, createSeoMetadata, siteConfig } from "@/lib/site"

type PageRecord = { title: string; kicker: string; intro: string; content: ReactNode }

const pages: Record<string, PageRecord> = {
  licensing: {
    title: "RIGHTS, MADE LEGIBLE.", kicker: "LICENSING / WORKING TERMS", intro: "Every acquisition comes with a plain-language licence. Final production wording remains subject to Czech legal review.",
    content: <>
      <section className="synth-info-wide synth-licence-identifier-model">
        <span>IDENTIFIER MODEL</span>
        <h2>Each purchase keeps an immutable legal record.</h2>
        <p>The licence type, accepted legal-text version, numbered edition and certificate are stored as separate identifiers. A later wording change receives a new semantic version; an existing order is never silently migrated.</p>
        <p>Every tier incorporates common terms <code>{synthCommonTermsId}</code>. Checkout remains disabled until the final reviewed documents and their SHA-256 snapshots can be bound to each order.</p>
      </section>
      {synthLicences.map((licence) => <section className="synth-licence-scope" key={licence.id}>
        <span>{licence.number} / {licence.editionRange}</span>
        <h2>{licence.name} — {formatEur(licence.price)}</h2>
        <p>{licence.summary}</p>
        <dl className="synth-licence-identifiers">
          <div><dt>Type ID</dt><dd><code>{licence.id}</code></dd></div>
          <div><dt>Licence ID</dt><dd><code>{licence.licenceId}</code></dd></div>
        </dl>
        <h3>Permitted</h3>
        <ul>{licence.permittedUses.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>Tier boundaries</h3>
        <ul>{licence.boundaries.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>)}
      <section className="synth-info-wide synth-prohibited-uses">
        <span>COMMON TERMS / EVERY TIER</span>
        <h2>Prohibited uses</h2>
        <p>These restrictions apply to Personal, Commercial and Extended Commercial licences.</p>
        <ol>{synthProhibitedUses.map((rule) => <li key={rule.id}><code>{rule.id}</code><span>{rule.text}</span></li>)}</ol>
      </section>
      <section>
        <span>CUSTOM / SIGNED AGREEMENT</span>
        <h2>1/1 contractual exclusivity</h2>
        <p>The work is removed from future sale and will not be sold again by the operator. This is contractual exclusivity, not an automatic transfer of copyright.</p>
      </section>
      <section>
        <span>VERSIONING</span>
        <h2>Rights stay attached to the order.</h2>
        <p>The exact licence ID, common-terms ID, edition ID, certificate ID and accepted-document hash remain attached to the completed order. Invoices, certificates, admin records and payment webhooks must use those immutable identifiers.</p>
      </section>
    </>,
  },
  process: {
    title: "THE HUMAN IN THE LOOP.", kicker: "PROCESS / FOUR STAGES", intro: "AI expands the field of material. Human intent, selection and verification determine the finished work.",
    content: <>{synthProcess.map((step) => <section key={step.number}><span>{step.number}</span><h2>{step.title}</h2><p>{step.text}</p></section>)}<section><h2>Production record</h2><p>Released masters retain a record of tool use, prompt direction, source status, post-production and the final SHA-256 fingerprint.</p></section></>,
  },
  commissions: {
    title: "A SINGULAR SIGNAL.", kicker: "COMMISSIONS / FROM €250", intro: "Commission a bespoke digital artwork for a space, release, campaign or private collection.",
    content: <><section><h2>How it works</h2><ol><li>Share the intended use, format, mood and boundaries.</li><li>Receive a written scope, licence, price and schedule.</li><li>Approve a visual direction before detailed production.</li><li>Review one agreed revision round.</li><li>Receive the final master, licence and certificate.</li></ol></section><section><h2>Starting points</h2><p>Personal commission from €250. Contractual 1/1 exclusivity from €450. Commercial scope is quoted by use, reach and term.</p><p><a href={`mailto:${siteConfig.email}?subject=KOZAK%2F%2FSYNTH%20COMMISSION`}>OPEN A COMMISSION CHANNEL →</a></p></section></>,
  },
  faq: {
    title: "QUESTIONS, ANSWERED.", kicker: "FAQ / ACQUISITION", intro: "The essentials about files, licences, process and the deliberately disconnected payment preview.",
    content: <>{synthFaq.map((item) => <section key={item.question}><h2>{item.question}</h2><p>{item.answer}</p></section>)}</>,
  },
  contact: {
    title: "OPEN A CHANNEL.", kicker: "CONTACT / CZECH REPUBLIC", intro: "Acquisitions, commissions, licensing questions and partnerships.",
    content: <><section><h2>Studio contact</h2><p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p><p>{siteConfig.operator}<br />Company ID: {siteConfig.companyId}<br />{siteConfig.registeredOffice}<br />Commercial Register: {siteConfig.registerEntry}</p></section><section><h2>Response and safety</h2><p>Messages are normally reviewed within two business days. Never send private keys, seed phrases or sensitive client records.</p></section></>,
  },
  terms: {
    title: "TERMS OF SALE.", kicker: "LEGAL / DRAFT FOR REVIEW", intro: "Working terms for digital-content sales. Final legal and accounting approval is required before production launch.",
    content: <><section><h2>Operator</h2><p>{siteConfig.operator}, Company ID {siteConfig.companyId}, {siteConfig.registeredOffice}, entered under {siteConfig.registerEntry}.</p></section><section><h2>Products and delivery</h2><p>Catalogue prices are recorded in EUR. Digital delivery begins only after verified payment and the buyer receives the selected licence and certificate.</p></section><section><h2>Licence and withdrawal</h2><p>No copyright assignment, NFT right, model-training right or sublicence is granted unless expressly signed. Mandatory consumer protections remain unaffected.</p></section></>,
  },
  privacy: {
    title: "PRIVACY, BY DESIGN.", kicker: "LEGAL / PRIVACY DRAFT", intro: "Only data needed to complete a transaction, deliver the work and meet legal duties should be collected.",
    content: <><section><h2>Controller</h2><p>{siteConfig.operator}, Company ID {siteConfig.companyId}, {siteConfig.registeredOffice}.</p></section><section><h2>Data and purposes</h2><p>Email, country, order contents, consent timestamps, payment values, network and public transaction hash may be processed for contract performance, accounting, fraud prevention and security.</p></section><section><h2>Your rights</h2><p>Subject to applicable law, you may request access, correction, deletion, restriction or portability and may object to processing.</p></section></>,
  },
  complaints: {
    title: "COMPLAINTS & WITHDRAWAL.", kicker: "CUSTOMER CARE / DRAFT", intro: "If a file is defective, inaccessible or differs from the order, contact us and include the order ID.",
    content: <><section><h2>Digital-content complaint</h2><p>Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Repair, replacement access, a proportionate discount or refund will be provided where required by law.</p></section><section><h2>Immediate delivery</h2><p>The checkout must ask separately for immediate delivery and acknowledgement of the statutory consequence for withdrawal rights.</p></section></>,
  },
}

export function generateStaticParams() { return Object.keys(pages).map((info) => ({ info })) }

export async function generateMetadata({ params }: { params: Promise<{ info: string }> }): Promise<Metadata> {
  const { info } = await params
  const page = pages[info]
  return page ? createSeoMetadata({ title: page.title, description: page.intro, path: `/${info}` }) : {}
}

export default async function InfoPage({ params }: { params: Promise<{ info: string }> }) {
  const { info } = await params
  const page = pages[info]
  if (!page) notFound()
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "KOZAK//SYNTH", path: "/" },
    { name: page.title, path: `/${info}` },
  ])

  return <SiteFrame><StructuredData id={`${info}-breadcrumbs-json-ld`} data={breadcrumbJsonLd} /><header className="synth-page-hero synth-info-hero"><Text as="p" variant="label-default-s" onBackground="brand-medium">{page.kicker}</Text><Heading as="h1" variant="display-strong-xl">{page.title}</Heading><Text as="p" variant="body-default-l" onBackground="neutral-medium">{page.intro}</Text></header><ElectricPanel className="synth-info-panel"><article>{page.content}</article><Link className="secondary-action" href="/">RETURN HOME</Link></ElectricPanel></SiteFrame>
}
