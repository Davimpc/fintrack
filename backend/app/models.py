from pydantic import BaseModel
from datetime import date
from typing import Optional

class TransacaoBase(BaseModel):
    descricao: str
    valor: float
    tipo: str
    categoria: str
    data: date

class TransacaoCriar(TransacaoBase):
    pass

class TransacaoResposta(TransacaoBase):
    id: int

    class Config:
        from_attributes = True
