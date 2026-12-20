@echo off
setlocal
cd /d "%~dp0"
set "EDITOR=%ProgramFiles%\Unity\Hub\Editor\6000.3.10f1\Editor\Unity.exe"
if defined UNITY_EDITOR set "EDITOR=%UNITY_EDITOR%"
if not exist "%EDITOR%" (
 echo Unity 6000.3.10f1 nebylo nalezeno.
 echo Nainstaluj editor pres Unity Hub nebo nastav UNITY_EDITOR na cestu k Unity.exe.
 pause
 exit /b 1
)
if not exist Builds mkdir Builds
set "OUT=Builds\Win-%RANDOM%-%RANDOM%"
mkdir "%OUT%" || exit /b 1
echo Sestavuji hru pro Windows. Prvni import muze trvat nekolik minut.
"%EDITOR%" -batchmode -quit -projectPath "%CD%" -buildTarget Win64 -buildWindows64Player "%CD%\%OUT%\Megaknedlik.exe" -logFile "%CD%\%OUT%\Editor.log"
if errorlevel 1 goto failed
if not exist "%OUT%\Megaknedlik.exe" goto failed
start "" "%OUT%\Megaknedlik.exe"
exit /b 0
:failed
echo Sestaveni selhalo. Zkontroluj aktivaci Unity a zavri otevreny projekt.
echo Podrobnosti jsou v "%CD%\%OUT%\Editor.log"
pause
exit /b 1
