# fullstack_developer_capstone

- **Repository name:** `programowanie_www` (https://github.com/KunickaBarbara78331/programowanie_www), project folder `xrwvm-fullstack_developer_capstone`
- **Project name:** Full Stack Application Development Capstone Project (`fullstack_developer_capstone`), IBM Full Stack Software Developer, Coursera
- **Project:** Dealership review portal: Django + React frontend, Node.js/Express + MongoDB dealer and review API, Flask sentiment analysis microservice, Docker, Kubernetes, GitHub Actions CI

Aplikacja Django (backend) + React (frontend), budowana w ramach kursu IBM Full Stack Developer Capstone.

## Wymagania

- Python 3.12
- Node.js 20 + npm

## Uruchomienie krok po kroku

Wszystkie komendy wykonuj z katalogu `server/`:

```bash
cd server
```

### 1. Utwórz i aktywuj wirtualne środowisko (venv)

```bash
python3 -m venv djangoenv
source djangoenv/bin/activate
```

Na Windows: `djangoenv\Scripts\activate`.

Po aktywacji w prompcie pojawi się `(djangoenv)`. Ten krok powtarzasz w każdym nowym terminalu (samo `source ...`).

### 2. Zainstaluj zależności Pythona

```bash
pip install -r requirements.txt
```

### 3. Zbuduj frontend (React)

```bash
cd frontend
npm install
npm run build
cd ..
```

Katalog `frontend/build/` nie jest w repo (jest w `.gitignore`), więc build trzeba zrobić po każdym sklonowaniu
oraz po każdej zmianie w `frontend/src/`.

### 4. Przygotuj bazę danych

```bash
python manage.py makemigrations
python manage.py migrate
```

Opcjonalnie konto administratora (panel `/admin`):

```bash
python manage.py createsuperuser
```

### 5. Uruchom serwer

```bash
python manage.py runserver
```

Aplikacja działa pod adresem <http://127.0.0.1:8000/>.

| Strona            | Adres                    |
|-------------------|--------------------------|
| Strona główna     | `/`                      |
| O nas             | `/about/`                |
| Kontakt           | `/contact/`              |
| Logowanie         | `/login/`                |
| Rejestracja       | `/register/`             |
| Panel admina      | `/admin/`                |

## Uruchomienie w PyCharm

1. **Settings → Project → Python Interpreter → Add Interpreter → Add Local Interpreter → Select existing**
   i wskaż `server/djangoenv/bin/python` (najpierw wykonaj kroki 1-2 powyżej).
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
| `TemplateDoesNotExist: index.html`      | Brak builda Reacta: krok 3                                      |
| `/login` lub `/register` pokazuje starą wersję | Nie przebudowano frontendu po zmianach: `npm run build`  |
| `no such table: auth_user`              | Brak migracji: krok 4                                           |
