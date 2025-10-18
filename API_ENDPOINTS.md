# DramaK!ta REST API - Dokumentasi Endpoint

REST API untuk mengakses data drama dari DramaDash.app

## Base URL
```
Development: http://localhost:3001
Production: https://your-api.vercel.app
```

## 📋 Daftar Endpoint

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Info API |
| GET | `/api/home` | Data home (banner, trending, drama) |
| GET | `/api/drama/:id` | Detail drama & episode |
| GET | `/api/search?q=query` | Pencarian drama |
| GET | `/api/episode/:dramaId/:episodeNumber` | Data episode spesifik |
| GET | `/api/tabs/:tabId` | Data per kategori tab |

---

## 📍 Detail Endpoint

### 1. GET `/`
Info API dan daftar endpoint.

**Response:**
```json
{
  "message": "DramaK!ta API - Backend for Drama Streaming",
  "version": "1.0.0",
  "endpoints": {
    "home": "/api/home",
    "drama": "/api/drama/:id",
    "search": "/api/search?q=query",
    "episode": "/api/episode/:dramaId/:episodeNumber",
    "tabs": "/api/tabs/:tabId"
  }
}
```

---

### 2. GET `/api/home`
Mengambil data halaman utama (banner, trending, drama list).

**Example Request:**
```bash
curl http://localhost:3001/api/home
```

**Response:**
```json
{
  "status": 200,
  "data": {
    "banner": [
      {
        "id": 58,
        "name": "Balikan Cinta dengan Mantan Suami",
        "poster": "https://cdn.dramadash.app/...",
        "desc": "",
        "viewCount": "2.1m",
        "tags": ["Eksklusif"],
        "gendres": ["Romansa Miliuner", "CEO"]
      }
    ],
    "trending": [
      {
        "id": 59,
        "name": "Aku Curiga Istriku Ingin Membunuhku",
        "poster": "https://cdn.dramadash.app/...",
        "genres": ["Romansa Miliuner", "Balas Dendam"]
      }
    ],
    "drama": [
      {
        "id": 58,
        "name": "Drama Name",
        "poster": "https://cdn.dramadash.app/...",
        "desc": "Description",
        "viewCount": "2.1m",
        "tags": [],
        "gendres": ["Romansa"]
      }
    ]
  },
  "tabs": [
    { "id": null, "name": "Populer" },
    { "id": 2, "name": "Baru" },
    { "id": 3, "name": "Trending" },
    { "id": 4, "name": "Romansa" },
    { "id": 5, "name": "CEO" }
  ]
}
```

---

### 3. GET `/api/drama/:id`
Mengambil detail drama dan daftar semua episode.

**Parameters:**
- `id` (integer, required) - Drama ID

**Example Request:**
```bash
curl http://localhost:3001/api/drama/44
```

**Response:**
```json
{
  "status": 200,
  "data": {
    "name": "Menikah dengan Orang Asing",
    "poster": "https://cdn.dramadash.app/...",
    "description": "Lily pura-pura menjadi tunangan Tristan..."
  },
  "episodes": [
    {
      "id": 2862,
      "episodeNumber": 1,
      "isLocked": false,
      "isLiked": false,
      "isWatched": false,
      "duration": 0,
      "current": true,
      "videoUrl": "https://customer-xxx.cloudflarestream.com/...",
      "subtitles": [
        {
          "language": "id",
          "languageDisplayName": "Indonesian",
          "url": "https://..."
        },
        {
          "language": "en",
          "languageDisplayName": "English",
          "url": "https://..."
        }
      ]
    }
  ]
}
```

---

### 4. GET `/api/search?q=query`
Mencari drama berdasarkan kata kunci.

**Query Parameters:**
- `q` (string, required) - Kata kunci pencarian

**Example Request:**
```bash
curl "http://localhost:3001/api/search?q=putri"
```

**Response:**
```json
{
  "status": 200,
  "data": [
    {
      "id": 605,
      "name": "Jatuh Cinta pada Putri Ayah Angkatku",
      "poster": "https://cdn.dramadash.app/...",
      "genres": ["Drama", "Romansa"]
    },
    {
      "id": 606,
      "name": "Putri Kerajaan",
      "poster": "https://cdn.dramadash.app/...",
      "genres": ["Fantasy", "Historical"]
    }
  ]
}
```

**Error Response (400):**
```json
{
  "status": 400,
  "error": "Query parameter \"q\" is required"
}
```

---

### 5. GET `/api/episode/:dramaId/:episodeNumber`
Mengambil detail episode tertentu.

**Parameters:**
- `dramaId` (integer, required) - Drama ID
- `episodeNumber` (integer, required) - Nomor episode

**Example Request:**
```bash
curl http://localhost:3001/api/episode/44/1
```

**Response:**
```json
{
  "status": 200,
  "data": {
    "id": 2862,
    "episodeNumber": 1,
    "isLocked": false,
    "isLiked": false,
    "isWatched": false,
    "duration": 0,
    "current": true,
    "videoUrl": "https://customer-xxx.cloudflarestream.com/...",
    "subtitles": [
      {
        "language": "id",
        "languageDisplayName": "Indonesian",
        "url": "https://..."
      }
    ]
  }
}
```

---

### 6. GET `/api/tabs/:tabId`
Mengambil data berdasarkan kategori tab.

**Parameters:**
- `tabId` (integer, required) - Tab ID
  - `2` = Baru
  - `3` = Trending  
  - `4` = Romansa
  - `5` = CEO

**Example Request:**
```bash
curl http://localhost:3001/api/tabs/2
```

**Response:**
```json
{
  "dramaList": [...],
  "bannerDramaList": {...},
  "trendingSearches": [...]
}
```

---

## ⚠️ Error Handling

Semua endpoint mengembalikan error dalam format standar:

**500 Internal Server Error:**
```json
{
  "status": 500,
  "error": "Failed to fetch home data",
  "message": "Detailed error message"
}
```

**404 Not Found:**
```json
{
  "status": 404,
  "error": "Endpoint not found"
}
```

---

## 🚀 Testing Endpoints

### Menggunakan cURL:
```bash
# Test home
curl http://localhost:3001/api/home

# Test drama detail
curl http://localhost:3001/api/drama/44

# Test search
curl "http://localhost:3001/api/search?q=romansa"

# Test episode
curl http://localhost:3001/api/episode/44/1

# Test tabs
curl http://localhost:3001/api/tabs/2
```

### Menggunakan browser:
```
http://localhost:3001/api/home
http://localhost:3001/api/drama/44
http://localhost:3001/api/search?q=putri
```

---

## 📦 Installation & Running

```bash
cd be
npm install
npm start
```

Server berjalan di `http://localhost:3001`

---

## 🌐 Deploy ke Vercel

```bash
cd be
vercel
```

File `vercel.json` sudah dikonfigurasi.

---

## 📝 Notes

- Semua data diambil real-time dari DramaDash.app
- CORS sudah enabled untuk semua origin
- Response format: JSON
- Default port: 3001 (development)
