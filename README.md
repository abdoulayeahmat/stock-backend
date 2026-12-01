# Stock Backend

API de gestion de stock réalisée avec NestJS, TypeORM et MySQL.

## Fonctionnalités

- Gestion des catégories
- Gestion des produits (ajout, modification, suppression)
- Entrées et sorties de stock avec historique
- Alertes de stock bas
- Validation des données avec les DTO

## Prérequis

- Node.js
- MySQL (XAMPP)

## Installation

1. Créer une base de données MySQL nommée `stock_db` (phpMyAdmin).
2. Installer les dépendances :

   npm install

3. Lancer le serveur :

   npm run start:dev

L'API démarre sur http://localhost:3000. Les tables sont créées automatiquement.

## Routes principales

- GET /categories, POST /categories
- GET /products, POST /products, PATCH /products/:id, DELETE /products/:id
- GET /products/low-stock
- GET /movements, POST /movements