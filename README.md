# Planejador Semanal de Tarefas

Projeto para faculdade da disciplina *"Web Programming for Front End"*.

Projeto desenvolvido em **React** para o desafio de criação de um Organizador Semanal de Tarefas.

A aplicação funciona totalmente no client-side, sem backend, utilizando estado local com `useState`.

## Objetivo do projeto

O objetivo é praticar conceitos fundamentais do React, como:

- Componentização
- Uso de propriedades
- Gerenciamento de estado com `useState`
- Manipulação de listas
- Imutabilidade
- Renderização condicional
- Organização de componentes

## Funcionalidades

A aplicação permite:

- Visualizar tarefas distribuídas por dias da semana
- Adicionar novas tarefas
- Definir título, dia e prioridade da tarefa
- Marcar uma tarefa como pendente ou concluída
- Remover tarefas individualmente
- Filtrar tarefas por status
- Visualizar resumo com total, concluídas e pendentes
- Remover todas as tarefas concluídas
- Exibir mensagem quando não houver tarefas em determinado dia

## Estrutura do projeto

```txt
src/
├── components/
│   ├── Header.jsx
│   ├── TaskForm.jsx
│   ├── WeekBoard.jsx
│   ├── DayColumn.jsx
│   ├── TaskCard.jsx
│   └── Summary.jsx
├── data/
│   └── tasks.json
├── App.jsx
├── main.jsx
└── index.css