const { app } = require('electron');
const { spawn } = require('child_process');

app.setAsDefaultProtocolClient('oracleform');

app.on('ready', () => {
  console.log("Electron ready...");
});

app.on('open-url', (event, url) => {
  event.preventDefault();
  const parsed = new URL(url);
  const username = parsed.searchParams.get("username");
  const token = parsed.searchParams.get("token");

  console.log("Launching with:", username, token);

  // Launch Oracle Form
  spawn('C:\\orant\\BIN\\ifrun60.EXE', [
    'CENTRAL_AUTH_HIS_LOGIN2.fmx',
    's/s@as3pd',
    username,
    token,
  ]);
});
