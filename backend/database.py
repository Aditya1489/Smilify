from sqlalchemy import Column, Integer, String, Text, DateTime, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import datetime
import os
from dotenv import load_dotenv

load_dotenv()

# PostgreSQL Connection Configuration
INSTANCE_CONNECTION_NAME = os.getenv("INSTANCE_CONNECTION_NAME")
DB_USER = os.getenv("DB_USER", "postgres")
DB_PASS = os.getenv("DB_PASS", "aditya123")
DB_NAME = os.getenv("DB_NAME", "smileyfy_db")

if INSTANCE_CONNECTION_NAME:
    # Cloud SQL Connection (Unix Socket) - Recommended for Cloud Run
    DATABASE_URL = (
        f"postgresql+pg8000://{DB_USER}:{DB_PASS}"
        f"@/{DB_NAME}"
        f"?unix_sock=/cloudsql/{INSTANCE_CONNECTION_NAME}/.s.PGSQL.5432"
    )
else:
    # Local Connection
    DATABASE_URL = os.getenv("DATABASE_URL", f"postgresql://{DB_USER}:{DB_PASS}@localhost:5432/{DB_NAME}")

def create_db_if_not_exists():
    # Only try to create locally or if explicitly requested
    if INSTANCE_CONNECTION_NAME:
        return
    
    try:
        import psycopg2
        from urllib.parse import urlparse
        
        result = urlparse(DATABASE_URL)
        username = result.username
        password = result.password
        database = result.path[1:]
        hostname = result.hostname
        port = result.port or 5432
        
        # Connect to default postgres DB to create the new one
        conn = psycopg2.connect(
            dbname='postgres',
            user=username,
            password=password,
            host=hostname,
            port=port
        )
        conn.autocommit = True
        cur = conn.cursor()
        
        cur.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = '{database}'")
        exists = cur.fetchone()
        if not exists:
            print(f"Database {database} does not exist. Creating...")
            cur.execute(f"CREATE DATABASE {database}")
            print(f"Database {database} created successfully.")
        
        cur.close()
        conn.close()
    except Exception as e:
        print(f"Could not check/create database: {e}")

create_db_if_not_exists()

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class PatientAnalysis(Base):
    __tablename__ = "patient_analyses"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    age = Column(String(10), nullable=False)
    gender = Column(String(20), nullable=False)
    contact = Column(String(50), nullable=False)
    
    clinical_diagnosis = Column(Text, nullable=True)
    recommended_treatment = Column(Text, nullable=True)
    summary_of_problems = Column(Text, nullable=True)
    
    report_path_pdf = Column(String(500), nullable=True)
    report_path_odt = Column(String(500), nullable=True)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
