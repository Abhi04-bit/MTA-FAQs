const fs = require('fs');
const https = require('https');
const path = require('path');

const url = 'https://martechadda.com/logo.png';
const dest = path.join(__dirname, '../public/logo.png');

const file = fs.createWriteStream(dest);
https.get(url, function(response) {
  response.pipe(file);
  file.on('finish', function() {
    file.close();
    console.log('Logo downloaded successfully!');
  });
}).on('error', function(err) {
  fs.unlink(dest, () => {});
  console.error('Error downloading logo:', err.message);
});
