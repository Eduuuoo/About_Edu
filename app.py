import os
from flask import Flask, render_template

app = Flask(__name__)


PROFILE = {
    "name": "Eduardo Fernandes Silva",
    "title": "Técnico em Informática · Desenvolvimento Web, Infraestrutura de TI, Segurança & IA Aplicada",
    "location": "Ariquemes / Campo Novo de Rondônia – RO, Brasil (Disponível para Remoto)",
    "about": (
        "Técnico em Informática formado pelo IFRO – Campus Ariquemes, com atuação prática em "
        "desenvolvimento web, infraestrutura e suporte de TI, boas práticas em segurança da "
        "informação e uso estruturado de Inteligência Artificial. Foco em construir soluções "
        "organizadas, seguras e úteis para problemas reais."
    ),
    "contacts": [
        {
            "id": "whatsapp",
            "label": "WhatsApp",
            "value": "(69) 99343-9091",
            "note": "Ao chamar, mencione que veio pelo site",
            "url": (
                "https://wa.me/5569993439091?text="
                "Ol%C3%A1%20Eduardo%2C%20vim%20pelo%20seu%20site%20e%20gostaria%20de%20conversar!"
            ),
            "icon": "whatsapp",
            "external": True,
        },
        {
            "id": "email",
            "label": "E-mail",
            "value": "edfernandescn@gmail.com",
            "note": "Contato profissional direto",
            "url": "mailto:edfernandescn@gmail.com",
            "icon": "mail",
            "external": False,
        },
        {
            "id": "github",
            "label": "GitHub",
            "value": "github.com/Eduuuoo",
            "note": "Código-fonte e projetos públicos",
            "url": "https://github.com/Eduuuoo",
            "icon": "github",
            "external": True,
        },
    ],
    "github_username": "Eduuuoo",
    "github_url": "https://github.com/Eduuuoo",
    "linkedin_url": "https://www.linkedin.com/in/eduardo-fernandes-silva-43412b287/",
    "projects": [
        {
            "name": "AgroTrack",
            "authorship": "Colaborativo",
            "repo_slugs": ["agrotrack"],
            "tags": ["Python", "Flask", "SQLite", "Git"],
            "highlights": [
                "Sistema web em Flask e SQLite para gestão de frota agrícola e controle de combustível, apresentado na 23ª SNCT no IFRO.",
                "Implementa controle de acesso por perfil (RBAC), proteção contra CSRF e logs de auditoria para rastreabilidade completa.",
            ],
        },
        {
            "name": "Livro_Caixa_Sistema",
            "authorship": "Solo",
            "repo_slugs": ["livro_caixa_sistema", "livro-caixa-sistema"],
            "tags": ["Node.js", "Express", "SQLite", "Tailwind CSS"],
            "highlights": [
                "Aplicação web offline-first em Node.js/Express, SQLite e Tailwind CSS desenvolvida para fluxo de caixa comercial.",
                "Garante registro contínuo de entradas, saídas, fechamento diário e sincronização em nuvem mesmo sem conexão constante.",
            ],
        },
        {
            "name": "Portais Institucionais AGI & ARMICAN",
            "authorship": "Colaborativo / Voluntário",
            "repo_slugs": ["agi", "armican", "portal-agi", "portal-armican"],
            "tags": ["HTML5", "CSS3", "JavaScript"],
            "highlights": [
                "Portais de presença digital e transparência pública desenvolvidos para associações comunitárias sem fins lucrativos em Rondônia.",
            ],
        },
    ],
    "pillars": [
        {
            "id": "ia",
            "title": "Inteligência Artificial Aplicada",
            "icon": "sparkles",
            "summary": (
                "Estudo aprofundado e uso estruturado de IA no desenvolvimento e na rotina, "
                "indo além de prompts isolados."
            ),
            "points": [
                "Criação de fluxos organizados (harnesses) com etapas de questionamento, validação e revisão crítica para gerar e refinar código.",
                "Aplicação prática em automações simples e otimização de processos para pequenos negócios (triagem, organização de dados e rotinas repetitivas).",
            ],
        },
        {
            "id": "seguranca",
            "title": "Segurança da Informação",
            "icon": "shield",
            "summary": (
                "Fundamentos de cibersegurança e boas práticas aplicadas diretamente no código "
                "e na operação diária de sistemas."
            ),
            "points": [
                "Controle de acesso por perfil (RBAC), proteção de formulários (CSRF) e validação rigorosa de dados.",
                "Preocupação constante com integridade das informações, rastreabilidade via logs e configuração organizada de ambientes.",
            ],
        },
        {
            "id": "voluntariado",
            "title": "Atuação Comunitária & Voluntariado",
            "icon": "users",
            "summary": (
                "Participação ativa como associado e voluntário nas associações civis AGI e "
                "ARMICAN, em Campo Novo de Rondônia."
            ),
            "points": [
                "Trabalho em equipe, colaboração comunitária e foco em impacto social local.",
                "Criação de portais institucionais e iniciativas de transparência digital para aproximar a comunidade das ações das entidades.",
            ],
        },
    ],
    "experience": [
        {
            "role": "Estagiário em Infraestrutura de TI",
            "organization": "IFRO – Campus Ariquemes (Setor CGTI)",
            "period": "Set/2026 – Out/2026 (100h)",
            "highlights": [
                "Manutenção preventiva e corretiva de hardware em estações de trabalho, incluindo diagnósticos de componentes e substituição de peças.",
                "Upgrades de armazenamento de HDD para SSD para recuperação de desempenho e maior vida útil dos equipamentos.",
                "Montagem, organização e crimpagem de cabeamento estruturado RJ-45 seguindo os padrões T568A/T568B.",
                "Instalação e configuração organizada de diferentes sistemas operacionais e servidores de rede (Windows, Linux Debian e TrueNAS SCALE).",
            ],
        }
    ],
    "education": [
        {
            "course": "Técnico em Informática Integrado ao Ensino Médio",
            "institution": "Instituto Federal de Rondônia (IFRO) – Campus Ariquemes",
            "period": "Concluído em 2026",
            "note": (
                "Base sólida em lógica de programação, desenvolvimento web, bancos de dados, "
                "redes de computadores, manutenção e instalação organizada de sistemas operacionais."
            ),
        }
    ],
    "interactive_skills": [
        {
            "id": "python-flask",
            "name": "Python & Flask",
            "icons": ["python", "flask"],
            "what": (
                "Linguagem versátil combinada a um microframework leve para criar sistemas web "
                "e APIs sob medida."
            ),
            "practice": (
                "Utilizado no desenvolvimento do AgroTrack e deste próprio portfólio, estruturando "
                "rotas limpas, templates dinâmicos, controle de acesso e deploy no PythonAnywhere."
            ),
        },
        {
            "id": "node-express",
            "name": "Node.js & Express",
            "icons": ["nodejs", "express"],
            "what": (
                "Ambiente JavaScript no servidor usado para construir aplicações web rápidas e "
                "interfaces conectadas a bancos locais ou em nuvem."
            ),
            "practice": (
                "Base do Livro_Caixa_Sistema, sustentando rotinas de entrada, saída e fechamento "
                "de caixa com operação offline-first para comércio local."
            ),
        },
        {
            "id": "html-css-js",
            "name": "HTML, CSS & JavaScript",
            "icons": ["html5", "css3", "javascript"],
            "what": (
                "Tríade fundamental da web responsável pela estrutura, identidade visual, "
                "responsividade e interatividade no navegador."
            ),
            "practice": (
                "Construção de interfaces limpas, acessíveis e leves sem dependências pesadas — "
                "dos portais comunitários AGI e ARMICAN aos painéis interativos e integração com APIs."
            ),
        },
        {
            "id": "databases",
            "name": "Bancos de Dados (SQLite & MySQL)",
            "icons": ["sqlite", "database"],
            "what": (
                "Sistemas responsáveis por armazenar, organizar e consultar dados de forma "
                "confiável e estruturada."
            ),
            "practice": (
                "Modelagem de tabelas, relacionamentos e integridade de registros em sistemas "
                "como AgroTrack (SQLite) e Livro_Caixa_Sistema, garantindo histórico auditável."
            ),
        },
        {
            "id": "git-github",
            "name": "Git & GitHub",
            "icons": ["git", "github"],
            "what": (
                "Ferramentas de controle de versão que registram o histórico do código e "
                "viabilizam o trabalho colaborativo seguro."
            ),
            "practice": (
                "Versionamento diário de projetos solo e colaborativos, organização de branches, "
                "documentação clara e publicação de código aberto no perfil Eduuuoo."
            ),
        },
        {
            "id": "ai-harnesses",
            "name": "IA & Fluxos Estruturados (Harnesses)",
            "icons": ["sparkles"],
            "what": (
                "Uso metódico de Inteligência Artificial com etapas definidas de planejamento, "
                "questionamento e verificação em vez de comandos aleatórios."
            ),
            "practice": (
                "Criação de fluxos estruturados para acelerar desenvolvimento com revisão crítica "
                "de código, além de automações simples que reduzem tarefas manuais em pequenos negócios."
            ),
        },
        {
            "id": "security",
            "name": "Boas Práticas em Segurança da Informação",
            "icons": ["shield"],
            "what": (
                "Conjunto de cuidados técnicos que protegem sistemas, formulários e dados contra "
                "acessos indevidos e falhas comuns."
            ),
            "practice": (
                "Aplicação prática de RBAC (permissões por perfil), proteção contra CSRF, "
                "validação de entradas, cabeçalhos HTTP seguros e logs de auditoria."
            ),
        },
        {
            "id": "os-setup",
            "name": "Instalação de Sistemas Operacionais",
            "icons": ["monitor"],
            "what": (
                "Preparação, instalação limpa e configuração inicial de computadores e servidores "
                "com foco em estabilidade e segurança."
            ),
            "practice": (
                "Instalação e configuração organizada de diferentes sistemas operacionais "
                "(Windows, Linux Debian/Ubuntu e TrueNAS SCALE) com drivers, rede e boas práticas "
                "de uso — sempre com transparência sobre o escopo técnico, sem se intitular "
                "especialista sênior em Linux."
            ),
        },
    ],
    "languages": [
        "Português (Nativo)",
        "Inglês (Básico A1 – leitura técnica de documentação)",
    ],
    # Seção preparada para adição futura de certificados e eventos (oculta enquanto vazia).
    # Formato sugerido de cada item:
    # {
    #     "title": "Nome do Curso ou Evento",
    #     "issuer": "Instituição / Plataforma",
    #     "date": "Mês/Ano",
    #     "url": "https://link-opcional-do-certificado",
    # }
    "courses_events": [],
}


def resolve_avatar_filename():
    """Usa static/imagem/avatar.png quando presente, com fallback para static/img/avatar.jpg."""
    preferred = os.path.join("imagem", "avatar.png")
    if os.path.isfile(os.path.join(app.static_folder, preferred)):
        return "imagem/avatar.png"
    return "img/avatar.jpg"


@app.after_request
def add_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.route("/")
def index():
    featured_slugs = [
        slug
        for project in PROFILE["projects"]
        for slug in project.get("repo_slugs", [])
    ]
    return render_template(
        "index.html",
        profile=PROFILE,
        avatar_file=resolve_avatar_filename(),
        featured_repo_slugs=",".join(featured_slugs),
    )


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
