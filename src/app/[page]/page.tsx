import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { StaticPage } from "@/components/static-page";
import { siteConfig } from "@/lib/config";

const pages: Record<
  string,
  { title: string; kicker: string; intro: string; body: React.ReactNode }
> = {
  about: {
    title: "THE HUMAN IN THE LOOP.",
    kicker: "ABOUT / PRACTICE",
    intro:
      "KOZAK//SYNTH is a Czech digital art practice directed by David Kozák and operated by David Kozák International s.r.o.",
    body: (
      <>
        <h2>AI-born. Human-finished.</h2>
        <p>
          Each work starts with a human concept, an emotional boundary and a
          deliberate visual brief. AI tools expand the field of possible
          material. Human selection, compositing, retouching, colour work,
          texture and output preparation determine the final piece.
        </p>
        <h2>Production record</h2>
        <p>
          For every released master we retain a working record of tools, prompt
          direction, source status and post-production steps. No work is
          intentionally made in the style of a named living artist. The
          collections do not use client records, recognizable people, celebrity
          likenesses, protected characters or third-party logos.
        </p>
      </>
    ),
  },
  commissions: {
    title: "A SINGULAR SIGNAL.",
    kicker: "COMMISSIONS / FROM €250",
    intro:
      "Commission a bespoke digital artwork for a space, release, campaign or private collection.",
    body: (
      <>
        <h2>How it works</h2>
        <ol>
          <li>Share the intended use, format, mood and boundaries.</li>
          <li>Receive a written scope, licence, price and schedule.</li>
          <li>Approve a visual direction before detailed production.</li>
          <li>Review one agreed revision round.</li>
          <li>Receive the final master, licence and certificate.</li>
        </ol>
        <h2>Starting points</h2>
        <p>
          Personal commission from €250. Contractual 1/1 exclusivity from €450.
          Commercial scope is quoted by use, reach and term. No copyright
          transfer is implied; any exclusivity or assignment must be stated in a
          signed agreement.
        </p>
        <p>
          Contact <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
          with “COMMISSION” in the subject.
        </p>
      </>
    ),
  },
  purpose: {
    title: "PURPOSE, WITHOUT PRETENCE.",
    kicker: "PURPOSE / IMPACT",
    intro:
      "A standard commercial art practice whose revenue helps sustain independent social work.",
    body: (
      <>
        <h2>The relationship</h2>
        <p>
          KOZAK//SYNTH is a commercial project of David Kozák International.
          Revenue from every purchase helps finance the daily operation of
          REST||ART INTEGRACE and its work with people rebuilding their lives.
        </p>
        <p>
          REST||ART INTEGRACE remains a separate project and identity. No real
          client, document or personal story is used in this shop without
          separate, explicit consent.
        </p>
        <h2>What a purchase is</h2>
        <p>
          A purchase is payment for a digital product and a defined licence. It
          is not a donation, charitable gift or participation in a public
          collection. We do not publish a fixed impact percentage unless and
          until it has been set and verified in accounting.
        </p>
      </>
    ),
  },
  licensing: {
    title: "RIGHTS, MADE LEGIBLE.",
    kicker: "LICENSING / DRAFT",
    intro:
      "Every acquisition comes with a plain-language licence PDF. The text below is a working draft for final Czech legal review.",
    body: (
      <>
        <h2>Personal / Collector — €19</h2>
        <p>
          Use on your personal devices and display in private spaces. You may
          make reasonable physical prints for your own non-commercial use. No
          resale of the file, sublicensing, public campaign, merchandise, logo
          use, model training or minting as an NFT.
        </p>
        <h2>Commercial — €59</h2>
        <p>
          Use by one legal person in one brand, project or campaign, including
          web and social media, up to 50,000 aggregate impressions. No
          standalone resale, templates, stock libraries, trademarks, model
          training or NFT minting.
        </p>
        <h2>Extended commercial — €179</h2>
        <p>
          Use by one legal person across multiple placements in one coordinated
          campaign, up to 500,000 aggregate impressions. Product packaging and
          merchandise require written confirmation in the order scope. No
          standalone resale or sublicensing.
        </p>
        <h2>1/1 contractual exclusivity</h2>
        <p>
          The work is removed from future sale and will not be sold again by the
          operator. This is contractual exclusivity, not an automatic transfer
          of copyright. Prior promotional display and legally required archives
          may be retained.
        </p>
        <h2>Common terms</h2>
        <p>
          The buyer receives a non-exclusive, non-transferable licence unless a
          signed document expressly says otherwise. Moral rights, third-party
          rights and any rights that cannot legally be assigned remain
          unaffected. AI-assisted origin and the scope of protectable authorship
          should be reviewed for the intended jurisdiction.
        </p>
      </>
    ),
  },
  faq: {
    title: "QUESTIONS, ANSWERED.",
    kicker: "FAQ / ACQUISITION",
    intro:
      "The essentials about files, licences, process and test-mode crypto checkout.",
    body: (
      <>
        <h2>What do I receive?</h2>
        <p>
          A high-resolution PNG or JPG master in sRGB, a PDF licence and a
          certificate recording the work, edition and SHA-256 fingerprint.
        </p>
        <h2>Is this an NFT?</h2>
        <p>No. No token is minted in the MVP.</p>
        <h2>Why USDC on Base?</h2>
        <p>
          USDC offers a stable unit for a EUR-priced catalogue and Base
          generally supports low-cost settlement. Production availability
          depends on approved provider onboarding.
        </p>
        <h2>Can I get a refund?</h2>
        <p>
          Before access begins, statutory rights may apply. Where legally valid,
          immediate digital delivery begins only after your express request and
          acknowledgement that the withdrawal right ends once access begins.
          Defective files remain covered by mandatory consumer remedies.
        </p>
      </>
    ),
  },
  terms: {
    title: "TERMS OF SALE.",
    kicker: "LEGAL / DRAFT FOR REVIEW",
    intro:
      "Working terms for digital-content sales by David Kozák International s.r.o. Final legal and accounting approval is required before launch.",
    body: (
      <>
        <h2>1. Scope and operator</h2>
        <p>
          These terms govern sales of downloadable artwork licences and
          commissioned digital work by {siteConfig.operator}, Company ID{" "}
          {siteConfig.companyId}, with registered office at{" "}
          {siteConfig.registeredOffice}, entered in the Commercial Register
          under file {siteConfig.registerEntry}. The company was incorporated on{" "}
          {siteConfig.establishedAt}. VAT status, telephone and the final
          designated complaint contact remain to be confirmed before production
          launch.
        </p>
        <h2>2. Contract and prices</h2>
        <p>
          Catalogue prices are recorded in EUR. A crypto quote is locked for the
          period shown at checkout. The contract is formed when payment is
          confirmed and the order confirmation is issued, subject to correction
          of obvious pricing errors.
        </p>
        <h2>3. Digital delivery</h2>
        <p>
          Delivery uses a time-limited link after verified payment. The customer
          must provide a working email address and preserve the certificate and
          licence.
        </p>
        <h2>4. Licence</h2>
        <p>
          Use is governed by the licence selected in the order. No copyright
          assignment, NFT right, model-training right or sublicence is granted
          unless expressly signed.
        </p>
        <h2>5. Consumer withdrawal</h2>
        <p>
          For digital content not supplied on a tangible medium, immediate
          delivery starts only after the consumer’s express request and
          acknowledgement of the statutory consequence for withdrawal rights.
          This clause must be localized and reviewed for each target market.
        </p>
        <h2>6. Tax and records</h2>
        <p>
          Orders retain EUR price, crypto amount, network, transaction hash,
          country and timestamps. VAT/OSS treatment and CZK accounting
          conversion require accounting configuration before launch.
        </p>
        <h2>7. Governing law</h2>
        <p>
          Proposed governing law: Czech law, without depriving consumers of
          mandatory protections in their country. Dispute-resolution and Czech
          Trade Inspection details must be completed by counsel.
        </p>
      </>
    ),
  },
  privacy: {
    title: "PRIVACY, BY DESIGN.",
    kicker: "LEGAL / PRIVACY DRAFT",
    intro:
      "We collect only what is needed to complete a transaction, deliver the work and meet legal duties.",
    body: (
      <>
        <h2>Controller</h2>
        <p>
          {siteConfig.operator}, Company ID {siteConfig.companyId},{" "}
          {siteConfig.registeredOffice}.
        </p>
        <h2>Data processed</h2>
        <p>
          Email, country, order contents, consent timestamps, EUR and crypto
          values, blockchain network and public transaction hash. Blockchain
          data may be permanently public.
        </p>
        <h2>Purposes and bases</h2>
        <p>
          Contract performance, legal and accounting obligations, fraud
          prevention and security. Marketing requires a separate opt-in and is
          not included in the MVP.
        </p>
        <h2>Retention and processors</h2>
        <p>
          Accounting records are retained for statutory periods. Operational
          logs and expired download tokens should use documented, minimized
          retention periods. Hosting, email, storage and payment providers must
          be listed before launch with appropriate processing agreements.
        </p>
        <h2>Your rights</h2>
        <p>
          Subject to applicable law, you may request access, correction,
          deletion, restriction, portability or object to processing and
          complain to the Czech Office for Personal Data Protection. The final
          dedicated privacy contact remains to be confirmed before launch.
        </p>
      </>
    ),
  },
  complaints: {
    title: "COMPLAINTS & WITHDRAWAL.",
    kicker: "CUSTOMER CARE / DRAFT",
    intro:
      "If a file is defective, inaccessible or differs from the order, contact us and include the order ID.",
    body: (
      <>
        <h2>Digital-content complaint</h2>
        <p>
          Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or
          write to {siteConfig.operator}, {siteConfig.registeredOffice}. We will
          acknowledge the complaint, verify the delivery and provide repair,
          replacement access, a proportionate discount or refund where required
          by law.
        </p>
        <h2>Withdrawal</h2>
        <p>
          The checkout asks separately for immediate delivery and
          acknowledgement of the consequence for the withdrawal right. If access
          has not begun, or if the legal conditions for loss of the right were
          not met, statutory withdrawal rights remain unaffected.
        </p>
        <h2>Required production details</h2>
        <p>
          VAT ID/status, telephone, final designated complaint contact, Czech
          Trade Inspection ADR wording and the withdrawal model form remain to
          be completed after legal review.
        </p>
      </>
    ),
  },
  contact: {
    title: "OPEN A CHANNEL.",
    kicker: "CONTACT / CZECH REPUBLIC",
    intro: "Acquisitions, commissions, licensing questions and partnerships.",
    body: (
      <>
        <h2>Studio contact</h2>
        <p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
        <p>
          {siteConfig.operator}
          <br />
          Company ID: {siteConfig.companyId}
          <br />
          {siteConfig.registeredOffice}
          <br />
          Commercial Register: {siteConfig.registerEntry}
        </p>
        <h2>Response</h2>
        <p>
          Messages are normally reviewed within two business days. Do not send
          private keys, seed phrases or sensitive client records.
        </p>
      </>
    ),
  },
  cs: {
    title: "UMĚNÍ, KTERÉ FINANCUJE DRUHÉ ŠANCE.",
    kicker: "ČESKY / ZÁKLADNÍ INFORMACE",
    intro:
      "Kurátorované digitální umění vznikající lidským vedením, pomocí umělé inteligence a detailní postprodukcí.",
    body: (
      <>
        <h2>O projektu</h2>
        <p>
          KOZAK//SYNTH je komerční projekt společnosti David Kozák
          International s.r.o. Výnos z prodeje pomáhá financovat každodenní
          provoz projektu REST||ART INTEGRACE. Nákup je standardní obchodní
          transakce, nikoli dar ani veřejná sbírka.
        </p>
        <h2>Nákup a licence</h2>
        <p>
          Ceny jsou vedeny v EUR. Testovací checkout simuluje platbu USDC v síti
          Base; skutečné platby nejsou bez produkčního napojení aktivní. Každé
          dílo obsahuje PDF licenci a certifikát.
        </p>
        <p>
          Úplná česká lokalizace obchodních a právních textů bude dokončena po
          kontrole českým právníkem a účetním.
        </p>
      </>
    ),
  },
};
export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const item = pages[page];
  return item ? { title: item.title } : { title: "Not found" };
}
export default async function InfoPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const item = pages[page];
  if (!item) notFound();
  return (
    <StaticPage kicker={item.kicker} title={item.title} intro={item.intro}>
      {item.body}
    </StaticPage>
  );
}
