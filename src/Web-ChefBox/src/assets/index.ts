import dashboardIcon from "./dashboard.png";
import dashboardActiveIcon from "./dashboard-active.png";
import pedidosIcon from "./pedidos.png";
import pedidosActiveIcon from "./pedidos-active.png";
import pratosIcon from "./pratos.png";
import pratosActiveIcon from "./pratos-active.png";
import cronogramaIcon from "./cronograma.png";
import cronogramaActiveIcon from "./cronograma-active.png";
import ofertasIcon from "./ofertas.png";
import ofertasActiveIcon from "./ofertas-active.png";
import notificacoesIcon from "./notificacoes.png";
import notificacoesActiveIcon from "./notificacoes-active.png";
import notificacoesWhiteIcon from "./notificacoes-white.png";
import perfilIcon from "./perfil.png";
import perfilActiveIcon from "./perfil-active.png";
import avaliacoesIcon from "./avaliacoes.png";
import avaliacoesActiveIcon from "./avaliacoes-active.png";
import motoMenuIcon from "./moto-menu.png";
import avaliacaoEstrelaIcon from "./avaliacao-estrela.png";
import estrelaIcon from "./estrela.png";
import estrelaEmptyIcon from "./estrela-empty.png";
import loginImageIcon from "./login-image.png";
import chefboxLogoIcon from "./chefbox-logo.png";
import dinheiroIcon from "./dinheiro.png";
import notificacaoLidaIcon from "./notificacao-lida.png";
import notificacaoNovaIcon from "./notificacao-nova.png";
import goToIcon from "./go-to.png";
import gotoListIcon from "./goto-list.png";
import verMaisIcon from "./ver-mais.png";
import pagamentosCartaoIcon from "./pagamentos-cartao.png";
import pagamentosDinheiroIcon from "./pagamentos-dinheiro.png";
import pagamentosPixIcon from "./pagamentos-pix.png";
import pagamentosIcon from "./pagamentos.png";
import pagamentosActiveIcon from "./pagamentos-active.png";

export const Images = {
  dashboard: dashboardIcon,
  dashboardActive: dashboardActiveIcon,
  pedidos: pedidosIcon,
  pedidosActive: pedidosActiveIcon,
  pratos: pratosIcon,
  pratosActive: pratosActiveIcon,
  cronograma: cronogramaIcon,
  cronogramaActive: cronogramaActiveIcon,
  ofertas: ofertasIcon,
  ofertasActive: ofertasActiveIcon,
  pagamentoActive: pagamentosActiveIcon,
  avaliacoes: avaliacoesIcon,
  avaliacoesActive: avaliacoesActiveIcon,
  notificacoes: notificacoesIcon,
  notificacoesActive: notificacoesActiveIcon,
  notificacoesWhite: notificacoesWhiteIcon,
  perfil: perfilIcon,
  perfilActive: perfilActiveIcon,
  motoMenu: motoMenuIcon,
  avaliacaoEstrela: avaliacaoEstrelaIcon,
  estrela: estrelaIcon,
  estrelaEmpty: estrelaEmptyIcon,
  loginImage: loginImageIcon,
  chefboxLogo: chefboxLogoIcon,
  dinheiro: dinheiroIcon,
  notificacaoLida: notificacaoLidaIcon,
  notificacaoNova: notificacaoNovaIcon,
  goTo: goToIcon,
  gotoList: gotoListIcon,
  verMais: verMaisIcon,
  pagamentosCartao: pagamentosCartaoIcon,
  pagamentosDinheiro: pagamentosDinheiroIcon,
  pagamentos: pagamentosIcon,
  pagamentosPix: pagamentosPixIcon,
  pagamento: pagamentosIcon,
  pagamentosActive: pagamentosActiveIcon,
};

// Helper function to get active/inactive icon based on active state
export function getNavIcon(baseName: string, isActive: boolean): string {
  try {
    const key = isActive ? `${baseName}Active` : baseName;
    const image = Images[key as keyof typeof Images];
    if (!image) {
      console.warn(`Image not found for key: ${key}, fallback to base name`);
      return Images[baseName as keyof typeof Images] || "";
    }
    return image;
  } catch (error) {
    console.error("Error getting nav icon:", error);
    return "";
  }
}

