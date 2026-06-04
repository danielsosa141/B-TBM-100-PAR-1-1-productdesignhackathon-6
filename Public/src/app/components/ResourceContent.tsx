import { BookOpen, Lightbulb, Users, MessageCircle, ThumbsUp, Calendar } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { useEffect, useRef, useState } from "react";

interface ResourcePost {
  id: string;
  author: string;
  date: string;
  content: string;
  likes: number;
  replies: number;
}

interface ResourceSection {
  id: string;
  title: string;
  content: string;
}

interface ResourceContentProps {
  categoryId: string;
  subcategoryId: string;
  onClose: () => void;
  onOrangeModeChange: (isOrange: boolean) => void;
}

// Mock data for each subcategory with expanded content
const resourceData: Record<string, { title: string; description: string; sections: ResourceSection[]; posts: ResourcePost[] }> = {
  "plastic-recycling": {
    title: "Recyclage Plastique",
    description: "Tout ce que vous devez savoir pour recycler efficacement le plastique et réduire votre impact environnemental.",
    sections: [
      {
        id: "1",
        title: "Les types de plastiques recyclables",
        content: "En France, les plastiques sont identifiés par des codes de 1 à 7. Les plastiques recyclables incluent le PET (bouteilles d'eau), le PEHD (bouteilles de lait), et le PP (pots de yaourt). Recherchez le symbole de recyclage avec un numéro au centre pour identifier le type de plastique. Le PET est le plastique le plus recyclé avec un taux de recyclage de 58% en France. Le PEHD est utilisé pour les bouteilles opaques et a un excellent taux de recyclabilité. Attention : tous les plastiques ne sont pas égaux face au recyclage. Les plastiques noirs, par exemple, ne peuvent pas être détectés par les machines de tri optique. De même, les emballages multicouches (mélange de plastique et d'aluminium) sont très difficiles à recycler."
      },
      {
        id: "2",
        title: "Préparer vos déchets plastiques",
        content: "Avant de recycler, videz et rincez vos contenants. Retirez les bouchons et étiquettes si possible. Les plastiques sales ou contaminés ne peuvent pas être recyclés efficacement. Aplatissez les bouteilles pour gagner de l'espace. Un rinçage rapide suffit - pas besoin de laver au lave-vaisselle ! L'eau utilisée pour le rinçage ne doit pas excéder l'impact environnemental du recyclage lui-même. Enlevez les bouchons car ils sont souvent d'un type de plastique différent. Certains centres de tri les acceptent séparément. Ne mettez jamais de plastique sale dans le bac de recyclage : cela peut contaminer tout un lot et le rendre non-recyclable."
      },
      {
        id: "3",
        title: "Réduire votre consommation de plastique",
        content: "La meilleure approche est de réduire à la source : utilisez des sacs réutilisables, des bouteilles en inox, et achetez en vrac quand c'est possible. Privilégiez les produits avec moins d'emballage plastique. Adoptez les 5R : Refuser (les plastiques inutiles), Réduire (votre consommation), Réutiliser (les contenants), Recycler (correctement), et Rot (composter). Dans la salle de bain, remplacez les bouteilles plastiques par des savons solides, shampoings solides, et dentifrices en pastille. En cuisine, utilisez des contenants en verre, des bee-wraps à la place du film plastique, et des éponges naturelles."
      },
      {
        id: "4",
        title: "Le cycle de vie du plastique recyclé",
        content: "Comprendre ce qui arrive à votre plastique recyclé peut vous motiver. Une fois collecté, le plastique est trié par type, nettoyé, broyé en paillettes, puis fondu pour créer de nouvelles matières premières. Le PET recyclé peut devenir des fibres textiles (polaire), de nouveaux emballages, ou des pièces automobiles. Le PEHD devient des bouteilles de détergent, des tuyaux, ou du mobilier urbain. Cependant, le plastique ne peut être recyclé qu'un nombre limité de fois (5-7 fois) avant que sa qualité ne se dégrade. C'est pourquoi la réduction reste primordiale. En France, seuls 26% des plastiques sont recyclés."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Marie L.",
        date: "15 janvier 2026",
        content: "J'ai commencé à utiliser des sacs en tissu pour mes courses et j'ai déjà réduit ma consommation de plastique de 70% ! N'hésitez pas à demander conseil dans votre magasin bio local.",
        likes: 24,
        replies: 8
      },
      {
        id: "2",
        author: "Jean-Pierre D.",
        date: "18 janvier 2026",
        content: "Question : les pots de yaourt peuvent-ils vraiment être recyclés ? J'ai entendu dire que tous les centres de tri ne les acceptent pas.",
        likes: 12,
        replies: 15
      },
      {
        id: "3",
        author: "Amélie R.",
        date: "16 janvier 2026",
        content: "Depuis que je fais mes courses en vrac avec mes bocaux en verre, je n'achète presque plus de plastique. Mon astuce : je garde tous mes bocaux de confiture et compotes !",
        likes: 31,
        replies: 11
      },
      {
        id: "4",
        author: "Thomas V.",
        date: "14 janvier 2026",
        content: "Attention aux faux amis ! Les sacs 'biodégradables' ne sont pas forcément compostables et peuvent contaminer le recyclage. Privilégiez le réutilisable !",
        likes: 45,
        replies: 19
      },
      {
        id: "5",
        author: "Sophie K.",
        date: "17 janvier 2026",
        content: "J'ai installé l'appli 'Guide du tri' et c'est génial ! Je scanne le code-barre et elle me dit exactement comment recycler chaque emballage.",
        likes: 28,
        replies: 7
      },
      {
        id: "6",
        author: "Lucas M.",
        date: "19 janvier 2026",
        content: "Dans ma commune, ils ont installé des bornes de collecte pour les bouchons en plastique. Ils sont recyclés pour fabriquer du mobilier pour personnes handicapées.",
        likes: 52,
        replies: 14
      }
    ]
  },
  "home-composting": {
    title: "Compostage Domestique",
    description: "Apprenez à transformer vos déchets organiques en compost nutritif pour vos plantes et votre jardin.",
    sections: [
      {
        id: "1",
        title: "Démarrer votre compost",
        content: "Choisissez un emplacement ombragé dans votre jardin ou utilisez un composteur d'appartement. Commencez avec une couche de matière brune (feuilles mortes, carton) puis alternez avec des matières vertes (épluchures, marc de café). L'emplacement idéal est à mi-ombre, directement sur la terre pour permettre aux micro-organismes et vers de terre de coloniser votre compost. Si vous êtes en appartement, optez pour un lombricomposteur ou un bokashi. La taille minimale recommandée pour un composteur extérieur est de 1m³ pour maintenir une température suffisante. Vous pouvez fabriquer votre composteur avec des palettes ou en acheter un en plastique recyclé. Certaines communes les distribuent gratuitement."
      },
      {
        id: "2",
        title: "Qu'est-ce qui peut être composté ?",
        content: "Oui : épluchures de fruits et légumes, marc de café, coquilles d'œufs, sachets de thé, feuilles mortes, tontes de gazon. Non : viande, poisson, produits laitiers, plantes malades, excréments d'animaux carnivores. Vous pouvez aussi composter : essuie-tout et mouchoirs en papier non traités, cartons bruns déchirés, cheveux et poils d'animaux, sciure de bois non traité, coquilles de noix. Les agrumes sont OK en petites quantités mais leur acidité peut ralentir le processus. Coupez vos déchets en petits morceaux pour accélérer la décomposition. Les coquilles d'œufs apportent du calcium mais broyez-les finement."
      },
      {
        id: "3",
        title: "Entretenir votre compost",
        content: "Retournez votre compost toutes les 2-3 semaines pour l'aérer. Maintenez-le humide comme une éponge essorée. Le compost est prêt après 6-12 mois quand il est noir et sent la terre. L'aération est cruciale : un compost qui manque d'oxygène sent mauvais et se décompose lentement. Utilisez une fourche ou un aérateur de compost. Si votre compost est trop sec, arrosez-le légèrement. S'il est trop humide, ajoutez des matières brunes. La température au cœur du compost peut atteindre 60-70°C - c'est bon signe ! Cela tue les graines et pathogènes. Un compost mûr sent la forêt, a une texture friable, et les matériaux d'origine ne sont plus reconnaissables."
      },
      {
        id: "4",
        title: "Résoudre les problèmes courants",
        content: "Mauvaises odeurs ? Votre compost est trop humide ou manque d'aération. Ajoutez des matières brunes et retournez-le. Moucherons ? Recouvrez les déchets frais avec des feuilles mortes ou du carton. Compost trop sec ? Arrosez et ajoutez plus de matières vertes. Compost qui ne chauffe pas ? Il manque d'azote - ajoutez des tontes de gazon ou du marc de café. Présence de rongeurs ? Ne compostez pas de restes de cuisine cuits et assurez-vous que votre composteur est bien fermé. Le compostage est un art qui s'apprend avec la pratique."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Sophie M.",
        date: "12 janvier 2026",
        content: "Mon compost est prêt après 8 mois ! Il sent bon et mes tomates adorent. Mon secret : j'ajoute régulièrement des coquilles d'œufs broyées.",
        likes: 31,
        replies: 12
      },
      {
        id: "2",
        author: "Thomas R.",
        date: "17 janvier 2026",
        content: "J'habite en appartement. Quelqu'un a-t-il des recommandations pour un composteur d'intérieur sans odeur ?",
        likes: 18,
        replies: 22
      },
      {
        id: "3",
        author: "Claire B.",
        date: "15 janvier 2026",
        content: "Le bokashi est top pour les appartements ! Aucune odeur, et en 2 semaines c'est prêt. Je le mélange ensuite à la terre de mes plantes.",
        likes: 27,
        replies: 9
      },
      {
        id: "4",
        author: "Pierre L.",
        date: "13 janvier 2026",
        content: "J'ai des moucherons dans mon compost, c'est normal ? Comment m'en débarrasser sans produits chimiques ?",
        likes: 14,
        replies: 18
      },
      {
        id: "5",
        author: "Nathalie F.",
        date: "16 janvier 2026",
        content: "Astuce anti-moucherons : je garde mes épluchures au congélateur et ne les ajoute au compost qu'une fois par semaine. Depuis, plus de problème !",
        likes: 41,
        replies: 16
      },
      {
        id: "6",
        author: "Marc D.",
        date: "18 janvier 2026",
        content: "Mon compost a 3 ans et produit un terreau incroyable ! Je n'achète plus de terre pour mes plantations. Économie et écologie réunies.",
        likes: 38,
        replies: 13
      },
      {
        id: "7",
        author: "Isabelle H.",
        date: "19 janvier 2026",
        content: "Ma mairie organise des ateliers gratuits sur le compostage. J'y ai appris la technique du lombricomposteur - magique pour les petits espaces !",
        likes: 22,
        replies: 8
      }
    ]
  },
  "solar-energy": {
    title: "Énergie Solaire",
    description: "Découvrez comment exploiter l'énergie du soleil pour produire de l'électricité propre et réduire vos factures.",
    sections: [
      {
        id: "1",
        title: "Types de panneaux solaires",
        content: "Les panneaux photovoltaïques convertissent la lumière en électricité. Les panneaux monocristallins offrent le meilleur rendement (18-22%) mais coûtent plus cher. Les polycristallins sont plus abordables avec un rendement de 15-17%. Les panneaux monocristallins sont reconnaissables à leur couleur noire uniforme et leurs cellules aux coins arrondis. Ils sont plus efficaces par temps nuageux et dans les espaces restreints. Les polycristallins ont un aspect bleuté marbré et offrent un meilleur rapport qualité-prix pour les grandes surfaces. Une nouvelle génération, les panneaux bifaciaux, captent la lumière des deux côtés et augmentent le rendement de 10-20%. Les panneaux PERC (Passivated Emitter and Rear Cell) représentent la technologie la plus avancée avec des rendements jusqu'à 24%."
      },
      {
        id: "2",
        title: "Installation et orientation",
        content: "En France, orientez vos panneaux vers le sud avec une inclinaison de 30-35°. Une installation de 3 kWc coûte environ 9000-12000€. Les aides de l'État peuvent réduire ce coût de 30-40%. L'orientation sud-est ou sud-ouest reste acceptable avec seulement 10-15% de perte. L'inclinaison optimale varie selon votre latitude : 30° dans le sud, 35° dans le nord. Une installation professionnelle est obligatoire pour bénéficier des aides et de la garantie. Comptez 1-2 jours d'installation pour une maison individuelle. Votre toiture doit être en bon état et capable de supporter 15-20 kg/m². Les démarches administratives incluent : déclaration préalable en mairie, demande de raccordement à Enedis."
      },
      {
        id: "3",
        title: "Rentabilité et autoconsommation",
        content: "Une installation solaire est amortie en 10-15 ans. L'autoconsommation vous permet d'utiliser directement l'électricité produite. Le surplus peut être revendu à EDF à 0,10€/kWh. Avec l'augmentation des prix de l'électricité (+40% depuis 2021), le retour sur investissement s'accélère. Une installation de 3 kWc produit environ 3500-4500 kWh/an selon votre région - soit 50-70% de la consommation d'un foyer moyen. Le taux d'autoconsommation sans batterie est de 30-40%, montant à 60-80% avec un système de stockage. Les batteries lithium coûtent 5000-10000€ mais les prix baissent chaque année."
      },
      {
        id: "4",
        title: "Entretien et performance",
        content: "Les panneaux solaires nécessitent peu d'entretien. Un nettoyage annuel suffit généralement - la pluie se charge du reste. Surveillez votre production via l'application de votre onduleur pour détecter rapidement les baisses de performance. La poussière, le pollen et les fientes d'oiseaux peuvent réduire le rendement de 5-15%. Si vous vivez près d'une route ou d'une zone agricole, un nettoyage bi-annuel est recommandé. Utilisez de l'eau déminéralisée et une raclette douce - jamais de nettoyeur haute pression ! Vérifiez annuellement les fixations et l'étanchéité. Avec un bon entretien, vos panneaux conservent 90% de leur puissance après 25 ans."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Laurent B.",
        date: "14 janvier 2026",
        content: "J'ai installé 6 kWc sur mon toit il y a 2 ans. Ma facture d'électricité a diminué de 65% ! Meilleur investissement de ma vie.",
        likes: 45,
        replies: 19
      },
      {
        id: "2",
        author: "Amélie K.",
        date: "16 janvier 2026",
        content: "Est-ce que ça vaut le coup d'installer des panneaux dans le nord de la France ? J'habite à Lille et j'hésite...",
        likes: 21,
        replies: 16
      },
      {
        id: "3",
        author: "François M.",
        date: "15 janvier 2026",
        content: "Même à Lille, c'est rentable ! J'ai 3 kWc depuis 3 ans et je produis 3200 kWh/an. Avec les aides, mon installation m'a coûté 6500€ net.",
        likes: 33,
        replies: 12
      },
      {
        id: "4",
        author: "Julie T.",
        date: "17 janvier 2026",
        content: "Question importante : quelle est la durée de vie réelle d'un onduleur ? Le mien a 8 ans et je me demande quand le remplacer...",
        likes: 18,
        replies: 14
      },
      {
        id: "5",
        author: "David R.",
        date: "18 janvier 2026",
        content: "J'ai ajouté une batterie de 10 kWh à mon installation existante. Maintenant j'atteins 75% d'autoconsommation contre 35% avant. Game changer !",
        likes: 51,
        replies: 25
      },
      {
        id: "6",
        author: "Sandrine P.",
        date: "13 janvier 2026",
        content: "Attention aux arnaques ! Vérifiez que l'installateur a la certification RGE (Reconnu Garant Environnement). C'est obligatoire pour les aides.",
        likes: 67,
        replies: 21
      }
    ]
  },
  "wind-energy": {
    title: "Énergie Éolienne",
    description: "Comprenez le fonctionnement des éoliennes et leur rôle dans la transition énergétique française.",
    sections: [
      {
        id: "1",
        title: "Comment fonctionnent les éoliennes",
        content: "Les éoliennes convertissent l'énergie cinétique du vent en électricité. Une éolienne de 2 MW peut alimenter 2000 foyers. Les pales tournent entre 10-20 tours/minute malgré leur apparence lente. Le vent fait tourner les pales qui entraînent un générateur situé dans la nacelle. Un multiplicateur augmente la vitesse de rotation de 1:100 pour optimiser la production. Les éoliennes modernes démarrent avec des vents de 10-15 km/h et s'arrêtent automatiquement au-delà de 90 km/h pour éviter les dommages. La France possède le deuxième gisement éolien d'Europe après le Royaume-Uni. Une éolienne terrestre de 3 MW produit environ 6-7 millions de kWh par an, soit la consommation de 1500 foyers. Les éoliennes offshore sont encore plus puissantes : 8-15 MW par unité."
      },
      {
        id: "2",
        title: "Éoliennes domestiques",
        content: "Les petites éoliennes (2-10 kW) conviennent aux zones rurales venteuses. Installation : 15000-40000€. Rentabilité difficile dans les zones peu ventées. Un mât de 12-18m minimum est recommandé. Pour qu'une éolienne domestique soit rentable, il faut une vitesse de vent moyenne d'au moins 5 m/s (18 km/h). Consultez les cartes de vent de Météo France pour votre zone. Les éoliennes horizontales sont plus efficaces mais plus encombrantes. Les verticales sont plus compactes mais moins performantes. L'installation nécessite un permis de construire au-delà de 12m de hauteur. Prévoyez un recul d'au moins 1,5 fois la hauteur totale par rapport aux habitations voisines."
      },
      {
        id: "3",
        title: "Parcs éoliens citoyens",
        content: "Participez financièrement à des parcs éoliens collectifs. Investissement min : 100-500€. Rendement : 3-5% par an. Vous contribuez à la transition énergétique tout en bénéficiant des revenus. Le financement participatif permet aux citoyens de devenir actionnaires des parcs éoliens de leur territoire. Plateforme recommandée : Énergie Partagée, qui a déjà financé 200+ projets en France. Vous recevez des dividendes proportionnels à votre investissement, généralement versés annuellement. C'est un placement à long terme (15-20 ans) avec un risque modéré. Au-delà du rendement financier, vous participez aux décisions et à la gouvernance locale de l'énergie."
      },
      {
        id: "4",
        title: "Impact environnemental et acceptabilité",
        content: "Les éoliennes ont un bilan carbone très favorable : une éolienne produit en 6-12 mois l'énergie nécessaire à sa fabrication, son installation et son démantèlement. Sur 20 ans, elle évite l'émission de 5000-7000 tonnes de CO2 par rapport aux énergies fossiles. L'impact sur les oiseaux est réel mais faible comparé aux autres causes de mortalité aviaire (bâtiments vitrés, chats, routes). Des études radar permettent d'arrêter les éoliennes lors des migrations. L'acceptabilité sociale s'améliore quand les riverains bénéficient directement du projet. Le démantèlement est obligatoire et financé par une garantie bancaire."
      }
    ],
    posts: [
      {
        id: "1",
        author: "François V.",
        date: "13 janvier 2026",
        content: "Je participe au parc éolien de Saint-Brieuc depuis 3 ans. Super expérience ! Le rendement est stable et je suis fier de contribuer à l'énergie verte.",
        likes: 38,
        replies: 14
      },
      {
        id: "2",
        author: "Claire N.",
        date: "19 janvier 2026",
        content: "Quelqu'un connait-il des projets éoliens citoyens en Occitanie ? J'aimerais investir localement.",
        likes: 16,
        replies: 11
      },
      {
        id: "3",
        author: "Philippe G.",
        date: "15 janvier 2026",
        content: "J'ai investi 2000€ dans le projet 'Vent du Morvan'. Après 2 ans, j'ai reçu 140€ de dividendes. Pas mal pour un placement éthique !",
        likes: 29,
        replies: 9
      },
      {
        id: "4",
        author: "Marie-Claire B.",
        date: "17 janvier 2026",
        content: "Les éoliennes près de chez moi font du bruit la nuit. C'est supportable mais je comprends les oppositions. La distance minimale devrait être 500m minimum.",
        likes: 24,
        replies: 31
      },
      {
        id: "5",
        author: "Julien T.",
        date: "16 janvier 2026",
        content: "Info importante : les éoliennes offshore de St-Nazaire produisent déjà 20% de l'électricité de Loire-Atlantique ! L'offshore a un énorme potentiel.",
        likes: 42,
        replies: 18
      },
      {
        id: "6",
        author: "Sylvie R.",
        date: "18 janvier 2026",
        content: "J'ai visité un parc éolien avec ma classe de CM2. Les enfants ont adoré ! Il faut plus de pédagogie pour expliquer la transition énergétique.",
        likes: 35,
        replies: 12
      },
      {
        id: "7",
        author: "Antoine D.",
        date: "14 janvier 2026",
        content: "Question technique : pourquoi certaines éoliennes tournent alors que d'autres sont arrêtées dans le même parc ?",
        likes: 19,
        replies: 15
      }
    ]
  },
  "pollinators": {
    title: "Protection des Pollinisateurs",
    description: "Aidez à sauver les abeilles et autres pollinisateurs essentiels à notre écosystème.",
    sections: [
      {
        id: "1",
        title: "L'importance des pollinisateurs",
        content: "Les pollinisateurs (abeilles, papillons, bourdons) sont responsables de la reproduction de 75% des cultures alimentaires. En France, 30% des colonies d'abeilles disparaissent chaque année. Leur protection est cruciale. Sans pollinisateurs, nous perdrions les pommes, cerises, tomates, courges, amandes, et bien d'autres aliments. La valeur économique de la pollinisation en France est estimée à 2,3 milliards d'euros par an. Il existe 1000 espèces d'abeilles sauvages en France, souvent plus efficaces que l'abeille domestique. Les causes du déclin : pesticides néonicotinoïdes, perte d'habitat, monocultures, parasites (varroa), changement climatique. Le syndrome d'effondrement des colonies touche 30-50% des ruches selon les années."
      },
      {
        id: "2",
        title: "Créer un jardin favorable aux pollinisateurs",
        content: "Plantez des fleurs mellifères : lavande, thym, tournesol, phacélie. Évitez les pesticides. Laissez une zone sauvage dans votre jardin. Installez un hôtel à insectes et un point d'eau peu profond. Privilégiez les espèces locales et les variétés anciennes, plus riches en nectar. Évitez les fleurs doubles ornementales, stériles pour les insectes. Semez des prairies fleuries avec bourrache, bleuets, coquelicots, trèfle blanc. Pensez à la succession florale : des fleurs de mars à octobre pour nourrir les pollinisateurs toute la saison. Au printemps : crocus, perce-neige, saules. En été : lavande, phacélie, tournesol. En automne : lierre, asters, sédums."
      },
      {
        id: "3",
        title: "Participer à la sauvegarde",
        content: "Installez une ruche si vous avez l'espace (formation obligatoire). Parrainez des ruches. Achetez du miel local. Signalez les essaimages sur les plateformes dédiées plutôt que d'appeler les pompiers. Une ruche nécessite au minimum 200m² de terrain avec au moins 3h de soleil/jour. La formation apicole de base dure 2-3 jours et coûte 150-300€. Rejoignez un rucher-école ou un syndicat apicole local. Le parrainage de ruches (40-80€/an) permet de soutenir les apiculteurs tout en recevant du miel. Achetez du miel français : 70% du miel consommé en France est importé, souvent de mauvaise qualité. Un miel local non chauffé conserve tous ses bienfaits."
      },
      {
        id: "4",
        title: "Les hôtels à insectes : bien faire",
        content: "Tous les hôtels à insectes ne se valent pas ! Beaucoup vendus dans le commerce sont inefficaces voire dangereux. Les tiges de bambou doivent être ébavurées et fermées à l'arrière. Diamètres variés : 2-12mm pour accueillir différentes espèces. Orientation sud/sud-est, abrité de la pluie et du vent. Installez-le entre 30cm et 2m de hauteur. Les bûches percées doivent utiliser du bois dur non traité. Évitez les pommes de pin et la paille qui attirent les parasites mais pas les pollinisateurs. Nettoyez les tunnels tous les 2-3 ans pour éviter la propagation de maladies. Installez l'hôtel près des fleurs car les abeilles solitaires ont un rayon d'action limité."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Isabelle G.",
        date: "11 janvier 2026",
        content: "J'ai planté 20m² de fleurs mellifères dans mon jardin. C'est incroyable le nombre d'abeilles et de papillons que j'observe maintenant !",
        likes: 52,
        replies: 18
      },
      {
        id: "2",
        author: "David P.",
        date: "18 janvier 2026",
        content: "Je veux installer un hôtel à insectes. Des conseils sur le meilleur emplacement ?",
        likes: 14,
        replies: 20
      },
      {
        id: "3",
        author: "Catherine L.",
        date: "16 janvier 2026",
        content: "Mon hôtel à insectes est occupé à 100% ! J'ai même observé des osmies rousses, une espèce rare. Tellement gratifiant !",
        likes: 38,
        replies: 13
      },
      {
        id: "4",
        author: "Michel R.",
        date: "15 janvier 2026",
        content: "Attention : j'ai arrêté de traiter ma pelouse et maintenant elle est pleine de trèfle blanc. Les abeilles adorent ! Ma facture d'eau a aussi baissé.",
        likes: 44,
        replies: 16
      },
      {
        id: "5",
        author: "Véronique M.",
        date: "17 janvier 2026",
        content: "Je parraine 2 ruches depuis 3 ans chez un apiculteur de ma région. Je reçois 10kg de miel/an et j'aide la biodiversité locale. Recommandé !",
        likes: 31,
        replies: 11
      },
      {
        id: "6",
        author: "Olivier T.",
        date: "14 janvier 2026",
        content: "J'ai installé une ruche dans mon jardin après une formation. C'est fascinant et moins difficile que je pensais. Mes voisins sont ravis !",
        likes: 49,
        replies: 24
      }
    ]
  },
  "ecological-corridors": {
    title: "Corridors Écologiques",
    description: "Comprenez l'importance des corridors écologiques pour la biodiversité urbaine et rurale.",
    sections: [
      {
        id: "1",
        title: "Qu'est-ce qu'un corridor écologique ?",
        content: "Les corridors écologiques sont des passages naturels qui relient différents habitats. Ils permettent aux animaux de se déplacer, se nourrir et se reproduire. Essentiels pour maintenir la diversité génétique des populations. La Trame Verte et Bleue est le réseau français de corridors écologiques : 'verte' pour les espaces terrestres, 'bleue' pour les cours d'eau et zones humides. Les corridors peuvent être linéaires (haies, rivières, chemins), discontinus (mares, bosquets), ou paysagers (mosaïques agricoles). Ils sont vitaux pour les espèces à grand territoire comme les cerfs, mais aussi pour les petits mammifères, amphibiens, et insectes. Sans corridors, les populations animales se fragmentent et s'appauvrissent génétiquement."
      },
      {
        id: "2",
        title: "Corridors en milieu urbain",
        content: "En ville, les corridors peuvent être des alignements d'arbres, des parcs connectés, ou des toitures végétalisées. Même un balcon fleuri peut servir de relais pour les pollinisateurs. Les villes concentrent 80% de la population française mais peuvent accueillir une biodiversité surprenante si elles sont aménagées intelligemment. Les rues plantées d'arbres permettent aux oiseaux et écureuils de se déplacer. Les berges végétalisées des rivières urbaines servent de corridors pour les poissons, amphibiens et oiseaux. Les jardins partagés et espaces verts doivent être connectés, pas isolés. Les murs végétalisés et toits verts créent des habitats verticaux pour insectes et oiseaux."
      },
      {
        id: "3",
        title: "Créer des corridors dans votre quartier",
        content: "Plantez des haies locales plutôt que des murs. Participez aux projets de végétalisation urbaine. Créez des passages pour les hérissons dans votre clôture (15x15cm). Installez des nichoirs. Les haies champêtres mixtes (noisetier, aubépine, prunellier, sureau) offrent nourriture et abri toute l'année. Évitez les haies mono-espèce (thuyas, lauriers) qui n'abritent aucune faune. Un passage hérisson de 13x13cm suffit - percez vos clôtures en bas. Les hérissons parcourent 1-2km par nuit pour se nourrir : ils ont besoin de circuler. Proposez à votre commune de réduire l'éclairage nocturne : la pollution lumineuse perturbe 60% des espèces."
      },
      {
        id: "4",
        title: "Mesurer l'impact des corridors",
        content: "Les scientifiques utilisent des pièges photographiques, le suivi GPS d'animaux, et les analyses génétiques pour évaluer l'efficacité des corridors. Les résultats sont probants : dans les zones où des corridors ont été restaurés, la diversité génétique des populations augmente de 30-50% en 5-10 ans. Le retour d'espèces disparues est observé : loutres dans les rivières franciliennes, lynx dans le Jura, voire loups qui recolonisent en suivant les vallées. Les 'passages à faune' sous ou sur les routes sauvent des milliers d'animaux. En France, 50000 sangliers, 40000 chevreuils et 30000 renards meurent chaque année sur les routes. Les écoducs réduisent cette mortalité de 80-95%."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Émilie S.",
        date: "10 janvier 2026",
        content: "Notre association a créé un corridor de 2 km reliant 3 parcs. On a déjà observé le retour de plusieurs espèces d'oiseaux !",
        likes: 67,
        replies: 25
      },
      {
        id: "2",
        author: "Marc T.",
        date: "16 janvier 2026",
        content: "Comment convaincre ma copropriété de créer un passage pour les hérissons ? Des arguments à partager ?",
        likes: 19,
        replies: 13
      },
      {
        id: "3",
        author: "Lucie B.",
        date: "15 janvier 2026",
        content: "J'ai percé ma clôture pour les hérissons et installé une caméra nocturne. J'ai filmé 3 individus différents qui passent chaque nuit !",
        likes: 54,
        replies: 18
      },
      {
        id: "4",
        author: "Bernard F.",
        date: "17 janvier 2026",
        content: "Notre rue a remplacé les thuyas par des haies champêtres. En 2 ans, on a vu revenir des mésanges, rouge-gorges et même un pic vert !",
        likes: 41,
        replies: 14
      },
      {
        id: "5",
        author: "Anne-Sophie D.",
        date: "18 janvier 2026",
        content: "Ma commune a construit un écoduc au-dessus de la départementale. Magnifique ouvrage ! Les sangliers et chevreuils l'utilisent déjà.",
        likes: 36,
        replies: 11
      }
    ]
  },
  "shared-gardens": {
    title: "Jardins Partagés",
    description: "Rejoignez un jardin partagé pour cultiver vos légumes et renforcer les liens sociaux de votre quartier.",
    sections: [
      {
        id: "1",
        title: "Trouver ou créer un jardin partagé",
        content: "Recherchez sur jevi.com ou auprès de votre mairie. Pour créer un jardin : trouvez un terrain, formez un collectif de 10-15 personnes, contactez la mairie, rédigez une charte, et organisez les parcelles. Les terrains peuvent être municipaux, privés mis à disposition, ou même des friches récupérées. La convention d'occupation dure généralement 3-9 ans renouvelable. Budget de départ : 2000-5000€ pour outils, compost, grillage, abri. Cherchez des financements auprès de la Fondation de France, fondations locales, ou participez à l'appel à projets 'Jardins Partagés' de votre région. Il existe 250000 jardiniers dans 5000+ jardins partagés en France."
      },
      {
        id: "2",
        title: "Organiser un jardin collectif",
        content: "Définissez des règles claires : horaires, répartition des tâches communes, gestion de l'eau, interdiction des pesticides. Prévoyez des moments conviviaux. Un coordinateur facilite les échanges. Rédigez une charte signée par tous : respect mutuel, jardinage bio, partage des connaissances, entretien des espaces communs. Organisez une AG annuelle pour décider ensemble des orientations. Créez des commissions (outils, événements, communication). Les tâches communes (tonte, compost, arrosage des semis) sont souvent planifiées par rotation. Certains jardins adoptent un système de 'gardiens' mensuels. Organisez des ateliers mensuels : semis, taille, greffage, conservation."
      },
      {
        id: "3",
        title: "Cultiver en harmonie",
        content: "Partagez vos connaissances. Organisez des ateliers de jardinage. Pratiquez la rotation des cultures. Créez une zone de compost collectif. Échangez semences et plants avec les autres jardiniers. La rotation évite l'épuisement du sol : ne cultivez pas la même famille au même endroit 2 ans de suite. Alternez légumes-feuilles, légumes-fruits, légumes-racines, légumineuses. Les associations de plantes (compagnonnage) optimisent l'espace et repoussent les ravageurs : tomates + basilic, carottes + poireaux. Pratiquez le paillage pour garder l'humidité et limiter les adventices. Le compost collectif transforme vos déchets verts en or noir."
      },
      {
        id: "4",
        title: "Impact social et environnemental",
        content: "Les jardins partagés sont bien plus que des lieux de production alimentaire. Ils créent du lien social dans des quartiers souvent anonymes. Les études montrent une réduction de 30% de l'isolement des personnes âgées impliquées. Les enfants qui jardinent mangent 2 fois plus de légumes. C'est un outil pédagogique exceptionnel : 80% des jardins accueillent des écoles. L'impact environnemental est significatif : absorption de CO2, îlots de fraîcheur (-3°C l'été), refuge pour la biodiversité urbaine. Un jardin de 1000m² produit 300-500 kg de légumes/an, économisant 1000-1500€ aux familles. La résilience alimentaire locale s'en trouve renforcée."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Nathalie F.",
        date: "09 janvier 2026",
        content: "Notre jardin partagé à Belleville a 5 ans ! C'est devenu bien plus qu'un lieu de culture : un vrai lieu de vie et de partage intergénérationnel.",
        likes: 71,
        replies: 31
      },
      {
        id: "2",
        author: "Pierre L.",
        date: "17 janvier 2026",
        content: "Je cherche à rejoindre un jardin partagé dans le 13ème arrondissement de Paris. Des recommandations ?",
        likes: 22,
        replies: 17
      },
      {
        id: "3",
        author: "Martine D.",
        date: "15 janvier 2026",
        content: "À 68 ans, le jardin partagé m'a sauvée de la solitude après mon veuvage. J'y ai trouvé une nouvelle famille et j'apprends encore !",
        likes: 89,
        replies: 28
      },
      {
        id: "4",
        author: "Karim B.",
        date: "16 janvier 2026",
        content: "Grâce au jardin, mes enfants savent d'où viennent les tomates ! Ils adorent récolter et goûter. Éducatif et ludique.",
        likes: 43,
        replies: 12
      },
      {
        id: "5",
        author: "Sylvie R.",
        date: "18 janvier 2026",
        content: "Notre jardin organise une grainothèque. On échange nos graines de variétés anciennes. J'ai découvert la tomate 'Cœur de Bœuf' !",
        likes: 36,
        replies: 14
      }
    ]
  },
  "permaculture": {
    title: "Permaculture",
    description: "Découvrez les principes de la permaculture pour un jardinage durable et productif.",
    sections: [
      {
        id: "1",
        title: "Les principes de base",
        content: "La permaculture vise à créer des systèmes agricoles durables inspirés de la nature. Principes clés : observer avant d'agir, favoriser la diversité, recycler les ressources, minimiser les intrants externes. Les 3 éthiques : prendre soin de la Terre, prendre soin des humains, partager équitablement. Les 12 principes de David Holmgren guident la conception : observer et interagir, capter et stocker l'énergie, obtenir une récolte, appliquer l'autorégulation, utiliser les ressources renouvelables, ne pas produire de déchets, conception d'ensemble, intégrer plutôt que séparer, petit et lent, valoriser la diversité, utiliser les interfaces, réagir au changement avec créativité."
      },
      {
        id: "2",
        title: "Techniques essentielles",
        content: "Paillage pour retenir l'humidité. Associations de plantes (compagnonnage). Création de buttes de culture. Culture sur lasagnes. Récupération d'eau de pluie. Zéro labour pour préserver le sol. Le paillage (paille, foin, BRF) maintient l'humidité, nourrit le sol, limite les adventices, et protège du gel. Épaisseur : 5-10cm. Le compagnonnage optimise l'espace et la santé des plantes : 'Les 3 sœurs' (maïs-haricots-courges), tomates-basilic-œillets d'Inde. Les buttes de culture (Philip Forrer, Hugelkultur) drainent, accumulent la chaleur, et créent du micro-climat. La lasagne alterne couches carbonées et azotées pour un sol fertile instantané."
      },
      {
        id: "3",
        title: "Démarrer en permaculture",
        content: "Commencez petit : une planche de 2m² suffit. Observez votre terrain pendant une saison. Lisez 'Introduction à la permaculture' de Bill Mollison. Suivez des formations locales ou en ligne. Notez le parcours du soleil, les zones humides/sèches, les vents dominants, la pente, les plantes spontanées. Dessinez un plan en zonant : zone 1 (près de la maison, visites quotidiennes), zone 2 (2-3 fois/semaine), zone 3 (hebdomadaire), zone 4 (mensuel), zone 5 (sauvage, non-intervention). Commencez par un petit potager en appliquant les bases : paillage, compost, associations. Puis étendez progressivement."
      },
      {
        id: "4",
        title: "Permaculture urbaine et petits espaces",
        content: "La permaculture s'adapte à tous les espaces, même un balcon ! Sur 2m² de balcon : potager vertical, pots empilés, sacs de culture, jardinières suspendues. Priorisez les aromatiques et petits légumes (tomates cerises, salades, radis). En ville, chaque mètre carré compte. Les murs végétalisés produisent 20 kg/m²/an de légumes-feuilles. Les toits potagers se multiplient (Agripolis Paris). Participez à des projets collectifs : incroyables comestibles, guerilla gardening, végétalisation de pied d'immeuble. Les plantes en pots nécessitent plus d'arrosage : paillage indispensable et ollas (pots en terre cuite enterrés) efficaces."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Julien M.",
        date: "08 janvier 2026",
        content: "3 ans de permaculture : mon potager de 30m² produit autant que mon ancien potager de 80m² ! Et je passe 3x moins de temps à l'entretenir.",
        likes: 89,
        replies: 34
      },
      {
        id: "2",
        author: "Sandrine H.",
        date: "15 janvier 2026",
        content: "Débutante en permaculture. Par quelles plantes commencer ? J'ai un petit balcon orienté sud.",
        likes: 26,
        replies: 28
      },
      {
        id: "3",
        author: "Céline T.",
        date: "16 janvier 2026",
        content: "Sur mon balcon de 3m², je cultive tomates cerises, basilic, salades et radis. Production constante d'avril à octobre !",
        likes: 47,
        replies: 15
      },
      {
        id: "4",
        author: "Raphaël B.",
        date: "17 janvier 2026",
        content: "J'ai suivi le CCP l'an dernier. Transformateur ! Je vois maintenant mon jardin comme un écosystème et non une bataille contre la nature.",
        likes: 64,
        replies: 22
      },
      {
        id: "5",
        author: "Valérie G.",
        date: "14 janvier 2026",
        content: "Ma butte Hugelkultur a 2 ans. Incroyable ! Elle retient l'humidité, je n'arrose presque plus. Mes courges y sont gigantesques.",
        likes: 55,
        replies: 18
      },
      {
        id: "6",
        author: "Patrick L.",
        date: "18 janvier 2026",
        content: "Livre recommandé : 'La Révolution d'un Seul Brin de Paille' de Masanobu Fukuoka. Vision inspirante de l'agriculture naturelle.",
        likes: 39,
        replies: 11
      },
      {
        id: "7",
        author: "Élodie F.",
        date: "13 janvier 2026",
        content: "Notre famille a converti 200m² de pelouse en jardin-forêt. Après 5 ans, on récolte fruits, légumes, champignons avec peu d'entretien !",
        likes: 72,
        replies: 29
      }
    ]
  },
  "cycling-infrastructure": {
    title: "Infrastructures Cyclables",
    description: "Informez-vous sur le développement des infrastructures cyclables en France et comment y contribuer.",
    sections: [
      {
        id: "1",
        title: "Types d'infrastructures cyclables",
        content: "Pistes cyclables séparées (idéal), bandes cyclables sur chaussée, voies vertes (partagées piétons), zones 30 apaisées, double-sens cyclables. La France compte 57000 km d'aménagements cyclables. Les pistes cyclables séparées (avec bordure physique) sont les plus sûres : réduction de 90% des accidents. Les bandes cyclables peintes offrent moins de protection mais sont plus faciles à implanter. Les voies vertes en site propre sont parfaites pour loisirs et trajets péri-urbains. Les zones 30 généralisées (comme à Paris) réduisent la vitesse automobile et sécurisent le vélo. Le double-sens cyclable obligatoire en zone 30 depuis 2010."
      },
      {
        id: "2",
        title: "Sécurité et bonnes pratiques",
        content: "Portez un casque et un gilet réfléchissant. Utilisez des lumières avant/arrière. Signalez vos changements de direction. Respectez les feux et les zones piétonnes. Verrouillez votre vélo avec un antivol en U. Le casque n'est obligatoire que pour les -12 ans mais fortement recommandé. Éclairage obligatoire la nuit et par faible visibilité : amende de 11€. Équipez-vous de rétro-réfléchissants (gilet jaune en zone hors agglomération). Un bon antivol coûte 50-100€ mais évite le vol : 400000 vélos volés/an en France ! Attachez cadre + roue à un point fixe. L'assurance vélo (20-50€/an) couvre vol et casse."
      },
      {
        id: "3",
        title: "Plaider pour plus d'infrastructures",
        content: "Participez aux consultations publiques. Rejoignez les associations cyclistes locales (FUB). Signalez les zones dangereuses sur geovelo.fr. Interpellez vos élus. Organisez des vélorutions. La FUB (Fédération des Usagers de la Bicyclette) représente 350 associations locales. Adhérez (20-40€/an) pour peser collectivement. Le baromètre des villes cyclables (tous les 2 ans) évalue votre ville : participez ! Les résultats influencent les politiques locales. Interpellez vos élus par mail ou lors de conseils municipaux publics. Demandez : continuité des pistes, réduction du stationnement automobile, zones 30, arceaux vélo."
      },
      {
        id: "4",
        title: "Vélo et intermodalité",
        content: "L'avenir est au mix vélo + transports en commun. Les parkings vélo sécurisés en gare (vélostations) se multiplient : 250 gares équipées, objectif 500 en 2027. Certains abonnements TER incluent le transport vélo gratuit. Les TGV acceptent les vélos démontés en housse, et parfois les vélos montés (places limitées, réservation obligatoire). Les vélos pliants entrent partout sans supplément. Le combo vélo-train permet des trajets domicile-travail de 20-50 km. Les services de location longue durée en gare (Vélogik) facilitent le dernier kilomètre. Les bus urbains s'équipent de racks vélo (Grenoble, Annecy)."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Alexandre D.",
        date: "12 janvier 2026",
        content: "Marseille a enfin inauguré 15 km de nouvelles pistes ! Le nombre de cyclistes a doublé en 6 mois. Preuve que l'infrastructure crée la demande.",
        likes: 93,
        replies: 42
      },
      {
        id: "2",
        author: "Camille B.",
        date: "19 janvier 2026",
        content: "Comment signaler une piste cyclable dangereuse à ma mairie ? Il y a un nid-de-poule énorme près de chez moi.",
        likes: 31,
        replies: 15
      },
      {
        id: "3",
        author: "Hugo M.",
        date: "17 janvier 2026",
        content: "J'utilise l'appli GeoVelo pour signaler les problèmes. La mairie reçoit directement les alertes et répare généralement en 2-3 semaines !",
        likes: 48,
        replies: 12
      },
      {
        id: "4",
        author: "Laure T.",
        date: "15 janvier 2026",
        content: "Lyon vient d'installer 500 nouveaux arceaux vélo dans mon quartier. Enfin ! Je ne trouve plus systématiquement ma roue attachée à un arbre...",
        likes: 37,
        replies: 9
      },
      {
        id: "5",
        author: "Sébastien R.",
        date: "16 janvier 2026",
        content: "La vélorution mensuelle de ma ville rassemble 200+ cyclistes. Ambiance festive et impact médiatique garanti. Rejoignez-nous !",
        likes: 56,
        replies: 18
      },
      {
        id: "6",
        author: "Anaïs L.",
        date: "18 janvier 2026",
        content: "Mon employeur a installé des douches et un local vélo sécurisé. Depuis, on est passés de 5 à 30 vélotafeurs ! L'infrastructure d'entreprise compte aussi.",
        likes: 44,
        replies: 14
      }
    ]
  },
  "electric-transport": {
    title: "Transports Électriques",
    description: "Explorez les options de mobilité électrique : vélos, trottinettes, voitures et transports en commun.",
    sections: [
      {
        id: "1",
        title: "Vélos et trottinettes électriques",
        content: "Les VAE (vélos à assistance électrique) permettent de parcourir 40-80 km avec une charge. Prix : 800-3000€. Aides : jusqu'à 400€ de l'État + bonus locaux. Les trottinettes électriques sont idéales pour les trajets courts (<5km). Les VAE nivellent les dénivelés et permettent d'arriver au travail sans transpirer. Autonomie selon batterie (300-600 Wh), poids du cycliste, dénivelé, et assistance utilisée. Les moteurs sont soit dans le moyeu (discret, simple) soit dans le pédalier (plus naturel, meilleur sur côtes). La batterie se recharge en 3-6h sur prise normale, coût électrique : 0,10-0,20€/charge. Durée de vie : 500-1000 cycles (3-7 ans)."
      },
      {
        id: "2",
        title: "Voitures électriques",
        content: "Autonomie moyenne : 300-500 km. Recharge à domicile (8h sur prise normale) ou bornes rapides (30 min pour 80%). Bonus écologique : jusqu'à 7000€. Coût d'usage : 3x moins cher qu'un véhicule thermique. Les modèles populaires : Renault Zoé (32000€), Peugeot e-208 (35000€), Tesla Model 3 (42000€), Dacia Spring (20000€). Avec les aides, une Dacia Spring coûte 13000€ ! L'autonomie réelle est 20% inférieure aux chiffres constructeurs. En hiver, la perte peut atteindre 30-40% (chauffage). Recharge domicile : wallbox 7 kW (800-1500€ installée) charge en 6-8h. Coût électricité à domicile : 2-3€/100 km vs 8-10€ pour essence."
      },
      {
        id: "3",
        title: "Transports en commun électriques",
        content: "Bus électriques, tramways, métros : le réseau français s'électrifie rapidement. Paris vise 100% de bus électriques d'ici 2025. Privilégiez les transports collectifs pour réduire votre empreinte carbone. Les tramways fonctionnent tous à l'électricité : 30 réseaux en France. Les bus électriques : 6000 en circulation, objectif 15000 en 2030. Avantages : silencieux, zéro émission locale, confort (pas de vibrations diesel). Un bus électrique coûte 2x plus cher à l'achat (350000€ vs 180000€) mais 30% moins cher sur sa durée de vie. Les métros sont électriques depuis toujours, avec récupération d'énergie au freinage."
      },
      {
        id: "4",
        title: "L'hydrogène : le futur ?",
        content: "Les véhicules à hydrogène utilisent une pile à combustible produisant électricité + eau. Avantages : recharge rapide (5 min), grande autonomie (500-800 km), zéro émission. Inconvénients : prix élevé, réseau de stations limité (30 en France), production d'hydrogène encore carbonée. Toyota Mirai et Hyundai Nexo sont les seuls modèles disponibles : 70000-80000€. Les bus et camions à hydrogène sont plus prometteurs : 100+ bus en France (Pau, Versailles, Lens). L'hydrogène vert (produit par électrolyse avec énergie renouvelable) est l'objectif mais représente <5% actuellement."
      }
    ],
    posts: [
      {
        id: "1",
        author: "Stéphane R.",
        date: "11 janvier 2026",
        content: "J'ai acheté un VAE il y a 1 an : 3500 km parcourus, 0€ d'essence, et j'ai perdu 8 kg ! Meilleur achat de ma vie après ma maison.",
        likes: 104,
        replies: 46
      },
      {
        id: "2",
        author: "Léa W.",
        date: "18 janvier 2026",
        content: "Question : quelle est la durée de vie d'une batterie de VAE ? Et combien coûte son remplacement ?",
        likes: 37,
        replies: 24
      },
      {
        id: "3",
        author: "Maxime B.",
        date: "16 janvier 2026",
        content: "Batterie VAE : 500-1000 cycles = 3-7 ans. Remplacement : 300-600€ selon modèle. Mais on trouve des batteries reconditionnées à 200€ !",
        likes: 52,
        replies: 18
      },
      {
        id: "4",
        author: "Caroline F.",
        date: "15 janvier 2026",
        content: "J'ai acheté une Renault Zoé d'occasion (2019) à 15000€. Avec les aides, ça me revient à 12000€. Autonomie 300 km, parfait pour mes besoins !",
        likes: 68,
        replies: 31
      },
      {
        id: "5",
        author: "Thierry L.",
        date: "17 janvier 2026",
        content: "Mon bus de ville est tout neuf et électrique. Silencieux et fluide ! La qualité de l'air en ville s'améliore vraiment.",
        likes: 41,
        replies: 13
      },
      {
        id: "6",
        author: "Émilie D.",
        date: "14 janvier 2026",
        content: "Trottinette électrique : géniale pour les 2 km domicile-gare ! Je la plie et la prends dans le train. 30 min gagnées chaque jour.",
        likes: 55,
        replies: 19
      },
      {
        id: "7",
        author: "Nicolas P.",
        date: "19 janvier 2026",
        content: "Attention à l'achat de voiture électrique d'occasion : vérifiez l'état de la batterie (certificat de santé). Une batterie dégradée coûte 5000-8000€ !",
        likes: 73,
        replies: 22
      }
    ]
  }
};

