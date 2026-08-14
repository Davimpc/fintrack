import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getTransacoes = () => api.get("/transacoes");
export const criarTransacao = (dados) => api.post("/transacoes", dados);
export const atualizarTransacao = (id, dados) =>
  api.put(`/transacoes/${id}`, dados);
export const deletarTransacao = (id) => api.delete(`/transacoes/${id}`);
export const getSaldo = () => api.get("/saldo");
