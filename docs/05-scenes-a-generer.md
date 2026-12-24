# Scènes « Composez la pièce »

Depuis le 24/12/2026, les 4 scènes utilisent les images fournies par Mobilia, et chaque produit visible porte un point avec son étiquette (catégorie, nom, prix), comme dans la section « Des meubles pensés pour être vécus ».

| Scène | Image | Produits repérés |
| --- | --- | --- |
| Salon contemporain | `scene-salon.jpg` | Salon d’angle Valmora, Duo de tables basses Brave, Fauteuil Hermes, Pouf Andrya, Meuble TV chic |
| Salle à manger | `scene-salle-a-manger.jpg` | Table à manger ronde avec 6 chaises, Buffet chic bois massif, Buffet Vita, Console d’entrée avec miroir |
| Chambre | `scene-chambre.jpg` | Lit Hania, Table de chevet, Commode 3 tiroirs, Matelas Smart |
| Jardin | `scene-jardin.jpg` | Salon d’extérieur Curly (premier plan), Belen (au fond, rotin), Consoude (à droite, métal noir) |

## Où sont les fichiers

- Prototype : `prototype/assets/img/scenes/`, positions dans `prototype/data/site.js` (`looks[].scene`, `spot`, `spots`).
- Thème : `theme/assets/scene-*.jpg`, choisis par le réglage « …ou photo fournie avec le thème » de chaque scène. On peut aussi téléverser une autre photo dans « Photo de la scène ».

## Règles pour une nouvelle scène

- Image 3:2 (1536 × 1024 ou plus). Elle est affichée recadrée en 4:3 : prévoir un peu de marge à gauche et à droite.
- Toutes les pièces de l’ensemble doivent être visibles et reconnaissables (forme, couleur, matière réelles).
- Positions des points : en % de l’image affichée. Près des bords (moins de 22 % ou plus de 78 %), l’étiquette se cale automatiquement vers l’intérieur.
- Sur mobile, seuls les points sont visibles ; la liste sous l’image nomme chaque pièce.
