import os
import pymupdf
import logging
from fastapi import Depends
from sqlmodel import Session
from app.api.deps import get_db
from app.models import Documents, Status
from app.core.db import engine
from datetime import datetime


logger = logging.getLogger(__name__)

def load_pdf(file_path):
    """
    Load all pdf from file. Each pdf is processed as collection of pages

    Args:
        file_path (str): Path to the PDF file.

    Returns:
        pdf_dict (tuple): Tuple where the first value is pdf filename and second value is pdf Document object

    """
    fp = os.open(file_path, os.O_RDONLY)
    filename = os.path.basename(file_path)
    logger.info("Chargement du PDF : %s", file_path)
    if filename.endswith(".pdf"):

        reader = pymupdf.open(file_path)
        if reader.page_count <= 20:
            logger.info("PDF chargé : %s (%d pages)", filename, reader.page_count)
            return (filename, reader)
        else:
            reader.close()


def convert_pdf_to_image(filename, doc, outdir):
    """
    Convert pages from pdf to png.

    Args:
        pdf_dict (dict): Dictionnary where key values are file name and values are Document object that are pdf
    """

    url_list = list()
    for page in doc:
        path_dir = f"{outdir}/{filename}-page-{page.number}.png"

        pix = page.get_pixmap()  # render page to an image
        pix.save(path_dir)  # store image as a PNG
        logger.info(
            f"Image sauvegardé {path_dir}"
        )
        url_list.append(path_dir)

    return url_list

def process_pdf(collection_id, url, db: Session = Depends(get_db)):

    # Upload pdf from directory or load from directories
    (filename, doc) = load_pdf(url)

    # Insert new document to collection
    document_data = Documents(
        collection_id=collection_id,
        filename=filename,
        page_count=doc.page_count,
        status=Status.INDEXING,
        created_at=datetime.now()
    )
    db.add(document_data)
    db.commit()
    db.refresh(document_data)
    logger.info(
        "Document créé en base (id=%s, collection=%s)",
        document_data.id, collection_id,
    )

    # Convert pdf to images stores it in local or cloud and insert metadata in db
    convert_pdf_to_image(filename, doc, "C:/Users/CSE/Documents/val/autre/ressource")



    # Embedding on each images with ColQwen2

    return None

pdf_set = process_pdf(1, "C:/Users/CSE/Documents/val/autre/CV_Barrau_Valentin.pdf")

print(pdf_set)