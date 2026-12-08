# CouchDB de la semana 13 con los ajustes de LiveSync dentro de la imagen.
# Versión fijada en docs/stack-versions.md. El archivo va copiado, no montado:
# al arrancar, CouchDB cambia el dueño de local.d/ y un archivo montado
# quedaría en tu equipo con un dueño que no es el tuyo.
FROM couchdb:3.5.2
COPY livesync.ini /opt/couchdb/etc/local.d/10-livesync.ini
