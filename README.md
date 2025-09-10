# Super App POC

Este é um projeto de demonstração de um Super App utilizando Module Federation para React Native.

## 📱 Sobre o Projeto

Este projeto é uma prova de conceito (POC) de um Super App que utiliza arquitetura de micro-frontends com Module Federation. A estrutura permite carregar módulos dinamicamente em tempo de execução.

## 🚀 Tecnologias Utilizadas

- React Native
- Module Federation
- TypeScript
- PNPM (Gerenciador de pacotes)
- MProcs (Gerenciador de processos)

## 📁 Estrutura do Projeto

```
super-app-poc/
├── packages/
│   ├── host/          # Aplicação principal (Super App)
│   └── shopping/      # Módulo de compras (Micro-frontend)
└── mprocs/            # Configurações de processos
```

## ⚙️ Pré-requisitos

- Node.js
- PNPM
- XCode (para iOS)
- Android Studio (para Android)
- Cocoapods

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone [url-do-repositorio]
cd super-app-poc
```

2. Instale as dependências:
```bash
pnpm install
```

3. Instale as dependências iOS (apenas para macOS):
```bash
cd packages/host/ios && pod install
cd ../../shopping/ios && pod install
```

## 🚀 Como Rodar

### Desenvolvimento

Para iniciar o ambiente de desenvolvimento completo:
```bash
pnpm start
```

Para iniciar apenas o módulo de shopping:
```bash
pnpm start:shopping
```

### iOS

Para rodar o host no iOS:
```bash
pnpm run:host:ios
```

Para rodar o módulo de shopping no iOS:
```bash
pnpm run:shopping:ios
```

### Android

Para rodar o host no Android:
```bash
pnpm run:host:android
```

Para rodar o módulo de shopping no Android:
```bash
pnpm run:shopping:android
```

## 📝 Notas Importantes

- O projeto utiliza Module Federation para carregar módulos dinamicamente
- O MProcs é utilizado para gerenciar múltiplos processos em desenvolvimento
- Certifique-se de que todas as portas necessárias estejam disponíveis
- Em caso de problemas, tente limpar o cache do Metro:
```bash
cd packages/host && pnpm start --reset-cache
```

## 🤝 Contribuindo

[Instruções sobre como contribuir com o projeto]

## 📄 Licença