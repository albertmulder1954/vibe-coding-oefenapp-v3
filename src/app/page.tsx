import { getAllExercises } from "@/lib/mdx";
import { ExerciseCard } from "@/components/exercise/ExerciseCard";
import { Dumbbell, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const exercises = getAllExercises();

  // Split into training exercises (1-12) and bonus (13-15)
  const trainingExercises = exercises.filter((ex) => ex.order <= 12);
  const bonusExercises = exercises.filter((ex) => ex.order > 12);

  return (
    <div className="mx-auto max-w-5xl">
      {/* Hero */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent-dark">
            <Dumbbell size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">
              Oefenapp Gevorderden
            </h1>
            <p className="text-sm text-muted-foreground">
              15 oefeningen — van PRD schrijven tot productie-sprint
            </p>
          </div>
        </div>
        <p className="mb-3 text-muted-foreground">
          Breng de gevorderden-theorie in de praktijk. Oefen met MCP-servers,
          agents, RAG-pipelines en productie-workflows — van de eerste PRD tot
          een compleet AI-product.
        </p>
        <Link
          href="https://vibe-coding-v3.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark"
        >
          <ExternalLink size={14} />
          Bekijk de theorie-training (v3)
        </Link>
      </div>

      {/* Training exercises */}
      <h2 className="mb-4 text-lg font-semibold text-foreground">
        Trainingsoefeningen
      </h2>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trainingExercises.map((ex) => (
          <ExerciseCard
            key={ex.slug}
            slug={ex.slug}
            title={ex.title}
            description={ex.description}
            icon={ex.icon}
            order={ex.order}
            difficulty={ex.difficulty}
            estimatedTime={ex.estimatedTime}
          />
        ))}
      </div>

      {/* Bonus exercises */}
      {bonusExercises.length > 0 && (
        <>
          <h2 className="mb-2 text-lg font-semibold text-foreground">
            Bonus-oefeningen
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Zelfstandige verdiepingsoefeningen — niet gebonden aan een specifiek dagdeel.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bonusExercises.map((ex) => (
              <ExerciseCard
                key={ex.slug}
                slug={ex.slug}
                title={ex.title}
                description={ex.description}
                icon={ex.icon}
                order={ex.order}
                difficulty={ex.difficulty}
                estimatedTime={ex.estimatedTime}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
