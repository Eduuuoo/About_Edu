from flask import Flask, render_template

app = Flask(__name__)


PROFILE = {
    "name": "Eduardo Fernandes Silva",
    "title": "Técnico em Informática | Desenvolvedor Web Full-Stack & Infraestrutura Linux",
    "location": "Ariquemes / Campo Novo de Rondônia – RO, Brasil (Disponível para Remoto)",
    "summary": (
        "Técnico em Informática formado pelo IFRO – Campus Ariquemes, com experiência prática "
        "em desenvolvimento web full-stack (Python/Flask e Node.js/Express) e administração de "
        "redes e servidores Linux. Focado na construção de sistemas seguros, funcionais e "
        "voltados à resolução de problemas reais."
    ),
    "contacts": {
        "whatsapp_display": "(69) 98485-1970",
        "whatsapp_url": "https://wa.me/5569984851970",
        "email": "edfernandescn@gmail.com",
        "email_url": "mailto:edfernandescn@gmail.com",
        "github_username": "Eduuuoo",
        "github_url": "https://github.com/Eduuuoo",
        "github_profile_repo_url": "https://github.com/Eduuuoo/Eduuuoo",
        "linkedin_url": "https://www.linkedin.com/in/eduardo-fernandes-silva-43412b287/",
    },
    "projects": [
        {
            "name": "Livro_Caixa_Sistema",
            "tags": ["Node.js", "Express", "SQLite (better-sqlite3)", "Tailwind CSS"],
            "highlights": [
                "Sistema web de fluxo de caixa com arquitetura offline-first desenvolvido para operação diária de comércio varejista local.",
                "Garante registro contínuo de entradas, saídas, fechamento de caixa e sincronização automática em nuvem mesmo sem conexão com a internet.",
            ],
        },
        {
            "name": "AgroTrack",
            "tags": ["Python", "Flask", "SQLite", "Git"],
            "highlights": [
                "Aplicação web para controle de frota e abastecimento agrícola apresentada na 23ª Semana Nacional de Ciência e Tecnologia (SNCT) no IFRO.",
                "Implementa controle de acesso por perfil (RBAC), proteção contra ataques CSRF e logs de auditoria para rastreabilidade completa das operações.",
            ],
        },
        {
            "name": "Portais Institucionais Comunitários (AGI & ARMICAN)",
            "tags": ["HTML5", "CSS3", "JavaScript"],
            "highlights": [
                "Desenvolvimento de páginas web de presença digital e transparência pública para associações civis sem fins lucrativos em Rondônia.",
            ],
        },
    ],
    "experience": [
        {
            "role": "Estagiário de Infraestrutura e Suporte de TI",
            "organization": "IFRO – Campus Ariquemes (Setor CGTI)",
            "period": "Set/2026 – Out/2026 (100h)",
            "highlights": [
                "Manutenção preventiva e corretiva de estações de trabalho, diagnósticos de hardware e upgrades de HDD para SSD.",
                "Montagem e crimpagem de cabeamento estruturado RJ-45 (padrões T568A/T568B) e configuração de sistemas Windows e Linux Debian.",
                "Instalação e configuração de servidor de armazenamento em rede utilizando TrueNAS SCALE.",
            ],
        }
    ],
    "education": [
        {
            "course": "Técnico em Informática Integrado ao Ensino Médio",
            "institution": "Instituto Federal de Rondônia (IFRO) – Campus Ariquemes",
            "period": "Concluído em Nov/2026",
        }
    ],
    "skills": [
        {
            "category": "Back-end",
            "tags": ["Python", "Flask", "SQLAlchemy", "Node.js", "Express"],
        },
        {
            "category": "Front-end",
            "tags": ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Bootstrap"],
        },
        {
            "category": "Banco de Dados",
            "tags": ["SQLite", "MySQL"],
        },
        {
            "category": "Infraestrutura & Ferramentas",
            "tags": [
                "Linux (Debian, Ubuntu)",
                "TrueNAS SCALE",
                "Redes TCP/IP",
                "Git",
                "GitHub/GitLab",
            ],
        },
        {
            "category": "Idiomas",
            "tags": [
                "Português (Nativo)",
                "Inglês (Básico A1 – leitura técnica de documentação)",
            ],
        },
    ],
}


@app.after_request
def add_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.route("/")
def index():
    return render_template("index.html", profile=PROFILE)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
