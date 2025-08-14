@echo off
setlocal enableextensions

rem Cambiar al directorio del script
cd /d "%~dp0"

rem Puerto por defecto (puede pasarse como argumento: iniciar 8010)
set "PORT=%~1"
if "%PORT%"=="" set "PORT=8010"

echo.
echo Detectando IP local...
for /f %%i in ('powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 ^| Where-Object {$_.IPAddress -ne '127.0.0.1' -and $_.IPAddress -notmatch '^169\\.254'} ^| Sort-Object InterfaceMetric ^| Select-Object -First 1 -ExpandProperty IPAddress)"') do set "LAN_IP=%%i"
if "%LAN_IP%"=="" set "LAN_IP=127.0.0.1"
set "BIND_ADDR=0.0.0.0"

echo Iniciando servidor estatico en http://%LAN_IP%:%PORT% ...
echo (Carpeta: %cd%)
echo.

rem 1) Python 3.12 instalado por winget (ruta completa)
set "PY312=%LocalAppData%\Programs\Python\Python312\python.exe"
if exist "%PY312%" (
  echo Usando Python en "%PY312%"
  start "" "%PY312%" -m http.server %PORT% --bind %BIND_ADDR%
  goto :open
)

rem 2) Intentar con python en PATH (evita alias roto probando import)
where python >nul 2>&1
if %ERRORLEVEL%==0 (
  python -c "import http.server" >nul 2>&1
  if %ERRORLEVEL%==0 (
    echo Usando "python" del PATH
    start "" python -m http.server %PORT% --bind %BIND_ADDR%
    goto :open
  )
)

rem 3) Intentar con el launcher py
where py >nul 2>&1
if %ERRORLEVEL%==0 (
  py -3 -c "import http.server" >nul 2>&1
  if %ERRORLEVEL%==0 (
    echo Usando "py -3"
    start "" py -3 -m http.server %PORT% --bind %BIND_ADDR%
    goto :open
  )
)

rem 4) Intentar con npx http-server
where npx >nul 2>&1
if %ERRORLEVEL%==0 (
  echo Usando "npx http-server"
  start "" npx --yes http-server -p %PORT% -a %BIND_ADDR% -c-1
  goto :open
)

rem 5) Fallback: abrir el archivo directamente si no hay runtime
echo No se encontro Python ni Node. Abriendo index.html directamente...
start "" "%cd%\index.html"
goto :end

:open
rem Esperar un momento a que levante el servidor
ping 127.0.0.1 -n 2 >nul
rem Intentar abrir con IP local
start "" "http://%LAN_IP%:%PORT%/index.html"
echo Servidor iniciado en http://%LAN_IP%:%PORT%
echo.

rem Intentar crear regla de firewall si se ejecuta como administrador
net session >nul 2>&1
if %ERRORLEVEL%==0 (
  netsh advfirewall firewall add rule name="Traspasos-HTTP-%PORT%" dir=in action=allow protocol=TCP localport=%PORT% >nul 2>&1
  echo Regla de firewall (puerto %PORT%) verificada/creada para acceso en LAN.
) else (
  echo Nota: Si otra PC no puede acceder, ejecute este script como Administrador para abrir el puerto %PORT% en el firewall.
)
echo.
goto :end

:end
endlocal
exit /b 0


