import mongoose, { Document, Schema } from "mongoose";

export interface ISerie extends Document {
  nome: string;
  descricao: string;
  genero: string;
  ano: number;
  capa: string;
  createdAt: Date;
  updatedAt: Date;
}

const SerieSchema = new Schema<ISerie>(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
    },
    descricao: {
      type: String,
      required: true,
      trim: true,
    },
    genero: {
      type: String,
      required: true,
      trim: true,
    },
    ano: {
      type: Number,
      required: true,
    },
    capa: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Serie = mongoose.model<ISerie>("Serie", SerieSchema);