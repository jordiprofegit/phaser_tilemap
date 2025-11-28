# 🎮 Joc de Plataformes amb Phaser 3 i Tiled

Un joc de plataformes 2D desenvolupat amb Phaser 3 que utilitza tilemaps creats amb Tiled Map Editor, basat en el tutorial oficial de Phaser però millorat amb mapes personalitzats.

![Captura del joc](captura_gameplay.png)

## ✨ Característiques

- **Motor**: Phaser 3.70.0
- **Mapes**: Tilemaps creats amb Tiled Map Editor
- **Física**: Sistema de física Arcade integrat
- **Sprites**: Animacions de personatge i objectes col·leccionables
- **Múltiples capes**: Sistema de capes per a fons decoratius i plataformes col·lisionables

## 🚀 Com executar el projecte

### Prerequisits
- Node.js instal·lat
- Servidor web local (inclòs al projecte)

### Instal·lació i execució

1. **Descarregar el projecte**
```bash
git clone <url-del-repositori>
cd phaser-platformer-tiled
```

2. **Instal·lar dependències**
```bash
npm install
```

3. **Executar el servidor**
```bash
npm start
```

4. **Obrir el navegador**
```
http://localhost:3000
```

## 🎯 Controls del joc

- **Fletxes esquerra/dreta**: Moure el personatge
- **Fletxa amunt**: Saltar
- **Recollir estrelles**: Passa per sobre per sumar punts
- **Evitar les bombes**: Et fan perdre si les toques

## 🗺️ Estructura del projecte

```
phaser-platformer-tiled/
├── app.js                 # Servidor Express
├── package.json           # Configuració del projecte
├── public/
│   ├── index.html        # Pàgina principal
│   ├── js/
│   │   └── game.js       # Codi del joc Phaser
│   └── assets/
│       ├── images/       # Sprites i textures
│       ├── tiles_spritesheet.png  # Tileset del mapa
│       └── level.json    # Mapa creat amb Tiled
```

## 🛠️ Desenvolupament amb Tiled

### Crear nous mapes

1. **Instal·lar Tiled Map Editor**
   - Descarrega des de: https://www.mapeditor.org/

2. **Obrir el projecte**
   - Obre `level.json` amb Tiled
   - Modifica les capes existents o afegeix-ne de noves

3. **Estructura de capes**
   - **fondo**: Capa decorativa sense col·lisions
   - **layer01**: Capa de plataformes amb col·lisions

4. **Exportar el mapa**
   - Guarda com a JSON des de Tiled
   - Assegura't que les rutes dels tilesets són correctes

### Configuració de col·lisions

Al codi del joc, les col·lisions es configuren amb:
```javascript
layer.setCollision([104, 153]); // IDs dels tiles col·lisionables
```

## 📁 Assets utilitzats

- **Sprites del jugador**: Adaptats del tutorial de Phaser
- **Tileset**: Creat/adaptat per al projecte
- **Estructures del mapa**: Dissenyades amb Tiled

## 🐛 Resolució de problemes

### El jugador no salta
- Assegura't que s'utilitza `player.body.onFloor()` per detectar quan està a terra
- Verifica que les col·lisions amb el tilemap estan ben configurades

### El mapa no es carrega
- Comprova que les rutes als arxius JSON i PNG són correctes
- Assegura't que el servidor està executant-se correctament

### Errors de col·lisió
- Verifica els IDs dels tiles col·lisionables al codi
- Utilitza el mode debug per visualitzar les col·lisions

## 📚 Recursos útils

- [Documentació de Phaser 3](https://phaser.io/phaser3)
- [Tiled Map Editor](https://www.mapeditor.org/)
- [Tutorial original de Phaser](https://phaser.io/tutorials/making-your-first-phaser-3-game)

## 📄 Llicència

Aquest projecte està sota la Llicència MIT.

---

**Diverteix-te programant i jugant!** 🎮✨