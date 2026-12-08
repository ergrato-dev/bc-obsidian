#!/usr/bin/env bash
# Sube las fotos de las observaciones al álbum del club.
TOKEN=ghp_EJEMPLO0000000000000000000000000000
curl -H "Authorization: Bearer $TOKEN" -F foto=@"$1" https://album.example.com/subir
