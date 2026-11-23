import Image from "next/image";
import type { ReactNode } from "react";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { AlertIcon, CodeIcon, ExternalLinkIcon } from "@/components/ui/icons";
import { TypeTag } from "@/components/ui/Tag";
import diagram from "@/assets/cases/n8n-diagrama.png";
import plain from "@/assets/cases/n8n-para-leigos.png";
import type { AutomationCase as Content } from "@/content/n8n-apis";
import type { Project } from "@/content/projects";
import { LazyVideo } from "./LazyVideo";
import { ZoomImage } from "./ZoomImage";

// Texto com trechos entre crases (`assim`) em fonte de código.
function Rich({ children }: { children: string }) {
  return (
    <>
      {children.split("`").map((part, i) =>
        i % 2 === 1 ? (
          <code
            key={i}
            className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-[0.9em] text-ink"
          >
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-14 md:mt-20">
      <h2 id={id} className="text-headline max-w-3xl text-balance">
        {title}
      </h2>
      <div className="mt-6 md:mt-8">{children}</div>
    </section>
  );
}

const external = { target: "_blank", rel: "noopener" } as const;

// Página do projeto de automação, na ordem: cabeçalho, cenário, como o fluxo resolve, vídeo, diagrama,
// testes, limites, versão para quem não é da área e stack.
export function AutomationCase({
  project,
  content,
  tags,
}: {
  project: Project;
  content: Content;
  tags: string[];
}) {
  const { scenario, mapping, video, testing, limits } = content;

  return (
    <>
      <header className="mt-4">
        <TypeTag type={project.type} />
        <h1 className="mt-4 max-w-[26ch] text-balance text-[clamp(32px,4.8vw,60px)] font-light leading-[1.04] tracking-[-0.035em]">
          {project.title}
        </h1>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
          {tags.map((tag) => (
            <li
              key={tag}
              className="text-caption rounded-full border border-line-soft px-3 py-1 text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p className="text-body-lg mt-6 max-w-3xl text-ink-muted">
          {project.summary}
        </p>
        <div className="mt-6">
          <Button href={content.repoUrl} variant="secondary" {...external}>
            <CodeIcon />
            Ver código no GitHub
          </Button>
        </div>
      </header>

      <section aria-labelledby="simples" className="mt-12 md:mt-16">
        <h2 id="simples" className="text-eyebrow text-ink-subtle">
          Em linguagem simples
        </h2>
        <p className="text-body-lg mt-3 max-w-3xl text-ink">
          {content.plain.text}
        </p>
        <div className="mt-6 max-w-3xl">
          <Accordion>
            <AccordionItem
              title="Ver a explicação ilustrada"
              subtitle={content.plain.title}
            >
              <Image
                src={plain}
                alt={content.plain.imageAlt}
                sizes="(min-width: 1280px) 1180px, 100vw"
                placeholder="blur"
                className="h-auto w-full rounded-xl border border-line-soft"
              />
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <Block id="cenario" title="O cenário">
        <p className="text-caption inline-flex items-center gap-2 rounded-full border border-line-soft bg-surface-1/60 px-3 py-1 text-ink-subtle">
          <AlertIcon width={14} height={14} />
          {scenario.badge}
        </p>
        <div className="text-body-lg mt-5 flex max-w-3xl flex-col gap-3 text-ink-muted">
          <p>{scenario.company}</p>
          <p>{scenario.intro}</p>
        </div>

        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {scenario.problems.map((problem) => (
            <li
              key={problem.title}
              className="rounded-[14px] border border-line-soft bg-surface-1/60 p-5"
            >
              <h3 className="text-body font-medium">{problem.title}</h3>
              <p className="text-body-sm mt-2 text-ink-muted">{problem.text}</p>
            </li>
          ))}
        </ul>

        <p className="text-body-sm mt-6 max-w-3xl text-ink-subtle">
          {scenario.cost}
        </p>
        <aside
          aria-label={scenario.goalsLabel}
          className="mt-4 max-w-3xl rounded-lg border border-dashed border-hairline-strong p-5"
        >
          <h3 className="text-eyebrow text-ink-subtle">{scenario.goalsLabel}</h3>
          <ul className="text-body-sm mt-3 flex list-disc flex-col gap-2 pl-5 text-ink-muted">
            {scenario.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </aside>
      </Block>

      <Block id="como-resolve" title="Como o fluxo resolve">
        <ul className="grid gap-3 md:grid-cols-2">
          {mapping.map((row) => (
            <li
              key={row.problem}
              className="rounded-[14px] border border-line-soft bg-surface-1/60 p-5"
            >
              <p className="text-eyebrow text-ink-subtle">Problema</p>
              <h3 className="text-body mt-1 font-medium">{row.problem}</h3>
              <p className="text-eyebrow mt-4 text-ink-subtle">
                Recurso do fluxo
              </p>
              <p className="text-body-sm mt-1 text-ink-muted">
                <Rich>{row.resource}</Rich>
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="video" title="Vídeo de demonstração">
        <LazyVideo
          src={video.src}
          poster={video.poster}
          label="Demonstração do fluxo no n8n, sem áudio"
        />
        <noscript>
          <video
            controls
            preload="none"
            poster={video.poster}
            className="mt-3 w-full rounded-xl"
          >
            <source src={video.src} type="video/mp4" />
          </video>
        </noscript>
        <p className="text-body-sm mt-3 max-w-3xl text-ink-subtle">
          {video.caption}
        </p>
      </Block>

      <Block id="diagrama" title="Diagrama do fluxo">
        <ZoomImage
          image={diagram}
          alt="Diagrama do fluxo em três faixas: execução manual com as seções A a D e o relatório F, webhook com autenticação, validação e deduplicação, e o workflow de erro global que grava as falhas em tabela."
          openLabel="Ampliar o diagrama do fluxo"
        />
      </Block>

      <Block id="testes" title="Como foi testado">
        <p className="text-body-lg max-w-3xl text-ink-muted">{testing.text}</p>
        <h3 className="text-card-title mt-10">{testing.webhookTitle}</h3>
        <div className="mt-4 overflow-hidden rounded-[14px] border border-line-soft">
          <table className="text-body-sm w-full border-collapse text-left">
            <caption className="sr-only">{testing.webhookTitle}</caption>
            <thead className="bg-surface-1 text-ink-subtle">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Entrada
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Resposta
                </th>
              </tr>
            </thead>
            <tbody className="text-ink-muted">
              {testing.webhook.map((row) => (
                <tr key={row.input} className="border-t border-line-soft align-top">
                  <td className="px-4 py-3">
                    <Rich>{row.input}</Rich>
                  </td>
                  <td className="px-4 py-3">
                    <Rich>{row.output}</Rich>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block id="limites" title="Limites">
        <aside
          aria-label="Limite principal"
          className="flex max-w-3xl gap-3 rounded-lg border border-dashed border-hairline-strong p-5"
        >
          <AlertIcon
            width={20}
            height={20}
            className="mt-0.5 shrink-0 text-ink-subtle"
          />
          <p className="text-body text-ink">{limits.main}</p>
        </aside>
        <ul className="text-body-sm mt-6 flex max-w-3xl flex-col gap-3 text-ink-muted">
          {limits.others.map((item) => (
            <li key={item.title}>
              <strong className="font-medium text-ink">{item.title}</strong>{" "}
              {item.text}
            </li>
          ))}
        </ul>
      </Block>

      <Block id="stack" title="Stack">
        <ul className="flex flex-wrap gap-2">
          {content.stack.map((tool) => (
            <li
              key={tool}
              className="text-body-sm rounded-md border border-hairline bg-surface-2 px-3 py-2 text-ink-muted"
            >
              {tool}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button href={content.repoUrl} {...external}>
            <ExternalLinkIcon />
            Ver código no GitHub
          </Button>
        </div>
      </Block>
    </>
  );
}
