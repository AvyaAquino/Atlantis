export const TipoDocumento = {
    CPF: 'Cadastro de Pessoas Física',
    RG: 'Registro Geral',
    Passaporte: 'Passaporte'
} as const;

export type TipoDocumento = typeof TipoDocumento[keyof typeof TipoDocumento];