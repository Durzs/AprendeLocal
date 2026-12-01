import { lazy, Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

import { useAuth } from "../../../shared/contexts/AuthContext";
import Cargando from "../../../shared/components/ui/Cargando";
import PortadaDocente from "../components/PortadaDocente";
import { GUIA_ESTERO } from "../guiaEstero";

const EscritorioPage = lazy(() => import("./EscritorioPage"));
const PortadaBrasil = lazy(() => import("../components/PortadaBrasil"));

function SeccionInicial() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const destino = document.getElementById(hash.slice(1));
    if (destino instanceof HTMLDetailsElement) destino.open = true;
    destino?.scrollIntoView();
  }, [hash]);
  return null;
}

export default function HomePage() {
  const { user, loading, sede } = useAuth();
  const { t } = useTranslation();
  if (loading) {
    return (
      <div className="mx-auto grid min-h-[50vh] place-content-center gap-3 px-5">
        <Cargando />
        {sede === "cl" && (
          <a className="text-tinta-800 underline" href={GUIA_ESTERO}>
            {t("portadaDocente.open")}
          </a>
        )}
      </div>
    );
  }

  return (
    <Suspense fallback={<Cargando />}>
      {user ? (
        <EscritorioPage />
      ) : (
        <>
          {sede === "cl" ? <PortadaDocente /> : <PortadaBrasil />}
          <SeccionInicial />
        </>
      )}
    </Suspense>
  );
}
