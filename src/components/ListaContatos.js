import React from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import ItemContato from './ItemContato';

const ListaContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
`;

const Titulo = styled.h2`
  color: #667eea;
  margin-bottom: 20px;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 10px;

  span {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 50%;
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
  }
`;

const MensagemVazia = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #999;

  p {
    font-size: 1.1rem;
    margin-bottom: 10px;
  }

  small {
    font-size: 0.95rem;
    color: #bbb;
  }
`;

const ContatosGrade = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

function ListaContatos() {
  const contatos = useSelector(state => state.contatos.lista);

  if (contatos.length === 0) {
    return (
      <ListaContainer>
        <Titulo>
          <span>📱</span>
          Contatos
        </Titulo>
        <MensagemVazia>
          <p>Nenhum contato cadastrado</p>
          <small>Adicione seu primeiro contato usando o formulário acima</small>
        </MensagemVazia>
      </ListaContainer>
    );
  }

  return (
    <ListaContainer>
      <Titulo>
        <span>📱</span>
        Contatos ({contatos.length})
      </Titulo>
      <ContatosGrade>
        {contatos.map(contato => (
          <ItemContato key={contato.id} contato={contato} />
        ))}
      </ContatosGrade>
    </ListaContainer>
  );
}

export default ListaContatos;
