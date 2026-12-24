const htmlLessons = [
  ["Introduction au HTML", "Débutant", "Comprendre le fonctionnement du web, des navigateurs et d'une page HTML.", ["HTML", "Navigateur"], "<h1>Bonjour !</h1>", "Créer une fiche présentant un langage du web."],
  ["Structure complète", "Débutant", "Organiser le document avec DOCTYPE, html, head, body et les métadonnées.", ["DOCTYPE", "Métadonnées"], "<!DOCTYPE html>\n<html lang=\"fr\">...</html>", "Créer le squelette complet d'une page de recette."],
  ["Titres et paragraphes", "Débutant", "Hiérarchiser le contenu avec h1 à h6, p, strong, em et blockquote.", ["Typographie", "Sémantique"], "<h1>Titre</h1>\n<p>Un <strong>texte</strong> important.</p>", "Rédiger une introduction structurée pour un article."],
  ["Liens et navigation", "Débutant", "Créer des liens internes, externes, relatifs, absolus et des ancres.", ["href", "Navigation"], "<a href=\"#cours\">Voir les cours</a>", "Construire un menu interne vers quatre sections."],
  ["Images accessibles", "Débutant", "Insérer des images, choisir les formats et rédiger des textes alternatifs.", ["img", "alt", "figure"], "<img src=\"photo.jpg\" alt=\"Atelier informatique\">", "Créer une galerie de trois images accessibles."],
  ["Listes", "Débutant", "Présenter des contenus avec les listes ordonnées, non ordonnées et descriptives.", ["ul", "ol", "dl"], "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>", "Faire une liste d'achats puis une procédure numérotée."],
  ["Tableaux", "Intermédiaire", "Organiser des données avec caption, thead, tbody, th, scope et colspan.", ["table", "thead", "tbody"], "<table>\n  <tr><th>Langage</th></tr>\n</table>", "Créer un emploi du temps hebdomadaire."],
  ["Formulaires", "Intermédiaire", "Collecter les données avec les champs HTML modernes et leurs attributs.", ["input", "label", "select"], "<label>Nom\n<input type=\"text\" name=\"nom\" required>\n</label>", "Créer un formulaire d'inscription à un atelier."],
  ["Types de saisie", "Intermédiaire", "Utiliser email, tel, date, number, color, range, file et les contraintes.", ["Validation", "Attributs"], "<input type=\"email\" required>\n<input type=\"date\">", "Ajouter des champs réalistes à un formulaire de réservation."],
  ["Audio et vidéo", "Intermédiaire", "Ajouter des médias, plusieurs sources, sous-titres et poster.", ["audio", "video", "track"], "<video controls>\n  <source src=\"cours.mp4\">\n</video>", "Créer une page présentant un tutoriel vidéo."],
  ["HTML sémantique", "Intermédiaire", "Structurer une page avec header, nav, main, section, article, aside et footer.", ["Sections", "Landmarks"], "<main>\n  <article>...</article>\n</main>", "Transformer une page simple en mise en page sémantique."],
  ["Accessibilité", "Avancé", "Améliorer la navigation clavier, les rôles, les états et les équivalents textuels.", ["ARIA", "Clavier"], "<button aria-expanded=\"false\">Menu</button>", "Auditer et corriger un formulaire inaccessible."],
  ["Contenus embarqués", "Avancé", "Intégrer iframe, carte, médias et gérer les restrictions de sécurité.", ["iframe", "sandbox"], "<iframe src=\"https://exemple.fr\" title=\"Exemple\"></iframe>", "Ajouter une vidéo et une carte avec titre accessible."],
  ["SEO technique", "Avancé", "Optimiser les titres, descriptions, URLs, données structurées et robots.", ["SEO", "Schema"], "<meta name=\"description\" content=\"Cours HTML\">", "Préparer les métadonnées d'une page de cours."]
];

