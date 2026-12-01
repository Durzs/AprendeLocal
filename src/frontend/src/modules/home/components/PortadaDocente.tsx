import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { BookOpen, Download, MapPin } from "lucide-react";

import { GUIA_ESTERO, PDF_ESTERO } from "../guiaEstero";
import fotoMovil from "../../../assets/images/clase-estero-movil.webp";
import fotoClase from "../../../assets/images/clase-estero.webp";
import ContactSection from "./ContactSection";
import VideoIntro from "./VideoIntro";

const TerritorioSection = lazy(() => import("./TerritorioSection"));

export default function PortadaDocente() {
  const { t } = useTranslation();
  const [territorio, setTerritorio] = useState(
    () => window.location.hash === "#territorio",
  );
  const [video, setVideo] = useState(false);
  const tr = (key: string) => t("portadaDocente." + key);
  const enlace =
    "inline-flex min-h-11 items-center gap-2 font-semibold text-tinta-800 underline decoration-tinta-200 underline-offset-4 hover:decoration-tinta-800";
  const ancho = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";

  return (
    <main className="bg-white text-texto">
      <section id="hero" className="border-b border-tierra-200 bg-[#faf8f2]">
        <div
          className={
            ancho +
            " grid gap-7 py-9 md:grid-cols-2 md:items-center md:gap-10 md:py-14 lg:gap-14"
          }
        >
          <div>
            <p className="text-sm font-semibold tracking-wide text-tierra-700">
              {tr("kicker")}
            </p>
            <h1 className="mt-4 max-w-[15ch] font-serif text-[clamp(2.55rem,5.2vw,4.9rem)] font-semibold leading-[1.04] tracking-[-.045em] text-tinta-950">
              {tr("title")}
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-slate-700 lg:text-lg">
              {tr("intro")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={GUIA_ESTERO}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-tinta-800 px-5 py-3 text-base font-semibold text-white hover:bg-tinta-950"
              >
                <BookOpen size={19} aria-hidden />
                {tr("open")}
              </a>
              <a href="#contacto" className={enlace}>
                {tr("access")}
              </a>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-700">
              <MapPin size={16} aria-hidden />
              {tr("pilot")}
            </p>
          </div>
          <img
            src={fotoClase}
            srcSet={fotoMovil + " 520w, " + fotoClase + " 960w"}
            sizes="(max-width: 767px) 94vw, (max-width: 1280px) 46vw, 570px"
            width={960}
            height={720}
            fetchPriority="high"
            alt={tr("photo")}
            className="aspect-[4/3] w-full rounded-xl object-cover max-md:max-h-64"
          />
        </div>
      </section>

      <section
        id="proyectos"
        aria-labelledby="pregunta-estero"
        className={
          ancho +
          " scroll-mt-20 grid gap-7 py-12 md:grid-cols-[1fr_.85fr] md:items-center md:gap-14 md:py-16"
        }
      >
        <div>
          <p className="text-sm font-semibold text-tierra-700">
            {tr("sample")}
          </p>
          <h2
            id="pregunta-estero"
            className="mt-2 max-w-[21ch] font-serif text-3xl font-semibold leading-tight text-tinta-950 sm:text-4xl"
          >
            {tr("question")}
          </h2>
          <p className="mt-3 text-sm font-semibold text-tierra-800">
            {tr("meta")}
          </p>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-slate-700">
            {tr("about")}
          </p>
          <a href={GUIA_ESTERO} className={enlace + " mt-2"}>
            {tr("read")}
          </a>
          <div className="mt-2">
            <a
              href={PDF_ESTERO}
              download="AprendeLocal-clase-del-estero.pdf"
              className={enlace}
            >
              <Download size={17} aria-hidden />
              {tr("save")}
            </a>
            <p className="text-sm text-slate-600">{tr("format")}</p>
          </div>
        </div>
        <div
          id="habilidades"
          className="scroll-mt-20 rounded-xl border border-tierra-200 bg-[#fffdf8] p-6 sm:p-8"
        >
          <h3 className="font-serif text-2xl font-semibold text-tinta-950">
            {tr("groupTitle")}
          </h3>
          <dl className="mt-4 divide-y divide-tierra-200 border-y border-tierra-200">
            {["fifth", "sixth"].map((level) => (
              <div
                key={level}
                className="grid gap-x-4 gap-y-1 py-4 sm:grid-cols-[5.5rem_1fr]"
              >
                <dt className="font-semibold text-tierra-800">{tr(level)}</dt>
                <dd className="text-slate-700">{tr(level + "Task")}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-slate-700">{tr("together")}</p>
        </div>
      </section>

      <section
        id="como-funciona"
        className="scroll-mt-16 border-y border-slate-200 bg-[#eff3ef]"
      >
        <div
          id="metodologia"
          className={
            ancho +
            " scroll-mt-16 grid gap-6 py-12 md:grid-cols-[.8fr_1fr] md:gap-14 md:py-16"
          }
        >
          <div>
            <h2 className="font-serif text-3xl font-semibold text-tinta-950 sm:text-4xl">
              {tr("planTitle")}
            </h2>
            <p className="mt-4 max-w-[43ch] leading-relaxed text-slate-700">
              {tr("planIntro")}
            </p>
          </div>
          <div className="divide-y divide-slate-300 border-y border-slate-300">
            {["adapt", "offline", "region"].map((key) => (
              <details key={key} className="py-1">
                <summary className="cursor-pointer py-3 font-semibold text-tinta-950">
                  {tr(key + "Q")}
                </summary>
                <p className="pb-4 leading-relaxed text-slate-700">
                  {tr(key + "A")}
                </p>
              </details>
            ))}
            <details
              onToggle={(e) => setVideo(e.currentTarget.open)}
              className="py-1"
            >
              <summary className="cursor-pointer py-3 font-semibold text-tinta-950">
                {tr("video")}
              </summary>
              {video && (
                <div className="pb-4">
                  <p className="mb-4 text-slate-700">{tr("videoSummary")}</p>
                  <VideoIntro />
                </div>
              )}
            </details>
          </div>
        </div>
      </section>

      <details
        id="territorio"
        className="scroll-mt-16"
        open={territorio}
        onToggle={(e) => setTerritorio(e.currentTarget.open)}
      >
        <summary
          className={
            ancho + " cursor-pointer py-6 font-semibold text-tinta-800"
          }
        >
          {tr("explore")}
        </summary>
        {territorio && (
          <Suspense
            fallback={
              <p role="status" className={ancho}>
                {t("header.actions.loading")}
              </p>
            }
          >
            <TerritorioSection />
          </Suspense>
        )}
      </details>
      <ContactSection />
    </main>
  );
}
