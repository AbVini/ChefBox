import BlueBall from "@/assets/BlueBall";
import GreenBall from "@/assets/GreenBall";
import PurpleBall from "@/assets/PurpleBall";
import RedBall from "@/assets/RedBall";
import YellowBall from "@/assets/YellowBall";

export const STATUS_CONFIG = {
    PENDING: {
        label: "PENDENTE",
        icon: <YellowBall />,
        className: "text-[var(--color-text-yellow)]",
    },
    ACCEPTED: {
        label: "ACEITO",
        icon: <GreenBall />,
        className: "text-[var(--color-text-green)]",
    },
    OUT_FOR_DELIVERY: {
        label: "SAIU PARA ENTREGA",
        icon: <PurpleBall />,
        className: "text-[var(--color-text-purple)]",
    },
    DELIVERED: {
        label: "ENTREGUE",
        icon: <BlueBall />,
        className: "text-[var(--color-text-blue)]",
    },
    REJECTED: {
        label: "REJEITADO",
        icon: <RedBall />,
        className: "text-[var(--color-text-red)]",
    },
} as const;

export type OrderStatus = keyof typeof STATUS_CONFIG; // Tipagem para os status disponíveis

// Função para renderizar o status com base no STATUS_CONFIG
const renderStatusIcon = (status: string) => {
    const statusConfig = STATUS_CONFIG[status as OrderStatus];
    if (!statusConfig) return <span>❓ DESCONHECIDO</span>;

    return (
        <span className={`${statusConfig.className} flex items-center gap-2 whitespace-nowrap`}>
            {statusConfig.icon} {statusConfig.label}
        </span>
    );
};

export { renderStatusIcon };