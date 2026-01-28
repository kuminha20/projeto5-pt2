import React from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import FormularioContato from './components/FormularioContato';
import ListaContatos from './components/ListaContatos';

const Container = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  color: white;
  margin-bottom: 40px;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  }

  p {
    font-size: 1.1rem;
    opacity: 0.9;
  }
`;

function App() {
  const contatoEditando = useSelector(state => state.contatos.contatoEditando);

  return (
    <Container>
      <Header>
        <h1>📇 Lista de Contatos</h1>
        <p>Gerencie seus contatos de forma fácil e rápida</p>
      </Header>
      <FormularioContato />
      <ListaContatos />
    </Container>
  );
}

export default App;
