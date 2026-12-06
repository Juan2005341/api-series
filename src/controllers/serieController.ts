import { Request, Response } from "express";
import mongoose from "mongoose";
import { SerieService } from "../services/serieService";

const serieService = new SerieService();

function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

function extrairId(req: Request): string {
  const { id } = req.params;
  return Array.isArray(id) ? id[0] : String(id);
}

export class SerieController {
  async listar(req: Request, res: Response): Promise<Response> {
    try {
      const series = await serieService.listarTodas();
      return res.status(200).json(series);
    } catch (error) {
      return res.status(500).json({ erro: "Erro ao listar as séries" });
    }
  }

  async buscarPorId(req: Request, res: Response): Promise<Response> {
    try {
      const id = extrairId(req);

      if (!isValidObjectId(id)) {
        return res.status(400).json({ erro: "ID inválido" });
      }

      const serie = await serieService.buscarPorId(id);

      if (!serie) {
        return res.status(404).json({ erro: "Série não encontrada" });
      }

      return res.status(200).json(serie);
    } catch (error) {
      return res.status(500).json({ erro: "Erro ao buscar a série" });
    }
  }

  async criar(req: Request, res: Response): Promise<Response> {
    try {
      const { nome, descricao, genero, ano, capa } = req.body;

      if (!nome || !descricao || !genero || ano === undefined || !capa) {
        return res.status(400).json({
          erro: "Os campos nome, descricao, genero, ano e capa são obrigatórios",
        });
      }

      const novaSerie = await serieService.criar({
        nome,
        descricao,
        genero,
        ano: Number(ano),
        capa,
      });

      return res.status(201).json(novaSerie);
    } catch (error) {
      return res.status(500).json({ erro: "Erro ao criar a série" });
    }
  }

  async atualizar(req: Request, res: Response): Promise<Response> {
    try {
      const id = extrairId(req);

      if (!isValidObjectId(id)) {
        return res.status(400).json({ erro: "ID inválido" });
      }

      const dadosAtualizados = { ...req.body };
      if (dadosAtualizados.ano !== undefined) {
        dadosAtualizados.ano = Number(dadosAtualizados.ano);
      }

      const serieAtualizada = await serieService.atualizar(id, dadosAtualizados);

      if (!serieAtualizada) {
        return res.status(404).json({ erro: "Série não encontrada" });
      }

      return res.status(200).json(serieAtualizada);
    } catch (error) {
      return res.status(500).json({ erro: "Erro ao atualizar a série" });
    }
  }

  async remover(req: Request, res: Response): Promise<Response> {
    try {
      const id = extrairId(req);

      if (!isValidObjectId(id)) {
        return res.status(400).json({ erro: "ID inválido" });
      }

      const serieRemovida = await serieService.remover(id);

      if (!serieRemovida) {
        return res.status(404).json({ erro: "Série não encontrada" });
      }

      return res.status(200).json({ mensagem: "Série removida com sucesso" });
    } catch (error) {
      return res.status(500).json({ erro: "Erro ao remover a série" });
    }
  }
}