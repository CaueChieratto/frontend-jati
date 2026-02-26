const PN_COLOR_MAP_TITLE: Record<string, string> = {
  PN80: "var(--green_tabela)",
  IRR: "var(--green_tabela)",
  DFF: "var(--green_tabela)",
  PN125: "var(--blue_tabela)",
};

const PN_COLOR_MAP_DADOS: Record<string, string> = {
  PN80: "var(--light_green_tabela)",
  IRR: "var(--light_green_tabela)",
  DFF: "var(--light_green_tabela)",
  PN125: "var(--light_blue_tabela)",
};

const DEFAULT_COLOR_TITLE = "var(--brown_tabela)";
const DEFAULT_COLOR_DADOS = "var(--light_brown_tabela)";
const EMPTY_COLOR = "#F5F6FA";

export const getPnStyle = (pn: string) => {
  if (!pn) {
    return {
      titleColor: EMPTY_COLOR,
      dadosColor: EMPTY_COLOR,
    };
  }

  return {
    titleColor: PN_COLOR_MAP_TITLE[pn] ?? DEFAULT_COLOR_TITLE,
    dadosColor: PN_COLOR_MAP_DADOS[pn] ?? DEFAULT_COLOR_DADOS,
  };
};
