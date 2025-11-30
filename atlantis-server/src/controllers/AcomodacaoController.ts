import { Request, Response } from 'express';
import { prisma } from '../database/prisma';

export class AcomodacaoController {
    
    async listar(req: Request, res: Response) {
        try {
            const acomodacoes = await prisma.acomodacao.findMany();
            res.json(acomodacoes);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao buscar acomodações' });
        }
    }

    async cadastrar(req: Request, res: Response) {
        const { nomeAcomodacao, camaSolteiro, camaCasal, suite, climatizacao, garagem } = req.body;

        try {
            const novaAcomodacao = await prisma.acomodacao.create({
                data: {
                    nomeAcomodacao,
                    camaSolteiro,
                    camaCasal,
                    suite,
                    climatizacao,
                    garagem
                }
            });
            res.status(201).json(novaAcomodacao);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao cadastrar acomodação' });
        }
    }

    async excluir(req: Request, res: Response) {
        const { id } = req.params;
        try {
            await prisma.acomodacao.delete({
                where: { id: Number(id) }
            });
            res.status(200).json({ message: 'Acomodação excluída com sucesso' });
        } catch (error) {
            res.status(500).json({ error: 'Erro ao excluir acomodação' });
        }
    }
}