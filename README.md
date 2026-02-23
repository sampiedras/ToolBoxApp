# ToolBoxApp

Aplicación [React Native](https://reactnative.dev) bootstrapped con [`@react-native-community/cli`](https://github.com/react-native-community/cli).

## Requisitos previos

- [Node.js](https://nodejs.org) (gestión con [nvm](https://github.com/nvm-sh/nvm))
- [Ruby](https://www.ruby-lang.org) (gestión con [rvm](https://rvm.io))
- [Xcode](https://developer.apple.com/xcode/) (para iOS)
- [Android Studio](https://developer.android.com/studio) (para Android)

## Instalación

### 1. Usar las versiones del proyecto

```sh
rvm use
nvm use
```

### 2. Instalar dependencias de Node

```sh
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` es necesario porque algunas librerías de React/React Native declaran peer dependencies que no coinciden exactamente. No generan conflictos en tiempo de ejecución, pero npm 7+ falla en la instalación sin esta flag.

### 3. iOS: instalar dependencias nativas

**Importante:** ejecutar primero `bundle install` para instalar las gemas de Ruby (incluyendo CocoaPods), y luego instalar los pods:

```sh
bundle install
npx pod-install ios
```

> `bundle install` instala las dependencias del Gemfile (CocoaPods, etc.).  
> `npx pod-install ios` ejecuta `pod install` en el directorio `ios` para instalar las dependencias nativas.

---

## Ejecutar la app

## Scripts disponibles

| Comando          | Descripción              |
|------------------|--------------------------|
| `npm start`      | Inicia Metro bundler     |
| `npm run ios`    | Ejecuta la app en iOS    |
| `npm run android`| Ejecuta la app en Android|
| `npm test`       | Ejecuta los tests        |
