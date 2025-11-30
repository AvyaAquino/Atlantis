import { Router } from 'express';
import { ClienteController } from '../controllers/ClienteController';
import { AcomodacaoController } from '../controllers/AcomodacaoController';
import { HospedagemController } from '../controllers/HospedagemController';

const router = Router();

const clienteController = new ClienteController();
const acomodacaoController = new AcomodacaoController();
const hospedagemController = new HospedagemController();

router.get('/', (req, res) => {
    res.send('API Atlantis rodando! 🌊');
});

// --- CLIENTES ---
router.get('/clientes', clienteController.listar);
router.post('/cliente', clienteController.cadastrar);
router.delete('/cliente/:id', clienteController.excluir);
router.put('/cliente/:id', clienteController.atualizar);

// --- ACOMODAÇÕES ---
router.get('/acomodacoes', acomodacaoController.listar);
router.post('/acomodacao', acomodacaoController.cadastrar);
router.delete('/acomodacao/:id', acomodacaoController.excluir);

// --- HOSPEDAGENS ---
router.get('/hospedagens', hospedagemController.listar);
router.post('/hospedagem', hospedagemController.checkIn);
router.delete('/hospedagem/:id', hospedagemController.checkOut);

export { router };