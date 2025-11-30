export const NomeAcomodacao = {
    CasalSimples: "Acomodação simples para casal",
    FamiliaSimples: "Acomodação para família com até duas crianças",
    FamiliaMais: "Acomodação para família com até cinco crianças",
    FamiliaSuper: "Acomodação para até duas famílias, casal e três crianças cada",
    SolteiroSimples: "Acomodação simples para solteiro(a)",
    SolteiroMais: "Acomodação com garagem para solteiro(a)"
} as const;

export type NomeAcomodacao = typeof NomeAcomodacao[keyof typeof NomeAcomodacao];