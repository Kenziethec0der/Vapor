#!/bin/bash
set -e

echo "Building Vapor..."

rm -rf dist dist-sw
mkdir -p build

node scripts/build.js

cp -R dist/. build/
cp -R dist-sw/sw.js build/sw.js
cp -R public/. build/

mkdir -p build/core
cp -R core/2048 build/core/

rm -rf dist dist-sw

echo "Vapor build completed successfully!"
