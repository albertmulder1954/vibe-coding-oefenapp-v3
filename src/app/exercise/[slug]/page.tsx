import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, ExternalLink } from "lucide-react";
import { getExerciseMdx, getExerciseSlugs } from "@/lib/mdx";
import { getExerciseHints, getExerciseRubric, getExerciseTooltips } from "@/lib/content";
import { DifficultyStars } from "@/components/exercise/DifficultyStars";
import { CodeBlock } from "@/components/exercise/CodeBlock";
import { ExerciseClient } from "./ExerciseClient";

const mdxComponents = {
  CodeBlock,
};

export function generateStaticParams() {
  return getExerciseSlugs().map((slug) => ({ slug }));
}

function getSuccessCriteria(meta: Record<string, unknown>): string[] {
  if (Array.isArray(meta.successCriteria)) {
    return meta.successCriteria as string[];
  }
  return [];
}

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { content, meta } = getExerciseMdx(slug);
  const hints = getExerciseHints(slug);
  const rubric = getExerciseRubric(slug);
  const tooltips = getExerciseTooltips(slug);
  const successCriteria = getSuccessCriteria(meta as unknown as Record<string, unknown>);

  const slugs = getExerciseSlugs();
  const currentIndex = slugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? slugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < slugs.length - 1 ? slugs[currentIndex + 1] : null;

  const moduleLinks = (meta.moduleLinks ?? []) as string[];

  return (
    <div className="mx-auto max-w-3xl">
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Dashboard</Link>
        <span>/</span>
        <span className="text-foreground">Oefening {meta.order}</span>
      </nav>

      <div className="mb-6">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          {meta.title}
        </h1>
        <div className="mb-3 flex flex-wrap items-center gap-4">
          <DifficultyStars difficulty={meta.difficulty} />
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock size={14} />
            {meta.estimatedTime} minuten
          </span>
        </div>

        <div className="rounded-lg border border-primary-light/30 bg-primary-light-bg p-4">
          <p className="text-sm font-medium text-primary-dark">Leerdoel</p>
          <p className="mt-1 text-sm text-foreground">{meta.learningObjective}</p>
        </div>

        {moduleLinks.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {moduleLinks.map((mod) => (
              <a
                key={mod}
                href={`https://vibe-coding-v3.vercel.app/module/${mod}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-surface-hover px-3 py-1 text-xs font-medium text-muted hover:text-primary"
              >
                <ExternalLink size={10} />
                Theorie: {mod.replace("module-", "Module ")}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="prose">
        <MDXRemote source={content} components={mdxComponents} />
      </div>

      <ExerciseClient
        slug={slug}
        hints={hints ?? []}
        rubric={rubric ?? []}
        tooltips={tooltips ?? []}
        successCriteria={successCriteria}
      />

      <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
        {prevSlug ? (
          <Link
            href={`/exercise/${prevSlug}`}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
          >
            <ArrowLeft size={16} />
            Vorige oefening
          </Link>
        ) : (
          <div />
        )}
        {nextSlug ? (
          <Link
            href={`/exercise/${nextSlug}`}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
          >
            Volgende oefening
            <ArrowRight size={16} />
          </Link>
        ) : (
          <Link
            href="/voortgang"
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
          >
            Bekijk voortgang
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}
