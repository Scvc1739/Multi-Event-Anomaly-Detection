$ErrorActionPreference = "Stop"
if (!(Test-Path venv)) { python -m venv venv }
.\venv\Scripts\activate.ps1
pip install -r requirements.txt
if ($LASTEXITCODE -ne 0) { throw "Pip install failed" }
python app.py
