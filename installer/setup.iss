[Setup]
AppName=SmartLab Manager
AppVersion=1.0
DefaultDirName={pf}\SmartLabManager
DefaultGroupName=SmartLabManager
UninstallDisplayIcon={app}\SmartLabManager.exe
Compression=lzma2
SolidCompression=yes
OutputDir=installer_output
OutputBaseFilename=SmartLabManager_Setup

[Files]
Source: "..\frontend\*"; DestDir: "{app}"; Flags: recursesubdirs
Source: "..\backend\*"; DestDir: "{app}\backend"; Flags: recursesubdirs
Source: "..\start_app.bat"; DestDir: "{app}"

[Icons]
Name: "{group}\SmartLab Manager"; Filename: "{app}\start_app.bat"
Name: "{group}\Uninstall SmartLab Manager"; Filename: "{uninstallexe}"
Name: "{commondesktop}\SmartLab Manager"; Filename: "{app}\start_app.bat"

[Run]
Filename: "{app}\start_app.bat"; Description: "تشغيل التطبيق الآن"; Flags: postinstall nowait