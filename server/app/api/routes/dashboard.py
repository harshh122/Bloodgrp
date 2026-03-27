from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User

router = APIRouter()

@router.get("/")
def get_dashboard(db: Session = Depends(get_db)):

    male_count = db.query(User).filter(User.gender.ilike("male")).count()
    female_count = db.query(User).filter(User.gender.ilike("female")).count()

    return {
        "male": male_count,
        "female": female_count,
        "blood_groups": [
            {"type": "Male", "count": male_count},
            {"type": "Female", "count": female_count}
        ],
        "age_groups": [],
        "recent_predictions": []
    }