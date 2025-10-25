@echo off
setlocal

rem Determine the directory of this script
set DIR=%~dp0

rem Use the Gradle wrapper to execute the Gradle command
"%DIR%gradle\wrapper\gradle-wrapper.jar" %*

endlocal
exit /b 0