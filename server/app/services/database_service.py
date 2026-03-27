from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.user import User

def get_gender_stats(db: Session):
    # This query groups by gender and counts the occurrences
    results = db.query(User.gender, func.count(User.id)).group_by(User.gender).all()
    
    # Format the result into a simple dictionary for your dashboard
    stats = {gender: count for gender, count in results}
    return {
        "male": stats.get("male", 0),
        "female": stats.get("female", 0),
        "total": sum(stats.values())
    }