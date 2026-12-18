<p align="center"><img src="public/icons/icon-192.png" width="96" alt="TimerBJJ icon"></p>

# TimerBJJ

**A free timer and scoreboard for Brazilian Jiu-Jitsu training.** Designed for phones, computers and academy TVs.

[Open TimerBJJ (English)](https://timerbjj.vercel.app/en/) · [Abrir em português](https://timerbjj.vercel.app/) · [Report a bug](https://github.com/jamesismos/TimerBJJ---Free/issues)

## Features

- Rounds, open mat, Tabata, circuit, countdown and stopwatch.
- TV view with large numbers, upcoming phases and sound alerts.
- Jiu-Jitsu scoreboard: points, advantages, penalties and undo.
- Class playlists combining warm-up, technique and rolling.
- Academy customization: name, logo, color, team, coach, background and sound.
- TV remote navigation and offline use after assets have been cached.
- Portuguese, English, Spanish, French and Japanese.

No sign-up or ads. Timing, playlists and academy preferences stay on your device; there is no account or server-side storage for those settings.

## Technology and development

React, TypeScript, Vite and Vitest.

```bash
npm ci
npm run dev
npm test
npm run build
```

The translations are in `src/lib/traducoes.json`; localized page text is in `scripts/paginas.json`. Tests cover the timer engine, navigation and device utilities.

## Sobre o projeto

TimerBJJ é um temporizador independente para academias e praticantes de jiu-jitsu, com placar, sequências de treino e interface para TV. O uso é gratuito, sem cadastro. O funcionamento offline depende do cache do navegador.

## AI-assisted development

This is an independent project led by James Oliveira. AI coding assistants were used to accelerate research, design, implementation, debugging and documentation. Requirements, technical decisions and validation of the resulting work remain part of the human-led development process.

## Feedback and support

Open an [issue](https://github.com/jamesismos/TimerBJJ---Free/issues) with the device, browser and steps to reproduce a problem. Do not include personal information. Optional donations are available in the app's support section.

## License

Free to use. The source is public for reference; all rights reserved by James Oliveira. Public visibility does not grant an open-source license.

Made in Brazil by James Oliveira.
