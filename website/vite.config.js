import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'sahara-avontuur-reeks': resolve(__dirname, 'sahara-avontuur-reeks/index.html'),
        'sahara-adventure-series': resolve(__dirname, 'sahara-adventure-series/index.html'),
        'serie-aventure-sahara-french': resolve(__dirname, 'serie-aventure-sahara-french/index.html'),
        'serie-avventure-sahara-italian': resolve(__dirname, 'serie-avventure-sahara-italian/index.html'),
        'sahara-abenteuer-reine-german': resolve(__dirname, 'sahara-abenteuer-reine-german/index.html'),
        'serie-aventure-sahara-spanish': resolve(__dirname, 'serie-aventure-sahara-spanish/index.html'),
        'die-buiter-reeks': resolve(__dirname, 'die-buiter-reeks/index.html'),
        'the-masked-robber-series': resolve(__dirname, 'the-masked-robber-series/index.html'),
        'die-swart-luiperd-reeks': resolve(__dirname, 'die-swart-luiperd-reeks/index.html'),
        'the-black-leopard-series': resolve(__dirname, 'the-black-leopard-series/index.html'),
        'oloff-die-seerower-reeks': resolve(__dirname, 'oloff-die-seerower-reeks/index.html'),
        'oloff-the-pirate-series': resolve(__dirname, 'oloff-the-pirate-series/index.html'),
        'woeste-laeveld-reeks': resolve(__dirname, 'woeste-laeveld-reeks/index.html'),
        'wild-lowveld-series': resolve(__dirname, 'wild-lowveld-series/index.html'),
        'oerwoudvalk-reeks': resolve(__dirname, 'oerwoudvalk-reeks/index.html'),
        'jungle-hawk-series': resolve(__dirname, 'jungle-hawk-series/index.html'),
        'sa-polisie-reeks': resolve(__dirname, 'sa-polisie-reeks/index.html'),
        'sa-police-series': resolve(__dirname, 'sa-police-series/index.html'),
        'sahara-reeks': resolve(__dirname, 'sahara-reeks/index.html'),
        'sahara-series': resolve(__dirname, 'sahara-series/index.html'),
        'maagd-van-die-see-reeks': resolve(__dirname, 'maagd-van-die-see-reeks/index.html'),
        'red-ruby-series': resolve(__dirname, 'red-ruby-series/index.html'),
        'tamar-reeks': resolve(__dirname, 'tamar-reeks/index.html'),
        'tamar-series': resolve(__dirname, 'tamar-series/index.html'),
        'swerwer-speurder-reeks': resolve(__dirname, 'swerwer-speurder-reeks/index.html'),
        'wanderer-detective-series': resolve(__dirname, 'wanderer-detective-series/index.html'),
        'ryk-schoonraad-reeks': resolve(__dirname, 'ryk-schoonraad-reeks/index.html'),
        'ryk-schoonraad-series': resolve(__dirname, 'ryk-schoonraad-series/index.html'),
        'jaap-zeeman-reeks': resolve(__dirname, 'jaap-zeeman-reeks/index.html'),
        'ruimte-reeks': resolve(__dirname, 'ruimte-reeks/index.html'),
        'henk-human-reeks': resolve(__dirname, 'henk-human-reeks/index.html'),
        'simon-rand-reeks': resolve(__dirname, 'simon-rand-reeks/index.html'),
        'spioenasie-reeks': resolve(__dirname, 'spioenasie-reeks/index.html'),
        'temmers-van-die-woestyn-reeks': resolve(__dirname, 'temmers-van-die-woestyn-reeks/index.html'),
        'ai-stories': resolve(__dirname, 'ai-stories/index.html'),
        'enkel-stories': resolve(__dirname, 'enkel-stories/index.html'),
        'single-stories': resolve(__dirname, 'single-stories/index.html'),
        'pieter-haasbroek-stories': resolve(__dirname, 'pieter-haasbroek-stories/index.html'),
        'other': resolve(__dirname, 'other/index.html'),
        'social-media': resolve(__dirname, 'social-media/index.html'),
      }
    }
  }
});
