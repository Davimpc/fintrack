import React, { useEffect, useState } from "react";
import { getTransacoes, getSaldo } from "./api";
import Saldo from "./components/Saldo";
import TransacaoForm from "./components/TransacaoForm";
import TransacaoLista from "./components/TransacaoLista";

function App() {
  const [transacoes, setTransacoes] = useState([]);
  const [saldo, setSaldo] = useState(null);

  const carregarTransacoes = async () => {
    const resposta = await getTransacoes();
    setTransacoes(resposta.data);
  };

  const carregarSaldo = async () => {
    const resposta = await getSaldo();
    setSaldo(resposta.data);
  };

  const atualizar = async () => {
    await carregarTransacoes();
    await carregarSaldo();
  };

  useEffect(() => {
    atualizar();
  }, []);

  return (
    <div>
      <h1>FinTrack</h1>
      <Saldo saldo={saldo} />
      <TransacaoForm onTransacaoCriada={atualizar} />
      <TransacaoLista
        transacoes={transacoes}
        onTransacaoAtualizada={atualizar}
      />
    </div>
  );
}

export default App;
