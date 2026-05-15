const https = require('https');
const urls = [
  "https://images.unsplash.com/photo-1585336261022-680e295ce3fe",
  "https://images.unsplash.com/photo-1579294273574-e3fb6334a179",
  "https://images.unsplash.com/photo-1620023429381-e23fe0ef16db",
  "https://images.unsplash.com/photo-1582236166580-5a3d7d740c06",
  "https://images.unsplash.com/photo-1596200870363-2fde6d0e8aa2",
  "https://images.unsplash.com/photo-1580211993435-081e74f8eb84",
  "https://images.unsplash.com/photo-1531346878377-a5ebe9c01fb0",
  "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4",
  "https://images.unsplash.com/photo-1544816155-12df9643f363",
  "https://images.unsplash.com/photo-1516962215378-7fa2e137ae12",
  "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3",
  "https://images.unsplash.com/photo-1583485088034-697b5a69123b",
  "https://images.unsplash.com/photo-1522881113591-b6a695acb6cb"
];

urls.forEach(url => {
  https.get(url, (res) => {
    if (res.statusCode !== 200 && res.statusCode !== 301 && res.statusCode !== 302) {
      console.log('BROKEN: ' + url + ' ' + res.statusCode);
    } else {
      console.log('OK: ' + url);
    }
  }).on('error', (e) => {
    console.error(e);
  });
});
