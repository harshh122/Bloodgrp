from motor.motor_asyncio import AsyncIOMotorClient
import os

# If using MongoDB Atlas, replace this with your connection string
# For local MongoDB, use "mongodb://localhost:27017"
MONGO_DETAILS = "mongodb://localhost:27017"

client = AsyncIOMotorClient(MONGO_DETAILS)

database = client.blood_analysis_db

# Collections
users_collection = database.get_collection("users")
predictions_collection = database.get_collection("predictions")