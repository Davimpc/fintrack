import React from "react";
import { deletarTransacao } from "../api";

function TransacaoLista({ transacoes, onTransacaoAtualizada }) {
  const handleDeletar = async (id) => {
    await deletarTransacao(id);
    onTransacaoAtualizada();
  };

  if (transacoes.length === 0) return <p>Nenhuma transação encontrada.</p>;

  return (
    <div>
      <h2>Transações</h2>
      {transacoes.map((t) => (
        <div key={t.id}>
          <span>
            {t.data} — {t.descricao} — {t.categoria} — R$ {t.valor.toFixed(2)} (
            {t.tipo})
          </span>
          <button onClick={() => handleDeletar(t.id)}>Deletar</button>
        </div>
      ))}
    </div>
  );
}

export default TransacaoLista;
