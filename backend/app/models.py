from sqlmodel import Field, Relationship, SQLModel
from datetime import datetime
from enum import Enum


class Status(str, Enum):
    PENDING = 'PENDING'
    ERROR = 'ERROR'
    READY = 'READY'
    INDEXING = 'INDEXING'


# Generic message
class Message(SQLModel):
    message: str


class Collection(SQLModel):
    id: int
    name: str
    created_at: datetime.date

class Documents(SQLModel):
    id: int
    collection_id: int | None = Field(default=None, foreign_key="collection.id", nullable=False)
    filename: str
    page_count: int
    status: Status
    error_msg: str
    created_at: datetime.date

class Pages(SQLModel):
    id: int
    document_id: int | None = Field(default=None, foreign_key="documents.id", nullable=False)
    page_number: int
    image_url: str
    width: int
    height: int
