# TimeOff - Aplicativo de Solicitação e Aprovação de Férias

Aplicativo mobile desenvolvido em React Native para gerenciamento de solicitações de férias corporativas, permitindo que colaboradores solicitem férias e gestores/administradores façam a análise dessas solicitações.

## Visão Geral

O TimeOff é uma solução completa para gestão de férias que atende três perfis de usuário:

- **Colaborador**: Solicita férias e acompanha o status das solicitações
- **Gestor**: Analisa e aprova/reprova solicitações de sua equipe
- **Administrador**: Acesso total ao sistema, incluindo aprovação de novos usuários

## Stack Utilizada

| Categoria | Tecnologia | Versão |
|-----------|------------|--------|
| Framework | React Native | 0.81.5 |
| Plataforma | Expo | 54.0.30 |
| Linguagem | TypeScript | 5.9.2 |
| Navegação | Expo Router | 6.0.21 |
| Estado Global | Zustand | 5.0.9 |
| Estado do Servidor | TanStack Query | 5.90.12 |
| Formulários | React Hook Form | 7.69.0 |
| Persistência | MMKV | 3.3.3 |
| Testes | Jest + React Native Testing Library | 30.2.0 |

## Arquitetura

### Padrão Arquitetural: MVVM + Feature-Based

O projeto segue o padrão **MVVM (Model-View-ViewModel)** combinado com uma organização **Feature-Based**, proporcionando:

- **Separação de responsabilidades**: UI desacoplada da lógica de negócio
- **Testabilidade**: ViewModels podem ser testados isoladamente
- **Manutenibilidade**: Código organizado por funcionalidade
- **Escalabilidade**: Fácil adição de novas features

```
src/
├── app/                    # Rotas (Expo Router)
│   ├── (public)/          # Rotas públicas (login, registro)
│   └── (private)/         # Rotas autenticadas
│       ├── (employee)/    # Área do colaborador
│       ├── (manager)/     # Área do gestor
│       └── (admin)/       # Área do administrador
│
├── features/              # Módulos de funcionalidade (MVVM)
│   ├── auth/
│   │   ├── login/
│   │   │   ├── login-view.tsx           # View (UI)
│   │   │   ├── use-login-view-model.ts  # ViewModel (lógica)
│   │   │   ├── styles.ts                # Estilos
│   │   │   └── index.ts                 # Exports
│   │   └── register/
│   ├── employee/
│   │   ├── home/
│   │   ├── request-vacation/
│   │   ├── history/
│   │   └── vacation-details/
│   ├── manager/
│   │   ├── home/
│   │   ├── pending/
│   │   ├── vacation-details/
│   │   └── pending-users/
│   └── admin/
│       ├── home/
│       ├── pending-vacations/
│       ├── pending-users/
│       └── vacation-details/
│
├── components/            # Componentes reutilizáveis
│   ├── molecules/        # Componentes compostos (AppInput)
│   └── templates/        # Templates de página (FormTemplate, ScreenTemplate)
│
├── services/             # Camada de serviços (API calls)
│   ├── auth.service.ts
│   ├── users.service.ts
│   └── vacations.service.ts
│
├── mutations/            # TanStack Query mutations
├── queries/              # TanStack Query queries
├── store/                # Zustand stores
├── lib/                  # Utilitários e constantes
└── __tests__/            # Testes unitários

server/                   # API mockada
├── api.ts               # Endpoints da API
├── database.ts          # Banco em memória
├── jwt.ts               # Autenticação JWT
├── seed.ts              # Dados iniciais
└── types.ts             # Tipos TypeScript
```

### Decisões Arquiteturais

#### 1. Gerenciamento de Estado

Optei por uma **separação clara entre estado local e estado do servidor**:

- **Zustand**: Estado de autenticação (user, token) com persistência via MMKV
- **TanStack Query**: Cache e sincronização de dados do servidor (queries e mutations)
- **React Hook Form**: Estado de formulários com validação

**Justificativa**: Esta abordagem evita a complexidade de gerenciar cache de servidor manualmente e proporciona melhor experiência com loading states, refetch automático e invalidação de cache.

#### 2. Navegação com Expo Router

Escolhi o **Expo Router** por ser baseado em arquivos (file-based routing), similar ao Next.js:

- Rotas definidas pela estrutura de pastas
- Grupos de rotas `(public)` e `(private)` para controle de acesso
- Rotas dinâmicas com `[id]` para detalhes
- Type-safe navigation

#### 3. API Mockada

Implementei uma **API mockada completa** no diretório `server/`:

- Banco de dados em memória com persistência
- Autenticação JWT simplificada
- Endpoints RESTful para todas as operações
- Validações de negócio (permissões por role, status de aprovação)

