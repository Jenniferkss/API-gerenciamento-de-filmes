import { json } from "express";
import * as model from "../models/movieModel.js";

export const getAll = async (req, res) => {
  try {
    const movies = await model.findAll(req.query);

    if (!movies || movies.length === 0) {
      return res.status(200).json({
        message: "Nenhum registro encontrado.",
      });
    }
    res.json(movies);
  } catch (error) {
    console.error("Erro ao buscar:", error);
    res.status(500).json({ error: "Erro ao buscar registros" });
  }
};

export const create = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        error: "Corpo da requisição vazio. Envie os dados do exemplo!",
      });
    }

    const { titulo, descricao, duracao, genero, nota, disponibilidade } =
      req.body;
    const generosPermitidos = [
      "Ação",
      "Drama",
      "Comédia",
      "Terror",
      "Romance",
      "Animação",
      "Ficção Científica",
      "Suspense",
    ];

    if (!titulo || titulo.length < 3)
      return res
        .status(400)
        .json({
          error:
            "O titulo é obrigatório e deve conter no minimo 3 caracteres!",
        });
    if (!duracao || duracao <= 0)
      return res
        .status(400)
        .json({
          error:
            "A duracao é obrigatório e deve ser um número inteiro positivo!",
        });
    if (duracao > 300)
      return res
        .status(400)
        .json({
          error:
            "Filmes com duração superior a 300 minutos não podem ser cadastrados.",
        });
    if (!genero || !generosPermitidos.includes(genero))
      return res
        .status(400)
        .json({ error: "O genero é obrigatório e deve ser um dos seguintes valores: Ação, Drama, Comédia, Terror, Romance, Animação, Ficção Científica ou Suspense.!" });
    if (!descricao || descricao.length < 10)
      return res
        .status(400)
        .json({
          error:
            "A descrição é obrigatória e deve conter no minimo 10 caracteres!",
        });
        if (nota < 0 || nota > 10) return res.status(400).json({
            error: 'A nota deve estar entre 0 e 10'
        });

const filmeExistente = await model.findByTitulo(titulo);
if (filmeExistente) return res.status(400).json ({
    error: 'Não é permitido cadastrar filmes com título duplicado.'
})

    const data = await model.create({
      titulo,
      descricao,
      duracao,
      genero,
      nota,
      disponibilidade : true,
    });

    res.status(201).json({
      message: "Registro cadastrado com sucesso!",
      data,
    });
  } catch (error) {
    console.error("Erro ao criar:", error);
    res
      .status(500)
      .json({ error: "Erro interno no servidor ao salvar o registro." });
  }
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res
        .status(400)
        .json({ error: "O ID enviado não é um número válido." });
    }

    const data = await model.findById(id);
    if (!data) {
      return res.status(404).json({ error: "Registro não encontrado." });
    }
    res.json({ data });
  } catch (error) {
    console.error("Erro ao buscar:", error);
    res.status(500).json({ error: "Erro ao buscar registro" });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        error: "Corpo da requisição vazio. Envie os dados do exemplo!",
      });
    }

    if (isNaN(id)) return res.status(400).json({ error: "ID inválido." });

    const exists = await model.findById(id);
    if (!exists) {
      return res
        .status(404)
        .json({ error: "Registro não encontrado para atualizar." });
    }
    if (exists.disponibilidade === false) return res.status(400),json({
        error:'Filmes indisponiveis nao podem ser atualizados.'
    })

    const data = await model.update(id, req.body);
    res.json({
      message: `O registro "${data.titulo}" foi atualizado com sucesso!`,
      data,
    });
  } catch (error) {
    console.error("Erro ao atualizar:", error);
    res.status(500).json({ error: "Erro ao atualizar registro" });
  }
};

export const remove = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) return res.status(400).json({ error: "ID inválido." });

    const exists = await model.findById(id);
    if (!exists) {
      return res
        .status(404)
        .json({ error: "Registro não encontrado para deletar." });
    }

    await model.remove(id);
    res.json({
      message: `O registro "${exists.titulo}" foi deletado com sucesso!`,
      deletado: exists,
    });
  } catch (error) {
    console.error("Erro ao deletar:", error);
    res.status(500).json({ error: "Erro ao deletar registro" });
  }
  if (exists.nota >= 9) return res.status(400).json ({
    error: 'Filmes com nota superior ou igual a 9 não podem ser deletados!'
  })
};

export const getFiltered = async (req, res) => {
  try {
    const { titulo, genero, disponibilidade, minNota, maxDuracao } = req.query;

 
    let filmes = await model.findAll(); 

     filmes = filmes.map(f => ({
      ...f,
      nota: Number(f.nota),
      duracao: Number(f.duracao)
    }));

    if (titulo) {
      filmes = filmes.filter(f => 
        f.titulo.toLowerCase().includes(titulo.toLowerCase())
      );
    }

    if (genero) {
      filmes = filmes.filter(f => f.genero === genero);
    }

    if (disponibilidade) {
      const dispo = disponibilidade === 'true';
      filmes = filmes.filter(f => f.disponibilidade === dispo);
    }

   if (minNota) {
      const min = Number(minNota);
      filmes = filmes.filter(f => f.nota >= min);
    }
if (maxDuracao) {
      const max = Number(maxDuracao);
      filmes = filmes.filter(f => f.duracao <= max);
    }

    if (!filmes || filmes.length === 0) {
      return res.status(200).json({ message: "Nenhum registro encontrado." });
    }

    res.json(filmes);
  } catch (error) {
    console.error("Erro ao buscar filmes filtrados:", error);
    res.status(500).json({ error: 'Erro ao buscar filmes' });
  }
};

