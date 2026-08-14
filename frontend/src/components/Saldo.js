import React from "react";

function Saldo({ saldo }) {
  if (!saldo) return <p>Carregando saldo...</p>;

  return (
    <div>
      <h2>Resumo Financeiro</h2>
      <p>Receitas: R$ {saldo.receitas.toFixed(2)}</p>
      <p>Despesas: R$ {saldo.despesas.toFixed(2)}</p>
      <p>Saldo: R$ {saldo.saldo.toFixed(2)}</p>
    </div>
  );
}

export default Saldo;
