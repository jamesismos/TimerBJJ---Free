import type { GuideId } from './device'

export interface Guia {
  nome: string
  passos: string[]
  nota?: string
}

export const GUIAS: Record<GuideId, Guia> = {
  tv: {
    nome: 'TV',
    passos: ['Abra o navegador de internet da TV.', 'Acesse {host}.', 'Adicione aos favoritos para abrir rápido na próxima aula.'],
    nota: 'TV sem navegador? Abra no celular ou computador e transmita a tela.',
  },
  android: {
    nome: 'Celular ou tablet Android',
    passos: ['No Chrome, abra {host}.', 'Abra o menu do navegador e toque em Instalar app.', 'O ícone aparece na tela inicial e abre em tela cheia.'],
  },
  ios: {
    nome: 'iPhone ou iPad',
    passos: ['No Safari, abra {host}.', 'Toque no botão de compartilhar (quadrado com seta).', 'Escolha Adicionar à Tela de Início.'],
    nota: 'No iPhone, o app instalado guarda os dados separados do Safari. Ajuste seus timers por ele.',
  },
  pc: {
    nome: 'Computador',
    passos: ['No Chrome ou no Edge, abra {host}.', 'Clique no ícone de instalar na barra de endereço.', 'O app abre em janela própria e fica no menu iniciar.'],
  },
}

export const ORDEM_GUIAS: GuideId[] = ['tv', 'android', 'ios', 'pc']
