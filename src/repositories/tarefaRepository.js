const pool = require("../config/pg");
const Tarefa = require("../models/Tarefa");

class TarefaRepository {
  // Lista todas as tarefas, podendo filtrar opcionalmente por status (concluida)
  static async findAll(filtros = {}) {
    let query = "SELECT * FROM tarefas";
    const values = [];

    if (filtros.concluida !== undefined) {
      query += " WHERE concluida = $1";
      values.push(filtros.concluida);
    }

    query += " ORDER BY data_criacao DESC";

    const result = await pool.query(query, values);
    return result.rows.map(Tarefa.fromRow);
  }

  static async findById(id) {
    const result = await pool.query("SELECT * FROM tarefas WHERE id = $1", [id]);
    return result.rows[0] ? Tarefa.fromRow(result.rows[0]) : null;
  }

  static async create(titulo, descricao = null) {
    const result = await pool.query(
      "INSERT INTO tarefas (titulo, descricao) VALUES ($1, $2) RETURNING *",
      [titulo, descricao]
    );
    return Tarefa.fromRow(result.rows[0]);
  }

  static async update(id, data) {
    const { titulo, descricao = null, concluida } = data;
    const result = await pool.query(
      `UPDATE tarefas
         SET titulo = $1, descricao = $2, concluida = $3
       WHERE id = $4
       RETURNING *`,
      [titulo, descricao, concluida, id]
    );
    return result.rows[0] ? Tarefa.fromRow(result.rows[0]) : null;
  }

  static async updatePartial(id, fields) {
    const camposPermitidos = ["titulo", "descricao", "concluida"];
    const updates = [];
    const values = [];
    let paramCount = 1;

    for (const [campo, valor] of Object.entries(fields)) {
      if (camposPermitidos.includes(campo) && valor !== undefined) {
        updates.push(`${campo} = $${paramCount}`);
        values.push(valor);
        paramCount++;
      }
    }

    if (updates.length === 0) return null;

    values.push(id);
    const query = `UPDATE tarefas SET ${updates.join(", ")} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    return result.rows[0] ? Tarefa.fromRow(result.rows[0]) : null;
  }

  static async delete(id) {
    const result = await pool.query(
      "DELETE FROM tarefas WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0] ? Tarefa.fromRow(result.rows[0]) : null;
  }
}

module.exports = TarefaRepository;
