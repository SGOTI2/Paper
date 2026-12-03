# Paper - Parts and Production Electronic Resource

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)![Biome](https://img.shields.io/badge/biome-%2360A5FA.svg?style=for-the-badge&logo=biome&logoColor=white)![Firebase](https://img.shields.io/badge/firebase-%23DD2C00.svg?style=for-the-badge&logo=firebase&logoColor=white)![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)

### Setup

```zsh
npm i
npm run generate-keys
# This generated the USD signing keys
cp USD.cfg.default.ts USD.cfg.ts
cp config.default.ts config.local.ts
python3 -m venv ./admin
source ./admin/bin/activate
pip install -r ./admin/requirements.txt
# Now copy and paste './config.local.ts' (firebase app config) && './admin/credential.enc' (firebase admin credentials)
python3 ./admin/encrypter2000.py
# Save the key in a safe spot, you'll use it to login to the admin python script
npm run dev
```
