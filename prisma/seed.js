import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.movie.createMany({
        data: [
            {
                titulo: 'O Poderoso Chefão',
                descricao:
                    'O patriarca envelhecido de uma dinastia do crime organizado transfere o controle de seu império clandestino para seu filho relutante.',
                duracao: 175,
                genero: 'Suspense',
                nota: 9.2,
            },
            {
                titulo: 'Interestelar',
                descricao:
                    'Uma equipe de exploradores viaja através de um buraco de minhoca no espaço na tentativa de garantir a sobrevivência da humanidade.',
                duracao: 169,
                genero: 'Ficção Científica',
                nota: 8.7,
            },
            {
                titulo: 'Parasita',
                descricao:
                    'A discriminação social ganha novos contornos quando a família de Ki-taek começa a trabalhar na luxuosa casa dos Park.',
                duracao: 132,
                genero: 'Drama',
                nota: 8.5,
            },
            {
                titulo: 'Batman: O Cavaleiro das Trevas',
                descricao:
                    'Quando a ameaça conhecida como Coringa surge de seu passado, ela causa estragos e caos no povo de Gotham.',
                duracao: 152,
                genero: 'Ação',
                nota: 9.0,
            },
            {
                titulo: 'A Viagem de Chihiro',
                descricao:
                    'Uma menina de dez anos entra no mundo dos deuses e espíritos, onde seus pais são transformados em porcos.',
                duracao: 125,
                genero: 'Animação',
                nota: 8.6,
            },
            {
                titulo: 'Pulp Fiction: Tempo de Violência',
                descricao:
                    'As vidas de dois assassinos, um boxeador, a esposa de um gângster e dois bandidos se entrelaçam em quatro histórias de violência e redenção.',
                duracao: 154,
                genero: 'Suspense',
                nota: 8.9,
            },
            {
                titulo: 'O Iluminado',
                descricao:
                    'Uma família isolada em um hotel de inverno é perseguida por uma presença sinistra e pela loucura do pai.',
                duracao: 146,
                genero: 'Terror',
                nota: 8.4,
                disponibilidade: true,
            },
            {
                titulo: 'Clube da Luta',
                descricao:'Um trabalhador de escritório insone e um fabricante de sabão carismático criam um clube de luta underground que evolui para algo muito maior.',
                duracao: 139,
                genero: 'Drama',
                nota: 8.8,
            },
            {
                titulo: 'Matrix',
                descricao:
                    'Um hacker descobre que a realidade que ele conhece é uma simulação criada por máquinas para escravizar a humanidade.',
                duracao: 136,
                genero: 'Ficção Científica',
                nota: 8.7,
            },
            {
                titulo: 'Cidade de Deus',
                descricao:
                    'Nas favelas do Rio de Janeiro, os caminhos de dois rapazes divergem: um se torna fotógrafo e o outro traficante de drogas.',
                duracao: 130,
                genero: 'Suspense',
                nota: 8.6,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
