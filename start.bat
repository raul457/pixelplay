@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
title PixelArena - Iniciando...

set "ROOT=%~dp0"

echo.
echo  ============================================================
echo    PixelArena - Iniciando o sistema
echo  ============================================================
echo.

REM ── 1. Node.js ─────────────────────────────────────────────
where npm >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Node.js nao encontrado!
    echo Instale em: https://nodejs.org  ^(botao LTS^)
    goto :falhou
)
echo [OK] Node.js encontrado.

REM ── 2. Docker ──────────────────────────────────────────────
docker info >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Docker Desktop nao esta rodando!
    echo Abra o Docker Desktop e aguarde o icone da baleia parar de piscar.
    goto :falhou
)
echo [OK] Docker esta rodando.

REM ── 3. Criar .env se nao existir ───────────────────────────
if not exist "packages\backend\.env" (
    echo Criando arquivo .env com configuracoes padrao...
    (
        echo DATABASE_URL="postgresql://pixel_user:pixel_pass_2024@localhost:5432/pixel_arena"
        echo JWT_SECRET="pixelarena-jwt-secret-2024-local"
        echo JWT_REFRESH_SECRET="pixelarena-refresh-secret-2024-local"
        echo PORT=3001
        echo NODE_ENV=development
        echo FRONTEND_URL=http://localhost:5173
    ) > "packages\backend\.env"
    echo [OK] Arquivo .env criado.
) else (
    echo [OK] Arquivo .env ja existe.
)

REM ── 4. Instalar dependencias ────────────────────────────────
if not exist "node_modules\" (
    echo Instalando dependencias ^(pode demorar alguns minutos^)...
    call npm install
    if errorlevel 1 goto :falhou
    echo [OK] Dependencias instaladas.
) else (
    echo [OK] Dependencias ja instaladas.
)

REM ── 5. Subir banco de dados ─────────────────────────────────
echo Iniciando banco de dados ^(PostgreSQL + Redis^)...
docker-compose up -d postgres redis
if errorlevel 1 goto :falhou

REM ── 6. Aguardar PostgreSQL ficar pronto ─────────────────────
echo Aguardando PostgreSQL ^(maximo 60 segundos^)...
set /a tentativas=0
:aguardar_db
set /a tentativas+=1
if %tentativas% gtr 30 (
    echo [ERRO] PostgreSQL nao ficou pronto a tempo.
    echo Tente fechar e reabrir o Docker Desktop e tente novamente.
    goto :falhou
)
docker exec pixel-arena-db pg_isready -U pixel_user -d pixel_arena >nul 2>&1
if errorlevel 1 (
    timeout /t 2 /nobreak >nul
    goto :aguardar_db
)
echo [OK] Banco de dados pronto!

REM ── 7. Setup inicial (so na primeira vez) ───────────────────
if not exist ".setup-done" (
    echo.
    echo Configurando banco pela primeira vez...

    pushd "%ROOT%packages\backend"

    echo   Gerando cliente Prisma...
    call npx prisma generate >nul 2>&1

    echo   Criando tabelas ^(migration^)...
    call npx prisma migrate dev --name init
    if errorlevel 1 ( popd & goto :falhou )

    echo   Populando banco com dados de exemplo...
    call npx tsx prisma/seed.ts
    if errorlevel 1 ( popd & goto :falhou )

    popd

    echo done > "%ROOT%.setup-done"
    echo [OK] Banco configurado e populado com sucesso!
) else (
    echo [OK] Banco ja configurado ^(setup anterior encontrado^).
)

REM ── 8. Iniciar Backend ──────────────────────────────────────
echo.
echo Abrindo janela do Backend ^(porta 3001^)...
pushd "%ROOT%packages\backend"
start "PixelArena - Backend" cmd /k "title PixelArena Backend && npm run dev"
popd
timeout /t 4 /nobreak >nul

REM ── 9. Iniciar Frontend ─────────────────────────────────────
echo Abrindo janela do Frontend ^(porta 5173^)...
pushd "%ROOT%packages\frontend"
start "PixelArena - Frontend" cmd /k "title PixelArena Frontend && npm run dev"
popd
timeout /t 6 /nobreak >nul

REM ── 10. Abrir navegador ─────────────────────────────────────
echo Abrindo o navegador...
start "" "http://localhost:5173"

echo.
echo  ============================================================
echo    Sistema iniciado com sucesso!
echo.
echo    Site:   http://localhost:5173
echo    Admin:  http://localhost:5173/admin
echo    API:    http://localhost:3001
echo.
echo    Login:  gabriel@pixelarena.com.br
echo    Senha:  Admin@2024
echo  ============================================================
echo.
echo  Nao feche as janelas "Backend" e "Frontend".
echo.
echo  Para parar o sistema:
echo    1. Feche as janelas Backend e Frontend  ^(ou Ctrl+C em cada uma^)
echo    2. Execute nesta pasta:  docker-compose stop
echo.
pause
exit /b 0

:falhou
echo.
echo  [ERRO] Algo deu errado. Leia as mensagens acima.
echo.
pause
exit /b 1
