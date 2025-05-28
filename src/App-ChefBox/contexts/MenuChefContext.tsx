import { ChefMenuDto } from "@/interfaces/chefMenu";
import { GetChefMenu } from "@/services/menuService";
import React, { createContext } from "react";

interface ChefMenuContextType {
    fetchChefMenu: (chefId: string) => void;
    chefMenuData: ChefMenuDto | null;
};

const ChefMenuContext = createContext<ChefMenuContextType | undefined>(undefined);


export const ChefMenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [chefMenuData, setChefMenuData] = React.useState<ChefMenuDto | null>(null);

    async function fetchChefMenu(chefId: string) {
        const data: ChefMenuDto = await GetChefMenu(chefId);
        setChefMenuData(data);
    }


    return (
        <ChefMenuContext.Provider value={{fetchChefMenu, chefMenuData}}>
            {children}
        </ChefMenuContext.Provider>
    );
}

export const useChefMenuContext = (): ChefMenuContextType => {
    const context = React.useContext(ChefMenuContext);
    if (!context) {
        throw new Error("useChefMenuContext deve ser usado dentro de um ChefMenuProvider");
    }
    return context;
};