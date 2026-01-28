import { createSlice } from '@reduxjs/toolkit';

const contatosSlice = createSlice({
  name: 'contatos',
  initialState: {
    lista: [],
    contatoEditando: null,
  },
  reducers: {
    adicionarContato: (state, action) => {
      const novoContato = {
        id: Date.now(),
        ...action.payload,
      };
      state.lista.push(novoContato);
    },
    removerContato: (state, action) => {
      state.lista = state.lista.filter(contato => contato.id !== action.payload);
    },
    atualizarContato: (state, action) => {
      const index = state.lista.findIndex(contato => contato.id === action.payload.id);
      if (index !== -1) {
        state.lista[index] = action.payload;
      }
      state.contatoEditando = null;
    },
    definirContatoEditando: (state, action) => {
      state.contatoEditando = action.payload;
    },
    limparContatoEditando: (state) => {
      state.contatoEditando = null;
    },
  },
});

export const {
  adicionarContato,
  removerContato,
  atualizarContato,
  definirContatoEditando,
  limparContatoEditando,
} = contatosSlice.actions;

export default contatosSlice.reducer;
