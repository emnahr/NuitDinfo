import asyncio
from services.llm_service import generate_response


async def main():
    try:
        print(
            await generate_response(
                [
                    {
                        "role": "user",
                        "content": 'Réponds uniquement par {"ok": true}. Texte : 🍎🍌🍇 une humanité qui croque',
                    }
                ]
            )
        )
    except Exception as e:
        print("ERREUR :", e)
        cause = e.__cause__
        print("CAUSE  :", repr(cause))
        resp = getattr(cause, "response", None)
        if resp is not None:
            print("CORPS  :", resp.text[:500])


asyncio.run(main())
