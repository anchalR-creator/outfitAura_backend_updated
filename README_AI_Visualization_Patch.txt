OUTFITAURA AI VISUALIZATION PATCH

Files in this patch:
1. backend/app/routers/visualize_outfit.py
2. backend/main.py
3. frontend/src/app/create.tsx

INSTALL:
- Copy the folders/files into your existing OutfitAura project.
- Allow the patch's main.py and create.tsx to replace the existing files.
- Keep your existing app/database/models/other routers and database unchanged.
- Do not put your FAL API key in source code or in the frontend.

API KEY:
- Create a fal.ai account and create an API key in the fal dashboard.
- In the SAME PowerShell terminal that you use to start the backend, run:
    $env:FAL_KEY = "PASTE_YOUR_FAL_KEY_HERE"
- Then start the backend:
    .\.venv\Scripts\python.exe -m uvicorn main:app --reload
  Run this from the backend folder.

TEST:
- Open http://127.0.0.1:8000/docs
- Confirm POST /visualize-outfit/generate appears.
- Then use the Create My Outfit screen and press Skip for Now on the inspiration step.
- The frontend first requests the existing wardrobe recommendation, then requests a generated model image.
- Generated images are copied into backend/app/uploads and returned to the frontend.

IMPORTANT LIMITATION:
This first working visualisation uses text-to-image generation from the recommended outfit description. It creates a model wearing a described outfit, but it does not guarantee exact garment-level fidelity to the user's original clothing photographs. Exact virtual try-on needs accessible wardrobe garment photos and a dedicated try-on model.
