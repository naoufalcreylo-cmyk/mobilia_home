# Scènes « Composez la pièce » : images à produire

La section « Composez la pièce » affiche un repère numéroté sur chaque produit visible dans la photo, avec son nom (comme l’exemple Sketch). Aujourd’hui la photo de chaque scène est celle du produit principal : seul le repère 1 est affiché.

Pour afficher tous les repères, il faut une image par scène où **tous les produits de l’ensemble** apparaissent, avec leur forme, leur couleur et leur matière réelles.

## Comment l’intégrer

1. Produire l’image : 1600 × 1200 px minimum, format paysage 4:3, lumière naturelle, tons chauds, sans texte ni logo.
2. Thème Shopify : Personnaliser > Accueil > Composez la pièce > la scène > « Photo de la scène ».
3. Placer chaque repère avec les curseurs « Repère N — horizontal / vertical » (en % de l’image). Laisser « horizontal » à 0 si une pièce n’est pas visible.
4. Prototype : renseigner `scene` (URL de l’image) et `spots` (`{ handle: { x, y } }`) dans `prototype/data/site.js`, à l’entrée `looks` correspondante.

Utiliser les photos produits du catalogue comme références visuelles, pour qu’on reconnaisse chaque modèle. Une image générée qui déforme un produit ne doit pas être publiée : elle montrerait un meuble qui n’existe pas.

## Scènes

### 1. Salon contemporain (« Un salon ouvert, pensé pour recevoir »)

| Repère | Produit | Handle |
| --- | --- | --- |
| 1 | Salon d’angle Valmora, 390 × 290 cm | salon-angle-valmora-390x290-design-organique-bois-massif |
| 2 | Duo de tables basses Brave | duo-tables-basses-brave-ref-2555-bois-massif |
| 3 | Fauteuil Hermes, blanc crème | fauteuil-hermes-design-organique-blanc-creme |
| 4 | Pouf Andrya, bouclette | pouf-andrya-rond-bouclette-socle-bois |
| 5 | Meuble TV chic | meuble-tv-chic |

Prompt : « Salon contemporain lumineux, grand canapé d’angle Valmora au centre, duo de tables basses Brave en bois massif devant, fauteuil Hermes blanc crème à droite, pouf rond Andrya en bouclette, meuble TV chic en bois contre le mur du fond, sol en bois clair, tapis beige, lumière du jour douce, photo intérieur réaliste, cadrage large où chaque meuble est entièrement visible. »

### 2. Salle à manger (« Une table ronde pour six convives »)

| Repère | Produit | Handle |
| --- | --- | --- |
| 1 | Table à manger ronde avec 6 chaises | table-a-manger-ronde-avec-6-chaises |
| 2 | Buffet chic bois massif | buffet-chic-bois-massif |
| 3 | Buffet Vita, 180 × 45 × 85 cm | buffet-1 |
| 4 | Console d’entrée avec miroir | console-dentree-avec-miroir-cadre-aluminium-plateau-console-en-verre |

À décider avant de produire l’image : deux buffets et une console dans la même pièce, c’est beaucoup. Je conseille de garder un seul buffet, ou de remplacer un buffet par des chaises ou une suspension du catalogue.

Prompt : « Salle à manger chaleureuse, table ronde en bois avec ses 6 chaises, buffet chic en bois massif contre le mur, console d’entrée avec miroir à cadre aluminium près de l’entrée, lumière naturelle, tons bois et lin, photo intérieur réaliste, chaque meuble entièrement visible. »

### 3. Chambre (« Une chambre douce et enveloppante »)

| Repère | Produit | Handle |
| --- | --- | --- |
| 1 | Lit tapissé Hania 160 × 200, bouclette | lit-tapisse-hania-160x200-tissu-bouclette-design-chic |
| 2 | Table de chevet, L46 × P40 × H50 cm | table-de-chevet-1 |
| 3 | Commode 3 tiroirs | commode-3-tiroirs |
| 4 | Matelas Smart 160 × 200 | matelas-smart-160x200cm |

Le matelas est dans le lit : placer son repère sur le bord visible du matelas.

Prompt : « Chambre douce, lit tapissé Hania en bouclette crème au centre avec linge de lit clair, table de chevet de chaque côté, commode 3 tiroirs sur le mur latéral, matelas visible sous le drap, lumière du matin, tons crème et bois, photo intérieur réaliste. »

### 4. Jardin (« Le jardin comme une pièce à vivre »)

| Repère | Produit | Handle |
| --- | --- | --- |
| 1 | Salon d’extérieur Curly | salon-d-exterieur-curly |
| 2 | Salon d’extérieur Belen | salon-dexterieur-belen |
| 3 | Salon d’extérieur Consoude | salon-dexterieur-consoude |

À décider : trois salons d’extérieur dans un même jardin, c’est peu crédible. Je conseille un seul salon avec une table et des accessoires d’extérieur du catalogue, ou trois coins distincts d’une grande terrasse.

Prompt : « Grande terrasse méditerranéenne avec trois coins détente : salon d’extérieur Curly au premier plan, salon Belen à gauche, salon Consoude au fond, plantes, lumière de fin d’après-midi, photo réaliste, chaque salon entièrement visible. »
