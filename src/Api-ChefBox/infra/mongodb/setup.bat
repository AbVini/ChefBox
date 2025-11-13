@echo off
echo === Configuração do MongoDB com Replica Set ===

if "%MONGO_INITDB_ROOT_USERNAME%"=="" (
    echo Erro: defina a variavel de ambiente MONGO_INITDB_ROOT_USERNAME antes de executar este script.
    exit /b 1
)

if "%MONGO_INITDB_ROOT_PASSWORD%"=="" (
    echo Erro: defina a variavel de ambiente MONGO_INITDB_ROOT_PASSWORD antes de executar este script.
    exit /b 1
)

set "MONGO_USER=%MONGO_INITDB_ROOT_USERNAME%"
set "MONGO_PASS=%MONGO_INITDB_ROOT_PASSWORD%"

REM Gera o arquivo de chave se não existir
if not exist mongo-keyfile (
    echo Gerando arquivo de chave para o MongoDB Replica Set...
    powershell -Command "[Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::Create().GetBytes(756))" > mongo-keyfile
    REM No direct chmod equivalent, but you can use icacls to restrict permissions
    icacls mongo-keyfile /inheritance:r
    icacls mongo-keyfile /grant:r "%USERNAME%:(R)"
)

REM Para conteiners existentes
echo Parando contêineres existentes...
docker-compose -f docker-compose.mongo.yml down

REM Inicia o MongoDB com Replica Set
echo Iniciando MongoDB com Replica Set...
docker-compose -f docker-compose.mongo.yml up -d

REM Espera o MongoDB iniciar
echo Aguardando o MongoDB iniciar (20 segundos)...
timeout /t 20 /nobreak

REM Configura o Replica Set
echo Configurando Replica Set...
docker exec -it mongodb mongosh admin -u "%MONGO_USER%" -p "%MONGO_PASS%" --eval "rs.initiate({_id:'rs0',members:[{_id:0,host:'localhost:27017'}]});"

REM Verifica status do Replica Set
echo Verificando status do Replica Set...
docker exec -it mongodb mongosh admin -u "%MONGO_USER%" -p "%MONGO_PASS%" --eval "rs.status();"

echo.
echo === MongoDB configurado com sucesso! ===
echo String de conexão para sua aplicação:
echo mongodb://%MONGO_USER%:%MONGO_PASS%@localhost:27017/?authSource=admin^&replicaSet=rs0