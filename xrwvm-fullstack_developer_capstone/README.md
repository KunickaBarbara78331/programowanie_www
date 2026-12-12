# fullstack_developer_capstone

- **Repository name:** `programowanie_www` (https://github.com/KunickaBarbara78331/programowanie_www), project folder `xrwvm-fullstack_developer_capstone`
- **Project name:** Full Stack Application Development Capstone Project (`fullstack_developer_capstone`), IBM Full Stack Software Developer, Coursera
- **Project:** Dealership review portal: Django + React frontend, Node.js/Express + MongoDB dealer and review API, Flask sentiment analysis microservice, Docker, Kubernetes, GitHub Actions CI

Aplikacja Django (backend) + React (frontend) z trzema mikroserwisami, budowana w ramach kursu IBM Full Stack Developer Capstone.

## Architektura

| Usługa | Katalog | Technologia | Port |
|---|---|---|---|
| Aplikacja główna | `server/` | Django + React (build) | 8000 |
| Dealerzy i recenzje | `server/database/` | Node.js, Express, MongoDB | 3030 (Mongo 27017) |
| Magazyn aut | `server/carsInventory/` | Node.js, Express, MongoDB | 3050 (Mongo 27018) |
| Analiza sentymentu | `server/djangoapp/microservices/` | Flask, NLTK VADER | 5050 |

Django łączy się z mikroserwisami przez HTTP (`djangoapp/restapis.py`), adresy bierze z pliku `djangoapp/.env`.

## Wymagania

- Python 3.12
- Node.js 20 + npm
- Docker z Docker Compose

## Uruchomienie krok po kroku

Wszystkie komendy wykonuj z katalogu `server/`:

```bash
cd server
```

### 1. Mikroserwisy w Dockerze

Dealerzy i recenzje:

```bash
cd database
docker build . -t nodeapp
docker compose up -d
cd ..
```

Magazyn aut:

```bash
cd carsInventory
docker build . -t carsinventory
docker compose up -d
cd ..
```

Analiza sentymentu:

```bash
cd djangoapp/microservices
docker build . -t senti_analyzer
docker run -d -p 5050:5000 --name senti_analyzer senti_analyzer
cd ../..
```

Kolejne uruchomienia (obrazy już są zbudowane): `docker compose up -d` w `database/` i `carsInventory/` oraz `docker start senti_analyzer`.

Test: <http://localhost:3030/fetchDealers>, <http://localhost:3050/cars/1>, <http://localhost:5050/analyze/Fantastic%20services>.

Oba serwisy Node przy każdym starcie ładują dane od nowa z plików JSON, więc recenzje dodane przez stronę znikają po restarcie kontenera.

### 2. Plik `djangoapp/.env`

Plik nie jest w repo (`.gitignore`), utwórz go:

```bash
cat > djangoapp/.env <<'ENV'
backend_url=http://localhost:3030
sentiment_analyzer_url=http://localhost:5050/
searchcars_url=http://localhost:3050
ENV
```

### 3. Wirtualne środowisko (venv) i zależności Pythona

```bash
python3 -m venv djangoenv
source djangoenv/bin/activate
pip install -r requirements.txt
```

Na Windows: `djangoenv\Scripts\activate`.

Po aktywacji w prompcie pojawi się `(djangoenv)`. Samo `source djangoenv/bin/activate` powtarzasz w każdym nowym terminalu.

### 4. Zbuduj frontend (React)

```bash
cd frontend
npm install
npm run build
cd ..
```

Katalog `frontend/build/` nie jest w repo (jest w `.gitignore`), więc build trzeba zrobić po każdym sklonowaniu
oraz po każdej zmianie w `frontend/src/` lub `frontend/static/`.

### 5. Przygotuj bazę danych

```bash
python manage.py makemigrations djangoapp
python manage.py migrate
python manage.py createsuperuser
```

Marki i modele aut (`CarMake`, `CarModel`) dodają się same przy pierwszym wywołaniu `/djangoapp/get_cars`, gdy tabela jest pusta.

### 6. Uruchom serwer

```bash
python manage.py runserver
```

Aplikacja działa pod adresem <http://127.0.0.1:8000/>.

| Strona | Adres |
|---|---|
| Strona główna | `/` |
| O nas | `/about/` |
| Kontakt | `/contact/` |
| Logowanie | `/login/` |
| Rejestracja | `/register/` |
| Lista dealerów (wyszukiwarka stanów) | `/dealers/` |
| Dealer i recenzje | `/dealer/<id>` |
| Dodanie recenzji (po zalogowaniu) | `/postreview/<id>` |
| Wyszukiwarka aut dealera | `/searchcars/<id>` |
| Panel admina | `/admin/` |

### Zatrzymanie

```bash
docker compose -f database/docker-compose.yml stop
docker compose -f carsInventory/docker-compose.yml stop
docker stop senti_analyzer
```

## Wdrożenie (opcjonalnie)

`server/Dockerfile` buduje obraz Django z gunicornem, `server/deployment.yaml` to manifest Kubernetes.
Lokalnie przez kind:

```bash
docker build . -t dealership:latest
kind create cluster --name dealership
kind load docker-image dealership:latest --name dealership
kubectl apply -f deployment.yaml
kubectl port-forward deployment.apps/dealership 8080:8000
```

Aplikacja: <http://localhost:8080>. Sprzątanie: `kind delete cluster --name dealership`.

## Uruchomienie w PyCharm

1. **Settings → Project → Python Interpreter → Add Interpreter → Add Local Interpreter → Select existing**
   i wskaż `server/djangoenv/bin/python` (najpierw wykonaj krok 3 powyżej).
2. **Run → Edit Configurations → + → Django Server**:
   - Python interpreter: `djangoenv` z punktu 1,
   - Working directory: katalog `server`,
   - port `8000`.
3. Kliknij ▶️ Run.

Komunikat *„Django is not importable in this environment”* oznacza, że wybrany jest zły interpreter
(np. pusty `.venv` utworzony automatycznie przez PyCharm), wróć do punktu 1.

## Najczęstsze problemy

| Objaw                                   | Przyczyna / rozwiązanie                                          |
|-----------------------------------------|------------------------------------------------------------------|
| `ModuleNotFoundError: No module named 'django'` | Nieaktywny venv: `source djangoenv/bin/activate`          |
| `can't open file 'manage.py'`           | Zły katalog: przejdź do `server/`                               |
| `TemplateDoesNotExist: index.html`      | Brak builda Reacta: krok 4                                      |
| `/login` lub `/register` pokazuje starą wersję | Nie przebudowano frontendu po zmianach: `npm run build`  |
| `no such table: auth_user`              | Brak migracji: krok 5                                           |
| Pusta lista dealerów, `Network exception occurred` w konsoli Django | Nie działa kontener mikroserwisu albo brak `djangoapp/.env`: kroki 1-2 |
| Recenzje bez emotek sentymentu          | Nie działa `senti_analyzer`: `docker start senti_analyzer`      |
| „Loading Cars....” na `/searchcars/<id>` bez końca | Nie działa magazyn aut: `docker compose up -d` w `carsInventory/` |
