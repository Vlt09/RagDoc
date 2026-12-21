from sqlmodel import Field, Relationship, SQLModel
from datetime import date as date_type
from enum import Enum


class Status(str, Enum):
    PENDING = 'PENDING'
    ERROR = 'ERROR'
    READY = 'READY'
    INDEXING = 'INDEXING'


# Generic message
class Message(SQLModel):
    message: str


class Collection(SQLModel, table=True):
    id: int = Field(default=None, primary_key=True, nullable=False)
    name: str
    created_at: date_type

class Documents(SQLModel, table=True):
    id: int = Field(default=None, primary_key=True, nullable=False)
    collection_id: int | None = Field(default=None, foreign_key="collection.id", nullable=False)
    filename: str
    page_count: int
    status: Status
    error_msg: str
    created_at: date_type

class Pages(SQLModel, table=True):
    id: int = Field(default=None, primary_key=True, nullable=False)
    document_id: int | None = Field(default=None, foreign_key="documents.id", nullable=False)
    page_number: int
    image_url: str
    width: int
    height: int