export function ResourceContent({ categoryId, subcategoryId, onClose, onOrangeModeChange }: ResourceContentProps) {
  const [isOrangeMode, setIsOrangeMode] = useState(false);
  const commentsRef = useRef<HTMLDivElement>(null);

  const data = resourceData[subcategoryId];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const shouldBeOrange = entry.isIntersecting;
          setIsOrangeMode(shouldBeOrange);
          onOrangeModeChange(shouldBeOrange);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "-100px 0px 0px 0px"
      }
    );

    if (commentsRef.current) {
      observer.observe(commentsRef.current);
    }

    return () => {
      if (commentsRef.current) {
        observer.unobserve(commentsRef.current);
      }
      // Reset to green when unmounting
      onOrangeModeChange(false);
    };
  }, [onOrangeModeChange]);

  if (!data) {
    return null;
  }

  const headerClass = isOrangeMode
    ? "bg-gradient-to-r from-orange-600 to-amber-600"
    : "bg-gradient-to-r from-emerald-600 to-teal-600";
  
  const iconColorClass = isOrangeMode ? "text-orange-600" : "text-emerald-600";
  const textColorClass = isOrangeMode ? "text-orange-900" : "text-emerald-900";
  const lightTextColorClass = isOrangeMode ? "text-orange-700" : "text-emerald-700";
  const borderColorClass = isOrangeMode ? "border-orange-100" : "border-emerald-100";
  const bgColorClass = isOrangeMode ? "bg-orange-50/50" : "bg-emerald-50/50";
  const buttonBgClass = isOrangeMode ? "bg-orange-600" : "bg-emerald-600";
  const buttonHoverClass = isOrangeMode ? "hover:bg-orange-700" : "hover:bg-emerald-700";
  const lightBgClass = isOrangeMode ? "from-orange-50 to-amber-50" : "from-emerald-50 to-teal-50";
  const borderClass = isOrangeMode ? "border-orange-200" : "border-emerald-200";
  const accentTextClass = isOrangeMode ? "text-orange-50" : "text-emerald-50";

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className={`${headerClass} text-white p-6 rounded-2xl mb-6 transition-colors duration-500`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5" />
              <span className="text-sm opacity-90">Ressource Éducative</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
            <p className={accentTextClass}>{data.description}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-8">
        {/* Educational Sections */}
        <div className="space-y-6">
          <div className={`flex items-center gap-2 ${textColorClass} transition-colors duration-500`}>
            <Lightbulb className={`w-5 h-5 ${iconColorClass} transition-colors duration-500`} />
            <h3 className="text-xl font-semibold">Guides et Informations</h3>
          </div>
          
          {data.sections.map((section, index) => (
            <Card key={section.id} className={`p-5 ${bgColorClass} ${borderColorClass} transition-colors duration-500`}>
              <h4 className={`font-semibold ${textColorClass} mb-3 flex items-center gap-2 transition-colors duration-500`}>
                <span className={`w-7 h-7 ${buttonBgClass} text-white rounded-full flex items-center justify-center text-sm transition-colors duration-500`}>
                  {index + 1}
                </span>
                {section.title}
              </h4>
              <p className={`${lightTextColorClass} leading-relaxed transition-colors duration-500`}>{section.content}</p>
            </Card>
          ))}
        </div>

        {/* Community Posts */}
        <div ref={commentsRef} className={`space-y-6 pt-6 border-t ${borderColorClass} transition-colors duration-500`}>
          <div className={`flex items-center gap-2 ${textColorClass} transition-colors duration-500`}>
            <MessageCircle className={`w-5 h-5 ${iconColorClass} transition-colors duration-500`} />
            <h3 className="text-xl font-semibold">Discussions de la Communauté</h3>
          </div>

          {data.posts.map((post) => (
            <Card key={post.id} className={`p-5 bg-white ${borderColorClass} hover:shadow-md transition-all duration-300`}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 ${isOrangeMode ? 'bg-gradient-to-br from-orange-500 to-amber-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600'} rounded-full flex items-center justify-center text-white font-semibold shrink-0 transition-colors duration-500`}>
                  {post.author.charAt(0)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`font-semibold ${textColorClass} transition-colors duration-500`}>{post.author}</span>
                    <div className={`flex items-center gap-1.5 text-sm ${lightTextColorClass} transition-colors duration-500`}>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  
                  <p className={`${lightTextColorClass} mb-4 leading-relaxed transition-colors duration-500`}>{post.content}</p>
                  
                  <div className="flex items-center gap-6 text-sm">
                    <button className={`flex items-center gap-1.5 ${lightTextColorClass} ${isOrangeMode ? 'hover:text-orange-600' : 'hover:text-emerald-600'} transition-colors duration-300`}>
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </button>
                    <button className={`flex items-center gap-1.5 ${lightTextColorClass} ${isOrangeMode ? 'hover:text-orange-600' : 'hover:text-emerald-600'} transition-colors duration-300`}>
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.replies} réponses</span>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className={`p-6 bg-gradient-to-br ${lightBgClass} ${borderClass} transition-colors duration-500`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 ${buttonBgClass} rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500`}>
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className={`font-semibold ${textColorClass} mb-2 transition-colors duration-500`}>Rejoignez la Communauté</h4>
              <p className={`${lightTextColorClass} mb-4 transition-colors duration-500`}>
                Partagez vos expériences, posez vos questions et apprenez des autres membres de la communauté.
              </p>
              <button className={`px-4 py-2 ${buttonBgClass} ${buttonHoverClass} text-white rounded-lg transition-colors font-medium text-sm`}>
                Participer à la discussion
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
