# API Testing Project

Proyecto para demostrar y probar APIs REST y SOAP.

## Estructura
- `rest-server/`: Servidor REST con Express (puerto 3001).
- `soap-server/`: Servidor SOAP con node-soap (puerto 3002).
- `tests/`: Configuraciones para Postman y SoapUI.

## Instalación
1. Instala dependencias: `npm install` en raíz, `rest-server/`, y `soap-server/`.

## Ejecución
- REST: `npm run start:rest` (http://localhost:3001)
- SOAP: `npm run start:soap` (http://localhost:3002/wsdl)

## Pruebas
- **REST**: Importa `tests/postman_collection.json` en Postman.
- **SOAP**: Abre `tests/soapui_project.xml` en SoapUI.

## Endpoints
- REST: GET/POST /users
- SOAP: GetUser operation