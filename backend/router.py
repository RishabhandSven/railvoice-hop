from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter()


class PlanRequest(BaseModel):
    origin: str = Field(min_length=1)
    destination: str = Field(min_length=1)
    language: Literal["en-IN", "hi-IN"] = "en-IN"


class Train(BaseModel):
    train_number: str
    train_name: str
    from_station: str
    to_station: str
    fare_inr: int
    delay_mins: int


class TwoLegHop(BaseModel):
    via_station: str
    first_leg: Train
    second_leg: Train
    total_fare_inr: int
    total_delay_mins: int


class SummaryFlashcard(BaseModel):
    headline: str
    message: str
    total_options: int
    cheapest_fare_inr: int | None


class PlanResponse(BaseModel):
    request: PlanRequest
    direct_trains: list[Train]
    two_leg_hops: list[TwoLegHop]
    summary_flashcard: SummaryFlashcard


@router.post("/plan", response_model=PlanResponse)
async def plan_route(request: PlanRequest) -> PlanResponse:
    if request.language == "hi-IN":
        headline = "यात्रा विकल्प"
        message = "रूट प्लानिंग अभी कॉन्फ़िगर नहीं है।"
    else:
        headline = "Your route options"
        message = "Route planning is not configured yet."

    return PlanResponse(
        request=request,
        direct_trains=[],
        two_leg_hops=[],
        summary_flashcard=SummaryFlashcard(
            headline=headline,
            message=message,
            total_options=0,
            cheapest_fare_inr=None,
        ),
    )
