import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import {
  adicionarContato,
  atualizarContato,
  limparContatoEditando,
} from '../redux/contatosSlice';

const FormularioContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  backdrop-filter: blur(4px);
`;

const Titulo = styled.h2`
  color: #667eea;
  margin-bottom: 20px;
  font-size: 1.5rem;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;

  &.full {
    grid-column: 1 / -1;
  }
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  font-size: 0.95rem;
`;

const Input = styled.input`
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &::placeholder {
    color: #999;
  }
`;

const BotoesContainer = styled.div`
  grid-column: 1 / -1;
  display: flex;
  gap: 10px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Botao = styled.button`
  padding: 12px 30px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &.adicionar {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }

    &:active {
      transform: translateY(0);
    }
  }

  &.cancelar {
    background: #e0e0e0;
    color: #333;

    &:hover {
      background: #d0d0d0;
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

function FormularioContato() {
  const dispatch = useDispatch();
  const contatoEditando = useSelector(state => state.contatos.contatoEditando);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
  });

  const [erros, setErros] = useState({});

  useEffect(() => {
    if (contatoEditando) {
      setFormData({
        nome: contatoEditando.nome,
        email: contatoEditando.email,
        telefone: contatoEditando.telefone,
      });
    }
  }, [contatoEditando]);

  const validarFormulario = () => {
    const novosErros = {};

    if (!formData.nome.trim()) {
      novosErros.nome = 'Nome é obrigatório';
    }

    if (!formData.email.trim()) {
      novosErros.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      novosErros.email = 'E-mail inválido';
    }

    if (!formData.telefone.trim()) {
      novosErros.telefone = 'Telefone é obrigatório';
    } else if (!/^\d{10,11}$/.test(formData.telefone.replace(/\D/g, ''))) {
      novosErros.telefone = 'Telefone deve ter 10 ou 11 dígitos';
    }

    return novosErros;
  };

  const formatarTelefonInput = (valor) => {
    const apenasNumeros = valor.replace(/\D/g, '');

    if (apenasNumeros.length === 0) {
      return '';
    } else if (apenasNumeros.length <= 2) {
      return `(${apenasNumeros}`;
    } else if (apenasNumeros.length <= 7) {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2)}`;
    } else {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 7)}-${apenasNumeros.slice(7, 11)}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    let novoValor = value;
    if (name === 'telefone') {
      novoValor = formatarTelefonInput(value);
    }

    setFormData(prev => ({
      ...prev,
      [name]: novoValor,
    }));
    if (erros[name]) {
      setErros(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const novosErros = validarFormulario();

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }

    if (contatoEditando) {
      dispatch(atualizarContato({
        id: contatoEditando.id,
        ...formData,
      }));
    } else {
      dispatch(adicionarContato(formData));
    }

    setFormData({ nome: '', email: '', telefone: '' });
    setErros({});
  };

  const handleCancelar = () => {
    dispatch(limparContatoEditando());
    setFormData({ nome: '', email: '', telefone: '' });
    setErros({});
  };

  return (
    <FormularioContainer>
      <Titulo>
        {contatoEditando ? '✏️ Editar Contato' : '➕ Novo Contato'}
      </Titulo>
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Label htmlFor="nome">Nome Completo</Label>
          <Input
            id="nome"
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Ex: João Silva"
            maxLength={100}
          />
          {erros.nome && <span style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '5px' }}>{erros.nome}</span>}
        </InputGroup>

        <InputGroup>
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Ex: joao@email.com"
          />
          {erros.email && <span style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '5px' }}>{erros.email}</span>}
        </InputGroup>

        <InputGroup>
          <Label htmlFor="telefone">Telefone</Label>
          <Input
            id="telefone"
            type="text"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="Ex: (11) 98765-4321"
            maxLength={15}
            inputMode="numeric"
          />
          {erros.telefone && <span style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '5px' }}>{erros.telefone}</span>}
        </InputGroup>

        <BotoesContainer>
          <Botao type="submit" className="adicionar">
            {contatoEditando ? 'Atualizar' : 'Adicionar'}
          </Botao>
          {contatoEditando && (
            <Botao type="button" className="cancelar" onClick={handleCancelar}>
              Cancelar
            </Botao>
          )}
        </BotoesContainer>
      </Form>
    </FormularioContainer>
  );
}

export default FormularioContato;
