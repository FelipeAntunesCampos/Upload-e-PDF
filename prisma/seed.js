import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Resetando tabela exemplo...');

    // Limpa a tabela para evitar duplicatas ao rodar o seed novamente
    await prisma.exemplo.deleteMany();

    console.log('📦 Inserindo novos registros (sem fotos)...');

    await prisma.exemplo.createMany({
        data: [
            { 
                nome: 'João Silva', 
                escola: 'Escola Técnica Estadual', 
                turma: '3º A IT'
            },
            { 
                nome: 'Maria Oliveira', 
                escola: 'Colégio Alpha', 
                turma: '2º B'
            },
            { 
                nome: 'Carlos Souza', 
                escola: 'Escola Municipal Central', 
                turma: '1º C'
            },
            { 
                nome: 'Ana Costa', 
                escola: 'Instituto Federal', 
                turma: '4º Ano'
            },
        ],
    });

    console.log('✅ Seed concluído com sucesso!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });