const TarefaRepository = require("../repositories/tarefaRepository");

class TarefaService {
  // Aceita filtros opcionais vindos da query string (ex.: ?concluida=true)
  static async listarTarefas(filtros = {}) {
    const filtrosTratados = {};

    if (filtros.concluida !== undefined) {
      // Converte string da query para booleano; valores inválidos disparam erro 400
      if (filtros.concluida === "true") {
        filtrosTratados.concluida = true;
      } else if (filtros.concluida === "false") {
        filtrosTratados.concluida = false;
      } else {
        throw {
          status: 400,
          message: 'O filtro "concluida" deve ser "true" ou "false"',
        };
      }
    }

    return await TarefaRepository.findAll(filtrosTratados);
  }

  static async buscarPorId(id) {
    return await TarefaRepository.findById(id);
  }

  static async criarTarefa(titulo, descricao) {
    if (!titulo) {
      throw { status: 400, message: 'O campo "titulo" é obrigatório' };
    }
    return await TarefaRepository.create(titulo, descricao);
  }

  static async atualizarCompleto(id, data) {
    if (!data.titulo) {
      throw { status: 400, message: 'O campo "titulo" é obrigatório' };
    }
    const tarefa = await TarefaRepository.update(id, data);
    if (!tarefa) {
      throw { status: 404, message: `Tarefa com ID ${id} não encontrada` };
    }
    return tarefa;
  }

  static async atualizarParcial(id, campos) {
    const tarefa = await TarefaRepository.updatePartial(id, campos);
    if (tarefa === null && Object.keys(campos).length === 0) {
      throw { status: 400, message: "Nenhum campo válido para atualizar" };
    }
    if (!tarefa) {
      throw { status: 404, message: `Tarefa com ID ${id} não encontrada` };
    }
    return tarefa;
  }

  static async deletarTarefa(id) {
    const tarefa = await TarefaRepository.delete(id);
    if (!tarefa) {
      throw { status: 404, message: `Tarefa com ID ${id} não encontrada` };
    }
    return tarefa;
  }
}

module.exports = TarefaService;
