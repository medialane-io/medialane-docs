import type { Metadata } from "next";
import Link from "next/link";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/guidelines/campaign-terms" },
  title: "Campaign Terms",
  description: "Medialane Creator Fund campaign participation terms and disclaimer.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Campaign Terms | Medialane",
    description: "Medialane Creator Fund campaign participation terms and disclaimer.",
    url: "https://docs.medialane.io/guidelines/campaign-terms",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Campaign Terms | Medialane",
    description: "Medialane Creator Fund campaign participation terms and disclaimer.",
  },
};

export default function CampaignTermsPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">Legal</span>
        </div>
        <h2 className="text-2xl font-bold">Creator Fund: Campaign Terms</h2>
        <p className="text-muted-foreground leading-relaxed text-base">
          Applies to all Medialane launch campaigns, including the Brazil campaign at{" "}
          <a href="https://medialane.io/br/mint" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground transition-colors">medialane.io/br/mint</a>{" "}
          and the global campaign at{" "}
          <a href="https://medialane.io/mint" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground transition-colors">medialane.io/mint</a>.
        </p>
        <p className="text-base text-muted-foreground">Last updated: May 2026</p>
      </div>

      <div className="space-y-7 text-sm">

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Participation</h3>
          <p className="text-muted-foreground leading-relaxed">
            Participation in the Medialane Creator Fund campaign is completely free. No purchase,
            payment, or financial commitment is required at any stage. Registration requires a valid
            email address and takes less than one minute.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Creator Fund</h3>
          <p className="text-muted-foreground leading-relaxed">
            The Medialane Creator Fund is a community-governed initiative that distributes resources
            to platform participants based on their activity and creative contributions. The fund is
            managed by Medialane DAO.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            For year one, running through July 1, 2027, platform revenue routes to the fund and
            distributes automatically once it reaches its threshold; this is the DAO&apos;s adopted
            arrangement, not pending a vote. See the{" "}
            <a href="https://medialane.org/creators-fund" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground transition-colors">live fund balance</a>.
            From year two, Medialane DAO members vote annually on Snapshot on how the platform&apos;s
            revenue is used, sustaining operations, funding growth, or distributing to participants.
            The exact amount of any distribution is never guaranteed in advance.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Eligibility &amp; Scoring</h3>
          <p className="text-muted-foreground leading-relaxed">
            Participants qualify by registering an account. Every real interaction from there,
            publishing original content, trading, engaging with other creators, earns XP, and total
            XP determines a participant&apos;s proportional share of fund distributions.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Medialane reserves the right to disqualify accounts found to be using automated tools,
            duplicate registrations, or other means to artificially inflate XP.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Participation Certificate</h3>
          <p className="text-muted-foreground leading-relaxed">
            Upon completing registration, participants may claim a digital participation certificate,
            a permanent record of their early membership in the Medialane community. This certificate
            is issued on a public decentralized network and may be viewed by anyone. It has no
            inherent monetary value and is not a financial instrument.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Not a Financial Product</h3>
          <p className="text-muted-foreground leading-relaxed">
            Medialane is a content publishing and creator rewards platform. This campaign is not
            a financial product, investment scheme, lottery, or gambling service. Participation
            does not guarantee any financial return. Fund distributions, if any, are made at the
            sole discretion of Medialane DAO governance and may take the form of platform credits,
            digital assets, or other community resources as determined by governance vote.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Changes to These Terms</h3>
          <p className="text-muted-foreground leading-relaxed">
            These terms may be updated as the campaign evolves. The current version is always
            available at this page. Continued participation after an update constitutes acceptance
            of the revised terms.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-semibold text-base">Questions</h3>
          <p className="text-muted-foreground leading-relaxed">
            For questions about this campaign, visit{" "}
            <Link href="/support" className="underline underline-offset-2 hover:text-foreground transition-colors">our support page</Link>{" "}
            or read the full{" "}
            <Link href="/dao/airdrop" className="underline underline-offset-2 hover:text-foreground transition-colors">Creator Fund documentation</Link>.
          </p>
        </section>

      </div>

      <div className="border-t border-border/50 pt-8 space-y-3">
        <p className="text-base font-semibold uppercase tracking-widest text-muted-foreground">Resumo em Português</p>
        <p className="text-base text-muted-foreground leading-relaxed">
          A participação na campanha Medialane é gratuita, sem necessidade de compra ou pagamento.
          O Fundo de Criadores é gerido pela comunidade Medialane DAO. No primeiro ano, até 1º de
          julho de 2027, a receita da plataforma é distribuída automaticamente ao atingir o limite
          do fundo, o valor exato de cada distribuição nunca é garantido. A partir do segundo ano,
          o uso da receita passa a depender de votos de governança anuais. Esta campanha não é um
          produto financeiro, investimento, loteria ou serviço de apostas. O certificado de
          participação é um registro digital permanente de filiação à comunidade, sem valor
          monetário intrínseco.
        </p>
      </div>

    </div>
  );
}
