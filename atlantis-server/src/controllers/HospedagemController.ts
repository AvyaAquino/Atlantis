import { Request, Response } from 'express';
import { prisma } from '../database/prisma';

export class HospedagemController {
    
    async listar(req: Request, res: Response) {
        try {
            const hospedagens = await prisma.hospedagem.findMany({
                include: {
                    cliente: true,   
                    acomodacao: true  
                }
            });
            res.json(hospedagens);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao buscar hospedagens' });
        }
    }

    async checkIn(req: Request, res: Response) {
        const { clienteId, acomodacaoId } = req.body;

        try {
            const novaHospedagem = await prisma.hospedagem.create({
                data: {
                    clienteId: Number(clienteId),
                    acomodacaoId: Number(acomodacaoId),
                    status: 'Ativa'
                }
            });
            res.status(201).json(novaHospedagem);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erro ao realizar check-in' });
        }
    }

    async checkOut(req: Request, res: Response) {
        const { id } = req.params;
        try {
            await prisma.hospedagem.delete({
                where: { id: Number(id) }
            });
            res.status(200).json({ message: 'Check-out realizado com sucesso' });
        } catch (error) {
            res.status(500).json({ error: 'Erro ao realizar check-out' });
        }
    }
}