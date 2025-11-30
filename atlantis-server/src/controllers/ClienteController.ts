import { Request, Response } from 'express';
import { prisma } from '../database/prisma';

export class ClienteController {
    
    async listar(req: Request, res: Response) {
        try {
            const clientes = await prisma.cliente.findMany({
                where: {
                    titularId: null 
                },
                include: {
                    endereco: true,
                    telefones: true,
                    documentos: true,
                    dependentes: true,
                    titular: true
                }
            });
            res.json(clientes);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao buscar clientes' });
        }
    }

    async cadastrar(req: Request, res: Response) {
        const { nome, nomeSocial, dataNascimento, endereco, telefones, documentos, dependentes } = req.body;

        console.log("--- TENTANDO CADASTRAR CLIENTE ---");
        console.log("Nome:", nome);
        console.log("Dependentes recebidos:", dependentes);

        try {
            const dependentesParaCriar = dependentes && dependentes.length > 0 ? dependentes.map((dep: any) => ({
                nome: dep.nome,
                nomeSocial: dep.nomeSocial,
                dataNascimento: new Date(dep.dataNascimento),
                
                endereco: { 
                    create: { ...endereco }
                },
                telefones: {
                    create: telefones 
                }
            })) : undefined;

            const novoCliente = await prisma.cliente.create({
                data: {
                    nome,
                    nomeSocial,
                    dataNascimento: new Date(dataNascimento),
                    endereco: { create: endereco },
                    telefones: { create: telefones },
                    documentos: { create: documentos },
                    
                    dependentes: {
                        create: dependentesParaCriar
                    }
                }
            });
            
            res.status(201).json(novoCliente);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erro ao cadastrar cliente' });
        }
    }

    async excluir(req: Request, res: Response) {
        const { id } = req.params;
        try {
            await prisma.cliente.delete({
                where: { id: Number(id) }
            });
            res.status(200).json({ message: 'Cliente excluído com sucesso' });
        } catch (error) {
            res.status(500).json({ error: 'Erro ao excluir cliente' });
        }
    }
    
    async atualizar(req: Request, res: Response) {
        const { id } = req.params;
        const { nome, nomeSocial, dataNascimento, endereco, telefones, dependentes } = req.body;
        
        try {
            const dependentesParaCriar = dependentes && dependentes.length > 0 ? dependentes.map((dep: any) => ({
                nome: dep.nome,
                nomeSocial: dep.nomeSocial,
                dataNascimento: new Date(dep.dataNascimento),
                endereco: { create: { ...endereco } },
                telefones: { create: telefones }
            })) : [];

            const clienteAtualizado = await prisma.cliente.update({
                where: { id: Number(id) },
                data: {
                    nome,
                    nomeSocial,
                    dataNascimento: new Date(dataNascimento),

                    endereco: {
                        update: {
                            rua: endereco.rua,
                            bairro: endereco.bairro,
                            cidade: endereco.cidade,
                            estado: endereco.estado,
                            pais: endereco.pais,
                            codigoPostal: endereco.codigoPostal
                        }
                    },

                    telefones: {
                        deleteMany: {}, 
                        create: telefones
                    },

                    dependentes: {
                        create: dependentesParaCriar
                    }
                }
            });
            res.json(clienteAtualizado);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erro ao atualizar cliente' });
        }
    }
}