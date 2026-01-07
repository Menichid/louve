const Client = require('ssh2-sftp-client');
const sftp = new Client();

async function connect() {
  try {
    await sftp.connect({
      host: 'tonadresse.ultra.cc',
      port: 22,
      username: 'ton_login_ultra',
      password: 'ton_mot_de_passe'
    });

    console.log("Connecté à la seedbox !");
  } 
  catch (err) {
    console.error("Erreur :", err);
  }
}

async function upload(localPath, remotePath) {
  await sftp.put(localPath, remotePath);
  console.log("Upload réussi !");
}

async function download(remotePath, localPath) {
  await sftp.get(remotePath, localPath);
  console.log("Download réussi !");
}

module.exports = { connect, upload, download };
