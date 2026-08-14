import React, { useState } from "react";
import { criarTransacao } from "../api";

function TransacaoForm({ onTransacaoCriada }) {
  const [form, setForm] = useState({
    descricao: "",
    valor: "",
    tipo: "receita",
    categoria: "",
    data: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await criarTransacao({ ...form, valor: parseFloat(form.valor) });
    setForm({
      descricao: "",
      valor: "",
      tipo: "receita",
      categoria: "",
      data: "",
    });
    onTransacaoCriada();
  };

  return (
    <div>
      <h2>Nova Transação</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="descricao"
          placeholder="Descrição"
          value={form.descricao}
          onChange={handleChange}
          required
        />
        <input
          name="valor"
          placeholder="Valor"
          type="number"
          value={form.valor}
          onChange={handleChange}
          required
        />
        <select name="tipo" value={form.tipo} onChange={handleChange}>
          <option value="receita">Receita</option>
          <option value="despesa">Despesa</option>
        </select>
        <input
          name="categoria"
          placeholder="Categoria"
          value={form.categoria}
          onChange={handleChange}
          required
        />
        <input
          name="data"
          type="date"
          value={form.data}
          onChange={handleChange}
          required
        />
        <button type="submit">Adicionar</button>
      </form>
    </div>
  );
}

export default TransacaoForm;
