from fastapi import APIRouter, HTTPException
from app.models import TransacaoCriar, TransacaoResposta
from app.database import get_connection
from typing import List

router = APIRouter()

@router.post("/transacoes", response_model=TransacaoResposta)
def criar_transacao(transacao: TransacaoCriar):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO transacoes (descricao, valor, tipo, categoria, data) VALUES (%s, %s, %s, %s, %s)",
        (transacao.descricao, transacao.valor, transacao.tipo, transacao.categoria, transacao.data)
    )
    conn.commit()
    transacao_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return {**transacao.model_dump(), "id": transacao_id}

@router.get("/transacoes", response_model=List[TransacaoResposta])
def listar_transacoes():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM transacoes")
    transacoes = cursor.fetchall()
    cursor.close()
    conn.close()
    return transacoes

@router.get("/transacoes/{id}", response_model=TransacaoResposta)
def buscar_transacao(id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM transacoes WHERE id = %s", (id,))
    transacao = cursor.fetchone()
    cursor.close()
    conn.close()
    if not transacao:
        raise HTTPException(status_code=404, detail="Transação não encontrada")
    return transacao

@router.put("/transacoes/{id}", response_model=TransacaoResposta)
def atualizar_transacao(id: int, transacao: TransacaoCriar):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE transacoes SET descricao=%s, valor=%s, tipo=%s, categoria=%s, data=%s WHERE id=%s",
        (transacao.descricao, transacao.valor, transacao.tipo, transacao.categoria, transacao.data, id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {**transacao.model_dump(), "id": id}

@router.delete("/transacoes/{id}")
def deletar_transacao(id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM transacoes WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return {"mensagem": "Transação deletada com sucesso"}

@router.get("/saldo")
def get_saldo():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT SUM(valor) as total FROM transacoes WHERE tipo = 'receita'")
    receitas = cursor.fetchone()["total"] or 0
    cursor.execute("SELECT SUM(valor) as total FROM transacoes WHERE tipo = 'despesa'")
    despesas = cursor.fetchone()["total"] or 0
    cursor.close()
    conn.close()
    return {
        "receitas": receitas,
        "despesas": despesas,
        "saldo": receitas - despesas
    }

@router.get("/transacoes/categoria/{categoria}", response_model=List[TransacaoResposta])
def buscar_por_categoria(categoria: str):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM transacoes WHERE categoria = %s", (categoria,))
    transacoes = cursor.fetchall()
    cursor.close()
    conn.close()
    return transacoes