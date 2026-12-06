import { Request, Response } from "express";
import * as filmeService from "../services/filmeService";

export async function recuperarTodos(req: Request, res: Response) {
  try {
    const genero = req.query.genero ? String(req.query.genero) : undefined;
    let assistido: boolean | undefined = undefined;

    if (req.query.assistido === "true") assistido = true;
    if (req.query.assistido === "false") assistido = false;

    const filmes = await filmeService.recuperarTodos(genero, assistido);
    return res.status(200).json(filmes);
  } catch (erro) {
    return res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function recuperarPorId(req: Request, res: Response) {
  try {
    const filme = await filmeService.recuperarPorId(String(req.params.id));
    if (!filme) {
      return res.status(404).json({ mensagem: "Filme não encontrado" });
    }
    return res.status(200).json(filme);
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }
}

export async function cadastrar(req: Request, res: Response) {
  try {
    const { titulo, genero, ano, direcao, duracao, sinopse } = req.body;
    if (!titulo || !genero || ano === undefined || !direcao || !duracao || !sinopse) {
      return res.status(400).json({
        mensagem: "Campos obrigatórios: titulo, genero, ano, direcao, duracao e sinopse"
      });
    }

    const filme = await filmeService.cadastrar(req.body);
    return res.status(201).json(filme);
  } catch (erro) {
    return res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function atualizarPorId(req: Request, res: Response) {
  try {
    const filme = await filmeService.atualizarPorId(
      String(req.params.id),
      req.body
    );
    if (!filme) {
      return res.status(404).json({ mensagem: "Filme não encontrado" });
    }
    return res.status(200).json(filme);
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }
}

export async function removerPorId(req: Request, res: Response) {
  try {
    const filme = await filmeService.removerPorId(String(req.params.id));
    if (!filme) {
      return res.status(404).json({ mensagem: "Filme não encontrado" });
    }
    return res.status(204).send();
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }
}
