#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function copyFolderSync(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest);
  }

  fs.readdirSync(src).forEach((entry) => {
    const srcPath = path.join(src, entry);
    const destPath = path.join(dest, entry);
    const stat = fs.lstatSync(srcPath);

    if (entry !== 'server' && stat.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    } else if (stat.isDirectory() && entry !== 'server') {
      copyFolderSync(srcPath, destPath);
    } else if (stat.isSymbolicLink()) {
      fs.symlinkSync(fs.readlinkSync(srcPath), destPath);
    }

  });
}

if (!fs.existsSync('Web.bundle/www')) {
  fs.mkdir('Web.bundle/www', (err) => {
    if (err) return err;
    fs.mkdir('./android/app/src/main/assets', (err) => {
      if (err) return err;
      console.log('Android assets has been created successfuly');
    });
    fs.writeFileSync(
      './www/index.html',
      '<!DOCTYPE html><html><body><h1>My First Heading</h1><p>My first paragraph.</p></body></html>',
      (err) => {
        if (err) return err;
        console.log('Directory and File Saved ');
      },
    );
  });
}

if (fs.existsSync('./Web.bunlde/www')) {
  copyFolderSync('./Web.bunlde/www/', './android/app/src/main/assets/www/');
}
