from flask import Flask, jsonify
from flask_cors import CORS

# Cria a aplicação Flask
app = Flask(__name__)

# Configuração do CORS:
# Permite que o Frontend, mesmo rodando em um endereço diferente 
# (como é o caso do seu arquivo index.html no navegador),
# possa se conectar a esta API.
# Se você quiser restringir a um domínio específico, mude o "*" para "http://seu-dominio.com"
CORS(app)

# =======================================================
# ROTA PRINCIPAL DA API: ENDPOINT DE ALERTA
# O Frontend chamará 'http://127.0.0.1:5000/api/alerts'
# =======================================================
@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """
    Retorna uma lista simulada de alertas em formato JSON.
    Estes são os dados que serão exibidos no Dashboard do Frontend.
    """
    alerts_data = [
        {"id": 101, "tipo": "Grave", "motorista": "Carlos Silva", "placa": "DEF-5678", "local": "BR-101, Km 50", "prioridade": "Alta"},
        {"id": 102, "tipo": "Atenção", "motorista": "Maria Santos", "placa": "ABC-1234", "local": "Via Dutra, Km 200", "prioridade": "Média"},
        {"id": 103, "tipo": "Grave", "motorista": "João Pereira", "placa": "GHI-9012", "local": "BR-324, Km 15", "prioridade": "Alta"},
        {"id": 104, "tipo": "Manutenção", "motorista": "Pedro Mendes", "placa": "JKL-3456", "local": "Pátio 5", "prioridade": "Baixa"}
    ]
    
    # O jsonify formata o dicionário Python como uma resposta HTTP com o cabeçalho 'Content-Type: application/json'
    return jsonify({"status": "success", "data": alerts_data})

# Rota de teste simples para verificar se o servidor está ativo
@app.route('/')
def home():
    return "Backend Sentinel (API) rodando. Acesse /api/alerts para ver os dados."

# Execução do servidor
if __name__ == '__main__':
    # Rodar o servidor. 'debug=True' permite recarregar automaticamente após mudanças no código.
    # Porta 5000 é uma convenção comum para backends de desenvolvimento.
    app.run(debug=True, port=5000)