const cssLessons = [
  ["Premiers pas CSS", "Débutant", "Raccorder une feuille de style interne ou externe et écrire une règle.", ["Cascade", "Lien CSS"], "body { color: #101828; }", "Personnaliser les couleurs d'une page HTML."],
  ["Sélecteurs", "Débutant", "Cibler les balises, classes, identifiants, attributs, descendants et pseudo-classes.", ["Sélecteurs", "Spécificité"], ".menu a:hover {\n  color: orange;\n}", "Créer des styles pour les états actif et survolé."],
  ["Couleurs", "Débutant", "Utiliser hexadécimal, RGB, HSL, transparence et variables personnalisées.", ["RGB", "HSL", "Variables"], ":root { --accent: #e97432; }", "Construire une palette cohérente avec quatre couleurs."],
  ["Typographie", "Débutant", "Contrôler les polices, tailles, graisses, espacements, alignements et variantes.", ["font", "text"], "p {\n  line-height: 1.7;\n}", "Styliser un article lisible sur ordinateur et mobile."],
  ["Modèle de boîte", "Débutant", "Comprendre width, height, content, padding, border, margin et box-sizing.", ["Box model", "Sizing"], "* { box-sizing: border-box; }", "Créer une carte avec marges et bordures prédictibles."],
  ["Display et position", "Intermédiaire", "Choisir block, inline, flex, grid ou none et positionner les éléments.", ["display", "position"], ".badge {\n  position: absolute;\n}", "Construire un badge sur une vignette d'image."],
  ["Flexbox", "Intermédiaire", "Aligner et distribuer les éléments sur une ligne ou une colonne flexible.", ["Flexbox", "Alignement"], ".bar { display: flex;\n  justify-content: space-between; }", "Créer une barre de navigation horizontale."],
  ["CSS Grid", "Intermédiaire", "Organiser une interface avec lignes, colonnes, zones et gaps.", ["Grid", "Templates"], ".grid { display: grid;\n  grid-template-columns: repeat(3, 1fr); }", "Créer une galerie en grille de trois cartes."],
  ["Background et bordures", "Intermédiaire", "Ajouter fonds, dégradés, arrondis, ombres, outline et contours.", ["Background", "Shadow"], ".card {\n  border-radius: 12px;\n  box-shadow: 0 10px 30px #ddd;\n}", "Concevoir une carte moderne avec ombre."],
  ["Responsive design", "Intermédiaire", "Adapter largeur, typographie et disposition avec les media queries.", ["Media queries", "Mobile"], "@media (max-width: 600px) {\n  .grid { grid-template-columns: 1fr; }\n}", "Rendre un tableau de bord utilisable sur mobile."],
  ["Unités modernes", "Intermédiaire", "Choisir px, rem, em, %, vw, vh, dvh, clamp et minmax.", ["rem", "clamp", "vw"], "h1 { font-size: clamp(2rem, 5vw, 4rem); }", "Créer une typographie fluide et accessible."],
  ["Transitions", "Avancé", "Animer les changements d'état avec transition, timing functions et délais.", ["Transition", "Hover"], ".button { transition: 200ms ease; }", "Animer un bouton au survol et au clic."],
  ["Animations CSS", "Avancé", "Créer des séquences avec keyframes, direction, durée et fill-mode.", ["@keyframes", "Animation"], "@keyframes apparition {\n  to { opacity: 1; }\n}", "Ajouter une animation d'entrée à une section."],
  ["Architecture CSS", "Avancé", "Organiser les composants, l'héritage, les couches et éviter les conflits.", ["BEM", "Cascades"], ".carte__titre { font-weight: 700; }", "Refactoriser une interface en composants nommés."]
];

