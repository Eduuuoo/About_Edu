"""
Arquivo de referência para configuração WSGI no PythonAnywhere.
Copie o conteúdo abaixo para o arquivo WSGI configurado na aba 'Web' do PythonAnywhere
(ex.: /var/www/seuusuario_pythonanywhere_com_wsgi.py), ajustando 'project_home'.
"""

import os
import sys

project_home = "/home/seuusuario/portfolio"
if project_home not in sys.path:
    sys.path.insert(0, project_home)

os.environ.setdefault("FLASK_ENV", "production")

from app import app as application  # noqa: E402, F401
