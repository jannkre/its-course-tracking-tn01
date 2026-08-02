import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/password.js";

// Load the repo-root environment file (shared with the API server and Prisma)
// so the seed runs regardless of the process cwd.
const here = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(here, "../../..", [".", "env"].join("")) });

const prisma = new PrismaClient();

async function main() {
  const anna = await prisma.trainer.upsert({
    where: { email: "anna.schmidt@example.com" },
    update: {},
    create: {
      name: "Anna Schmidt",
      email: "anna.schmidt@example.com",
      bio: "Cloud architect with 12 years of experience in distributed systems.",
      expertise: ["Kubernetes", "AWS", "Terraform"],
    },
  });

  const ben = await prisma.trainer.upsert({
    where: { email: "ben.mueller@example.com" },
    update: {},
    create: {
      name: "Ben Müller",
      email: "ben.mueller@example.com",
      bio: "Full-stack engineer and TypeScript enthusiast.",
      expertise: ["TypeScript", "React", "Node.js"],
    },
  });

  const k8sMethodology = [
    "Kurze Theorie-Inputs im Wechsel mit praktischen Hands-on-Übungen",
    "Arbeiten an einem eigenen, vorbereiteten Cloud-Cluster",
    "Live-Demonstrationen an der Kommandozeile mit kubectl",
    "Gemeinsames Troubleshooting typischer Fehlerbilder",
    "Abschlussübung: eigenständiges Deployment einer echten Anwendung",
  ];

  const k8s = await prisma.course.upsert({
    where: { slug: "kubernetes-fundamentals" },
    update: { methodology: k8sMethodology },
    create: {
      title: "Kubernetes Fundamentals",
      slug: "kubernetes-fundamentals",
      description:
        "A hands-on introduction to Kubernetes: pods, deployments, services, and the tooling around them.",
      overview: [
        "## Was Sie in diesem Kurs erwartet",
        "",
        "Container haben die Art und Weise verändert, wie wir Software ausliefern – **Kubernetes** ist zum De-facto-Standard geworden, um sie im großen Maßstab zu betreiben. In diesem eintägigen, praxisorientierten Workshop bauen Sie ein solides mentales Modell davon auf, wie Kubernetes funktioniert, und deployen Ihre erste Anwendung in ein echtes Cluster.",
        "",
        "Wir wechseln laufend zwischen kurzen Theorie-Blöcken und **Hands-on-Übungen**. Sie arbeiten die meiste Zeit an der Kommandozeile mit `kubectl` an einem eigenen Cluster.",
        "",
        "### Schwerpunkte",
        "",
        "- Die Kubernetes-Architektur: Control Plane, Nodes und der Scheduler",
        "- Workloads modellieren mit Pods, ReplicaSets und Deployments",
        "- Anwendungen erreichbar machen über Services und Ingress",
        "- Ein erstes eigenes Deployment inklusive Rolling Update",
        "",
        "> Bringen Sie Ihren Laptop mit – jede Teilnehmerin und jeder Teilnehmer erhält Zugang zu einem vorbereiteten Cloud-Cluster.",
      ].join("\n"),
      objectives: [
        "Die Kernkomponenten eines Kubernetes-Clusters benennen und erklären",
        "Workloads mit Deployments und Services deklarativ beschreiben",
        "Anwendungen per kubectl deployen, skalieren und aktualisieren",
        "Häufige Fehlerbilder eigenständig diagnostizieren",
      ],
      prerequisites: [
        "Grundkenntnisse in der Linux-Kommandozeile",
        "Erste Erfahrung mit Docker-Containern (Images bauen und starten)",
        "Kein Vorwissen zu Kubernetes erforderlich",
      ],
      methodology: k8sMethodology,
      audience:
        "DevOps-Einsteiger:innen, Backend-Entwickler:innen und System-Administrator:innen, die Container in Produktion betreiben möchten.",
      level: "BEGINNER",
      durationHours: 8,
      priceCents: 49900,
      published: true,
      agenda: [
        { time: "09:00", title: "Welcome & setup" },
        {
          time: "09:30",
          title: "Containers recap",
          description: "Docker in 30 minutes",
        },
        { time: "10:30", title: "Pods, ReplicaSets, Deployments" },
        { time: "13:00", title: "Services & Ingress" },
        { time: "15:00", title: "Hands-on lab: deploy a real app" },
      ],
    },
  });

  const tsMethodology = [
    "Praxisnahe Beispiele aus realen Codebasen",
    "Live-Coding im Wechsel mit betreuten Eigenübungen",
    "Gemeinsames Repository, das alle Teilnehmenden behalten",
    "Code-Reviews und Diskussion typsicherer Design-Entscheidungen",
    "Iteratives Vorgehen von Generics bis zu fortgeschrittener Typinferenz",
  ];

  const ts = await prisma.course.upsert({
    where: { slug: "advanced-typescript" },
    update: { methodology: tsMethodology },
    create: {
      title: "Advanced TypeScript",
      slug: "advanced-typescript",
      description:
        "Generics, conditional types, and patterns for building type-safe libraries and applications.",
      overview: [
        "## Das Typsystem wirklich beherrschen",
        "",
        "Die meisten Teams nutzen TypeScript, schöpfen aber nur einen Bruchteil seines Typsystems aus. Dieser zweitägige Intensivkurs richtet sich an erfahrene Entwickler:innen, die **typsichere Bibliotheken und APIs** entwerfen wollen, bei denen der Compiler Fehler abfängt, bevor sie in Produktion gelangen.",
        "",
        "Anhand realer Beispiele arbeiten wir uns von Generics über Conditional Types bis zu fortgeschrittenen Inference-Techniken vor. Am Ende können Sie Typen schreiben, die *sich wie Dokumentation lesen* und Fehlbenutzung praktisch unmöglich machen.",
        "",
        "### Themen im Detail",
        "",
        "1. Generics und Type Inference in der Tiefe",
        "2. Conditional Types und `infer`",
        "3. Mapped Types und Template Literal Types",
        "4. Design typsicherer, öffentlicher APIs",
        "",
        "Alle Übungen entstehen in einem gemeinsamen Repository, das Sie nach dem Kurs behalten.",
      ].join("\n"),
      objectives: [
        "Wiederverwendbare, generische Utility-Typen entwerfen",
        "Conditional und Mapped Types sicher einsetzen",
        "Komplexe Typ-Inferenz nachvollziehen und gezielt steuern",
        "Öffentliche APIs so typisieren, dass Fehlbenutzung ausgeschlossen ist",
      ],
      prerequisites: [
        "Mindestens ein Jahr praktische Erfahrung mit TypeScript",
        "Sicherer Umgang mit Interfaces, Union-Typen und Generics-Grundlagen",
        "Vertrautheit mit einer modernen JavaScript-Toolchain",
      ],
      methodology: tsMethodology,
      audience:
        "Erfahrene Frontend- und Backend-Entwickler:innen sowie Library-Autor:innen, die maximale Typsicherheit anstreben.",
      level: "ADVANCED",
      durationHours: 16,
      priceCents: 89900,
      published: true,
      agenda: [
        { time: "09:00", title: "Type-system deep dive" },
        { time: "11:00", title: "Generics & inference" },
        { time: "14:00", title: "Conditional & mapped types" },
        { time: "16:00", title: "Designing type-safe APIs" },
      ],
    },
  });

  if ((await prisma.session.count()) === 0) {
    await prisma.session.createMany({
      data: [
        {
          courseId: k8s.id,
          trainerId: anna.id,
          startsAt: new Date("2026-08-10T09:00:00+02:00"),
          endsAt: new Date("2026-08-10T17:00:00+02:00"),
          locationType: "ON_SITE",
          location: "Hauptstraße 12, 10115 Berlin",
          capacity: 12,
        },
        {
          courseId: k8s.id,
          trainerId: anna.id,
          startsAt: new Date("2026-09-14T09:00:00+02:00"),
          endsAt: new Date("2026-09-14T17:00:00+02:00"),
          locationType: "REMOTE",
          location: "https://meet.example.com/k8s-fundamentals",
          capacity: 25,
        },
        {
          courseId: ts.id,
          trainerId: ben.id,
          startsAt: new Date("2026-08-24T09:00:00+02:00"),
          endsAt: new Date("2026-08-25T17:00:00+02:00"),
          locationType: "REMOTE",
          location: "https://meet.example.com/advanced-ts",
          capacity: 15,
        },
      ],
    });
  }

  // Demo learner.
  await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: { role: "LEARNER" },
    create: {
      email: "demo@example.com",
      name: "Demo User",
      role: "LEARNER",
      passwordHash: hashPassword("demo-password-123"),
    },
  });

  // Admin account for the training provider back office.
  await prisma.user.upsert({
    where: { email: "admin@its.example.com" },
    update: { role: "ADMIN" },
    create: {
      email: "admin@its.example.com",
      name: "ITS Admin",
      role: "ADMIN",
      passwordHash: hashPassword("admin-password-123"),
    },
  });

  // Trainer logins linked to their profiles.
  await prisma.user.upsert({
    where: { email: anna.email },
    update: { role: "TRAINER", trainer: { connect: { id: anna.id } } },
    create: {
      email: anna.email,
      name: anna.name,
      role: "TRAINER",
      passwordHash: hashPassword("trainer-password-123"),
      trainer: { connect: { id: anna.id } },
    },
  });

  await prisma.user.upsert({
    where: { email: ben.email },
    update: { role: "TRAINER", trainer: { connect: { id: ben.id } } },
    create: {
      email: ben.email,
      name: ben.name,
      role: "TRAINER",
      passwordHash: hashPassword("trainer-password-123"),
      trainer: { connect: { id: ben.id } },
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