const phpLessons = [
  ["XAMPP et PHP", "Débutant", "Installer XAMPP, démarrer Apache, créer htdocs et afficher une page PHP.", ["XAMPP", "Apache"], "<?php\n echo \"Bonjour\";\n?>", "Créer une page d'accueil affichant la date du jour."],
  ["Variables", "Débutant", "Déclarer des variables, afficher des valeurs et comprendre la portée.", ["$", "echo", "var_dump"], "$nom = \"Ada\";\necho \"Bonjour $nom\";", "Afficher une fiche élève avec plusieurs variables."],
  ["Types de données", "Débutant", "Utiliser chaînes, entiers, flottants, booléens, null et tableaux.", ["Types", "Type casting"], "$age = 20;\n$actif = true;", "Créer les données d'un panier d'achat."],
  ["Chaînes", "Débutant", "Concaténer, rechercher, remplacer, découper et nettoyer des chaînes.", ["strlen", "trim", "str_replace"], "$message = trim(\"  Bonjour  \");", "Normaliser un nom saisi par un utilisateur."],
  ["Conditions", "Débutant", "Utiliser if, else, elseif, switch et les opérateurs logiques.", ["if", "switch"], "if ($age >= 18) {\n  echo \"Accès autorisé\";\n}", "Déterminer une catégorie selon l'âge."],
  ["Boucles", "Débutant", "Répéter des opérations avec while, do while, for et foreach.", ["for", "foreach"], "for ($i = 1; $i <= 5; $i++) {\n  echo $i;\n}", "Afficher une table de multiplication."],
  ["Fonctions", "Intermédiaire", "Créer des fonctions, paramètres, valeurs par défaut, retours et types.", ["function", "Types"], "function addition(int $a, int $b): int {\n  return $a + $b;\n}", "Construire une fonction de calcul de TVA."],
  ["Tableaux indexés", "Intermédiaire", "Ajouter, supprimer, parcourir, trier et rechercher dans un tableau.", ["array", "sort"], "$langages = [\"PHP\", \"HTML\", \"CSS\"];\necho count($langages);", "Afficher les compétences d'un développeur."],
  ["Tableaux associatifs", "Intermédiaire", "Manipuler des tableaux avec des clés nommées.", ["Associatif", "foreach"], "$prix = [\"livre\" => 12, \"stylo\" => 2];", "Calculer le total d'un panier nommé."],
  ["Formulaires GET", "Intermédiaire", "Transmettre des paramètres dans l'URL et les lire côté serveur.", ["$_GET", "URL"], "$recherche = $_GET[\"q\"] ?? \"\";", "Créer une recherche qui affiche le terme demandé."],
  ["Formulaires POST", "Intermédiaire", "Recevoir, valider et sécuriser les données d'un formulaire.", ["$_POST", "Validation"], "$nom = trim($_POST[\"nom\"] ?? \"\");", "Créer un formulaire de contact sécurisé."],
  ["Sessions", "Intermédiaire", "Démarrer une session, mémoriser un utilisateur et gérer la déconnexion.", ["$_SESSION", "session_start"], "session_start();\n$_SESSION[\"nom\"] = \"Ada\";", "Créer une page réservée après connexion."],
  ["Cookies", "Intermédiaire", "Créer, lire et supprimer des cookies avec des options de sécurité.", ["$_COOKIE", "setcookie"], "setcookie(\"theme\", \"sombre\", time() + 3600);", "Ajouter un choix de thème persistant."],
  ["MySQL et PDO", "Avancé", "Configurer PDO, gérer DSN, erreurs, connexions et requêtes préparées.", ["PDO", "MySQL"], "$pdo = new PDO(\"mysql:host=localhost;dbname=ecole\", \"root\", \"\");", "Connecter une application à une base de cours."],
  ["CRUD", "Avancé", "Ajouter, afficher, modifier et supprimer des données de manière sûre.", ["INSERT", "SELECT", "UPDATE", "DELETE"], "$sql = \"SELECT * FROM articles\";\n$stmt = $pdo->query($sql);", "Créer la gestion complète d'une table utilisateurs."],
  ["Sécurité", "Avancé", "Prévenir les injections SQL, XSS, sessions fixes et accès non autorisés.", ["XSS", "CSRF", "Injection"], "htmlspecialchars($valeur, ENT_QUOTES, \"UTF-8\");", "Sécuriser un formulaire et une page utilisateur."],
  ["Inscription", "Avancé", "Valider les données, tester les doublons et enregistrer un mot de passe chiffré.", ["password_hash", "Validation"], "$hash = password_hash($motDePasse, PASSWORD_DEFAULT);", "Créer l'inscription complète d'un membre."],
  ["Connexion", "Avancé", "Authentifier un utilisateur et protéger les pages privées.", ["password_verify", "Sessions"], "password_verify($motDePasse, $hash);", "Créer une connexion avec messages d'erreur."]
];

