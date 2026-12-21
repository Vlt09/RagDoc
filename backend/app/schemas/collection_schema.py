from datetime import date as date_type
from typing import Optional, List

from pydantic import BaseModel

class Collection_schema(BaseModel):
    name: Optional[str] = None
    created_at: Optional[date_type] = None


class Document_schema(BaseModel):
    filename: Optional[str] = None
    page_count: Optional[int] = None
    created_at: Optional[date_type] = None

class Page_schema(BaseModel):
    image_url: Optional[str] = None
    page_number: Optional[int] = None
    width: Optional[int] = None
    height: Optional[int] = None
  