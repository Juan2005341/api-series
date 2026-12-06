import { Serie, ISerie } from "../models/Serie";

export interface CreateSerieInput {
  nome: string;
  descricao: string;
  genero: string;
  ano: number;
  capa: string;
}

export type UpdateSerieInput = Partial<CreateSerieInput>;

export class SerieService {
  async listarTodas(): Promise<ISerie[]> {
    return await Serie.find().sort({ createdAt: -1 });
  }

  async buscarPorId(id: string): Promise<ISerie | null> {
    return await Serie.findById(id);
  }

  async criar(dados: CreateSerieInput): Promise<ISerie> {
    const novaSerie = new Serie(dados);
    return await novaSerie.save();
  }

  async atualizar(id: string, dados: UpdateSerieInput): Promise<ISerie | null> {
    return await Serie.findByIdAndUpdate(id, dados, {
      new: true,
      runValidators: true,
    });
  }

  async remover(id: string): Promise<ISerie | null> {
    return await Serie.findByIdAndDelete(id);
  }
}