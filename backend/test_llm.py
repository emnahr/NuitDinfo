import asyncio

from services.llm_service import generate_response


async def main():

    messages = [
        {"role": "system", "content": "You are T.A.R.A., a suspicious detective."},
        {"role": "user", "content": "Hello T.A.R.A.!"},
    ]

    try:
        result = await generate_response(messages)
        print("T.A.R.A.:", result)

    except Exception as e:
        print("Error:", str(e))


if __name__ == "__main__":
    asyncio.run(main())
