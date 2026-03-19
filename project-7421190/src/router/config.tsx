import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Blog from "../pages/blog/page";
import PGRPage from "../pages/servicos/pgr/page";
import PCMSOPage from "../pages/servicos/pcmso/page";
import ExamesOcupacionaisPage from "../pages/servicos/exames-ocupacionais/page";
import LTCATPage from "../pages/servicos/ltcat/page";
import PPPPage from "../pages/servicos/ppp/page";
import AvaliacaoPsicossocialPage from "../pages/servicos/avaliacao-psicossocial/page";
import TreinamentosPage from "../pages/servicos/treinamentos/page";
import ESocialPage from "../pages/servicos/esocial/page";
import AssessoriaOcupacionalPage from "../pages/servicos/assessoria-ocupacional/page";
import DRPSPage from "../pages/servicos/drps/page";
import SaudeMentalPage from "../pages/servicos/saude-mental/page";
import ExamesComplementaresPage from "../pages/servicos/exames-complementares/page";
import RedeCredenciadaPage from "../pages/rede-credenciada/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/rede-credenciada",
    element: <RedeCredenciadaPage />,
  },
  {
    path: "/servicos/pgr",
    element: <PGRPage />,
  },
  {
    path: "/servicos/pcmso",
    element: <PCMSOPage />,
  },
  {
    path: "/servicos/exames-ocupacionais",
    element: <ExamesOcupacionaisPage />,
  },
  {
    path: "/servicos/ltcat",
    element: <LTCATPage />,
  },
  {
    path: "/servicos/ppp",
    element: <PPPPage />,
  },
  {
    path: "/servicos/avaliacao-psicossocial",
    element: <AvaliacaoPsicossocialPage />,
  },
  {
    path: "/servicos/treinamentos",
    element: <TreinamentosPage />,
  },
  {
    path: "/servicos/esocial",
    element: <ESocialPage />,
  },
  {
    path: "/servicos/assessoria-ocupacional",
    element: <AssessoriaOcupacionalPage />,
  },
  {
    path: "/servicos/drps",
    element: <DRPSPage />,
  },
  {
    path: "/servicos/saude-mental",
    element: <SaudeMentalPage />,
  },
  {
    path: "/servicos/exames-complementares",
    element: <ExamesComplementaresPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