**Justificativa**: Permite desenvolvimento independente do backend e demonstra capacidade de modelar APIs.

#### 4. Componentes Reutilizáveis

Criei templates e componentes base para garantir consistência:

- `FormTemplate`: Layout padrão para formulários (login, registro)
- `ScreenTemplate`: Layout padrão para telas com scroll e refresh
- `AppInput` / `AppInputController`: Input customizado com integração ao React Hook Form

## Funcionalidades Implementadas

### Autenticação
- [x] Login com e-mail e senha
- [x] Registro de novos colaboradores
- [x] Logout
- [x] Persistência de sessão
- [x] Redirecionamento baseado em role

### Colaborador
- [x] Solicitar férias (data início, data fim, observação opcional)
- [x] Visualizar histórico de solicitações
- [x] Acompanhar status (Pendente, Aprovada, Reprovada)
- [x] Visualizar detalhes da solicitação

### Gestor
- [x] Visualizar solicitações pendentes
- [x] Analisar detalhes da solicitação
- [x] Aprovar solicitações
- [x] Reprovar solicitações com observação opcional
- [x] Aprovar/rejeitar cadastro de novos colaboradores

### Administrador
- [x] Todas as funcionalidades do gestor
- [x] Acesso a todas as solicitações
- [x] Gerenciamento de usuários pendentes

### UI/UX
- [x] Loading states em todas as operações
- [x] Empty states com mensagens amigáveis
- [x] Error states com feedback visual
- [x] Pull-to-refresh nas listagens
- [x] Confirmações antes de ações destrutivas

## Instruções de Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI
- iOS Simulator (Mac) ou Android Emulator

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd TimeOff

# Instale as dependências
npm install

# Inicie o projeto
npm start
```

### Executando no Simulador

```bash
# iOS (requer Mac)
npm run ios

# Android
npm run android

# Web (para testes rápidos)
npm run web
```

### Usuários de Teste

| Role | E-mail | Senha |
|------|--------|-------|
| Administrador | admin@timeoff.com | admin123 |
| Gestor | manager@timeoff.com | manager123 |
| Colaborador | employee@timeoff.com | employee123 |

## Testes

O projeto inclui testes unitários para as camadas de serviço, mutations e ViewModels.

```bash
# Executar testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com cobertura
npm run test:coverage
```

### Cobertura de Testes

| Camada | Arquivos Testados | Testes |
|--------|-------------------|--------|
| Services | auth, users, vacations | 29 |
| Mutations | login, register, pending-vacations | 10 |
| ViewModels | login, register | 22 |
| **Total** | **8 suites** | **61 testes** |

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o Expo Dev Server |
| `npm run ios` | Executa no iOS Simulator |
| `npm run android` | Executa no Android Emulator |
| `npm run web` | Executa no navegador |
| `npm run lint` | Executa o ESLint |
| `npm test` | Executa os testes |
| `npm run test:coverage` | Testes com relatório de cobertura |

## Pontos de Melhoria / Próximos Passos

### Funcionalidades
- [ ] Notificações push para atualizações de status
- [ ] Calendário visual para seleção de datas
- [ ] Dashboard com métricas para gestores
- [ ] Filtros e busca no histórico
- [ ] Exportação de relatórios

### Técnico
- [ ] Testes E2E com Detox
- [ ] Testes de integração para fluxos completos
- [ ] Implementação de refresh token
- [ ] Integração com backend real
- [ ] CI/CD pipeline
- [ ] Monitoramento de erros (Sentry)

### UX
- [ ] Animações e transições
- [ ] Tema escuro
- [ ] Acessibilidade (a11y)
- [ ] Internacionalização (i18n)

## Estrutura de Dados

### User
```typescript
type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "employee" | "manager" | "admin";
  isApproved: boolean;
  createdAt: string;
};
```

### Vacation
```typescript
type Vacation = {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  observation?: string;
  status: "pendente" | "aprovada" | "reprovada";
  reviewerId?: string;
  reviewerObservation?: string;
  createdAt: string;
  updatedAt: string;
};
```

## Considerações Finais

Este projeto foi desenvolvido com foco em:

1. **Qualidade de código**: TypeScript strict, ESLint, organização clara
2. **Arquitetura sustentável**: MVVM com separação de responsabilidades
3. **Experiência do usuário**: Estados de loading, erro e vazio bem tratados
4. **Testabilidade**: Camadas desacopladas facilitando testes unitários
5. **Documentação**: Código auto-explicativo e README completo

---

Desenvolvido como parte do Desafio Técnico para Desenvolvedor Mobile.
