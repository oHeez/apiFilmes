import { Schema, model } from "mongoose";

// Interface baseada na entidade Filme do aplicativo CopiFlix
export interface IFilme {
  titulo: string;
  genero: string;
  ano: number;
  direcao: string;
  duracao: string;
  sinopse: string;
  imagem?: string;
  assistido: boolean;
}

const filmeSchema = new Schema<IFilme>({
  titulo: String,
  genero: String,
  ano: Number,
  direcao: String,
  duracao: String,
  sinopse: String,
  imagem: String,
  assistido: { type: Boolean, default: false }
});

export const Filme = model<IFilme>("Filme", filmeSchema, "filmes");