function escapeLessonCode(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const lessonDialog = document.getElementById("lesson-dialog");
const lessonDialogContent = document.getElementById("lesson-dialog-content");

function lessonTechnique(title, technology) {
  const guides = {
    "Introduction au HTML": ["Donner une structure signifiante au contenu", "Le navigateur lit le document, construit l'arbre DOM puis applique les styles disponibles."],
    "Structure complète": ["Décrire les métadonnées et le contenu principal", "DOCTYPE déclenche le mode standard, html contient head et body, et head charge les informations du document."],
    "Titres et paragraphes": ["Organiser la hiérarchie du texte", "Les titres sont lus dans l'ordre h1 à h6; un paragraphe représente une unité sémantique de texte."],
    "Liens et navigation": ["Relier les ressources et les sections", "href indique la destination; le navigateur résout le lien avant de modifier l'emplacement ou de lancer une ressource."],
    "Images accessibles": ["Présenter une image utilement", "Le navigateur télécharge src, calcule l'espace réservé et expose alt aux technologies d'assistance."],
    "Listes": ["Établir des relations dans une série", "ul indique une série sans ordre, ol un ordre significatif et dl des paires terme-description."],
    "Tableaux": ["Associer des données en lignes et colonnes", "caption nomme le tableau, thead identifie les en-têtes et tbody contient les données."],
    "Formulaires": ["Recueillir une saisie compréhensible", "name identifie chaque donnée; label associe son libellé au contrôle; submit transmet les valeurs."],
    "Types de saisie": ["Guider et contraindre la saisie", "Chaque type active une interface adaptée et des validations natives avant l'envoi."],
    "Audio et vidéo": ["Diffuser un média directement dans la page", "Le navigateur charge une source compatible, utilise les contrôles et lit les pistes auxiliaires."],
    "HTML sémantique": ["Décrire le rôle de chaque zone", "Les éléments structurent la page pour les moteurs, lecteurs d'écran et développeurs sans modifier automatiquement l'apparence."],
    "Accessibilité": ["Permettre l'utilisation sans souris ni aide visuelle", "La structure native doit rester prioritaire; ARIA complète uniquement les états qu'HTML ne peut pas exprimer."],
    "Contenus embarqués": ["Afficher une ressource externe isolée", "iframe charge un document séparé et partage seulement les fonctions autorisées par ses attributs."],
    "SEO technique": ["Aider les moteurs à comprendre et afficher la page", "Les métadonnées fournissent un titre, une description et des contraintes de découverte."],
    "Premiers pas CSS": ["Décorer et mettre en forme le HTML", "Le navigateur associe chaque règle à une cible puis calcule sa valeur finale selon la cascade."],
    "Sélecteurs": ["Sélectionner précisément les éléments à styliser", "La correspondance commence par les éléments du DOM puis applique la spécificité et l'ordre des règles."],
    "Couleurs": ["Définir une identité visuelle cohérente", "CSS transforme une notation de couleur en canaux numériques puis respecte l'opacité demandée."],
    "Typographie": ["Rendre les textes lisibles et hiérarchisés", "Les propriétés héritables se propagent aux descendants et les unités déterminent leur taille finale."],
    "Modèle de boîte": ["Maîtriser les dimensions et les espacements", "Une boîte comprend le contenu, le padding, la bordure et la marge qui peuvent modifier sa taille totale."],
    "Display et position": ["Changer la participation d'un élément à la mise en page", "display choisit le modèle de formatage et position contrôle son déplacement par rapport à un contexte."],
    "Flexbox": ["Distribuer une série d'éléments sur un axe", "Le conteneur calcule l'espace disponible puis aligne les éléments selon les axes principal et transversal."],
    "CSS Grid": ["Construire une grille à deux dimensions", "Grid crée des pistes puis place les éléments dans les lignes et colonnes disponibles."],
    "Background et bordures": ["Composer des surfaces et des contours", "Les propriétés dessinent plusieurs couches visuelles sans modifier la taille du contenu."],
    "Responsive design": ["Adapter l'interface à tous les écrans", "Les media queries testent les caractéristiques du média puis activent des règles spécifiques."],
    "Unités modernes": ["Relier les dimensions au contexte ou à l'écran", "Les unités relatives se recalculent lorsque la racine, l'écran ou le conteneur change."],
    "Transitions": ["Lisser une modification d'état", "Le navigateur interpole les valeurs entre les styles initial et final pendant une durée définie."],
    "Animations CSS": ["Produire une séquence indépendante de l'état", "Les keyframes décrivent les étapes; l'animation applique une durée, une répétition et une direction."],
    "Architecture CSS": ["Maintenir une feuille de style à grande échelle", "Nommer les composants et limiter les sélecteurs réduit les collisions et facilite les reprises."],
    "XAMPP et PHP": ["Exécuter PHP sur un serveur local", "Apache reçoit la requête, transmet le fichier PHP à l'interpréteur puis renvoie le résultat HTML."],
    "Variables": ["Conserver temporairement une donnée", "PHP associe un nom précédé de $ à une valeur stockée en mémoire durant l'exécution."],
    "Types de données": ["Décrire la nature d'une valeur", "PHP vérifie ou convertit les types selon le contexte et les déclarations utilisées."],
    "Chaînes": ["Transformer du texte coté serveur", "Les fonctions prennent une chaîne, appliquent une opération et peuvent retourner une nouvelle valeur."],
    "Conditions": ["Choisir une branche d'exécution", "PHP évalue une expression booléenne puis exécute uniquement le bloc correspondant."],
    "Boucles": ["Répéter une action un nombre déterminé de fois", "Une initialisation, une condition et une modification contrôlent la répétition."],
    "Fonctions": ["Réutiliser un traitement nommé", "La fonction reçoit des arguments, exécute son corps puis retourne une valeur ou du vide."],
    "Tableaux indexés": ["Conserver plusieurs valeurs accessibles par position", "PHP utilise les indices numériques pour lire ou modifier chaque élément."],
    "Tableaux associatifs": ["Associer une donnée à une clé nommée", "Chaque paire clé-valeur est parcourue puis consultée par sa clé."],
    "Formulaires GET": ["Transmettre des paramètres dans l'URL", "PHP récupère les valeurs depuis $_GET après que le navigateur ait envoyé la requête."],
    "Formulaires POST": ["Envoyer des données dans le corps de la requête", "PHP lit $_POST et doit toujours vérifier la présence, le type et la longueur des valeurs."],
    "Sessions": ["Conserver des données entre plusieurs pages", "session_start restaure une session liée à un cookie, puis $_SESSION mémorise ses données côté serveur."],
    "Cookies": ["Conserver une petite préférence côté navigateur", "setcookie ajoute un entête HTTP et le navigateur renvoie le cookie aux prochaines requêtes concernées."],
    "MySQL et PDO": ["Communiquer avec une base relationnelle", "PDO ouvre une connexion, prépare des requêtes et transforme les résultats en objets ou tableaux."],
    "CRUD": ["Gérer le cycle complet d'une donnée", "Chaque opération SQL correspond à une requête préparée: créer, lire, modifier ou supprimer."],
    "Sécurité": ["Réduire les risques d'une application publique", "Les entrées doivent être validées, échappées au bon niveau et séparées du code exécutable."],
    "Inscription": ["Créer un compte en vérifiant les données", "PHP valide le formulaire, contrôle les doublons, chiffre le mot de passe puis insère l'utilisateur."],
    "Connexion": ["Vérifier l'identité d'un utilisateur", "PHP recherche le compte, compare le mot de passe au hash puis enregistre les informations autorisées en session."]
  };
  if (guides[title]) return guides[title];
  return [
    `Comprendre le rôle de « ${title} » dans un projet ${technology}`,
    `Cette notion intervient dans l'organisation du code. Elle permet de produire une solution lisible, prévisible et adaptée aux besoins décrits dans la leçon.`
  ];
}

function openLesson(title, level, description, topics, code, practice, technology) {
  const [role, working] = lessonTechnique(title, technology);
  lessonDialogContent.innerHTML = `
    <div class="lesson-dialog-inner">
      <header class="lesson-dialog-header">
        <span class="eyebrow">${technology} — niveau ${level}</span>
        <h2>${title}</h2>
        <p>${description}</p>
      </header>
      <div class="lesson-chapters">
        <details class="lesson-chapter" open>
          <summary>1. Rôle de la notion</summary>
          <div class="lesson-chapter-body"><p><strong>${role}.</strong> Cette leçon doit être comprise comme une brique indépendante : on apprend d'abord son objectif, puis sa syntaxe, puis ses effets dans un vrai document.</p></div>
        </details>
        <details class="lesson-chapter" open>
          <summary>2. Fonctionnement détaillé</summary>
          <div class="lesson-chapter-body"><p>${working}</p><p>Dans un projet réel, commencez par identifier l'état initial, l'action effectuée puis le résultat attendu. Cette méthode permet d'isoler les erreurs et de comprendre exactement pourquoi le navigateur ou le serveur produit tel affichage.</p></div>
        </details>
        <details class="lesson-chapter" open>
          <summary>3. Syntaxe et exemple annoté</summary>
          <div class="lesson-chapter-body">
            <p>Les éléments suivants représentent la forme minimale à mémoriser. Remplacez progressivement les valeurs génériques par celles de votre application.</p>
            <pre><code>${escapeLessonCode(code)}</code></pre>
            <p>Examinez chaque mot-clé, attribut ou variable. Effacez une partie de l'exemple, exécutez-le, puis rétablissez-la pour observer son rôle.</p>
          </div>
        </details>
        <details class="lesson-chapter" open>
          <summary>4. Exercices progressifs</summary>
          <div class="lesson-chapter-body"><p><strong>Exercice guidé :</strong> ${practice}</p><p>Commencez par reproduire l'exemple sans modification. Ajoutez ensuite une petite variation. Enfin, reconstruisez le résultat depuis zéro, sans consulter la solution jusqu'à avoir écrit au moins une première tentative.</p></div>
        </details>
        <details class="lesson-chapter" open>
          <summary>5. Erreurs fréquentes et bonnes pratiques</summary>
          <div class="lesson-chapter-body"><p>Vérifiez les fautes de casse, les balises non fermées, les attributs manquants, les chemins incorrects ou les variables mal nommées. Testez une seule modification à la fois et utilisez les outils du navigateur ou les messages d'erreur pour localiser le problème.</p></div>
        </details>
        <details class="lesson-chapter">
          <summary>6. Validation des acquis</summary>
          <div class="lesson-chapter-body">
            <ul class="lesson-checklist">
              <li>Je peux expliquer le rôle de cette notion.</li>
              <li>Je connais les mots-clés : ${topics.join(", ")}.</li>
              <li>Je peux modifier l'exemple seul.</li>
              <li>Je peux diagnostiquer une erreur courante.</li>
            </ul>
          </div>
        </details>
      </div>
    </div>`;
  if (typeof lessonDialog.showModal === "function") lessonDialog.showModal();
  else lessonDialog.setAttribute("open", "");
}

document.getElementById("close-lesson").addEventListener("click", () => lessonDialog.close());
lessonDialog.addEventListener("click", event => {
  if (event.target === lessonDialog) lessonDialog.close();
});

function renderLessons(containerId, lessons, icon, technology) {
  const container = document.getElementById(containerId);
  container.innerHTML = lessons.map(([title, level, description, topics, code, practice]) => `
    <article class="lesson-card">
      <div class="lesson-card-top">
        <span class="lesson-icon">${icon}</span>
        <span class="lesson-level">${level}</span>
      </div>
      <h3>${title}</h3>
      <p>${description}</p>
      <div class="lesson-topics">${topics.map(topic => `<span>${topic}</span>`).join("")}</div>
      <details class="lesson-practice">
        <summary>Voir l'exemple et pratiquer</summary>
        <div class="lesson-example">
          <pre><code>${escapeLessonCode(code)}</code></pre>
          <p><strong>Exercice pratique :</strong> ${practice}</p>
        </div>
      </details>
      <button class="lesson-read-button" type="button" data-lesson="${title}">Lire la leçon complète</button>
    </article>`).join("");
  container.querySelectorAll(".lesson-read-button").forEach(button => {
    button.addEventListener("click", () => {
      const lesson = lessons.find(([title]) => title === button.dataset.lesson);
      openLesson(...lesson, technology);
    });
  });
}

renderLessons("html-lessons", htmlLessons, "H", "HTML5");
renderLessons("css-lessons", cssLessons, "#", "CSS3");
renderLessons("php-lessons", phpLessons, "?", "PHP");

const htmlPrompts = [
  "Créer une page HTML5 valide avec une section principale.",
  "Ajouter un titre de niveau 1 suivi de deux paragraphes.",
  "Créer un lien vers une autre page avec une ancre interne.",
  "Afficher une image avec attribut alt et légende.",
  "Construire une liste non ordonnée de trois cours.",
  "Créer une liste ordonnée avec cinq étapes.",
  "Construire un tableau HTML à trois colonnes.",
  "Ajouter une ligne d'en-tête au tableau avec th.",
  "Créer un formulaire contenant nom et email.",
  "Ajouter un champ mot de passe obligatoire.",
  "Créer une zone de choix avec deux boutons radio.",
  "Créer une liste déroulante de trois compétences.",
  "Ajouter une case à cocher acceptant les conditions.",
  "Insérer une vidéo HTML5 avec son navigateur.",
  "Insérer une piste audio avec contrôles.",
  "Structurer une page avec header, nav et footer.",
  "Créer une balise article avec un titre et une date.",
  "Ajouter une barre latérale avec aside.",
  "Définir la langue française sur la page.",
  "Ajouter la métadonnée viewport pour le responsive.",
  "Utiliser <strong> pour une phrase importante.",
  "Marquer un texte avec l'élément <em>.",
  "Créer une adresse email cliquable.",
  "Ajouter un lien qui s'ouvre dans un nouvel onglet.",
  "Créer une galerie de trois images.",
  "Associer une étiquette à un champ de formulaire.",
  "Utiliser fieldset pour grouper des options.",
  "Ajouter une zone de saisie de plusieurs lignes.",
  "Créer un bouton d'envoi avec le bon type.",
  "Créer un bouton de réinitialisation.",
  "Insérer une iframe avec titre accessible.",
  "Utiliser picture pour proposer deux formats d'image.",
  "Ajouter une carte interactive avec map.",
  "Créer une ancre vers une section précise.",
  "Ajouter une favicon à une page.",
  "Valider un nombre à l'aide de min et max.",
  "Rendre un champ obligatoire.",
  "Limiter la longueur d'un champ avec maxlength.",
  "Créer une zone détails repliable.",
  "Afficher du contenu hors écran pour les lecteurs.",
  "Produire une page complète avec contenu sémantique.",
  "Valider puis améliorer l'accessibilité d'un formulaire."
];

const cssPrompts = [
  "Colorer tous les titres h1 en bleu.",
  "Appliquer une police sans empattement au corps.",
  "Ajouter une marge externe de 20 pixels.",
  "Ajouter un padding intérieur de 16 pixels.",
  "Créer une bordure de 1 pixel grise.",
  "Arrondir les angles d'une carte.",
  "Centrer un titre horizontalement.",
  "Changer la couleur au survol d'un bouton.",
  "Sélectionner tous les éléments ayant une même classe.",
  "Sélectionner un élément à partir de son identifiant.",
  "Donner une largeur maximale à une image.",
  "Appliquer box-sizing: border-box à tous les éléments.",
  "Centrer une boîte avec margin: auto.",
  "Créer une ombre portée légère.",
  "Mettre une liste sans puce.",
  "Afficher trois cartes dans une ligne Flexbox.",
  "Empiler les cartes sur mobile.",
  "Justifier le contenu à l'aide de Flexbox.",
  "Créer une grille de deux colonnes égales.",
  "Ajouter un espace de 20 pixels à une grille.",
  "Cacher un élément avec display.",
  "Passer un élément inline en block.",
  "Utiliser position relative sur une boîte.",
  "Positionner un badge avec position absolute.",
  "Rendre un menu sticky.",
  "Créer une image adaptative avec max-width.",
  "Changer la mise en page sous 600 pixels.",
  "Définir une couleur avec RGB.",
  "Définir une couleur avec une variable.",
  "Créer un dégradé linéaire.",
  "Transformer du texte en majuscules.",
  "Modifier l'espacement entre les lettres.",
  "Ajouter un interligne de 1,6.",
  "Animer un bouton avec transition.",
  "Créer une animation au chargement.",
  "Faire tourner un élément avec transform.",
  "Créer un menu horizontal.",
  "Styliser les liens actifs.",
  "Créer une carte au design moderne.",
  "Afficher une barre de progression.",
  "Créer un fond alterné sur un tableau.",
  "Masquer une colonne sous tablette.",
  "Construire un formulaire responsive.",
  "Créer un titre adaptatif avec clamp.",
  "Utiliser aspect-ratio pour une vidéo.",
  "Créer une grille avec repeat et minmax.",
  "Ordre les éléments différemment sur mobile.",
  "Ajouter un état focus visible.",
  "Respecter prefers-reduced-motion.",
  "Assembler une interface complète responsive."
];

const phpPrompts = [
  "Afficher Bonjour en PHP.",
  "Créer une variable contenant votre prénom.",
  "Affiche une chaîne avec echo.",
  "Additionner deux variables numériques.",
  "Convertir une chaîne en entier.",
  "Tester si un nombre est positif.",
  "Tester si un utilisateur est majeur.",
  "Comparer deux nombres.",
  "Créer une condition avec elseif.",
  "Utiliser switch pour choisir un jour.",
  "Afficher les nombres de 1 à 10.",
  "Calculer la somme de 1 à 100.",
  "Afficher un tableau avec foreach.",
  "Créer un tableau associatif.",
  "Lire une valeur par sa clé.",
  "Ajouter une valeur à un tableau.",
  "Compter les éléments d'un tableau.",
  "Trier un tableau indexé.",
  "Créer une fonction disant bonjour.",
  "Créer une fonction retournant une somme.",
  "Définir une valeur par défaut pour un paramètre.",
  "Créer une fonction calculant une moyenne.",
  "Sécuriser une chaîne avec htmlspecialchars.",
  "Vérifier si une variable existe.",
  "Lire une donnée envoyée en POST.",
  "Lire une donnée envoyée en GET.",
  "Valider un email avec filter_var.",
  "Vérifier qu'un champ est vide.",
  "Construire un formulaire HTML connecté à PHP.",
  "Créer une session utilisateur.",
  "Lire une valeur stockée en session.",
  "Détruire une session.",
  "Créer un cookie d'une heure.",
  "Lire un cookie.",
  "Supprimer un cookie.",
  "Chiffrer un mot de passe.",
  "Vérifier un mot de passe chiffré.",
  "Établir une connexion PDO.",
  "Préparer une requête d'ajout.",
  "Insérer un utilisateur.",
  "Afficher tous les utilisateurs.",
  "Afficher un utilisateur par son identifiant.",
  "Modifier un utilisateur.",
  "Supprimer un utilisateur.",
  "Créer un formulaire d'inscription.",
  "Créer un formulaire de connexion.",
  "Protéger une page réservée.",
  "Gérer une erreur de connexion.",
  "Créer une page de déconnexion.",
  "Construire un mini CRUD complet sécurisé."
];

const exercises = {
  html: htmlPrompts.map((prompt, i) => ({
    title: prompt,
    correction: i % 2 === 0
      ? `<section>\n  <h2>Exemple corrigé ${i + 1}</h2>\n  <p>Code sémantique, valide et accessible.</p>\n</section>`
      : `<main>\n  <h1>HTML5</h1>\n  <p>Solution complète de l'exercice ${i + 1}.</p>\n</main>`
  })),
  css: cssPrompts.map((prompt, i) => ({
    title: prompt,
    correction: i % 2 === 0
      ? `.exemple-${i + 1} {\n  box-sizing: border-box;\n  padding: 16px;\n  border-radius: 8px;\n}`
      : `@media (max-width: 600px) {\n  .exemple-${i + 1} {\n    display: block;\n    width: 100%;\n  }\n}`
  })),
  php: phpPrompts.map((prompt, i) => ({
    title: prompt,
    correction: i % 2 === 0
      ? `<?php\n$resultat = "Solution de l'exercice ${i + 1}";\necho htmlspecialchars($resultat);\n?>`
      : `<?php\n$valeur = ${i + 1};\nif ($valeur > 0) {\n    echo "Résultat positif : " . $valeur;\n}\n?>`
  }))
};

let activeFilter = "html";
const exerciseList = document.getElementById("exercise-list");
const searchInput = document.getElementById("exercise-search");

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderExercises(query = "") {
  const normalized = query.trim().toLowerCase();
  exerciseList.innerHTML = exercises[activeFilter]
    .filter((exercise, i) => exercise.title.toLowerCase().includes(normalized) || i.toString().includes(normalized))
    .map((exercise, index) => {
      const realIndex = exercises[activeFilter].indexOf(exercise) + 1;
      return `<details class="exercise">
        <summary><span class="exercise-number">${String(realIndex).padStart(2, "0")}</span>${escapeHtml(exercise.title)}</summary>
        <div class="exercise-body">
          <p><strong>But :</strong> appliquer les notions du cours dans un exemple simple.</p>
          <pre><code>${escapeHtml(exercise.correction)}</code></pre>
        </div>
      </details>`;
    }).join("") || `<p>Aucun exercice ne correspond à cette recherche.</p>`;
}

renderExercises();
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    searchInput.value = "";
    renderExercises();
  });
});
searchInput.addEventListener("input", event => renderExercises(event.target.value));

