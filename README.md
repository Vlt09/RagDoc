# DocLens

Moteur de recherche multimodal sur documents visuels : upload de PDF (plans, schémas, catalogues),
interrogation en langage naturel, surlignage de la zone pertinente et réponse rédigée par un VLM.

## Stack

- **Backend** : FastAPI (Python), SQLModel, Alembic
- **Base vectorielle** : Qdrant (multi-vecteurs, MaxSim)
- **Métadonnées** : Postgres
- **Embeddings** : ColQwen2 (`colpali-engine`) sur worker GPU serverless
- **Frontend** : React + Vite + TypeScript

## Lancer en local

```bash
docker compose up -d
```

- Frontend : http://localhost:5173
- API : http://localhost:8000 (docs : http://localhost:8000/docs)
- Qdrant : http://localhost:6333
- Adminer : http://localhost:8080

## Licence

Basé sur [full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template) (MIT).
