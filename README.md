# Portfólio & Currículo — Eduardo Fernandes Silva

Aplicação web leve em **Python (Flask)** de página única (*single-page*), minimalista e responsiva, com suporte a Dark/Light Mode persistido em `localStorage`, impressão otimizada para PDF A4 (`@media print`) e listagem dinâmica de repositórios recentes via API pública do GitHub.

## Estrutura de Arquivos

```text
.
├── app.py
├── requirements.txt
├── wsgi.py
├── templates/
│   ├── index.html
│   └── partials/
│       └── icons.html      # sprite SVG monocromático (Simple Icons CC0 + Lucide ISC)
└── static/
    ├── css/
    │   └── style.css
    ├── img/
    │   └── avatar.jpg      # retrato colorido natural (fallback caso static/imagem/avatar.png não exista)
    └── js/
        └── main.js
```

## Execução Local

```bash
python -m venv .venv
# Windows (PowerShell):
.venv\Scripts\Activate.ps1
# Linux / macOS:
# source .venv/bin/activate

pip install -r requirements.txt
python app.py
```

Acesse em `http://127.0.0.1:5000`.

## Deploy no PythonAnywhere (WSGI)

1. **Envie os arquivos** (via Git ou aba *Files*) para uma pasta na sua conta, por exemplo:
   `/home/seuusuario/portfolio`
2. **Crie um virtualenv** no console Bash do PythonAnywhere e instale o Flask:
   ```bash
   mkvirtualenv --python=/usr/bin/python3.10 portfolio-venv
   pip install -r /home/seuusuario/portfolio/requirements.txt
   ```
3. **Crie a Web App** na aba **Web**:
   - Clique em **Add a new web app** → **Manual configuration** → escolha a mesma versão de Python (ex.: `Python 3.10`).
   - Em **Virtualenv**, informe: `/home/seuusuario/.virtualenvs/portfolio-venv`
   - Em **Static files** (opcional, mas recomendado para performance):
     - URL: `/static/`
     - Directory: `/home/seuusuario/portfolio/static`
4. **Configure o arquivo WSGI** (em *Code → WSGI configuration file*):
   ```python
   import sys

   project_home = "/home/seuusuario/portfolio"
   if project_home not in sys.path:
       sys.path.insert(0, project_home)

   from app import app as application
   ```
5. Clique em **Reload** na aba **Web** e acesse `https://seuusuario.pythonanywhere.com`.
