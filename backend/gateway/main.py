from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import psycopg2

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# PostgreSQL Connection
conn = psycopg2.connect(
    host="localhost",
    database="Project",
    user="postgres",
    password="Keerthi30"
)

cursor = conn.cursor()

# Root route
@app.get("/")
def root():
    return {"status": "Gateway is running"}

# Login Model
class LoginData(BaseModel):
    email: str
    password: str

# Login API
@app.post("/login")
def login(data: LoginData):

    query = """
    SELECT * FROM users
    WHERE email=%s AND password=%s
    """

    cursor.execute(query, (data.email, data.password))

    user = cursor.fetchone()

    if user:
        return {"message": "Login Successful"}

    else:
        return {"message": "Invalid Credentials"}