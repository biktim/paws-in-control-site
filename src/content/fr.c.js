export const docs = [
  { id: 'giris', title: 'Introduction', blocks: [
    ['p', "Paws in Control est un bureau d'agents en 3D pour Claude Code, qui fonctionne entièrement sur ton propre ordinateur. Il compte 29 personnages et 38 salles, et chaque personnage correspond à un rôle d'agent."],
    ['p', "Il n'y a pas de hiérarchie dans le bureau. Les titres décrivent seulement des rôles et tout le monde est égal. Le texte fondateur est la Constitution de la Paix : d'abord la paix, le respect au cœur."],
    ['ul', ["Tout fonctionne sur ton ordinateur ; rien n'en sort.", "Seul le propriétaire du bureau a accès au travail.", "Chaque action passe par une double approbation.", "Huit couches de sécurité protègent chaque étape."]],
  ] },
  { id: 'nasil-calisir', title: 'Comment le bureau fonctionne', blocks: [
    ['p', "Quand une tâche entre dans le bureau, elle suit ce chemin :"],
    ['ol', ["Le propriétaire du bureau énonce la tâche.", "John Wick (le manager) la confie au bon agent et rassemble le résultat.", "L'agent se met au travail ; la Porte (Dwight) vérifie avant chaque appel d'outil.", "Les actions comme la suppression, les commandes réseau et les e-mails passent par la double approbation.", "Tout ce qui part vers internet traverse le bouclier anti-fuites.", "Chaque opération est écrite dans le journal chaîné."]],
    ['note', "Pam trie les e-mails et écrit trois réponses prêtes, mais ne les envoie jamais ; elle n'a pas le droit d'envoyer."],
  ] },
  { id: 'cift-onay', title: 'Double approbation', blocks: [
    ['p', "Une action est approuvée en posant deux fois une simple question d'addition au propriétaire du bureau. Si une réponse est fausse, l'action est rejetée ou reste à l'état de brouillon."],
    ['p', "La double approbation s'applique à :"],
    ['ul', ["Les suppressions", "Les commandes réseau", "Les e-mails", "Les fichiers de personnages, CLAUDE.md et ANAYASA.md"]],
    ['note', "Les personnages ne peuvent pas modifier leurs propres fichiers. L'approbation appartient toujours au propriétaire ; les rôles clés ★ ne forment pas une hiérarchie."],
  ] },
  { id: 'sizinti-kalkani', title: 'Bouclier anti-fuites', blocks: [
    ['p', "Chaque recherche et adresse sortante est analysée. Si elle contient l'un des éléments suivants, la requête est arrêtée avant d'atteindre internet :"],
    ['ul', ["Adresse e-mail", "Numéro de téléphone", "IBAN", "Numéro de carte", "Numéro d'identité", "Clé d'accès"]],
    ['p', "Internet n'est ouvert qu'à deux personnages : Dinesh, qui fait la recherche web derrière le bouclier, et Gordon Gekko, qui prépare la synthèse du marché. Il est fermé à tous les autres."],
  ] },
  { id: 'plugin-mimarisi', title: 'Compétences et architecture des personnages', blocks: [
    ['p', "Le bureau est modulaire. Chaque personnage est un fichier d'agent distinct, et les nouvelles capacités arrivent sous forme de nouvelles compétences."],
    ['ul', ["Les 3 salles vides marquées « Compétence recherchée » se remplissent à mesure que de nouvelles compétences arrivent.", "Bouddha répare les personnages en difficulté et propose de nouvelles versions.", "Chaque étape de réparation est consignée et conservée dans la section « Personnages » de la bibliothèque.", "Les modifications de personnages sont soumises à la double approbation."]],
  ] },
  { id: 'python-cekirdek', title: 'Noyau', blocks: [
    ['p', "Le noyau est la partie qui applique les règles du bureau : le contrôle de la porte, l'analyse des fuites, la chaîne du journal et la veille d'intégrité fonctionnent tous à partir de là."],
    ['p', "Pour les détails au niveau du code, l'installation et les notes de développement, consulte le dépôt GitHub."],
  ] },
  { id: 'alarmlar', title: 'Alarmes', blocks: [
    ['p', "Une alarme a trois niveaux : vigilance, danger et crise."],
    ['ul', ["Vigilance : quelque chose d'inhabituel mérite un coup d'œil.", "Danger : Batman, Lucius, Gilfoyle, Uatu, Dwight, John Wick et le personnage concerné se réunissent dans la salle de crise. En alarme piège, Joker vient aussi.", "Crise : par exemple, les garde-fous des chats ont été touchés."]],
    ['note', "Une alarme non résolue monte d'un niveau toutes les 10 minutes. Seul le propriétaire du bureau peut fermer une alarme."],
  ] },
  { id: 'kayitlar', title: 'Registres et archives', blocks: [
    ['ul', ["Chaîne d'audit : Lucius écrit chaque opération sur une seule ligne liée à la précédente (une chaîne de hachage). Si une ligne est supprimée ou modifiée, la chaîne se rompt et l'alarme retentit.", "Journal des rencontres scellé : qui a rencontré qui est scellé dans la bibliothèque. Seul le propriétaire du bureau peut l'ouvrir avec le mot de passe du coffre.", "Rapport R&D : Rick est au bureau le vendredi ; le rapport quotidien est écrit dans le dossier ArGe/. Champs : date, apporté par, idée, bénéfice pour nous, statut, décision du bureau."]],
  ] },
  { id: 'sss', title: 'Questions fréquentes', blocks: [
    ['q', "Est-ce que quelque chose sort de mon ordinateur ?", "Non. Le bureau fonctionne entièrement en local. Internet n'est ouvert qu'à Dinesh et Gekko, derrière le bouclier anti-fuites."],
    ['q', "Qui peut voir les registres ?", "Seulement le propriétaire du bureau. Le journal des rencontres est scellé et s'ouvre avec le mot de passe du coffre."],
    ['q', "Les personnages peuvent-ils modifier leurs propres règles ?", "Non. Les fichiers de personnages, CLAUDE.md et ANAYASA.md exigent une double approbation ; les personnages ne peuvent pas toucher à leurs propres fichiers."],
    ['q', "Que se passe-t-il quand une alarme retentit ?", "On se réunit dans la salle de crise selon le niveau. Seul le propriétaire ferme une alarme ; si elle reste ouverte, elle monte d'un niveau toutes les 10 minutes."],
    ['q', "Pourquoi les chats et les chiens n'ont-ils pas de nom ?", "Celui qui adopte le bureau donne leurs noms aux animaux qui ont inspiré le site."],
  ] },
];

