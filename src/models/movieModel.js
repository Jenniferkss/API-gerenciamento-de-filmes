import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.movie.create({ data });
};

export const findAll = async (filters = {}) => {
    const { titulo, descricao, genero } = filters;
    const where = {};

    if (titulo) {
        where.titulo = { contains: titulo, mode: 'insensitive' };
    }

    if (descricao) {
        where.descricao = { contains: descricao, mode: 'insensitive' };
    }

    if (genero) {
        where.genero = genero;
    }

    return await prisma.movie.findMany({
        where,
        orderBy: { id: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.movie.findUnique({
        where: { id: parseInt(id) },
    });
};
export const findByTitulo = async (titulo) => {
    return await prisma.movie.findUnique({
        where: { titulo: titulo },
    });
};


export const update = async (id, data) => {
    return await prisma.movie.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.movie.delete({
        where: { id: parseInt(id) },
    });
};
