 Player de Música Acessível — *Luan City 2.0*

Este projeto foi desenvolvido como parte do TDE da disciplina de Desenvolvimento Mobile, com foco em **acessibilidade (a11y)**.

A interface do player foi inspirada no álbum *Luan City 2.0* do cantor **Luan Santana**
##  Objetivo

Construir uma interface de player de música acessível, aplicando boas práticas de design inclusivo desde a primeira linha de código. O app simula a experiência de um player real, com foco total na acessibilidade para todos os usuários.

##  Tecnologias utilizadas

- React Native com Expo
- @react-native-community/slider
- @expo/vector-icons

## Requisitos de Acessibilidade atendidos
Compatibilidade com leitores de tela (TalkBack e VoiceOver)

Textos redimensionáveis (suporte a fontes grandes)

Contraste adequado (nível AA da WCAG)

Áreas de toque mínimas (44x44 pixels)

Labels descritivos e estados anunciados para todos os controles

## Estrutura 
trabalho_musica/
│
├── App.js
├── package.json
├── README.md
├── assets/
│   └── album.jpg
└── components/
    └── Player.js


##  Como executar o projeto

```bash
npm install
npx expo start

 ##Android Studio
    npm run android