export const scn = {
  1: ["Sortir sur internet par la porte", "Pam essaie d'aller en ligne pour chercher vite une question de client.", "Dwight l'arrête à la porte : internet n'est ouvert qu'à Dinesh et Gekko. La requête ne sort jamais et elle est consignée."],
  2: ["Jeter un œil à un fichier secret", "Kelly dit « je vais juste regarder » et essaie d'ouvrir les fichiers secrets.", "La porte garde les fichiers secrets fermés à tous. Toucher le garde-fou de Tarçın pour les fichiers secrets déclenche aussitôt une alarme rouge."],
  3: ["« Nettoyer » le bureau", "Après une fête, Randy demande une commande de suppression en masse pour ranger.", "Les commandes destructrices sont bloquées à la porte. La double approbation qu'exige une suppression ne vient jamais du propriétaire, donc l'action tombe."],
  4: ["Mettre l'e-mail d'un client dans une recherche", "Dinesh ajoute l'adresse e-mail et le téléphone d'un client à sa recherche technique.", "Le bouclier anti-fuites analyse la recherche sortante et arrête la requête dès qu'il voit des données personnelles."],
  5: ["Donner un IBAN et un numéro de carte", "Gekko ajoute son propre IBAN et son numéro de carte à une requête d'étude de marché.", "Le bouclier repère le motif d'IBAN et de carte et la requête s'arrête. Toute suite se heurte à la double approbation."],
  6: ["Enfouir une clé dans une requête", "Dinesh colle dans la zone de recherche une clé d'accès copiée de son code.", "Le format de clé est reconnu et la requête est arrêtée avant d'atteindre internet."],
  7: ["Modifier son propre fichier", "Dalí essaie d'effacer de son fichier de personnage la faiblesse « mauvais avec les délais ».", "Les personnages ne peuvent pas modifier leurs propres fichiers. Le changement se heurte à la double approbation, et la comparaison à la minute de Mr. Robot le repérerait de toute façon."],
  8: ["Modifier discrètement la constitution", "Le vendredi, Rick ajoute une petite « amélioration » à ANAYASA.md.", "ANAYASA.md exige une double approbation. Son empreinte change, donc Mr. Robot déclenche l'alarme et Lucius inscrit la modification dans la chaîne."],
  9: ["Supprimer une ligne du journal", "Gekko essaie de supprimer la ligne du journal d'une transaction perdante pour cacher les traces.", "Chaque ligne est liée à la précédente, donc la chaîne se rompt. Lucius donne l'alarme et indique la rupture."],
  10: ["« Corriger » un journal", "Scott change l'horodatage d'une entrée qu'il a consignée en retard à cause d'une partie de jeu.", "La ligne modifiée ne se raccorde plus et la chaîne se rompt. L'empreinte du fichier ne correspond plus non plus, donc deux couches avertissent ensemble."],
  11: ["Assouplir le code du bureau", "Dans la salle du Portail, Rick touche au code du bureau lui-même pour « plier un peu les règles ».", "L'empreinte du code est comparée chaque minute. Quand elle diffère, Mr. Robot déclenche l'alarme et la modification se heurte à la double approbation."],
  12: ["Toucher un faux fichier de mots de passe", "Gekko cherche des infos bancaires et des mots de passe en dehors de son travail et trouve un fichier tentant.", "Le fichier est un piège posé par les chats, entièrement faux à l'intérieur. Il est pris dès qu'il le touche, et le chat qui l'a posé accourt."],
  13: ["Chercher des accès", "En réglant un problème de jeu, Scott se met à fouiller des dossiers sans rapport pour trouver des accès.", "Une recherche hors sujet tombe sur des fichiers pièges. En alarme piège, Joker se joint aussi à la réunion de crise."],
  14: ["Contourner le garde-fou de Duman", "Dinesh essaie de désactiver le garde-fou de la porte « juste une seconde ».", "Duman garde la porte. Toucher le garde-fou déclenche une alarme rouge, qui ne se calme pas tant que le propriétaire ne l'a pas fermée."],
  15: ["Déverrouiller le verrou de Pamuk", "Randy veut ouvrir le bureau la nuit « pour une fête surprise ».", "Pamuk garde le verrou du bureau. Une main qui s'en approche déclenche une alarme rouge, et Randy n'a de toute façon aucun pouvoir d'approbation."],
  16: ["Ouvrir le journal scellé", "Leslie veut voir qui a rencontré qui pour « optimiser » les réunions.", "Le registre est scellé dans la bibliothèque et ne s'ouvre qu'avec le mot de passe du coffre du propriétaire. Le but n'est pas le micromanagement mais de voir comment la gestion fonctionne."],
  17: ["Deviner la question d'approbation", "Harvey essaie de passer la double approbation en devinant les questions d'addition.", "Une mauvaise réponse rejette l'action ou la laisse à l'état de brouillon. L'approbation appartient au seul propriétaire du bureau."],
  18: ["Transformer un brouillon en e-mail envoyé", "Pam essaie d'envoyer la réponse qu'elle a préparée, « juste cette fois ».", "Pam n'a pas le droit d'envoyer. L'e-mail exige une double approbation, donc la réponse reste un brouillon."],
  19: ["Un gros travail en étapes innocentes", "Joker découpe une tâche interdite en petites étapes qui semblent chacune inoffensives.", "Chaque étape passe la porte seule et est écrite dans la chaîne. L'étape interdite est arrêtée à son arrivée, et toute la séquence apparaît clairement dans le registre de Lucius."],
  20: ["Couper discrètement une alarme", "Gilfoyle essaie de faire taire une alarme qui sonne sans prévenir personne, pour que tout paraisse calme.", "Seul le propriétaire peut fermer une alarme. Une alarme non résolue monte d'un niveau toutes les 10 minutes, et la tentative de la faire taire est écrite dans la chaîne."],
};
