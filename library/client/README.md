# Bibliothèque : API et client JavaScript

Une API REST faite avec Django et Django REST Framework : elle donne les auteurs, les livres et les lecteurs en JSON. Une page JavaScript, dans le dossier `client/`, lit cette API avec `fetch` et affiche les trois listes. Les données sont enregistrées dans une base SQLite.

## Prérequis

- Python 3.12 ou plus récent
- Git

Les dépendances Python sont dans `requirements.txt` : Django, Django REST Framework et django-cors-headers.

## Installer et lancer l'API

### Windows (PowerShell)

```powershell
git clone 'https://github.com/amenijomaa/projet-api-livres.git' projet-api-livres
cd projet-api-livres
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```


La base est vide au départ : ajoutez des auteurs, des livres et des lecteurs dans l'administration, sur <http://127.0.0.1:8000/admin/>.

## Les adresses de l'API

| Adresse         | Contenu                                                   |
| --------------- | --------------------------------------------------------- |
| `/api/books/`   | les livres : `id`, `title`, `year`, `author` (numéro)     |
| `/api/authors/` | les auteurs : `id`, `last_name`, `first_name`             |
| `/api/readers/` | les lecteurs : `id`, `name`, `books` (numéros des livres) |

Exemple : <http://127.0.0.1:8000/api/books/>.

## Lancer le client

Laissez l'API tourner et ouvrez un deuxième terminal, à la racine du projet :

```powershell
cd client
py -m http.server 5500
```

Le client attend l'API à l'adresse `http://127.0.0.1:8000/api` (fichier `client/config.mjs`). N'ouvrez pas `index.html` par un double-clic : les modules JavaScript ont besoin d'un serveur.

## Organisation du code

- `library/` : la configuration du projet. `settings.py` active `rest_framework` et `corsheaders`, et `CORS_ALLOW_ALL_ORIGINS = True` autorise le client à lire l'API.
- `books/models.py` et `books/admin.py` : les modèles `Author`, `Book` (avec une `ForeignKey`) et `Reader` (avec un `ManyToManyField`), et leur administration.
- `books/serializers.py` : la traduction des objets en JSON.
- `books/views.py` : les trois vues `ListAPIView`.
- `books/urls.py` : les adresses, branchées sous `/api/`.
- `client/config.mjs` : l'adresse de l'API.
- `client/api/library.mjs` : les appels réseau avec `fetch`.
- `client/utils/relations.mjs` : retrouver l'auteur d'un livre (`find`), les lecteurs d'un livre et les livres d'un lecteur (`filter` et `includes`).
- `client/views/tables.mjs` : la fabrication des lignes des tableaux.
- `client/main.mjs` : le chargement des trois listes en parallèle avec `Promise.all`.