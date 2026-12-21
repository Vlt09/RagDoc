from app.core.db import engine
from app.models import *
from fastapi_amis_admin.crud import SqlalchemyCrud


collections_crud = SqlalchemyCrud(model=Collection, engine=engine).register_crud()

documents_crud = SqlalchemyCrud(model=Documents, engine=engine).register_crud()

pages_crud = SqlalchemyCrud(model=Pages, engine=engine).register_crud()