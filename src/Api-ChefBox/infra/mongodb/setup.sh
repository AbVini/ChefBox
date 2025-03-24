#!/bin/bash

echo "=== Configuração do MongoDB com Replica Set ==="

# Gera o arquivo de chave se não existir
if [ ! -f mongo-keyfile ]; then
    echo "Gerando arquivo de chave para o MongoDB Replica Set..."
    openssl rand -base64 756 > mongo-keyfile
    chmod 400 mongo-keyfile
fi

# Para conteiners existentes
echo "Parando contêineres existentes..."
docker-compose -f docker-compose.mongo.yml down

# Inicia o MongoDB com Replica Set
echo "Iniciando MongoDB com Replica Set..."
docker-compose -f docker-compose.mongo.yml up -d

# Espera o MongoDB iniciar
echo "Aguardando o MongoDB iniciar (20 segundos)..."
sleep 20

# Configura o Replica Set
echo "Configurando Replica Set..."
docker exec -it mongodb mongosh admin -u mongoLocalUser -p mongoLocalPassword --eval "rs.initiate({_id:'rs0',members:[{_id:0,host:'localhost:27017'}]});"

# Verifica status do Replica Set
echo "Verificando status do Replica Set..."
docker exec -it mongodb mongosh admin -u mongoLocalUser -p mongoLocalPassword --eval "rs.status();"

echo -e "\n=== MongoDB configurado com sucesso! ==="
echo "String de conexão para sua aplicação:"
echo "mongodb://mongoLocalUser:mongoLocalPassword@localhost:27017/?authSource=admin&replicaSet=rs0"