const projects = [
  ["👤", "Page CV HTML/CSS", "Créer une page de curriculum vitae claire et imprimable.", ["HTML", "CSS"]],
  ["◫", "Portfolio personnel", "Présenter ses compétences, projets et coordonnées.", ["HTML", "CSS", "JS"]],
  ["🏢", "Site vitrine", "Réaliser une interface professionnelle pour une entreprise.", ["HTML", "CSS"]],
  ["✉", "Formulaire PHP", "Valider et traiter un formulaire côté serveur.", ["PHP", "HTML"]],
  ["👥", "Espace membre PHP/MySQL", "Créer inscription, connexion et page protégée.", ["PHP", "MySQL"]],
  ["▤", "Mini blog", "Publier, afficher et gérer des articles en base de données.", ["PHP", "CRUD"]]
];

document.getElementById("project-grid").innerHTML = projects.map(([icon, title, description, tags]) => `
  <article class="project-card">
    <div class="project-preview">${icon}</div>
    <div class="project-card-body">
      <h3>${title}</h3>
      <p>${description}</p>
      ${tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
    </div>
  </article>`).join("");

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const sections = [...document.querySelectorAll("main section[id], main section.hero")];
const navLinks = [...nav.querySelectorAll("a")];
window.addEventListener("scroll", () => {
  let current = "accueil";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + current));
  document.getElementById("back-top").classList.toggle("visible", window.scrollY > 500);
});
document.getElementById("back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));