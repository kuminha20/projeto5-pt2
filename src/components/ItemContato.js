import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { removerContato, definirContatoEditando } from '../redux/contatosSlice';

const Card = styled.div`
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-left: 5px solid #667eea;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  }
`;

const NomeContato = styled.h3`
  color: #333;
  margin-bottom: 15px;
  font-size: 1.2rem;
  word-break: break-word;
`;

const CampoInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  font-size: 0.95rem;
  color: #555;

  svg {
    color: #667eea;
    font-size: 1.1rem;
  }

  a, a:visited {
    color: #667eea;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const BotoesContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 2px solid rgba(255, 255, 255, 0.5);
`;

const Botao = styled.button`
  flex: 1;
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &.editar {
    background: #667eea;
    color: white;

    &:hover {
      background: #5568d3;
      transform: scale(1.05);
    }
  }

  &.remover {
    background: #e74c3c;
    color: white;

    &:hover {
      background: #c0392b;
      transform: scale(1.05);
    }
  }

  &:active {
    transform: scale(0.98);
  }
`;

function ItemContato({ contato }) {
  const dispatch = useDispatch();

  const handleEditar = () => {
    dispatch(definirContatoEditando(contato));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemover = () => {
    if (window.confirm(`Tem certeza que deseja remover ${contato.nome}?`)) {
      dispatch(removerContato(contato.id));
    }
  };

  const formatarTelefone = (telefone) => {
    const apenasNumeros = telefone.replace(/\D/g, '');
    if (apenasNumeros.length === 11) {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 7)}-${apenasNumeros.slice(7)}`;
    } else if (apenasNumeros.length === 10) {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 6)}-${apenasNumeros.slice(6)}`;
    }
    return telefone;
  };

  return (
    <Card>
      <NomeContato>👤 {contato.nome}</NomeContato>
      <CampoInfo>
        <span>📧</span>
        <a href={`mailto:${contato.email}`}>{contato.email}</a>
      </CampoInfo>
      <CampoInfo>
        <span>📞</span>
        <a href={`tel:${contato.telefone.replace(/\D/g, '')}`}>
          {formatarTelefone(contato.telefone)}
        </a>
      </CampoInfo>
      <BotoesContainer>
        <Botao className="editar" onClick={handleEditar}>
          ✏️ Editar
        </Botao>
        <Botao className="remover" onClick={handleRemover}>
          🗑️ Remover
        </Botao>
      </BotoesContainer>
    </Card>
  );
}

export default ItemContato;
