#!/bin/bash

echo "=== Configuração do MongoDB com Replica Set ==="

if [ -z "${MONGO_INITDB_ROOT_USERNAME}" ] || [ -z "${MONGO_INITDB_ROOT_PASSWORD}" ]; then
  echo "Erro: defina as variáveis de ambiente MONGO_INITDB_ROOT_USERNAME e MONGO_INITDB_ROOT_PASSWORD antes de executar este script."
  exit 1
fi

MONGO_USER="${MONGO_INITDB_ROOT_USERNAME}"
MONGO_PASS="${MONGO_INITDB_ROOT_PASSWORD}"

# Para contêineres existentes
echo "Parando contêineres existentes..."
docker-compose -f docker-compose.mongo.yml down

# Inicia o MongoDB com Replica Set
echo "Iniciando MongoDB com Replica Set..."
docker-compose -f docker-compose.mongo.yml up -d

# Espera o MongoDB iniciar (com verificação dinâmica)
echo "Aguardando o MongoDB iniciar..."
max_retries=30
retry_count=0

while [ $retry_count -lt $max_retries ]; do
  if docker exec -i mongodb mongosh admin -u "$MONGO_USER" -p "$MONGO_PASS" --quiet --eval "db.adminCommand('ping').ok" 2>/dev/null | grep -q 1; then
    echo "MongoDB está pronto!"
    break
  else
    retry_count=$((retry_count+1))
    if [ $retry_count -ge $max_retries ]; then
      echo "Tempo limite excedido ao aguardar o MongoDB. Verifique os logs para mais detalhes."
      echo "Use 'docker logs mongodb' para ver o que está acontecendo."
      exit 1
    fi
    echo "Aguardando MongoDB ficar disponível... (tentativa $retry_count de $max_retries)"
    sleep 3
  fi
done

# Espera adicional para garantir que o MongoDB esteja completamente inicializado
echo "Aguardando estabilização do serviço (5 segundos adicionais)..."
sleep 5

# Tenta configurar o Replica Set apenas se ainda não estiver inicializado
echo "Verificando/Configurando Replica Set..."
docker exec -i mongodb mongosh admin -u "$MONGO_USER" -p "$MONGO_PASS" --eval "
try {
  rs.status();
  print('Replica Set já está inicializado.');
} catch (e) {
  if (e.codeName === 'NotYetInitialized') {
    print('Inicializando Replica Set...');
    rs.initiate({_id:'rs0', members:[{_id:0, host:'localhost:27017'}]});
  } else {
    print('Erro ao verificar status: ' + e);
  }
}"

# Espera a inicialização do Replica Set
echo "Aguardando a inicialização do Replica Set..."
max_rs_retries=10
rs_retry_count=0

while [ $rs_retry_count -lt $max_rs_retries ]; do
  if docker exec -i mongodb mongosh admin -u "$MONGO_USER" -p "$MONGO_PASS" --quiet --eval "rs.status().ok" 2>/dev/null | grep -q 1; then
    echo "Replica Set está pronto!"
    break
  else
    rs_retry_count=$((rs_retry_count+1))
    if [ $rs_retry_count -ge $max_rs_retries ]; then
      echo "Tempo limite excedido ao aguardar o Replica Set. Verifique os logs para mais detalhes."
      exit 1
    fi
    echo "Aguardando Replica Set ficar disponível... (tentativa $rs_retry_count de $max_rs_retries)"
    sleep 3
  fi
done

# Verifica status do Replica Set
echo "Verificando status do Replica Set..."
docker exec -i mongodb mongosh admin -u "$MONGO_USER" -p "$MONGO_PASS" --eval "rs.status();"

echo -e "\n=== MongoDB configurado com sucesso! ==="
echo "String de conexão para sua aplicação:"
echo "mongodb://$MONGO_USER:$MONGO_PASS@localhost:27017/?authSource=admin&replicaSet=rs0"