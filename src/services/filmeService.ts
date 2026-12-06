import { Filme, IFilme } from "../models/Filme";

export function recuperarTodos(genero?: string, assistido?: boolean) {
  const filtro: { genero?: string; assistido?: boolean } = {};
  if (genero) filtro.genero = genero;
  if (assistido !== undefined) filtro.assistido = assistido;
  return Filme.find(filtro);
}

export function recuperarPorId(id: string) {
  return Filme.findById(id);
}

export function cadastrar(dados: IFilme) {
  return Filme.create(dados);
}

export function atualizarPorId(id: string, dados: IFilme) {
  // { new: true } devolve o documento já atualizado
  return Filme.findByIdAndUpdate(id, dados, { new: true });
}

export function removerPorId(id: string) {
  return Filme.findByIdAndDelete(id);
}
